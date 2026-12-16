import View from './View.js';
import Model from './Model.js';
import SafeHTML from './core/SafeHTML.js';
import Partial from './core/Partial.js';
import HydrationIndex from './core/HydrationIndex.js';
import ExpressionDescriptor from './core/ExpressionDescriptor.js';
import EventsManager from './core/EventsManager.js';

import validateListener from './utils/validateListener.js';
import getResult from './utils/getResult.js';
import assignOption from './utils/assignOption.js';
import viewOptions from './utils/viewOptions.js';
import parseHTML from './utils/parseHTML.js';
import isVoidElement from './utils/isVoidElement.js';
import replaceNode from './utils/replaceNode.js';
import createDevelopmentErrorMessage from './utils/createDevelopmentErrorMessage.js';
import createDevelopmentWarningMessage from './utils/createDevelopmentWarningMessage.js';
import createProductionErrorMessage from './utils/createProductionErrorMessage.js';
import formatTemplateSource from './utils/formatTemplateSource.js';

import { ATTRIBUTE_ELEMENT } from './core/Constants.js';

import __DEV__ from './utils/dev.js';

/**
 * Same as getResult, but pass context as argument to the expression, so an arrow function
 * can read the component without being bound to it. Used for every piece of template code
 * a component evaluates while rendering: `template()` itself and the expressions inside
 * the partials it returns.
 * @param {any} expression The expression to be evaluated.
 * @param {any} context The context to call the expression with.
 * @param {string} [meta] Optional metadata about the expression type for error messages.
 * @return {any} The result of the evaluated expression.
 * @private
 */
const getExpressionResult = (expression, context, meta) => {
    try {
        if (typeof expression !== 'function') return expression;
        // In development, detect uninstantiated Component classes and provide a helpful error.
        // This typically happens when a component tag is malformed and not properly expanded.
        if (__DEV__ && expression.prototype instanceof Component) {
            throw new Error(
                `Received uninstantiated Component class "${expression.name || 'Anonymous'}". ` +
                'This usually happens when a component tag is malformed (e.g., missing closing tag or typo). ' +
                'If that\'s not the case, make sure to instantiate child components using a component tag, mount(), or new.'
            );
        }

        return expression.call(context, context);
    } catch (error) {
        if (meta && !error._rasti) {
            let message;

            if (__DEV__) {
                // The source only locates an expression that belongs to the template, so it
                // is left out for the ones that don't, `template()` itself among them.
                const formattedSource = formatTemplateSource(context.source, expression);
                message = createDevelopmentErrorMessage(
                    `Error in ${context.constructor.name}#${context.uid} (${meta})\n${error.message}` +
                    (formattedSource ? `\n\nTemplate source:\n\n${formattedSource}` : '')
                );
            } else {
                message = createProductionErrorMessage(`Error in ${context.constructor.name}#${context.uid} expression`);
            }

            const enhancedError = new Error(message, { cause : error });
            enhancedError._rasti = true;

            throw enhancedError;
        }

        throw error;
    }
};

/**
 * Throw a component error. Call sites pass the development message as
 * `__DEV__ && \`...\`` so the long string is dead code when `__DEV__` is false.
 * @param {string|boolean} devMessage The development message, or `false` when `__DEV__` is false.
 * @param {string} prodMessage The short production message.
 * @private
 */
const throwComponentError = (devMessage, prodMessage) => {
    throw new Error(__DEV__ ?
        createDevelopmentErrorMessage(devMessage) :
        createProductionErrorMessage(prodMessage));
};

/**
 * Tell whether an expression is a component class (used by the template engine to
 * detect component tags).
 * @param {any} expression The expression to check.
 * @return {boolean} True if it is a `Component` subclass.
 * @private
 */
const isComponentClass = (expression) => !!(expression && expression.prototype instanceof Component);

/**
 * The model `inject` returns when no parent provides the context: one instance shared
 * by every consumer, empty and frozen so no consumer can write state the others read.
 * @type {Model}
 * @private
 */
const EMPTY_CONTEXT = new Model();
// A frozen object fails on `set` and `on` with a `TypeError` about read-only
// properties; development builds throw a message that names the cause instead.
if (__DEV__) {
    EMPTY_CONTEXT.set = EMPTY_CONTEXT.on = () => throwComponentError(
        'No provider for this context: the empty model returned by `inject` cannot be set or listened to.',
        'No provider for this context'
    );
}
Object.freeze(EMPTY_CONTEXT);

/**
 * The component classes already warned about reading a context before their first
 * render, and about a `provide()` whose shape changed: each warning prints once per
 * class, not once per instance or render. Development only.
 * @type {WeakSet<Function>}
 * @private
 */
const warnedInjectBeforeRender = __DEV__ ? new WeakSet() : null;
const warnedProvidedShape = __DEV__ ? new WeakSet() : null;

/**
 * Warn when a component reads a context before a parent adopted it: in the constructor
 * or in `onCreate` there is no parent to search from, and `inject` returns the empty
 * model. A root component reading in its template has none either, and is not warned.
 * Development only.
 * @param {Component} component The component calling `inject`.
 * @private
 */
const warnInjectBeforeRender = (component) => {
    const { constructor } = component;
    if (warnedInjectBeforeRender.has(constructor)) return;
    warnedInjectBeforeRender.add(constructor);
    console.warn(createDevelopmentWarningMessage(
        `\`inject\` called before ${constructor.name}#${component.uid} was rendered\n` +
        'A component reads the contexts of its parents from its first render on. In the\n' +
        'constructor and in `onCreate` it has no parent yet, so `inject` returns an empty model.\n' +
        '\n' +
        'Read the context in the template, or in `onHydrate`.'
    ));
};

/**
 * Warn when `provide()` returns a different shape than the contexts it created: a key
 * added or dropped, or a property added or dropped inside one. A consumer keeps the
 * model it found, so a key added later is not seen by those already rendered, and a
 * model only has accessors for the properties it was created with. Development only.
 * @param {Component} component The providing component.
 * @param {object|null} provided What `provide()` returned on this render.
 * @private
 */
const checkProvidedShape = (component, provided) => {
    const { constructor, contexts } = component;
    if (warnedProvidedShape.has(constructor)) return;
    const keys = provided ? Reflect.ownKeys(provided) : [];
    const changes = [];
    keys.forEach(key => {
        if (!(key in contexts)) {
            changes.push(`- ${String(key)}: added`);
            return;
        }
        const before = Object.keys(contexts[key].attributes);
        const now = Object.keys(provided[key]);
        const added = now.filter(property => !before.includes(property));
        const dropped = before.filter(property => !now.includes(property));
        if (added.length) changes.push(`- ${String(key)}: added ${added.join(', ')}`);
        if (dropped.length) changes.push(`- ${String(key)}: dropped ${dropped.join(', ')}`);
    });
    Reflect.ownKeys(contexts).forEach(key => {
        if (!keys.includes(key)) changes.push(`- ${String(key)}: dropped`);
    });
    if (!changes.length) return;
    warnedProvidedShape.add(constructor);
    console.warn(createDevelopmentWarningMessage(
        `\`provide()\` of ${constructor.name}#${component.uid} changed between renders\n` +
        changes.join('\n') + '\n' +
        '\n' +
        'A consumer keeps the context model it found first, and a model only reads the\n' +
        'properties it was created with. Return the same keys, with the same properties,\n' +
        'on every render, using `null` for a value that is absent.'
    ));
};

