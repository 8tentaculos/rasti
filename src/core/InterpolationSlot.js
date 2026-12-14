import Slot from './Slot.js';
import SafeHTML from './SafeHTML.js';
import HydrationIndex from './HydrationIndex.js';

import valueToString from './valueToString.js';
import isKey from './isKey.js';
import checkListItems from './checkListItems.js';
import checkAnchoredContent from './checkAnchoredContent.js';
import checkHydratedMarkers from './checkHydratedMarkers.js';
import warnRenderedSafeHTML from './warnRenderedSafeHTML.js';
import flattenList from './flattenList.js';
import parseHTML from '../utils/parseHTML.js';
import moveNode from '../utils/moveNode.js';
import increasingSubsequence from '../utils/increasingSubsequence.js';

import { MARKER_START, MARKER_END, MARKER_RECYCLED } from './Constants.js';

import __DEV__ from '../utils/dev.js';

/**
 * The comment an interpolation's content starts after.
 * @type {string}
 * @private
 */
const START = `<!--${MARKER_START}-->`;
/**
 * The comment an interpolation's content ends before.
 * @type {string}
 * @private
 */
const END = `<!--${MARKER_END}-->`;

/**
 * The context of one reconcile pass, created by the slot that renders and reaching
 * only the children its value holds directly, and the component tags among them (see
 * `renderValue`): every other partial owns a region of its own and is a boundary,
 * whose children belong to its own slots. It carries what the previous render left, what this one is collecting, and
 * what the placement that follows will need.
 * @typedef {object} ReconcilePass
 * @property {Map<any, object>|null} previous The pool of claimable children, by key,
 *     left by the slot's previous render.
 * @property {Map<any, object>|null} keyed The slot's list, collecting this render's
 *     keyed children (see `render`); null when the value is not a list.
 * @property {Array<object>|null} placed The children the previous render left standing
 *     between the slot's markers, in document order, when this render places them by
 *     walking the list (see `regenerate`); null otherwise.
 * @property {Array<object>|null} order The children the slot's list resolves, in the
 *     order this render puts them in.
 * @property {Map<object, object>} recycled The previous children this render claimed, by
 *     the candidate each replaced. A child this render mounts anew is the complement:
 *     hydration takes whatever the pass did not claim.
 * @property {HydrationIndex|null} index The index of the content this pass renders.
 * @private
 */

/**
 * Tell whether a value is safe to compare by identity: an immutable value renders the
 * same characters for as long as it is `===` to itself, which an object or a function
 * does not — its string form can change while the reference stays the same.
 * @param {any} value The value to test.
 * @return {boolean} True if the value is immutable.
 * @private
 */
const isImmutable = (value) => {
    const type = typeof value;
    return value === null || type === 'undefined' || type === 'boolean' ||
        type === 'string' || type === 'number' || type === 'bigint';
};

/**
 * Tell whether a value renders to a text node. Nullish and boolean values render
 * nothing (see `valueToString`), so they leave no node to patch.
 * @param {any} value The value to test.
 * @return {boolean} True if the value renders as non-empty text.
 * @private
 */
const rendersText = (value) => {
    const type = typeof value;
    return type === 'number' || type === 'bigint' || (type === 'string' && value !== '');
};

/**
 * Render a value as the text a parsed render would have produced. The HTML parser
 * normalizes carriage returns to line feeds while reading its input, and patching a
 * text node writes the value straight into the DOM, bypassing that pass.
 * @param {any} value The value to render.
 * @return {string} The text to write.
 * @private
 */
const toText = (value) => `${value}`.replace(/\r\n?/g, '\n');

/**
 * Tell whether two lists hold the same items in the same order.
 * @param {Array<any>} a The first list.
 * @param {Array<any>} b The second list.
 * @return {boolean} True if both lists match item by item.
 * @private
 */
const isSameOrder = (a, b) => {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) return false;
    }
    return true;
};

/**
 * The shapes a list can have, by what its items are. A <b>components</b> list holds
 * nothing but components, each with an identity of its own, so it is placed by
 * walking its children. A <b>uniform</b> list is one template repeated, each item
 * owning the nodes it renders: the items have no identity, but they are
 * interchangeable by position and can be patched where they stand. Anything else is
 * regenerated between the slot's markers.
 * @private
 */
