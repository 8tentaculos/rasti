import View, { ViewOptions, Resolvable } from './View.js';
import Model from './Model.js';

/** `P` types `this` in the hooks. It goes last so `ComponentReservedOptions<S, M>` keeps state and model first. */
export interface ComponentReservedOptions<
    S = any,
    M = any,
    P = Record<string, any>,
> extends ViewOptions<M, Component<P, S, M>> {
    /**
     * A unique key to identify the component.
     * Components with keys are recycled when the same key is found in the previous render
     * of the same interpolation. Unkeyed components are recycled based on type and position,
     * and are never recycled inside an array. Compared by identity, so `1` and `'1'` are
     * different keys.
     */
    key?: string | number;
    /**
     * A `Model` or any emitter object containing data and business logic, to be used as internal
     * state. The component will listen to `change` events and call `onChange` lifecycle method.
     */
    state?: S;
    /**
     * The component's `template()`, called on every render with the component as `this` and
     * as its argument. Returns a partial, or a component instance to render as a container.
     */
    template?: (this: Component<P, S, M>, component: Component<P, S, M>) => ComponentPartial | Component<any, any, any>;
    /** Lifecycle hook called at the end of the constructor. */
    onCreate?: (this: Component<P, S, M>, ...args: any[]) => void;
    /** Lifecycle hook called when `model`, `state` or `props` emits `change`. */
    onChange?: (this: Component<P, S, M>, ...args: any[]) => void;
    /** Lifecycle hook called after the first render (client only). */
    onHydrate?: (this: Component<P, S, M>) => void;
    /** Lifecycle hook called at the start of `recycle`, before any recycling happens. */
    onBeforeRecycle?: (this: Component<P, S, M>) => void;
    /** Lifecycle hook called after the component is recycled and props are updated. */
    onRecycle?: (this: Component<P, S, M>) => void;
    /** Lifecycle hook called at the start of `render` on update. */
    onBeforeUpdate?: (this: Component<P, S, M>) => void;
    /** Lifecycle hook called at the end of `render` on update. */
    onUpdate?: (this: Component<P, S, M>) => void;
}

export type ComponentOptions<P = Record<string, any>, S = any, M = any> = P & ComponentReservedOptions<S, M, P>;

/**
 * A context key that carries the type of the values it is provided with. It exists only
 * for the type checker: at runtime it is a plain `Symbol`, so a `Symbol()` is assignable
 * to it and it can key the object `provide()` returns. Export it from a module of its
 * own, which both the providing and the consuming components import.
 *
 * @example
 * export const FormControl: InjectionKey<{ id: string | null; invalid: boolean }> = Symbol('formControl');
 */
export type InjectionKey<T> = symbol & { readonly __rastiInjectionKey?: T };

/** Marker type for strings that are safe to inject as HTML without sanitization. */
export interface SafeHTML {
    readonly __rastiSafeHTML: true;
    toString(): string;
}

/**
 * A partial template produced by `this.html` (or `this.partial`). Return it from `template()` as the
 * component's root, or from a render expression to nest structure that is patched in
 * place across renders. Treat it as an opaque token: it carries the template's structure
 * and this render's expressions for the reconciler, and is not meant to be inspected.
 */
export interface ComponentPartial {
    readonly __rastiPartial: true;
}

/**
 * Helper type for typing event handlers passed to component templates.
 * `this` is bound to the component, and the handler also receives `(event, component, matched)`.
 *
 * @example
 * const onClick: EventHandler<Todo, MouseEvent> = function(ev) {
 *     this.model.toggle();
 * };
 */
export type EventHandler<C, E extends Event = Event> = (
    this: C,
    event: E,
    component: C,
    matched: Element,
) => void;

/**
 * Helper type for typing render expressions inside component templates.
 * Rasti calls the expression with the component as argument **and** binds `this` to it,
 * so both arrow and `function` forms are covered.
 *
 * @example
 * const renderTitle: RenderExpression<Todo> = ({ model }) => model.title;
 * const renderTotal: RenderExpression<Todo> = function() { return this.props.total; };
 */