/**
 * Throw when a component's root template does not resolve to a single element.
 * `this.el` is the first element the root partial renders, so anything written
 * beside it is rendered once and then left out of every update, move and destroy.
 * A transparent root is valid: it renders no element of its own, and the component
 * adopts the one its interpolation resolves to — which is what makes that component a
 * container. A lone component tag is the same shape.
 *
 * Development only, as a module function so it is dropped from production builds:
 * a root template is authored, not data-driven, so the mistake surfaces the first
 * time the component renders in development.
 * @param {Component} component The component adopting the root partial.
 * @private
 */
const checkRootStructure = (component) => {
    const { rootPartial } = component;
    if (rootPartial.isTransparent() || rootPartial.constructor.singleRoot) return;
    // A component class left as a tag name means the component tag is malformed, so
    // the markup around it could not be read either. Rendering it reports the
    // malformed tag, which is the actual mistake.
    const malformedTag = rootPartial.constructor.parts.some(part =>
        part instanceof ExpressionDescriptor && isComponentClass(rootPartial.expressions[part.index]));
    if (malformedTag) return;
    throw new Error(createDevelopmentErrorMessage(
        `Invalid root template in ${component.constructor.name}#${component.uid}\n` +
        'A component\'s template must have a single root element, or render a single component.\n\n' +
        'Valid examples:\n' +
        '- `<div>content</div>`\n' +
        '- `<${MyComponent} />`\n\n' +
        'Invalid examples:\n' +
        '- `<div></div><div></div>`  (multiple root elements)\n' +
        '- `text <div></div>`  (text outside the root element)'
    ));
};

/*
 * These option keys will be extended on the component instance.
 */
const componentOptions = new Set(['key', 'state', 'onCreate', 'onChange', 'onHydrate', 'onBeforeRecycle', 'onRecycle', 'onBeforeUpdate', 'onUpdate']);

/**
 * Extract the props from a component's options: every option that is neither a
 * component nor a view option. The constructor does the same in the pass that assigns
 * the rest.
 * @param {object} options The component options.
 * @return {object} The props.
 * @private
 */
const extractProps = (options) => {
    const props = {};
    for (const key in options) {
        if (!componentOptions.has(key) && !viewOptions.has(key)) props[key] = options[key];
    }
    return props;
};

/**
 * Call-site identity for the wrapper a container's root is built from (`${child}`).
 * Every one of them has that same shape, so one interned `strings` array is enough:
 * `Partial.create` caches a single subclass and the root stays reconcilable
 * across renders.
 * @type {Array<string>}
 * @private
 */
const CONTAINER_STRINGS = ['', ''];

/**
 * Resolve a component's `attributes`, which its root element merges. Installed as the
 * adapter's `rootAttributes` only when the component has `attributes`.
 * @return {object} The resolved attributes.
 * @private
 */
function resolveRootAttributes() {
    return getResult(this.component.attributes, this.component);
}

/**
 * The adapter a component hands to its template engine: the same object is the
 * partial's owner and, while it renders, its host. It is created once per component
 * (in `ensureEngine`) and shared by the root partial and every nested partial.
 * Every component-specific concern the engine needs is exposed here,
 * so the engine never has to name `Component`: the engine declares what it expects as
 * the `ComponentAdapter` typedef (see `Partial`), and this class implements it.
 * @param {Component} component The owning component.
 * @private
 */
class ComponentAdapter {
    constructor(component) {
        this.component = component;
        // `null` when the component has no `attributes`, so the root element skips the call.
        this.rootAttributes = component.attributes ? resolveRootAttributes : null;
    }

    evaluate(expression, meta) {
        return getExpressionResult(expression, this.component, meta);
    }

    registerListener(listener, type, owner) {
        const { eventsManager } = this.component;
        const attribute = eventsManager.attribute(type);
        // A falsy listener binds nothing: no index leaves the attribute out.
        if (!listener) return { attribute, index : null };
        // The host delegates the listener, so it runs in the order of the DOM, and records
        // the owner it runs as when it is not the host itself: slotted content.
        return { attribute, index : eventsManager.addListener(listener, owner === this ? undefined : owner.component) };
    }

    addChild(child) {
        return this.component.addChild(child);
    }

    isChild(value) {
        return value instanceof Component;
    }

    // Does not read `this`: the engine passes it around unbound.
    sanitize(value) {
        return Component.sanitize(value);
    }

    moveChild(child, placeholder) {
        return child.recycle(placeholder);
    }

    hydrateChild(child, index) {
        return child.hydrate(index);
    }

    // The candidate is a component an expression built, which is then destroyed, or
    // the options a component tag would have built one with.
    reuseChild(child, candidate) {
        const built = candidate instanceof Component;
        this.component.propsQueue.push([child, built ? candidate.props : extractProps(candidate)]);
        if (built) candidate.destroy();
    }
}

/**
 * Tags whose content is text, where the default template renders no content.
 * @type {RegExp}
 * @private
 */
const RE_TEXT_TAG = /^(?:textarea|script|style|title)$/i;

/**
 * The served roots a hydration has taken, so the next component hydrated into the
 * same container takes the next one.
 * @type {WeakSet<Element>}
 * @private
 */
const hydratedRoots = new WeakSet();

/**
 * The node to index when hydrating a component the server rendered into a container:
 * the component's root element. A component's template has a single root, so
 * everything it rendered is inside that element and the walk skips whatever else the
 * container holds — the rest of the page, when the container is `document.body`.
 *
 * The root is the container itself when it carries the mark. Otherwise it is the first
 * outermost marked element inside it that no hydration has taken, whether a child of
 * the container or wrapped in static markup: components hydrated one after another
 * into the same container take the roots in the order the server wrote them, as
 * mounting appends them. Falls back to the container when it holds none.
 * @param {Element} container The element the server rendered the component into.
 * @return {Element} The node to index.
 * @private
 */
const hydrationRoot = (container) => {
    let root = container.hasAttribute(ATTRIBUTE_ELEMENT) ? container : null;
    if (!root) {
        let outermost = null;
        root = Array.prototype.find.call(container.querySelectorAll(`[${ATTRIBUTE_ELEMENT}]`), el => {
            // In document order an element's descendants follow it: skip the ones inside a root.
            if (outermost && outermost.contains(el)) return false;
            outermost = el;
            return !hydratedRoots.has(el);
        });
    }
    if (!root) return container;
    hydratedRoots.add(root);
    return root;
};

