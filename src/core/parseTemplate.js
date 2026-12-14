import LiteralDescriptor from './LiteralDescriptor.js';
import ElementDescriptor from './ElementDescriptor.js';
import InterpolationDescriptor from './InterpolationDescriptor.js';
import ComponentDescriptor from './ComponentDescriptor.js';
import ExpressionDescriptor from './ExpressionDescriptor.js';
import Attribute from './Attribute.js';

import isVoidElement from '../utils/isVoidElement.js';
import createDevelopmentErrorMessage from '../utils/createDevelopmentErrorMessage.js';
import formatTemplateSource from '../utils/formatTemplateSource.js';

import __DEV__ from '../utils/dev.js';

/**
 * @module core/parseTemplate
 * Role-agnostic template parser. Turns a tagged template (`strings`,
 * `expressions`) into skeleton data (`parts`) that is independent of the expression
 * values: dynamic parts become descriptors that carry the original expression
 * *indices*, never the resolved values. The same shape is produced for a
 * component's own template and for a `partial`; root treatment (merging the
 * component's `attributes`, resolving `this.el`) is handled by the component when
 * it adopts its root partial.
 *
 * The parser never imports `Component`. Component-tag detection is injected
 * through the `isComponentClass` predicate; the per-component wire values (ids,
 * event data-attributes) come from the partial's owner at render time.
 *
 * Two placeholder namespaces keep the user's `expressions` array pure:
 * - `PLACEHOLDER(i)` marks an original expression at index `i`. After parsing
 *   none survive as placeholders: each becomes an `ExpressionDescriptor` (in an
 *   attribute, or as a part of its own for a dynamic tag) or the
 *   `index` of an interpolation descriptor.
 * - `SLOT_ELEMENT(k)` / `SLOT_INTERPOLATION(k)` are structural: `k` indexes the
 *   parse-time element / interpolation tables so `splitPlaceholders` can swap
 *   the marker for the descriptor instance. Those tables are scaffolding — only
 *   `parts` survives into the skeleton.
 * @private
 */

// Compile-time tokens, local to the parser: they exist only between
// `addPlaceholders` and `splitPlaceholders` and never reach the DOM, unlike the
// wire format in `Constants`.
const PLACEHOLDER = idx => `__RASTI_EXPRESSION_${idx}__`;
const SLOT_ELEMENT = idx => `__RASTI_ELEMENT_${idx}__`;
const SLOT_INTERPOLATION = idx => `__RASTI_INTERPOLATION_${idx}__`;

// Placeholder patterns to embed in the regexes below: one capturing the
// expression index, one anonymous for regexes with their own group numbering.
const PH_CAPTURE = PLACEHOLDER('(\\d+)');
const PH_ANY = PLACEHOLDER('(?:\\d+)');

// The parser's regexes, compiled once. The global ones are safe to share across
// the parser's recursion (a component tag's inner content re-enters `parseMain`
// mid-replace): `String.replace` collects every match before running the
// callbacks, so no `lastIndex` is live by then. The `exec` loops guard
// themselves by resetting `lastIndex` on entry.

/**
 * Placeholder with its expression index captured.
 * @type {RegExp}
 * @private
 */
const RE_PH = new RegExp(PH_CAPTURE);
/**
 * Global variant of `RE_PH`, for replaces and `exec` loops.
 * @type {RegExp}
 * @private
 */
const RE_PH_G = new RegExp(PH_CAPTURE, 'g');
/**
 * A camel-cased `on*` or an `on:` attribute in an attributes string. It binds a
 * delegated handler even when its value is literal (`onClick="save"`).
 * @type {RegExp}
 * @private
 */
