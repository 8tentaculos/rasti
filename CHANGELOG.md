# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [5.1.0] - 2026-12-17

### Added

- **Development check for interpolation markers on hydration.** Each interpolation checks that it took a start and an end marker, so a DOM that does not match the render fails where it happens.
- **Interpolations inside a `style` or a `title` throw in development**, as they already did inside a `textarea` or a `script`: their content is text, where an interpolation can't render. Inside SVG too, where they are not supported either.
- **Development warning for safe HTML holding markup rendered by Rasti.** `Component.markAsSafeHTML` with a component's `toString()` inside cannot hydrate: the engine does not walk into safe HTML, so the elements and markers there would be taken for the parts of the template after it. Interpolate the component itself.

### Changed

- **`Component.mount` hydrates a component with an `el` of its own without a container**, as `render()` does; it used to only create it.
- **Smaller serialized markup, hydration independent of uids.** Tracked elements carry a valueless `data-rst` instead of an id, and interpolation markers carry none (`<!--rst-s-->` / `<!--rst-e-->`). Hydration renames the served event attributes to the client's uids, so the server's uids need not match the client's and the client may build components before hydrating (resetting the counter per request still keeps the markup short and deterministic). Hydrating into a container takes the served components inside it in the order they were written; pass each component's root element to hydrate them in any order. Server and client must run the same version; snapshot tests comparing exact HTML must be updated.
- **`model.set` is faster.** A `set` that changes nothing no longer builds an object of changes, setting a single attribute (as `model.title = …` does) skips the intermediate object and loop, and listeners are called without building or spreading arrays of arguments unless the `set` was given extra ones. Lists that re-render rows whose props stay the same benefit the most.

### Fixed

- **The default template renders no content inside a `textarea`, a `script`, a `style` or a `title`**, where the content passed to it would be written as text.
- **`off(type, listener)` removes one registration of the listener.** It used to remove every registration, so when two components listened to the same emitter with the same function, destroying one left the other unsubscribed. `stopListening` with a listener likewise stops one relationship. Removing listeners no longer copies the listener array either: destroying many components that listen to the same model was quadratic, and is now close to linear.
- **`model.set(attributes)` no longer passes an extra `undefined` to its listeners.** Without extra arguments, `change` and `change:attribute` listeners received one argument more than with `model.set(key, value)`: an `undefined` where the extra arguments go.
- **Production bundles built with esbuild no longer carry the development code.** esbuild kept the development warnings and messages in them, never run but still shipped (14.9 kB instead of 10.6 kB min+gzip), because the development mode came from a constant shared between modules, which it does not follow. Vite, webpack and Rollup were not affected.

## [5.0.1] - 2026-12-11

### Changed

- **Docs: new package description, README intro and key features.**
- **Docs: mounting and hydration.** `docs/components.md` covers `Component.mount`, rendering without an element and hydrating server-rendered markup; the agent skill notes that hydration must come before building any other component.

## [5.0.0] - 2026-12-01

### Added

