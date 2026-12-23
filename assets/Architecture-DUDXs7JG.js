import{d as e,l as t,o as n,r,t as i,u as a}from"./index-DJqWBSrw.js";import{t as o}from"./Table-DM7aJKHW.js";var{classes:s}=n({root:{...t(`bodyMd`),padding:`var(--rui-spacing-lg)`,margin:`0 auto`,maxWidth:`var(--rui-app-maxWidth)`,color:`var(--rui-palette-neutral-foregroundLevel2)`,"& h1":{...t(`h2`),color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-lg) 0`},"& h2":{...t(`h3`),fontWeight:`var(--rui-fontWeight-xl)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-lg) 0`,padding:`var(--rui-spacing-sm) 0`,borderBottom:`1px solid ${r(`var(--rui-palette-neutral-foregroundLevel1)`,.2)}`},"& h3":{...t(`h4`),color:`var(--rui-palette-neutral-foregroundLevel2)`,margin:`var(--rui-spacing-lg) 0`,overflowY:`hidden`,overflowX:`auto`},"& h4":{...t(`titleLg`),color:`var(--rui-palette-neutral-foregroundLevel3)`,margin:`var(--rui-spacing-lg) 0`},"& h5":{...t(`h4`),fontWeight:`var(--rui-fontWeight-md)`,color:`var(--rui-palette-neutral-foregroundLevel3)`,margin:`var(--rui-spacing-lg) 0`},"& p, & li":{...t(`bodyMd`),color:`var(--rui-palette-neutral-foregroundLevel2)`,margin:`var(--rui-spacing-lg) 0`},"& li::marker":{color:`var(--rui-palette-neutral-foregroundLevel3)`},"& code":{fontFamily:`var(--rui-fontFamily-code)`,fontSize:`0.875em`,lineHeight:`var(--rui-lineHeight-sm)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,background:r(`var(--rui-palette-neutral-foregroundLevel3)`,.12),border:`1px solid ${r(`var(--rui-palette-neutral-foregroundLevel3)`,.16)}`,borderRadius:`var(--rui-borderRadius-xs)`,padding:`0.1em 0.35em`,overflowWrap:`break-word`},"& a > code":{color:`inherit`},"& pre > code":{fontSize:`var(--rui-fontSize-sm)`,lineHeight:`var(--rui-lineHeight-md)`,borderRadius:`var(--rui-borderRadius-sm)`,border:`none`,boxShadow:`var(--rui-shadow-xs)`,display:`block`,background:`#282c34`,color:`#abb2bf`,overflowX:`auto`,padding:`1em`,overflowWrap:`normal`},"& blockquote":{margin:`var(--rui-spacing-lg) 0`,padding:`0 var(--rui-spacing-lg)`,borderLeft:`3px solid var(--rui-palette-primary-main)`,borderRadius:`var(--rui-borderRadius-xs)`,background:r(`var(--rui-palette-primary-main)`,.08)},"& blockquote > p":{margin:0,padding:`var(--rui-spacing-md) 0`},"& hr":{border:`none`,borderTop:`1px solid ${r(`var(--rui-palette-neutral-foregroundLevel1)`,.2)}`,margin:`var(--rui-spacing-xl) 0`},"& a":{color:`var(--rui-palette-primary-foregroundMain)`,textDecoration:`none`,"&:visited, &:active":{color:`var(--rui-palette-primary-foregroundMain)`},"&:hover":{textDecoration:`underline`,color:`var(--rui-palette-primary-foregroundDark)`}},margin:0,width:`100%`,boxSizing:`border-box`},tableScroll:{overflowX:`auto`,margin:`var(--rui-spacing-lg) 0`}}),c=e.create`
            <article class="${({props:e})=>a(s.root,e.className)}"><h1 id="architecture">Architecture</h1>
<p>How Rasti is put together. Read this with <a data-router href="/docs/api/">api.md</a>: the API reference is the contract; this document is the system.</p>
<hr />
<h2 id="1-overview">1. Overview</h2>
<p>Rasti builds user interfaces from components. A component describes its markup with a tagged template, and its first output is an HTML string — the same markup in the browser and on the server. In the browser, the first render parses that string and hydrates it, the same steps a server-rendered page takes, so there is one render path wherever the component runs. Models, views and event emitters are the building blocks underneath, in the Backbone tradition. Zero runtime dependencies.</p>
<p>Public surface:</p>
<${i}><pre><code>Emitter  →  Model
         →  View  →  Component
</code></pre></${i}>
<p><code>Component</code> is the product. Everything below it exists so a <code>template()</code> can render, hydrate and patch a tree of elements, nested partials and child components.</p>
<h3 id="directory-map">Directory map</h3>
<${i}><pre><code>src/
  index.js          public exports
  Emitter.js
  Model.js
  View.js
  Component.js      lifecycle, template(), the component adapter the engine sees
  core/             the render engine (never imports Component)
    parseTemplate.js
    Partial.js
    Slot.js and the five slot classes
    HydrationIndex.js
    *Descriptor.js, Attribute.js, Constants.js, …
  utils/            DOM, HTML, errors
</code></pre></${i}>
<p>The engine never names <code>Component</code>. What it needs from the component world arrives through a <code>ComponentAdapter</code>. A partial holds one adapter as its <strong>owner</strong> and another as its <strong>host</strong>; tests fake the same interface and production builds it in <code>Component</code>.</p>
<hr />
<h2 id="2-emitter">2. Emitter</h2>
<p>The observer contract. <code>Model</code> and <code>View</code> inherit it.</p>
<ul>
<li><code>on(type, listener)</code> / <code>once</code> / <code>off</code> / <code>emit</code> — listen and fire on <strong>this</strong> object.</li>
<li><code>listenTo(emitter, type, listener)</code> / <code>listenToOnce</code> / <code>stopListening</code> — inverse of control: this object tracks the subscriptions it made on <strong>others</strong>, and can drop them all at once.</li>
</ul>
<p><code>View.destroy()</code> calls <code>stopListening()</code> and <code>off()</code>, so a component that used <code>listenTo</code> or <code>subscribe</code> does not leak listeners. External subscriptions Rasti does not manage go on <code>destroyQueue</code>.</p>
<p><code>on</code> returns an unsubscribe function. <code>off()</code> with no arguments removes every listener on this emitter; <code>off(type)</code> removes that type; <code>off(type, listener)</code> removes one.</p>
<hr />
<h2 id="3-model">3. Model</h2>
<p>A table of attributes that emits <code>change</code> and <code>change:key</code> when they change.</p>
<p>Construction: <code>preinitialize</code> → resolve <code>defaults</code> → <code>parse</code> → merge into <code>this.attributes</code> → define a getter/setter per key. Assigning <code>model.foo = x</code> is <code>set('foo', x)</code>.</p>
<p><code>set</code> accepts <code>"key", value</code> or <code>\{ key: value \}</code>. Nested <code>set</code> calls that happen inside a <code>change:key</code> listener batch the outer <code>change</code> until the nest unwinds, so listeners see a consistent snapshot.</p>
<p><code>toJSON()</code> returns a shallow clone of <code>attributes</code>. Override <code>parse</code> / <code>toJSON</code> for persistence.</p>
<p>A component reuses <code>Model</code> three times:</p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Field</th>
<th>Role</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>model</code></td>
<td>application data, passed in</td>
</tr>
<tr>
<td><code>state</code></td>
<td>internal UI state, created in <code>onCreate</code></td>
</tr>
<tr>
<td><code>props</code></td>
<td>options that were not merged onto <code>this</code></td>
</tr>
</tbody>
</${o}></div>
<p>The component subscribes to <code>change</code> on all three (when present) and <code>onChange</code> re-renders by default.</p>
<hr />
<h2 id="4-view">4. View</h2>
<p>Render-agnostic. It guarantees:</p>
<ul>
<li>a unique <code>uid</code> (<code>r1</code>, <code>r2</code>, …)</li>
<li>a root element <code>el</code> (from <code>tag</code> + <code>attributes</code>, or an element you pass in)</li>
<li>declarative event delegation on <code>el</code> (<code>events</code> as <code>\{'click .sel': 'handler'\}</code>)</li>
<li>a <code>children</code> list and <code>destroy()</code> that walks it, undelegates, <code>stopListening</code>, runs <code>destroyQueue</code>, then <code>onDestroy</code></li>
<li>a <code>parent</code>, the view whose <code>addChild</code> adopted it, back to <code>null</code> on <code>destroy()</code></li>
</ul>
<p>It does <strong>not</strong> decide how markup is produced. <code>render()</code> is a no-op stub. <code>Component</code> overrides element creation and render; a subclass that is not a component writes its own <code>render</code>.</p>
<p>Delegation is two listeners per event type on <code>el</code>. For an event that bubbles, the bubble-phase listener walks from <code>event.target</code> up to <code>el</code> and fires every matching selector, inner to outer. <code>stopPropagation()</code> (<code>cancelBubble</code>) stops the walk. An event that does not bubble (<code>focus</code>, <code>mouseenter</code>, <code>load</code>…) never reaches <code>el</code> from below, so the capture-phase listener catches it on its way down and matches the target alone.</p>
<p><code>View.sanitize</code> escapes <code>&amp; &lt; &gt; " '</code> for XSS. It is public and overrideable. It is <strong>not</strong> the HTML fragment serializer the engine uses for attributes.</p>
<hr />
<h2 id="5-component">5. Component</h2>
<p>A view that renders from <code>template()</code>. The root partial that method returns is created once and patched in place afterwards.</p>
<h3 id="authoring">Authoring</h3>
<p>Three forms, all producing a <code>Component</code> subclass:</p>
<${i}><pre><code class="js language-js"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Title</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Component</span> \{
    <span class="hljs-title function_">template</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.html\`<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span>&gt;</span></span><span class="hljs-subst">\$\{<span class="hljs-variable language_">this</span>.model.title\}</span><span class="language-xml"><span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>\`</span>;
    \}
\}

<span class="hljs-title class_">Component</span>.<span class="hljs-title function_">create</span>(<span class="hljs-keyword">function</span>(<span class="hljs-params"></span>) \{
    <span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.html\`<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span>&gt;</span></span><span class="hljs-subst">\$\{<span class="hljs-variable language_">this</span>.model.title\}</span><span class="language-xml"><span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>\`</span>;
\});

<span class="hljs-title class_">Component</span>.<span class="hljs-property">create</span><span class="hljs-string">\`&lt;div&gt;<span class="hljs-subst">\$\{(\{ model \}) =&gt; model.title\}</span>&lt;/div&gt;\`</span>;</code></pre></${i}>
<p>The subclass and function forms re-run <code>template()</code> every render, so plain values work. <code>create</code> with a tagged template writes a <code>template()</code> that rebuilds the partial from expressions captured once, so anything dynamic must be a function. Which form suits each component is in <a data-router href="/docs/components/">Writing components</a>.</p>
<p><code>template()</code> may also return a child component instance, or a partial that is a single component tag. Either makes this component a <strong>container</strong>: no wrapper element; <code>this.el</code> is the child's. A partial another component wrote, the content slotted into this one (<code>props.renderChildren()</code>), is wrapped like a child component, so this component hosts it: the components in it join its <code>children</code> and its root delegates their listeners. That content must have a single root element, which becomes <code>this.el</code>. When a render leaves a container standing on another element, it moves there with its delegated listeners, and so do the containers around it, which stood on the same element.</p>
<h3 id="root-restrictions">Root restrictions</h3>
<p>They apply only to the partial <code>template()</code> returns, not to partials inside interpolations:</p>
<ol>
<li>A <strong>single root element</strong> — it becomes <code>this.el</code>. Development builds throw <code>Invalid root template</code> when the template resolves to anything else.</li>
<li>The <strong>same template</strong> every render — identity is the <code>strings</code> array of the tagged template. Switching the root throws <code>Root template changed</code>. Branch inside interpolations.</li>
</ol>
<h3 id="lifecycle">Lifecycle</h3>
<${i}><pre><code>constructor
  preinitialize → merge options → props Model → onCreate
        │
        ▼
first render (not yet hydrated)
  template() → root partial → provide() → toString (emit HTML)
  parseHTML → hydrate (bind refs, subscribe, delegate, onHydrate)
        │
        ▼
update render (hydrated)
  onBeforeUpdate → provide() → template() again → patch in place → onUpdate
        │
        ▼
recycle (parent re-render reused this instance)
  onBeforeRecycle → move DOM if needed → props.set → onRecycle
        │
        ▼
destroy
  children, events, subscriptions, destroyQueue, onDestroy
</code></pre></${i}>
<p><code>template()</code> first runs on render, not on construction, so <code>state</code> and anything set in <code>onCreate</code> are already there.</p>
<p>While a component renders, its hydration or an update's patch, <code>render()</code> does not re-enter: it marks the component, which renders again once that render is done, after <code>onHydrate</code> or <code>onUpdate</code>. So a write made from a child's hook (a child registering with its parent on hydrate, a list of rows that each report themselves) renders the component once, after the render in progress, and never reaches it half-hydrated or half-patched.</p>
<p>A child written as a component tag reaches the constructor only when the parent's render mounts it. A child built in an expression (<code>Child.mount(options)</code>, <code>new Child(options)</code>) runs it on every parent render, and when the render recycles the previous child instead, the new one is destroyed without rendering (<code>onDestroy</code> included). See <a href="#slot-based-recycling">Slot-based recycling</a>.</p>
<p><code>subscribe(model)</code> is <code>listenTo</code> on <code>change</code> → <code>onChange</code>. Default <code>onChange</code> calls <code>render()</code>. Override it to skip irrelevant keys. <code>hydrate</code> subscribes to <code>model</code>, <code>state</code>, <code>props</code> and the contexts the first render read, so nothing listens on the server.</p>
<h3 id="slotted-content">Slotted content</h3>
<p><code>&lt;\$\{Child\}&gt;…&lt;/\$\{Child\}&gt;</code> compiles an inner skeleton and passes <code>renderChildren</code> as a prop. The child calls <code>props.renderChildren()</code> to render that content.</p>
<p>The inner partial is <strong>owned</strong> by the parent (expressions evaluate there, and event handlers run as it) and <strong>hosted</strong> by whoever currently renders it (child components join that component's <code>children</code>, and its root delegates the handlers, so they run in the order of the DOM). Owner and host are the same component except for this case.</p>
<h3 id="context">Context</h3>
<p>A host passes values to the components it renders, slotted content included, through a context: <code>provide()</code> on the host, <code>inject(key)</code> on the consumer.</p>
<ul>
<li><strong><code>parent</code>.</strong> <code>View#addChild</code> sets <code>child.parent</code>. The adoption happens right before the child's <code>toString</code> (<code>InterpolationSlot#renderMounted</code>), and <code>template()</code> first runs inside that <code>toString</code>, so the parent is there on the first render. A child never changes host: a recycled child is adopted again from the same slot, and keys are local to an interpolation. <code>parent</code> is the host, so the chain follows who renders a component, not whose template wrote it.</li>
<li><strong>Provider.</strong> <code>Component#updateContexts</code> calls <code>provide()</code> at the start of every render of the component: in <code>toString</code> after <code>ensureEngine</code>, in <code>renderUpdate</code> after <code>onBeforeUpdate</code>. It keeps one <code>Model</code> per key in <code>contexts</code> (<code>Object.create(null)</code>, keys read with <code>Reflect.ownKeys</code> so symbols count), created the first time the key is provided and <code>set</code> with the new values later. A component that provides nothing has no <code>contexts</code>.</li>
<li><strong>Consumer.</strong> <code>inject(key)</code> walks <code>parent</code> up from the consumer, not from itself, and returns the first <code>contexts[key]</code> by key presence: a context holding <code>null</code> values still stops the search, so values of two providers never mix. With no provider it returns <code>EMPTY_CONTEXT</code>, one module-level <code>Model</code>, frozen (development builds give it a <code>set</code> and <code>on</code> that throw a clear error first). <code>inject</code> is bound to the instance in <code>ensureEngine</code>, like <code>partial</code> and <code>html</code>, so templates destructure it.</li>
<li><strong>Reactivity.</strong> <code>inject</code> records each provider model it returns, once, in <code>injected</code>. <code>hydrate</code> subscribes to them with <code>subscribe</code>; a model first read after hydration is subscribed right away. The provider's <code>set</code> runs before its own pass, so <code>Model#set</code> notifies the consumers whose values changed, and they re-render from <code>onChange</code> before the provider patches its tree: no re-entry into a tree being patched, and the consumers the pass renders afterwards read the current values. <code>destroy</code> unsubscribes them with the rest (<code>stopListening</code>).</li>
</ul>
<p>Known costs: a consumer whose props and context change in the same render renders twice, once from the context <code>set</code> and once from the <code>propsQueue</code>; one the provider's pass then destroys rendered for nothing. Everything is synchronous, so the intermediate state is never painted.</p>
<h3 id="handlers-and-props-across-renders">Handlers and props across renders</h3>
<p><code>on*</code> attributes on elements are not bound to nodes. Every render resets the owner's <code>EventsManager</code> and pushes the handlers into it in emission order; each element carries its handler's index under <code>ATTRIBUTE_EVENT</code>. <code>events</code> delegates one listener per type to <code>el</code> (again only when a new type appears), which reads the index off the matched element and calls the current handler. A handler that is a new function on every render changes only the list. The attribute is rewritten only when the index moves, because a handler emitted before it appeared or disappeared.</p>
<p>A recycled child's props go through <code>props.set</code>, which compares with <code>!==</code>. A function, object or array created during the parent's render re-renders the child every time. <code>renderChildren</code> is a new closure on every render of the owner, so a child with slotted content re-renders with its parent.</p>
<hr />
<h2 id="6-the-render-engine">6. The render engine</h2>
<h3 id="skeleton-and-partial">Skeleton and partial</h3>
<p>A tagged template is compiled <strong>once per call site</strong>. The <code>strings</code> array is the identity: <code>Partial.create</code> caches a subclass keyed on it. Two <code>partial\`…\`</code> with the same <code>strings</code> share one class; two with different <code>strings</code> are different templates.</p>
<p>Compilation (<code>parseTemplate</code>) turns the template into a <strong>skeleton</strong>: an ordered list of <strong>parts</strong>. A part is a literal (<code>LiteralDescriptor</code>), a bare expression (<code>ExpressionDescriptor</code>, in practice a dynamic tag name), or a descriptor (element, interpolation, component tag). Descriptors hold parse-time structure (attribute lists, inner skeletons); they do not hold live DOM.</p>
<p>A <strong>partial</strong> is a live instance: the skeleton class plus this render's <code>expressions</code> and the owner. Slot state (ids, refs, previous occupants) lives on the instance, created lazily on the first render.</p>
<${i}><pre><code>strings  ──compile──►  Partial subclass (parts, source)
                         │
expressions + owner  ──►  Partial instance
                         │
                    slots[]  (one per part, same order)
</code></pre></${i}>
<h3 id="slots">Slots</h3>
<p>Every part has a slot. <code>part.constructor.Slot</code> names the class. Position in <code>parts</code> is the only pairing.</p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Class</th>
<th>Part</th>
<th>What it owns</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>LiteralSlot</code></td>
<td><code>LiteralDescriptor</code></td>
<td>nothing (emitted as written, never patched)</td>
</tr>
<tr>
<td><code>ExpressionSlot</code></td>
<td><code>ExpressionDescriptor</code></td>
<td>a dynamic tag name; resolved on emit, never reconciled</td>
</tr>
<tr>
<td><code>ElementSlot</code></td>
<td><code>ElementDescriptor</code></td>
<td>DOM node, last attributes</td>
</tr>
<tr>
<td><code>InterpolationSlot</code></td>
<td><code>InterpolationDescriptor</code></td>
<td>markers, occupant, list recycle</td>
</tr>
<tr>
<td><code>ComponentSlot</code></td>
<td><code>ComponentDescriptor</code></td>
<td>same as interpolation; builds the child only if not recycled</td>
</tr>
</tbody>
</${o}></div>
<p><code>ComponentSlot</code> extends <code>InterpolationSlot</code>. <code>LiteralSlot</code> and <code>ExpressionSlot</code> extend <code>Slot</code> (empty <code>update</code>). <code>ElementSlot</code> and <code>InterpolationSlot</code> add their fields after <code>super()</code>.</p>
<p><code>Partial</code> only orchestrates: walk slots in document order through emit, hydrate and update.</p>
<h3 id="three-phases">Three phases</h3>
<p><strong>Emit</strong> (<code>Partial#toString</code>). Walk slots, concatenate HTML. Tracked elements get a valueless <code>data-rst</code>. Interpolations are wrapped in comment markers, except on an <strong>anchored</strong> partial (see below), which writes no markers of its own.</p>
<p><strong>Hydrate.</strong> Bind those nodes to the slots that wrote them, then recurse. Nothing is searched for: whoever enters the hydration builds a <code>HydrationIndex</code> — a snapshot of the rendered content: its elements and its interpolation markers in document order, and the recycle placeholders by text — and hands it down through the whole subtree. One index answers for all of it, nested components included.</p>
<p>It is one walk, in document order: each slot takes its own nodes — <code>index.nextElement()</code> for an element, <code>index.nextMarker()</code> for an interpolation's start and, once its content is hydrated, again for its end — and then descends into what it holds, so nested partials and the child components the render mounted are attached where the walk reaches them (<code>onHydrate</code>). A child claimed from the previous render is left alone: it is already live, and the reconcile pass moves it onto the placeholder that stands for it.</p>
<p>Elements and markers need no lookup because the walk and the render agree on the order, which is what makes them cheap: a cursor over each snapshot. Markers carry no id, and the template's own comments are never indexed. <code>SafeHTML</code> is not walked, so markup rendered by Rasti cannot be passed through it: its nodes would be taken for the slots after it (development warns). In development the tag of each element the cursor hands back is checked against the template, and each interpolation's pair of markers against their kind (a start, then an end, or none at all), so a DOM that does not match the render fails where it happens instead of shifting every slot after it.</p>
<p>The index belongs to the hydration, not to a component: built where the content is (a freshly parsed fragment, or the element a server rendered), dropped when the hydration ends. Nothing holds it afterwards, so it cannot go stale and it keeps no DOM alive. Because it is a snapshot taken up front, the refs it resolves are right even though <code>onHydrate</code> runs in the middle of the walk and may move nodes.</p>
<p><strong>Update.</strong> Swap expressions, then each slot patches itself: elements diff attributes; interpolations reconcile the occupant.</p>
<h3 id="emission-is-tostring">Emission is <code>toString</code></h3>
<p>Emitting is one contract, answered by every piece the engine renders: <code>Slot</code>, <code>Partial</code>, <code>Component</code> and <code>SafeHTML</code> all return the markup they stand for from <code>toString</code>. That is why a partial interpolates into a template, an array of children joins into HTML, and a component concatenates into a page — no render call, no wrapper.</p>
<p>Inside the engine the contract is <strong>called</strong>, never coerced: <code>slot.toString(pass)</code>, <code>child.toString()</code>. Calling a known <code>toString</code> is 3-5x faster than coercing the object (implicit coercion walks <code>Symbol.toPrimitive</code> and <code>valueOf</code> before reaching <code>toString</code>), and the reconcile pass rides along as an argument that a coercion could not pass. Coercion is left for values with no contract — a plain interpolated value, which goes through <code>valueToString</code> and the owner's <code>sanitize</code>.</p>
<p>A descriptor is not part of this: it is parse-time data, so <code>LiteralSlot</code> reads <code>descriptor.value</code> rather than stringifying it.</p>
<h3 id="interpolation-reconcile">Interpolation reconcile</h3>
<p>For one slot, in order:</p>
<ol>
<li><strong>Same partial</strong> (same constructor / call site) → <code>prev.update(newExpressions)</code> in place.</li>
<li><strong>Same child</strong> (same type, and same key when keyed) → recycle in place: no DOM move, props queued. A lone component tag counts as the child it mounts on either side: a tag from another call site takes over the previous child and reconciles against it as its own (recycled when it matches, replaced on its element otherwise), and a mounted child recycles the one a tag mounted.</li>
<li><strong>Anything else</strong> → <strong>regenerate</strong>: render a fresh fragment, locate the recycled list children's placeholder comments in it, place it (between markers, or next to an anchored element's node), move those children onto their placeholders, hydrate new children, then finish props.</li>
</ol>
<p><code>regenerate</code> is one cycle; only placement forks (markers vs anchored).</p>
<h3 id="slot-based-recycling">Slot-based recycling</h3>
<p>The unit of identity is the <strong>partial</strong>, by call site (<code>strings</code>), except for a lone component tag, whose identity is the component it mounts (class and key). Each interpolation reconciles <strong>its own region</strong>. An occupant that keeps identity is patched; anything else is regenerated. If an intermediate regenerates, everything below regenerates with it.</p>
<p>Position inside a partial keeps an unkeyed component stable. A <strong>key</strong> identifies a child among the siblings of <strong>that interpolation</strong> — in practice, the items of a list, and the single keyed child the interpolation held before a list took its place. Keys are not a global namespace. A keyed child that moves to a different interpolation is created fresh.</p>
<p>A partial cannot be keyed. Identity belongs to components, and a list item has one when it <strong>is</strong> a component: a child an expression built (<code>mount</code>, <code>new</code>), or a component tag, which describes one.</p>
<p>What separates a tag from every other partial is the region. A partial that writes markers owns a region of the DOM, reconciled by its own slots, so it is a <strong>boundary</strong>: the components in its interpolations belong to it, and the pool and keys of the list holding it never reach them. Markup makes no difference: a transparent partial (<code>\$\{x\}</code>) writes markers too, and what it resolves to can change from one render to the next. A lone component tag is anchored: it owns no region, stands on its component's element, and is known to be a component from its skeleton alone, before anything is evaluated. That is what lets a list be classified before it renders, and a previous child be claimed for a tag without building a new one (see candidates below).</p>
<${i}><pre><code class="js language-js"><span class="hljs-comment">// item is the component — recycled and reordered</span>
items.<span class="hljs-title function_">map</span>(<span class="hljs-function"><span class="hljs-params">i</span> =&gt;</span> html\`<span class="language-xml">&lt;</span><span class="hljs-subst">\$\{Row\}</span><span class="language-xml"> key=&quot;</span><span class="hljs-subst">\$\{i.id\}</span><span class="language-xml">&quot; /&gt;\`</span>)

<span class="hljs-comment">// item is a partial — Row belongs to it, and is recreated when the list reorders</span>
items.<span class="hljs-title function_">map</span>(<span class="hljs-function"><span class="hljs-params">i</span> =&gt;</span> html\`<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">li</span>&gt;</span>&lt;</span><span class="hljs-subst">\$\{Row\}</span><span class="language-xml"> key=&quot;</span><span class="hljs-subst">\$\{i.id\}</span><span class="language-xml">&quot; /&gt;<span class="hljs-tag">&lt;/<span class="hljs-name">li</span>&gt;</span>\`</span>)
items.<span class="hljs-title function_">map</span>(<span class="hljs-function"><span class="hljs-params">i</span> =&gt;</span> html\`<span class="hljs-subst">\$\{Row.mount(\{ key : i.id \})\}</span><span class="language-xml">\`</span>)</code></pre></${i}>
<p>The items of a list are its value with nested arrays flattened and the items that render nothing left out (<code>flattenList</code>, in <code>InterpolationSlot#evaluate</code>). A nested array is not a boundary: <code>groups.map(g =&gt; g.map(…))</code> is one list, whose components are siblings, keyed and placed like those of a flat list. A <code>null</code>, <code>undefined</code> or boolean item takes no position, so <code>rows.map(r =&gt; r.visible ? html\`…\` : null)</code> keeps the shape of the list it skips items from.</p>
<p>What claims a previous child is a <strong>candidate</strong>. A component an expression built is one: it claims by its <code>key</code> or type, hands its props to the child it claims, and is destroyed. A component tag is one before any component exists: <code>ComponentSlot#evaluate</code> synthesizes only the options, which carry the <code>key</code>, and the slot builds the component (<code>tag.mount(options)</code>) only when nothing is claimed. A claimed tag builds nothing; its options become the retained child's props (<code>ComponentAdapter#reuseChild</code>, which splits them as the constructor does).</p>
<p>A list places the keyed children it claims in one of two ways. When the previous render and this one are both lists of components only, the slot's region holds nothing but their elements, so the regeneration <strong>walks</strong> the new order (<code>placeInOrder</code>): children arrive and leave, and only the ones out of place move, the longest run already in order staying put. Otherwise recycle <strong>markers</strong> (<code>&lt;!--rst-r-\$\{uid\}--&gt;</code>) are emitted for the claimed children, and each is moved onto its placeholder (<code>placeBetweenMarkers</code>). Outside a list, retain-in-place or mount-anew; no placeholder.</p>
<p>The engine writes those markers and reads them back: the regeneration indexes its fresh fragment before inserting it, and that same index resolves the placeholder of every claimed child. The component is handed the node to replace and never searches for it.</p>
<h3 id="transparent-container-anchored">Transparent, container, anchored</h3>
<p>These are different predicates. Do not collapse them.</p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Predicate</th>
<th>Means</th>
<th>Used for</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>isTransparent()</code></td>
<td>skeleton is exactly one interpolation, no markup</td>
<td><code>rootElement</code>; with <code>isRoot</code>, a container</td>
</tr>
<tr>
<td><code>isComponentTag()</code></td>
<td>skeleton is exactly one component tag</td>
<td><code>partial\`&lt;\$\{Comp\} /&gt;\`</code> ≡ mounting Comp; the one partial a list's pass reaches</td>
</tr>
<tr>
<td><code>isAnchored()</code></td>
<td>transparent <strong>and</strong> either a component's root partial or a component tag</td>
<td>no interpolation markers; stands on a component's element</td>
</tr>
</tbody>
</${o}></div>
<p>Container is a property of a <strong>component</strong>. Transparency is a property of a partial's <strong>shape</strong>.</p>
<h3 id="attributes">Attributes</h3>
<p>Quoted values may mix literals and interpolations; they join into one string. A value that is exactly one interpolation keeps its raw resolved value (booleans, handlers, objects).</p>
<p>Presence is decided on the resolved attributes object, whatever wrote each key (a lone interpolation, a spread, <code>attributes</code>): <code>true</code> serializes as the bare name and sets the attribute empty on update; <code>false</code>, <code>null</code> and <code>undefined</code> leave it out, and on update remove it. Any other value, <code>''</code> included, is written as its string form. <code>getAttributesHTML</code> (emission) and <code>getAttributesDiff</code> (update) apply the same rule.</p>
<p>Escape is by origin. A <strong>pure template literal</strong> is HTML source and serializes as written (character references kept). Everything else — dynamic, mixed, spread, <code>attributes</code> — is plain text: <code>&amp;</code> → <code>&amp;</code>, <code>&lt;</code> → <code>&lt;</code>, <code>&gt;</code> → <code>&gt;</code>, U+00A0 → <code>&amp;nbsp;</code>, <code>"</code> → <code>"</code>, matching <code>setAttribute</code> on update and the DOM's own serialization. Escaping <code>&lt;</code> and <code>&gt;</code> keeps a value from closing an element whose content the parser reads as text, such as <code>noscript</code> when scripting is enabled.</p>
<p>Unsupported forms (interpolated attribute <strong>name</strong>, unquoted value mixed with literal text) warn once per call site in development.</p>
<p><code>value</code> / <code>checked</code> / <code>selected</code> are patched as properties as well as attributes: the browser stops reflecting them after user interaction. <code>ElementSlot#hydrate</code> writes them through as well, since <code>textarea</code> and <code>select</code> have no <code>value</code> attribute in HTML and read it from the property alone.</p>
<p>An interpolation inside a <code>textarea</code>, a <code>script</code>, a <code>style</code> or a <code>title</code> throws at parse time in development: their content is text, where markers can't be written, and hydration would hand the next ones to the interpolations after it. Inside SVG a <code>style</code> or a <code>title</code> holds markup, but they throw there too: a template can't tell where it will render, and neither is supported. The default template renders none of the four with content.</p>
<p>The component's <code>attributes</code> merge only onto the <strong>root</strong> element: the root partial's first <code>ElementSlot</code>. Nested partials never get that merge.</p>
<h3 id="wire-format-constants">Wire format (<code>Constants</code>)</h3>
<p>Everything written into the DOM comes from the exports of <code>core/Constants.js</code>:</p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Entry</th>
<th>Default</th>
<th>Role</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>ATTRIBUTE_ELEMENT</code></td>
<td><code>data-rst</code></td>
<td>marks every tracked element, valueless</td>
</tr>
<tr>
<td><code>ATTRIBUTE_EVENT</code></td>
<td><code>data-rst-on-\$\{n\}-\$\{uid\}</code></td>
<td>delegated listener index; <code>n</code> is the type's position in the <code>EventsManager</code></td>
</tr>
<tr>
<td><code>MARKER_START</code> / <code>_END</code></td>
<td><code>rst-s</code> / <code>rst-e</code></td>
<td>interpolation region</td>
</tr>
<tr>
<td><code>MARKER_RECYCLED</code></td>
<td><code>rst-r-\$\{uid\}</code></td>
<td>placeholder for a claimed list child</td>
</tr>
</tbody>
</${o}></div>
<p>Elements and markers carry no ids: hydration takes them back in the order the render wrote them. The one uid in the markup is in the event attribute names, which <code>ElementSlot#hydrate</code> renames to the client's when the node carries them under another (<code>adoptEventAttribute</code>). Compile-time placeholders never reach the DOM; they stay local to <code>parseTemplate</code>.</p>
<hr />
<h2 id="7-ssr-and-hydration">7. SSR and hydration</h2>
<p><code>component.toString()</code> (and string coercion) is the SSR path: emit the tree as HTML, no DOM. Since rendering is the <code>toString</code> contract (see §6), a component drops into whatever string builds the page.</p>
<p>Uids need not match between server and client. Each view takes its <code>uid</code> from the module-level counter <code>View.uid</code> (<code>r1</code>, <code>r2</code>, …), and the served markup names them in its event attributes only (§6). <code>ElementSlot#hydrate</code> renames each event attribute the node carries under another uid to the one the client rendered: the type's position and the listener index come from the render, so they agree, and only the uid differs. Neither the server's counter nor what the client built before hydrating matters, and islands passed their own root hydrate in any order. The served attribute is removed rather than kept beside the new one, since the uid it names may be a client component's, whose delegated listener would match it. The server still resets the counter before each page with <code>View.resetUid()</code> (inherited as <code>Component.resetUid()</code>): otherwise uids grow for as long as the process runs, and the same page serializes differently on every request.</p>
<p>The counter is module state, so each copy of Rasti a page loads keeps its own. Components of different copies share a page side by side without trouble: each delegates from its own root and reads only its own attribute names. Nested, they collide, because their uids overlap from <code>r1</code> and so do the event attribute names (<code>ATTRIBUTE_EVENT</code>): an event in the inner component can match the outer one's attribute names on its way up, and then runs whichever outer listener sits at the index it reads. <code>View#ensureUid</code> is public, so a copy bundled where it may end up nested overrides it to name its views with a prefix of its own (<code>converter1</code>, <code>converter2</code>, …), and the two sequences no longer meet.</p>
<${i}><pre><code class="js language-js"><span class="hljs-keyword">const</span> html = <span class="hljs-string">\`&lt;!doctype html&gt;&lt;html&gt;&lt;body&gt;<span class="hljs-subst">\$\{<span class="hljs-keyword">new</span> App(\{ model \})\}</span>&lt;/body&gt;&lt;/html&gt;\`</span>;</code></pre></${i}>
<p>Hydration onto served DOM:</p>
<${i}><pre><code class="js language-js"><span class="hljs-title class_">App</span>.<span class="hljs-title function_">mount</span>(options, containerEl, <span class="hljs-literal">true</span>);</code></pre></${i}>
<ul>
<li><strong><code>options</code></strong>: the constructor options. They must yield the same render the server produced (same model data, same props), or the nodes will not line up.</li>
<li><strong><code>containerEl</code></strong>: the element that holds the served markup. The root is the container itself when it is tracked, or else the first outermost tracked element inside it that no hydration has taken (kept in a <code>WeakSet</code>), whether a child of the container or wrapped in static markup. Components hydrated one after another into one container take the roots in the order the server wrote them, as mounting appends them; hydrated out of order, each needs its root passed instead. Falls back to the container when it holds none. A component that has its own <code>el</code> (option, class field or function) hydrates onto that element, with or without a container, which it ignores. The element is the root, or one holding that component alone: no search is made, and the first tracked element is the root. Either way the root hydrated counts as taken.</li>
<li><strong><code>shouldHydrateExistingDOM</code></strong>: <code>true</code> binds to the nodes already there instead of parsing a new fragment.</li>
</ul>
<p><code>toString()</code> still runs (to build the child components), then a <code>HydrationIndex</code> is built over the existing root and <code>hydrate</code> binds to it. Server and client must run the same version: the wire format is part of the contract.</p>
<p>Without the third argument, <code>mount(options, containerEl)</code> renders into a fragment, indexes it, appends it to <code>containerEl</code> and then hydrates. <code>mount(options)</code> constructs only; call <code>render()</code> and attach <code>this.el</code> later.</p>
<hr />
<h2 id="8-development-mode">8. Development mode</h2>
<p>Each module with development-only code declares <code>const __DEV__ = true;</code>, so <code>src</code> runs as it is, in development mode. Builds delete that declaration and replace every <code>__DEV__</code> with:</p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Build</th>
<th><code>__DEV__</code></th>
</tr>
</thead>
<tbody>
<tr>
<td>Per-module ESM tree (<code>dist/esm</code>)</td>
<td><code>(process.env.NODE_ENV !== 'production')</code></td>
</tr>
<tr>
<td>Bundles <code>rasti.esm.js</code>, <code>rasti.umd.js</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td>Bundles <code>rasti.esm.min.js</code>, <code>rasti.umd.min.js</code></td>
<td><code>false</code>, then terser</td>
</tr>
</tbody>
</${o}></div>
<p>The mode is written at every use rather than kept in a shared constant, because some bundlers (esbuild) only drop a branch whose condition they can evaluate where it stands.</p>
<p>Terser drops what is left in dead position: <code>__DEV__ ? … : …</code>, <code>__DEV__ &amp;&amp; …</code>, <code>if (__DEV__)</code>. Development strings must sit behind one of those forms, not behind a helper that would keep them alive. Component errors pass the long message as <code>__DEV__ &amp;&amp; \`…\`</code> into a module-level throw helper so the min bundle keeps only the short production line.</p>
<p>Warnings (lists without keyed components, duplicate keys, unsupported attribute forms) use <code>console.warn</code>, once per call site, and point at the interpolation in the template source when it is available. Context warnings (<code>inject</code> before the component has a parent or an engine, <code>provide()</code> changing its keys or properties between renders) print once per component class. They are absent from the minified bundles.</p>
<hr />
<h2 id="9-internal-boundary-and-extension-points">9. Internal boundary and extension points</h2>
<p><strong>Component adapter.</strong> The engine's only door into the component world. The engine declares its shape as the <code>ComponentAdapter</code> typedef in <code>Partial.js</code>; production implements it in the <code>ComponentAdapter</code> class in <code>Component.js</code> (evaluate, listeners, child lifecycle). Tests pass a fake with the same shape. Adding an engine capability that needs the component means adding an adapter method, not an <code>import Component</code> — behavior only: the wire format is the engine's own, written from <code>Constants</code>, and a child component is read directly for its <code>el</code>, <code>uid</code> and <code>key</code>. Owner and host are roles played by adapters bound to different components.</p>
<p><strong><code>Component.markAsSafeHTML(value)</code>.</strong> Opt out of sanitization for a trusted HTML string. Literals in tagged templates are marked automatically. It must not hold markup rendered by Rasti, which only hydrates from its own render.</p>
<p><strong><code>View.sanitize</code>.</strong> Public, overrideable, XSS escape for text interpolations. Different contract from attribute serialization.</p>
<p><strong><code>Component.extend</code> / <code>View</code> events.</strong> Methods, lifecycle hooks, and (rarely) a custom <code>events</code> map for delegation beyond <code>on*</code> attributes.</p>
<hr />
<h2 id="10-glossary">10. Glossary</h2>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Term</th>
<th>Meaning</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>skeleton</strong></td>
<td>Compile result of one call site: ordered <code>parts</code>, plus optional template <code>source</code>. Static, cached.</td>
</tr>
<tr>
<td><strong>part</strong></td>
<td>One entry in <code>parts</code>: a literal, an expression index, or a descriptor.</td>
</tr>
<tr>
<td><strong>descriptor</strong></td>
<td>Parse-time structure for an element, interpolation or component tag. Shared by every partial from that call site.</td>
</tr>
<tr>
<td><strong>partial</strong></td>
<td>Live instance: skeleton class + this render's expressions + owner. Identity is the <code>strings</code> array (the subclass).</td>
</tr>
<tr>
<td><strong>slot</strong></td>
<td>Live state for one part. One per part, same order. Owns emit / hydrate / update of its region.</td>
</tr>
<tr>
<td><strong>call site</strong></td>
<td>A tagged-template expression in source. Its <code>strings</code> array is stable across renders.</td>
</tr>
<tr>
<td><strong>owner</strong></td>
<td>Component whose template the partial comes from. Expressions belong to it, and event listeners run as it.</td>
</tr>
<tr>
<td><strong>host</strong></td>
<td>Component currently rendering the partial. Child components join its <code>children</code>, and its root delegates the partial's event listeners. Same as owner except for slotted content.</td>
</tr>
<tr>
<td><strong>parent</strong></td>
<td>The view that adopted a component with <code>addChild</code>: its host. Contexts are searched up the <code>parent</code> chain.</td>
</tr>
<tr>
<td><strong>context</strong></td>
<td>A <code>Model</code> a component keeps per key from <code>provide()</code>, read by the components below it with <code>inject(key)</code>.</td>
</tr>
<tr>
<td><strong>container</strong></td>
<td>A component whose root partial is transparent. <code>this.el</code> is the child's element.</td>
</tr>
<tr>
<td><strong>transparent</strong></td>
<td>A partial that is a single interpolation with no markup. The engine sees through it to resolve an element, never to recycle.</td>
</tr>
<tr>
<td><strong>boundary</strong></td>
<td>A partial that owns a region (writes markers), with or without markup: the components in its interpolations belong to its own slots, out of reach of the list holding it. Every nested partial but a lone component tag, which is anchored.</td>
</tr>
<tr>
<td><strong>anchored</strong></td>
<td>A partial that stands on a component's element and writes no interpolation markers (container or lone component tag).</td>
</tr>
<tr>
<td><strong>marker</strong></td>
<td>HTML comment delimiting an interpolation (<code>rst-s</code> / <code>rst-e</code>), or a recycle placeholder (<code>rst-r-</code>).</td>
</tr>
<tr>
<td><strong>pass</strong></td>
<td>Reconcile context for one slot's render, reaching only its own items and the component tags among them: previous keyed children, the order standing in the DOM, the keyed children and order being collected, the recycled children by the candidate each replaced, and the index of the content it rendered.</td>
</tr>
<tr>
<td><strong>candidate</strong></td>
<td>What claims a previous child in a render: a component an expression built, or the options of a component tag, which builds its component only when nothing is claimed.</td>
</tr>
<tr>
<td><strong>index</strong></td>
<td><code>HydrationIndex</code>: snapshot of one render's nodes — elements and markers in document order, recycle placeholders by text — built before hydrating and shared by the subtree.</td>
</tr>
<tr>
<td><strong>wire format</strong></td>
<td>What hits the DOM: data attributes, dataset keys, comment markers.</td>
</tr>
</tbody>
</${o}></div>
<hr />
<h2 id="related">Related</h2>
<ul>
<li><a data-router href="/docs/api/">api.md</a> — public API, generated from JSDoc</li>
<li><a target="_blank" href="https://github.com/8tentaculos/rasti/blob/master/skills/rasti/SKILL.md">Agent skill</a> — compact reference for authoring components</li>
</ul></article>
        `;export{c as default};