const RE_EVENT_ATTRIBUTE = /(?:^|\s)on(?:[A-Z][a-zA-Z]*|:[^\s"'<>/=]+)\s*=/;
/**
 * A placeholder in text content, with an optional `<` / `</` immediately before
 * it captured. The prefix marks a dynamic tag name (`<${tag}`, `</${tag}>`) — the
 * only placeholders legitimately inside a tag by the time interpolations are
 * parsed, since `parseElements` has already absorbed every attribute placeholder.
 * @type {RegExp}
 * @private
 */
const RE_PH_TEXT = new RegExp(`(</?)?${PH_CAPTURE}`, 'g');

/**
 * One attribute: a name (literal or placeholder) and an optional value in one of
 * three explicit alternatives (double-quoted, single-quoted, unquoted), so a quoted
 * value is "everything up to the closing quote" and may hold the other quote, `>`
 * or whitespace. Unquoted values need not exclude `/`: `replaceElements` hands the
 * tag ending (and the whitespace before it) to its own group, so the attributes
 * string never ends in a slash. A literal name is everything HTML reads as one: any
 * character but whitespace, quotes, `<`, `>`, `/` and `=`, so `xlink:href` or
 * `@click` stays whole.
 * @type {RegExp}
 * @private
 */
const RE_ATTRIBUTE = new RegExp(
    `(?:${PH_CAPTURE}|([^\\s"'<>/=]+))` +
    '(?:=(?:' +
        `"(?:${PH_CAPTURE}|([^"]*))"` +
        `|'(?:${PH_CAPTURE}|([^']*))'` +
        `|(?:${PH_CAPTURE}|([^\\s>]+))` +
    '))?',
    'g'
);

/**
 * A tag's attributes region, quote-aware: a quoted value may hold `>` without
 * ending the tag. A bare character excludes quotes, so a quote always opens a
 * quoted value and never pairs with another value's quote. The inner alternation
 * is non-capturing, so embedding it does not shift the group numbering of the
 * host regex.
 * @type {string}
 * @private
 */
const ATTRIBUTES_PATTERN = '((?:"[^"]*"|\'[^\']*\'|[^>"\'])*?)';

/**
 * A literal tag name: letters and digits, in dash-separated segments for a custom
 * element (`sl-button`). It stops before a placeholder written right after the
 * name, which starts with `_`.
 * @type {string}
 * @private
 */
const TAG_NAME_PATTERN = '[a-z][a-z0-9]*(?:-[a-z0-9]*)*';

/**
 * A component tag: self-closing (`<PH … />`) or non-void with a backreference
 * (`<PH …>…</PH>`, `\4` pairing the closing tag) to ensure correct pairing.
 * @type {RegExp}
 * @private
 */
const RE_COMPONENT_TAG = new RegExp(
    `<(${PH_CAPTURE})${ATTRIBUTES_PATTERN}/>|<(${PH_CAPTURE})${ATTRIBUTES_PATTERN}>([\\s\\S]*?)</\\4>`,
    'g'
);

/**
 * A tag named by a placeholder: opening, closing or self-closing, with the
 * closing slash and the self-closing slash captured. Used to pair component
 * tags before `RE_COMPONENT_TAG` runs.
 * @type {RegExp}
 * @private
 */
const RE_PH_TAG = new RegExp(`<(/)?${PH_CAPTURE}${ATTRIBUTES_PATTERN}(/?)>`, 'g');

/**
 * An HTML element opening tag, its name a literal or a placeholder. The attributes
 * group is lazy so the tag ending, and the whitespace before it, are left for the
 * ending group instead of being swallowed as attribute characters. The ending
 * matters in foreign content (SVG, MathML), where `/>` actually closes the element.
 * Comments are matched so the tags written inside one are not taken for elements; a
 * comment match leaves every group undefined.
 * @type {RegExp}
 * @private
 */
const RE_ELEMENT = new RegExp(`<!--[\\s\\S]*?-->|<(${PH_ANY}|${TAG_NAME_PATTERN})(?:\\s*)${ATTRIBUTES_PATTERN}(\\s*/?>)`, 'gi');

/**
 * A node boundary, for walking the template's structure: a comment, or an opening
 * or closing tag. Comments are matched so the tags written inside one do not count
 * as markup; a comment match leaves the tag and ending groups undefined.
 * @type {RegExp}
 * @private
 */
const RE_NODE = new RegExp(
    `<!--[\\s\\S]*?-->|<(/)?(${PH_ANY}|${TAG_NAME_PATTERN})(?:\\s*)${ATTRIBUTES_PATTERN}(\\s*/?>)`,
    'gi'
);

/**
 * Indentation opening a text gap after an opening tag: a whitespace run that holds a
 * line break and reaches a placeholder or the end of the gap, so it is a text node
 * of its own (the element's first child).
 * @type {RegExp}
 * @private
 */
const RE_LEADING_INDENT = new RegExp(`^\\s*\\n\\s*(?=${PH_ANY}|$)`);
/**
 * Indentation closing a text gap before a closing tag: a whitespace run that holds a
 * line break and starts at a placeholder or the start of the gap (the element's last
 * child). The placeholder is captured to be kept.
 * @type {RegExp}
 * @private
 */
const RE_TRAILING_INDENT = new RegExp(`(^|${PH_ANY})\\s*\\n\\s*$`);
/**
 * Elements whose content is kept verbatim: whitespace is significant in `pre` and
 * `textarea`, `script` / `style` hold code rather than markup, and `title` holds text.
 * @type {RegExp}
 * @private
 */
const RE_VERBATIM_ELEMENT = /^(?:pre|textarea|script|style|title)$/i;
/**
 * Elements whose content an interpolation can't render into: their content is text,
 * where the interpolation's markers would be written as characters. A `textarea`
 * holds its default value, a `script` code, a `style` CSS and a `title` text. Inside
 * SVG a `style` or a `title` holds markup, but takes no interpolations either.
 * @type {RegExp}
 * @private
 */
const RE_TEXT_ELEMENT = /^(?:textarea|script|style|title)$/;

/**
 * Any structural slot token or surviving placeholder, index captured.
 * @type {string}
 * @private
 */
const SLOT_PATTERN = `${SLOT_ELEMENT('(\\d+)')}|${SLOT_INTERPOLATION('(\\d+)')}|${PH_CAPTURE}`;
/**
 * A string that is exactly one slot token.
 * @type {RegExp}
 * @private
 */
const RE_SLOT = new RegExp(`^(?:${SLOT_PATTERN})$`);
/**
 * Global variant of `SLOT_PATTERN`, for the split `exec` loop.
 * @type {RegExp}
 * @private
 */
const RE_SLOT_G = new RegExp(SLOT_PATTERN, 'g');

/**
 * Generate string with placeholders for interpolated expressions.
 * @param {Array<string>} strings Array of strings.
 * @param {Array<any>} expressions Array of expressions.
 * @return {string} String with placeholders.
 * @private
 */
const addPlaceholders = (strings, expressions) =>
    strings.reduce((out, string, i) => {
        // Add string part.
        out.push(string);
        // Add expression placeholders. Every string but the last is followed by an
        // expression, whatever its value: the skeleton is cached and must not depend on it.
        if (i < expressions.length) {
            out.push(PLACEHOLDER(i));
        }
        return out;
    }, []).join('');

/**
 * Split a string on a global regex into interleaved literal and match parts, in
 * source order: each literal goes through `literal`, each match through
 * `resolve`. A `literal` returning `undefined` drops that part, so each caller
 * sets its own policy for the empty literals between adjacent matches and at
 * the extremes.
 * @param {string} str The string to split.
 * @param {RegExp} regExp Global regex matching the non-literal parts.
 * @param {Function} resolve Map a regex match to its part.
 * @param {Function} literal Map a literal string to its part, or `undefined` to drop it.
 * @return {Array} The parts.
 * @private
 */
const splitByRegExp = (str, regExp, resolve, literal) => {
    regExp.lastIndex = 0;
    const out = [];
    const pushLiteral = part => {
        const mapped = literal(part);
        if (typeof mapped !== 'undefined') out.push(mapped);
    };
    let lastIndex = 0;
    let match;
    while ((match = regExp.exec(str)) !== null) {
        pushLiteral(str.slice(lastIndex, match.index));
        out.push(resolve(match));
        lastIndex = match.index + match[0].length;
    }
    pushLiteral(str.slice(lastIndex));
    return out;
};

/**
 * Split a quoted literal value still holding placeholders into its parts:
 * literal strings and `ExpressionDescriptor` instances, in template order. Empty
 * literal parts are dropped. A value that is exactly one placeholder never
 * reaches here — the placeholder alternative matches it whole.
 * @param {string} value Literal value holding at least one placeholder.
 * @return {Array<string|ExpressionDescriptor>} The value parts.
 * @private
 */
const splitValueParts = (value) => splitByRegExp(
    value,
    RE_PH_G,
    match => new ExpressionDescriptor(parseInt(match[1], 10)),
    part => part || undefined
);

/**
 * Parse attributes string into `Attribute` descriptors. Keys and values are
 * stored as an `ExpressionDescriptor` or a literal — or, for a quoted value mixing
 * literal text and interpolations, an array of parts — so the skeleton stays
 * value-agnostic.
 * @param {string} attributesStr Attributes string from HTML element.
 * @return {Array<Attribute>} Attribute descriptors.
 * @private
 */
const parseAttributes = (attributesStr) => {
    const attributes = [];
    const regExp = RE_ATTRIBUTE;
    regExp.lastIndex = 0;
    let attributeMatch;
    while ((attributeMatch = regExp.exec(attributesStr)) !== null) {
        const [
            , attributeIdx, attribute,
            doubleQuotedIdx, doubleQuotedValue,
            singleQuotedIdx, singleQuotedValue,
            unquotedIdx, unquotedValue
        ] = attributeMatch;

        // Which alternative matched tells whether the value was quoted. A quoted
        // literal may be the empty string, so presence is checked, not truthiness.
        const isDefined = part => typeof part !== 'undefined';
        const hasQuotes = [doubleQuotedIdx, doubleQuotedValue, singleQuotedIdx, singleQuotedValue].some(isDefined);

        const valueIdx = [doubleQuotedIdx, singleQuotedIdx, unquotedIdx].find(isDefined);
        const value = [doubleQuotedValue, singleQuotedValue, unquotedValue].find(isDefined);

        const key = isDefined(attributeIdx) ? new ExpressionDescriptor(parseInt(attributeIdx, 10)) : attribute;
        let val = isDefined(valueIdx) ? new ExpressionDescriptor(parseInt(valueIdx, 10)) : value;

        // A quoted literal still holding placeholders is a mixed value: split it into
        // parts so `Attribute` can compose them. Unquoted literals are not split — an
        // unquoted value takes a single interpolation.
        if (hasQuotes && typeof val === 'string' && RE_PH.test(val)) {
            val = splitValueParts(val);
        }

        const parsed = new Attribute(key, val, hasQuotes);

        if (__DEV__) {
            // A placeholder surviving in a literal name, or in an unquoted literal
            // value, is one of the two unsupported forms; record the first offending
            // expression so the slot can warn on first render.
            const unsupported = (typeof key === 'string' && key.match(RE_PH)) ||
                (!hasQuotes && typeof val === 'string' && val.match(RE_PH));
            if (unsupported) parsed.unsupportedIndex = parseInt(unsupported[1], 10);
        }

        attributes.push(parsed);
    }

    return attributes;
};

/**
 * Normalize component references: every closing component tag is rewritten to
 * the placeholder of the opening it closes, so `RE_COMPONENT_TAG`'s backreference
 * pairs them. Openings are matched to closings with a stack, which pairs nested
 * tags of the same class (`<${A}><${A}></${A}></${A}>`) by depth. A closing whose
 * class differs from the innermost open tag is left as is and fails to pair.
 * Runs once per template, before parsing: the recursion into a component tag's
 * inner content receives references already normalized.
 * @param {string} main The main template.
 * @param {Array<any>} expressions Array of expressions (read for structural decisions only).
 * @param {Function} isComponentClass Predicate telling whether an expression is a component class.
 * @return {string} The template with component references normalized.
 * @private
 */
const normalizeComponentRefs = (main, expressions, isComponentClass) => {
    const open = [];
    return main.replace(
        RE_PH_TAG,
        (match, closing, idx, attributesStr, selfClosing) => {
            if (!isComponentClass(expressions[idx])) return match;
            if (!closing) {
                if (!selfClosing) open.push(idx);
                return match;
            }
            if (!open.length || expressions[open[open.length - 1]] !== expressions[idx]) return match;
            return `</${PLACEHOLDER(open.pop())}>`;
        }
    );
};

/**
 * Replace component tags with structural interpolation placeholders.
 * `<${Component} />` or `<${Component}></${Component}>` become a
 * `ComponentDescriptor` (a component tag is an interpolation that produces a
 * `Component`, so it goes into the interpolation table). The component's inner
 * content is parsed into a nested fragment skeleton that shares the parent's
 * expressions.
 * @param {string} main The main template.
 * @param {Array<any>} expressions Array of expressions (read for structural decisions only).
 * @param {Array} interpolations Interpolation descriptor table to append to.
 * @param {Function} isComponentClass Predicate telling whether an expression is a component class.
 * @return {string} The template with component tags replaced by structural placeholders.
 * @private
 */
const expandComponents = (main, expressions, interpolations, isComponentClass) => {
    return main.replace(
        RE_COMPONENT_TAG,
        (match, selfClosingTag, selfClosingIdx, selfClosingAttrs, openTag, openIdx, nonVoidAttrs, inner) => {
            let tag, attributesStr, tagIndex, innerSkeleton = null;

            if (openTag) {
                tag = expressions[openIdx];
                tagIndex = parseInt(openIdx, 10);
                attributesStr = nonVoidAttrs;
            } else {
                tag = typeof selfClosingIdx !== 'undefined' ? expressions[selfClosingIdx] : selfClosingTag;
                tagIndex = parseInt(selfClosingIdx, 10);
                attributesStr = selfClosingAttrs;
            }
            // No component found.
            if (!isComponentClass(tag)) return match;
            // Non void component. Parse inner content as a nested fragment skeleton
            // that shares the parent's expressions (references already normalized).
            if (openTag) {
                innerSkeleton = parseMain(inner, expressions, isComponentClass);
            }
            // Add component descriptor to interpolations table.
            const index = interpolations.length;
            interpolations.push(new ComponentDescriptor(tagIndex, parseAttributes(attributesStr), innerSkeleton));
            // Replace whole tag with structural interpolation placeholder.
            return SLOT_INTERPOLATION(index);
        }
    );
};

/**
 * Replace elements in template.
 * @param {string} template Template string.
 * @param {Function} replacer Replacer function.
 * @return {string} Template string with replaced elements.
 * @private
 */
const replaceElements = (template, replacer) => template.replace(RE_ELEMENT, replacer);

/**
 * Parse the HTML elements that need a descriptor and extract them. An element carrying
 * a dynamic attribute or a camel-cased `on*` attribute always gets one, and so does the
 * template's first element, with or without attributes: it is the one the engine has to
 * be able to find again — the element a component adopts as `this.el`, the one
 * `rootElement` resolves to, and the node a partial begins at. Single-root validation
 * is not done here; that is root treatment, applied when a component adopts its root
 * partial.
 * @param {string} template Template string with placeholders.
 * @param {Array} elements Array to store element descriptors.
 * @return {string} Template with parsed attributes replaced by structural placeholders.
 * @private
 */
const parseElements = (template, elements) => {
    let first = true;
    // Match all HTML elements including placeholders and self-closed elements.
    return replaceElements(template, (match, tag, attributesStr, ending) => {
        // A comment is copied as written.
        if (!tag) return match;
        const isFirst = first;
        first = false;
        // Elements with dynamic attributes always get a descriptor, and so do elements
        // naming a handler method (`onClick="save"`): the handler is delegated, so it has
        // to be registered even though its value is literal. The first (root) element also
        // gets one even without them, so a component can adopt it as `this.el` and
        // hydration can locate it by id.
        if (!isFirst && !RE_PH.test(attributesStr) && !RE_EVENT_ATTRIBUTE.test(attributesStr)) {
            return match;
        }
        // Add element descriptor to elements array. A tag that is an expression is
        // resolved at render time, so the descriptor keeps none.
        const index = elements.length;
        const literalTag = RE_PH.test(tag) ? null : tag.toLowerCase();
        elements.push(new ElementDescriptor(parseAttributes(attributesStr), isFirst, literalTag));
        // Replace attributes with structural placeholder.
        // Preserve original tag ending (> or />)
        return `<${tag} ${SLOT_ELEMENT(index)}${ending}`;
    });
};

/**
 * Parse all interpolations in template text content. A placeholder immediately
 * after `<` or `</` is a dynamic tag name and stays, to survive as an
 * `ExpressionDescriptor` part; every other placeholder is an interpolation.
 * @param {string} template Template string with placeholders.
 * @param {Array} interpolations Array to store interpolation descriptors.
 * @return {string} Template with interpolation structural placeholders.
 * @private
 */
const parseInterpolations = (template, interpolations) =>
    template.replace(RE_PH_TEXT, (match, tagPrefix, expressionIdx) => {
        if (tagPrefix) return match;
        // Add interpolation descriptor to interpolations array.
        const index = interpolations.length;
        interpolations.push(new InterpolationDescriptor(parseInt(expressionIdx, 10)));
        // Replace with structural placeholder.
        return SLOT_INTERPOLATION(index);
    });

/**
 * Generate one dimensional array with strings and descriptor instances. Every
 * literal is kept, empty ones included: a template that is a single
 * interpolation must yield exactly one part (`isTransparent` counts parts), so
 * that case short-circuits before the split.
 * @param main {string} The main template containing structural placeholders.
 * @param {Array} elements Element descriptor table.
 * @param {Array} interpolations Interpolation descriptor table.
 * @return {array} Array containing descriptor instances.
 * @private
 */
const splitPlaceholders = (main, elements, interpolations) => {
    // Resolve a matched placeholder to its part: an element / interpolation descriptor
    // for a structural slot, or an `ExpressionDescriptor` for an original expression that
    // survived outside a slot (a dynamic tag name).
    const resolve = match => {
        if (typeof match[1] !== 'undefined') return elements[parseInt(match[1], 10)];
        if (typeof match[2] !== 'undefined') return interpolations[parseInt(match[2], 10)];
        return new ExpressionDescriptor(parseInt(match[3], 10));
    };

    const matchSinglePlaceholder = main.match(RE_SLOT);
    if (matchSinglePlaceholder) return [resolve(matchSinglePlaceholder)];

    return splitByRegExp(main, RE_SLOT_G, resolve, part => new LiteralDescriptor(part));
};

/**
 * Walk the nodes of a template in order: the comments and the opening and closing
 * tags `RE_NODE` matches. `visit` receives each node's match, the index where the
 * text before it starts, whether the node opens an element that holds content
 * (neither self-closed nor void), and, when that text is the content of a verbatim
 * element, the element's tag name; returning `false` stops the walk. The content of
 * a verbatim element is not markup, so the walk skips it up to the element's closing
 * tag.
 * @param {string} template Template string.
 * @param {Function} visit Called with the match, the text start, whether the node
 *     opens an element, and the verbatim tag name the text is the content of, or `null`.
 * @return {number} The index where the text after the last node visited starts.
 * @private
 */
const forEachNode = (template, visit) => {
    const regExp = RE_NODE;
    regExp.lastIndex = 0;
    let lastIndex = 0, verbatim = null, match;

    while ((match = regExp.exec(template)) !== null) {
        const [, closing, tag, , ending] = match;
        // A comment leaves `tag` undefined.
        const opens = !!tag && !closing && !ending.includes('/') && !isVoidElement(tag);
        if (visit(match, lastIndex, opens, verbatim) === false) break;
        lastIndex = regExp.lastIndex;
        verbatim = null;

        if (opens && RE_VERBATIM_ELEMENT.test(tag)) {
            // Resume at its closing tag, which the next match picks up.
            verbatim = tag.toLowerCase();
            const end = template.toLowerCase().indexOf(`</${verbatim}`, lastIndex);
            if (end === -1) break;
            regExp.lastIndex = end;
        }
    }

    return lastIndex;
};

/**
 * Tell whether the template renders a single root element holding everything else:
 * it opens exactly one element at the top level, closes it, and writes nothing
 * beside it — no text, no interpolation, no comment. A structural fact, not a rule:
 * only a component's root template is required to satisfy it, and that is the
 * component's call when it adopts the partial as its root. Development only.
 *
 * Walks the template with a depth counter rather than matching the root and its
 * closing tag as a pair, which cannot tell `<div></div>` from `<div></div><div></div>`.
 * Void elements and self-closed tags hold nothing, so they never open a level; a
 * dynamic tag name is assumed to be neither.
 *
 * Reports a second node only on seeing one, never from an unbalanced count: the
 * optional closing tags HTML fills in (`<ul><li>a<li>b</ul>`) leave the walk inside
 * the root, where anything that follows is out of reach. So the answer is
 * conservative — it can miss a sibling written after such markup, and never invents
 * one.
 * @param {string} template Template string with structural placeholders.
 * @return {boolean} True if the template has a single root element.
 * @private
 */
const hasSingleRoot = (template) => {
    let depth = 0, roots = 0, single = true;
    // Everything but whitespace between nodes at the top level is a sibling of the root.
    const isEmpty = (from, to) => !template.slice(from, to).trim();

    const end = forEachNode(template, (match, textStart, opens) => {
        const [, closing, tag] = match;
        // A comment leaves `tag` undefined: a node of its own at the top level, and
        // inert anywhere else.
        if (!depth && (!tag || !isEmpty(textStart, match.index))) {
            single = false;
            return false;
        }
        if (!tag) return;
        if (closing) {
            // A closing tag with nothing open is the one the parser drops.
            if (depth) depth--;
            return;
        }
        if (!depth) roots++;
        if (opens) depth++;
    });

    // Left inside the root, the rest of the template cannot be read: report what was
    // seen up to there.
    return single && roots === 1 && (depth > 0 || isEmpty(end, template.length));
};

/**
 * Drop the placeholders written inside comments. A comment holds text, never nodes,
 * so nothing in it can render, and the markup it holds must not become elements,
 * handlers, components or interpolations: commenting out part of a template leaves it
 * inert, its expressions never evaluated. Comments are matched by the same walk as
 * the nodes, so a quoted attribute value holding `<!--` is not taken for one.
 * @param {string} template Template string with placeholders.
 * @return {string} The template without placeholders inside comments.
 * @private
 */
const stripCommentPlaceholders = (template) =>
    // A comment leaves `tag` undefined.
    template.replace(RE_NODE, (node, closing, tag) => tag ? node : node.replace(RE_PH_G, ''));

/**
 * Remove the indentation that only lays out the source: a whitespace-only text node
 * holding a line break as an element's first or last child. Whitespace between
 * siblings, whitespace without a line break and the content of verbatim elements are
 * kept, so the rendered output is unchanged unless an inline element's content or a
 * `white-space: pre*` style relied on that indentation.
 * @param {string} template Template string with placeholders.
 * @return {string} The template without the indentation text nodes.
 * @private
 */
const stripIndentation = (template) => {
    let result = '', afterOpening = false;

    const end = forEachNode(template, (match, textStart, opens, verbatim) => {
        const [node, closing] = match;
        let text = template.slice(textStart, match.index);
        // The content of a verbatim element is kept as written.
        if (!verbatim) {
            if (afterOpening) text = text.replace(RE_LEADING_INDENT, '');
            if (closing) text = text.replace(RE_TRAILING_INDENT, '$1');
        }
        result += text + node;
        afterOpening = opens;
    });

    return result + template.slice(end);
};

/**
 * Why an interpolation can't render inside each text element, and what to write
 * instead.
 * @type {Object<string, string>}
 * @private
 */
const TEXT_ELEMENT_MESSAGES = {
    textarea :
        'A <textarea> holds its value as text, where an interpolation can\'t\n' +
        'render. Pass the value as an attribute instead:\n\n' +
        '  <textarea>${value}</textarea>           ❌\n' +
        '  <textarea value="${value}"></textarea>  ✅',
    script : 'A <script> holds code, where an interpolation can\'t render.',
    style :
        'A <style> holds CSS as text, where an interpolation can\'t render. Set\n' +
        'dynamic styles through attributes: `class`, `style`, or `fill` in SVG.',
    title :
        'A <title> holds text, where an interpolation can\'t render. Set a dynamic\n' +
        'title through `document.title`.'
};

/**
 * Throw when an interpolation is written inside a text element (see
 * `RE_TEXT_ELEMENT`): it would render its markers as text and break the
 * interpolations after it. Development only: a template is authored, not data-driven, so the mistake
 * surfaces the first time the template is parsed in development.
 * @param {string} template Template string with placeholders, none left in comments.
 * @param {Object} source The original template source, to point at the expression.
 * @private
 */
const checkTextElements = (template, source) => forEachNode(template, (match, textStart, opens, verbatim) => {
    if (!verbatim || !RE_TEXT_ELEMENT.test(verbatim)) return;
    const placeholder = template.slice(textStart, match.index).match(RE_PH);
    if (!placeholder) return;

    const formattedSource = formatTemplateSource(source, source.expressions[placeholder[1]], 'This interpolation');
    const error = new Error(createDevelopmentErrorMessage(
        `Interpolation inside a <${verbatim}>\n` +
        TEXT_ELEMENT_MESSAGES[verbatim] +
        (formattedSource ? `\n\nTemplate source:\n\n${formattedSource}` : '')
    ));
    // Already located in the template source: the component running the template
    // rethrows it as it is (see `getExpressionResult`).
    error._rasti = true;
    throw error;
});

/**
 * Parse a template string (already carrying placeholders, with component
 * references already normalized) into skeleton data. Shared by the top-level
 * template and by nested component inner content.
 * @param {string} main Template string with placeholders.
 * @param {Array<any>} expressions Template expressions (used only for structural decisions).
 * @param {Function} isComponentClass Predicate telling whether an expression is a component class.
 * @param {Object|null} source Original template source for debugging (dev only).
 * @return {{ parts: Array, source: Object|null, singleRoot: boolean }} Skeleton data.
 * @private
 */
const parseMain = (main, expressions, isComponentClass, source = null) => {
    // Descriptor tables local to the parse: the structural placeholders index them so
    // `splitPlaceholders` can resolve each one to its descriptor. Once `parts` holds
    // those instances the tables are no longer needed.
    const elements = [], interpolations = [];
    // Structure is read off the parsed template, where component tags and
    // interpolations are already single tokens and attributes cannot be mistaken
    // for markup.
    const parsed = parseInterpolations(
        parseElements(
            expandComponents(
                main,
                expressions,
                interpolations,
                isComponentClass
            ),
            elements
        ),
        interpolations
    );

    return {
        parts : splitPlaceholders(parsed, elements, interpolations),
        source,
        // Only a component's root template is required to have a single root, and a
        // template is authored, not data-driven: like `source`, the fact is computed
        // in development only, and the component checks it there.
        singleRoot : __DEV__ ? hasSingleRoot(parsed) : null,
    };
};

/**
 * Parse a tagged template into skeleton data. Role-agnostic: the same output
 * shape is produced whether the skeleton is later adopted as a component root or
 * mounted as a nested partial.
 * @param {Array<string>} strings Template string literals.
 * @param {Array<any>} expressions Template expressions (used only for structural
 *     decisions; their values are not stored in the skeleton).
 * @param {Function} [isComponentClass] Predicate telling whether an expression is a
 *     component class. Defaults to treating nothing as a component (elements /
 *     interpolations only).
 * @return {{ parts: Array, source: Object|null, singleRoot: boolean }} Skeleton data.
 * @private
 */
const parseTemplate = (strings, expressions, isComponentClass = () => false) => {
    // Store original template source for debugging (only in dev mode).
    const source = __DEV__ ? { strings, expressions : [...expressions] } : null;
    const template = stripCommentPlaceholders(addPlaceholders(strings, expressions).trim());
    if (__DEV__) checkTextElements(template, source);
    const main = normalizeComponentRefs(
        stripIndentation(template),
        expressions,
        isComponentClass
    );
    return parseMain(main, expressions, isComponentClass, source);
};

export default parseTemplate;