const LIST_COMPONENTS = 'components';
const LIST_UNIFORM = 'uniform';
const LIST_OTHER = 'other';

/**
 * Classify a list by the shape of its items, in one walk. It is a question about the
 * shape alone, answered before any item renders, which is what lets the slot decide
 * how to reconcile before it evaluates anything: an item stands for a component when
 * it is a mounted child or a component tag. One component tag repeated is both, and
 * is taken as components: its items have an identity. An empty list holds no content
 * of its own and is taken as components.
 * @param {Partial} partial The partial holding the list.
 * @param {Array<any>} items The list.
 * @return {string} The list's shape.
 * @private
 */
const classifyList = (partial, items) => {
    let components = true;
    let uniform = items.length > 0 && partial.isPartial(items[0]);
    // Only a uniform list compares constructors, and it starts with a partial.
    const ItemClass = uniform ? items[0].constructor : null;

    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const isPartial = partial.isPartial(item);
        // Each shape is dropped on the first item that breaks it.
        if (components && !(isPartial ? item.isComponentTag() : partial.owner.isChild(item))) components = false;
        if (uniform && !(isPartial && item.constructor === ItemClass)) uniform = false;
        // Neither shape holds: the rest of the list cannot change the answer.
        if (!components && !uniform) return LIST_OTHER;
    }

    return components ? LIST_COMPONENTS : uniform ? LIST_UNIFORM : LIST_OTHER;
};

/**
 * The live state of one interpolation, paired by position with the
 * `InterpolationDescriptor` it renders from. It holds the comment markers hydration
 * resolves, and the value currently occupying the slot.
 *
 * It also carries the reconciliation of that region, which is the engine's core
 * algorithm: an interpolation can resolve to anything — a primitive, a nested
 * partial, a child component, an array of them — so an update either updates a
 * retained partial in place, recycles a retained child, or regenerates the content
 * and patches the DOM between the markers. Recycling is slot-local: a candidate only
 * matches against the children this slot held before.
 *
 * The slot reads the current expressions and the owner off its partial, so
 * only what varies per call travels as an argument.
 * @param {Partial} partial The partial this slot belongs to.
 * @param {InterpolationDescriptor} descriptor The descriptor this slot renders from.
 * @private
 */
class InterpolationSlot extends Slot {
    constructor(partial, descriptor) {
        super(partial, descriptor);
        // The markers hydration resolves, and the occupant.
        this.ref = null;
        this.content = null;
        // What the last render left behind, and what the next one reconciles against:
        // the keyed children it mounted, by key, and, when the value was a list of
        // components, those same children in document order.
        this.keyed = null;
        this.order = null;
        // The shape of the last rendered list (see `classifyList`), or null when the
        // occupant was not a list.
        this.strategy = null;
    }

    /**
     * Resolve the slot's value by evaluating its expression in the owner's context. A
     * list comes out flat: a nested array is not a boundary but part of the same list,
     * so its items are siblings of the rest, and an item that renders nothing is not
     * one of them.
     * @return {any} The resolved value.
     * @private
     */
    evaluate() {
        const { partial, descriptor } = this;
        const value = partial.owner.evaluate(partial.expressions[descriptor.index], 'interpolation');
        return Array.isArray(value) ? flattenList(value) : value;
    }

    /**
     * Tell whether the slot is anchored to an element instead of to markers: it writes
     * no markers of its own and patches around the element its content stands on. True
     * inside an anchored partial, which stands on the element of the component it
     * renders; `ComponentSlot` overrides it, since a component tag always resolves to
     * a single component and can stand on its element too.
     * @return {boolean} True if the slot is anchored to an element.
     * @private
     */
    isAnchored() {
        return this.partial.isAnchored();
    }

    /**
     * The element the slot's content currently stands on, around which an anchored
     * slot patches. Only meaningful while the slot is anchored.
     * @return {Node} The anchor element.
     * @private
     */
    anchorElement() {
        return this.partial.rootElement();
    }

    /**
     * The node the slot's content stands in: the anchor element's parent when the slot
     * is anchored, the markers' otherwise. The markup the slot renders is parsed for it.
     * @return {Node|null} The parent node.
     * @private
     */
    contentParent() {
        return this.isAnchored() ? this.anchorElement().parentNode : this.ref[1].parentNode;
    }