export type RenderExpression<C> = (this: C, component: C) => any;

/** Extracts the props type `P` from a Component subclass. */
export type ComponentProps<C> = C extends Component<infer P, any, any> ? P : never;
/** Extracts the state type `S` from a Component subclass. */
export type ComponentState<C> = C extends Component<any, infer S, any> ? S : never;
/** Extracts the model type `M` from a Component / View subclass. */
export type ComponentModel<C> =
    C extends Component<any, any, infer M> ? M :
    C extends View<infer M> ? M :
    never;

/**
 * Lifecycle methods, with their real signatures, made available for contextual typing
 * inside `Component.extend({ ... })` so overrides don't need parameter annotations.
 */
export interface ComponentLifecycle {
    /** Lifecycle. Called at the end of the constructor. Runs on both client and server. */
    onCreate?(...args: any[]): void;
    /** Lifecycle. Called when model/state/props emit `change`. Default: triggers `render`. */
    onChange?(model: object, changed: Record<string, any>, ...args: any[]): void;
    /** Lifecycle. Called after the first render hydrates the DOM. Client only. */
    onHydrate?(): void;
    /** Lifecycle. Called at the start of `recycle`, before any recycling happens. */
    onBeforeRecycle?(): void;
    /** Lifecycle. Called when the component is recycled and its props are updated. */
    onRecycle?(): void;
    /** Lifecycle. Called at the start of `render` on update. */
    onBeforeUpdate?(): void;
    /** Lifecycle. Called at the end of `render` on update. */
    onUpdate?(): void;
    /** Lifecycle. Called when the component is destroyed. */
    onDestroy?(...args: any[]): void;
}

/**
 * Methods a component calls to build what it needs, made available for contextual typing
 * inside `Component.extend({ ... })` so overrides don't need parameter annotations.
 * `C` is the component they are called on.
 */
export interface ComponentOverrides<C = Component<any, any, any>> {
    /**
     * Called on every render, with the component as its argument, to build the component's
     * root: a partial, or a component to contain.
     */
    template?(component: C): ComponentPartial | Component<any, any, any>;
    /** Called on the first render, to build the model the component keeps its props in. */
    createProps?(props: object): Model;
    /** Called on every render, to provide contexts to the components this one hosts. */
    provide?(): { [key: string | symbol]: object } | null;
}

/**
 * Class returned by `Component.extend`: keeps the statics and constructor signature of the
 * parent class `T`, and adds the members of `O` to the instance type.
 */
export type ExtendedComponent<T extends new (...args: any[]) => any, O> =
    Omit<T, never> & (new (...args: ConstructorParameters<T>) => InstanceType<T> & O);

/** `true` for `unknown` only: `any` has keys, `unknown` has none. */
type IsUnknown<T> = unknown extends T ? ([keyof T] extends [never] ? true : false) : false;

/**
 * Component a template function passed to `create` receives, called on the class `T`. On
 * `Component` itself, or a class extended from it without type arguments, whose generic
 * constructor leaves `InstanceType` with `unknown` type arguments, it takes the default ones.
 */
type CreatedComponent<T extends new (...args: any[]) => Component<any, any, any>> =
    IsUnknown<ComponentProps<InstanceType<T>>> extends true ? Component & InstanceType<T> : InstanceType<T>;

/**
 * Components are a special kind of `View` designed to be easily composable. Unlike views,
 * which are render-agnostic, components have a specific set of rendering guidelines that
 * allow for a more declarative development style.
 *
 * A component renders from its `template()` method. Let the {@link Component.create} static
 * method write it from a template function, the shortest form for presentational components;
 * define it in a subclass, for components with methods or state; or pass `create` a tagged
 * template string, whose interpolations are defined with the declaration, so dynamic values
 * must be functions. In TypeScript the template function and the subclass are checked with
 * no annotations, and a subclass name is both a value and a type.
 *
 * @example
 * import { Component, Model } from 'rasti';
 * const Timer = Component.create(({ model, html }) => html`
 *     <div>Seconds: <span>${model.seconds}</span></div>
 * `);
 * const model = new Model({ seconds: 0 });
 * Timer.mount({ model }, document.body);
 * setInterval(() => model.seconds++, 1000);
 *
 * @example
 * class Timer extends Component<{ label: string }, Model<{ seconds: number }>> {
 *     template() {
 *         return this.html`<div>${this.props.label}: <span>${this.state?.seconds}</span></div>`;
 *     }
 * }
 */
