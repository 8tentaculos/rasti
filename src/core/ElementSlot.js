import Slot from './Slot.js';
import warnUnsupportedAttribute from './warnUnsupportedAttribute.js';

import getAttributesHTML from '../utils/getAttributesHTML.js';
import getAttributesDiff from '../utils/getAttributesDiff.js';
import createDevelopmentErrorMessage from '../utils/createDevelopmentErrorMessage.js';
import removeItem from '../utils/removeItem.js';
import isOmittedAttribute from '../utils/isOmittedAttribute.js';

import { ATTRIBUTE_ELEMENT, ATTRIBUTE_EVENT_PREFIX } from './Constants.js';

import __DEV__ from '../utils/dev.js';

// Attributes the browser stops reflecting into the DOM once the user interacts with
// the element, so patching the attribute alone is not enough: the property has to be
// written too.
const SYNC_PROPS = new Set(['value', 'checked', 'selected']);

/**
 * Write an attribute's value through to its DOM property when the attribute is one
 * the browser stops reflecting (see `SYNC_PROPS`). `value` takes the string as is;
 * the boolean properties coerce it, with the string `'false'` counting as false.
 * @param {Element} ref The DOM element.
 * @param {string} attr The attribute name.
 * @param {any} value The value to sync, already resolved by the caller.
 * @private
 */
const syncProperty = (ref, attr, value) => {
    if (SYNC_PROPS.has(attr) && attr in ref) {
        ref[attr] = attr === 'value' ? value : value !== false && value !== 'false';
    }
};

/**
 * Reject a node that is not the one the slot wrote. Elements are handed out in
 * document order (see `HydrationIndex`), so a DOM that does not hold what the render
 * produced shifts every slot after it and the mistake surfaces far from its cause.
 * Comparing the tag, when the template names it, keeps the failure where it happens.
 * Development only.
 * @param {ElementSlot} slot The slot being hydrated.
 * @private
 */
const checkHydratedRef = (slot) => {
    const { ref } = slot;
    const { tag } = slot.descriptor;
    if (ref && (!tag || ref.localName.toLowerCase() === tag)) return;
    const found = ref ? `<${ref.localName}>` : 'nothing';
    throw new Error(createDevelopmentErrorMessage(
        'Hydration mismatch\n' +
        'Hydration takes the elements a render wrote in document order, and the DOM\n' +
        `does not hold them: in the place of ${tag ? `<${tag}>` : 'an element'} it found ${found}.\n\n` +
        'Hydrating server-rendered markup requires the server and the client to render\n' +
        'the same template from the same version of Rasti, so the markup they produce\n' +
        'matches node for node.'
    ));
};

/**
 * Give a hydrated element the event attribute the client rendered, in place of the
 * one served markup wrote for the same event type under another uid. An event
 * attribute is named after the type's position and the uid of the component that
 * delegates it (see `ATTRIBUTE_EVENT`): the position and the listener index come from
 * the render, so server and client agree on them, but the uid comes from the order
 * components were built in. Renaming it lets markup hydrate whatever the server's
 * counter was and whatever the client built before. The served attribute is removed,
 * since the uid it names may be a client component's, whose delegated listener would
 * then match it.
 * @param {Element} ref The hydrated element.
 * @param {string} attr The event attribute the client rendered.
 * @param {any} value Its value, the listener index.
 * @private
 */
const adoptEventAttribute = (ref, attr, value) => {
    // Up to the dash after the type's position: a uid may hold dashes of its own.
    const prefix = attr.slice(0, attr.indexOf('-', ATTRIBUTE_EVENT_PREFIX.length) + 1);
    const { attributes } = ref;
    for (let i = 0; i < attributes.length; i++) {
        const { name } = attributes[i];
        if (name.startsWith(prefix)) {
            ref.removeAttribute(name);
            break;
        }
    }
    ref.setAttribute(attr, value);
};

/**
 * The live state of one element with dynamic attributes, paired by position with the
 * `ElementDescriptor` it renders from. It holds the DOM node hydration resolves, and
 * the attributes last rendered, which the next update diffs against.
 *
 * The slot reads the current expressions and the owner off its partial, so
 * only what varies per call travels as an argument.
 * @param {Partial} partial The partial this slot belongs to.
 * @param {ElementDescriptor} descriptor The descriptor this slot renders from.
 * @private
 */