    /**
     * Render the interpolation: its value wrapped between comment markers, except when
     * the slot is anchored, in which case it is marker-less and stands on an element.
     * Records the value as the slot's occupant for the next render's reconciliation.
     * @return {string} The rendered HTML.
     */
    toString() {
        const value = this.evaluate();
        this.content = value;
        // The pass of a slot regenerating stops at the partial holding this one (see
        // `renderValue`), so this is a first render: a list opens a pass of its own, to
        // collect the keyed children it mounts (see `render`).
        const rendered = this.render(value, Array.isArray(value) ? this.makePass() : null);
        // Checked after rendering, once a nested partial has resolved its own content.
        if (__DEV__ && this.isAnchored()) checkAnchoredContent(this, value);
        // An anchored slot stands on its element; any other wraps its content in markers.
        if (this.isAnchored()) return rendered;
        return START + rendered + END;
    }

    /**
     * Render the slot's value, collecting the children of a list as it goes. A list is
     * the one place where a child changes position among its siblings, so the slot
     * remembers the ones it mounted: by key, to claim them again on its next render,
     * and, when every item stands for a component, in document order, which is then
     * the whole of what the slot holds and is how the next render places it. Anywhere
     * else an occupant is either retained in place (see `update`) or mounted anew, and
     * has neither a key to be found by nor a position of its own.
     * @param {any} value The value to render.
     * @param {ReconcilePass} [pass] Reconcile pass (see `Partial#toString`).
     * @return {string} The rendered HTML.
     * @private
     */
    render(value, pass) {
        // Only a list collects: the map it fills becomes the slot's pool for the next
        // render. Anything else holds no child worth finding again by key.
        if (!Array.isArray(value)) {
            const rendered = this.renderValue(value, pass);
            this.keyed = this.order = this.strategy = null;
            return rendered;
        }
        // A list is classified by its shape before any item renders.
        const strategy = classifyList(this.partial, value);
        pass.keyed = new Map();
        // Positions are only worth collecting for a list of components: it is the one
        // shape whose children are placed by walking them (see `placeInOrder`).
        pass.order = strategy === LIST_COMPONENTS ? [] : null;

        const rendered = value.map(item => this.renderValue(item, pass)).join('');
        // What the render collected is what the slot holds from here on. A render that
        // throws leaves the slot holding the previous one.
        this.keyed = pass.keyed;
        this.order = pass.order;
        this.strategy = strategy;
        // Checked after rendering, when the items have resolved their own occupants.
        if (__DEV__) checkListItems(this, value);
        return rendered;
    }

    /**
     * Render a single value to a string: the slot's occupant, or one item of a list
     * (see `render`). Handles the engine's own types (`SafeHTML`, nested `Partial`);
     * a child component is added to the host (matched against the pass's previous
     * occupants during an update); any other value is sanitized. The engine's own
     * types render through `toString`, called directly: only a value with no such
     * contract is coerced (see `valueToString`).
     * @param {any} value The value to render.
     * @param {ReconcilePass} [pass] Reconcile pass (see `Partial#toString`).
     * @return {string} The rendered HTML.
     * @private
     */
    renderValue(value, pass) {
        if (value instanceof SafeHTML) {
            if (__DEV__) warnRenderedSafeHTML(this, value);
            return value.toString();
        }

        const { owner, host } = this.partial;

        if (this.partial.isPartial(value)) {
            // A nested partial renders under the same host as the partial holding it.
            value.host = host;
            // A component tag is anchored: it owns no region and stands for the component
            // it renders, so it claims and is collected like one. Every other partial owns
            // the region between its markers and is a boundary: its children belong to its
            // own slots, where the slot's pool neither reaches them nor lends them its own.
            return pass && value.isComponentTag() ? value.toString(pass) : value.toString();
        }

        if (owner.isChild(value)) {
            // The previous child this candidate claims, when the slot held one under
            // its key; null when there is nothing to recycle.
            const found = pass ? this.claimRecyclable(value, value.constructor, pass) : null;
            return found ? this.renderClaimed(found, value, pass) : this.renderMounted(value, pass);
        }

        // Anything else renders as sanitized text.
        return valueToString(value, owner.sanitize);
    }