declare class Component<P = Record<string, any>, S = any, M = any> extends View<M> {
    /**
     * Mark a string as safe HTML to be rendered.
     * Rasti marks string literals as safe automatically when a component is created or when
     * using `this.html`. Only use this manually when you're sure the string is safe.
     * It must not hold markup rendered by Rasti, such as a component's `toString()`.
     */
    static markAsSafeHTML(value: string): SafeHTML;

    /**
     * Helper method used to extend a `Component`, creating a subclass.
     *
     * The members of `object` are added to the resulting instance type, and `this` inside
     * its methods is typed as the extended component. Lifecycle overrides (`onCreate`,
     * `onChange`, ...) get their parameters typed automatically.
     *
     * @param object Object with methods to add to the subclass, or a function that receives
     * the parent prototype and returns such an object.
     * @return The newly created Component subclass.
     */
    static extend<T extends new (...args: any[]) => Component<any, any, any>, O extends object>(
        this: T,
        object: (proto: InstanceType<T>) => O & ThisType<InstanceType<T> & O>,
    ): ExtendedComponent<T, O>;
    static extend<T extends new (...args: any[]) => Component<any, any, any>, O extends object>(
        this: T,
        object: O & ComponentLifecycle & ComponentOverrides<InstanceType<T>> & ThisType<InstanceType<T> & O>,
    ): ExtendedComponent<T, O>;

    /**
     * Mount the component into the DOM.
     *
     * - **Normal mount** (default): renders as HTML and appends it to `containerEl`.
     * - **Hydration mode**: assumes the DOM already contains the component's HTML (SSR).
     *
     * A component that has its own `el` hydrates onto that element instead, and needs no
     * `containerEl`: its root element, or an element holding that component alone. Without
     * either, the component is instantiated but not mounted.
     *
     * @param options Passed to the constructor.
     * @param containerEl Target DOM element.
     * @param shouldHydrateExistingDOM If `true`, hydrate an existing SSR tree instead of rendering from scratch.
     * @return The component instance.
     */
    static mount<T extends new (...args: any[]) => Component<any, any, any>>(
        this: T,
        options?: ConstructorParameters<T>[0],
        containerEl?: Element,
        shouldHydrateExistingDOM?: boolean,
    ): InstanceType<T>;

    /**
     * Takes a template function, or a tagged template string, and returns a new `Component`
     * class. The function is used as `template()` itself: it re-runs on every render, is called
     * with the component as `this` and as its argument, and returns a partial or a component.
     * In the tagged form the expressions are captured once, so anything dynamic must be a
     * function.
     *
     * - The template becomes the component's root partial; its outer element
     *   becomes `this.el` and is retained across updates.
     * - Interpolations become dynamic regions that are patched, recycled, or regenerated
     *   according to their current occupant.
     * - Function interpolations are evaluated on render, bound to the component instance.
     * - DOM event handlers via camelCased attributes (`onClick=${handler}`), delegated to the root.
     * - Returning a component instance (or array of them) adds it as a child.
     * - Use `<${Sub}>…</${Sub}>` syntax for child component tags.
     * - Called on a subclass, the new component extends it and the result is that subclass,
     *   so the template can use its methods. `P`, `S` and `M` type the result when `create`
     *   is called on `Component`. A subclass does not take them: declare the arguments on
     *   the class (`class X extends Component<P, S, M>`) and call `X.create`.
     *
     * @example
     * const Button = Component.create<{ label: string; handleClick: () => void }>(({ props, html }) => html`
     *     <button onClick=${() => props.handleClick()}>
     *         ${props.label}
     *     </button>
     * `);
     *
     * @example
     * const Row = Component.create`
     *     <tr class="${({ props }) => props.selected ? 'selected' : ''}">
     *         <td>${({ model }) => model.label}</td>
     *     </tr>
     * `;
     */
    static create<T extends new (...args: any[]) => Component<any, any, any>>(
        this: T,
        strings: TemplateStringsArray | ((this: CreatedComponent<T>, component: CreatedComponent<T>) => ComponentPartial | Component<any, any, any>),
        ...expressions: any[]
    ): T;
    /** Types props, state and model. Only `Component.create` takes these arguments; see above. */
    static create<P = Record<string, any>, S = any, M = any>(
        this: typeof Component,
        strings: TemplateStringsArray | ((this: Component<P, S, M>, component: Component<P, S, M>) => ComponentPartial | Component<any, any, any>),
        ...expressions: any[]
    ): typeof Component<P, S, M>;