class ElementSlot extends Slot {
    constructor(partial, descriptor) {
        super(partial, descriptor);
        this.ref = null;
        this.previousAttributes = null;
    }

    /**
     * Render the element's opening attributes, capturing them for later diffing, and
     * the attribute marking the element as tracked. The mark is written beside them
     * rather than through them: it never changes, so it needs neither escaping nor a
     * place in the diff.
     * @return {string} The attributes HTML.
     */
    toString() {
        if (__DEV__) warnUnsupportedAttribute(this.partial.constructor, this.descriptor);
        const sourceKeys = [];
        const attributes = this.buildAttributes(sourceKeys);
        this.previousAttributes = attributes;
        const html = getAttributesHTML(attributes, sourceKeys);
        return html ? `${html} ${ATTRIBUTE_ELEMENT}` : ATTRIBUTE_ELEMENT;
    }

    /**
     * Take the rendered node: the next element the render wrote (see `HydrationIndex`),
     * and write its attributes through to their properties, as an update does (see
     * `SYNC_PROPS`). The markup already sets most of them, but a `textarea` and a
     * `select` have no `value` attribute in HTML and read it from the property alone.
     * An event attribute served under another uid is renamed to the client's (see
     * `adoptEventAttribute`).
     * @param {HydrationIndex} index The hydration's node index.
     */
    hydrate(index) {
        const ref = this.ref = index.nextElement();
        if (__DEV__) checkHydratedRef(this);
        const attributes = this.previousAttributes;
        for (const attr in attributes) {
            const value = attributes[attr];
            if (isOmittedAttribute(value)) continue;
            syncProperty(ref, attr, value);
            if (attr.startsWith(ATTRIBUTE_EVENT_PREFIX) && !ref.hasAttribute(attr)) adoptEventAttribute(ref, attr, value);
        }
    }

    /**
     * Diff the element's attributes against the swapped expressions and patch the DOM.
     */
    update() {
        // No source keys: `setAttribute` always takes plain text.
        const attributes = this.buildAttributes();
        const { remove, add } = getAttributesDiff(attributes, this.previousAttributes);
        this.previousAttributes = attributes;
        // Remove attributes first so later `setAttribute` overrides if needed.
        for (let i = 0; i < remove.length; i++) {
            const attr = remove[i];
            this.ref.removeAttribute(attr);
            syncProperty(this.ref, attr, attr === 'value' ? '' : false);
        }
        // Add / update attributes.
        for (const attr in add) {
            const value = add[attr];
            this.ref.setAttribute(attr, value);
            syncProperty(this.ref, attr, value);
        }
    }

    /**
     * Build the attributes object the element is rendered and diffed against: its
     * descriptors resolved against the current expressions, each event written as the
     * data-attribute that carries its listener's index, and the root treatment. The
     * tracking mark is not among them — it is written out beside them and never
     * changes, so it is nothing to diff.
     *
     * Root treatment: the component's root element — the root partial's first element,
     * marked on its descriptor — merges the owner's `attributes`, which the owner
     * resolves. Nested partials are never the root, so they never take them. Both the
     * render and the update path go through here, so the merged attributes are on both
     * sides of the diff and survive a re-render.
     *
     * Given a set, it collects the keys whose values are HTML source (pure template
     * literals) — kept beside the object, not inside it, so `getAttributesDiff` keeps
     * comparing primitive values by identity. Only serialization reads them: an update
     * writes through `setAttribute`, which always takes plain text. Events and the
     * owner's `attributes` are plain text, and a key of the owner's `attributes`
     * colliding with a literal-marked one drops the mark.
     * @param {Array<string>} [sourceKeys] Array collecting the HTML-source keys.
     * @return {object} The attributes.
     * @private
     */
    buildAttributes(sourceKeys) {
        const { partial } = this;
        const attributes = {};
        const descriptors = this.descriptor.attributes;
        for (let i = 0; i < descriptors.length; i++) descriptors[i].applyTo(attributes, partial.expressions, partial.owner, partial.host, sourceKeys);
        if (partial.isRoot && partial.owner.rootAttributes && this.descriptor.isFirst) {
            const rootAttributes = partial.owner.rootAttributes();
            if (rootAttributes) {
                Object.assign(attributes, rootAttributes);
                if (sourceKeys) Object.keys(rootAttributes).forEach(key => removeItem(sourceKeys, key));
            }
        }
        return attributes;
    }
}

export default ElementSlot;