    /**
     * Render a child that stands in the slot as itself, mounted by this render, and
     * record it in the list being collected around it.
     * @param {object} child The child component.
     * @param {ReconcilePass} [pass] Reconcile pass (see `Partial#toString`).
     * @return {string} The rendered HTML.
     * @private
     */
    renderMounted(child, pass) {
        if (pass) {
            if (pass.order) pass.order.push(child);
            this.recordKeyed(pass, child.key, child);
        }
        return this.partial.host.addChild(child).toString();
    }

    /**
     * Render a previous child claimed in place of a candidate. The live child is kept
     * and moved where the candidate would have stood; the candidate only carries its
     * new props (see `finishPass`).
     * @param {object} found The previous child, claimed.
     * @param {object} candidate What claimed it: a child component, or the options a
     *     component tag would have mounted one with.
     * @param {ReconcilePass} pass Reconcile pass (see `Partial#toString`).
     * @return {string} The rendered HTML: a placeholder for the child, or nothing.
     * @private
     */
    renderClaimed(found, candidate, pass) {
        // The live child takes the candidate's place in everything the pass collects.
        if (pass.order) pass.order.push(found);
        this.partial.host.addChild(found);
        pass.recycled.set(candidate, found);
        this.recordKeyed(pass, found.key, found);
        // A child the walk places is already standing where the walk will find it, so
        // it writes no placeholder to be replaced.
        if (pass.placed) return '';
        return `<!--${MARKER_RECYCLED(found.uid)}-->`;
    }

    /**
     * Claim a recyclable previous occupant for a candidate child: the one the slot held
     * under the candidate's key, when it is of the candidate's class and no other
     * candidate claimed it already. Claiming is slot-local: the pool only holds this slot's own previous
     * occupants, and is out of reach inside any partial but a component tag, whose
     * children are local to it (see `renderValue`).
     * @param {object} candidate The candidate: a child component, or the options a
     *     component tag would mount one with. Either carries the key it claims by.
     * @param {Function} type The candidate's component class.
     * @param {ReconcilePass} pass Reconcile pass holding the pool.
     * @return {object|null} The claimed previous child, or `null`.
     * @private
     */
    claimRecyclable(candidate, type, pass) {
        if (!isKey(candidate.key) || !pass.previous) return null;

        const prev = pass.previous.get(candidate.key);
        if (!prev || prev.constructor !== type) return null;
        // A key is claimed once: a claimed child is recorded under it right away. The
        // pool itself is left as it is, so a render that throws leaves it whole.
        if (pass.keyed && pass.keyed.get(candidate.key) === prev) return null;
        return prev;
    }

    /**
     * Record a child under its key in the list being collected around it (see
     * `render`). An unkeyed child has no identity among its siblings, and outside a
     * list there is nothing collecting: neither is recorded.
     * @param {ReconcilePass} pass The reconcile pass holding the list.
     * @param {any} key The child's key.
     * @param {object} child The child component.
     * @private
     */
    recordKeyed(pass, key, child) {
        if (isKey(key) && pass.keyed) pass.keyed.set(key, child);
    }

    /**
     * Resolve the slot's comment markers around its occupant, which is hydrated in
     * between. An anchored slot writes no markers, so there is nothing to locate.
     * @param {HydrationIndex} index The hydration's node index.
     */
    hydrate(index) {
        const anchored = this.isAnchored();
        // The start marker, the content between, then the end marker that closes it.
        const start = anchored ? null : index.nextMarker();
        this.hydrateValue(this.content, index);
        if (anchored) return;
        const end = index.nextMarker();
        if (__DEV__) checkHydratedMarkers(start, end);
        this.ref = [start, end];
    }

