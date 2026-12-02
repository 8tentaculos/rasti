import isOmittedAttribute from './isOmittedAttribute.js';

/**
 * Match a name that is legal for an HTML attribute. Excludes whitespace, quotes,
 * `>`, `/`, `=` and control characters, which would otherwise end the attribute
 * or the tag when the name is interpolated into markup. An empty name is excluded
 * as well, since it can't be serialized as a name.
 * @type {RegExp}
 * @private
 */
// eslint-disable-next-line no-control-regex
const VALID_ATTRIBUTE_NAME = /^[^\s"'>/=\u0000-\u001F\u007F-\u009F]+$/;

/**
 * Match a character that an attribute value may need escaped. Most values hold
 * none, and are returned as they are.
 * @type {RegExp}
 * @private
 */
const ESCAPABLE_CHARACTER = /[&<>"\u00A0]/;

/**
 * Escape an attribute value, following the HTML fragment serialization
 * algorithm ("escaping a string" in attribute mode): `&`, `<`, `>`, U+00A0 as
 * `&nbsp;` and the double quote, which the value is serialized inside of. A
 * plain-text value escapes the ampersand first — or it would double-escape the
 * references just produced — so it reaches the DOM as written, matching what
 * `setAttribute` does on update. Escaping `<` and `>` keeps a value from closing
 * an element whose content the parser reads as text, such as `noscript` when
 * scripting is enabled. An HTML-source value (a pure template literal) is written
 * by the author and keeps its markup as written; U+00A0 is still escaped, being a
 * raw character rather than a reference.
 * @param {string} value Attribute value.
 * @param {boolean} isSource Whether the value is HTML source.
 * @return {string} Escaped attribute value.
 * @private
 */
const escapeAttributeValue = (value, isSource) => {
    let out = `${value}`;
    if (!ESCAPABLE_CHARACTER.test(out)) return out;
    if (!isSource) out = out.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return out.replace(/\u00A0/g, '&nbsp;').replace(/"/g, '&quot;');
};

/**
 * Generate HTML string from attributes object. `true` renders the name alone, and
 * `false`, `null` and `undefined` leave the attribute out. Values are plain text unless
 * their key is in `sourceKeys` (pure template literals, serialized as written).
 * The object is plain, walked with `for-in`: inherited enumerable keys would be
 * serialized as attributes.
 * @param {Object} attributes Object containing attribute names and values.
 * @param {Array<string>} [sourceKeys] Keys whose values are HTML source.
 * @return {string} HTML string of attributes.
 * @module
 * @private
 */
export default function getAttributesHTML(attributes, sourceKeys) {
    const html = [];

    for (const key in attributes) {
        const value = attributes[key];
        // Skip invalid names, they can't be serialized as an attribute.
        if (!VALID_ATTRIBUTE_NAME.test(key)) continue;

        if (value === true) {
            html.push(key);
        } else if (!isOmittedAttribute(value)) {
            html.push(`${key}="${escapeAttributeValue(value, !!sourceKeys && sourceKeys.indexOf(key) !== -1)}"`);
        }
    }

    return html.join(' ');
}