/**
 * An opaque partial template produced by {@link #module_component__partial component.partial}.
 * It carries a template's structure and current expressions so the render engine can
 * patch it in place.
 * @typedef {object} ComponentPartial
 */

/**
 * Components are a special kind of `View` that is designed to be easily composable,
 * making it simple to add child views and build complex user interfaces.
 * Unlike views, which are render-agnostic, components have a specific set of rendering
 * guidelines that allow for a more declarative development style.
 * A component renders from its {@link #module_component__template template} method, which returns a partial (built with {@link #module_component__partial partial}) or a child component. Let the {@link #module_component_create Component.create} static method write it from a template function, the shortest form for presentational components; define it in a subclass, for components with methods or state; or pass `create` a tagged template string, whose interpolations are defined with the declaration, so dynamic values must be functions.
 * @module
 * @extends View
 * @param {object} options Object containing options. The following keys will be merged to `this`: model, state, key, onDestroy, onHydrate, onBeforeRecycle, onRecycle, onBeforeUpdate, onUpdate, onCreate, onChange. Any additional options not in the component or view options list will be automatically extracted as props and stored as `this.props`.
 * @property {string|number} [key] A unique key to identify the component. Components with keys are recycled when a previous child of the same class with the same key is found in the previous render of the same interpolation. Unkeyed components are recycled by type and position for a single value, but are never recycled inside an array. Keys are compared by identity, so `1` and `'1'` are different keys.
 * @property {Model} [model] A `Model` or any emitter object containing data and business logic. The component will listen to `change` events and call `onChange` lifecycle method.
 * @property {Model} [state] A `Model` or any emitter object containing data and business logic, to be used as internal state. The component will listen to `change` events and call `onChange` lifecycle method.
 * @property {Model} props Automatically created from any options not merged to the component instance. Contains props passed from parent component, to be read. A plain object in the constructor, then a `Model` from the first render on, built by {@link #module_component__createprops createProps}: the component will listen to `change` events on props and call `onChange` lifecycle method. When the component is recycled during a parent re-render, its props are set again and any change triggers a re-render. Props are compared by identity, so a function, object or array created during the parent's render counts as a change every time.
 * @property {Function} html Alias of {@link #module_component__partial partial}, bound to the component instance. Not set when a subclass defines its own `html`.
 * @see {@link #module_component_create Component.create}
 * @example
 * import { Component, Model } from 'rasti';
 * // Create Timer component.
 * class Timer extends Component {
 *     template() {
 *         return this.html`
 *             <div>
 *                 Seconds: <span>${this.model.seconds}</span>
 *             </div>
 *         `;
 *     }
 * }
 * // Create model to store seconds.
 * const model = new Model({ seconds : 0 });
 * // Mount timer on body.
 * Timer.mount({ model }, document.body);
 * // Increment `model.seconds` every second.
 * setInterval(() => model.seconds++, 1000);
 */
export default class Component extends View {
    constructor(options = {}) {
        super(...arguments);
        // The options a parent passed that the component did not take as its own. They
        // stay a plain object until the first render, where `createProps` builds their model.
        this.props = {};
        // Extend "this" with options. An option overrides a getter declared by a
        // subclass even when the getter has no setter. Any option that is neither a
        // component nor a view option is a prop.
        for (const key in options) {
            if (componentOptions.has(key)) assignOption(this, key, options[key]);
            else if (!viewOptions.has(key)) this.props[key] = options[key];
        }
        // Store options by default.
        this.options = options;
        // Bind `onChange` method to `this`.
        this.onChange = this.onChange.bind(this);
        // Call lifecycle method.
        this.onCreate.apply(this, arguments);
    }

    /**
     * Get events object for automatic event delegation, based on data attributes.
     * @return {object} The events object.
     * @private
     */
    events() {
        const events = {};
        // Create events object.
        this.eventsManager.types.forEach((position, type) => {
            const dataAttribute = this.eventsManager.attributes[position];
            // Create a listener function that gets the listener index from the data attribute and calls the listener.
            const listener = function(event, component, matched) {
                // Get the listener index from the data attribute.
                const index = matched.getAttribute(dataAttribute);
                // Root element listener may not have a data attribute.
                if (index) {
                    const i = parseInt(index, 10);
                    // The component the listener runs as: the one that slotted the element, or this one.
                    const owner = this.eventsManager.owners[i] || this;
                    let currentListener = this.eventsManager.listeners[i];
                    if (typeof currentListener === 'string') currentListener = owner[currentListener];
                    validateListener(currentListener);
                    // Call the listener.
                    currentListener.call(owner, event, owner, matched);
                }
            };
            // Add an event listener to the events object for each event type, using the data attribute
            // as both a CSS selector and to store the listener's index.
            events[`${type} [${dataAttribute}]`] = listener;
            // Add an event listener to the events object for each event type that matches the root element.
            events[type] = listener;
        });

        return events;
    }

    /**
     * Build the `Model` the component keeps its props in. Called once, on the first
     * render, with the options the parent passed that are not component or view
     * options; until then `this.props` is that plain object.
     *
     * Override it to give props a model of your own — one with `defaults`, or one that
     * validates what a parent passes.
     * @param {object} props The props the component was mounted with.
     * @return {Model} The model to keep the props in.
     * @example
     * const Button = Component.create`<button>${({ props }) => props.label}</button>`.extend({
     *     createProps(props) {
     *         return new ButtonProps(props);
     *     }
     * });
     */
    createProps(props) {
        return new Model(props);
    }

    /**
     * Provide contexts to the components this one hosts, at any depth: its children,
     * including the content slotted into it, and their own. Called on every render,
     * before the template's children render.
     *
     * Return an object mapping each context key to the values of that context, or `null`
     * to provide nothing. Each key gets one `Model`, created on the first render and
     * `set` with the returned values on every later one, so return the same keys, with
     * the same properties, on every render (`null` for a value that is absent). Use
     * `Symbol` keys exported by a module of their own, so neither side imports the other.
     * @return {object|null} The values of each context, by key.
     * @example
     * import { Component } from 'rasti';
     * import { FormControl } from './form-control.js';
     *
     * class Field extends Component {
     *     provide() {
     *         const { controlId, error } = this.props;
     *         return { [FormControl] : { id : controlId, invalid : !!error } };
     *     }
     * }
     */
    provide() {
        return null;
    }

    /**
     * Read a context provided by a parent. The search starts at `this.parent` and walks
     * up the views that adopted this one, so a component that provides a key reads its
     * parent's, not its own. Bound to the component instance from the first render on.
     *
     * Returns the `Model` of the nearest parent that provides `key`, or a shared, empty
     * and frozen `Model` when none does: its properties read `undefined`, so a consumer
     * falls back to its own defaults. The component subscribes to each provider's model
     * it reads, like it does to `props`, and re-renders when the provided values change.
     * @param {symbol|string} key The context key.
     * @return {Model} The context model.
     * @example
     * import { Component } from 'rasti';
     * import { FormControl } from './form-control.js';
     *
     * const Input = Component.create`
     *     <input id="${({ props, inject }) => props.id || inject(FormControl).id}" />
     * `;
     */
    inject(key) {
        if (__DEV__ && !this.parent && !this.eventsManager) warnInjectBeforeRender(this);
        for (let view = this.parent; view; view = view.parent) {
            if (view.contexts && key in view.contexts) {
                const context = view.contexts[key];
                // Keep each context read, once, to subscribe to it: at hydration when
                // the first render reads it, right away when a later render does.
                if (!this.injected) this.injected = [];
                if (!this.injected.includes(context)) {
                    this.injected.push(context);
                    if (this.hydrated) this.subscribe(context);
                }
                return context;
            }
        }
        return EMPTY_CONTEXT;
    }