    /**
     * Recurse hydration into a value, hydrating the child components it holds where the
     * walk reaches them: a nested partial hydrates its own slots and arrays recurse,
     * so the whole occupant is attached in document order. Primitives carry no refs
     * and are skipped.
     *
     * A child the render claimed from the previous one is left alone: it is already
     * live, and the pass moves it onto the placeholder that stands for it. Every other
     * child was mounted by this render and hydrates from the same index, its nodes
     * having been written out by it.
     * @param {any} value The value to hydrate.
     * @param {HydrationIndex} index The hydration's node index.
     * @param {ReconcilePass} [pass] The reconcile pass the slot rendered the value
     *     under, which tells the children it claimed. Absent when every child was
     *     mounted anew.
     * @private
     */
    hydrateValue(value, index, pass) {
        const { owner } = this.partial;
        if (this.partial.isPartial(value)) {
            // A nested partial hydrates its own slots.
            value.hydrate(index);
        } else if (Array.isArray(value)) {
            // A list hydrates item by item, in document order.
            for (let i = 0; i < value.length; i++) this.hydrateValue(value[i], index, pass);
        } else if (owner.isChild(value) && !(pass && pass.recycled.has(value))) {
            // A child this render mounted; a claimed one is already live.
            owner.hydrateChild(value, index);
        }
    }

    /**
     * Reconcile the slot against its previous occupant.
     */
    update() {
        const { partial } = this;
        const value = this.evaluate();
        if (__DEV__ && this.isAnchored()) checkAnchoredContent(this, value);
        const prev = this.content;
        // Retained text: an immutable value renders the same characters for as long as
        // it is `===` to itself, so an unchanged one leaves the DOM already correct —
        // whether it holds a text node or, for a value that renders nothing, no node at
        // all. A changed one is written into the node the previous render left, which
        // both values having text to render is what guarantees is there. An anchored
        // slot never takes this path: it resolves to a component, which is not immutable.
        if (isImmutable(value) && isImmutable(prev)) {
            if (value === prev) return;
            if (rendersText(value) && rendersText(prev) && this.updateText(value)) return;
        }
        // Retained nested partial: same call site → update in place, recursively. Every
        // partial has somewhere to patch: its own markers, or, when anchored, the
        // element of the component it renders.
        if (partial.isPartial(value) && partial.isPartial(prev) && value.constructor === prev.constructor) {
            prev.update(value.expressions);
            return;
        }
        // A lone component tag is the component it mounts, so on either side it reconciles
        // as that child, whichever call site wrote it.
        const child = this.occupantChild(prev);
        // Retained single child: same key/type → recycle in place, without moving the DOM.
        if (child && partial.owner.isChild(value) && this.canRecycle(child, value.constructor, value.key)) {
            this.recycleInPlace(child, value);
            this.content = child;
            return;
        }
        // A tag from another call site takes over the previous child and reconciles
        // against it as its own.
        if (child && partial.isPartial(value) && value.isComponentTag()) {
            value.host = partial.host;
            value.adopt(child);
            this.content = value;
            return;
        }
        // Retained list of one template repeated: its items have no identity of their
        // own, so each is patched where it stands and the content moves through the DOM.
        if (this.canUpdateItems(value)) {
            this.updateItems(value);
            return;
        }
        // Anything else: regenerate the slot's content and patch the DOM.
        this.regenerate(value);
    }

    /**
     * Write a value into the text node the slot's previous render left between its
     * markers. The region has to be that node and nothing else: a render that put
     * anything more there is not one this can patch.
     * @param {any} value The new value.
     * @return {boolean} True if the text was patched.
     * @private
     */
    updateText(value) {
        const [start, end] = this.ref;
        const node = start.nextSibling;
        // The region must be a single text node.
        if (node !== end.previousSibling || node.nodeType !== Node.TEXT_NODE) return false;

        node.nodeValue = toText(value);
        this.content = value;
        return true;
    }

    /**
     * The child an occupant stands for: the occupant itself when it is a child, or the
     * one a lone component tag mounted.
     * @param {any} value The occupant.
     * @return {object|null} The child, or `null` for any other occupant.
     * @private
     */
    occupantChild(value) {
        const { partial } = this;
        if (partial.owner.isChild(value)) return value;
        return partial.isPartial(value) && value.isComponentTag() ? value.slots[0].content : null;
    }

    /**
     * The pool a single keyed occupant leaves: it is a child of this interpolation like
     * the items of a list, so a list that takes its place can claim it by key.
     * @return {Map<any, object>|null} The child under its key, or `null` when the
     *     occupant stands for no keyed child.
     * @private
     */
    keyedOccupant() {
        const child = this.occupantChild(this.content);
        return child && isKey(child.key) ? new Map([[child.key, child]]) : null;
    }