    /**
     * A unique key to identify the component, merged from options.
     * Components with keys are recycled when the same key is found in the previous render
     * of the same interpolation. Unkeyed components are recycled by type and position for
     * a single value, but are never recycled inside an array. Compared by identity, so `1`
     * and `'1'` are different keys.
     */
    key?: string | number;

    /**
     * Props passed from the parent component, stored as a `Model` for reactive updates.
     * Accessible directly (`this.props.foo`) or via `Model` API (`this.props.get('foo')`).
     * The model is built on the first render; in the constructor `props` is still the plain
     * object of props, and the options are the place to read them.
     * Compared by identity on each parent render: a function, object or array created
     * during that render re-renders the component every time.
     */
    props: Model<P> & P;

    /**
     * A `Model` or any emitter object containing data and business logic, to be used as internal
     * state. The component will listen to `change` events and call `onChange` lifecycle method.
     */
    state?: S;

    /**
     * The original options object passed to the constructor. Its hooks are not typed against
     * this component's props, so a typed component stays assignable to `Component`.
     */
    options: P & ComponentReservedOptions<S, M, any>;

    /**
     * Returns the component's root for this render: a partial built with `this.html`,
     * or a component instance to render as a container (whose element this component
     * borrows). Called on every render, so interpolated values are recomputed. The base
     * implementation builds `this.tag` (default `div`) with `this.attributes` and the
     * content passed through `props.renderChildren`; override it directly, via `extend`,
     * or through `create`.
     *
     * The root partial must have a single root element — it becomes `this.el` — and must be
     * built from the same template on every render, since the root is patched in place.
     * Neither restriction applies to the partials rendered inside an interpolation.
     *
     * Rasti calls it with the component as its argument too, so it can destructure it.
     */
    template(component?: this): ComponentPartial | Component<any, any, any>;

    /**
     * @param options Component options. Keys `model`, `state`, `key`, `onCreate`, `onChange`,
     * `onHydrate`, `onBeforeRecycle`, `onRecycle`, `onBeforeUpdate`, `onUpdate`, `onDestroy`
     * are merged into `this`. Any remaining options become `this.props`.
     */
    constructor(options?: ComponentOptions<P, S, M>, ...args: any[]);

    /**
     * Tagged template helper bound to the component instance.
     * Returns a `ComponentPartial`, which is rendered once and then patched in place on
     * later renders. String literals are marked as safe HTML automatically.
     *
     * @example
     * renderHeader() {
     *     return this.partial`<header><${Title}>${this.model.title}</${Title}></header>`;
     * }
     */
    partial(strings: TemplateStringsArray, ...expressions: any[]): ComponentPartial;

    /**
     * Alias of `partial`, bound to the component instance.
     * Not set when a subclass defines its own `html`.
     *
     * @example
     * renderHeader() {
     *     return this.html`<header><${Title}>${this.model.title}</${Title}></header>`;
     * }
     */
    html(strings: TemplateStringsArray, ...expressions: any[]): ComponentPartial;

