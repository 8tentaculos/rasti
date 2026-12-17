/**
 * @module core/Constants
 * Wire-format strings used by the render engine. Every attribute and marker a
 * component writes to the DOM comes from here, so this module describes the whole
 * wire format in one place. It is internal: server and client match because they run
 * the same version of Rasti.
 * @private
 */

/**
 * Data-attribute marking an element the engine tracks. It has no value: hydration
 * takes the marked elements back in the order the render wrote them.
 * @type {string}
 * @private
 */
export const ATTRIBUTE_ELEMENT = 'data-rst';

/**
 * The start every event data-attribute name shares.
 * @type {string}
 * @private
 */
export const ATTRIBUTE_EVENT_PREFIX = 'data-rst-on-';

/**
 * Event data-attribute, given the position of the event type in the component's
 * `EventsManager` and the component uid.
 * @type {Function}
 * @private
 */
export const ATTRIBUTE_EVENT = (type, uid) => `${ATTRIBUTE_EVENT_PREFIX}${type}-${uid}`;

/**
 * Interpolation start marker. Markers carry no id: hydration takes them in document
 * order, pairing each start with its end.
 * @type {string}
 * @private
 */
export const MARKER_START = 'rst-s';

/**
 * Interpolation end marker.
 * @type {string}
 * @private
 */
export const MARKER_END = 'rst-e';

/**
 * Placeholder marker for a recycled component, given its uid.
 * @type {Function}
 * @private
 */
export const MARKER_RECYCLED = uid => `rst-r-${uid}`;