    /**
     * Tell whether a previous child can be recycled for a candidate of a given type
     * and key: it must be of the candidate's class and, when either is keyed, carry
     * the same key. A key identifies a child within its class.
     * @param {object} prev The previous child.
     * @param {Function} type The candidate's component class.
     * @param {any} key The candidate's key.
     * @return {boolean} True if `prev` can be recycled.
     * @private
     */
    canRecycle(prev, type, key) {
        if (prev.constructor !== type) return false;
        return isKey(key) || isKey(prev.key) ? prev.key === key : true;
    }

    /**
     * Recycle a retained single child without moving its DOM: re-register it,
     * run its recycle hook, and hand it the candidate's new props.
     * @param {object} prev The retained child (kept).
     * @param {object} candidate The candidate (see `renderClaimed`).
     * @private
     */
    recycleInPlace(prev, candidate) {
        const { host } = this.partial;
        host.addChild(prev);
        host.moveChild(prev, null);
        host.reuseChild(prev, candidate);
    }

    /**
     * Tell whether the slot can update a new list where its items stand: both renders
     * are the same template repeated, so the items are interchangeable by position,
     * and a list that lost items can say where the ones it dropped begin.
     * @param {any} value The new value.
     * @return {boolean} True if the list can be updated in place.
     * @private
     */
    canUpdateItems(value) {
        const items = this.content;
        // Both renders are one template repeated, and the same one.
        if (this.strategy !== LIST_UNIFORM || !Array.isArray(value)) return false;
        if (classifyList(this.partial, value) !== LIST_UNIFORM) return false;
        if (value[0].constructor !== items[0].constructor) return false;
        // A shorter list needs the node where its dropped items begin.
        return value.length >= items.length || !!items[value.length].firstNode();
    }

    /**
     * Update a list of partials where they stand. The items are one template repeated,
     * so the ones both renders hold are patched in place with the new expressions, in
     * order; a longer list renders what it gained before the end marker, and a shorter
     * one drops the nodes of the items it no longer holds.
     *
     * Nothing is claimed by identity here, because an item has none: its DOM stays with
     * its position and the content moves through it. An item that must keep its
     * identity has to be a keyed component, which the list then holds directly.
     * @param {Array<Partial>} value The new list.
     * @private
     */
    updateItems(value) {
        const items = this.content;
        const overlap = Math.min(items.length, value.length);
        // Patch the items both renders hold, in place.
        for (let i = 0; i < overlap; i++) items[i].update(value[i].expressions);
        // The retained items are the live ones; the candidates that matched them are
        // read for their expressions and discarded. A list of the same length keeps
        // holding the same array.
        if (value.length > overlap) {
            const added = value.slice(overlap);
            this.appendItems(added);
            this.content = items.concat(added);
        } else if (items.length > overlap) {
            this.dropItems(items[overlap]);
            this.content = items.slice(0, overlap);
        }
    }

    /**
     * Render the items a list gained and place them at its end, before the slot's end
     * marker.
     * @param {Array<Partial>} items The items to add.
     * @private
     */
    appendItems(items) {
        const pass = this.makePass();
        // Render the new items and index them before they are inserted.
        const fragment = parseHTML(items.map(item => this.renderValue(item, pass)).join(''), this.contentParent());
        pass.index = new HydrationIndex(fragment);
        // Insert them before the end marker, then attach what they hold.
        const end = this.ref[1];
        end.parentNode.insertBefore(fragment, end);
        this.hydrateValue(items, pass.index, pass);
    }

    /**
     * Remove the nodes of the items a list dropped: everything from where the first of
     * them begins to the slot's end marker. The components they held are destroyed with
     * the rest of the ones this render left out of the host's children.
     * @param {Partial} first The first item the list no longer holds.
     * @private
     */
    dropItems(first) {
        const end = this.ref[1];
        // From the first dropped item up to, but not including, the end marker.
        const range = document.createRange();
        range.setStartBefore(first.firstNode());
        range.setEndBefore(end);
        range.deleteContents();
    }