    /**
     * Call `provide` and keep what it returns: a `Model` per context key, created the
     * first time the key is provided and `set` with its new values on later renders.
     * @private
     */
    updateContexts() {
        const provided = this.provide();
        if (__DEV__ && this.contexts) checkProvidedShape(this, provided);
        if (!provided) return;
        if (!this.contexts) this.contexts = Object.create(null);
        const keys = Reflect.ownKeys(provided);
        for (let i = 0; i < keys.length; i++) {
            const context = this.contexts[keys[i]];
            if (context) context.set(provided[keys[i]]);
            else this.contexts[keys[i]] = new Model(provided[keys[i]]);
        }
    }

    /**
     * Override super method, as a no-op. A view creates its root element while it is
     * being constructed; a component's comes from its template, which runs on the first
     * render so that it sees `state`, `props` and whatever the constructor set up. The
     * element is therefore created in `render`, and there is nothing to ensure here.
     * @private
     */
    ensureElement() {}

    /**
     * Build what a render needs, once, on the first one: the props model, the listener
     * store, the queue of recycled children's props, the adapter the partials reach the
     * component world through, the bound `partial`, `html` and `inject`, and the root
     * partial itself.
     *
     * None of it exists until then. A component that is built and discarded without
     * rendering — one an expression builds where the render recycles the previous child
     * instead — is then little more than its options.
     * @private
     */
    ensureEngine() {
        if (this.eventsManager) return;
        // Build the props model, before the template reads it.
        this.props = this.createProps(this.props);
        // Store data event listeners.
        this.eventsManager = new EventsManager(this.uid);
        // Recycled children whose props are reconciled after the render's destroy sweep,
        // so a prop change cannot re-enter render while the tree is still being patched.
        this.propsQueue = [];
        // Build the adapter shared by the root partial and every nested partial.
        this.adapter = new ComponentAdapter(this);
        // Bind `partial` method to `this`, so templates can destructure it.
        this.partial = this.partial.bind(this);
        // Expose `partial` as `html`, unless a subclass defines its own `html`.
        if (!('html' in this)) this.html = this.partial;
        // Bind `inject` method to `this`, so templates can destructure it.
        this.inject = this.inject.bind(this);
        // Build the root partial from the template and adopt it.
        this.rootPartial = this.buildRootPartial();
        if (__DEV__) checkRootStructure(this);
        // Adopting the partial as the root makes its first element merge the
        // component's `attributes` (root treatment). Adopting a single-interpolation
        // partial is what makes the component a container: it borrows the element of
        // the child that partial resolves to, and renders none of its own.
        this.rootPartial.isRoot = true;
        // Expose the template source for expression error messages (dev only).
        if (__DEV__) this.source = this.rootPartial.constructor.source;
    }

    /**
     * Resolve the component's root partial for this render. `template()` may return a
     * partial of its own, used as the root directly, or a component instance or a
     * partial another component wrote (the content slotted into it), wrapped in a
     * single-interpolation partial — which makes this component a container.
     * @return {Partial} The root partial for this render.
     * @private
     */
    buildRootPartial() {
        const result = getExpressionResult(this.template, this, 'template');
        if (result instanceof Partial && result.owner === this.adapter) return result;
        // A partial another component wrote renders as this one's content, like a child:
        // the components in it join this one, which delegates its events.
        if (result instanceof Partial || result instanceof Component) {
            return this.partial(CONTAINER_STRINGS, result);
        }
        throwComponentError(
            __DEV__ &&
                `Invalid template in ${this.constructor.name}#${this.uid}\n` +
                '`template()` must return a partial (this.html`...`) or a component instance.',
            `Invalid template in ${this.constructor.name}#${this.uid}`
        );
    }

    /**
     * Subscribes to a `change` event on a model or emitter object and invokes the `onChange` lifecycle method.
     * The subscription is automatically cleaned up when the component is destroyed.
     * By default, the component subscribes to changes on `this.model`, `this.state`, `this.props`,
     * and the contexts it reads with `inject`.
     *
     * @param {Object} model - The model or emitter object to listen to.
     * @param {string} [type='change'] - The event type to listen for.
     * @param {Function} [listener=this.onChange] - The callback to invoke when the event is emitted.
     * @returns {Component} The current component instance for chaining.
     */
    subscribe(model, type = 'change', listener = this.onChange) {
        // Check if model has `on` method.
        if (model.on) this.listenTo(model, type, listener);
        return this;
    }

    /**
     * Used internally on the render process.
     * Attach the `Component` to the dom element providing `this.el`, delegate events,
     * subscribe to model changes and call `onHydrate` lifecycle method.
     * @param index {HydrationIndex} Index of the rendered nodes, built by whoever
     *     entered the hydration and shared by the whole subtree.
     * @return {Component} The component instance.
     * @private
     */
    hydrate(index) {
        // A render asked of it while it hydrates waits until it is done (see `render`).
        this._rendering = true;
        try {
            if (this.model) this.subscribe(this.model);
            if (this.state) this.subscribe(this.state);
            this.subscribe(this.props);
            // Subscribe to the contexts the first render read.
            if (this.injected) {
                for (let i = 0; i < this.injected.length; i++) this.subscribe(this.injected[i]);
            }

            // Hydrate the root partial: it recursively hydrates its structure, the nested
            // partials and the child components in its slots, so the whole subtree hydrates
            // from this one call. Then adopt its resolved root element — for a container,
            // the wrapped child's element, already hydrated during the walk.
            this.rootPartial.hydrate(index);
            this.el = this.rootPartial.rootElement();
            // Mark as hydrated so later renders take the update path.
            this.hydrated = true;
            // Delegate events.
            this.delegateEvents();
        } finally {
            this._rendering = false;
        }
        // Call `onHydrate` lifecycle method.
        this.onHydrate.call(this);
        // A render asked for while it hydrated, by a child's `onHydrate` for instance.
        this.renderIfRequested();
        // Return `this` for chaining.
        return this;
    }

    /**
     * Used internally on the render process.
     * Reuse a `Component` by replacing the placeholder comment with the real nodes.
     * Calls `onBeforeRecycle` lifecycle method at the beginning, before any recycling operations occur.
     * @param placeholder {node} The placeholder comment the component was rendered as, located by the
     *     render engine. If not provided, the node is already in the correct position and won't be moved.
     * @return {Component} The component instance.
     * @private
     */
    recycle(placeholder) {
        // Call `onBeforeRecycle` lifecycle method.
        this.onBeforeRecycle.call(this);
        // No placeholder means the node is already in the correct position. So we don't need to replace it.
        if (placeholder) replaceNode(placeholder, this.el);
        // Return `this` for chaining.
        return this;
    }