    /**
     * Subscribes to a `change` event on a model or emitter and invokes `onChange`.
     * Cleaned up automatically on destroy. By default the component subscribes to
     * `this.model`, `this.state`, `this.props` and the contexts it reads with `inject`.
     */
    subscribe(model: object, type?: string, listener?: (...args: any[]) => void): this;

    /**
     * Render the component to an HTML string. Used for server-side rendering and static
     * site generation; string coercion delegates to the same method.
     */
    toString(): string;

    /**
     * Build the `Model` the component keeps its props in. Called once, on the first render.
     * Override it to give props a model of your own — one with `defaults`, or one that
     * validates what a parent passes.
     */
    createProps(props: object): Model;

    /**
     * Provide contexts to the components this one hosts, at any depth, including the
     * content slotted into it. Called on every render, before the children render.
     * Return the values of each context by key, or `null` to provide nothing. Each key gets
     * one `Model`, created on the first render and `set` on later ones, so return the same
     * keys with the same properties on every render (`null` for an absent value).
     * The returned object is not checked against the type of each `InjectionKey`.
     *
     * @example
     * provide() {
     *     return { [FormControl]: { id: this.props.controlId, invalid: !!this.props.error } };
     * }
     */
    provide(): { [key: string | symbol]: object } | null;

    /**
     * Read a context provided by a parent: the `Model` of the nearest parent that provides
     * `key`, searched from `this.parent` up. Without a provider it returns a shared, empty and
     * frozen model, whose properties read `undefined`. The component subscribes to the
     * provider's model and re-renders when its values change. Bound to the component
     * instance from the first render on, so templates can destructure it.
     *
     * @example
     * const Input = Component.create`
     *     <input id="${({ props, inject }) => props.id || inject(FormControl).id}">
     * `;
     */
    inject<T = Record<string, any>>(key: InjectionKey<T> | string): Model<T> & Partial<T>;

    /**
     * Render the component.
     *
     * - **First render** (before hydration): renders as a string inside a `DocumentFragment`
     *   and hydrates it, or hydrates onto its own `el`. `onHydrate` is called.
     * - **Update render** (once hydrated): runs `template()` again and patches the DOM in place,
     *   diffing attributes and reconciling interpolations. `onBeforeUpdate` and `onUpdate` are called.
     */
    render(): this;

    /** Lifecycle. Called at the end of the constructor. Runs on both client and server. */
    onCreate(...args: any[]): void;

    /** Lifecycle. Called when model/state/props emit `change`. Default: triggers `render`. */
    onChange(model: object, changed: Record<string, any>, ...args: any[]): void;

    /** Lifecycle. Called after the first render hydrates the DOM. Client only. */
    onHydrate(): void;

    /** Lifecycle. Called at the start of `recycle`, before any recycling happens. */
    onBeforeRecycle(): void;

    /** Lifecycle. Called when the component is recycled and its props are updated. */
    onRecycle(): void;

    /** Lifecycle. Called at the start of `render` on update. */
    onBeforeUpdate(): void;

    /** Lifecycle. Called at the end of `render` on update. */
    onUpdate(): void;
}

/**
 * Declared apart from the class body so a subclass can provide `events` as a getter. See
 * {@link View}'s own declaration for why the form matters.
 */
interface Component<P = Record<string, any>, S = any, M = any> {
    /**
     * A component builds this member from the template's `onEvent` handlers, delegating them
     * through the data attributes they are rendered with. Overriding it replaces them: call
     * the inherited member and merge its result to keep them, or leave it out to use
     * declarative delegation alone.
     *
     * `Component` installs it as a method, so merging the inherited handlers means calling
     * that function with the component as `this`: `super.events` from a getter in the class
     * body, or `Component.prototype.events` from an override on the prototype or through
     * `extend`. Either one needs a cast to the function form, which the declared value or
     * function union does not narrow on its own.
     */
    events?: Resolvable<Record<string, string | Function>>;
}

export default Component;
export { Component };