    /**
     * Regenerate the slot's content: render the new value (recycling matched
     * children, mounting new ones), place the fragment, then hydrate and
     * reconcile props. Placement is the only fork — markers vs the anchored
     * element's parent.
     * @param {any} value The new value.
     * @private
     */
    regenerate(value) {
        // The keyed children of the previous render are the pool this one claims from:
        // the ones its list collected, or the single child it held.
        const pass = this.makePass(this.keyed || this.keyedOccupant());
        // The children of a list the slot placed itself stand between its markers, in
        // that order, so a render that resolves to a list of components again keeps
        // them where they are instead of rendering them back into position. Decided
        // here, from the list's shape, before anything renders: every child the render
        // claims reads it to know whether to write a placeholder.
        const walks = this.order && Array.isArray(value) && classifyList(this.partial, value) === LIST_COMPONENTS;
        pass.placed = walks ? this.order : null;
        // Renders the new value, which replaces `this.keyed` and `this.order` with what
        // it collects: from here on `pass.placed` is the old order and `this.order` the
        // new one.
        const fragment = parseHTML(this.render(value, pass), this.contentParent());
        // Indexed before the fragment is inserted, so the walk covers the new content
        // alone: it answers both for the placeholders of the recycled children and for
        // the refs of everything mounted anew.
        pass.index = new HydrationIndex(fragment);
        // A walk is worth what the render kept: with nothing claimed the whole region
        // is rewritten, which the marker path does in a single call.
        if (this.isAnchored()) this.placeAnchored(fragment, pass, value);
        // Both renders resolved to a list of components and this one kept some of the
        // previous children: the walk moves them instead of rewriting the region.
        else if (pass.placed && pass.recycled.size) this.placeInOrder(fragment, pass, value);
        else this.placeBetweenMarkers(fragment, pass, value);
        // Hand the recycled children their new props.
        this.finishPass(pass);
        // A recycled candidate is discarded in `finishPass`, so the slot remembers the
        // retained instance it matched instead: the next update reconciles against a
        // live occupant. A list is never read back — it reconciles through the keyed
        // pool, not through the occupant — so only a single child is resolved.
        this.content = pass.recycled.get(value) || value;
    }

    /**
     * Place a list of components by walking it. What stands between the slot's markers
     * is its children's elements and nothing else, so each child is taken to its place
     * instead of being rendered back into one: the ones the render kept move only when
     * the order moved them, the ones it mounted arrive in the fragment, and the ones it
     * dropped are removed.
     * @param {DocumentFragment} fragment The new content.
     * @param {ReconcilePass} pass The reconcile pass.
     * @param {any} value The rendered value.
     * @private
     */
    placeInOrder(fragment, pass, value) {
        const { host } = this.partial;
        // The order this render resolved, against the one standing in the DOM.
        const { order } = this;
        const { placed } = pass;
        const end = this.ref[1];
        const parent = end.parentNode;
        // Recycle the children that stay: they are reused whether or not they move.
        pass.recycled.forEach(found => host.moveChild(found, null));
        // The new children arrive together at the end of the slot, where they hydrate
        // before being taken to their place. A list that claimed every child mounted
        // none, and an item here is a component tag or a mounted child, neither of which
        // writes a node of its own: there is nothing left to attach.
        parent.insertBefore(fragment, end);
        if (pass.recycled.size < order.length) this.hydrateValue(value, pass.index, pass);
        // The same children in the same order: nothing to place, nothing to remove.
        if (isSameOrder(placed, order)) return;
        // Where each child stood. A child the render mounted has none, so it never
        // counts as being in place.
        const previousIndex = new Map();
        for (let i = 0; i < placed.length; i++) previousIndex.set(placed[i], i);
        // The new order read as previous positions, and a mark on every previous child
        // the render kept; a mounted child has no position and reads as -1.
        const kept = [];
        const sequence = order.map(child => {
            const index = previousIndex.get(child);
            if (typeof index === 'undefined') return -1;
            kept[index] = true;
            return index;
        });
        // Remove what the list dropped first, so what is left is what the walk reads.
        // Destroying a child does not touch the DOM, and the component destroys the
        // ones this render left out of its children.
        for (let i = 0; i < placed.length; i++) {
            if (!kept[i]) placed[i].el.remove();
        }
        // The children whose previous positions already ascend are the ones that can
        // stay put, and the longest such run is the fewest moves the order can be
        // reached in. Every other child is moved before the one that follows it, which
        // is placed by the time it is reached. `stable` holds those positions, which
        // are positions into `order`, ascending.
        const stable = increasingSubsequence(sequence);
        let last = stable.length - 1;
        // Walked from the end, so `next` is always the child already in place.
        let next = end;
        for (let i = order.length - 1; i >= 0; i--) {
            const { el } = order[i];
            if (last >= 0 && stable[last] === i) last--;
            else if (el.nextSibling !== next) moveNode(el, next);
            next = el;
        }
    }