    /**
     * Update the component's props.
     * Sets the props and calls the `onRecycle` lifecycle method.
     * @param props {object} The props to set on the component.
     * @return {Component} The component instance.
     * @private
     */
    updateProps(props) {
        // Set the props.
        this.props.set(props);
        // Call `onRecycle` lifecycle method.
        this.onRecycle.call(this);
        // Return `this` for chaining.
        return this;
    }

    /**
     * Tagged template helper method.
     * Used to create a partial template.
     * It will return a `Partial`: the template's structure paired with this render's
     * expressions, which the component renders and then patches in place on later renders.
     * Components interpolated in it will be added as children by the parent component.
     * Template strings literals will be marked as safe HTML to be rendered.
     * This method is bound to the component instance by default, and is also available as `this.html`.
     *
     * A partial used inside an interpolation may render any number of nodes, and may be
     * swapped for a different template between renders. The partial returned by
     * {@link #module_component__template template} is the component's root and is
     * restricted on both counts.
     * @param {TemplateStringsArray} strings - Template strings.
     * @param  {...any} expressions - Template expressions.
     * @return {ComponentPartial} The partial to render.
     * @example
     * import { Component } from 'rasti';
     * // Create a Title component.
     * const Title = Component.create`
     *     <h1>${({ props }) => props.renderChildren()}</h1>
     * `;
     * // Create Main component.
     * const Main = Component.create`
     *     <main>
     *         ${self => self.renderHeader()}
     *     </main>
     * `.extend({
     *     // Render header method.
     *     // Use `partial` to render an HTML template adding children components.
     *     renderHeader() {
     *         return this.partial`
     *             <header>
     *                 <${Title}>${({ model }) => model.title}</${Title}>
     *             </header>
     *         `;
     *     }
     * });
     */
    partial(strings, ...expressions) {
        const PartialClass = Partial.create(strings, expressions, isComponentClass);
        return new PartialClass(expressions, this.adapter);
    }

    /**
     * Return the component's root partial. Called on every render, so interpolated
     * values are recomputed. Override it (directly, via `extend`, or through `create`)
     * to define the markup. It may also return a child component instance, in which case
     * the component is rendered as a <b>container</b> around it. A root partial that is
     * a single component tag (``this.html`<${Child} />` ``) makes a container too, and
     * builds the child only when it cannot recycle the previous one (see `render`). So
     * does returning the content slotted into it (`this.props.renderChildren()`), when
     * that content has a single root element: the component adds no element of its own,
     * and the components in that content are its children.
     *
     * The base implementation builds the element the way a view does: from `this.tag`
     * (defaulting to `div`) and the component's `attributes`, rendering the content the
     * parent slotted into it (`props.renderChildren`). A void tag renders self-closed
     * and takes no content, and so does a tag whose content is text (`textarea`,
     * `script`, `style`, `title`), where content can't render.
     *
     * ```javascript
     * // <section class="panel">Content</section>
     * Component.mount({
     *     tag : 'section',
     *     attributes : { class : 'panel' },
     *     renderChildren : () => 'Content'
     * }, document.body);
     * ```
     *
     * The root element is created on the first render and keeps its tag from then on:
     * later renders patch that element in place, so a `tag` that changes afterwards is
     * not applied — and one that changes between a void and a non-void tag throws, since
     * that does change the root template.
     *
     * Two restrictions apply to the root partial, and only to it — the partials rendered
     * inside an interpolation are free of both:
     *
     * - It must have a <b>single root element</b>, which becomes the component's `this.el`.
     *   Development builds throw when it resolves to anything else, since the nodes
     *   beside the root would be left out of every update.
     * - It must be built from the <b>same template</b> on every render, since the root is
     *   patched in place; returning a different one throws. Branch inside the interpolations
     *   instead of switching the root itself.
     * @return {ComponentPartial|Component} The root partial, or a child component to contain.
     */
    template() {
        const tag = getResult(this.tag, this) || 'div';

        const isVoid = isVoidElement(tag);
        if (isVoid || RE_TEXT_TAG.test(tag)) {
            if (__DEV__ && this.props.renderChildren) {
                throw new Error(createDevelopmentErrorMessage(
                    `Invalid template in ${this.constructor.name}#${this.uid}\n` +
                    `\`${tag}\` is ${isVoid ? 'a void element' : 'an element whose content is text'}, so it cannot render the content passed to it.`
                ));
            }
            return isVoid ? this.partial`<${tag} />` : this.partial`<${tag}></${tag}>`;
        }

        // The tag goes in as an expression rather than as template text, so each branch
        // compiles to a single skeleton shared by every component that renders through
        // the default template, whatever its tag.
        return this.partial`<${tag}>${({ props }) => props.renderChildren && props.renderChildren()}</${tag}>`;
    }

    /**
     * Render the component as a string.
     * Used internally on the render process.
     * Use it for server-side rendering or static site generation.
     *
     * Rendering is the `toString` contract: every piece Rasti emits answers it with
     * the markup it stands for, so a component goes straight into any HTML string —
     * interpolated into a server-side layout, or concatenated with it.
     * @return {string} The rendered component.
     * @example
     * import { Component } from 'rasti';
     * const Button = Component.create`
     *     <button class="button">Click me</button>
     * `;
     * const App = Component.create`
     *     <div>
     *         <${Button}>Click me</${Button}>
     *     </div>
     * `;
     *
     * const app = new App();
     *
     * console.log(app.toString());
     * // <div data-rst><!--rst-s--><button class="button" data-rst>Click me</button><!--rst-e--></div>
     *
     * console.log(`${app}`);
     * // <div data-rst><!--rst-s--><button class="button" data-rst>Click me</button><!--rst-e--></div>
     */
    toString() {
        // Everything a render needs is built here, on the first one.
        this.ensureEngine();
        // Provide this render's contexts before the children that read them render.
        this.updateContexts();
        // Normally there won't be any children, but if there are, destroy them.
        this.destroyChildren();
        // Normally there won't be any data event listeners, but if there are, clear them.
        this.eventsManager.reset();
        // Delegate the render to the root partial, hosting its children on this component.
        return this.rootPartial.toString();
    }

