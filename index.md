# Rasti

<p align="center">
    <picture>
        <source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/8tentaculos/rasti@v5.1.0/docs/logo-dark.svg">
        <img alt="Rasti.js" src="https://cdn.jsdelivr.net/gh/8tentaculos/rasti@v5.1.0/docs/logo.svg" height="120">
    </picture>
</p>

<p align="center">
    <b>Buildless, hydratable UI components</b>
</p>

**Rasti is a simple JavaScript library for creating declarative user interfaces for the web.**

Components are written in standard **tagged template literals**, with nothing to compile. The first render produces **HTML**: the browser's own parser turns it into DOM, and Rasti **hydrates** it.

When state changes, the template re-renders and only what changed is patched in the real DOM.

The same render runs on the server, and its HTML is hydrated in the browser.

[![CI](https://github.com/8tentaculos/rasti/actions/workflows/ci.yml/badge.svg)](https://github.com/8tentaculos/rasti/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/rasti.svg)](https://www.npmjs.com/package/rasti)
[![npm package minimized gzipped size](https://img.shields.io/bundlejs/size/rasti)](https://unpkg.com/rasti/dist/rasti.esm.min.js)
[![npm downloads](https://img.shields.io/npm/dm/rasti.svg)](https://www.npmjs.com/package/rasti)
[![jsDelivr hits (npm)](https://img.shields.io/jsdelivr/npm/hm/rasti)](https://www.jsdelivr.com/package/npm/rasti)
[![license](https://img.shields.io/npm/l/rasti.svg)](https://github.com/8tentaculos/rasti/blob/master/LICENSE)

## Key Features

- **No build step** — The code you write runs as is, wherever JavaScript runs: no compiler, no bundler. Load Rasti with an import map, a `<script>` tag or npm.
- **Server-ready** — Components have a `toString()` method: drop one into any HTML string, `` `<body>${new App({ model })}</body>` ``, in a server response or a static build. They are hydratable by design.
- **Declarative** — Write templates as markup. Child components are tags: `<${Link} href="${href}">${label}</${Link}>`. Event handlers are written inline: `onClick=${() => this.increment()}`.
- **Real DOM** — No virtual DOM, no shadow DOM, no synthetic events. Each component has its own element, `el`, a plain DOM node you can append anywhere, and its events are delegated from it.
- **Updates in place** — A re-render compares interpolation values, not trees, and writes only what differs, so the nodes stay: focus, selection and input values survive. Keyed lists reuse their components; unkeyed lists are patched by position.
- **Models, or anything that emits** — A component re-renders when its `model`, `state` or `props` change. A legacy Backbone model or a store of your own works too, as long as it emits `change`.
- **TypeScript** — Declarations included for components, models and template interpolations.

## Getting Started

### Installing via npm

```bash
$ npm install rasti
```

```javascript
import { Model, Component } from 'rasti';
```

### Using native ES modules

No bundler needed: an import map points `rasti` to the ES module build, so imports read the same as with npm.

```html
<script type="importmap">
    {
        "imports": {
            "rasti": "https://cdn.jsdelivr.net/npm/rasti/dist/rasti.esm.min.js"
        }
    }
</script>

<script type="module">
    import { Model, Component } from 'rasti';
</script>
```

The import map can also point to a copy of the file served from your own site, or to `https://esm.run/rasti`. During development, use `rasti.esm.js` for development warnings and detailed error messages.

### Using the UMD build

For a classic `<script>` tag, the UMD build exposes the `Rasti` global object. It also loads as an AMD module, with RequireJS for example.

```html
<script src="https://cdn.jsdelivr.net/npm/rasti/dist/rasti.umd.min.js"></script>
```

```javascript
const { Model, Component } = Rasti;
```

The development build is `rasti.umd.js`.

### Create a `Component`

```javascript
// Define a Timer component that displays the number of seconds from the model.
const Timer = Component.create(({ model, html }) => html`
    <div>
        Seconds: <span>${model.seconds}</span>
    </div>
`);

// Create a model to store the seconds.
const model = new Model({ seconds : 0 });

// Mount the Timer component to the body and pass the model as an option.
Timer.mount({ model }, document.body);

// Increment the `seconds` property of the model every second.
// Only the text node inside the <span> gets updated on each render.
setInterval(() => model.seconds++, 1000);
```

[Try it on CodePen](https://codepen.io/editor/8tentaculos/pen/01a16f1f-f332-7489-aae3-1cc2a6671020?tab=script.js)

### Adding sub components

```javascript
// Define the routes for the navigation menu.
const routes = [
    { label : 'Home', href : '#' },
    { label : 'Faq', href : '#faq' },
    { label : 'Contact', href : '#contact' },
];

// Create a Link component for navigation items.
const Link = Component.create(({ props, html }) => html`
    <a href="${props.href}">
        ${props.renderChildren()}
    </a>
`);

// Create a Navigation component that renders Link components for each route.
// `html` builds a partial: a sub-template for lists and conditional blocks.
const Navigation = Component.create(({ props, html }) => html`
    <nav>
        ${props.routes.map(({ label, href }) => html`<${Link} key="${href}" href="${href}">${label}</${Link}>`)}
    </nav>
`);

// Create a Main component that includes the Navigation and displays the current route's label as the title.
class Main extends Component {
    template() {
        return this.html`
            <main>
                <${Navigation} routes="${this.props.routes}" />
                <section>
                    <h1>${this.currentRoute().label}</h1>
                </section>
            </main>
        `;
    }

    currentRoute() {
        return this.props.routes.find(({ href }) => href === (this.model.location || '#'));
    }
}

// Initialize a model to store the current location.
const model = new Model({ location : document.location.hash });

// Update the model's location state when the browser's history changes.
window.addEventListener('popstate', () => model.location = document.location.hash);

// Mount the Main component to the body, passing the routes and model as options.
Main.mount({ routes, model }, document.body);
```

[Try it on CodePen](https://codepen.io/editor/8tentaculos/pen/01a16f20-4f32-7120-be31-f46697ad6d6c?tab=script.js)

### Handling events and state

```javascript
// Create a Filter component that keeps its query in internal state.
class Filter extends Component {
    onCreate() {
        // Initialize the component's state.
        this.state = new Model({ query : '' });
    }

    template() {
        return this.html`
            <div>
                <input placeholder="Filter…" onInput=${(ev) => this.search(ev.target.value)} />
                <ul>${this.matches().map((item) => this.html`<li>${item}</li>`)}</ul>
            </div>
        `;
    }

    search(query) {
        this.state.query = query;
    }

    matches() {
        const query = this.state.query.toLowerCase();
        return this.props.items.filter((item) => item.toLowerCase().includes(query));
    }
}

// Mount the Filter component to the body and pass the items as a prop.
Filter.mount({ items : ['Model', 'View', 'Component', 'Emitter'] }, document.body);

// Event listeners are delegated from the component's root element.
// The DOM is patched, not rebuilt: the input keeps its focus and value while the list updates.
```

[Try it on CodePen](https://codepen.io/editor/8tentaculos/pen/01a16f20-8f88-7131-b1d4-d3a57b1c008a?tab=script.js)

### Writing components

A component renders from its **`template()` method**, which returns a **partial** built with `html` (an alias of `partial`). For short presentational components like `Timer`, `Link` and `Navigation`, pass `Component.create` a template function: it becomes `template()`, and like a function interpolation it is called bound to the component and with the component as its argument. A `function` can read `this`; an arrow function, which has no `this` of its own, destructures the argument instead, as the three above do. When the component has methods or state, as `Main` and `Filter` do, write a subclass that defines `template()` next to them. `create` also takes a tagged template, the main form up to Rasti 4: its interpolations are defined once, with the declaration, so dynamic values have to be functions, which pays off in a few specific cases. The three forms, how they differ and when to use each are in [Writing components](/docs/components.md).

## Scaffolding a New Project

The fastest way to start a real-world **Rasti** project is [`create-rasti`](https://github.com/8tentaculos/create-rasti), the official scaffolding tool. It generates a ready-to-use **Rasti** + **Vite** setup with optional server-side rendering, routing, styling, and icon components.

```bash
# Interactive setup
npm create rasti

# Non-interactive single-page app
npm create rasti my-app

# Server-side rendering with routing and Tailwind CSS
npm create rasti my-app -- --ssr --router --tailwind
```

npm needs the `--` to pass the options on to `create-rasti`; without it they are dropped silently.

Available options include:

- **Rendering** — Single-page app (default), server-side rendering (`--ssr`), or static pre-rendering (`--static`).
- **Styling** — Plain CSS (default), Tailwind CSS (`--tailwind`), or CSSFUN with light/dark theme support (`--cssfun`).
- **Routing** (`--router`) — A small universal router built on `path-to-regexp`.
- **Icons** (`--icons`) — Generate **Rasti** components from popular SVG icon sets (heroicons, akar-icons, feathericon, pixelarticons, and more).
- **TypeScript** (`--ts`) — Write the app in TypeScript, with strict type checking, in any template.

See the [`create-rasti` repository](https://github.com/8tentaculos/create-rasti) for the full list of templates and options.

## Example

To see how **Rasti**'s API and architecture come together in a small app, explore the sample **TODO application** in the [example folder](https://github.com/8tentaculos/rasti/tree/master/example/todo) of the **Rasti** [GitHub repository](https://github.com/8tentaculos/rasti). It's a concise, self-contained reference for understanding how models, views, and components fit together in a simple application. Try it live [here](https://rasti.js.org/example/todo/index.html).

## Documentation

- [Writing components](/docs/components.md) — the three forms and which to use, interpolations, containers, the root partial and mounting.
- [TypeScript](/docs/typescript.md) — typing components, models and template interpolations.
- [API documentation](/docs/api.md) — every Rasti class, method and option.
- [Architecture overview](/docs/architecture.md) — how the pieces fit together: components, the render engine, recycling and SSR.
- [Agent skill](https://github.com/8tentaculos/rasti/blob/master/skills/rasti/SKILL.md) — the API, patterns and best practices for coding agents. Install it with `npx skills add 8tentaculos/rasti`, or copy `node_modules/rasti/skills/rasti` into your agent's skills folder.

## TypeScript

**Rasti** ships with TypeScript declarations out of the box. The types are bundled in the package and resolved automatically. How to type components, models and template interpolations is in the [TypeScript guide](/docs/typescript.md). To start a TypeScript project, run `npm create rasti my-app -- --ts`.

## Changelog

Release history and migration notes for major versions are in [CHANGELOG.md](https://github.com/8tentaculos/rasti/blob/master/CHANGELOG.md).

## License

**Rasti** is open-source and available under the [MIT License](https://github.com/8tentaculos/rasti/blob/master/LICENSE).

## Contributing

Contributions are welcome! Share feature ideas or report bugs on our [GitHub Issues page](https://github.com/8tentaculos/rasti/issues).