    /**
     * Place a fresh fragment between the slot's markers, put the pass's children in
     * it, and remove the old content once they are in place.
     * @param {DocumentFragment} fragment The new content.
     * @param {ReconcilePass} pass The reconcile pass.
     * @param {any} value The rendered value.
     * @private
     */
    placeBetweenMarkers(fragment, pass, value) {
        const [start, end] = this.ref;
        // Insert the new content.
        let divider;
        if (start.nextSibling === end) {
            // The slot is empty: insert directly before the end marker.
            end.parentNode.insertBefore(fragment, end);
        } else {
            // Insert a divider so the old content can be removed after the children are placed.
            divider = document.createComment('');
            end.parentNode.insertBefore(divider, end);
            end.parentNode.insertBefore(fragment, end);
        }
        // Place the children.
        const { host } = this.partial;
        const { index } = pass;
        // Move the recycled children onto the placeholders that stand for them.
        pass.recycled.forEach(found => host.moveChild(found, index.placeholder(found.uid)));
        // Attach the new content: the nested partials' refs and the children this
        // render mounted, which the walk hydrates where it reaches them.
        this.hydrateValue(value, index, pass);
        // Remove the old content.
        if (divider) {
            if (start.nextSibling === divider) {
                divider.remove();
            } else {
                const range = document.createRange();
                range.setStartAfter(start);
                range.setEndAfter(divider);
                range.deleteContents();
            }
        }
    }

    /**
     * Place a fresh fragment next to the slot's anchor element and swap it in. An
     * anchored slot has no markers, so its content stands on that element (which can
     * be moved around the DOM by hand).
     * @param {DocumentFragment} fragment The new content.
     * @param {ReconcilePass} pass The reconcile pass.
     * @param {any} value The rendered value.
     * @private
     */
    placeAnchored(fragment, pass, value) {
        const element = this.anchorElement();
        const parent = element.parentNode;
        const divider = document.createComment('');
        // Insert the new content.
        parent.insertBefore(divider, element.nextSibling);
        parent.insertBefore(fragment, divider.nextSibling);
        // Place the child. An anchored slot resolves to a single component, and it is
        // mounted anew: a retained one is recycled in place and never reaches here.
        this.hydrateValue(value, pass.index, pass);
        // Remove the old content.
        if (element.nextSibling === divider) parent.removeChild(element);
        parent.removeChild(divider);
    }

    /**
     * Build a reconcile pass around a pool of claimable children, the keyed ones the
     * slot held on its previous render. The pool belongs to the slot doing the
     * regenerating, and only the children its value holds directly claim from it (see
     * `renderValue`). Null where there is nothing to claim: a first render, or a slot
     * whose previous occupant held no keyed child.
     * @param {Map<any, object>} [previous] The keyed children of the previous render.
     * @return {ReconcilePass} The reconcile pass.
     * @private
     */
    makePass(previous = null) {
        // `previous` is what the last render left; `keyed`, `order` and `recycled` are
        // filled as this one walks (see `render` and `renderValue`); `placed` and
        // `index` are set by `regenerate`, around the render.
        return {
            previous,
            keyed : null,
            placed : null,
            order : null,
            recycled : new Map(),
            index : null
        };
    }

    /**
     * Hand the recycled children the props of the candidates they replaced.
     * @param {ReconcilePass} pass The reconcile pass.
     * @private
     */
    finishPass(pass) {
        const { host } = this.partial;
        pass.recycled.forEach((found, candidate) => host.reuseChild(found, candidate));
    }
}

export default InterpolationSlot;