    /**
     * Render the `Component`.
     *
     * **First render (before the component is hydrated):**
     * This is the initial render call, where `template()` runs for the first time. The component will be rendered
     * as a string inside a `DocumentFragment` and hydrated, making `this.el` available. `this.el` is the root DOM
     * element of the component that can be applied to the DOM. If the component has its own `el`, it hydrates onto
     * that existing DOM instead (server-side rendered markup).
     * The `onHydrate` lifecycle method will be called.
     *
     * **Note:** Typically, you don't need to call `render()` directly for the first render. The static method `Component.mount()`
     * handles this process automatically, creating the component instance, rendering it, and appending it to the DOM.
     *
     * **Update render (once the component is hydrated):**
     * The component keeps its root partial and root element, and reconciles their
     * contents recursively instead of rendering the whole tree from scratch. Elements
     * and retained partials are patched in place, matching children are recycled, and
     * an interpolation region is regenerated only when its occupant changes identity
     * or shape. The method will:
     * - Diff and update the attributes of every element in the template and in its partials
     * - Reconcile the content of each interpolation (the dynamic parts of the template), updating nested partials in place
     * - For container components (components that render a single child component), update the single interpolation
     *
     * The `onBeforeUpdate` lifecycle method will be called at the beginning, followed by the `onUpdate` lifecycle method at the end.
     *
     * A render asked for while the component is rendering, its hydration included, does not interrupt it: it runs
     * once that render is done, after `onHydrate` or `onUpdate`.
     *
     * **Child component handling:**
     * When rendering child components, they can be either recreated or recycled:
     *
     * - **Recreation:** A new component instance is created, running the constructor again. This happens when no matching component
     *   is found for recycling.
     *
     * - **Recycling:** The same component instance is reused. Recycling happens in two ways:
     *   - Unkeyed components are recycled if they have the same type and position in the template or partial
     *   - Components with a `key` are recycled if a previous child of the same class with the same key occupied the same interpolation
     *
     *   A `key` identifies a component among the siblings of its own interpolation, which is what lets the items
     *   of a list be reordered without recreating them: ``items.map(item => html`<${Row} key="${item.id}" />`)``
     *   reuses the rows and moves them into place. Nested arrays are one list, so
     *   ``groups.map(group => group.map(…))`` does the same with its rows. A component inside any other partial,
     *   wrapped in markup (``html`<li><${Row} key="…" /></li>` ``) or not (``html`${Row.mount({ key : … })}` ``),
     *   belongs to that partial instead, and is recreated when the list reorders. Development builds warn about it.
     *
     *   When a component is recycled:
     *   - The `onBeforeRecycle` lifecycle method is called when recycling starts
     *   - The component's `this.props` is updated with the new props from the parent
     *   - The `onRecycle` lifecycle method is called after props are updated
     *
     *   A recycled component may not use props at all and remain unchanged, or it may be subscribed to a different model
     *   (or even the same model as the parent) and update independently in subsequent render cycles.
     *
     * - **Component tags and built components:** a child written as a component tag (``html`<${Row} key="…" />` ``)
     *   is built only when it is recreated: when the render recycles a previous child instead, the tag's attributes go
     *   straight to it as props, and no new instance is created. A child an expression builds
     *   (`Row.mount(options)` or `new Row(options)`) is a new instance on every render, so its constructor and
     *   `onCreate` run each time; when the render recycles the previous child in its place, the new instance takes no
     *   part in the render: its props are handed to the previous one and it is destroyed, running `onDestroy`.
     *   Both forms recycle the same way. Prefer the tag: it does less work on every update.
     *
     * @return {Component} The component instance.
     */
    render() {
        if (this.destroyed) return this;
        // A render asked for while one is in progress runs once it is done.
        if (this._rendering) {
            this._renderRequested = true;
            return this;
        }
        return this.hydrated ? this.renderUpdate() : this.renderInitial();
    }

    /**
     * Run the render asked for while the component was rendering (see `render`).
     * @private
     */
    renderIfRequested() {
        if (!this._renderRequested) return;
        this._renderRequested = false;
        this.render();
    }

    /**
     * First render: render the markup and hydrate the DOM that holds it. A component that
     * has its own `el` hydrates onto it. Otherwise `containerEl` either already holds the
     * markup or receives a fresh render; with no container, the fresh render stays in a
     * detached fragment.
     * @param {node} [containerEl] The element the component is rendered into.
     * @param {boolean} [shouldHydrateExistingDOM=false] Whether `containerEl` already holds the markup.
     * @return {Component} The component instance.
     * @private
     */
    renderInitial(containerEl, shouldHydrateExistingDOM) {
        // Render the markup: it builds the children the hydration attaches.
        const html = this.toString();
        // The node to index: the component's own element, its root inside the container
        // the server rendered into, or a fragment parsed from the markup.
        let root, fragment;
        // If `this.el` is a function, call it to get the element.
        if (this.el) root = this.el = getResult(this.el, this);
        else if (shouldHydrateExistingDOM) root = hydrationRoot(containerEl);
        else root = fragment = parseHTML(html, containerEl);
        // Index the elements and markers the render wrote.
        const index = new HydrationIndex(root);
        // A fresh render is indexed before it is appended, so the walk covers its content
        // alone, and hydrated after, so `onHydrate` finds it in the container.
        if (fragment && containerEl) containerEl.append(fragment);
        this.hydrate(index);
        // A root hydrated from served markup is taken, wherever it was found, so no later
        // hydration into a container holding it takes it again.
        if (!fragment) hydratedRoots.add(this.el);
        return this;
    }

    /**
     * Update render of a hydrated component: re-run `template()` and patch the
     * existing DOM in place.
     * @return {Component} The component instance.
     * @private
     */
    renderUpdate() {
        // Call `onBeforeUpdate` lifecycle method.
        this.onBeforeUpdate.call(this);
        // A render asked of it while it patches waits until it is done (see `render`).
        this._rendering = true;
        // Store previous children and event listeners.
        const previousChildren = this.children;
        const { listeners : previousListeners, owners : previousOwners } = this.eventsManager;
        try {
            // Provide this render's contexts before the children that read them render.
            this.updateContexts();
            // Clear event listeners.
            this.eventsManager.reset();
            // Clear current children.
            this.children = [];
            // Clear the queue of recycled children props.
            this.propsQueue = [];
            // Re-run `template()` to get a fresh carrier holding this render's expressions, so
            // templates that interpolate plain values (recomputed on each call) stay reactive.
            const carrier = this.buildRootPartial();
            // The root partial is retained across renders and reconciled by structure, so the
            // carrier must come from the same template. A changed root can't be patched in place.
            if (carrier.constructor !== this.rootPartial.constructor) {
                throwComponentError(
                    __DEV__ &&
                        `Root template changed in ${this.constructor.name}#${this.uid}\n` +
                        'A component\'s `template()` must return the same template on every render.\n' +
                        'Branch inside interpolations instead of switching the root template itself.',
                    `Root template changed in ${this.constructor.name}#${this.uid}`
                );
            }
            // Patch the DOM in place: reconcile interpolations (children / nested partials) and
            // diff element attributes. Expressions are re-evaluated in the component's context.
            this.rootPartial.update(carrier.expressions);
            // A container may now stand on a different element: its listeners move with it,
            // and so do the containers around it, which stand on the same element.
            if (this.rootPartial.isTransparent()) {
                const el = this.rootPartial.rootElement();
                const previous = this.el;
                for (let view = this; view && view.el === previous && el !== previous; view = view.parent) {
                    view.undelegateEvents();
                    view.el = el;
                    view.delegateEvents();
                }
            }
            // Destroy unused children: those not re-added to `children` during the reconcile.
            if (previousChildren.length) {
                const liveChildren = new Set(this.children);
                for (let i = 0; i < previousChildren.length; i++) {
                    if (!liveChildren.has(previousChildren[i])) previousChildren[i].destroy();
                }
            }
            // Update recycled children props.
            const { propsQueue } = this;
            for (let i = 0; i < propsQueue.length; i++) propsQueue[i][0].updateProps(propsQueue[i][1]);
            // If there are pending event types, delegate events again.
            if (this.eventsManager.hasPendingTypes()) {
                this.delegateEvents();
            }
        } catch (error) {
            // A template that throws leaves the DOM as far as the patch got. The DOM that
            // was not reached still points at the previous listeners, and every child of
            // either render stays owned, so the next render reconciles and destroys them.
            this.eventsManager.listeners = previousListeners;
            this.eventsManager.owners = previousOwners;
            const children = new Set(this.children);
            for (let i = 0; i < previousChildren.length; i++) {
                if (!children.has(previousChildren[i])) this.children.push(previousChildren[i]);
            }
            throw error;
        } finally {
            this._rendering = false;
        }
        // Call onUpdate lifecycle method.
        this.onUpdate.call(this);
        // A render asked for while it patched, by a child's hook for instance.
        this.renderIfRequested();
        // Return this for chaining.
        return this;
    }

