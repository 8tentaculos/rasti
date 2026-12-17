import createDevelopmentErrorMessage from '../utils/createDevelopmentErrorMessage.js';

import { MARKER_START, MARKER_END } from './Constants.js';

/**
 * Describe the node a slot took for one of its markers.
 * @param {Comment} [node] The node taken.
 * @return {string} The description.
 * @private
 */
const describe = node => node ? `<!--${node.data}-->` : 'nothing';

/**
 * Reject markers that are not the ones the slot wrote. Markers are handed out in
 * document order (see `HydrationIndex`), so a DOM that does not hold what the render
 * produced hands a slot a marker of the wrong kind, or a start with no end, and every
 * slot after it the markers of the one before. Checking each slot's pair keeps the
 * failure where it happens. A slot left with no markers at all is let through: an
 * element given to a component with content of its own holds none. Development only.
 * @param {Comment} [start] The marker taken as the start.
 * @param {Comment} [end] The marker taken as the end.
 * @module
 * @private
 */
export default function checkHydratedMarkers(start, end) {
    if (!start && !end) return;
    if (start && start.data === MARKER_START && end && end.data === MARKER_END) return;
    throw new Error(createDevelopmentErrorMessage(
        'Hydration mismatch\n' +
        'Hydration takes the interpolation markers a render wrote in document order, and\n' +
        `the DOM does not hold them: an interpolation took ${describe(start)} as its start\n` +
        `and ${describe(end)} as its end.\n\n` +
        'Hydrating server-rendered markup requires the server and the client to render\n' +
        'the same template from the same version of Rasti, so the markup they produce\n' +
        'matches node for node. Safe HTML must not hold markup rendered by Rasti.'
    ));
}
