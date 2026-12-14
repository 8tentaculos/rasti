import warnTemplate from './warnTemplate.js';

import { ATTRIBUTE_ELEMENT, MARKER_START, MARKER_END } from './Constants.js';

import __DEV__ from '../utils/dev.js';

/**
 * Matches an interpolation marker, or an element carrying the tracking mark.
 * @type {RegExp}
 * @private
 */
const RENDERED_MARKUP = __DEV__ ?
    new RegExp(`<!--(?:${MARKER_START}|${MARKER_END})-->|\\s${ATTRIBUTE_ELEMENT}(?=[\\s>/=])`) :
    null;

/**
 * Warn once per call site about a `SafeHTML` holding markup rendered by Rasti.
 * Hydration takes the elements and markers a render wrote in document order and does
 * not walk into `SafeHTML`, so the ones inside it would be taken for the slots after
 * it. Development only.
 * @param {InterpolationSlot} slot The slot rendering the value.
 * @param {SafeHTML} value The value.
 * @module
 * @private
 */
export default function warnRenderedSafeHTML(slot, value) {
    const { partial, descriptor } = slot;
    if (descriptor.warned || !RENDERED_MARKUP.test(value.toString())) return;
    const { source } = partial.constructor;
    warnTemplate(
        partial.constructor,
        descriptor,
        source && source.expressions[descriptor.index],
        'Rasti markup in safe HTML\n' +
        'A render takes back the elements and markers it wrote in document order, and\n' +
        'does not look into safe HTML, so markup rendered by Rasti inside it (a\n' +
        'component\'s `toString()`) is taken for the parts of the template after it.\n' +
        'Interpolate the component or the partial itself instead.'
    );
}
