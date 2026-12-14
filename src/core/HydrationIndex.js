import { ATTRIBUTE_ELEMENT, MARKER_START, MARKER_END, MARKER_RECYCLED } from './Constants.js';

/**
 * The text every recycled placeholder starts with, whatever the child's uid.
 * @type {string}
 * @private
 */
const RECYCLED_PREFIX = MARKER_RECYCLED('');

/**
 * Index the comments a render wrote: the interpolation markers in document order, and
 * the placeholders recycled children stand on by their text. A `TreeWalker` filtered
 * to comments drives the traversal, so the elements and text nodes between them are
 * skipped by the DOM itself. Any other comment is the template's own and is left out.
 * @param {Node} root The node to index.
 * @param {Array<Comment>} markers Array to fill with the markers, in document order.
 * @param {Map<string, Comment>} placeholders Map to fill with the placeholders by text.
 * @private
 */
const indexComments = (root, markers, placeholders) => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_COMMENT);
    let node = walker.nextNode();

    while (node) {
        const text = node.data;
        if (text === MARKER_START || text === MARKER_END) markers.push(node);
        else if (text.startsWith(RECYCLED_PREFIX)) placeholders.set(text, node);
        node = walker.nextNode();
    }
};

/**
 * The elements a render wrote, in document order. `querySelectorAll` returns a static
 * snapshot and never returns the node it is called on, so an element root carrying the
 * mark itself — the element a server rendered the component into — is put back in
 * front, where the render wrote it.
 * @param {Node} root The node holding the rendered content, itself included.
 * @return {NodeList|Array<Element>} The elements, in document order.
 * @private
 */
const indexElements = (root) => {
    const elements = root.querySelectorAll(`[${ATTRIBUTE_ELEMENT}]`);
    if (root.nodeType !== Node.ELEMENT_NODE) return elements;
    return root.getAttribute(ATTRIBUTE_ELEMENT) === null ? elements : [root, ...elements];
};

/**
 * The index of one hydration: a snapshot of the nodes a render produced, taken before
 * anything is hydrated, so each slot attaches to its own nodes instead of searching
 * for them.
 *
 * Elements and interpolation markers are handed out in order: hydration walks the
 * render in document order (see `Partial#hydrate`), which is the order they were
 * written in, so a cursor over each snapshot answers every slot in turn. The
 * placeholders a recycled child stands on are looked up by their text instead, since
 * the slot that places the children reaches them by child, not by position.
 *
 * It belongs to the hydration rather than to a component: it is built where the
 * content is — a freshly parsed fragment, or the element a server rendered — handed
 * down through the subtree, and dropped when the hydration ends. Nothing holds it
 * afterwards, so it cannot go stale and it keeps no DOM alive.
 *
 * Taking the snapshot up front is also what frees hydration from the DOM's current
 * shape: hydrating an occupant runs the user's `onHydrate`, which may move nodes, and
 * placing the content moves the recycled children into it, yet the nodes handed out
 * afterwards are still the ones the render wrote.
 * @param {Node} node The node holding the rendered content, itself included.
 * @private
 */
class HydrationIndex {
    constructor(node) {
        this.markers = [];
        this.placeholders = new Map();
        indexComments(node, this.markers, this.placeholders);
        this.elements = indexElements(node);
        this.cursor = 0;
        this.markerCursor = 0;
    }

    /**
     * The next element the render wrote, in document order.
     * @return {Element|undefined} The element.
     */
    nextElement() {
        return this.elements[this.cursor++];
    }

    /**
     * The next interpolation marker the render wrote, in document order. A slot takes
     * its start, hydrates its content, which takes the markers written inside it, and
     * then takes its end.
     * @return {Comment|undefined} The marker.
     */
    nextMarker() {
        return this.markers[this.markerCursor++];
    }

    /**
     * The placeholder a recycled child stands on.
     * @param {string} uid The child's uid.
     * @return {Comment|undefined} The placeholder.
     */
    placeholder(uid) {
        return this.placeholders.get(MARKER_RECYCLED(uid));
    }
}

export default HydrationIndex;