    /**
     * Lifecycle method. Called when the component is created, at the end of the constructor.
     * This method receives the same arguments passed to the constructor (options and any additional parameters).
     * It executes both on client and server.
     * Use this method to define models or state that will be used later in `onHydrate`.
     *
     * A child written as a component tag is only created when the parent's render does not
     * recycle a previous one. A child built in an expression (`Child.mount(options)` or
     * `new Child(options)`) is created on every render of its parent, and when the
     * previous one is recycled instead, the new one is destroyed without ever rendering.
     * Keep `onCreate` free of side effects that outlive the instance.
     * @param {...*} args The constructor arguments (options and any additional parameters).
     */
    onCreate() {}

    /**
     * Lifecycle method. Called when model emits `change` event.
     * By default calls `render` method.
     * This method can be extended with custom logic.
     * Maybe comparing new attributes with previous ones and calling
     * render when needed.
     * @param model {Model} The model that emitted the event.
     * @param changed {object} Object containing keys and values that has changed.
     * @param [...args] {any} Any extra arguments passed to set method.
     */
    onChange() {
        this.render();
    }

    /**
     * Lifecycle method. Called when the component is rendered for the first time and hydrated.
     * Its DOM is already in place: in the container it was mounted into, in the existing DOM it hydrated, or in
     * its parent's DOM when an update added it. A component rendered with `render()` alone hydrates in a detached
     * `DocumentFragment`.
     * A model written here reaches the components already hydrated, its ancestors included, which render once the
     * render in progress is done; the components hydrated after this one rendered the previous value, and show it
     * until the next change.
     * This method only executes on the client and only during the first render.
     * Use this method for client-only operations like making API requests or setting up browser-specific functionality.
     */
    onHydrate() {}

    /**
     * Lifecycle method. Called before the component is recycled and reused between renders.
     * This method is called at the beginning of the `recycle` method, before any recycling operations occur.
     *
     * A component is recycled when:
     * - It has a `key` and a previous child of the same class with the same key exists
     * - It doesn't have a `key` but has the same type and position in the template or partial
     *
     * Use this method to perform operations that need to happen before the component is recycled,
     * such as storing previous state or preparing for the recycling.
     */
    onBeforeRecycle() {}

    /**
     * Lifecycle method. Called when the component is recycled and reused between renders.
     *
     * A component is recycled when:
     * - It has a `key` and a previous child of the same class with the same key exists
     * - It doesn't have a `key` but has the same type and position in the template or partial
     *
     * During recycling, the component instance is reused and its props are updated with new values.
     * The component's element may be moved in the DOM if the new template structure differs from the previous one.
     */
    onRecycle() {}

    /**
     * Lifecycle method. Called before the component is updated or re-rendered.
     * This method is called at the beginning of the `render` method when the component's state, model, or props change and trigger a re-render.
     * Use this method to perform operations that need to happen before the component is updated,
     * such as saving previous state or preparing for the update.
     */
    onBeforeUpdate() {}

    /**
     * Lifecycle method. Called when the component is updated or re-rendered.
     * This method is called when the component's state, model, or props change and trigger a re-render.
     * Use this method to perform operations that need to happen on every update.
     */
    onUpdate() {}

    /**
     * Lifecycle method. Called when the component is destroyed.
     * Use this method to clean up resources, cancel timers, remove event listeners, etc.
     * It also runs for a child built in an expression (`Child.mount(options)` or
     * `new Child(options)`) that the parent's render discards because it recycles the
     * previous one (see `render`).
     * @param {...*} args Options object or any arguments passed to `destroy` method.
     */
    onDestroy() {}

    /**
     * Mark a string as safe HTML to be rendered.
     * Normally you don't need to use this method, as Rasti will automatically mark string literals
     * as safe HTML when the component is {@link #module_component_create created} and when
     * using the {@link #module_component__partial Component.partial} method.
     * Be sure that the string is safe to be rendered, as it will be inserted into the DOM without any sanitization.
     * It must not hold markup rendered by Rasti, such as a component's `toString()`: interpolate the component itself.
     * @static
     * @param {string} value
     * @return {object} An opaque safe HTML value.
     */
    static markAsSafeHTML(value) {
        return new SafeHTML(value);
    }

    /**
     * Helper method used to extend a `Component`, creating a subclass.
     * @static
     * @param {object|Function} object Object containing methods to be added to the new `Component` subclass. Also can be a function that receives the parent prototype and returns an object.
     */
    static extend(object) {
        const Current = this;

        class Component extends Current {}

        Object.assign(
            Component.prototype,
            typeof object === 'function' ? object(Current.prototype) : object
        );

        return Component;
    }

