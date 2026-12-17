# Writing components

A component renders from its **`template()` method**, which returns a **partial**: a tagged template built with `this.html` (an alias of `this.partial`) that describes the root element and its dynamic content. `template()` runs on **every render**.

## Three ways to write a component

The same `Timer`, written in each form:

```javascript
// 1. A template function, which `create` uses as `template()`.
const Timer = Component.create(({ model, html }) => html`
    <div>Seconds: <span>${model.seconds}</span></div>
`);

// 2. A subclass, with `template()` next to the component's other methods.
class Timer extends Component {
    template() {
        return this.html`<div>Seconds: <span>${this.model.seconds}</span></div>`;
    }
}

// 3. A tagged template, from which `create` writes `template()`.
const Timer = Component.create`
    <div>Seconds: <span>${({ model }) => model.seconds}</span></div>
`;
```

`template()` is called with the component as its argument, so an arrow function destructures what it uses; a `function` reads `this` instead.

All three render the same component, and an application can mix them: a parent does not know how the components it renders were written. What changes is where the code lives and when the interpolations are read:

| | Template function | Subclass | Tagged template |
|---|---|---|---|
| `template()` | the function passed to `create` | a method of the class | built by `create` from the template |
| Interpolations | read on every render: plain values or functions | read on every render: plain values or functions | captured once: anything dynamic must be a function |
| Functions in the template | created on every render | created on every render | created once, with the class |
| Methods and hooks | added with `.extend()` | in the class body | added with `.extend()` |
| TypeScript | checked like any other function | checked like any other method | each function typed by hand |

### Which one to use

Pick the form that keeps the component easiest to read.