- **`template()` as a first-class method**: a component's markup now comes from its `template()` method, which returns a partial (``this.partial`...` ``) or a child component (rendered as a container). A component can be authored by subclassing and implementing `template()`, in addition to `Component.create`. The root it returns is created once and patched in place on every later render, so it must be the same template each time: branch inside the interpolations rather than at the root, or it throws `Root template changed`.
- **The function form of `Component.create` defines `template()`**: `create(fn)` used to build a container, rendering the component `fn` returned as if it were a tagged template with a single interpolation. `fn` is now the component's `template()` itself (sugar for `extend({ template : fn })`), so besides a component, which still makes a container, it may return a partial with the component's own markup. In TypeScript its `this` and its argument are typed as the component.
- **TypeScript: the subclass form is fully typed**: `template()` is declared as a method in the type definitions (it was a property, which made `class X extends Component { template() {…} }` fail with TS2425). Authoring a component as a subclass now typechecks with no annotations: generics type `props`/`state`, template interpolations are checked like any other expression, and the class name works as a type without an `InstanceType` alias.
- **Value-style interpolations**: in the function and subclass template forms, `template()` re-runs on every render, so interpolations can be plain values read fresh each render, not only functions.
- **Development warnings for lists**: rendering a list warns once per call site when a component in it has no key — so it is built again on every update rather than reused — when two items share a key, or when a key is written inside a partial wrapped around an item, where it identifies nothing among the list's siblings. Each points at the interpolation in the template source, and none reaches production builds.
- **Mixed attribute values**: a quoted attribute value may compose literal text and any number of interpolations — `class="row ${({ state }) => state.active ? 'active' : ''}"` — joined into a single string. Each interpolated part is evaluated like any quoted value and coerced with the content-interpolation rule: `null`, `undefined`, `true` and `false` render as the empty string, anything else as its string form. A value that is exactly one interpolation keeps passing its raw resolved value, so booleans, objects and handler thunks work as before.
- **Development warnings for unsupported attribute forms**: an interpolation in an attribute name (`data-${x}="1"`) or in an unquoted value mixed with literal text (`attr=x${fn}`) used to fail silently; it now warns once per call site in development, pointing at the offending expression in the template source. Neither form reaches production builds.
- **Development error for an interpolation inside a `textarea` or a `script`**: their content is text, so the interpolation used to write its markers there as characters and the next update threw. It now throws when the template is parsed, pointing at the interpolation, and for a `textarea` shows the `value` attribute to use instead. `title` and `style` are not checked, since inside SVG they hold markup. Nothing of it reaches production builds.
- **`createProps(props)`**: where a component builds the `Model` it keeps its props in, called once on the first render with the options the parent passed that are not component or view options. Overriding it is how a component gives props a model of its own — one with `defaults`, or one that validates what a parent passes. A component an expression builds and the render then discards, recycling the previous one, never builds it.
- **Context: `provide()` and `inject(key)`**: a component can pass values to the components it renders, at any depth, including the content slotted into it, whose props are decided by the template around it. `provide()` returns the values of each context by key, kept in one `Model` per key that is set again on every render of the provider; `inject(key)` returns the model of the nearest provider above, or a shared, empty and frozen model when there is none, so a consumer also works on its own. Reading a context subscribes to it, so a consumer re-renders when the provided values change even if its props did not. It works in the three component forms (`inject` is bound, so templates destructure it) and in server-side rendering. In TypeScript, an `InjectionKey<T>` types what `inject` returns. Development builds warn when `inject` runs before the component is rendered, and when `provide()` changes its keys or properties between renders.
- **`parent`**: a view now knows the view that adopted it. `addChild` sets `child.parent` and `destroy()` sets it back to `null`. For slotted content it is the component that renders it, not the one whose template wrote it.
- **`Hydration mismatch` error in development**: hydrating server-rendered markup whose elements are not the ones the client renders — one missing, one extra, or one of another tag where the template names it — now throws where the mismatch is, naming the element it expected and the one it found, instead of leaving a slot attached to the wrong node and failing later somewhere unrelated. The check covers the elements a render tracks: the root, and those with a dynamic attribute or a handler. Server and client must render the same template from the same version of Rasti. Development only; it adds nothing to production builds.
- **The default `template()` builds a view-style root element**: a component without a template renders `this.tag` (defaulting to `div`) carrying the component's `attributes`, with the content the parent slotted into it (`props.renderChildren`) inside — so `Component.mount({ tag : 'section', attributes : { class : 'panel' } }, el)` renders `<section class="panel"></section>` where it used to render an empty `<div>`. A void tag (`img`, `input`, …) renders self-closed and throws in development if content is passed to it. As in a view, the tag is read on the first render, when the element is created; later renders patch that element and leave its tag alone.
- **ES module bundles**: `dist/rasti.esm.js` (development) and `dist/rasti.esm.min.js` (production) are single files that run natively in the browser, for example through an import map.
- **Agent skill**: the reference for AI agents moved from `docs/AGENTS.md` to `skills/rasti/SKILL.md`, an [Agent Skill](https://agentskills.io) shipped in the package. Install it with `npx skills add 8tentaculos/rasti` or copy it from `node_modules/rasti/skills/rasti`.
- **Custom events with `on:`**: `on:` binds the event named exactly as written after it, so the events of web components and libraries, which a camel-cased name can't spell, can be handled in the template: `on:sl-change`, `on:ionChange`, `on:htmx:afterSwap`. It takes a function or a method name, like `onClick`, which still binds the lowercase native event. A view's `events` also accepts these types (`'sl-change .select'`).
- **A component can render the content slotted into it as its root**: `template()` may return `props.renderChildren()`, and the component becomes a container standing on the root of that content, which must be a single element or a single component. It adds no element of its own, and the components in the content are its children, so it can provide a context to them: a theme or language provider that wraps nothing, or a gate that shows a placeholder until its content is ready.

### Changed

- **Partials patch in place**: content rendered with `this.partial` is now reconciled incrementally (attributes diffed, children recycled) instead of regenerating its markup on update. DOM nodes inside a partial — and their focus, selection and input value — are preserved across renders.
- **Mounting is linear in the size of what is rendered**: attaching a render to the DOM used to search the document once per element and per marker it wrote, so the cost grew with the square of the tree — nested components and long lists paid for it on every mount. A render now takes a single snapshot of the nodes it produced and hands it down through the whole subtree; each slot attaches to its own nodes in one walk, in document order, and nothing is searched for. Regenerating an interpolation goes through the same path, so replacing a region got cheaper with it.
- **BREAKING:** **A model generates its attribute accessors once for the set of attributes it holds**, instead of on every model. Models of the same class holding the same attributes share them, which also leaves them the same shape, so a page that builds and reads many alike models — a list of rows, for example — is considerably faster and lighter. A class shares them for up to 256 sets of attributes, so models whose keys come from data don't keep one for each set forever; a model holding any other set gets accessors of its own. Reading and writing an attribute, `get`, `set`, change events, `toJSON`, `Object.keys`, spreading a model, `instanceof` and `constructor` are all unaffected. What changes is reflection over the model itself, since the generated properties are now inherited rather than own: `model.hasOwnProperty('title')` and `Object.getOwnPropertyNames(model)` no longer report them, and `Object.getPrototypeOf(model)` is no longer the class's prototype but one between the model and it. An attribute named after a member it would shadow now shadows that member for every model of the same class and attributes rather than for the one it was given to; one named after `attributes` or `previous` is left without a generated property instead of recursing until the stack runs out.
- **`template()` runs on every render**, where previously it ran once. This is what makes value-style interpolations reactive.
- **Serialized markup changed**: partials now emit their own element id (`data-rst-el`) and start/end markers, so the exact HTML a component serializes to differs from previous versions. A partial that is nothing but a component tag is the exception: ``partial`<${Comp} />` `` writes no markers of its own and serializes exactly like mounting the component, which is what keeps a list of them free of extra markup. Server-side rendering and hydration are unaffected as long as server and client run the same version; snapshot tests comparing exact HTML must be updated.
- **Template indentation no longer creates text nodes**: a whitespace run holding a line break as the first or last thing inside an element — the indentation of a multi-line template — is dropped when the template is parsed. Whitespace between siblings, whitespace on a single line, text, and the content of `pre`, `textarea`, `script` and `style` are kept as written. What renders is the same, except where an inline element's leading or trailing indentation separated its content from the text around it, or under a `white-space: pre*` style; `childNodes` and serialized markup no longer hold those nodes.
- **BREAKING:** **Attribute values escape by origin**: a value is HTML source only when it is a pure literal written in the template, and serializes as written, character references included. Everything else — dynamic, mixed, spread, `attributes` — is plain text and escapes `&`, `<` and `>` on serialization, so it reaches the DOM as written and matches what `setAttribute` produces on update. The serialized string of a plain-text value holding `&` changes (`?a=1&b=2` serializes as `?a=1&amp;b=2`); the DOM value is unaffected, but server-side output and exact-HTML comparisons are.
- **BREAKING:** **`null` and `undefined` leave an attribute out**: an element attribute whose value resolves to `null` or `undefined` is now omitted, as `false` already was, instead of being written empty. This applies to a value that is exactly one interpolation (`aria-label="${this.props.label}"`), to spread objects and to a component's `attributes`, on the first render, on the server and on updates, where changing to `null` or `undefined` removes the attribute. An optional value needs no fallback anymore, and a missing one no longer turns a boolean attribute on (`hidden=""`) or writes an empty `id`, `href` or `aria-label`. Write `''` to keep the attribute with an empty value. Mixed values (`class="row ${x}"`) still join `null` and `undefined` as nothing, and component tags still pass the raw value to the child.
- **Attribute serialization escapes U+00A0**: a raw U+00A0 in an attribute value serializes as `&nbsp;`, as the HTML serializer writes it. The DOM value is unaffected.
- **Lists of components are placed by walking them**: an interpolation whose items all stand for a component — a mounted child or a component tag — keeps its children in document order and places them by that order. A child the list keeps writes no markup at all and is moved only if the order moved it, the ones it mounts arrive together in one fragment, and the ones it drops are removed. Where every row used to be written out and put back in place on every update, only what actually changed is touched.
- **A component tag builds its component only when it is not recycled**: on an update, a component tag whose previous child is recycled — by key in a list, by type and position anywhere else — hands its attributes to that child as its new props, and no new instance is created. A tag used to build a component on every render and discard it when the previous one was recycled, so its constructor, `onCreate` and `onDestroy` ran for an instance that never rendered, and a `key` or prop the constructor set took part in recycling. A component built in an expression (`Row.mount(options)`, `new Row(options)`) still is built on every render. Selecting, swapping or removing a row in a keyed list of 1,000 components runs 13–19% less script.
- **BREAKING:** **A list of one template repeated is updated by position**: when every item of a list is a partial of the same template — ``items.map(item => partial`<li>${item.label}</li>`)`` — the items are now patched where they stand instead of the list being regenerated. The ones both renders hold take the new expressions in place, a longer list renders only what it gained, and a shorter one drops the nodes of what it lost. Such items carry no key and therefore no identity, so the DOM stays with the position and the content moves through it: what a render writes — text, attributes, event listeners — follows the content, while what the browser owns — focus, scroll, selection, an open `<details>`, the value of an uncontrolled input — stays with the node. Where the list only grows, shrinks or changes content this preserves state that used to be lost on every update; where the list reorders, that state stays behind with the position. An item that must keep its identity has to be a keyed component, which the list then holds directly (``items.map(item => partial`<${Row} key="${item.id}" />`)``).
- **BREAKING:** **The recycling model is slot-based**: a partial is reconciled by the identity of its call site, and each interpolation reconciles its own region — an occupant that keeps its identity (the same partial, the same component type) is patched in place, anything else is regenerated, and when an intermediate is regenerated everything below goes with it. Recycling by position within a partial works as it did before; what changed is the scope of a `key`. It used to be matched against every child of the component, on a render that regenerated the whole template, so a keyed child could travel between interpolations and out of a partial that was being regenerated. It now identifies a child only among the siblings of its own interpolation, so a keyed child that moves elsewhere is recreated instead of recycled. A partial that is nothing but a component tag has the identity of its component instead of its call site: swapping it for another tag of the same class and key, or for a child built with `mount()`, recycles the instance as before. Every partial but a component tag is a boundary, with markup of its own or without: a keyed child inside one, as in ``items.map(item => partial`<li><${Row} key="${item.id}" /></li>`)`` or ``items.map(item => partial`${Row.mount({ key : item.id })}`)``, belongs to that partial, and is recreated when the list reorders. Keep the keyed component as the item itself (``items.map(item => partial`<${Row} key="${item.id}" />`)``) for it to be reused and moved into place. Nested arrays are not boundaries: ``groups.map(group => group.map(…))`` is one list, whose components are keyed and moved into place like those of a flat list.
- **BREAKING:** **Props are a plain object until the first render**: in the constructor and `onCreate`, `this.props` holds the options the parent passed as an object, and becomes a `Model` when the component first renders, so templates and everything after see the model. Reading props works the same throughout; calling `Model` methods on them (`on`, `set`, `get`, `previous`) needs a rendered component. In the constructor, read them from the options.
- **Hydrating onto a detached element**: a component given an `el` hydrates from that element itself, so the element no longer needs a parent node; it used to throw *Hydration failed*.
- **BREAKING:** **The UMD bundles were renamed**: `dist/rasti.js` and `dist/rasti.min.js` are now `dist/rasti.umd.js` and `dist/rasti.umd.min.js`. Script tags and AMD loader paths (RequireJS `paths`) that reference them must be updated.
- **BREAKING:** **The package is ESM-only**: the CommonJS build (`lib/`) is gone. `require('rasti')` keeps working with the same named exports on Node 20.19+ and 22.12+, which load ES modules synchronously. A public subpath loaded through `require` now returns the module namespace, so `require('rasti/Model')` holds the class at `.default`. Internal deep imports (`rasti/core/…`, `rasti/utils/…`) no longer resolve.
- **The module tree moved to `dist/esm/`**: the package entry and the public deep imports resolve to one ES module per source file under `dist/esm/`, next to the single-file bundles. `rasti/Emitter`, `rasti/Model`, `rasti/View` and `rasti/Component` keep working, with or without `.js`. The source maps of `dist/esm/` point to `src/` instead of embedding its code, and the development bundles in `dist/` no longer ship source maps.

### Removed

- **BREAKING:** **Undocumented `Component` statics**: `ATTRIBUTE_ELEMENT`, `ATTRIBUTE_EVENT`, `DATASET_ELEMENT`, `PLACEHOLDER`, `MARKER_RECYCLED`, `MARKER_START` and `MARKER_END`. They were never documented nor part of the public API, and after the engine rewrite most of them were dead. Every attribute, dataset key and marker a component writes to the DOM now comes from a single internal object.

### Fixed

- **Quoted attribute values holding quotes or `>`**: a quoted value like `data-json='{"a":1}'` or `title="x > y"` no longer terminates the attribute early — a quoted value is everything up to its closing quote. Component tags parse the same way, so a quoted value holding `>` no longer breaks tag expansion.
- **Single-root validation**: a component's template must resolve to a single root element, or render a single component — anything written beside the root is rendered once and then left out of every update, move and destroy. Two cases the check got wrong are fixed: a repeated root tag (`<div></div><div></div>`) is now detected instead of passing as a single root, and a void root element (`<input>`) is accepted instead of being rejected. The check now runs in development only, where templates are written; it adds nothing to production builds.
- **Component tags of the same class nested in one template**: `<${Box}><${Box}>…</${Box}></${Box}>`, or the same class nested through another (`<${Box}><${Panel}><${Box}>…`), threw `Received uninstantiated Component class`, because the outer tag paired with the inner closing tag. Each closing tag now pairs with the opening it closes, at any depth.
- **Custom elements with dynamic attributes**: a tag name with a dash, such as `<sl-button variant="${x}">`, was read only up to the dash when the element had a dynamic attribute or a handler, or was the root, so it rendered as `<sl -button="">`. Tag names now include their dash-separated segments.
- **Content added inside SVG**: markup that an update rendered inside an `<svg>` (a list growing, a conditional, a child component) and a component mounted into an SVG element were created as HTML elements, so they did not render. Markup is now parsed in the namespace of the element it is inserted into, as the browser parses a page: SVG content stays SVG, and `foreignObject` holds HTML. The same applies to MathML.
- **A container that switches its child**: a container whose render leaves it standing on another element, such as one that alternates between two children, kept its delegated listeners on the element it left, so they stopped firing, and the containers around it kept that element as their `el`. The container and the ones around it now move to the new element, listeners included.
- **Commented-out markup in a template**: the expressions inside a comment, `<!-- <p class="${x}">…</p> -->`, were parsed as markup. An interpolation wrote its markers there and closed the comment early, and an element, handler or component tag inside one made the mount fail with a hydration mismatch or the update throw. A comment is now inert: its expressions are never evaluated, nothing in it renders, and it is written without them.
- **A `set` nested in a `change:attribute` listener**: the `change` event it joins reported only the attributes the nested `set` changed and its arguments, so the attribute that triggered it was missing: an `onChange` that renders when `'count' in changed` missed a change when a listener derived another attribute from `count`. The `change` event now holds every attribute changed while the `change:attribute` events run, with the arguments of the `set` that started it.
- **TypeScript: a typed component is a `Component`, a typed model a `Model`**: a component with typed props was not assignable to `Component`, nor a `Model<Attrs>` to `Model<Record<string, any>>` (TS2322), so a function, array or helper written for any component or model rejected them. Model listeners now compare as methods do, and the options a component keeps no longer type their hooks against its props. A class of any component is `typeof Component<any>`.
- **Attribute names with a colon**: on an element with anything dynamic, an attribute name was read only up to a character other than a letter, digit, `_` or `-`, so `xlink:href="#icon"` rendered as `xlink="" href="#icon"` and the SVG `<use>` showed nothing; `xml:lang` broke the same way and `@click` lost its `@`. A name is now everything HTML reads as one.
- **Handlers for events that do not bubble**: `onFocus`, `onBlur`, `onMouseEnter`, `onMouseLeave`, `onLoad`, `onError`, `onScroll`, `onToggle`, `onInvalid` and the media events never ran on an element inside the component, only on its root, because delegation listened for the event as it bubbled. An event that does not bubble is now caught on its way down and runs the handler of the element it happened on. The same holds for a view's `events` (`'focus input'`).
- **Handlers in slotted content**: a handler written in content slotted into a component (`<${Box}><button onClick=${save}>…</button></${Box}>`) ran after the handlers of the host's own elements around it, so its `stopPropagation()` could not stop them, and every render of the host added it again to the list of the component that wrote it, which grew until that component rendered. The host now delegates it, so handlers run from the element outward, and it still runs as the component that wrote it.
- **A `change` listener that throws**: an error thrown by a `change` listener (a template that throws while it renders, for instance) left the model taking every later `set` for a nested one, so it never emitted `change` again and every component using it stopped updating. The model now emits as usual once the error is fixed.
- **Attributes holding `on` and a capital mid-name**: an attribute such as `data-iconName` or `data-sectionTitle` was taken for an event handler, because the check matched `on` followed by a capital anywhere in the name, and it disappeared from the element. Only a name starting with `on` and a capital binds a handler.
- **A handler named by a method on a static element**: `<button onClick="save">`, on an element carrying nothing else dynamic, was written out as the native `onclick` attribute and never called the method. It is now delegated like any other handler.
- **The default CDN file runs in the browser again**: `https://cdn.jsdelivr.net/npm/rasti` served the CommonJS entry and `https://unpkg.com/rasti` the ES module entry, neither of which loads in a browser. The `jsdelivr` and `unpkg` fields now point both to `dist/rasti.umd.min.js`.
- **`mount` with a component that has its own `el`**: `Component.mount(options, containerEl)` ignored an `el` the component already had — an option, a class field or a function returning it — and rendered a new copy into the container, leaving that element without events or updates. It now hydrates onto the component's own `el`, as `render()` does, and the container is not used.
- **Expressions that are `undefined` on the first render**: a template is parsed once per call site, and an expression whose value was `undefined` at that moment was left out of the parse as if it were not there. The attribute or content stayed fixed for every later render and instance of the template, so after a first ``partial`<${Child} x="${undefined}" />`` the child always received `x` as `''`. Every expression is now kept, whatever its value.
- **A key recycling a child of another class**: a keyed child was matched by its key alone, so a candidate of another class under the same key, ``x ? B.mount({ key : 'k' }) : A.mount({ key : 'k' })`` or a list item whose component changed, recycled the previous instance: it kept rendering the old component with the new one's props. A key now identifies a child within its class, and a child of another class is built anew.
- **A value-less attribute that resolves to `null`**: a spread (`<div ${attrs}>`) whose expression is `null` is skipped, like `undefined` and `false`. `typeof null` is `'object'`, so it used to reach `Object.keys` and throw.
- **Declarations of a component made with `create(fn)`**: a project emitting declarations for a component whose type is `typeof Component<P>` — `create` with a typed `this` — failed with TS4023 (TS9006 from JavaScript), because the expanded type names `ComponentOverrides`, which was not exported. It is now exported from `rasti` with the other component types.
- **TypeScript: `template` takes the component as its argument**: Rasti calls `template()` with the component as `this` and as its argument, and the declarations now say so, so a subclass can write `template({ html, props }: this)` and `extend({ template({ html, props }) { … } })` types the argument with no annotation. Through `extend` the result is checked to be a partial or a component, as it is through `create`, and the `template` option of a component is typed like the method, where it used to take the view's untyped function.
- **The value of a `textarea` or a `select`**: `<textarea value="${x}">` rendered empty and `<select value="${x}">` at its first option until the value changed, because HTML gives neither element a `value` attribute and only updates wrote the property. The rendered value is now written to the property when the element reaches the DOM, on a client render and when hydrating server markup. Hydration writes `value`, `checked` and `selected` to their properties on every element, as updates do, so a value typed or a box checked in server-rendered markup before it hydrates gives way to the one rendered. A select's `value` is written before its options are updated, so a select whose options change marks the chosen one with `selected` instead.
- **Handlers outside an element that a handler replaces**: a handler that re-rendered its own element, or an ancestor of it — a button that switches what the template shows — kept the handlers of every element around it from running, the root's included, because the walk up from the target ended at the node that had left the DOM. The ancestors are now read before any handler runs, and the walk goes on through the ones still in the component, skipping those a handler took out. The same holds for a view's `events`.
- **`once` and `listenToOnce` with a listener that throws or emits the same event**: the listener was removed after it ran, so one that threw stayed and ran again on the next emission, and one that emitted the same event ran again from inside itself. It is now removed before it runs.
- **Attribute values holding `<` or `>`**: a value other than a literal written in the template kept `<` and `>` as they were when serialized. Inside an element whose content the browser reads as text, such as `<noscript>` when scripts run, a value holding `</noscript>` closed the element and the rest was parsed as markup, so data in an attribute could add elements and handlers to the page, in server-side markup and on a client render alike. Both are now escaped as `&lt;` and `&gt;`, as the HTML serializer does since the standard changed in 2025, so server-side markup matches `outerHTML`.
- **TypeScript: numeric keys**: `key` is typed `string | number`, as the runtime accepts it, so `Row.mount({ key : item.id })` with a numeric id no longer fails to compile. Keys are compared by identity, so `1` and `'1'` are different keys.

## [4.2.1] - 2026-10-09

### Fixed

- **Options are assigned to a view or component again.** 4.2.0 defined each one as an own property with `Object.defineProperty`, so that an option could override a getter with no setter, at a cost on every construction. Now only an assignment that throws because of such a getter falls back to defining the property, and an accessor declared with a setter receives the option through it.

## [4.2.0] - 2026-10-07

### Added

- **`html`, an alias of `partial`.** `this.html` and `({ html }) => html`…`` build the same partial as `partial`, bound to the component, under the tag name editors and formatters recognize as HTML. A subclass that defines its own `html` keeps it. The examples and docs now use `html`.

### Changed

- **TypeScript docs: a quoted value passed to a child is typed by its return type.** The function the parent runs returns what reaches the child, so annotating its return type with the child's prop checks that value, and types the parameters of a callback returned by a thunk, which are otherwise an implicit `any` (TS7006) under `strict`.

## [4.1.4] - 2026-10-07

### Changed

- **TypeScript docs: arrows in a tagged template are typed by annotating their parameter.** In content and quoted attributes, `({ props }: C) => …` replaces `satisfies RenderExpression<C>` as the recommended form, since rasti passes them the component either way. Unquoted handlers keep `satisfies EventHandler<C, E>`: their first argument is the event, and an annotated parameter there would compile and fail at runtime.

## [4.1.3] - 2026-10-05

### Fixed

- **Interpolation whitespace**: an interpolated value keeps its leading and trailing whitespace when it updates. `parseHTML` trimmed the rendered value, so ` hola ` reached the DOM as `hola` on update while rendering correctly the first time.

- **An option overrides a getter declared by a subclass.** The options merged into a `View` or `Component` were assigned to the instance, so one matching a getter with no setter (`get tag() { … }`) threw `TypeError: Cannot set property tag … which has only a getter`. They are now defined as own properties, which shadow the getter.

- **TypeScript: `Component` is usable as a type.** `const c: Component<P>` failed with TS2749 because the default export is a value, not a class; a type alias now gives the exported name the instance type too, as `View` and `Model` have.

- **TypeScript: a `Component` subclass without type arguments accepts any props.** `class X extends Component {}` defaulted `P` to `{}`, so `new X({ foo: 1 })` failed with TS2353 while the same component created with `Component.create` accepted it. Both default to `Record<string, any>` now, like `Model` and `View` do without type arguments.

- **TypeScript: `tag`, `attributes`, `events` and `defaults` accept a getter in a subclass.** Overriding them as an accessor failed with TS2611, and `super.events` from a getter with TS2855. They are now declared apart from the class body. The prototype, `preinitialize`, option and class field forms compile unchanged; a method in the class body is still rejected.

- **TypeScript: `View`'s `template` is declared as a method**, so a subclass defining `template()` no longer fails with TS2425. Its return type is `any`: a view is render-agnostic and `View` never reads the member.

- **TypeScript: `Component`'s `template` is declared as `any` and documented as internal.** It held a view-style `(...args) => string` signature, but on an instance it is the parsed structure the render pipeline walks, not a function.

- **TypeScript: the function form of an option is typed with the instance as `this`.** `el`, `tag`, `attributes`, `events`, `template`, `onDestroy` and the `Component` lifecycle hooks left `this` as the options object, so `new View({ attributes() { return { 'data-uid': this.uid }; } })` failed with TS2339. In a component's options `this` is `Component<P, S, M>`, so `this.props` is checked against `P` and `this.state` against `S`. Arrow functions and plain values compile unchanged.

- **TypeScript: `create` called on a subclass returns that subclass.** It returned `typeof Component<P, S, M>`, dropping the methods the runtime does inherit, so `XBase.create` could not type a template that calls them. Now `class XBase extends Component<P> { renderX() { … } }` followed by `XBase.create\`…\`` keeps `XBase`, and the template's interpolations can be typed against it. Type arguments stay on `Component.create<P, S, M>`: `XBase.create<Q>` is now a type error, where it compiled and silently returned `typeof Component<Q>`, dropping `XBase`. Declare `Q` on the class instead.

### Added

- **TypeScript: `Resolvable<T>` and `ResolvableOption<T, V>`**, exported from the package. They name a value or a function returning it: `Resolvable` for instance members (`tag`, `attributes`, `events`), `ResolvableOption` for options, where it carries `this` explicitly. `ViewOptions` takes the instance type as a second parameter, which `ComponentReservedOptions` uses to type `this` as the component.

## [4.1.2] - 2026-08-29

### Fixed

- **Self-closing tags**: self-closing elements now keep their `/>` ending when rendered. Inside SVG and other foreign content the slash is what closes the element, so a `<circle r="${...}"/>` that lost it swallowed its following siblings as children. Only the root element and elements with an interpolated attribute were affected.

## [4.1.1] - 2026-08-24

### Fixed

- **Attribute serialization**: attribute values are now escaped when a component is serialized to string (first render and server-side rendering), so a double quote in an interpolated value stays part of the value instead of terminating the attribute. Attribute names that can't be serialized are skipped. Attribute updates already went through `setAttribute` and were not affected.

## [4.1.0] - 2026-07-25

### Added

- **TypeScript support**: shipped type definitions for `Emitter`, `Model`, `View` and `Component` (props, state and model generics, typed events, and helper types like `EventHandler`, `RenderExpression`, `ModelAttrs`, `ComponentProps`, `ComponentState`, `ComponentModel`). Exposed via the `types` field and the `exports` map — no extra install needed.
- Type tests with `tsd` (`npm run test:types`), wired into the `posttest` hook.

### Changed

- **CI/Release moved to GitHub Actions**: replaced Travis CI with `CI` and `Release` workflows (test/build on push and pull request, plus OIDC trusted publishing to npm). Removed `.travis.yml` and the Travis badge from the README.

## [4.0.1] - 2026-03-30

### Changed

- **Event delegation for containers**: Added full event delegation support to container components, for children content.
- **Event propagation control**: Implemented `stopPropagation()` support in the delegation system.

- Added tests for container events delegation and propagation control
- Improved AGENTS.md documentation

## [4.0.0] - 2025-12-27

### Changed

#### Emitter
* Added inverse-of-control helpers `listenTo`, `listenToOnce` and `stopListening` to simplify cleanup of cross-object listeners.
  ```js
  // v3
  other.on('change', this.render);
  … later …
  other.off('change', this.render);

  // v4
  this.listenTo(other, 'change', this.render);
  … later …
  this.stopListening(); // removes *all* listening relationships owned by this object
  ```

#### View
* Delegated-events overhaul
  * Listener is now invoked only for elements inside `view.el` (bug fix).
  * If multiple ancestors between `event.target` and the root match, the listener fires **once per match** (inner-to-outer).
  * Listener signature gains a third argument `matched` – the element that satisfied the selector.
    ```js
    this.delegateEvents({
        'click button.save': (e, view, matched) => {
            // matched === the <button> that actually matched, could be a parent of e.target
        }
    });
    ```
* New `ensureUid()` helper exposes a stable `view.uid` you can extend/override.
* New `resetUid()` static method allows reset of the UID counter, useful for server-side rendering scenarios where you need to reset component UIDs between requests.
* `destroy()` now calls `this.stopListening()` so any listeners created with `listenTo` / `listenToOnce` are automatically cleaned up – no more manual unbinding.

#### Model
* New `parse(data, …args)` hook executed during construction lets you coerce incoming data or convert nested objects into models.
* Static `attributePrefix` lets you generate prefixed getters/setters (`attr_name` instead of `name`).

#### Component
* More granular render pipeline – components now patch their DOM incrementally, updating only changed attributes and content rather than replacing entire subtrees.
* Event handling changes – root-level `on*` selector maps removed (the `events` option remains). Compare:

  **v3 style (object on root element)**
  ```js
  const Counter = Component.create`
      <div
          onClick=${{
              '.up': () => model.count++,
              '.down': () => model.count--,
          }}
      >
          <div>Counter: ${() => model.count}</div>
          <button class="up">Increment</button>
          <button class="down">Decrement</button>
      </div>
  `;
  ```

  **v4 style (handlers per element)**
  ```js
  const Counter = Component.create`
      <div>
          <div>Counter: ${() => model.count}</div>
          <button class="up" onClick=${() => model.count++}>Increment</button>
          <button class="down" onClick=${() => model.count--}>Decrement</button>
      </div>
  `;
  ```
  Delegation still happens under the hood. You can still supply the selector→handler map via the `events` option when mounting if needed.

* Attribute quoting semantics – when an attribute value is **quoted** it is *evaluated first* (old behaviour). When it is **unquoted** the expression itself is used as the value. This lets you pass a function reference directly.
  ```html
  <!-- Pass a *result* (string) to the class attribute -->
  <button class="${() => 'primary'}">…</button>

  <!-- Pass a *function* itself to onClick -->
  <button onClick=${handleClick}>…</button>
  ```
* Smarter reuse – un-keyed children returned from an interpolation or a partial are now recycled **when the same component type stays in the same position**. Components inside arrays still require a `key` to be recycled.
* `props` model – every option **not** matched by a predefined option key (model, state, key, etc.) is collected in a read-only `Model` at `this.props`. When a recycled component receives new props it re-renders automatically.
* Boolean attributes (`true`/`false`) are now handled consistently across the entire template and all partials, not just on the root element as in v3: `false` attributes are removed from the DOM, and `true` attributes are rendered as boolean attributes (attribute name only, without a value).
* Enhanced error messages in development mode – improved error messages with formatted template source, line numbers, and error position markers. Errors now include component context (constructor name and UID) and show the exact expression that caused the error with visual indicators. Production builds use minimal error messages for smaller bundle size.
* New lifecycle split:
  * `onHydrate()` – first render (previously `onRender('hydrate')`).
  * `onBeforeUpdate()` – called before the component is updated or re-rendered, only during updates (when the component already has an element), not during the initial render.
  * `onUpdate()` – state/model/props change (previously `onRender('update')`).
  * `onBeforeRecycle()` – called before the component is recycled and reused between renders.
  * `onRecycle()` – when the component instance is reused between renders.

---


1. **BREAKING:** **Component event API**
   Camel-cased attributes on the *root element* that contained **selector → handler** maps (e.g. `onClick=${{ '.btn': 'onClick' }}`) have been removed.
   Instead, define handlers on each target element as shown in the Counter example above.
   The classic `events` option (passed either in the constructor or as `options.events`) **still works** and is the recommended fallback when you truly need selector delegation from the root element.

2. **BREAKING:** **Component recycling semantics**
   Un-keyed child components returned by an interpolation or inside a `partial` are now recycled **as long as they keep the same component type and position in the template/partial**. Items produced by mapping an **array** are still recreated each render unless they have a `key`.

3. **BREAKING:** **Lifecycle API split**
   `onRender(type)` has been removed. Implement the new hooks (`onHydrate`, `onUpdate`, `onRecycle`).

4. **BREAKING:** **View.render() default implementation**
   The default `View.render()` method now returns `this` without any implementation. Previously, it would automatically update `this.el.innerHTML` with the result of calling `this.template(this.model)`.
   You must now override `render()` in your view subclasses to implement your own rendering logic. This change encourages using `Component` for rendering, which provides a more declarative template syntax, automatic DOM updates, and a more efficient render pipeline. Views remain available as low-level building blocks when needed.

## [3.0.1] - 2025-04-08

### Changed

- Minor improvements on `render` and changes in how `options` are added to the instance.
- Changes in docs.
- Added tests.

### Fixed

- Improve recycle life cycle consistency for containers.
- Call `onRender` on recycled containers, and pass the correct render type to `onRender` when containers are hydrated.

## [3.0.0] - 2025-03-10

### Changed

#### Component
* Introducing **Containers**: A type of **Component** that renders a single sub-**Component**, without producing an extra root element.
  ```javascript
  // A Button component.
  const Button = Component.create`
      <button class="${({ options }) => options.primary ? 'primary' : ''}">
          ${({ options }) => options.renderChildren()}
      </button>
  `;
  // A container that renders a Button component.
  const PrimaryButton = Component(({ options }) => Button.mount({ ...options, primary: true }));
  ```
* **Component** element tags are dynamic and can be set as part of the template.
  ```javascript
  // If `options.href` is provided, renders a link; otherwise, renders a button.
  const Button = Component.create`
      <${({ options }) => options.href ? 'a' : 'button'} href="${({ options }) => options.href}">
          ${({ options }) => options.renderChildren()}
      </${({ options }) => options.href ? 'a' : 'button'}>
  `;
  ```
* Sub-**components** can now be added using a **Component** tag in the template instead of using `mount`.
  ```javascript
  // Create a container that renders a Button component
  // setting `primary` and `renderChildren` options.
  const OkButton = Component.create`
      <${Button} primary>Ok</${Button}>
  `;
  ```
* Attributes are now dynamic and can be defined with objects.
  ```javascript
  Component.create`<a ${{ ...linkAttributes }}>${({ options }) => options.renderChildren()}</a>`;
  ```
* Introducing the `partial` method: A tagged template to render HTML strings while adding Sub-**Components**.
  ```javascript
  const Main = Component.create`
      <main>
          ${self => self.renderHeader()}
          <section></section>
      </main>
  `.extend({
      renderHeader() {
          return this.partial`
              <header>
                  <h1>Home</h1>
                  <${MenuButton} />
              </header>
          `;
      }
  });
  ```
* General improvements and fixes.

#### Emitter
* The `on` method now returns an unbind function.

#### Model
* If `this.defaults` is a function, it will be called and its return value will be used.

#### View
* If `this.el`, `this.tag`, `this.attributes`, or `this.events` are functions, they will be called and their return values will be used.
* Introducing `this.destroyQueue`: Push functions to this array, and they will be called when the **View** is destroyed.
  ```javascript
  // Add a listener to the 'change' event, and add returned `off` function to `destroyQueue`,
  // so the listener is removed when the view is destroyed.
  this.destroyQueue.push(this.model.on('change', this.onChange.bind(this)));
  ```
* Introducing `View.samitize` method. To sanitize values to be inserted into the DOM.

* **BREAKING:** `Component` now sanitize all its interpolation by default, calling `Component.sanitize` (Inherited from View). Use `Component.partial` to interpolate HTML strings in your templates.
* **BREAKING:** Dropped **ES5** support: Code is no longer transpiled to **ES5** and runs natively in **ES6**.
* **BREAKING:** The package is now of type `module`, so Node.js will import the ESM version without conversion.
* **BREAKING:** The **CommonJS** version located in `lib` now has a `.cjs` extension and exports classes as `module.exports` instead of `module.exports.default`.
* **BREAKING:** Boolean attributes for the **Component** inner template are no longer transformed. Only **Component** element boolean attributes are transformed.

* Added tests.
* Updated examples.
* Updated modules and build.

## [2.0.2] - 2024-09-28

### Fixed

- Keep new lines for templates.

## [2.0.1] - 2024-04-30

### Changed

* Added tests.

### Fixed

* Fixed `Component.create` regex to support `h1`, ..., `h6`tags.
* Fixed true and false attributes render helper, to support `data-`attributes.
* Render empty string on `true` expressions.

## [2.0.0] - 2024-03-31

### Changed

* Introducing Components. A special kind of View that is designed to be easily composable, making it simple to add child views and build complex user interfaces.
Unlike views, which are render-agnostic, components have a specific set of rendering guidelines that allow for a more declarative development style.
* `destroy` method doesn't receive options as parameter anymore. And now it can be chained, as it returns the view itself.
 Any argument passed to `destroy` will be passed to `onDestroy` method.
* `removeElement` now returns the view itself for chaining.
* **BREAKING:** Improve set method.
  - **BREAKING:** Atomic `change` events.
    When using `Model.set` with object attribute with several keys, `change` event will be fired once, after firing all `change:attribute` events.
  - **BREAKING:** Support nested `change` and `change:attribute` events.
    When calling `Model.set` from an event listener.
  - **BREAKING:** Fixed `previous` object to reflect atomic changes.
    Clone attributes before every set call.
  - **BREAKING:** `change` event listener attributes has changed due to the atomic nature of `change` events.
    Instead of `model`, `key`, `value`. It now receives `model`, `changed`, `...args`.
    Being `changed`, an object containing the changed attributes. And `...args`, the rest of the arguments passed to `Model.set` method.
    ```
      // Before:
      onChange(model, key, value) {}
      // Now:
      onChange(model, changed, ...args) {}
    ```
* Added test.
* Updated modules.

## [1.1.5] - 2023-08-01

### Changed

* Added test.

### Fixed

* Fixed `delegateEvents` to work as expected on most implementations.

## [1.1.4] - 2023-07-10

### Changed

* Added extensions to imports. Improve cdn name resolution.

## [1.1.3] - 2023-07-09

### Changed

* Added extensions to index imports.
* Changed example cdn.

## [1.1.2] - 2023-07-02

### Changed

* Fixed bug in `delegateEvents` when delegating to the root element.
* Updated build.
* Updated modules.

## [1.1.1] - 2022-10-13

### Changed

* Migrated documentation from gitbook to docsify.
* Minor fix in `Model` getter.
* Added test.
* Bump modules.

## [1.1.0] - 2022-04-01

### Changed

- `View.delegateEvents`:
  * All listeners are bound to the view.
  * Undelegate first, if there are already delegated events.
  * Return `this` to enable chained calls.

- `View.undelegateEvents`
  * Return `this` to enable chained calls.

- Added test.

## [1.0.0] - 2022-03-30

### Changed

* Added `preinitialize` method to `Model` and `View`.
* Docs: Added CodePen code example.
* Docs: Improved TODO app example.
* Bugfix: Support delegated event selectors including spaces.

## [0.0.14] - 2020-11-09

### Changed

* Bugfix: Fixed uid generator.
* Improved uid generator test.

## [0.0.9] - 2019-01-05

### Changed

* Moved ensure view's element logic into a separate method.
* Added test. Check view's unique id.
* Removed globals from todo-webpack example.

## [0.0.8] - 2018-12-17

### Changed

* Bugfix: Fixed model previous attributes.
* Docs.

## [0.0.6] - 2018-08-13

### Changed

* **BREAKING:** Removed emitter.emitAsync method.

[unreleased]: https://github.com/8tentaculos/rasti/compare/v5.1.0...HEAD
[5.1.0]: https://github.com/8tentaculos/rasti/compare/v5.0.1...v5.1.0
[5.0.1]: https://github.com/8tentaculos/rasti/compare/v5.0.0...v5.0.1
[5.0.0]: https://github.com/8tentaculos/rasti/compare/v4.2.1...v5.0.0
[4.2.1]: https://github.com/8tentaculos/rasti/compare/v4.2.0...v4.2.1
[4.2.0]: https://github.com/8tentaculos/rasti/compare/v4.1.4...v4.2.0
[4.1.4]: https://github.com/8tentaculos/rasti/compare/v4.1.3...v4.1.4
[4.1.3]: https://github.com/8tentaculos/rasti/compare/v4.1.2...v4.1.3
[4.1.2]: https://github.com/8tentaculos/rasti/compare/v4.1.1...v4.1.2
[4.1.1]: https://github.com/8tentaculos/rasti/compare/v4.1.0...v4.1.1
[4.1.0]: https://github.com/8tentaculos/rasti/compare/v4.0.1...v4.1.0
[4.0.1]: https://github.com/8tentaculos/rasti/compare/v4.0.0...v4.0.1
[4.0.0]: https://github.com/8tentaculos/rasti/compare/v3.0.1...v4.0.0
[3.0.1]: https://github.com/8tentaculos/rasti/compare/v3.0.0...v3.0.1
[3.0.0]: https://github.com/8tentaculos/rasti/compare/v2.0.2...v3.0.0
[2.0.2]: https://github.com/8tentaculos/rasti/compare/v2.0.1...v2.0.2
[2.0.1]: https://github.com/8tentaculos/rasti/compare/v2.0.0...v2.0.1
[2.0.0]: https://github.com/8tentaculos/rasti/compare/v1.1.5...v2.0.0
[1.1.5]: https://github.com/8tentaculos/rasti/compare/v1.1.4...v1.1.5
[1.1.4]: https://github.com/8tentaculos/rasti/compare/v1.1.3...v1.1.4
[1.1.3]: https://github.com/8tentaculos/rasti/compare/v1.1.2...v1.1.3
[1.1.2]: https://github.com/8tentaculos/rasti/compare/v1.1.1...v1.1.2
[1.1.1]: https://github.com/8tentaculos/rasti/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/8tentaculos/rasti/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/8tentaculos/rasti/compare/v0.0.14...v1.0.0
[0.0.14]: https://github.com/8tentaculos/rasti/compare/v0.0.9...v0.0.14
[0.0.9]: https://github.com/8tentaculos/rasti/compare/v0.0.8...v0.0.9
[0.0.8]: https://github.com/8tentaculos/rasti/compare/v0.0.6...v0.0.8
[0.0.6]: https://github.com/8tentaculos/rasti/releases/tag/v0.0.6