    /**
     * Mount the component into the DOM.
     * Creates a new component instance with the provided options and optionally mounts it into the DOM.
     *
     * **Mounting modes:**
     * - **Normal mount** (default): Renders the component as HTML and appends it to the provided element. Use this for client-side rendering.
     * - **Hydration mode**: Assumes the DOM already contains the component's HTML (from server-side rendering).
     *   `containerEl` is the component's root element, or an element that holds it: the component takes the first
     *   root inside it that no other hydration has taken, so several components served into one page are hydrated
     *   as islands, into one element in the order the server rendered them, or each onto its own root in any order.
     *
     * If `containerEl` is not provided, the component is instantiated but not mounted (the same as using `new Component(options)`). You can mount it later by calling `render()` and appending the element (`this.el`) to the DOM.
     *
     * @static
     * @param {object} [options={}] The component options. These will be passed to the constructor and can include
     *                              `model`, `state`, `props`, lifecycle methods, and any other component-specific options.
     * @param {node} [containerEl] The DOM element where the component will be mounted. If provided, the component
     *                             will be rendered and appended to this element. A component that has its own `el`
     *                             (an option, a class field, or a function that returns it) hydrates onto that
     *                             element instead, as `render()` does, and needs no container: its root element, or
     *                             an element holding that component alone. Without either, the component is created
     *                             but not mounted.
     * @param {boolean} [shouldHydrateExistingDOM=false] If `true`, enables hydration mode for server-side rendering. The
     *                                                   component will assume the DOM already contains its HTML structure
     *                                                   and will only hydrate it. If `false` (default), the component will
     *                                                   be rendered from scratch and appended to `containerEl`.
     * @return {Component} The component instance.
     * @example
     * import { Component, Model } from 'rasti';
     *
     * const Button = Component.create`
     *     <button class="${({ props }) => props.className}">
     *         ${({ props }) => props.label}
     *     </button>
     * `;
     *
     * // Normal mount: render and append to DOM.
     * const button = Button.mount({
     *     label: 'Click me'
     * }, document.body);
     *
     * // Create without mounting (mount later).
     * const button2 = Button.mount({ className : 'secondary', label : 'Save' });
     * // Later, render and append it to the DOM.
     * document.body.appendChild(button2.render().el);
     *
     * // Hydration mode: hydrate existing server-rendered HTML
     * // Assuming document.body already contains the HTML structure of the button.
     * const hydratedButton = Button.mount({
     *     className : 'primary',
     *     label : 'Click me'
     * }, document.body, true);
     */
    static mount(options, containerEl, shouldHydrateExistingDOM) {
        // Instantiate component.
        const component = new this(options);
        // Render it into the container, or onto an element of its own.
        if (containerEl || component.el) component.renderInitial(containerEl, shouldHydrateExistingDOM);
        // Return component instance.
        return component;
    }

    /**
     * Takes a template function, or a tagged template string, and returns a new `Component` class. Both are sugar for defining the component's {@link #module_component__template template} method. A component with methods, state or several hooks reads better as a subclass that defines `template()` itself; `create` suits presentational components.
     * - **Template function**: the function is used as `template()` itself, so it re-runs on
     *   every render and interpolates plain values. It is called with the component as its
     *   argument, so an arrow function destructures what it uses, and a `function` reads `this`.
     *   It returns a partial, or a component to contain.
     *   ```javascript
     *   const Button = Component.create(({ props, html }) => html`
     *       <button class="${props.className}">
     *           ${props.renderChildren()}
     *       </button>
     *   `);
     *   ```
     * - **Tagged template**: the template becomes the component's root partial, and its outer
     *   element becomes `this.el`. Its interpolations are defined once, with the declaration, so
     *   anything dynamic must be a function: it is called on every render, bound to the
     *   component and receiving it as its argument. That pays off in a few specific cases. A
     *   function that returns `null`, `undefined`, `false` or an empty string renders nothing.
     *   ```javascript
     *   const Row = Component.create`
     *       <tr class="${({ props }) => props.selected ? 'selected' : ''}">
     *           <td>${({ model }) => model.label}</td>
     *           <td><a onClick=${function() { this.props.handleRemove(this.model); }}>Remove</a></td>
     *       </tr>
     *   `;
     *   ```
     * - **Attributes**: a quoted value that is a function is called and its result used; an
     *   unquoted one is passed as it is. A boolean decides whether the attribute is present.
     *   ```javascript
     *   const Input = Component.create(({ props, html }) => html`
     *       <input type="text" disabled="${props.disabled}" />
     *   `);
     *   ```
     * - **Event handlers**: camel-cased `on*` attributes bind a function, or a string naming a
     *   method of the component. The handler runs with `this` bound to the component and
     *   receives `(event, component, matched)`, `matched` being the element that carries the
     *   attribute. Handlers are not bound to the elements: one listener per event type is
     *   delegated to the component's root element and looks the handler up on each event, so a
     *   handler created anew on every render touches no DOM. On a component tag, an attribute
     *   is an option for the child, not a listener: name callback props `handle*`, since
     *   lifecycle hook names such as `onChange` are options the component takes for itself.
     *   ```javascript
     *   const Counter = Component.create(({ model, html }) => html`
     *       <div>
     *           <span>${model.count}</span>
     *           <button onClick=${() => model.count++}>+</button>
     *           <button onClick="reset">Reset</button>
     *       </div>
     *   `).extend({
     *       reset() {
     *           this.model.count = 0;
     *       }
     *   });
     *   ```
     *   If you need custom delegation (e.g., `{'click .selector': 'handler'}`),
     *   you may override the `events` property as described in {@link #module_view__delegateevents View.delegateEvents}.
     * - **Child components** are written as tags: attributes become props, and the content
     *   between the tags becomes `props.renderChildren`. In a list, give each one a `key`, so it
     *   is reused and moved instead of built again on every update.
     *   ```javascript
     *   const Navigation = Component.create(({ props, html }) => html`
     *       <nav>
     *           ${props.items.map(item => html`
     *               <${Button} key="${item.id}" className="nav">${item.label}</${Button}>
     *           `)}
     *       </nav>
     *   `);
     *   ```
     * - **Containers**: a template that is a single component makes the component a
     *   <b>container</b>: `this.el` is the child's element, with no wrapper around it.
     *   ```javascript
     *   const ButtonOk = Component.create`
     *       <${Button} className="ok">Ok</${Button}>
     *   `;
     *   const ButtonCancel = Component.create(({ html }) => html`
     *       <${Button} className="cancel">Cancel</${Button}>
     *   `);
     *   ```
     *   The function may also return a component it builds (`Button.mount(options)`), which is
     *   then built on every render (see {@link #module_component__render render}).
     * - **Called on a subclass**, the new component extends it, so the template can use its methods.
     *   ```javascript
     *   class ListBase extends Component {
     *       renderItems() {
     *           return this.props.items.map(item => this.html`<li>${item}</li>`);
     *       }
     *   }
     *   const List = ListBase.create`
     *       <ul>${(self) => self.renderItems()}</ul>
     *   `;
     *   ```
     * @static
     * @param {Function|string} strings - A template function that returns a partial or a child component, or a tagged template string for the component.
     * @param {...*} expressions - The expressions to be interpolated within the template.
     * @return {Component} The newly created component class.
     */
    static create(strings, ...expressions) {
        // Both forms end up as the subclass's `template()`. A function authors it
        // directly, and may return a partial (the component's root) or a component
        // instance (rendered as a container). A tagged template builds the root partial
        // from the captured template: `strings` keeps its identity across instances, so
        // the skeleton is compiled once and cached, while the expressions are captured
        // here and re-evaluated on every render.
        const template = typeof strings === 'function' ? strings : function() {
            return this.partial(strings, ...expressions);
        };

        return this.extend({ template });
    }
}