**The template function suits short presentational components**, like a link, a button or a badge. An arrow that destructures what it uses, ``({ props, html }) => html`…` ``, is as short as any form, interpolates plain values read fresh on every render, and is checked in TypeScript like any other function. It also suits a container that picks the child it renders (see [Containers](#containers-returning-a-component)).

**A subclass suits components with behaviour.** When the component has methods, state or lifecycle hooks, the template, the handlers it binds and the methods it calls sit together in one class body, which reads better than `create` followed by `.extend()`. And in TypeScript the whole class is checked with no annotations (see the [TypeScript guide](/docs/typescript.md)).

**The tagged template captures its interpolations once**, with the class, so a function written directly in it is the same on every render. That is practical in some cases, such as a callback written inline and passed to a child, which keeps its identity (see [Functions across renders](#functions-across-renders)). The price is that every dynamic value has to be written as a function.

## Combining the forms

Every form produces a subclass of `Component`, so they compose:

- **`.extend()`** adds methods and lifecycle hooks to a component made with `create`.
- **`create` called on a subclass** builds the new component on top of it, so its template can call the class's methods:

  ```javascript
  class ListBase extends Component {
      renderItems() {
          return this.props.items.map(item => this.html`<li>${item}</li>`);
      }
  }

  const List = ListBase.create`<ul>${self => self.renderItems()}</ul>`;
  ```

- **`template` as an option**: `template` is a regular view option, so a component can be mounted with one without defining a class:

  ```javascript
  Component.mount(
      { template() { return this.html`<p>Hello</p>`; } },
      document.body,
  );
  ```

## Function vs. value interpolations

In the **template function and subclass forms**, the body of `template()` re-runs on every render, so you interpolate **plain values** — they are read fresh each time:

```javascript
// Read on every render, so it stays in sync with the props.
const Greeting = Component.create(({ props, html }) => html`<h1>Hello ${props.name}</h1>`);
```

In the **tagged template** form, the interpolations are captured once, so anything dynamic must be a **function** — it is re-evaluated on each render, bound to the component and receiving it as its argument:

```javascript
Component.create`<span>${({ model }) => model.seconds}</span>`;
```

Reach for a function when the value should be read lazily from a nested object (`({ model }) => model.count`); use a plain value when you already have it in scope.

## Attribute values

An interpolation can take three places in an attribute: the whole value (`title="${x}"`, `onClick=${fn}`), part of a quoted value mixed with text (`class="row ${x}"`), or the whole attribute, name and value (`<input ${attrs} />`).

An attribute value can be quoted or unquoted, and the difference matters only when the value is a function:

- **Quoted**, `title="${fn}"`: the function is **called** on every render, bound to the component and receiving it as its argument, and its result is the value.
- **Unquoted**, `handleSelect=${fn}`: the function **is** the value, passed as it is.

Any other value is passed as it is either way. Event handlers and functions meant for a child are written unquoted; values computed by a function, quoted:

```javascript
// Quoted: the function runs and its result is the value.
class="${({ model }) => model.completed ? 'completed' : ''}"

// Unquoted: the function is the value, a handler or a callback for a child.
onClick=${() => this.save()}
handleSelect=${this.handleSelect}

// Not a function: the same either way.
checked="${this.model.completed}"
```

A value that is exactly one interpolation keeps its raw value. On an element, `true` writes the attribute with no value, and `false`, `null` and `undefined` leave it out, so a boolean decides whether the attribute is present and an optional value needs no fallback. An empty string is a value, and writes the attribute empty. On a component tag the raw value reaches the child as it is, objects and functions included:

```javascript
// Present when `locked` is true, absent when it is false.
disabled="${this.props.locked}"
// Absent when no `label` was passed.
aria-label="${this.props.label}"
```

A quoted value may also mix literal text with any number of interpolations, which are joined into one string; `null`, `undefined`, `true` and `false` join as nothing:

```javascript
class="row ${this.state.active ? 'active' : ''}"
href="/items?page=${this.state.page}"
```

An interpolation that stands in place of a whole attribute spreads an object into the attributes, where each value follows the same rules as a single interpolation. A string is written as an attribute with no value, and any other value adds nothing. A function is called first, as in a quoted value. Attributes apply in the order they are written, so a later one overrides an earlier one with the same name. On a component tag, the object spreads into the child's options:

```javascript
<input ${{ type : 'text', name : this.props.name }} />
<button ${() => ({ disabled : this.state.busy, title : this.state.hint })}>Save</button>
<${Avatar} ${{ name : user.name, src : user.photo }} size="small" />
```

An interpolation can't be part of an attribute name (`data-${x}="1"`), and an unquoted value takes a single interpolation with no text around it. Development builds warn about both.

`value`, `checked` and `selected` are written to the element's property as well as its attribute, so the template keeps control of them after the user types or clicks. A `textarea` and a `select` take their value through `value` too, although HTML gives them no such attribute: Rasti writes it to the property once the element is in the DOM. Markup rendered on the server shows them at their default until it is hydrated, and hydrating writes all three properties, so what the user typed or checked before then gives way to what the template renders.

```javascript
<textarea value="${this.state.text}"></textarea>
<select value="${this.state.size}"><option>S</option><option>M</option></select>
```

A `select`'s `value` is written before its options are updated, and only when it changes, so it suits a fixed set of options. When the options change, the new value may name one that is not rendered yet, and an unchanged value does not follow its option as the list is patched by position. Mark the chosen option with `selected` instead:

```javascript
<select>${options.map(option => html`<option selected="${option === size}">${option}</option>`)}</select>
```

The content of a `textarea`, a `script`, a `style` or a `title` is text, not markup, so it takes no interpolations: development builds throw when the template is parsed. Set dynamic styles through attributes (`class`, `style`, or `fill` in SVG) and a dynamic title through `document.title`.

## Event handlers

An `on*` attribute on an element, such as `onClick`, `onInput` or `onKeyUp`, binds a handler for that event: a function, such as a method of the component (`onSubmit=${this.handleSubmit}`). The handler runs with `this` bound to the component and receives `(event, component, matched)`, where `matched` is the element that carries the attribute:

```javascript
class Search extends Component {
    template() {
        return this.html`
            <form onSubmit=${this.handleSubmit}>
                <input onInput=${(event) => this.props.handleQuery(event.target.value)} />
            </form>
        `;
    }

    handleSubmit(event) {
        event.preventDefault();
    }
}
```

A string names a method of the component instead (`onSubmit="handleSubmit"`), as in a View's `events`: useful in a tagged template, whose methods are added with `.extend()`.

Handlers run from the element where the event happened outward, as the event bubbles, and `event.stopPropagation()` stops the ones further out. An event that does not bubble, such as `focus`, `blur`, `mouseenter`, `load` or `scroll`, runs the handler of the element it happened on and no other. It is caught before it reaches that element, so a `stopPropagation()` in its handler keeps it from listeners attached to the element directly.

The name is camel-cased and binds the event in lowercase, which is how every native event is named: `onDblClick` listens for `dblclick`. For an event named otherwise, such as the events of a web component or a library, write `on:` and the type exactly as it is dispatched: `on:sl-change`, `on:ionChange`, `on:htmx:afterSwap`. It takes the same values as the camel-cased form. Any other attribute, the lowercase `onclick="…"` included, is left to the browser as written:

```javascript
class SizePicker extends Component {
    template() {
        return this.html`<sl-select on:sl-change=${this.handleChange}>…</sl-select>`;
    }

    handleChange(event) {
        this.model.size = event.target.value;
    }
}
```

An `on*` attribute binds a DOM event only on an element. On a component tag it is an option for the child, like any other attribute (see [Props and callbacks](#props-and-callbacks)).

## Props and callbacks

The attributes of a component tag are the child's options. A few belong to the component itself and are set on the instance: `key`, `model`, `state`, `template`, `el`, `tag`, `attributes`, `events`, and the lifecycle hooks `onCreate`, `onHydrate`, `onChange`, `onBeforeUpdate`, `onUpdate`, `onBeforeRecycle`, `onRecycle` and `onDestroy`. Every other option becomes a prop, in `this.props`. When the child is recycled, only its props are updated.

A function passed as a prop is a callback, and the child decides what to do with it, usually calling it from one of its own event handlers, as `Search` does above with `handleQuery`. Name callback props `handle*`. The prefix sets them apart from DOM event handlers, and keeps them clear of the lifecycle hooks: an option named `onChange` is not a prop but the child's own hook, so `<${Input} onChange=${fn} />` makes `Input` call `fn` on its model changes instead of re-rendering, and leaves `this.props.onChange` undefined.

## Context

A component rendered with content between its tags, `<${Field}>…</${Field}>`, renders that content but does not write it: the content belongs to the template around it, whose expressions decide its props. When the content needs something only the host knows, the host **provides** it as a context, and the components inside **inject** it.

A form field is the usual case. `Field` knows the ids of its description and its error, which come and go with its state, and the control inside it needs them in `aria-describedby`. Whoever writes the form builds the control:

```javascript
// form-control.js: the contract both sides import.
export const FormControl = Symbol('formControl');
```

```javascript
import { Component } from 'rasti';
import { FormControl } from './form-control.js';

class Field extends Component {
    provide() {
        const { controlId, description, error } = this.props;
        const describedBy = [
            description && `${controlId}-description`,
            error && `${controlId}-error`
        ].filter(Boolean).join(' ');
        return {
            [FormControl] : { id : controlId, describedBy : describedBy || null, invalid : !!error }
        };
    }

    template() {
        const { controlId, label, description, error } = this.props;
        return this.html`
            <div class="field">
                <label for="${controlId}">${label}</label>
                ${description && this.html`<p id="${controlId}-description">${description}</p>`}
                ${this.props.renderChildren()}
                ${error && this.html`<p id="${controlId}-error">${error}</p>`}
            </div>
        `;
    }
}
```

```javascript
import { Component } from 'rasti';
import { FormControl } from './form-control.js';

// An explicit `id` wins. Without a field around it, it is a plain input.
const Input = Component.create(({ props, inject, html }) => {
    const control = inject(FormControl);
    return html`
        <input
            name="${props.name}"
            id="${props.id || control.id}"
            aria-describedby="${control.describedBy}"
            aria-invalid="${control.invalid ? 'true' : null}"
        >
    `;
});
```

```javascript
class SignUp extends Component {
    template() {
        return this.html`
            <form>
                <${Field} controlId="email" label="Email" description="We never share it." error="${this.model.error}">
                    <${Input} name="email" />
                </${Field}>
            </form>
        `;
    }
}
```

**`provide()`** runs on every render of the providing component, before its children render, and returns the values of each context by key. Each key gets one `Model`, created on the first render and `set` with the new values on every later one. Return the same keys, with the same properties, every time, `null` for a value that is absent: a consumer keeps the model it found, and a model only reads the properties it was created with. Development builds warn when they change.

**`inject(key)`** returns the model of the nearest component above that provides the key, so a field nested in another reads its own. It walks up the components that render this one, `this.parent`, and a component in between that does not provide the key is skipped. Without a provider it returns an empty model, the same one for every key and every component, whose properties read `undefined`. `inject` is bound to the component, so a template can take it from the argument as it takes `props`.

**Reading a context subscribes to it**, as a component is subscribed to its props: when the provider renders and the values change, the consumer re-renders, even when its own props did not change. A value that changes without the provider rendering does not reach the consumers. A consumer that also receives new props in that render renders twice.

A context is read by the component that uses it, in its own template. An expression written in the content between the tags belongs to the template around it, like the content does, so it searches from that component and does not see the host: in `<${Field}><${Input} id="${self => self.inject(FormControl).id}" /></${Field}>`, `self` is `SignUp`, not `Field`. In the constructor and in `onCreate` a component has not been rendered by anyone yet, so `inject` returns the empty model there, and development builds warn.

A provider of a value for the whole tree, such as a theme or a language, needs no element of its own: its template returns the content slotted into it (see [Containers](#containers-returning-a-component)), and the components written in that content, with everything they render, read the context.

A context is a dependency the template does not show, so keep it for what it is good at:

- **The contract lives in a module of its own.** Both sides import the key from it, never from each other, so any control can read it and any container can provide it: `Input`, `Select` and `Textarea` read `FormControl`; `Field`, `Fieldset` or a test provide it. Use `Symbol` keys, so no other library's context can shadow yours.
- **Props win.** The context gives defaults, and an explicit prop always overrides them.
- **The consumer works alone.** Without a provider it gets the empty model, and it is an ordinary component.
- **For families of components designed together** (a field and its controls, a radio group and its radios, tabs and their panels) **and for values that cross the whole tree** (theme, language, router). Not to skip passing props between components that have nothing to do with each other.

A consumer reads a context and does not write to it. The model is not read-only, as props are not, but every consumer of the provider shares it, so a write changes what its siblings see until the provider's next render sets it again. To talk back to the provider, provide a function: `{ name, value, handleChange }` for the radios of a group.

## Lists

An interpolation that returns an array renders a list, with nested arrays flattened into one. Items that render nothing (`null`, `undefined`, `true`, `false`) are not part of it, so a `map` that returns `null` to skip an item updates like any other list. How it updates depends on whether its items have an identity of their own.

**A list of markup**, partials from one call site, is updated by position: each item's DOM stays where it is and the new content is patched through it. It is the fastest way to update a list, and it takes no keys, since its items have no identity to declare. When the list reorders, the DOM at each position, focus and input value included, stays there and shows another item's content.

**A list of components** keeps each item's instance. Each item is a component tag with a `key`, which identifies it among its siblings: the instance is recycled across renders and moves with its item when the list reorders, keeping its state and its DOM. Without a key, a component in a list is built again on every update, and development builds warn.

```javascript
// Markup: updated by position.
${this.model.todos.map(todo => this.html`<li>${todo.title}</li>`)}

// Components: keyed, recycled and moved with their item.
${this.model.todos.map(todo => this.html`<${TodoItem} key="${todo.id}" model="${todo}" />`)}
```

Render the items as markup when they are only content, and as keyed components when they must keep their state, lifecycle or DOM across reorders. The key goes on the item itself (see [Component tags and built components](#component-tags-and-built-components)).

## Functions across renders

In the template function and subclass forms, every function written in `template()` is created anew on each render. In the tagged form, a function written directly in the template is created once, with the class, but one created inside an interpolation, such as a function returned by a quoted value or one written in a partial built in a `map`, is new on every render. A new event handler touches no DOM, and a new prop can cost the child a render.

**Event handlers** are not attached to the elements. Each render writes the component's handlers into a list it keeps, and a single listener per event type on its root element looks up the one to call. A new `onClick=${() => this.save()}` on every render binds nothing and touches no DOM: the next click runs the latest one. In a [list of markup](#lists), which is updated by position, the handler goes with the content like the text and the attributes do: the element stays where it is, and its handler is the one of the item now rendered there.

**Props** are compared with the previous render's by identity, and a child re-renders when one of them changed. A function, an object or an array created during the render is a new value each time, so the child re-renders whenever its parent does. Nothing breaks, it is only extra work; where it matters, in the rows of a large list or in an expensive child, pass something that keeps its identity, such as a class field or a function written directly in a tagged template:

```javascript
class TodoList extends Component {
    // Created once per instance, so it never re-renders the rows.
    handleRemove = (todo) => this.model.removeTodo(todo);

    template() {
        return this.html`
            <ul>
                ${this.model.todos.map(todo => this.html`
                    <${TodoItem} key="${todo.id}" model="${todo}" handleRemove=${this.handleRemove} />
                `)}
            </ul>
        `;
    }
}
```

A child rendered with content between its tags, `<${Card}>…</${Card}>`, re-renders with its parent regardless: that content belongs to the parent and may have changed with it.

## Switching components

The class in a component tag is part of the template's structure, like an element's tag name: write a fixed one there, not an expression that changes between renders. To render one component or another, branch on the structure, with a partial for each:

```javascript
// Given `Input` and `TextArea` components:
class Field extends Component {
    template() {
        return this.html`
            <label>
                ${this.props.multiline
                    ? this.html`<${TextArea} value="${this.props.value}" />`
                    : this.html`<${Input} value="${this.props.value}" />`}
            </label>
        `;
    }
}
```

Each branch is a template of its own, so each keeps its tag fixed, and switching from one to the other regenerates the content as a changed tag would.

A branch that is nothing but a component tag stands for its component, so two branches naming the same class recycle the instance, as a child built with `mount()` in each would be. Give them different keys for a switch to build a new one. Markup around the tag, or slotted between its tags, belongs to each branch's template and is regenerated with it.

A template is parsed once, on its first render, and a component tag is paired with its closing tag by the class both name. Tags that name the same class on that render are taken as the same reference from then on: if one of them later names another class, it keeps rendering the first one's.

## Component tags and built components

A child component is written as a tag, ``this.html`<${Row} key="${row.id}" model="${row}" />` ``. An interpolation may also hold a component that an expression builds, `Row.mount(options)` or `new Row(options)`, and both are recycled by the same rules: by key in a list, by type and position anywhere else. A key identifies a child within its class: a child of another class under the same key is built anew. They differ in when the instance is built.

A **tag** hands the render a class and the options to build it with. The render builds the component only when it has none to recycle; when it recycles the previous child, the tag's attributes go to it as its new props and nothing else is created.

An **expression** has already built the component by the time the render sees it, on every render of the parent: its constructor and `onCreate` run each time. When the render recycles the previous child in its place, the new instance's props are handed to the previous one and the new instance is destroyed, running `onDestroy`, without ever rendering.

```javascript
class List extends Component {
    template() {
        return this.html`
            <ul>
                ${this.model.rows.map(row => this.html`<${Row} key="${row.id}" model="${row}" />`)}
            </ul>
        `;
    }
}
```

Written as `Row.mount({ key : row.id, model : row })`, the same list would build a `Row` for every row on every update, only to keep the ones it already had. Prefer the tag; keep the expression for when the component has to be built by code, and keep `onCreate` free of side effects that outlive the instance either way.

A key identifies the item itself, so the component has to be the item. Wrapped in another partial, ``this.html`<li><${Row} key="${row.id}" /></li>` ``, it belongs to that partial and is recreated when the list reorders. Nested arrays are one list: ``groups.map(group => group.map(row => this.html`<${Row} key="${row.id}" />`))`` keys and moves its rows like a flat one.

## Containers: returning a component

If `template()` returns a single component, the component becomes a *container*: it renders that child and adopts the child's root element as its own `this.el`. This is convenient for wrapping or picking a component:

```javascript
// Given a `Button` component:

const ButtonOk = Component.create(({ html }) => html`<${Button} className="ok">Ok</${Button}>`);

class ButtonCancel extends Component {
    template() {
        return this.html`<${Button} className="cancel">Cancel</${Button}>`;
    }
}
```

`template()` may also return a component it builds, `Button.mount(options)`, which is then built on every render as described above.

It may also return the content slotted into it. The component then adds no element of its own: it stands on the root of that content, which must be a single element or a single component, and the components in it are its children. That makes a provider that wraps nothing (see [Context](#context)), or a gate that shows its content once it is ready:

```javascript
const ThemeProvider = Component.create(({ props }) => props.renderChildren()).extend({
    provide() {
        return { [Theme] : { mode : this.props.mode } };
    }
});

const Gate = Component.create(({ props, html }) => html`
    ${props.ready ? props.renderChildren() : html`<${Spinner} />`}
`);

const Root = Component.create(({ model, html }) => html`
    <${ThemeProvider} mode="${model.theme}">
        <${Gate} ready="${model.loaded}">
            <${App} />
        </${Gate}>
    </${ThemeProvider}>
`);
```

## The root partial

The partial returned by `template()` becomes the component's root element, so it carries two restrictions that the partials rendered inside an interpolation don't have:

- **A single root element.** Its outer element becomes `this.el`; anything next to it at the top level would render once and then be left out of every update, so development builds throw (*Invalid root template*). A partial rendered in an interpolation lives between the slot's markers, so it may render as many nodes as it needs.
- **The same template on every render.** The root is created once and then patched in place, so returning a different template throws (*Root template changed*). Branch inside the interpolations instead:

```javascript
class Panel extends Component {
    template() {
        return this.html`
            <section>${this.props.loading ? 'Loading…' : this.renderRows()}</section>
        `;
    }
}
```

Containers follow the same rule: returning a component tag and returning a built component both make one, but they count as different root templates, so a component must keep to one of them across renders.

## Mounting

`Component.mount(options, el)` creates a component, renders it, appends its element to `el` and hydrates it there. It starts a whole application, and it places any single component in any element, including one inside a page or an application built another way:

```javascript
App.mount({ model }, document.body);
Timer.mount({ model }, document.getElementById('clock'));
```

Without an element, `mount(options)` only creates the component, as `new` does, unless the component has an `el` of its own, which it hydrates onto. `render()` then renders it in a detached fragment, and its element is yours to place: `sidebar.append(new Timer({ model }).render().el)`. The difference is when `onHydrate` runs: `mount` calls it once the element is in `el`, `render()` before it has been placed, so anything that needs the element in the document, such as measuring or focusing it, belongs to a component started with `mount`.

Inside a template, a child is written as a component tag rather than built with `mount` or `new` (see [Component tags and built components](#component-tags-and-built-components)).

`destroy()` stops the component's subscriptions, removes its listeners and destroys its children, but leaves its element in the DOM. Chain `removeElement()` to take it out: `timer.destroy().removeElement()`.

On the server, a component renders to HTML with `toString()`. In the browser, `mount(options, el, true)` hydrates that markup instead of rendering it again:

```javascript
// Server: reset the component counter on every request, to keep the markup short
// and the same on every request.
Component.resetUid();
const html = `<!doctype html><html><body>${new App({ model })}</body></html>`;

// Browser: hydrate the served markup.
App.mount({ model }, document.body, true);
```

The browser has to render what the server rendered, with the same data and the same version of Rasti.

The page around the components needs no Rasti. A static page, built once or on every request, can hold the markup of several components rendered with `toString()`, and the browser hydrates each one as an island, leaving the rest of the page as it was served. Hydrated into one element, the islands take the served roots one after another, so they go in the order the server rendered them; given each its own root, they go in any order:

```javascript
// Server or build step: a static page with two islands.
const html = `<main>
    <h1>Shop</h1>
    ${new Search()}
    <section>${new Cart({ model })}</section>
</main>`;

// Browser: into one element, in the served order...
const main = document.querySelector('main');
Search.mount({}, main, true);
Cart.mount({ model }, main, true);

// ...or each onto its own root, in any order.
Cart.mount({ model }, document.querySelector('.cart'), true);
Search.mount({}, document.querySelector('.search'), true);
```
