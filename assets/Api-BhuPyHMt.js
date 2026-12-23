import{d as e,l as t,o as n,r,t as i,u as a}from"./index-DJqWBSrw.js";import{t as o}from"./Table-DM7aJKHW.js";var{classes:s}=n({root:{...t(`bodyMd`),padding:`var(--rui-spacing-lg)`,margin:`0 auto`,maxWidth:`var(--rui-app-maxWidth)`,color:`var(--rui-palette-neutral-foregroundLevel2)`,"& h1":{...t(`h2`),color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-lg) 0`},"& h2":{...t(`h3`),fontWeight:`var(--rui-fontWeight-xl)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-lg) 0`,padding:`var(--rui-spacing-sm) 0`,borderBottom:`1px solid ${r(`var(--rui-palette-neutral-foregroundLevel1)`,.2)}`},"& h3":{...t(`h4`),color:`var(--rui-palette-neutral-foregroundLevel2)`,margin:`var(--rui-spacing-lg) 0`,overflowY:`hidden`,overflowX:`auto`},"& h4":{...t(`titleLg`),color:`var(--rui-palette-neutral-foregroundLevel3)`,margin:`var(--rui-spacing-lg) 0`},"& h5":{...t(`h4`),fontWeight:`var(--rui-fontWeight-md)`,color:`var(--rui-palette-neutral-foregroundLevel3)`,margin:`var(--rui-spacing-lg) 0`},"& p, & li":{...t(`bodyMd`),color:`var(--rui-palette-neutral-foregroundLevel2)`,margin:`var(--rui-spacing-lg) 0`},"& li::marker":{color:`var(--rui-palette-neutral-foregroundLevel3)`},"& code":{fontFamily:`var(--rui-fontFamily-code)`,fontSize:`0.875em`,lineHeight:`var(--rui-lineHeight-sm)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,background:r(`var(--rui-palette-neutral-foregroundLevel3)`,.12),border:`1px solid ${r(`var(--rui-palette-neutral-foregroundLevel3)`,.16)}`,borderRadius:`var(--rui-borderRadius-xs)`,padding:`0.1em 0.35em`,overflowWrap:`break-word`},"& a > code":{color:`inherit`},"& pre > code":{fontSize:`var(--rui-fontSize-sm)`,lineHeight:`var(--rui-lineHeight-md)`,borderRadius:`var(--rui-borderRadius-sm)`,border:`none`,boxShadow:`var(--rui-shadow-xs)`,display:`block`,background:`#282c34`,color:`#abb2bf`,overflowX:`auto`,padding:`1em`,overflowWrap:`normal`},"& blockquote":{margin:`var(--rui-spacing-lg) 0`,padding:`0 var(--rui-spacing-lg)`,borderLeft:`3px solid var(--rui-palette-primary-main)`,borderRadius:`var(--rui-borderRadius-xs)`,background:r(`var(--rui-palette-primary-main)`,.08)},"& blockquote > p":{margin:0,padding:`var(--rui-spacing-md) 0`},"& hr":{border:`none`,borderTop:`1px solid ${r(`var(--rui-palette-neutral-foregroundLevel1)`,.2)}`,margin:`var(--rui-spacing-xl) 0`},"& a":{color:`var(--rui-palette-primary-foregroundMain)`,textDecoration:`none`,"&:visited, &:active":{color:`var(--rui-palette-primary-foregroundMain)`},"&:hover":{textDecoration:`underline`,color:`var(--rui-palette-primary-foregroundDark)`}},margin:0,width:`100%`,boxSizing:`border-box`},tableScroll:{overflowX:`auto`,margin:`var(--rui-spacing-lg) 0`}}),c=e.create`
            <article class="${({props:e})=>a(s.root,e.className)}"><h1 id="api">API</h1><p><a name="module_component" id="module_component" class="anchor"></a></p>
<h2 id="component-⇐-c36c">Component ⇐ <code>View</code></h2>
<p>Components are a special kind of <code>View</code> that is designed to be easily composable,
making it simple to add child views and build complex user interfaces.
Unlike views, which are render-agnostic, components have a specific set of rendering
guidelines that allow for a more declarative development style.
A component renders from its <a href="#module_component__template">template</a> method, which returns a partial (built with <a href="#module_component__partial">partial</a>) or a child component. Let the <a href="#module_component_create">Component.create</a> static method write it from a template function, the shortest form for presentational components; define it in a subclass, for components with methods or state; or pass <code>create</code> a tagged template string, whose interpolations are defined with the declaration, so dynamic values must be functions.</p>
<p><strong>Extends</strong>: <code>View</code><br />
<strong>See</strong>: <a href="#module_component_create">Component.create</a>  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>options</td>
<td><code>object</code></td>
<td>Object containing options. The following keys will be merged to <code>this</code>: model, state, key, onDestroy, onHydrate, onBeforeRecycle, onRecycle, onBeforeUpdate, onUpdate, onCreate, onChange. Any additional options not in the component or view options list will be automatically extracted as props and stored as <code>this.props</code>.</td>
</tr>
</tbody>
</${o}></div>
<p><strong>Properties</strong></p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>[key]</td>
<td><code>string</code> | <code>number</code></td>
<td>A unique key to identify the component. Components with keys are recycled when a previous child of the same class with the same key is found in the previous render of the same interpolation. Unkeyed components are recycled by type and position for a single value, but are never recycled inside an array. Keys are compared by identity, so <code>1</code> and <code>'1'</code> are different keys.</td>
</tr>
<tr>
<td>[model]</td>
<td><code>Model</code></td>
<td>A <code>Model</code> or any emitter object containing data and business logic. The component will listen to <code>change</code> events and call <code>onChange</code> lifecycle method.</td>
</tr>
<tr>
<td>[state]</td>
<td><code>Model</code></td>
<td>A <code>Model</code> or any emitter object containing data and business logic, to be used as internal state. The component will listen to <code>change</code> events and call <code>onChange</code> lifecycle method.</td>
</tr>
<tr>
<td>props</td>
<td><code>Model</code></td>
<td>Automatically created from any options not merged to the component instance. Contains props passed from parent component, to be read. A plain object in the constructor, then a <code>Model</code> from the first render on, built by <a href="#module_component__createprops">createProps</a>: the component will listen to <code>change</code> events on props and call <code>onChange</code> lifecycle method. When the component is recycled during a parent re-render, its props are set again and any change triggers a re-render. Props are compared by identity, so a function, object or array created during the parent's render counts as a change every time.</td>
</tr>
<tr>
<td>html</td>
<td><code>function</code></td>
<td>Alias of <a href="#module_component__partial">partial</a>, bound to the component instance. Not set when a subclass defines its own <code>html</code>.</td>
</tr>
</tbody>
</${o}></div>
<p><strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-keyword">import</span> \{ <span class="hljs-title class_">Component</span>, <span class="hljs-title class_">Model</span> \} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;rasti&#x27;</span>;
<span class="hljs-comment">// Create Timer component.</span>
<span class="hljs-keyword">class</span> <span class="hljs-title class_">Timer</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Component</span> \{
    <span class="hljs-title function_">template</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.html\`<span class="language-xml">
            <span class="hljs-tag">&lt;<span class="hljs-name">div</span>&gt;</span>
                Seconds: <span class="hljs-tag">&lt;<span class="hljs-name">span</span>&gt;</span></span><span class="hljs-subst">\$\{<span class="hljs-variable language_">this</span>.model.seconds\}</span><span class="language-xml"><span class="hljs-tag">&lt;/<span class="hljs-name">span</span>&gt;</span>
            <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
        \`</span>;
    \}
\}
<span class="hljs-comment">// Create model to store seconds.</span>
<span class="hljs-keyword">const</span> model = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Model</span>(\{ seconds : <span class="hljs-number">0</span> \});
<span class="hljs-comment">// Mount timer on body.</span>
<span class="hljs-title class_">Timer</span>.<span class="hljs-title function_">mount</span>(\{ model \}, <span class="hljs-variable language_">document</span>.<span class="hljs-property">body</span>);
<span class="hljs-comment">// Increment \`model.seconds\` every second.</span>
<span class="hljs-built_in">setInterval</span>(<span class="hljs-function">() =&gt;</span> model.<span class="hljs-property">seconds</span>++, <span class="hljs-number">1000</span>);</code></pre></${i}>
<ul>
<li><a href="#module_component">Component</a> ⇐ <code>View</code><ul>
<li><em>instance</em><ul>
<li><a href="#module_component__createprops">.createProps(props)</a> ⇒ <code>Model</code></li>
<li><a href="#module_component__provide">.provide()</a> ⇒ <code>object</code> | <code>null</code></li>
<li><a href="#module_component__inject">.inject(key)</a> ⇒ <code>Model</code></li>
<li><a href="#module_component__subscribe">.subscribe(model, [type], [listener])</a> ⇒ <code>Component</code></li>
<li><a href="#module_component__partial">.partial(strings, …expressions)</a> ⇒ <a href="#componentpartial"><code>ComponentPartial</code></a></li>
<li><a href="#module_component__template">.template()</a> ⇒ <a href="#componentpartial"><code>ComponentPartial</code></a> | <code>Component</code></li>
<li><a href="#module_component__tostring">.toString()</a> ⇒ <code>string</code></li>
<li><a href="#module_component__render">.render()</a> ⇒ <code>Component</code></li>
<li><a href="#module_component__oncreate">.onCreate(…args)</a></li>
<li><a href="#module_component__onchange">.onChange(model, changed)</a></li>
<li><a href="#module_component__onhydrate">.onHydrate()</a></li>
<li><a href="#module_component__onbeforerecycle">.onBeforeRecycle()</a></li>
<li><a href="#module_component__onrecycle">.onRecycle()</a></li>
<li><a href="#module_component__onbeforeupdate">.onBeforeUpdate()</a></li>
<li><a href="#module_component__onupdate">.onUpdate()</a></li>
<li><a href="#module_component__ondestroy">.onDestroy(…args)</a></li></ul></li>
<li><em>static</em><ul>
<li><a href="#module_component_markassafehtml">.markAsSafeHTML(value)</a> ⇒ <code>object</code></li>
<li><a href="#module_component_extend">.extend(object)</a></li>
<li><a href="#module_component_mount">.mount([options], [containerEl], [shouldHydrateExistingDOM])</a> ⇒ <code>Component</code></li>
<li><a href="#module_component_create">.create(strings, …expressions)</a> ⇒ <code>Component</code></li></ul></li></ul></li>
</ul>
<p><a name="module_component__createprops" id="module_component__createprops" class="anchor"></a></p>
<h3 id="componentcreatepropsprops-⇒-c59c">component.createProps(props) ⇒ <code>Model</code></h3>
<p>Build the <code>Model</code> the component keeps its props in. Called once, on the first
render, with the options the parent passed that are not component or view
options; until then <code>this.props</code> is that plain object.</p>
<p>Override it to give props a model of your own — one with <code>defaults</code>, or one that
validates what a parent passes.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_component"><code>Component</code></a><br />
<strong>Returns</strong>: <code>Model</code> - The model to keep the props in.  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>props</td>
<td><code>object</code></td>
<td>The props the component was mounted with.</td>
</tr>
</tbody>
</${o}></div>
<p><strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-keyword">const</span> <span class="hljs-title class_">Button</span> = <span class="hljs-title class_">Component</span>.<span class="hljs-property">create</span><span class="hljs-string">\`&lt;button&gt;<span class="hljs-subst">\$\{(\{ props \}) =&gt; props.label\}</span>&lt;/button&gt;\`</span>.<span class="hljs-title function_">extend</span>(\{
    <span class="hljs-title function_">createProps</span>(<span class="hljs-params">props</span>) \{
        <span class="hljs-keyword">return</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">ButtonProps</span>(props);
    \}
\});</code></pre></${i}>
<p><a name="module_component__provide" id="module_component__provide" class="anchor"></a></p>
<h3 id="componentprovide-⇒-c63c--c64c">component.provide() ⇒ <code>object</code> | <code>null</code></h3>
<p>Provide contexts to the components this one hosts, at any depth: its children,
including the content slotted into it, and their own. Called on every render,
before the template's children render.</p>
<p>Return an object mapping each context key to the values of that context, or <code>null</code>
to provide nothing. Each key gets one <code>Model</code>, created on the first render and
<code>set</code> with the returned values on every later one, so return the same keys, with
the same properties, on every render (<code>null</code> for a value that is absent). Use
<code>Symbol</code> keys exported by a module of their own, so neither side imports the other.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_component"><code>Component</code></a><br />
<strong>Returns</strong>: <code>object</code> | <code>null</code> - The values of each context, by key.<br />
<strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-keyword">import</span> \{ <span class="hljs-title class_">Component</span> \} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;rasti&#x27;</span>;
<span class="hljs-keyword">import</span> \{ <span class="hljs-title class_">FormControl</span> \} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;./form-control.js&#x27;</span>;

<span class="hljs-keyword">class</span> <span class="hljs-title class_">Field</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Component</span> \{
    <span class="hljs-title function_">provide</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-keyword">const</span> \{ controlId, error \} = <span class="hljs-variable language_">this</span>.<span class="hljs-property">props</span>;
        <span class="hljs-keyword">return</span> \{ [<span class="hljs-title class_">FormControl</span>] : \{ id : controlId, invalid : !!error \} \};
    \}
\}</code></pre></${i}>
<p><a name="module_component__inject" id="module_component__inject" class="anchor"></a></p>
<h3 id="componentinjectkey-⇒-c68c">component.inject(key) ⇒ <code>Model</code></h3>
<p>Read a context provided by a parent. The search starts at <code>this.parent</code> and walks
up the views that adopted this one, so a component that provides a key reads its
parent's, not its own. Bound to the component instance from the first render on.</p>
<p>Returns the <code>Model</code> of the nearest parent that provides <code>key</code>, or a shared, empty
and frozen <code>Model</code> when none does: its properties read <code>undefined</code>, so a consumer
falls back to its own defaults. The component subscribes to each provider's model
it reads, like it does to <code>props</code>, and re-renders when the provided values change.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_component"><code>Component</code></a><br />
<strong>Returns</strong>: <code>Model</code> - The context model.  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>key</td>
<td><code>symbol</code> | <code>string</code></td>
<td>The context key.</td>
</tr>
</tbody>
</${o}></div>
<p><strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-keyword">import</span> \{ <span class="hljs-title class_">Component</span> \} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;rasti&#x27;</span>;
<span class="hljs-keyword">import</span> \{ <span class="hljs-title class_">FormControl</span> \} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;./form-control.js&#x27;</span>;

<span class="hljs-keyword">const</span> <span class="hljs-title class_">Input</span> = <span class="hljs-title class_">Component</span>.<span class="hljs-property">create</span><span class="hljs-string">\`
    &lt;input id=&quot;<span class="hljs-subst">\$\{(\{ props, inject \}) =&gt; props.id || inject(FormControl).id\}</span>&quot; /&gt;
\`</span>;</code></pre></${i}>
<p><a name="module_component__subscribe" id="module_component__subscribe" class="anchor"></a></p>
<h3 id="componentsubscribemodel-type-listener-⇒-c73c">component.subscribe(model, [type], [listener]) ⇒ <code>Component</code></h3>
<p>Subscribes to a <code>change</code> event on a model or emitter object and invokes the <code>onChange</code> lifecycle method.
The subscription is automatically cleaned up when the component is destroyed.
By default, the component subscribes to changes on <code>this.model</code>, <code>this.state</code>, <code>this.props</code>,
and the contexts it reads with <code>inject</code>.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_component"><code>Component</code></a><br />
<strong>Returns</strong>: <code>Component</code> - The current component instance for chaining.  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>model</td>
<td><code>Object</code></td>
<td></td>
<td>The model or emitter object to listen to.</td>
</tr>
<tr>
<td>[type]</td>
<td><code>string</code></td>
<td><code>"'change'"</code></td>
<td>The event type to listen for.</td>
</tr>
<tr>
<td>[listener]</td>
<td><code>function</code></td>
<td><code>this.onChange</code></td>
<td>The callback to invoke when the event is emitted.</td>
</tr>
</tbody>
</${o}></div>
<p><a name="module_component__partial" id="module_component__partial" class="anchor"></a></p>
<h3 id="componentpartialstrings-expressions-⇒-c81ccomponentpartial">component.partial(strings, …expressions) ⇒ <a href="#componentpartial"><code>ComponentPartial</code></a></h3>
<p>Tagged template helper method.
Used to create a partial template.
It will return a <code>Partial</code>: the template's structure paired with this render's
expressions, which the component renders and then patches in place on later renders.
Components interpolated in it will be added as children by the parent component.
Template strings literals will be marked as safe HTML to be rendered.
This method is bound to the component instance by default, and is also available as <code>this.html</code>.</p>
<p>A partial used inside an interpolation may render any number of nodes, and may be
swapped for a different template between renders. The partial returned by
<a href="#module_component__template">template</a> is the component's root and is
restricted on both counts.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_component"><code>Component</code></a><br />
<strong>Returns</strong>: <a href="#componentpartial"><code>ComponentPartial</code></a> - The partial to render.  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>strings</td>
<td><code>TemplateStringsArray</code></td>
<td>Template strings.</td>
</tr>
<tr>
<td>…expressions</td>
<td><code>any</code></td>
<td>Template expressions.</td>
</tr>
</tbody>
</${o}></div>
<p><strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-keyword">import</span> \{ <span class="hljs-title class_">Component</span> \} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;rasti&#x27;</span>;
<span class="hljs-comment">// Create a Title component.</span>
<span class="hljs-keyword">const</span> <span class="hljs-title class_">Title</span> = <span class="hljs-title class_">Component</span>.<span class="hljs-property">create</span><span class="hljs-string">\`
    &lt;h1&gt;<span class="hljs-subst">\$\{(\{ props \}) =&gt; props.renderChildren()\}</span>&lt;/h1&gt;
\`</span>;
<span class="hljs-comment">// Create Main component.</span>
<span class="hljs-keyword">const</span> <span class="hljs-title class_">Main</span> = <span class="hljs-title class_">Component</span>.<span class="hljs-property">create</span><span class="hljs-string">\`
    &lt;main&gt;
        <span class="hljs-subst">\$\{<span class="hljs-variable language_">self</span> =&gt; <span class="hljs-variable language_">self</span>.renderHeader()\}</span>
    &lt;/main&gt;
\`</span>.<span class="hljs-title function_">extend</span>(\{
    <span class="hljs-comment">// Render header method.</span>
    <span class="hljs-comment">// Use \`partial\` to render an HTML template adding children components.</span>
    <span class="hljs-title function_">renderHeader</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.<span class="hljs-property">partial</span><span class="hljs-string">\`
            &lt;header&gt;
                &lt;<span class="hljs-subst">\$\{Title\}</span>&gt;<span class="hljs-subst">\$\{(\{ model \}) =&gt; model.title\}</span>&lt;/<span class="hljs-subst">\$\{Title\}</span>&gt;
            &lt;/header&gt;
        \`</span>;
    \}
\});</code></pre></${i}>
<p><a name="module_component__template" id="module_component__template" class="anchor"></a></p>
<h3 id="componenttemplate-⇒-c86ccomponentpartial--c87c">component.template() ⇒ <a href="#componentpartial"><code>ComponentPartial</code></a> | <code>Component</code></h3>
<p>Return the component's root partial. Called on every render, so interpolated
values are recomputed. Override it (directly, via <code>extend</code>, or through <code>create</code>)
to define the markup. It may also return a child component instance, in which case
the component is rendered as a <b>container</b> around it. A root partial that is
a single component tag (<code>this.html\`&lt;\$\{Child\} /&gt;\`</code>) makes a container too, and
builds the child only when it cannot recycle the previous one (see <code>render</code>). So
does returning the content slotted into it (<code>this.props.renderChildren()</code>), when
that content has a single root element: the component adds no element of its own,
and the components in that content are its children.</p>
<p>The base implementation builds the element the way a view does: from <code>this.tag</code>
(defaulting to <code>div</code>) and the component's <code>attributes</code>, rendering the content the
parent slotted into it (<code>props.renderChildren</code>). A void tag renders self-closed
and takes no content, and so does a tag whose content is text (<code>textarea</code>,
<code>script</code>, <code>style</code>, <code>title</code>), where content can't render.</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-comment">// &lt;section class=&quot;panel&quot;&gt;Content&lt;/section&gt;</span>
<span class="hljs-title class_">Component</span>.<span class="hljs-title function_">mount</span>(\{
    tag : <span class="hljs-string">&#x27;section&#x27;</span>,
    attributes : \{ <span class="hljs-keyword">class</span> : <span class="hljs-string">&#x27;panel&#x27;</span> \},
    renderChildren : <span class="hljs-function">() =&gt;</span> <span class="hljs-string">&#x27;Content&#x27;</span>
\}, <span class="hljs-variable language_">document</span>.<span class="hljs-property">body</span>);</code></pre></${i}>
<p>The root element is created on the first render and keeps its tag from then on:
later renders patch that element in place, so a <code>tag</code> that changes afterwards is
not applied — and one that changes between a void and a non-void tag throws, since
that does change the root template.</p>
<p>Two restrictions apply to the root partial, and only to it — the partials rendered
inside an interpolation are free of both:</p>
<ul>
<li>It must have a <b>single root element</b>, which becomes the component's <code>this.el</code>.
Development builds throw when it resolves to anything else, since the nodes
beside the root would be left out of every update.</li>
<li>It must be built from the <b>same template</b> on every render, since the root is
patched in place; returning a different one throws. Branch inside the interpolations
instead of switching the root itself.</li>
</ul>
<p><strong>Kind</strong>: instance method of <a href="#module_component"><code>Component</code></a><br />
<strong>Returns</strong>: <a href="#componentpartial"><code>ComponentPartial</code></a> | <code>Component</code> - The root partial, or a child component to contain.<br />
<a name="module_component__tostring" id="module_component__tostring" class="anchor"></a></p>
<h3 id="componenttostring-⇒-c91c">component.toString() ⇒ <code>string</code></h3>
<p>Render the component as a string.
Used internally on the render process.
Use it for server-side rendering or static site generation.</p>
<p>Rendering is the <code>toString</code> contract: every piece Rasti emits answers it with
the markup it stands for, so a component goes straight into any HTML string —
interpolated into a server-side layout, or concatenated with it.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_component"><code>Component</code></a><br />
<strong>Returns</strong>: <code>string</code> - The rendered component.<br />
<strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-keyword">import</span> \{ <span class="hljs-title class_">Component</span> \} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;rasti&#x27;</span>;
<span class="hljs-keyword">const</span> <span class="hljs-title class_">Button</span> = <span class="hljs-title class_">Component</span>.<span class="hljs-property">create</span><span class="hljs-string">\`
    &lt;button class=&quot;button&quot;&gt;Click me&lt;/button&gt;
\`</span>;
<span class="hljs-keyword">const</span> <span class="hljs-title class_">App</span> = <span class="hljs-title class_">Component</span>.<span class="hljs-property">create</span><span class="hljs-string">\`
    &lt;div&gt;
        &lt;<span class="hljs-subst">\$\{Button\}</span>&gt;Click me&lt;/<span class="hljs-subst">\$\{Button\}</span>&gt;
    &lt;/div&gt;
\`</span>;

<span class="hljs-keyword">const</span> app = <span class="hljs-keyword">new</span> <span class="hljs-title class_">App</span>();

<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(app.<span class="hljs-title function_">toString</span>());
<span class="hljs-comment">// &lt;div data-rst&gt;&lt;!--rst-s--&gt;&lt;button class=&quot;button&quot; data-rst&gt;Click me&lt;/button&gt;&lt;!--rst-e--&gt;&lt;/div&gt;</span>

<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-string">\`<span class="hljs-subst">\$\{app\}</span>\`</span>);
<span class="hljs-comment">// &lt;div data-rst&gt;&lt;!--rst-s--&gt;&lt;button class=&quot;button&quot; data-rst&gt;Click me&lt;/button&gt;&lt;!--rst-e--&gt;&lt;/div&gt;</span></code></pre></${i}>
<p><a name="module_component__render" id="module_component__render" class="anchor"></a></p>
<h3 id="componentrender-⇒-c94c">component.render() ⇒ <code>Component</code></h3>
<p>Render the <code>Component</code>.</p>
<p><strong>First render (before the component is hydrated):</strong>
This is the initial render call, where <code>template()</code> runs for the first time. The component will be rendered
as a string inside a <code>DocumentFragment</code> and hydrated, making <code>this.el</code> available. <code>this.el</code> is the root DOM
element of the component that can be applied to the DOM. If the component has its own <code>el</code>, it hydrates onto
that existing DOM instead (server-side rendered markup).
The <code>onHydrate</code> lifecycle method will be called.</p>
<p><strong>Note:</strong> Typically, you don't need to call <code>render()</code> directly for the first render. The static method <code>Component.mount()</code>
handles this process automatically, creating the component instance, rendering it, and appending it to the DOM.</p>
<p><strong>Update render (once the component is hydrated):</strong>
The component keeps its root partial and root element, and reconciles their
contents recursively instead of rendering the whole tree from scratch. Elements
and retained partials are patched in place, matching children are recycled, and
an interpolation region is regenerated only when its occupant changes identity
or shape. The method will:</p>
<ul>
<li>Diff and update the attributes of every element in the template and in its partials</li>
<li>Reconcile the content of each interpolation (the dynamic parts of the template), updating nested partials in place</li>
<li>For container components (components that render a single child component), update the single interpolation</li>
</ul>
<p>The <code>onBeforeUpdate</code> lifecycle method will be called at the beginning, followed by the <code>onUpdate</code> lifecycle method at the end.</p>
<p>A render asked for while the component is rendering, its hydration included, does not interrupt it: it runs
once that render is done, after <code>onHydrate</code> or <code>onUpdate</code>.</p>
<p><strong>Child component handling:</strong>
When rendering child components, they can be either recreated or recycled:</p>
<ul>
<li><p><strong>Recreation:</strong> A new component instance is created, running the constructor again. This happens when no matching component
is found for recycling.</p></li>
<li><p><strong>Recycling:</strong> The same component instance is reused. Recycling happens in two ways:</p></li>
<li><p>Unkeyed components are recycled if they have the same type and position in the template or partial</p></li>
<li><p>Components with a <code>key</code> are recycled if a previous child of the same class with the same key occupied the same interpolation</p>
<p>A <code>key</code> identifies a component among the siblings of its own interpolation, which is what lets the items
of a list be reordered without recreating them: <code>items.map(item =&gt; html\`&lt;\$\{Row\} key="\$\{item.id\}" /&gt;\`)</code>
reuses the rows and moves them into place. Nested arrays are one list, so
<code>groups.map(group =&gt; group.map(…))</code> does the same with its rows. A component inside any other partial,
wrapped in markup (<code>html\`&lt;li&gt;&lt;\$\{Row\} key="…" /&gt;&lt;/li&gt;\`</code>) or not (<code>html\`\$\{Row.mount(\{ key : … \})\}\`</code>),
belongs to that partial instead, and is recreated when the list reorders. Development builds warn about it.</p>
<p>When a component is recycled:</p></li>
<li><p>The <code>onBeforeRecycle</code> lifecycle method is called when recycling starts</p></li>
<li><p>The component's <code>this.props</code> is updated with the new props from the parent</p></li>
<li><p>The <code>onRecycle</code> lifecycle method is called after props are updated</p>
<p>A recycled component may not use props at all and remain unchanged, or it may be subscribed to a different model
(or even the same model as the parent) and update independently in subsequent render cycles.</p></li>
<li><p><strong>Component tags and built components:</strong> a child written as a component tag (<code>html\`&lt;\$\{Row\} key="…" /&gt;\`</code>)
is built only when it is recreated: when the render recycles a previous child instead, the tag's attributes go
straight to it as props, and no new instance is created. A child an expression builds
(<code>Row.mount(options)</code> or <code>new Row(options)</code>) is a new instance on every render, so its constructor and
<code>onCreate</code> run each time; when the render recycles the previous child in its place, the new instance takes no
part in the render: its props are handed to the previous one and it is destroyed, running <code>onDestroy</code>.
Both forms recycle the same way. Prefer the tag: it does less work on every update.</p></li>
</ul>
<p><strong>Kind</strong>: instance method of <a href="#module_component"><code>Component</code></a><br />
<strong>Returns</strong>: <code>Component</code> - The component instance.<br />
<a name="module_component__oncreate" id="module_component__oncreate" class="anchor"></a></p>
<h3 id="componentoncreateargs">component.onCreate(…args)</h3>
<p>Lifecycle method. Called when the component is created, at the end of the constructor.
This method receives the same arguments passed to the constructor (options and any additional parameters).
It executes both on client and server.
Use this method to define models or state that will be used later in <code>onHydrate</code>.</p>
<p>A child written as a component tag is only created when the parent's render does not
recycle a previous one. A child built in an expression (<code>Child.mount(options)</code> or
<code>new Child(options)</code>) is created on every render of its parent, and when the
previous one is recycled instead, the new one is destroyed without ever rendering.
Keep <code>onCreate</code> free of side effects that outlive the instance.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_component"><code>Component</code></a>  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>…args</td>
<td><code>\\*</code></td>
<td>The constructor arguments (options and any additional parameters).</td>
</tr>
</tbody>
</${o}></div>
<p><a name="module_component__onchange" id="module_component__onchange" class="anchor"></a></p>
<h3 id="componentonchangemodel-changed">component.onChange(model, changed)</h3>
<p>Lifecycle method. Called when model emits <code>change</code> event.
By default calls <code>render</code> method.
This method can be extended with custom logic.
Maybe comparing new attributes with previous ones and calling
render when needed.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_component"><code>Component</code></a>  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>model</td>
<td><code>Model</code></td>
<td>The model that emitted the event.</td>
</tr>
<tr>
<td>changed</td>
<td><code>object</code></td>
<td>Object containing keys and values that has changed.</td>
</tr>
<tr>
<td>[…args]</td>
<td><code>any</code></td>
<td>Any extra arguments passed to set method.</td>
</tr>
</tbody>
</${o}></div>
<p><a name="module_component__onhydrate" id="module_component__onhydrate" class="anchor"></a></p>
<h3 id="componentonhydrate">component.onHydrate()</h3>
<p>Lifecycle method. Called when the component is rendered for the first time and hydrated.
Its DOM is already in place: in the container it was mounted into, in the existing DOM it hydrated, or in
its parent's DOM when an update added it. A component rendered with <code>render()</code> alone hydrates in a detached
<code>DocumentFragment</code>.
A model written here reaches the components already hydrated, its ancestors included, which render once the
render in progress is done; the components hydrated after this one rendered the previous value, and show it
until the next change.
This method only executes on the client and only during the first render.
Use this method for client-only operations like making API requests or setting up browser-specific functionality.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_component"><code>Component</code></a><br />
<a name="module_component__onbeforerecycle" id="module_component__onbeforerecycle" class="anchor"></a></p>
<h3 id="componentonbeforerecycle">component.onBeforeRecycle()</h3>
<p>Lifecycle method. Called before the component is recycled and reused between renders.
This method is called at the beginning of the <code>recycle</code> method, before any recycling operations occur.</p>
<p>A component is recycled when:</p>
<ul>
<li>It has a <code>key</code> and a previous child of the same class with the same key exists</li>
<li>It doesn't have a <code>key</code> but has the same type and position in the template or partial</li>
</ul>
<p>Use this method to perform operations that need to happen before the component is recycled,
such as storing previous state or preparing for the recycling.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_component"><code>Component</code></a><br />
<a name="module_component__onrecycle" id="module_component__onrecycle" class="anchor"></a></p>
<h3 id="componentonrecycle">component.onRecycle()</h3>
<p>Lifecycle method. Called when the component is recycled and reused between renders.</p>
<p>A component is recycled when:</p>
<ul>
<li>It has a <code>key</code> and a previous child of the same class with the same key exists</li>
<li>It doesn't have a <code>key</code> but has the same type and position in the template or partial</li>
</ul>
<p>During recycling, the component instance is reused and its props are updated with new values.
The component's element may be moved in the DOM if the new template structure differs from the previous one.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_component"><code>Component</code></a><br />
<a name="module_component__onbeforeupdate" id="module_component__onbeforeupdate" class="anchor"></a></p>
<h3 id="componentonbeforeupdate">component.onBeforeUpdate()</h3>
<p>Lifecycle method. Called before the component is updated or re-rendered.
This method is called at the beginning of the <code>render</code> method when the component's state, model, or props change and trigger a re-render.
Use this method to perform operations that need to happen before the component is updated,
such as saving previous state or preparing for the update.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_component"><code>Component</code></a><br />
<a name="module_component__onupdate" id="module_component__onupdate" class="anchor"></a></p>
<h3 id="componentonupdate">component.onUpdate()</h3>
<p>Lifecycle method. Called when the component is updated or re-rendered.
This method is called when the component's state, model, or props change and trigger a re-render.
Use this method to perform operations that need to happen on every update.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_component"><code>Component</code></a><br />
<a name="module_component__ondestroy" id="module_component__ondestroy" class="anchor"></a></p>
<h3 id="componentondestroyargs">component.onDestroy(…args)</h3>
<p>Lifecycle method. Called when the component is destroyed.
Use this method to clean up resources, cancel timers, remove event listeners, etc.
It also runs for a child built in an expression (<code>Child.mount(options)</code> or
<code>new Child(options)</code>) that the parent's render discards because it recycles the
previous one (see <code>render</code>).</p>
<p><strong>Kind</strong>: instance method of <a href="#module_component"><code>Component</code></a>  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>…args</td>
<td><code>\\*</code></td>
<td>Options object or any arguments passed to <code>destroy</code> method.</td>
</tr>
</tbody>
</${o}></div>
<p><a name="module_component_markassafehtml" id="module_component_markassafehtml" class="anchor"></a></p>
<h3 id="componentmarkassafehtmlvalue-⇒-c110c">Component.markAsSafeHTML(value) ⇒ <code>object</code></h3>
<p>Mark a string as safe HTML to be rendered.
Normally you don't need to use this method, as Rasti will automatically mark string literals
as safe HTML when the component is <a href="#module_component_create">created</a> and when
using the <a href="#module_component__partial">Component.partial</a> method.
Be sure that the string is safe to be rendered, as it will be inserted into the DOM without any sanitization.
It must not hold markup rendered by Rasti, such as a component's <code>toString()</code>: interpolate the component itself.</p>
<p><strong>Kind</strong>: static method of <a href="#module_component"><code>Component</code></a><br />
<strong>Returns</strong>: <code>object</code> - An opaque safe HTML value.  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>value</td>
<td><code>string</code></td>
</tr>
</tbody>
</${o}></div>
<p><a name="module_component_extend" id="module_component_extend" class="anchor"></a></p>
<h3 id="componentextendobject">Component.extend(object)</h3>
<p>Helper method used to extend a <code>Component</code>, creating a subclass.</p>
<p><strong>Kind</strong>: static method of <a href="#module_component"><code>Component</code></a>  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>object</td>
<td><code>object</code> | <code>function</code></td>
<td>Object containing methods to be added to the new <code>Component</code> subclass. Also can be a function that receives the parent prototype and returns an object.</td>
</tr>
</tbody>
</${o}></div>
<p><a name="module_component_mount" id="module_component_mount" class="anchor"></a></p>
<h3 id="componentmountoptions-containerel-shouldhydrateexistingdom-⇒-c117c">Component.mount([options], [containerEl], [shouldHydrateExistingDOM]) ⇒ <code>Component</code></h3>
<p>Mount the component into the DOM.
Creates a new component instance with the provided options and optionally mounts it into the DOM.</p>
<p><strong>Mounting modes:</strong></p>
<ul>
<li><strong>Normal mount</strong> (default): Renders the component as HTML and appends it to the provided element. Use this for client-side rendering.</li>
<li><strong>Hydration mode</strong>: Assumes the DOM already contains the component's HTML (from server-side rendering).
<code>containerEl</code> is the component's root element, or an element that holds it: the component takes the first
root inside it that no other hydration has taken, so several components served into one page are hydrated
as islands, into one element in the order the server rendered them, or each onto its own root in any order.</li>
</ul>
<p>If <code>containerEl</code> is not provided, the component is instantiated but not mounted (the same as using <code>new Component(options)</code>). You can mount it later by calling <code>render()</code> and appending the element (<code>this.el</code>) to the DOM.</p>
<p><strong>Kind</strong>: static method of <a href="#module_component"><code>Component</code></a><br />
<strong>Returns</strong>: <code>Component</code> - The component instance.  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>[options]</td>
<td><code>object</code></td>
<td><code>\{\}</code></td>
<td>The component options. These will be passed to the constructor and can include                              <code>model</code>, <code>state</code>, <code>props</code>, lifecycle methods, and any other component-specific options.</td>
</tr>
<tr>
<td>[containerEl]</td>
<td><code>node</code></td>
<td></td>
<td>The DOM element where the component will be mounted. If provided, the component                             will be rendered and appended to this element. A component that has its own <code>el</code>                             (an option, a class field, or a function that returns it) hydrates onto that                             element instead, as <code>render()</code> does, and needs no container: its root element, or                             an element holding that component alone. Without either, the component is created                             but not mounted.</td>
</tr>
<tr>
<td>[shouldHydrateExistingDOM]</td>
<td><code>boolean</code></td>
<td><code>false</code></td>
<td>If <code>true</code>, enables hydration mode for server-side rendering. The                                                   component will assume the DOM already contains its HTML structure                                                   and will only hydrate it. If <code>false</code> (default), the component will                                                   be rendered from scratch and appended to <code>containerEl</code>.</td>
</tr>
</tbody>
</${o}></div>
<p><strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-keyword">import</span> \{ <span class="hljs-title class_">Component</span>, <span class="hljs-title class_">Model</span> \} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;rasti&#x27;</span>;

<span class="hljs-keyword">const</span> <span class="hljs-title class_">Button</span> = <span class="hljs-title class_">Component</span>.<span class="hljs-property">create</span><span class="hljs-string">\`
    &lt;button class=&quot;<span class="hljs-subst">\$\{(\{ props \}) =&gt; props.className\}</span>&quot;&gt;
        <span class="hljs-subst">\$\{(\{ props \}) =&gt; props.label\}</span>
    &lt;/button&gt;
\`</span>;

<span class="hljs-comment">// Normal mount: render and append to DOM.</span>
<span class="hljs-keyword">const</span> button = <span class="hljs-title class_">Button</span>.<span class="hljs-title function_">mount</span>(\{
    <span class="hljs-attr">label</span>: <span class="hljs-string">&#x27;Click me&#x27;</span>
\}, <span class="hljs-variable language_">document</span>.<span class="hljs-property">body</span>);

<span class="hljs-comment">// Create without mounting (mount later).</span>
<span class="hljs-keyword">const</span> button2 = <span class="hljs-title class_">Button</span>.<span class="hljs-title function_">mount</span>(\{ className : <span class="hljs-string">&#x27;secondary&#x27;</span>, label : <span class="hljs-string">&#x27;Save&#x27;</span> \});
<span class="hljs-comment">// Later, render and append it to the DOM.</span>
<span class="hljs-variable language_">document</span>.<span class="hljs-property">body</span>.<span class="hljs-title function_">appendChild</span>(button2.<span class="hljs-title function_">render</span>().<span class="hljs-property">el</span>);

<span class="hljs-comment">// Hydration mode: hydrate existing server-rendered HTML</span>
<span class="hljs-comment">// Assuming document.body already contains the HTML structure of the button.</span>
<span class="hljs-keyword">const</span> hydratedButton = <span class="hljs-title class_">Button</span>.<span class="hljs-title function_">mount</span>(\{
    className : <span class="hljs-string">&#x27;primary&#x27;</span>,
    label : <span class="hljs-string">&#x27;Click me&#x27;</span>
\}, <span class="hljs-variable language_">document</span>.<span class="hljs-property">body</span>, <span class="hljs-literal">true</span>);</code></pre></${i}>
<p><a name="module_component_create" id="module_component_create" class="anchor"></a></p>
<h3 id="componentcreatestrings-expressions-⇒-c125c">Component.create(strings, …expressions) ⇒ <code>Component</code></h3>
<p>Takes a template function, or a tagged template string, and returns a new <code>Component</code> class. Both are sugar for defining the component's <a href="#module_component__template">template</a> method. A component with methods, state or several hooks reads better as a subclass that defines <code>template()</code> itself; <code>create</code> suits presentational components.</p>
<ul>
<li><strong>Template function</strong>: the function is used as <code>template()</code> itself, so it re-runs on
every render and interpolates plain values. It is called with the component as its
argument, so an arrow function destructures what it uses, and a <code>function</code> reads <code>this</code>.
It returns a partial, or a component to contain.</li>
</ul>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">const</span> <span class="hljs-title class_">Button</span> = <span class="hljs-title class_">Component</span>.<span class="hljs-title function_">create</span>(<span class="hljs-function">(<span class="hljs-params">\{ props, html \}</span>) =&gt;</span> html\`<span class="language-xml">
      <span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;</span></span></span><span class="hljs-subst">\$\{props.className\}</span><span class="language-xml"><span class="hljs-tag"><span class="hljs-string">&quot;</span>&gt;</span>
          </span><span class="hljs-subst">\$\{props.renderChildren()\}</span><span class="language-xml">
      <span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span>
  \`</span>);</code></pre></${i}>
<ul>
<li><strong>Tagged template</strong>: the template becomes the component's root partial, and its outer
element becomes <code>this.el</code>. Its interpolations are defined once, with the declaration, so
anything dynamic must be a function: it is called on every render, bound to the
component and receiving it as its argument. That pays off in a few specific cases. A
function that returns <code>null</code>, <code>undefined</code>, <code>false</code> or an empty string renders nothing.</li>
</ul>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">const</span> <span class="hljs-title class_">Row</span> = <span class="hljs-title class_">Component</span>.<span class="hljs-property">create</span><span class="hljs-string">\`
      &lt;tr class=&quot;<span class="hljs-subst">\$\{(\{ props \}) =&gt; props.selected ? <span class="hljs-string">&#x27;selected&#x27;</span> : <span class="hljs-string">&#x27;&#x27;</span>\}</span>&quot;&gt;
          &lt;td&gt;<span class="hljs-subst">\$\{(\{ model \}) =&gt; model.label\}</span>&lt;/td&gt;
          &lt;td&gt;&lt;a onClick=<span class="hljs-subst">\$\{<span class="hljs-keyword">function</span>() \{ <span class="hljs-variable language_">this</span>.props.handleRemove(<span class="hljs-variable language_">this</span>.model); \}\}</span>&gt;Remove&lt;/a&gt;&lt;/td&gt;
      &lt;/tr&gt;
  \`</span>;</code></pre></${i}>
<ul>
<li><strong>Attributes</strong>: a quoted value that is a function is called and its result used; an
unquoted one is passed as it is. A boolean decides whether the attribute is present.</li>
</ul>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">const</span> <span class="hljs-title class_">Input</span> = <span class="hljs-title class_">Component</span>.<span class="hljs-title function_">create</span>(<span class="hljs-function">(<span class="hljs-params">\{ props, html \}</span>) =&gt;</span> html\`<span class="language-xml">
      <span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">type</span>=<span class="hljs-string">&quot;text&quot;</span> <span class="hljs-attr">disabled</span>=<span class="hljs-string">&quot;</span></span></span><span class="hljs-subst">\$\{props.disabled\}</span><span class="language-xml"><span class="hljs-tag"><span class="hljs-string">&quot;</span> /&gt;</span>
  \`</span>);</code></pre></${i}>
<ul>
<li><strong>Event handlers</strong>: camel-cased <code>on*</code> attributes bind a function, or a string naming a
method of the component. The handler runs with <code>this</code> bound to the component and
receives <code>(event, component, matched)</code>, <code>matched</code> being the element that carries the
attribute. Handlers are not bound to the elements: one listener per event type is
delegated to the component's root element and looks the handler up on each event, so a
handler created anew on every render touches no DOM. On a component tag, an attribute
is an option for the child, not a listener: name callback props <code>handle*</code>, since
lifecycle hook names such as <code>onChange</code> are options the component takes for itself.</li>
</ul>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">const</span> <span class="hljs-title class_">Counter</span> = <span class="hljs-title class_">Component</span>.<span class="hljs-title function_">create</span>(<span class="hljs-function">(<span class="hljs-params">\{ model, html \}</span>) =&gt;</span> html\`<span class="language-xml">
      <span class="hljs-tag">&lt;<span class="hljs-name">div</span>&gt;</span>
          <span class="hljs-tag">&lt;<span class="hljs-name">span</span>&gt;</span></span><span class="hljs-subst">\$\{model.count\}</span><span class="language-xml"><span class="hljs-tag">&lt;/<span class="hljs-name">span</span>&gt;</span>
          <span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">onClick</span>=</span></span><span class="hljs-subst">\$\{() =&gt; model.count++\}</span><span class="language-xml"><span class="hljs-tag">&gt;</span>+<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span>
          <span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">onClick</span>=<span class="hljs-string">&quot;reset&quot;</span>&gt;</span>Reset<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span>
      <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
  \`</span>).<span class="hljs-title function_">extend</span>(\{
      <span class="hljs-title function_">reset</span>(<span class="hljs-params"></span>) \{
          <span class="hljs-variable language_">this</span>.<span class="hljs-property">model</span>.<span class="hljs-property">count</span> = <span class="hljs-number">0</span>;
      \}
  \});</code></pre></${i}>
<p>If you need custom delegation (e.g., <code>\{'click .selector': 'handler'\}</code>),
  you may override the <code>events</code> property as described in <a href="#module_view__delegateevents">View.delegateEvents</a>.</p>
<ul>
<li><strong>Child components</strong> are written as tags: attributes become props, and the content
between the tags becomes <code>props.renderChildren</code>. In a list, give each one a <code>key</code>, so it
is reused and moved instead of built again on every update.</li>
</ul>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">const</span> <span class="hljs-title class_">Navigation</span> = <span class="hljs-title class_">Component</span>.<span class="hljs-title function_">create</span>(<span class="hljs-function">(<span class="hljs-params">\{ props, html \}</span>) =&gt;</span> html\`<span class="language-xml">
      <span class="hljs-tag">&lt;<span class="hljs-name">nav</span>&gt;</span>
          </span><span class="hljs-subst">\$\{props.items.map(item =&gt; html\`<span class="language-xml">
              &lt;</span><span class="hljs-subst">\$\{Button\}</span><span class="language-xml"> key=&quot;</span><span class="hljs-subst">\$\{item.id\}</span><span class="language-xml">&quot; className=&quot;nav&quot;&gt;</span><span class="hljs-subst">\$\{item.label\}</span><span class="language-xml">&lt;/</span><span class="hljs-subst">\$\{Button\}</span><span class="language-xml">&gt;
          \`</span>)\}</span><span class="language-xml">
      <span class="hljs-tag">&lt;/<span class="hljs-name">nav</span>&gt;</span>
  \`</span>);</code></pre></${i}>
<ul>
<li><strong>Containers</strong>: a template that is a single component makes the component a
<b>container</b>: <code>this.el</code> is the child's element, with no wrapper around it.</li>
</ul>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">const</span> <span class="hljs-title class_">ButtonOk</span> = <span class="hljs-title class_">Component</span>.<span class="hljs-property">create</span><span class="hljs-string">\`
      &lt;<span class="hljs-subst">\$\{Button\}</span> className=&quot;ok&quot;&gt;Ok&lt;/<span class="hljs-subst">\$\{Button\}</span>&gt;
  \`</span>;
  <span class="hljs-keyword">const</span> <span class="hljs-title class_">ButtonCancel</span> = <span class="hljs-title class_">Component</span>.<span class="hljs-title function_">create</span>(<span class="hljs-function">(<span class="hljs-params">\{ html \}</span>) =&gt;</span> html\`<span class="language-xml">
      &lt;</span><span class="hljs-subst">\$\{Button\}</span><span class="language-xml"> className=&quot;cancel&quot;&gt;Cancel&lt;/</span><span class="hljs-subst">\$\{Button\}</span><span class="language-xml">&gt;
  \`</span>);</code></pre></${i}>
<p>The function may also return a component it builds (<code>Button.mount(options)</code>), which is
  then built on every render (see <a href="#module_component__render">render</a>).</p>
<ul>
<li><strong>Called on a subclass</strong>, the new component extends it, so the template can use its methods.</li>
</ul>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">class</span> <span class="hljs-title class_">ListBase</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Component</span> \{
      <span class="hljs-title function_">renderItems</span>(<span class="hljs-params"></span>) \{
          <span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.<span class="hljs-property">props</span>.<span class="hljs-property">items</span>.<span class="hljs-title function_">map</span>(<span class="hljs-function"><span class="hljs-params">item</span> =&gt;</span> <span class="hljs-variable language_">this</span>.html\`<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">li</span>&gt;</span></span><span class="hljs-subst">\$\{item\}</span><span class="language-xml"><span class="hljs-tag">&lt;/<span class="hljs-name">li</span>&gt;</span>\`</span>);
      \}
  \}
  <span class="hljs-keyword">const</span> <span class="hljs-title class_">List</span> = <span class="hljs-title class_">ListBase</span>.<span class="hljs-property">create</span><span class="hljs-string">\`
      &lt;ul&gt;<span class="hljs-subst">\$\{(<span class="hljs-variable language_">self</span>) =&gt; <span class="hljs-variable language_">self</span>.renderItems()\}</span>&lt;/ul&gt;
  \`</span>;</code></pre></${i}>
<p><strong>Kind</strong>: static method of <a href="#module_component"><code>Component</code></a><br />
<strong>Returns</strong>: <code>Component</code> - The newly created component class.  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>strings</td>
<td><code>function</code> | <code>string</code></td>
<td>A template function that returns a partial or a child component, or a tagged template string for the component.</td>
</tr>
<tr>
<td>…expressions</td>
<td><code>\\*</code></td>
<td>The expressions to be interpolated within the template.</td>
</tr>
</tbody>
</${o}></div>
<p><a name="module_emitter" id="module_emitter" class="anchor"></a></p>
<h2 id="emitter">Emitter</h2>
<p><code>Emitter</code> is a class that provides an easy way to implement the observer pattern 
in your applications.<br />
It can be extended to create new classes that have the ability to emit and bind custom named events.<br />
Emitter is used by <code>Model</code> and <code>View</code> classes, which inherit from it to implement 
event-driven functionality.</p>
<h2 id="inverse-of-control-pattern">Inverse of Control Pattern</h2>
<p>The Emitter class includes "inverse of control" methods (<code>listenTo</code>, <code>listenToOnce</code>, <code>stopListening</code>) 
that allow an object to manage its own listening relationships. Instead of:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-comment">// Traditional approach - harder to clean up</span>
otherObject.<span class="hljs-title function_">on</span>(<span class="hljs-string">&#x27;change&#x27;</span>, <span class="hljs-variable language_">this</span>.<span class="hljs-property">myHandler</span>);
otherObject.<span class="hljs-title function_">on</span>(<span class="hljs-string">&#x27;destroy&#x27;</span>, <span class="hljs-variable language_">this</span>.<span class="hljs-property">cleanup</span>);
<span class="hljs-comment">// Later you need to remember to clean up each listener</span>
otherObject.<span class="hljs-title function_">off</span>(<span class="hljs-string">&#x27;change&#x27;</span>, <span class="hljs-variable language_">this</span>.<span class="hljs-property">myHandler</span>);
otherObject.<span class="hljs-title function_">off</span>(<span class="hljs-string">&#x27;destroy&#x27;</span>, <span class="hljs-variable language_">this</span>.<span class="hljs-property">cleanup</span>);</code></pre></${i}>
<p>You can use:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-comment">// Inverse of control - easier cleanup</span>
<span class="hljs-variable language_">this</span>.<span class="hljs-title function_">listenTo</span>(otherObject, <span class="hljs-string">&#x27;change&#x27;</span>, <span class="hljs-variable language_">this</span>.<span class="hljs-property">myHandler</span>);
<span class="hljs-variable language_">this</span>.<span class="hljs-title function_">listenTo</span>(otherObject, <span class="hljs-string">&#x27;destroy&#x27;</span>, <span class="hljs-variable language_">this</span>.<span class="hljs-property">cleanup</span>);
<span class="hljs-comment">// Later, clean up ALL listeners at once</span>
<span class="hljs-variable language_">this</span>.<span class="hljs-title function_">stopListening</span>(); <span class="hljs-comment">// Removes all listening relationships</span></code></pre></${i}>
<p>This pattern is particularly useful for preventing memory leaks and simplifying cleanup
in component lifecycle management.</p>
<p><strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-keyword">import</span> \{ <span class="hljs-title class_">Emitter</span> \} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;rasti&#x27;</span>;
<span class="hljs-comment">// Custom cart</span>
<span class="hljs-keyword">class</span> <span class="hljs-title class_">ShoppingCart</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Emitter</span> \{
    <span class="hljs-title function_">constructor</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-variable language_">super</span>();
        <span class="hljs-variable language_">this</span>.<span class="hljs-property">items</span> = [];
    \}

    <span class="hljs-title function_">addItem</span>(<span class="hljs-params">item</span>) \{
        <span class="hljs-variable language_">this</span>.<span class="hljs-property">items</span>.<span class="hljs-title function_">push</span>(item);
        <span class="hljs-comment">// Emit a custom event called \`itemAdded\`.</span>
        <span class="hljs-comment">// Pass the added item as an argument to the event listener.</span>
        <span class="hljs-variable language_">this</span>.<span class="hljs-title function_">emit</span>(<span class="hljs-string">&#x27;itemAdded&#x27;</span>, item);
    \}
\}
<span class="hljs-comment">// Create an instance of ShoppingCart and Logger</span>
<span class="hljs-keyword">const</span> cart = <span class="hljs-keyword">new</span> <span class="hljs-title class_">ShoppingCart</span>();
<span class="hljs-comment">// Listen to the \`itemAdded\` event and log the added item using the logger.</span>
cart.<span class="hljs-title function_">on</span>(<span class="hljs-string">&#x27;itemAdded&#x27;</span>, <span class="hljs-function">(<span class="hljs-params">item</span>) =&gt;</span> \{
    <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-string">\`Item added to cart: <span class="hljs-subst">\$\{item.name\}</span> - Price: \$<span class="hljs-subst">\$\{item.price\}</span>\`</span>);
\});
<span class="hljs-comment">// Simulate adding items to the cart</span>
<span class="hljs-keyword">const</span> item1 = \{ name : <span class="hljs-string">&#x27;Smartphone&#x27;</span>, price : <span class="hljs-number">1000</span> \};
<span class="hljs-keyword">const</span> item2 = \{ name : <span class="hljs-string">&#x27;Headphones&#x27;</span>, price : <span class="hljs-number">150</span> \};

cart.<span class="hljs-title function_">addItem</span>(item1); <span class="hljs-comment">// Output: &quot;Item added to cart: Smartphone - Price: \$1000&quot;</span>
cart.<span class="hljs-title function_">addItem</span>(item2); <span class="hljs-comment">// Output: &quot;Item added to cart: Headphones - Price: \$150&quot;</span></code></pre></${i}>
<ul>
<li><a href="#module_emitter">Emitter</a><ul>
<li><a href="#module_emitter__on">.on(type, listener)</a> ⇒ <code>function</code></li>
<li><a href="#module_emitter__once">.once(type, listener)</a> ⇒ <code>function</code></li>
<li><a href="#module_emitter__off">.off([type], [listener])</a></li>
<li><a href="#module_emitter__emit">.emit(type, […args])</a></li>
<li><a href="#module_emitter__listento">.listenTo(emitter, type, listener)</a> ⇒ <code>function</code></li>
<li><a href="#module_emitter__listentoonce">.listenToOnce(emitter, type, listener)</a> ⇒ <code>function</code></li>
<li><a href="#module_emitter__stoplistening">.stopListening([emitter], [type], [listener])</a></li></ul></li>
</ul>
<p><a name="module_emitter__on" id="module_emitter__on" class="anchor"></a></p>
<h3 id="emitterontype-listener-⇒-c135c">emitter.on(type, listener) ⇒ <code>function</code></h3>
<p>Adds event listener.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_emitter"><code>Emitter</code></a><br />
<strong>Returns</strong>: <code>function</code> - A function to remove the listener.  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>type</td>
<td><code>string</code></td>
<td>Type of the event (e.g. <code>change</code>).</td>
</tr>
<tr>
<td>listener</td>
<td><code>function</code></td>
<td>Callback function to be called when the event is emitted.</td>
</tr>
</tbody>
</${o}></div>
<p><strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-comment">// Re render when model changes.</span>
<span class="hljs-variable language_">this</span>.<span class="hljs-property">model</span>.<span class="hljs-title function_">on</span>(<span class="hljs-string">&#x27;change&#x27;</span>, <span class="hljs-variable language_">this</span>.<span class="hljs-property">render</span>.<span class="hljs-title function_">bind</span>(<span class="hljs-variable language_">this</span>));</code></pre></${i}>
<p><a name="module_emitter__once" id="module_emitter__once" class="anchor"></a></p>
<h3 id="emitteroncetype-listener-⇒-c140c">emitter.once(type, listener) ⇒ <code>function</code></h3>
<p>Adds event listener that executes once.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_emitter"><code>Emitter</code></a><br />
<strong>Returns</strong>: <code>function</code> - A function to remove the listener.  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>type</td>
<td><code>string</code></td>
<td>Type of the event (e.g. <code>change</code>).</td>
</tr>
<tr>
<td>listener</td>
<td><code>function</code></td>
<td>Callback function to be called when the event is emitted.</td>
</tr>
</tbody>
</${o}></div>
<p><strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-comment">// Log a message once when model changes.</span>
<span class="hljs-variable language_">this</span>.<span class="hljs-property">model</span>.<span class="hljs-title function_">once</span>(<span class="hljs-string">&#x27;change&#x27;</span>, <span class="hljs-function">() =&gt;</span> <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-string">&#x27;This will happen once&#x27;</span>));</code></pre></${i}>
<p><a name="module_emitter__off" id="module_emitter__off" class="anchor"></a></p>
<h3 id="emitterofftype-listener">emitter.off([type], [listener])</h3>
<p>Removes event listeners with flexible parameter combinations.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_emitter"><code>Emitter</code></a>  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>[type]</td>
<td><code>string</code></td>
<td>Type of the event (e.g. <code>change</code>). If not provided, removes ALL listeners from this emitter.</td>
</tr>
<tr>
<td>[listener]</td>
<td><code>function</code></td>
<td>Specific callback function to remove. If it was added more than once, only its oldest registration is removed. If not provided, removes all listeners for the specified type. <strong>Behavior based on parameters:</strong> - <code>off()</code> - Removes ALL listeners from this emitter - <code>off(type)</code> - Removes all listeners for the specified event type - <code>off(type, listener)</code> - Removes one registration of the listener for the specified event type</td>
</tr>
</tbody>
</${o}></div>
<p><strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-comment">// Remove all listeners from this emitter</span>
<span class="hljs-variable language_">this</span>.<span class="hljs-property">model</span>.<span class="hljs-title function_">off</span>();</code></pre></${i}>
<p><strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-comment">// Remove all &#x27;change&#x27; event listeners</span>
<span class="hljs-variable language_">this</span>.<span class="hljs-property">model</span>.<span class="hljs-title function_">off</span>(<span class="hljs-string">&#x27;change&#x27;</span>);</code></pre></${i}>
<p><strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-comment">// Remove specific listener for &#x27;change&#x27; events</span>
<span class="hljs-keyword">const</span> <span class="hljs-title function_">myListener</span> = (<span class="hljs-params"></span>) =&gt; <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-string">&#x27;changed&#x27;</span>);
<span class="hljs-variable language_">this</span>.<span class="hljs-property">model</span>.<span class="hljs-title function_">on</span>(<span class="hljs-string">&#x27;change&#x27;</span>, myListener);
<span class="hljs-variable language_">this</span>.<span class="hljs-property">model</span>.<span class="hljs-title function_">off</span>(<span class="hljs-string">&#x27;change&#x27;</span>, myListener);</code></pre></${i}>
<p><a name="module_emitter__emit" id="module_emitter__emit" class="anchor"></a></p>
<h3 id="emitteremittype-args">emitter.emit(type, […args])</h3>
<p>Emits event of specified type. Listeners will receive specified arguments.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_emitter"><code>Emitter</code></a>  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>type</td>
<td><code>string</code></td>
<td>Type of the event (e.g. <code>change</code>).</td>
</tr>
<tr>
<td>[…args]</td>
<td><code>any</code></td>
<td>Optional arguments to be passed to listeners.</td>
</tr>
</tbody>
</${o}></div>
<p><strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-comment">// Emit validation error event with no arguments</span>
<span class="hljs-variable language_">this</span>.<span class="hljs-title function_">emit</span>(<span class="hljs-string">&#x27;invalid&#x27;</span>);</code></pre></${i}>
<p><strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-comment">// Emit change event with data</span>
<span class="hljs-variable language_">this</span>.<span class="hljs-title function_">emit</span>(<span class="hljs-string">&#x27;change&#x27;</span>, \{ field : <span class="hljs-string">&#x27;name&#x27;</span>, value : <span class="hljs-string">&#x27;John&#x27;</span> \});</code></pre></${i}>
<p><a name="module_emitter__listento" id="module_emitter__listento" class="anchor"></a></p>
<h3 id="emitterlistentoemitter-type-listener-⇒-c151c">emitter.listenTo(emitter, type, listener) ⇒ <code>function</code></h3>
<p>Listen to an event of another emitter (Inverse of Control pattern).</p>
<p>This method allows this object to manage its own listening relationships,
making cleanup easier and preventing memory leaks. Instead of calling
<code>otherEmitter.on()</code>, you call <code>this.listenTo(otherEmitter, ...)</code> which
allows this object to track and clean up all its listeners at once.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_emitter"><code>Emitter</code></a><br />
<strong>Returns</strong>: <code>function</code> - A function to stop listening to the event.  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>emitter</td>
<td><code>Emitter</code></td>
<td>The emitter to listen to.</td>
</tr>
<tr>
<td>type</td>
<td><code>string</code></td>
<td>The type of the event to listen to.</td>
</tr>
<tr>
<td>listener</td>
<td><code>function</code></td>
<td>The listener to call when the event is emitted.</td>
</tr>
</tbody>
</${o}></div>
<p><strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-comment">// Instead of: otherModel.on(&#x27;change&#x27;, this.render.bind(this));</span>
<span class="hljs-comment">// Use: this.listenTo(otherModel, &#x27;change&#x27;, this.render.bind(this));</span>
<span class="hljs-comment">// This way you can later call this.stopListening() to clean up all listeners</span></code></pre></${i}>
<p><a name="module_emitter__listentoonce" id="module_emitter__listentoonce" class="anchor"></a></p>
<h3 id="emitterlistentoonceemitter-type-listener-⇒-c157c">emitter.listenToOnce(emitter, type, listener) ⇒ <code>function</code></h3>
<p>Listen to an event of another emitter and remove the listener after it is called (Inverse of Control pattern).</p>
<p>Similar to <code>listenTo()</code> but automatically removes the listener after the first execution,
like <code>once()</code> but with the inverse of control benefits for cleanup management.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_emitter"><code>Emitter</code></a><br />
<strong>Returns</strong>: <code>function</code> - A function to stop listening to the event.  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>emitter</td>
<td><code>Emitter</code></td>
<td>The emitter to listen to.</td>
</tr>
<tr>
<td>type</td>
<td><code>string</code></td>
<td>The type of the event to listen to.</td>
</tr>
<tr>
<td>listener</td>
<td><code>function</code></td>
<td>The listener to call when the event is emitted.</td>
</tr>
</tbody>
</${o}></div>
<p><strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-comment">// Listen once to another emitter&#x27;s initialization event</span>
<span class="hljs-variable language_">this</span>.<span class="hljs-title function_">listenToOnce</span>(otherModel, <span class="hljs-string">&#x27;initialized&#x27;</span>, <span class="hljs-function">() =&gt;</span> \{
    <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-string">&#x27;Other model initialized&#x27;</span>);
\});</code></pre></${i}>
<p><a name="module_emitter__stoplistening" id="module_emitter__stoplistening" class="anchor"></a></p>
<h3 id="emitterstoplisteningemitter-type-listener">emitter.stopListening([emitter], [type], [listener])</h3>
<p>Stop listening to events from other emitters (Inverse of Control pattern).</p>
<p>This method provides flexible cleanup of listening relationships established with <code>listenTo()</code>.
All parameters are optional, allowing different levels of cleanup granularity.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_emitter"><code>Emitter</code></a>  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>[emitter]</td>
<td><code>Emitter</code></td>
<td>The emitter to stop listening to. If not provided, stops listening to ALL emitters.</td>
</tr>
<tr>
<td>[type]</td>
<td><code>string</code></td>
<td>The type of event to stop listening to. If not provided, stops listening to all event types from the specified emitter.</td>
</tr>
<tr>
<td>[listener]</td>
<td><code>function</code></td>
<td>The specific listener to remove. If it was registered more than once, only one relationship is stopped. If not provided, removes all listeners for the specified event type from the specified emitter. <strong>Behavior based on parameters:</strong> - <code>stopListening()</code> - Stops listening to ALL events from ALL emitters - <code>stopListening(emitter)</code> - Stops listening to all events from the specified emitter - <code>stopListening(emitter, type)</code> - Stops listening to the specified event type from the specified emitter - <code>stopListening(emitter, type, listener)</code> - Stops one relationship of the specific listener for the specific event from the specific emitter</td>
</tr>
</tbody>
</${o}></div>
<p><strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-comment">// Stop listening to all events from all emitters (complete cleanup)</span>
<span class="hljs-variable language_">this</span>.<span class="hljs-title function_">stopListening</span>();</code></pre></${i}>
<p><strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-comment">// Stop listening to all events from a specific emitter</span>
<span class="hljs-variable language_">this</span>.<span class="hljs-title function_">stopListening</span>(otherModel);</code></pre></${i}>
<p><strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-comment">// Stop listening to &#x27;change&#x27; events from a specific emitter</span>
<span class="hljs-variable language_">this</span>.<span class="hljs-title function_">stopListening</span>(otherModel, <span class="hljs-string">&#x27;change&#x27;</span>);</code></pre></${i}>
<p><strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-comment">// Stop listening to a specific listener</span>
<span class="hljs-keyword">const</span> <span class="hljs-title function_">myListener</span> = (<span class="hljs-params"></span>) =&gt; <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-string">&#x27;changed&#x27;</span>);
<span class="hljs-variable language_">this</span>.<span class="hljs-title function_">listenTo</span>(otherModel, <span class="hljs-string">&#x27;change&#x27;</span>, myListener);
<span class="hljs-variable language_">this</span>.<span class="hljs-title function_">stopListening</span>(otherModel, <span class="hljs-string">&#x27;change&#x27;</span>, myListener);</code></pre></${i}>
<p><a name="module_model" id="module_model" class="anchor"></a></p>
<h2 id="model-⇐-c167c">Model ⇐ <code>Emitter</code></h2>
<ul>
<li>Orchestrates data and business logic.</li>
<li>Emits events when data changes.</li>
</ul>
<p>A <code>Model</code> manages an internal table of data attributes and triggers change events when any of its data is modified.<br />
Models may handle syncing data with a persistence layer. To design your models, create atomic, reusable objects 
that contain all the necessary functions for manipulating their specific data.<br />
Models should be easily passed throughout your app and used anywhere the corresponding data is needed.</p>
<h2 id="construction-flow">Construction Flow</h2>
<ol>
<li><code>preinitialize()</code> is called with all constructor arguments</li>
<li><code>this.defaults</code> are resolved (if function, it's called and bound to the model)</li>
<li><code>parse()</code> is called with all constructor arguments to process the data</li>
<li><code>this.attributes</code> is built by merging defaults and parsed data</li>
<li>Getters/setters are generated for each attribute to emit change events</li>
</ol>
<p><strong>Extends</strong>: <code>Emitter</code>  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>[attributes]</td>
<td><code>object</code></td>
<td><code>\{\}</code></td>
<td>Primary data object containing model attributes</td>
</tr>
<tr>
<td>[…args]</td>
<td><code>\\*</code></td>
<td></td>
<td>Additional arguments passed to <code>preinitialize</code> and <code>parse</code> methods</td>
</tr>
</tbody>
</${o}></div>
<p><strong>Properties</strong></p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>defaults</td>
<td><code>object</code> | <code>function</code></td>
<td>Default attributes for the model. If a function, it's called bound to the model instance to get defaults.</td>
</tr>
<tr>
<td>previous</td>
<td><code>object</code></td>
<td>Object containing previous attributes when a change occurs.</td>
</tr>
</tbody>
</${o}></div>
<p><strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-keyword">import</span> \{ <span class="hljs-title class_">Model</span> \} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;rasti&#x27;</span>;

<span class="hljs-comment">// User model</span>
<span class="hljs-keyword">class</span> <span class="hljs-title class_">User</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Model</span> \{
    <span class="hljs-title function_">preinitialize</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-variable language_">this</span>.<span class="hljs-property">defaults</span> = \{ name : <span class="hljs-string">&#x27;&#x27;</span>, email : <span class="hljs-string">&#x27;&#x27;</span>, role : <span class="hljs-string">&#x27;user&#x27;</span> \};
    \}
\}
<span class="hljs-comment">// Order model with nested User and custom methods</span>
<span class="hljs-keyword">class</span> <span class="hljs-title class_">Order</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Model</span> \{
    <span class="hljs-title function_">preinitialize</span>(<span class="hljs-params">attributes, options = \{\}</span>) \{
        <span class="hljs-variable language_">this</span>.<span class="hljs-property">defaults</span> = \{
            id : <span class="hljs-literal">null</span>,
            total : <span class="hljs-number">0</span>,
            status : <span class="hljs-string">&#x27;pending&#x27;</span>,
            user : <span class="hljs-literal">null</span>
        \};

        <span class="hljs-variable language_">this</span>.<span class="hljs-property">apiUrl</span> = options.<span class="hljs-property">apiUrl</span> || <span class="hljs-string">&#x27;/api/orders&#x27;</span>;
    \}

    <span class="hljs-title function_">parse</span>(<span class="hljs-params">data, options = \{\}</span>) \{
        <span class="hljs-keyword">const</span> parsed = \{ ...data \};

        <span class="hljs-comment">// Convert user object to User model instance</span>
        <span class="hljs-keyword">if</span> (data.<span class="hljs-property">user</span> &amp;&amp; !(data.<span class="hljs-property">user</span> <span class="hljs-keyword">instanceof</span> <span class="hljs-title class_">User</span>)) \{
            parsed.<span class="hljs-property">user</span> = <span class="hljs-keyword">new</span> <span class="hljs-title class_">User</span>(data.<span class="hljs-property">user</span>);
        \}

        <span class="hljs-keyword">return</span> parsed;
    \}

    <span class="hljs-title function_">toJSON</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-keyword">const</span> result = \{\};
        <span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> [key, value] <span class="hljs-keyword">of</span> <span class="hljs-title class_">Object</span>.<span class="hljs-title function_">entries</span>(<span class="hljs-variable language_">this</span>.<span class="hljs-property">attributes</span>)) \{
            <span class="hljs-keyword">if</span> (value <span class="hljs-keyword">instanceof</span> <span class="hljs-title class_">Model</span>) \{
                result[key] = value.<span class="hljs-title function_">toJSON</span>();
            \} <span class="hljs-keyword">else</span> \{
                result[key] = value;
            \}
        \}
        <span class="hljs-keyword">return</span> result;
    \}

    <span class="hljs-keyword">async</span> <span class="hljs-title function_">fetch</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-keyword">try</span> \{
            <span class="hljs-keyword">const</span> response = <span class="hljs-keyword">await</span> <span class="hljs-title function_">fetch</span>(<span class="hljs-string">\`<span class="hljs-subst">\$\{<span class="hljs-variable language_">this</span>.apiUrl\}</span>/<span class="hljs-subst">\$\{<span class="hljs-variable language_">this</span>.id\}</span>\`</span>);
            <span class="hljs-keyword">const</span> data = <span class="hljs-keyword">await</span> response.<span class="hljs-title function_">json</span>();

            <span class="hljs-comment">// Parse the fetched data and update model</span>
            <span class="hljs-keyword">const</span> parsed = <span class="hljs-variable language_">this</span>.<span class="hljs-title function_">parse</span>(data);
            <span class="hljs-variable language_">this</span>.<span class="hljs-title function_">set</span>(parsed, \{ source : <span class="hljs-string">&#x27;fetch&#x27;</span> \});

            <span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>;
        \} <span class="hljs-keyword">catch</span> (error) \{
            <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">error</span>(<span class="hljs-string">&#x27;Failed to fetch order:&#x27;</span>, error);
            <span class="hljs-keyword">throw</span> error;
        \}
    \}
\}

<span class="hljs-comment">// Create order with nested user data</span>
<span class="hljs-keyword">const</span> order = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Order</span>(\{
    id : <span class="hljs-number">123</span>,
    total : <span class="hljs-number">99.99</span>,
    user : \{ name : <span class="hljs-string">&#x27;Alice&#x27;</span>, email : <span class="hljs-string">&#x27;alice@example.com&#x27;</span> \}
\});

<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(order.<span class="hljs-property">user</span> <span class="hljs-keyword">instanceof</span> <span class="hljs-title class_">User</span>); <span class="hljs-comment">// true</span>
<span class="hljs-comment">// Serialize with nested models</span>
<span class="hljs-keyword">const</span> json = order.<span class="hljs-title function_">toJSON</span>();
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(json); <span class="hljs-comment">// \{ id: 123, total: 99.99, status: &#x27;pending&#x27;, user: \{ name: &#x27;Alice&#x27;, email: &#x27;alice@example.com&#x27;, role: &#x27;user&#x27; \} \}</span>

<span class="hljs-comment">// Listen to fetch updates</span>
order.<span class="hljs-title function_">on</span>(<span class="hljs-string">&#x27;change&#x27;</span>, <span class="hljs-function">(<span class="hljs-params">model, changed, options</span>) =&gt;</span> \{
    <span class="hljs-keyword">if</span> (options?.<span class="hljs-property">source</span> === <span class="hljs-string">&#x27;fetch&#x27;</span>) \{
        <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-string">&#x27;Order updated from server:&#x27;</span>, changed);
    \}
\});

<span class="hljs-comment">// Fetch latest data from server</span>
<span class="hljs-keyword">await</span> order.<span class="hljs-title function_">fetch</span>();</code></pre></${i}>
<ul>
<li><a href="#module_model">Model</a> ⇐ <code>Emitter</code><ul>
<li><em>instance</em><ul>
<li><a href="#module_model__preinitialize">.preinitialize([attributes], […args])</a></li>
<li><a href="#module_model__defineattribute">.defineAttribute(key)</a></li>
<li><a href="#module_model__get">.get(key)</a> ⇒ <code>any</code></li>
<li><a href="#module_model__set">.set(key, [value], […args])</a> ⇒ <code>Model</code></li>
<li><a href="#module_model__parse">.parse([data], […args])</a> ⇒ <code>object</code></li>
<li><a href="#module_model__tojson">.toJSON()</a> ⇒ <code>object</code></li></ul></li>
<li><em>static</em><ul>
<li><a href="#module_model_attributeprefix">.attributePrefix</a> : <code>string</code></li></ul></li></ul></li>
</ul>
<p><a name="module_model__preinitialize" id="module_model__preinitialize" class="anchor"></a></p>
<h3 id="modelpreinitializeattributes-args">model.preinitialize([attributes], […args])</h3>
<p>Called before any instantiation logic runs for the Model.
Receives all constructor arguments, allowing for flexible initialization patterns.
Use this to set up <code>defaults</code>, configure the model, or handle custom constructor arguments.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_model"><code>Model</code></a>  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>[attributes]</td>
<td><code>object</code></td>
<td><code>\{\}</code></td>
<td>Primary data object containing model attributes</td>
</tr>
<tr>
<td>[…args]</td>
<td><code>\\*</code></td>
<td></td>
<td>Additional arguments passed from the constructor</td>
</tr>
</tbody>
</${o}></div>
<p><strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-keyword">class</span> <span class="hljs-title class_">User</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Model</span> \{
    <span class="hljs-title function_">preinitialize</span>(<span class="hljs-params">attributes, options = \{\}</span>) \{
        <span class="hljs-variable language_">this</span>.<span class="hljs-property">defaults</span> = \{ name : <span class="hljs-string">&#x27;&#x27;</span>, role : options.<span class="hljs-property">defaultRole</span> || <span class="hljs-string">&#x27;user&#x27;</span> \};
        <span class="hljs-variable language_">this</span>.<span class="hljs-property">apiEndpoint</span> = options.<span class="hljs-property">apiEndpoint</span> || <span class="hljs-string">&#x27;/users&#x27;</span>;
    \}
\}
<span class="hljs-keyword">const</span> user = <span class="hljs-keyword">new</span> <span class="hljs-title class_">User</span>(\{ name : <span class="hljs-string">&#x27;Alice&#x27;</span> \}, \{ defaultRole : <span class="hljs-string">&#x27;admin&#x27;</span>, apiEndpoint : <span class="hljs-string">&#x27;/api/users&#x27;</span> \});</code></pre></${i}>
<p><a name="module_model__defineattribute" id="module_model__defineattribute" class="anchor"></a></p>
<h3 id="modeldefineattributekey">model.defineAttribute(key)</h3>
<p>Generate getter/setter for the given attribute key to emit <code>change</code> events.
The property name uses <code>attributePrefix</code> + key (e.g., with prefix 'attr<em>', key 'name' becomes 'attr</em>name').
Called internally by the constructor for each key in <code>this.attributes</code>.
Override with an empty method if you don't want automatic getters/setters.</p>
<p>The accessors are generated once for each class and set of attributes, on a
prototype shared by every model holding them, so they are inherited rather than
own properties of the model. A class shares them for up to 256 sets; a model
holding any other set gets a prototype of its own.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_model"><code>Model</code></a>  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>key</td>
<td><code>string</code></td>
<td>Attribute key from <code>this.attributes</code></td>
</tr>
</tbody>
</${o}></div>
<p><strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-comment">// Custom prefix for all attributes</span>
<span class="hljs-keyword">class</span> <span class="hljs-title class_">PrefixedModel</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Model</span> \{
    <span class="hljs-keyword">static</span> attributePrefix = <span class="hljs-string">&#x27;attr_&#x27;</span>;
\}
<span class="hljs-keyword">const</span> model = <span class="hljs-keyword">new</span> <span class="hljs-title class_">PrefixedModel</span>(\{ <span class="hljs-attr">name</span>: <span class="hljs-string">&#x27;Alice&#x27;</span> \});
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(model.<span class="hljs-property">attr_name</span>); <span class="hljs-comment">// &#x27;Alice&#x27;</span>

<span class="hljs-comment">// Disable automatic getters/setters</span>
<span class="hljs-keyword">class</span> <span class="hljs-title class_">ManualModel</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Model</span> \{
    <span class="hljs-title function_">defineAttribute</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-comment">// Empty - no getters/setters generated</span>
    \}

    <span class="hljs-title function_">getName</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.<span class="hljs-title function_">get</span>(<span class="hljs-string">&#x27;name&#x27;</span>); <span class="hljs-comment">// Manual getter</span>
    \}
\}</code></pre></${i}>
<p><a name="module_model__get" id="module_model__get" class="anchor"></a></p>
<h3 id="modelgetkey-⇒-c187c">model.get(key) ⇒ <code>any</code></h3>
<p>Get an attribute from <code>this.attributes</code>.
This method is called internally by generated getters.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_model"><code>Model</code></a><br />
<strong>Returns</strong>: <code>any</code> - The attribute value.  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>key</td>
<td><code>string</code></td>
<td>Attribute key.</td>
</tr>
</tbody>
</${o}></div>
<p><a name="module_model__set" id="module_model__set" class="anchor"></a></p>
<h3 id="modelsetkey-value-args-⇒-c191c">model.set(key, [value], […args]) ⇒ <code>Model</code></h3>
<p>Set one or more attributes into <code>this.attributes</code> and emit change events.
Supports two call signatures: <code>set(key, value, ...args)</code> or <code>set(object, ...args)</code>.
Additional arguments are passed to change event listeners, enabling custom behavior.</p>
<p>A <code>set</code> called from a <code>change:attribute</code> listener joins the <code>change</code> event of the
<code>set</code> that triggered it: that event is emitted once, after every <code>change:attribute</code>,
with all the attributes changed in between and the arguments of the first <code>set</code>.
A <code>set</code> called from a <code>change</code> listener emits a <code>change</code> event of its own.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_model"><code>Model</code></a><br />
<strong>Returns</strong>: <code>Model</code> - This model instance for chaining<br />
<strong>Emits</strong>: <code>change Emitted when any attribute changes. Listeners receive \`(model, changedAttributes, ...event:args)\`</code>, <code>change:attribute Emitted for each changed attribute. Listeners receive \`(model, newValue, ...event:args)\`</code>  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>key</td>
<td><code>string</code> | <code>object</code></td>
<td>Attribute key (string) or object containing key-value pairs</td>
</tr>
<tr>
<td>[value]</td>
<td><code>\\*</code></td>
<td>Attribute value (when key is string)</td>
</tr>
<tr>
<td>[…args]</td>
<td><code>\\*</code></td>
<td>Additional arguments passed to event listeners</td>
</tr>
</tbody>
</${o}></div>
<p><strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-comment">// Basic usage</span>
model.<span class="hljs-title function_">set</span>(<span class="hljs-string">&#x27;name&#x27;</span>, <span class="hljs-string">&#x27;Alice&#x27;</span>);
model.<span class="hljs-title function_">set</span>(\{ name : <span class="hljs-string">&#x27;Alice&#x27;</span>, age : <span class="hljs-number">30</span> \});

<span class="hljs-comment">// With options for listeners</span>
model.<span class="hljs-title function_">set</span>(<span class="hljs-string">&#x27;name&#x27;</span>, <span class="hljs-string">&#x27;Bob&#x27;</span>, \{ silent : <span class="hljs-literal">false</span>, validate : <span class="hljs-literal">true</span> \});
model.<span class="hljs-title function_">on</span>(<span class="hljs-string">&#x27;change:name&#x27;</span>, <span class="hljs-function">(<span class="hljs-params">model, value, options</span>) =&gt;</span> \{
    <span class="hljs-keyword">if</span> (options?.<span class="hljs-property">validate</span>) \{
        <span class="hljs-comment">// Custom validation logic</span>
    \}
\});</code></pre></${i}>
<p><a name="module_model__parse" id="module_model__parse" class="anchor"></a></p>
<h3 id="modelparsedata-args-⇒-c200c">model.parse([data], […args]) ⇒ <code>object</code></h3>
<p>Transforms and validates data before it becomes model attributes.
Called during construction with all constructor arguments, allowing flexible data processing.
Override this method to transform incoming data, create nested models, or handle different data formats.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_model"><code>Model</code></a><br />
<strong>Returns</strong>: <code>object</code> - Processed data that will become the model's attributes  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>[data]</td>
<td><code>object</code></td>
<td><code>\{\}</code></td>
<td>Primary data object to be parsed into attributes</td>
</tr>
<tr>
<td>[…args]</td>
<td><code>\\*</code></td>
<td></td>
<td>Additional arguments from constructor, useful for parsing options</td>
</tr>
</tbody>
</${o}></div>
<p><strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-comment">// Transform nested objects into models</span>
<span class="hljs-keyword">class</span> <span class="hljs-title class_">User</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Model</span> \{\}
<span class="hljs-keyword">class</span> <span class="hljs-title class_">Order</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Model</span> \{
    <span class="hljs-title function_">parse</span>(<span class="hljs-params">data, options = \{\}</span>) \{
        <span class="hljs-comment">// Skip parsing if requested</span>
        <span class="hljs-keyword">if</span> (options.<span class="hljs-property">raw</span>) <span class="hljs-keyword">return</span> data;
        <span class="hljs-comment">// Transform user data into User model</span>
        <span class="hljs-keyword">const</span> parsed = \{ ...data \};
        <span class="hljs-keyword">if</span> (data.<span class="hljs-property">user</span> &amp;&amp; !(data.<span class="hljs-property">user</span> <span class="hljs-keyword">instanceof</span> <span class="hljs-title class_">User</span>)) \{
            parsed.<span class="hljs-property">user</span> = <span class="hljs-keyword">new</span> <span class="hljs-title class_">User</span>(data.<span class="hljs-property">user</span>);
        \}
        <span class="hljs-keyword">return</span> parsed;
    \}
\}

<span class="hljs-comment">// Usage with parsing options</span>
<span class="hljs-keyword">const</span> order1 = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Order</span>(\{ id : <span class="hljs-number">1</span>, user : \{ name : <span class="hljs-string">&#x27;Alice&#x27;</span> \} \}); <span class="hljs-comment">// user becomes User model</span>
<span class="hljs-keyword">const</span> order2 = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Order</span>(\{ id : <span class="hljs-number">2</span>, user : \{ name : <span class="hljs-string">&#x27;Bob&#x27;</span> \} \}, \{ raw : <span class="hljs-literal">true</span> \}); <span class="hljs-comment">// user stays plain object</span></code></pre></${i}>
<p><a name="module_model__tojson" id="module_model__tojson" class="anchor"></a></p>
<h3 id="modeltojson-⇒-c206c">model.toJSON() ⇒ <code>object</code></h3>
<p>Return object representation of the model to be used for JSON serialization.
By default returns a copy of <code>this.attributes</code>.
You can override this method to customize serialization behavior, such as calling <code>toJSON</code> recursively on nested Model instances.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_model"><code>Model</code></a><br />
<strong>Returns</strong>: <code>object</code> - Object representation of the model to be used for JSON serialization.<br />
<strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-comment">// Basic usage - returns a copy of model attributes:</span>
<span class="hljs-keyword">const</span> user = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Model</span>(\{ name : <span class="hljs-string">&#x27;Alice&#x27;</span>, age : <span class="hljs-number">30</span> \});
<span class="hljs-keyword">const</span> json = user.<span class="hljs-title function_">toJSON</span>();
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(json); <span class="hljs-comment">// \{ name : &#x27;Alice&#x27;, age : 30 \}</span>

<span class="hljs-comment">// Override toJSON for recursive serialization of nested models:</span>
<span class="hljs-keyword">class</span> <span class="hljs-title class_">User</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Model</span> \{\}
<span class="hljs-keyword">class</span> <span class="hljs-title class_">Order</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Model</span> \{
    <span class="hljs-title function_">parse</span>(<span class="hljs-params">data</span>) \{
        <span class="hljs-comment">// Ensure user is always a User model</span>
        <span class="hljs-keyword">return</span> \{ ...data, user : data.<span class="hljs-property">user</span> <span class="hljs-keyword">instanceof</span> <span class="hljs-title class_">User</span> ? data.<span class="hljs-property">user</span> : <span class="hljs-keyword">new</span> <span class="hljs-title class_">User</span>(data.<span class="hljs-property">user</span>) \};
    \}

    <span class="hljs-title function_">toJSON</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-keyword">const</span> result = \{\};
        <span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> [key, value] <span class="hljs-keyword">of</span> <span class="hljs-title class_">Object</span>.<span class="hljs-title function_">entries</span>(<span class="hljs-variable language_">this</span>.<span class="hljs-property">attributes</span>)) \{
            <span class="hljs-keyword">if</span> (value <span class="hljs-keyword">instanceof</span> <span class="hljs-title class_">Model</span>) \{
                result[key] = value.<span class="hljs-title function_">toJSON</span>();
            \} <span class="hljs-keyword">else</span> \{
                result[key] = value;
            \}
        \}
        <span class="hljs-keyword">return</span> result;
    \}
\}
<span class="hljs-keyword">const</span> order = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Order</span>(\{ id : <span class="hljs-number">1</span>, user : \{ name : <span class="hljs-string">&#x27;Alice&#x27;</span> \} \});
<span class="hljs-keyword">const</span> json = order.<span class="hljs-title function_">toJSON</span>();
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(json); <span class="hljs-comment">// \{ id : 1, user : \{ name : &#x27;Alice&#x27; \} \}</span></code></pre></${i}>
<p><a name="module_model_attributeprefix" id="module_model_attributeprefix" class="anchor"></a></p>
<h3 id="modelattributeprefix--c209c">Model.attributePrefix : <code>string</code></h3>
<p>Static property that defines a prefix for generated getters/setters.
When set, all attribute properties will be prefixed (e.g., 'attr_name' instead of 'name').
Useful for avoiding naming conflicts or creating a consistent property naming convention.</p>
<p><strong>Kind</strong>: static property of <a href="#module_model"><code>Model</code></a><br />
<strong>Default</strong>: <code>"''"</code><br />
<strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-comment">// Set prefix for all models of this class</span>
<span class="hljs-keyword">class</span> <span class="hljs-title class_">ApiModel</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Model</span> \{
    <span class="hljs-keyword">static</span> attributePrefix = <span class="hljs-string">&#x27;attr_&#x27;</span>;
\}

<span class="hljs-keyword">const</span> user = <span class="hljs-keyword">new</span> <span class="hljs-title class_">ApiModel</span>(\{ name : <span class="hljs-string">&#x27;Alice&#x27;</span>, email : <span class="hljs-string">&#x27;alice@example.com&#x27;</span> \});
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(user.<span class="hljs-property">attr_name</span>);  <span class="hljs-comment">// &#x27;Alice&#x27;</span>
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(user.<span class="hljs-property">attr_email</span>); <span class="hljs-comment">// &#x27;alice@example.com&#x27;</span>

<span class="hljs-comment">// Still access via get/set methods without prefix</span>
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(user.<span class="hljs-title function_">get</span>(<span class="hljs-string">&#x27;name&#x27;</span>)); <span class="hljs-comment">// &#x27;Alice&#x27;</span>
user.<span class="hljs-title function_">set</span>(<span class="hljs-string">&#x27;name&#x27;</span>, <span class="hljs-string">&#x27;Bob&#x27;</span>);
<span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(user.<span class="hljs-property">attr_name</span>); <span class="hljs-comment">// &#x27;Bob&#x27;</span></code></pre></${i}>
<p><a name="module_view" id="module_view" class="anchor"></a></p>
<h2 id="view-⇐-c212c">View ⇐ <code>Emitter</code></h2>
<ul>
<li>Listens for changes and renders the UI.</li>
<li>Handles user input and interactivity.</li>
<li>Sends captured input to the model.</li>
</ul>
<p>A <code>View</code> is an atomic unit of the user interface that can render data from a specific model or multiple models.
However, views can also be independent and have no associated data.<br />
Models must be unaware of views. Views, on the other hand, may render model data and listen to the change events 
emitted by the models to re-render themselves based on changes.<br />
Each <code>View</code> has a root element, <code>this.el</code>, which is used for event delegation.<br />
All element lookups are scoped to this element, and any rendering or DOM manipulations should be done inside it. 
If <code>this.el</code> is not present, an element will be created using <code>this.tag</code> (defaulting to <code>div</code>) and <code>this.attributes</code>.</p>
<p><strong>Extends</strong>: <code>Emitter</code>  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>options</td>
<td><code>object</code></td>
<td>Object containing options. The following keys will be merged into the view instance: <code>el</code>, <code>tag</code>, <code>attributes</code>, <code>events</code>, <code>model</code>, <code>template</code>, <code>onDestroy</code>.</td>
</tr>
</tbody>
</${o}></div>
<p><strong>Properties</strong></p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>el</td>
<td><code>node</code> | <code>function</code></td>
<td>Every view has a root DOM element stored at <code>this.el</code>. If not present, it will be created. If <code>this.el</code> is a function, it will be called to get the element at <code>this.ensureElement</code>, bound to the view instance. See <a href="#module_view__ensureelement">View.ensureElement</a>.</td>
</tr>
<tr>
<td>tag</td>
<td><code>string</code> | <code>function</code></td>
<td>If <code>this.el</code> is not present, an element will be created using <code>this.tag</code> and <code>this.attributes</code>. Default is <code>div</code>. If it is a function, it will be called to get the tag, bound to the view instance. See <a href="#module_view__ensureelement">View.ensureElement</a>.</td>
</tr>
<tr>
<td>attributes</td>
<td><code>object</code> | <code>function</code></td>
<td>If <code>this.el</code> is not present, an element will be created using <code>this.tag</code> and <code>this.attributes</code>. If it is a function, it will be called to get the attributes object, bound to the view instance. See <a href="#module_view__ensureelement">View.ensureElement</a>.</td>
</tr>
<tr>
<td>events</td>
<td><code>object</code> | <code>function</code></td>
<td>Object in the format <code>\{'event selector' : 'listener'\}</code>. It will be used to bind delegated event listeners to the root element. If it is a function, it will be called to get the events object, bound to the view instance. See <a href="#module_view__delegateevents">View.delegateEvents</a>.</td>
</tr>
<tr>
<td>model</td>
<td><code>object</code></td>
<td>A model or any object containing data and business logic.</td>
</tr>
<tr>
<td>template</td>
<td><code>function</code></td>
<td>A function that returns a string with the view's inner HTML. See <a href="#module_view__render">View.render</a>.</td>
</tr>
<tr>
<td>children</td>
<td><code>Array.&lt;View&gt;</code></td>
<td>Child views, added with <code>addChild</code> and destroyed with the view.</td>
</tr>
<tr>
<td>parent</td>
<td><code>View</code> | <code>null</code></td>
<td>The view that adopted this one with <code>addChild</code>. <code>null</code> before that, for a view mounted at the root, and after <code>destroy</code>. For a component's slotted content it is the component that renders it, not the one whose template wrote it.</td>
</tr>
<tr>
<td>uid</td>
<td><code>string</code></td>
<td>Unique identifier for the view instance. This can be used to generate unique IDs for elements within the view. It is automatically generated and should not be set manually.</td>
</tr>
</tbody>
</${o}></div>
<p><strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-keyword">import</span> \{ <span class="hljs-title class_">View</span>, <span class="hljs-title class_">Model</span> \} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;rasti&#x27;</span>;

<span class="hljs-keyword">class</span> <span class="hljs-title class_">Timer</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">View</span> \{
    <span class="hljs-title function_">constructor</span>(<span class="hljs-params">options</span>) \{
        <span class="hljs-variable language_">super</span>(options);
        <span class="hljs-comment">// Create model to store internal state. Set \`seconds\` attribute to 0.</span>
        <span class="hljs-variable language_">this</span>.<span class="hljs-property">model</span> = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Model</span>(\{ seconds : <span class="hljs-number">0</span> \});
        <span class="hljs-comment">// Listen to changes in model \`seconds\` attribute and re-render.</span>
        <span class="hljs-variable language_">this</span>.<span class="hljs-property">model</span>.<span class="hljs-title function_">on</span>(<span class="hljs-string">&#x27;change:seconds&#x27;</span>, <span class="hljs-variable language_">this</span>.<span class="hljs-property">render</span>.<span class="hljs-title function_">bind</span>(<span class="hljs-variable language_">this</span>));
        <span class="hljs-comment">// Increment model \`seconds\` attribute every 1000 milliseconds.</span>
        <span class="hljs-variable language_">this</span>.<span class="hljs-property">interval</span> = <span class="hljs-built_in">setInterval</span>(<span class="hljs-function">() =&gt;</span> <span class="hljs-variable language_">this</span>.<span class="hljs-property">model</span>.<span class="hljs-property">seconds</span>++, <span class="hljs-number">1000</span>);
    \}

    <span class="hljs-title function_">template</span>(<span class="hljs-params">model</span>) \{
        <span class="hljs-keyword">return</span> <span class="hljs-string">\`Seconds: &lt;span&gt;<span class="hljs-subst">\$\{View.sanitize(model.seconds)\}</span>&lt;/span&gt;\`</span>;
    \}

    <span class="hljs-title function_">render</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-keyword">if</span> (<span class="hljs-variable language_">this</span>.<span class="hljs-property">template</span>) \{
            <span class="hljs-variable language_">this</span>.<span class="hljs-property">el</span>.<span class="hljs-property">innerHTML</span> = <span class="hljs-variable language_">this</span>.<span class="hljs-title function_">template</span>(<span class="hljs-variable language_">this</span>.<span class="hljs-property">model</span>);
        \}
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>;
    \}
\}
<span class="hljs-comment">// Render view and append view&#x27;s element into the body.</span>
<span class="hljs-variable language_">document</span>.<span class="hljs-property">body</span>.<span class="hljs-title function_">appendChild</span>(<span class="hljs-keyword">new</span> <span class="hljs-title class_">Timer</span>().<span class="hljs-title function_">render</span>().<span class="hljs-property">el</span>);</code></pre></${i}>
<ul>
<li><a href="#module_view">View</a> ⇐ <code>Emitter</code><ul>
<li><em>instance</em><ul>
<li><a href="#module_view__preinitialize">.preinitialize(options)</a></li>
<li><a href="#module_view__\$">.\$(selector)</a> ⇒ <code>node</code></li>
<li><a href="#module_view__\$\$">.\$\$(selector)</a> ⇒ <code>Array.&lt;node&gt;</code></li>
<li><a href="#module_view__destroy">.destroy(options)</a> ⇒ <code>View</code></li>
<li><a href="#module_view__ondestroy">.onDestroy(options)</a></li>
<li><a href="#module_view__addchild">.addChild(child)</a> ⇒ <code>View</code></li>
<li><a href="#module_view__destroychildren">.destroyChildren()</a></li>
<li><a href="#module_view__ensureuid">.ensureUid()</a></li>
<li><a href="#module_view__ensureelement">.ensureElement()</a></li>
<li><a href="#module_view__createelement">.createElement(tag, attributes)</a> ⇒ <code>node</code></li>
<li><a href="#module_view__removeelement">.removeElement()</a> ⇒ <code>View</code></li>
<li><a href="#module_view__delegateevents">.delegateEvents([events])</a> ⇒ <code>View</code></li>
<li><a href="#module_view__undelegateevents">.undelegateEvents()</a> ⇒ <code>View</code></li>
<li><a href="#module_view__render">.render()</a> ⇒ <code>View</code></li></ul></li>
<li><em>static</em><ul>
<li><a href="#module_view_uid">.uid</a> : <code>number</code></li>
<li><a href="#module_view_sanitize">.sanitize(value)</a> ⇒ <code>string</code></li>
<li><a href="#module_view_resetuid">.resetUid()</a></li></ul></li></ul></li>
</ul>
<p><a name="module_view__preinitialize" id="module_view__preinitialize" class="anchor"></a></p>
<h3 id="viewpreinitializeoptions">view.preinitialize(options)</h3>
<p>If you define a preinitialize method, it will be invoked when the view is first created, before any instantiation logic is run.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_view"><code>View</code></a>  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>options</td>
<td><code>object</code></td>
<td>The view options.</td>
</tr>
</tbody>
</${o}></div>
<p><a name="module_view__\$" id="module_view__\$" class="anchor"></a></p>
<h3 id="viewselector-⇒-c243c">view.\$(selector) ⇒ <code>node</code></h3>
<p>Returns the first element that matches the selector, 
scoped to DOM elements within the current view's root element (<code>this.el</code>).</p>
<p><strong>Kind</strong>: instance method of <a href="#module_view"><code>View</code></a><br />
<strong>Returns</strong>: <code>node</code> - Element matching selector within the view's root element (<code>this.el</code>).  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>selector</td>
<td><code>string</code></td>
<td>CSS selector.</td>
</tr>
</tbody>
</${o}></div>
<p><a name="module_view__\$\$" id="module_view__\$\$" class="anchor"></a></p>
<h3 id="viewselector-⇒-c247c">view.\$\$(selector) ⇒ <code>Array.&lt;node&gt;</code></h3>
<p>Returns a list of elements that match the selector, 
scoped to DOM elements within the current view's root element (<code>this.el</code>).</p>
<p><strong>Kind</strong>: instance method of <a href="#module_view"><code>View</code></a><br />
<strong>Returns</strong>: <code>Array.&lt;node&gt;</code> - List of elements matching selector within the view's root element (<code>this.el</code>).  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>selector</td>
<td><code>string</code></td>
<td>CSS selector.</td>
</tr>
</tbody>
</${o}></div>
<p><a name="module_view__destroy" id="module_view__destroy" class="anchor"></a></p>
<h3 id="viewdestroyoptions-⇒-c251c">view.destroy(options) ⇒ <code>View</code></h3>
<p>Destroy the view.
Destroy children views if any, undelegate events, stop listening to events, call <code>onDestroy</code> lifecycle method.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_view"><code>View</code></a><br />
<strong>Returns</strong>: <code>View</code> - Return <code>this</code> for chaining.  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>options</td>
<td><code>object</code></td>
<td>Options object or any arguments passed to <code>destroy</code> method will be passed to <code>onDestroy</code> method.</td>
</tr>
</tbody>
</${o}></div>
<p><a name="module_view__ondestroy" id="module_view__ondestroy" class="anchor"></a></p>
<h3 id="viewondestroyoptions">view.onDestroy(options)</h3>
<p><code>onDestroy</code> lifecycle method is called after the view is destroyed.
Override with your code. Useful to stop listening to model's events.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_view"><code>View</code></a>  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>options</td>
<td><code>object</code></td>
<td>Options object or any arguments passed to <code>destroy</code> method.</td>
</tr>
</tbody>
</${o}></div>
<p><a name="module_view__addchild" id="module_view__addchild" class="anchor"></a></p>
<h3 id="viewaddchildchild-⇒-c257c">view.addChild(child) ⇒ <code>View</code></h3>
<p>Add a view as a child.
Children views are stored at <code>this.children</code>, and destroyed when the parent is destroyed.
Sets the child's <code>parent</code> to this view.
Returns the child for chaining.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_view"><code>View</code></a>  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>child</td>
<td><code>View</code></td>
</tr>
</tbody>
</${o}></div>
<p><a name="module_view__destroychildren" id="module_view__destroychildren" class="anchor"></a></p>
<h3 id="viewdestroychildren">view.destroyChildren()</h3>
<p>Call destroy method on children views.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_view"><code>View</code></a><br />
<a name="module_view__ensureuid" id="module_view__ensureuid" class="anchor"></a></p>
<h3 id="viewensureuid">view.ensureUid()</h3>
<p>Ensure that the view has a unique id at <code>this.uid</code>.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_view"><code>View</code></a><br />
<a name="module_view__ensureelement" id="module_view__ensureelement" class="anchor"></a></p>
<h3 id="viewensureelement">view.ensureElement()</h3>
<p>Ensure that the view has a root element at <code>this.el</code>.
You shouldn't call this method directly. It's called from the constructor.
You may override it if you want to use a different logic or to 
postpone element creation.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_view"><code>View</code></a><br />
<a name="module_view__createelement" id="module_view__createelement" class="anchor"></a></p>
<h3 id="viewcreateelementtag-attributes-⇒-c263c">view.createElement(tag, attributes) ⇒ <code>node</code></h3>
<p>Create an element.
Called from the constructor if <code>this.el</code> is undefined, to ensure
the view has a root element.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_view"><code>View</code></a><br />
<strong>Returns</strong>: <code>node</code> - The created element.  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Default</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>tag</td>
<td><code>string</code></td>
<td><code>"div"</code></td>
<td>Tag for the element. Default to <code>div</code></td>
</tr>
<tr>
<td>attributes</td>
<td><code>object</code></td>
<td></td>
<td>Attributes for the element.</td>
</tr>
</tbody>
</${o}></div>
<p><a name="module_view__removeelement" id="module_view__removeelement" class="anchor"></a></p>
<h3 id="viewremoveelement-⇒-c269c">view.removeElement() ⇒ <code>View</code></h3>
<p>Remove <code>this.el</code> from the DOM.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_view"><code>View</code></a><br />
<strong>Returns</strong>: <code>View</code> - Return <code>this</code> for chaining.<br />
<a name="module_view__delegateevents" id="module_view__delegateevents" class="anchor"></a></p>
<h3 id="viewdelegateeventsevents-⇒-c272c">view.delegateEvents([events]) ⇒ <code>View</code></h3>
<p>Provide declarative listeners for DOM events within a view. If an events object is not provided, 
it defaults to using <code>this.events</code>. If <code>this.events</code> is a function, it will be called to get the events object.</p>
<p>The events object should follow the format <code>\{'event selector': 'listener'\}</code>:</p>
<ul>
<li><code>event</code>: The type of event (e.g., 'click').</li>
<li><code>selector</code>: A CSS selector to match the event target. If omitted, the event is bound to the root element.</li>
<li><code>listener</code>: A function or a string representing a method name on the view. The method will be called with <code>this</code> bound to the view instance.</li>
</ul>
<p>By default, <code>delegateEvents</code> is called within the View's constructor. If you have a simple events object, 
all of your DOM events will be connected automatically, and you will not need to call this function manually.</p>
<p>All attached listeners are bound to the view, ensuring that <code>this</code> refers to the view object when the listeners are invoked.
When <code>delegateEvents</code> is called again, possibly with a different events object, all previous listeners are removed and delegated afresh.</p>
<p><strong>Listener signature:</strong> <code>(event, view, matched)</code></p>
<ul>
<li><code>event</code>:   The native DOM event object.</li>
<li><code>view</code>:    The current view instance (<code>this</code>).</li>
<li><code>matched</code>: The element that satisfies the selector. If no selector is provided, it will be the view's root element (<code>this.el</code>).</li>
</ul>
<p>If more than one ancestor between <code>event.target</code> and the view's root element matches the selector, the listener will be
invoked <strong>once for each matched element</strong> (from inner to outer).</p>
<p>The ancestors are read when the event reaches the root element, before any listener runs. A listener that re-renders
or removes nodes between the target and the root does not stop the others: the nodes it took out of the view are
skipped, and the walk goes on through the ones left, up to the root.</p>
<p>An event that does not bubble (<code>focus</code>, <code>blur</code>, <code>mouseenter</code>, <code>load</code>, <code>scroll</code>…) is matched against its target
alone, as it would be by a listener on that element. It is caught on its way down to the target, so its listener runs
before any listener on the target itself, and a <code>stopPropagation()</code> in it keeps the event from them. When views
nested in each other both match the target, the outer one runs first.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_view"><code>View</code></a><br />
<strong>Returns</strong>: <code>View</code> - Returns <code>this</code> for chaining.  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>[events]</td>
<td><code>object</code></td>
<td>Object in the format <code>\{'event selector' : 'listener'\}</code>. Used to bind delegated event listeners to the root element.</td>
</tr>
</tbody>
</${o}></div>
<p><strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-comment">// Using prototype (recommended for static events)</span>
<span class="hljs-keyword">class</span> <span class="hljs-title class_">Modal</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">View</span> \{
    <span class="hljs-title function_">onClickOk</span>(<span class="hljs-params">event, view, matched</span>) \{
        <span class="hljs-comment">// matched === the button.ok element that was clicked</span>
        <span class="hljs-variable language_">this</span>.<span class="hljs-title function_">close</span>();
    \}

    <span class="hljs-title function_">onClickCancel</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-variable language_">this</span>.<span class="hljs-title function_">destroy</span>();
    \}
\}
<span class="hljs-title class_">Modal</span>.<span class="hljs-property"><span class="hljs-keyword">prototype</span></span>.<span class="hljs-property">events</span> = \{
    <span class="hljs-string">&#x27;click button.ok&#x27;</span>: <span class="hljs-string">&#x27;onClickOk&#x27;</span>,
    <span class="hljs-string">&#x27;click button.cancel&#x27;</span>: <span class="hljs-string">&#x27;onClickCancel&#x27;</span>,
    <span class="hljs-string">&#x27;submit form&#x27;</span>: <span class="hljs-string">&#x27;onSubmit&#x27;</span>
\};

<span class="hljs-comment">// Using a function for dynamic events</span>
<span class="hljs-keyword">class</span> <span class="hljs-title class_">DynamicView</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">View</span> \{
    <span class="hljs-title function_">events</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-keyword">return</span> \{
            [<span class="hljs-string">\`click .<span class="hljs-subst">\$\{<span class="hljs-variable language_">this</span>.model.buttonClass\}</span>\`</span>]: <span class="hljs-string">&#x27;onButtonClick&#x27;</span>,
            <span class="hljs-string">&#x27;click&#x27;</span>: <span class="hljs-string">&#x27;onRootClick&#x27;</span>
        \};
    \}
\}</code></pre></${i}>
<p><a name="module_view__undelegateevents" id="module_view__undelegateevents" class="anchor"></a></p>
<h3 id="viewundelegateevents-⇒-c276c">view.undelegateEvents() ⇒ <code>View</code></h3>
<p>Removes all of the view's delegated events. 
Useful if you want to disable or remove a view from the DOM temporarily. 
Called automatically when the view is destroyed and when <code>delegateEvents</code> is called again.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_view"><code>View</code></a><br />
<strong>Returns</strong>: <code>View</code> - Return <code>this</code> for chaining.<br />
<a name="module_view__render" id="module_view__render" class="anchor"></a></p>
<h3 id="viewrender-⇒-c279c">view.render() ⇒ <code>View</code></h3>
<p><code>render</code> is the core function that your view should override, in order to populate its element (<code>this.el</code>), with the appropriate HTML. The convention is for <code>render</code> to always return <code>this</code>.<br />
Views are low-level building blocks for creating user interfaces. For most use cases, we recommend using <a href="#module_component">Component</a> instead, which provides a more declarative template syntax, automatic DOM updates, and a more efficient render pipeline.<br />
If you add any child views, you should call <code>this.destroyChildren</code> before re-rendering.</p>
<p><strong>Kind</strong>: instance method of <a href="#module_view"><code>View</code></a><br />
<strong>Returns</strong>: <code>View</code> - Returns <code>this</code> for chaining.<br />
<strong>Example</strong>  </p>
<${i}><pre><code class="js language-js"><span class="hljs-keyword">class</span> <span class="hljs-title class_">UserView</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">View</span> \{
    <span class="hljs-title function_">render</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-keyword">if</span> (<span class="hljs-variable language_">this</span>.<span class="hljs-property">template</span>) \{
            <span class="hljs-keyword">const</span> model = <span class="hljs-variable language_">this</span>.<span class="hljs-property">model</span>;
            <span class="hljs-comment">// Sanitize model attributes to prevent XSS attacks.</span>
            <span class="hljs-keyword">const</span> safeData = \{
                name : <span class="hljs-title class_">View</span>.<span class="hljs-title function_">sanitize</span>(model.<span class="hljs-property">name</span>),
                email : <span class="hljs-title class_">View</span>.<span class="hljs-title function_">sanitize</span>(model.<span class="hljs-property">email</span>),
                bio : <span class="hljs-title class_">View</span>.<span class="hljs-title function_">sanitize</span>(model.<span class="hljs-property">bio</span>)
            \};
            <span class="hljs-variable language_">this</span>.<span class="hljs-property">el</span>.<span class="hljs-property">innerHTML</span> = <span class="hljs-variable language_">this</span>.<span class="hljs-title function_">template</span>(safeData);
        \}
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>;
    \}
\}</code></pre></${i}>
<p><a name="module_view_uid" id="module_view_uid" class="anchor"></a></p>
<h3 id="viewuid--c282c">View.uid : <code>number</code></h3>
<p>Counter for generating unique IDs for view instances.<br />
This is primarily used to assign unique identifiers to each view instance (<code>this.uid</code>), which can be helpful for tasks like 
generating element IDs.<br />
<a href="#module_component">Component</a>s name the data attributes that delegate their events after <code>this.uid</code>. Hydration
does not depend on it matching the server's: the served attributes are renamed to the client's.</p>
<p><strong>Kind</strong>: static property of <a href="#module_view"><code>View</code></a><br />
<strong>Default</strong>: <code>0</code><br />
<a name="module_view_sanitize" id="module_view_sanitize" class="anchor"></a></p>
<h3 id="viewsanitizevalue-⇒-c285c">View.sanitize(value) ⇒ <code>string</code></h3>
<p>Escape HTML entities in a string.
Use this method to sanitize user-generated content before inserting it into the DOM.
Override this method to provide a custom escape function.
This method is inherited by <a href="#module_component">Component</a> and used to escape template interpolations.</p>
<p><strong>Kind</strong>: static method of <a href="#module_view"><code>View</code></a><br />
<strong>Returns</strong>: <code>string</code> - Escaped string.  </p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Param</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>value</td>
<td><code>string</code></td>
<td>String to escape.</td>
</tr>
</tbody>
</${o}></div>
<p><a name="module_view_resetuid" id="module_view_resetuid" class="anchor"></a></p>
<h3 id="viewresetuid">View.resetUid()</h3>
<p>Reset the unique ID counter to 0.
Call it on the server before each page to keep the served markup short and the
same on every request; hydration doesn't depend on it.
This method is inherited by <a href="#module_component">Component</a>.</p>
<p><strong>Kind</strong>: static method of <a href="#module_view"><code>View</code></a><br />
<a name="componentpartial" id="componentpartial" class="anchor"></a></p>
<h2 id="componentpartial--c290c">ComponentPartial : <code>object</code></h2>
<p>An opaque partial template produced by <a href="#module_component__partial">component.partial</a>.
It carries a template's structure and current expressions so the render engine can
patch it in place.</p>
<p><strong>Kind</strong>: global typedef  </p></article>
        `;export{c as default};