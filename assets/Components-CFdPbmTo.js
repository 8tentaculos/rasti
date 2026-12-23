import{d as e,l as t,o as n,r,t as i,u as a}from"./index-DJqWBSrw.js";import{t as o}from"./Table-DM7aJKHW.js";var{classes:s}=n({root:{...t(`bodyMd`),padding:`var(--rui-spacing-lg)`,margin:`0 auto`,maxWidth:`var(--rui-app-maxWidth)`,color:`var(--rui-palette-neutral-foregroundLevel2)`,"& h1":{...t(`h2`),color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-lg) 0`},"& h2":{...t(`h3`),fontWeight:`var(--rui-fontWeight-xl)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-lg) 0`,padding:`var(--rui-spacing-sm) 0`,borderBottom:`1px solid ${r(`var(--rui-palette-neutral-foregroundLevel1)`,.2)}`},"& h3":{...t(`h4`),color:`var(--rui-palette-neutral-foregroundLevel2)`,margin:`var(--rui-spacing-lg) 0`,overflowY:`hidden`,overflowX:`auto`},"& h4":{...t(`titleLg`),color:`var(--rui-palette-neutral-foregroundLevel3)`,margin:`var(--rui-spacing-lg) 0`},"& h5":{...t(`h4`),fontWeight:`var(--rui-fontWeight-md)`,color:`var(--rui-palette-neutral-foregroundLevel3)`,margin:`var(--rui-spacing-lg) 0`},"& p, & li":{...t(`bodyMd`),color:`var(--rui-palette-neutral-foregroundLevel2)`,margin:`var(--rui-spacing-lg) 0`},"& li::marker":{color:`var(--rui-palette-neutral-foregroundLevel3)`},"& code":{fontFamily:`var(--rui-fontFamily-code)`,fontSize:`0.875em`,lineHeight:`var(--rui-lineHeight-sm)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,background:r(`var(--rui-palette-neutral-foregroundLevel3)`,.12),border:`1px solid ${r(`var(--rui-palette-neutral-foregroundLevel3)`,.16)}`,borderRadius:`var(--rui-borderRadius-xs)`,padding:`0.1em 0.35em`,overflowWrap:`break-word`},"& a > code":{color:`inherit`},"& pre > code":{fontSize:`var(--rui-fontSize-sm)`,lineHeight:`var(--rui-lineHeight-md)`,borderRadius:`var(--rui-borderRadius-sm)`,border:`none`,boxShadow:`var(--rui-shadow-xs)`,display:`block`,background:`#282c34`,color:`#abb2bf`,overflowX:`auto`,padding:`1em`,overflowWrap:`normal`},"& blockquote":{margin:`var(--rui-spacing-lg) 0`,padding:`0 var(--rui-spacing-lg)`,borderLeft:`3px solid var(--rui-palette-primary-main)`,borderRadius:`var(--rui-borderRadius-xs)`,background:r(`var(--rui-palette-primary-main)`,.08)},"& blockquote > p":{margin:0,padding:`var(--rui-spacing-md) 0`},"& hr":{border:`none`,borderTop:`1px solid ${r(`var(--rui-palette-neutral-foregroundLevel1)`,.2)}`,margin:`var(--rui-spacing-xl) 0`},"& a":{color:`var(--rui-palette-primary-foregroundMain)`,textDecoration:`none`,"&:visited, &:active":{color:`var(--rui-palette-primary-foregroundMain)`},"&:hover":{textDecoration:`underline`,color:`var(--rui-palette-primary-foregroundDark)`}},margin:0,width:`100%`,boxSizing:`border-box`},tableScroll:{overflowX:`auto`,margin:`var(--rui-spacing-lg) 0`}}),c=e.create`
            <article class="${({props:e})=>a(s.root,e.className)}"><h1 id="writing-components">Writing components</h1>
<p>A component renders from its <strong><code>template()</code> method</strong>, which returns a <strong>partial</strong>: a tagged template built with <code>this.html</code> (an alias of <code>this.partial</code>) that describes the root element and its dynamic content. <code>template()</code> runs on <strong>every render</strong>.</p>
<h2 id="three-ways-to-write-a-component">Three ways to write a component</h2>
<p>The same <code>Timer</code>, written in each form:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-comment">// 1. A template function, which \`create\` uses as \`template()\`.</span>
<span class="hljs-keyword">const</span> <span class="hljs-title class_">Timer</span> = <span class="hljs-title class_">Component</span>.<span class="hljs-title function_">create</span>(<span class="hljs-function">(<span class="hljs-params">\{ model, html \}</span>) =&gt;</span> html\`<span class="language-xml">
    <span class="hljs-tag">&lt;<span class="hljs-name">div</span>&gt;</span>Seconds: <span class="hljs-tag">&lt;<span class="hljs-name">span</span>&gt;</span></span><span class="hljs-subst">\$\{model.seconds\}</span><span class="language-xml"><span class="hljs-tag">&lt;/<span class="hljs-name">span</span>&gt;</span><span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
\`</span>);

<span class="hljs-comment">// 2. A subclass, with \`template()\` next to the component&#x27;s other methods.</span>
<span class="hljs-keyword">class</span> <span class="hljs-title class_">Timer</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Component</span> \{
    <span class="hljs-title function_">template</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.html\`<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span>&gt;</span>Seconds: <span class="hljs-tag">&lt;<span class="hljs-name">span</span>&gt;</span></span><span class="hljs-subst">\$\{<span class="hljs-variable language_">this</span>.model.seconds\}</span><span class="language-xml"><span class="hljs-tag">&lt;/<span class="hljs-name">span</span>&gt;</span><span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>\`</span>;
    \}
\}

<span class="hljs-comment">// 3. A tagged template, from which \`create\` writes \`template()\`.</span>
<span class="hljs-keyword">const</span> <span class="hljs-title class_">Timer</span> = <span class="hljs-title class_">Component</span>.<span class="hljs-property">create</span><span class="hljs-string">\`
    &lt;div&gt;Seconds: &lt;span&gt;<span class="hljs-subst">\$\{(\{ model \}) =&gt; model.seconds\}</span>&lt;/span&gt;&lt;/div&gt;
\`</span>;</code></pre></${i}>
<p><code>template()</code> is called with the component as its argument, so an arrow function destructures what it uses; a <code>function</code> reads <code>this</code> instead.</p>
<p>All three render the same component, and an application can mix them: a parent does not know how the components it renders were written. What changes is where the code lives and when the interpolations are read:</p>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th></th>
<th>Template function</th>
<th>Subclass</th>
<th>Tagged template</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>template()</code></td>
<td>the function passed to <code>create</code></td>
<td>a method of the class</td>
<td>built by <code>create</code> from the template</td>
</tr>
<tr>
<td>Interpolations</td>
<td>read on every render: plain values or functions</td>
<td>read on every render: plain values or functions</td>
<td>captured once: anything dynamic must be a function</td>
</tr>
<tr>
<td>Functions in the template</td>
<td>created on every render</td>
<td>created on every render</td>
<td>created once, with the class</td>
</tr>
<tr>
<td>Methods and hooks</td>
<td>added with <code>.extend()</code></td>
<td>in the class body</td>
<td>added with <code>.extend()</code></td>
</tr>
<tr>
<td>TypeScript</td>
<td>checked like any other function</td>
<td>checked like any other method</td>
<td>each function typed by hand</td>
</tr>
</tbody>
</${o}></div>
<h3 id="which-one-to-use">Which one to use</h3>
<p>Pick the form that keeps the component easiest to read.</p>
<p><strong>The template function suits short presentational components</strong>, like a link, a button or a badge. An arrow that destructures what it uses, <code>(\{ props, html \}) =&gt; html\`…\`</code>, is as short as any form, interpolates plain values read fresh on every render, and is checked in TypeScript like any other function. It also suits a container that picks the child it renders (see <a href="#containers-returning-a-component">Containers</a>).</p>
<p><strong>A subclass suits components with behaviour.</strong> When the component has methods, state or lifecycle hooks, the template, the handlers it binds and the methods it calls sit together in one class body, which reads better than <code>create</code> followed by <code>.extend()</code>. And in TypeScript the whole class is checked with no annotations (see the <a data-router href="/docs/typescript/">TypeScript guide</a>).</p>
<p><strong>The tagged template captures its interpolations once</strong>, with the class, so a function written directly in it is the same on every render. That is practical in some cases, such as a callback written inline and passed to a child, which keeps its identity (see <a href="#functions-across-renders">Functions across renders</a>). The price is that every dynamic value has to be written as a function.</p>
<h2 id="combining-the-forms">Combining the forms</h2>
<p>Every form produces a subclass of <code>Component</code>, so they compose:</p>
<ul>
<li><strong><code>.extend()</code></strong> adds methods and lifecycle hooks to a component made with <code>create</code>.</li>
<li><strong><code>create</code> called on a subclass</strong> builds the new component on top of it, so its template can call the class's methods:</li>
</ul>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">class</span> <span class="hljs-title class_">ListBase</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Component</span> \{
      <span class="hljs-title function_">renderItems</span>(<span class="hljs-params"></span>) \{
          <span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.<span class="hljs-property">props</span>.<span class="hljs-property">items</span>.<span class="hljs-title function_">map</span>(<span class="hljs-function"><span class="hljs-params">item</span> =&gt;</span> <span class="hljs-variable language_">this</span>.html\`<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">li</span>&gt;</span></span><span class="hljs-subst">\$\{item\}</span><span class="language-xml"><span class="hljs-tag">&lt;/<span class="hljs-name">li</span>&gt;</span>\`</span>);
      \}
  \}

  <span class="hljs-keyword">const</span> <span class="hljs-title class_">List</span> = <span class="hljs-title class_">ListBase</span>.<span class="hljs-property">create</span><span class="hljs-string">\`&lt;ul&gt;<span class="hljs-subst">\$\{<span class="hljs-variable language_">self</span> =&gt; <span class="hljs-variable language_">self</span>.renderItems()\}</span>&lt;/ul&gt;\`</span>;</code></pre></${i}>
<ul>
<li><strong><code>template</code> as an option</strong>: <code>template</code> is a regular view option, so a component can be mounted with one without defining a class:</li>
</ul>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-title class_">Component</span>.<span class="hljs-title function_">mount</span>(
      \{ <span class="hljs-title function_">template</span>(<span class="hljs-params"></span>) \{ <span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.html\`<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">p</span>&gt;</span>Hello<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>\`</span>; \} \},
      <span class="hljs-variable language_">document</span>.<span class="hljs-property">body</span>,
  );</code></pre></${i}>
<h2 id="function-vs-value-interpolations">Function vs. value interpolations</h2>
<p>In the <strong>template function and subclass forms</strong>, the body of <code>template()</code> re-runs on every render, so you interpolate <strong>plain values</strong> — they are read fresh each time:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-comment">// Read on every render, so it stays in sync with the props.</span>
<span class="hljs-keyword">const</span> <span class="hljs-title class_">Greeting</span> = <span class="hljs-title class_">Component</span>.<span class="hljs-title function_">create</span>(<span class="hljs-function">(<span class="hljs-params">\{ props, html \}</span>) =&gt;</span> html\`<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">h1</span>&gt;</span>Hello </span><span class="hljs-subst">\$\{props.name\}</span><span class="language-xml"><span class="hljs-tag">&lt;/<span class="hljs-name">h1</span>&gt;</span>\`</span>);</code></pre></${i}>
<p>In the <strong>tagged template</strong> form, the interpolations are captured once, so anything dynamic must be a <strong>function</strong> — it is re-evaluated on each render, bound to the component and receiving it as its argument:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-title class_">Component</span>.<span class="hljs-property">create</span><span class="hljs-string">\`&lt;span&gt;<span class="hljs-subst">\$\{(\{ model \}) =&gt; model.seconds\}</span>&lt;/span&gt;\`</span>;</code></pre></${i}>
<p>Reach for a function when the value should be read lazily from a nested object (<code>(\{ model \}) =&gt; model.count</code>); use a plain value when you already have it in scope.</p>
<h2 id="attribute-values">Attribute values</h2>
<p>An interpolation can take three places in an attribute: the whole value (<code>title="\$\{x\}"</code>, <code>onClick=\$\{fn\}</code>), part of a quoted value mixed with text (<code>class="row \$\{x\}"</code>), or the whole attribute, name and value (<code>&lt;input \$\{attrs\} /&gt;</code>).</p>
<p>An attribute value can be quoted or unquoted, and the difference matters only when the value is a function:</p>
<ul>
<li><strong>Quoted</strong>, <code>title="\$\{fn\}"</code>: the function is <strong>called</strong> on every render, bound to the component and receiving it as its argument, and its result is the value.</li>
<li><strong>Unquoted</strong>, <code>handleSelect=\$\{fn\}</code>: the function <strong>is</strong> the value, passed as it is.</li>
</ul>
<p>Any other value is passed as it is either way. Event handlers and functions meant for a child are written unquoted; values computed by a function, quoted:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-comment">// Quoted: the function runs and its result is the value.</span>
<span class="hljs-keyword">class</span>=<span class="hljs-string">&quot;\$\{(\{ model \}) =&gt; model.completed ? &#x27;completed&#x27; : &#x27;&#x27;\}&quot;</span>

<span class="hljs-comment">// Unquoted: the function is the value, a handler or a callback for a child.</span>
onClick=\$\{<span class="hljs-function">() =&gt;</span> <span class="hljs-variable language_">this</span>.<span class="hljs-title function_">save</span>()\}
handleSelect=\$\{<span class="hljs-variable language_">this</span>.<span class="hljs-property">handleSelect</span>\}

<span class="hljs-comment">// Not a function: the same either way.</span>
checked=<span class="hljs-string">&quot;\$\{this.model.completed\}&quot;</span></code></pre></${i}>
<p>A value that is exactly one interpolation keeps its raw value. On an element, <code>true</code> writes the attribute with no value, and <code>false</code>, <code>null</code> and <code>undefined</code> leave it out, so a boolean decides whether the attribute is present and an optional value needs no fallback. An empty string is a value, and writes the attribute empty. On a component tag the raw value reaches the child as it is, objects and functions included:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-comment">// Present when \`locked\` is true, absent when it is false.</span>
disabled=<span class="hljs-string">&quot;\$\{this.props.locked\}&quot;</span>
<span class="hljs-comment">// Absent when no \`label\` was passed.</span>
aria-label=<span class="hljs-string">&quot;\$\{this.props.label\}&quot;</span></code></pre></${i}>
<p>A quoted value may also mix literal text with any number of interpolations, which are joined into one string; <code>null</code>, <code>undefined</code>, <code>true</code> and <code>false</code> join as nothing:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">class</span>=<span class="hljs-string">&quot;row \$\{this.state.active ? &#x27;active&#x27; : &#x27;&#x27;\}&quot;</span>
href=<span class="hljs-string">&quot;/items?page=\$\{this.state.page\}&quot;</span></code></pre></${i}>
<p>An interpolation that stands in place of a whole attribute spreads an object into the attributes, where each value follows the same rules as a single interpolation. A string is written as an attribute with no value, and any other value adds nothing. A function is called first, as in a quoted value. Attributes apply in the order they are written, so a later one overrides an earlier one with the same name. On a component tag, the object spreads into the child's options:</p>
<${i}><pre><code class="javascript language-javascript">&lt;input \$\{\{ type : <span class="hljs-string">&#x27;text&#x27;</span>, name : <span class="hljs-variable language_">this</span>.<span class="hljs-property">props</span>.<span class="hljs-property">name</span> \}\} /&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span> \$\{() =&gt;</span> (\{ disabled : this.state.busy, title : this.state.hint \})\}&gt;Save<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span>
&lt;\$\{<span class="hljs-title class_">Avatar</span>\} \$\{\{ name : user.<span class="hljs-property">name</span>, src : user.<span class="hljs-property">photo</span> \}\} size=<span class="hljs-string">&quot;small&quot;</span> /&gt;</code></pre></${i}>
<p>An interpolation can't be part of an attribute name (<code>data-\$\{x\}="1"</code>), and an unquoted value takes a single interpolation with no text around it. Development builds warn about both.</p>
<p><code>value</code>, <code>checked</code> and <code>selected</code> are written to the element's property as well as its attribute, so the template keeps control of them after the user types or clicks. A <code>textarea</code> and a <code>select</code> take their value through <code>value</code> too, although HTML gives them no such attribute: Rasti writes it to the property once the element is in the DOM. Markup rendered on the server shows them at their default until it is hydrated, and hydrating writes all three properties, so what the user typed or checked before then gives way to what the template renders.</p>
<${i}><pre><code class="javascript language-javascript">&lt;textarea value=<span class="hljs-string">&quot;\$\{this.state.text\}&quot;</span>&gt;&lt;/textarea&gt;
<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">select</span> <span class="hljs-attr">value</span>=<span class="hljs-string">&quot;\$\{this.state.size\}&quot;</span>&gt;</span><span class="hljs-tag">&lt;<span class="hljs-name">option</span>&gt;</span>S<span class="hljs-tag">&lt;/<span class="hljs-name">option</span>&gt;</span><span class="hljs-tag">&lt;<span class="hljs-name">option</span>&gt;</span>M<span class="hljs-tag">&lt;/<span class="hljs-name">option</span>&gt;</span><span class="hljs-tag">&lt;/<span class="hljs-name">select</span>&gt;</span></span></code></pre></${i}>
<p>A <code>select</code>'s <code>value</code> is written before its options are updated, and only when it changes, so it suits a fixed set of options. When the options change, the new value may name one that is not rendered yet, and an unchanged value does not follow its option as the list is patched by position. Mark the chosen option with <code>selected</code> instead:</p>
<${i}><pre><code class="javascript language-javascript">&lt;select&gt;\$\{options.<span class="hljs-title function_">map</span>(<span class="hljs-function"><span class="hljs-params">option</span> =&gt;</span> html\`<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">option</span> <span class="hljs-attr">selected</span>=<span class="hljs-string">&quot;</span></span></span><span class="hljs-subst">\$\{option === size\}</span><span class="language-xml"><span class="hljs-tag"><span class="hljs-string">&quot;</span>&gt;</span></span><span class="hljs-subst">\$\{option\}</span><span class="language-xml"><span class="hljs-tag">&lt;/<span class="hljs-name">option</span>&gt;</span>\`</span>)\}&lt;/select&gt;</code></pre></${i}>
<p>The content of a <code>textarea</code>, a <code>script</code>, a <code>style</code> or a <code>title</code> is text, not markup, so it takes no interpolations: development builds throw when the template is parsed. Set dynamic styles through attributes (<code>class</code>, <code>style</code>, or <code>fill</code> in SVG) and a dynamic title through <code>document.title</code>.</p>
<h2 id="event-handlers">Event handlers</h2>
<p>An <code>on*</code> attribute on an element, such as <code>onClick</code>, <code>onInput</code> or <code>onKeyUp</code>, binds a handler for that event: a function, such as a method of the component (<code>onSubmit=\$\{this.handleSubmit\}</code>). The handler runs with <code>this</code> bound to the component and receives <code>(event, component, matched)</code>, where <code>matched</code> is the element that carries the attribute:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Search</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Component</span> \{
    <span class="hljs-title function_">template</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.html\`<span class="language-xml">
            <span class="hljs-tag">&lt;<span class="hljs-name">form</span> <span class="hljs-attr">onSubmit</span>=</span></span><span class="hljs-subst">\$\{<span class="hljs-variable language_">this</span>.handleSubmit\}</span><span class="language-xml"><span class="hljs-tag">&gt;</span>
                <span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">onInput</span>=</span></span><span class="hljs-subst">\$\{(event) =&gt; <span class="hljs-variable language_">this</span>.props.handleQuery(event.target.value)\}</span><span class="language-xml"><span class="hljs-tag"> /&gt;</span>
            <span class="hljs-tag">&lt;/<span class="hljs-name">form</span>&gt;</span>
        \`</span>;
    \}

    <span class="hljs-title function_">handleSubmit</span>(<span class="hljs-params">event</span>) \{
        event.<span class="hljs-title function_">preventDefault</span>();
    \}
\}</code></pre></${i}>
<p>A string names a method of the component instead (<code>onSubmit="handleSubmit"</code>), as in a View's <code>events</code>: useful in a tagged template, whose methods are added with <code>.extend()</code>.</p>
<p>Handlers run from the element where the event happened outward, as the event bubbles, and <code>event.stopPropagation()</code> stops the ones further out. An event that does not bubble, such as <code>focus</code>, <code>blur</code>, <code>mouseenter</code>, <code>load</code> or <code>scroll</code>, runs the handler of the element it happened on and no other. It is caught before it reaches that element, so a <code>stopPropagation()</code> in its handler keeps it from listeners attached to the element directly.</p>
<p>The name is camel-cased and binds the event in lowercase, which is how every native event is named: <code>onDblClick</code> listens for <code>dblclick</code>. For an event named otherwise, such as the events of a web component or a library, write <code>on:</code> and the type exactly as it is dispatched: <code>on:sl-change</code>, <code>on:ionChange</code>, <code>on:htmx:afterSwap</code>. It takes the same values as the camel-cased form. Any other attribute, the lowercase <code>onclick="…"</code> included, is left to the browser as written:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">class</span> <span class="hljs-title class_">SizePicker</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Component</span> \{
    <span class="hljs-title function_">template</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.html\`<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">sl-select</span> <span class="hljs-attr">on:sl-change</span>=</span></span><span class="hljs-subst">\$\{<span class="hljs-variable language_">this</span>.handleChange\}</span><span class="language-xml"><span class="hljs-tag">&gt;</span>…<span class="hljs-tag">&lt;/<span class="hljs-name">sl-select</span>&gt;</span>\`</span>;
    \}

    <span class="hljs-title function_">handleChange</span>(<span class="hljs-params">event</span>) \{
        <span class="hljs-variable language_">this</span>.<span class="hljs-property">model</span>.<span class="hljs-property">size</span> = event.<span class="hljs-property">target</span>.<span class="hljs-property">value</span>;
    \}
\}</code></pre></${i}>
<p>An <code>on*</code> attribute binds a DOM event only on an element. On a component tag it is an option for the child, like any other attribute (see <a href="#props-and-callbacks">Props and callbacks</a>).</p>
<h2 id="props-and-callbacks">Props and callbacks</h2>
<p>The attributes of a component tag are the child's options. A few belong to the component itself and are set on the instance: <code>key</code>, <code>model</code>, <code>state</code>, <code>template</code>, <code>el</code>, <code>tag</code>, <code>attributes</code>, <code>events</code>, and the lifecycle hooks <code>onCreate</code>, <code>onHydrate</code>, <code>onChange</code>, <code>onBeforeUpdate</code>, <code>onUpdate</code>, <code>onBeforeRecycle</code>, <code>onRecycle</code> and <code>onDestroy</code>. Every other option becomes a prop, in <code>this.props</code>. When the child is recycled, only its props are updated.</p>
<p>A function passed as a prop is a callback, and the child decides what to do with it, usually calling it from one of its own event handlers, as <code>Search</code> does above with <code>handleQuery</code>. Name callback props <code>handle*</code>. The prefix sets them apart from DOM event handlers, and keeps them clear of the lifecycle hooks: an option named <code>onChange</code> is not a prop but the child's own hook, so <code>&lt;\$\{Input\} onChange=\$\{fn\} /&gt;</code> makes <code>Input</code> call <code>fn</code> on its model changes instead of re-rendering, and leaves <code>this.props.onChange</code> undefined.</p>
<h2 id="context">Context</h2>
<p>A component rendered with content between its tags, <code>&lt;\$\{Field\}&gt;…&lt;/\$\{Field\}&gt;</code>, renders that content but does not write it: the content belongs to the template around it, whose expressions decide its props. When the content needs something only the host knows, the host <strong>provides</strong> it as a context, and the components inside <strong>inject</strong> it.</p>
<p>A form field is the usual case. <code>Field</code> knows the ids of its description and its error, which come and go with its state, and the control inside it needs them in <code>aria-describedby</code>. Whoever writes the form builds the control:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-comment">// form-control.js: the contract both sides import.</span>
<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="hljs-title class_">FormControl</span> = <span class="hljs-title class_">Symbol</span>(<span class="hljs-string">&#x27;formControl&#x27;</span>);</code></pre></${i}>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">import</span> \{ <span class="hljs-title class_">Component</span> \} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;rasti&#x27;</span>;
<span class="hljs-keyword">import</span> \{ <span class="hljs-title class_">FormControl</span> \} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;./form-control.js&#x27;</span>;

<span class="hljs-keyword">class</span> <span class="hljs-title class_">Field</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Component</span> \{
    <span class="hljs-title function_">provide</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-keyword">const</span> \{ controlId, description, error \} = <span class="hljs-variable language_">this</span>.<span class="hljs-property">props</span>;
        <span class="hljs-keyword">const</span> describedBy = [
            description &amp;&amp; <span class="hljs-string">\`<span class="hljs-subst">\$\{controlId\}</span>-description\`</span>,
            error &amp;&amp; <span class="hljs-string">\`<span class="hljs-subst">\$\{controlId\}</span>-error\`</span>
        ].<span class="hljs-title function_">filter</span>(<span class="hljs-title class_">Boolean</span>).<span class="hljs-title function_">join</span>(<span class="hljs-string">&#x27; &#x27;</span>);
        <span class="hljs-keyword">return</span> \{
            [<span class="hljs-title class_">FormControl</span>] : \{ id : controlId, describedBy : describedBy || <span class="hljs-literal">null</span>, invalid : !!error \}
        \};
    \}

    <span class="hljs-title function_">template</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-keyword">const</span> \{ controlId, label, description, error \} = <span class="hljs-variable language_">this</span>.<span class="hljs-property">props</span>;
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.html\`<span class="language-xml">
            <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;field&quot;</span>&gt;</span>
                <span class="hljs-tag">&lt;<span class="hljs-name">label</span> <span class="hljs-attr">for</span>=<span class="hljs-string">&quot;</span></span></span><span class="hljs-subst">\$\{controlId\}</span><span class="language-xml"><span class="hljs-tag"><span class="hljs-string">&quot;</span>&gt;</span></span><span class="hljs-subst">\$\{label\}</span><span class="language-xml"><span class="hljs-tag">&lt;/<span class="hljs-name">label</span>&gt;</span>
                </span><span class="hljs-subst">\$\{description &amp;&amp; <span class="hljs-variable language_">this</span>.html\`<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">id</span>=<span class="hljs-string">&quot;</span></span></span><span class="hljs-subst">\$\{controlId\}</span><span class="language-xml"><span class="hljs-tag"><span class="hljs-string">-description&quot;</span>&gt;</span></span><span class="hljs-subst">\$\{description\}</span><span class="language-xml"><span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>\`</span>\}</span><span class="language-xml">
                </span><span class="hljs-subst">\$\{<span class="hljs-variable language_">this</span>.props.renderChildren()\}</span><span class="language-xml">
                </span><span class="hljs-subst">\$\{error &amp;&amp; <span class="hljs-variable language_">this</span>.html\`<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">id</span>=<span class="hljs-string">&quot;</span></span></span><span class="hljs-subst">\$\{controlId\}</span><span class="language-xml"><span class="hljs-tag"><span class="hljs-string">-error&quot;</span>&gt;</span></span><span class="hljs-subst">\$\{error\}</span><span class="language-xml"><span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>\`</span>\}</span><span class="language-xml">
            <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
        \`</span>;
    \}
\}</code></pre></${i}>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">import</span> \{ <span class="hljs-title class_">Component</span> \} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;rasti&#x27;</span>;
<span class="hljs-keyword">import</span> \{ <span class="hljs-title class_">FormControl</span> \} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;./form-control.js&#x27;</span>;

<span class="hljs-comment">// An explicit \`id\` wins. Without a field around it, it is a plain input.</span>
<span class="hljs-keyword">const</span> <span class="hljs-title class_">Input</span> = <span class="hljs-title class_">Component</span>.<span class="hljs-title function_">create</span>(<span class="hljs-function">(<span class="hljs-params">\{ props, inject, html \}</span>) =&gt;</span> \{
    <span class="hljs-keyword">const</span> control = <span class="hljs-title function_">inject</span>(<span class="hljs-title class_">FormControl</span>);
    <span class="hljs-keyword">return</span> html\`<span class="language-xml">
        <span class="hljs-tag">&lt;<span class="hljs-name">input</span>
            <span class="hljs-attr">name</span>=<span class="hljs-string">&quot;</span></span></span><span class="hljs-subst">\$\{props.name\}</span><span class="language-xml"><span class="hljs-tag"><span class="hljs-string">&quot;</span>
            <span class="hljs-attr">id</span>=<span class="hljs-string">&quot;</span></span></span><span class="hljs-subst">\$\{props.id || control.id\}</span><span class="language-xml"><span class="hljs-tag"><span class="hljs-string">&quot;</span>
            <span class="hljs-attr">aria-describedby</span>=<span class="hljs-string">&quot;</span></span></span><span class="hljs-subst">\$\{control.describedBy\}</span><span class="language-xml"><span class="hljs-tag"><span class="hljs-string">&quot;</span>
            <span class="hljs-attr">aria-invalid</span>=<span class="hljs-string">&quot;</span></span></span><span class="hljs-subst">\$\{control.invalid ? <span class="hljs-string">&#x27;true&#x27;</span> : <span class="hljs-literal">null</span>\}</span><span class="language-xml"><span class="hljs-tag"><span class="hljs-string">&quot;</span>
        &gt;</span>
    \`</span>;
\});</code></pre></${i}>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">class</span> <span class="hljs-title class_">SignUp</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Component</span> \{
    <span class="hljs-title function_">template</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.html\`<span class="language-xml">
            <span class="hljs-tag">&lt;<span class="hljs-name">form</span>&gt;</span>
                &lt;</span><span class="hljs-subst">\$\{Field\}</span><span class="language-xml"> controlId=&quot;email&quot; label=&quot;Email&quot; description=&quot;We never share it.&quot; error=&quot;</span><span class="hljs-subst">\$\{<span class="hljs-variable language_">this</span>.model.error\}</span><span class="language-xml">&quot;&gt;
                    &lt;</span><span class="hljs-subst">\$\{Input\}</span><span class="language-xml"> name=&quot;email&quot; /&gt;
                &lt;/</span><span class="hljs-subst">\$\{Field\}</span><span class="language-xml">&gt;
            <span class="hljs-tag">&lt;/<span class="hljs-name">form</span>&gt;</span>
        \`</span>;
    \}
\}</code></pre></${i}>
<p><strong><code>provide()</code></strong> runs on every render of the providing component, before its children render, and returns the values of each context by key. Each key gets one <code>Model</code>, created on the first render and <code>set</code> with the new values on every later one. Return the same keys, with the same properties, every time, <code>null</code> for a value that is absent: a consumer keeps the model it found, and a model only reads the properties it was created with. Development builds warn when they change.</p>
<p><strong><code>inject(key)</code></strong> returns the model of the nearest component above that provides the key, so a field nested in another reads its own. It walks up the components that render this one, <code>this.parent</code>, and a component in between that does not provide the key is skipped. Without a provider it returns an empty model, the same one for every key and every component, whose properties read <code>undefined</code>. <code>inject</code> is bound to the component, so a template can take it from the argument as it takes <code>props</code>.</p>
<p><strong>Reading a context subscribes to it</strong>, as a component is subscribed to its props: when the provider renders and the values change, the consumer re-renders, even when its own props did not change. A value that changes without the provider rendering does not reach the consumers. A consumer that also receives new props in that render renders twice.</p>
<p>A context is read by the component that uses it, in its own template. An expression written in the content between the tags belongs to the template around it, like the content does, so it searches from that component and does not see the host: in <code>&lt;\$\{Field\}&gt;&lt;\$\{Input\} id="\$\{self =&gt; self.inject(FormControl).id\}" /&gt;&lt;/\$\{Field\}&gt;</code>, <code>self</code> is <code>SignUp</code>, not <code>Field</code>. In the constructor and in <code>onCreate</code> a component has not been rendered by anyone yet, so <code>inject</code> returns the empty model there, and development builds warn.</p>
<p>A provider of a value for the whole tree, such as a theme or a language, needs no element of its own: its template returns the content slotted into it (see <a href="#containers-returning-a-component">Containers</a>), and the components written in that content, with everything they render, read the context.</p>
<p>A context is a dependency the template does not show, so keep it for what it is good at:</p>
<ul>
<li><strong>The contract lives in a module of its own.</strong> Both sides import the key from it, never from each other, so any control can read it and any container can provide it: <code>Input</code>, <code>Select</code> and <code>Textarea</code> read <code>FormControl</code>; <code>Field</code>, <code>Fieldset</code> or a test provide it. Use <code>Symbol</code> keys, so no other library's context can shadow yours.</li>
<li><strong>Props win.</strong> The context gives defaults, and an explicit prop always overrides them.</li>
<li><strong>The consumer works alone.</strong> Without a provider it gets the empty model, and it is an ordinary component.</li>
<li><strong>For families of components designed together</strong> (a field and its controls, a radio group and its radios, tabs and their panels) <strong>and for values that cross the whole tree</strong> (theme, language, router). Not to skip passing props between components that have nothing to do with each other.</li>
</ul>
<p>A consumer reads a context and does not write to it. The model is not read-only, as props are not, but every consumer of the provider shares it, so a write changes what its siblings see until the provider's next render sets it again. To talk back to the provider, provide a function: <code>\{ name, value, handleChange \}</code> for the radios of a group.</p>
<h2 id="lists">Lists</h2>
<p>An interpolation that returns an array renders a list, with nested arrays flattened into one. Items that render nothing (<code>null</code>, <code>undefined</code>, <code>true</code>, <code>false</code>) are not part of it, so a <code>map</code> that returns <code>null</code> to skip an item updates like any other list. How it updates depends on whether its items have an identity of their own.</p>
<p><strong>A list of markup</strong>, partials from one call site, is updated by position: each item's DOM stays where it is and the new content is patched through it. It is the fastest way to update a list, and it takes no keys, since its items have no identity to declare. When the list reorders, the DOM at each position, focus and input value included, stays there and shows another item's content.</p>
<p><strong>A list of components</strong> keeps each item's instance. Each item is a component tag with a <code>key</code>, which identifies it among its siblings: the instance is recycled across renders and moves with its item when the list reorders, keeping its state and its DOM. Without a key, a component in a list is built again on every update, and development builds warn.</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-comment">// Markup: updated by position.</span>
\$\{<span class="hljs-variable language_">this</span>.<span class="hljs-property">model</span>.<span class="hljs-property">todos</span>.<span class="hljs-title function_">map</span>(<span class="hljs-function"><span class="hljs-params">todo</span> =&gt;</span> <span class="hljs-variable language_">this</span>.html\`<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">li</span>&gt;</span></span><span class="hljs-subst">\$\{todo.title\}</span><span class="language-xml"><span class="hljs-tag">&lt;/<span class="hljs-name">li</span>&gt;</span>\`</span>)\}

<span class="hljs-comment">// Components: keyed, recycled and moved with their item.</span>
\$\{<span class="hljs-variable language_">this</span>.<span class="hljs-property">model</span>.<span class="hljs-property">todos</span>.<span class="hljs-title function_">map</span>(<span class="hljs-function"><span class="hljs-params">todo</span> =&gt;</span> <span class="hljs-variable language_">this</span>.html\`<span class="language-xml">&lt;</span><span class="hljs-subst">\$\{TodoItem\}</span><span class="language-xml"> key=&quot;</span><span class="hljs-subst">\$\{todo.id\}</span><span class="language-xml">&quot; model=&quot;</span><span class="hljs-subst">\$\{todo\}</span><span class="language-xml">&quot; /&gt;\`</span>)\}</code></pre></${i}>
<p>Render the items as markup when they are only content, and as keyed components when they must keep their state, lifecycle or DOM across reorders. The key goes on the item itself (see <a href="#component-tags-and-built-components">Component tags and built components</a>).</p>
<h2 id="functions-across-renders">Functions across renders</h2>
<p>In the template function and subclass forms, every function written in <code>template()</code> is created anew on each render. In the tagged form, a function written directly in the template is created once, with the class, but one created inside an interpolation, such as a function returned by a quoted value or one written in a partial built in a <code>map</code>, is new on every render. A new event handler touches no DOM, and a new prop can cost the child a render.</p>
<p><strong>Event handlers</strong> are not attached to the elements. Each render writes the component's handlers into a list it keeps, and a single listener per event type on its root element looks up the one to call. A new <code>onClick=\$\{() =&gt; this.save()\}</code> on every render binds nothing and touches no DOM: the next click runs the latest one. In a <a href="#lists">list of markup</a>, which is updated by position, the handler goes with the content like the text and the attributes do: the element stays where it is, and its handler is the one of the item now rendered there.</p>
<p><strong>Props</strong> are compared with the previous render's by identity, and a child re-renders when one of them changed. A function, an object or an array created during the render is a new value each time, so the child re-renders whenever its parent does. Nothing breaks, it is only extra work; where it matters, in the rows of a large list or in an expensive child, pass something that keeps its identity, such as a class field or a function written directly in a tagged template:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">class</span> <span class="hljs-title class_">TodoList</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Component</span> \{
    <span class="hljs-comment">// Created once per instance, so it never re-renders the rows.</span>
    handleRemove = <span class="hljs-function">(<span class="hljs-params">todo</span>) =&gt;</span> <span class="hljs-variable language_">this</span>.<span class="hljs-property">model</span>.<span class="hljs-title function_">removeTodo</span>(todo);

    <span class="hljs-title function_">template</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.html\`<span class="language-xml">
            <span class="hljs-tag">&lt;<span class="hljs-name">ul</span>&gt;</span>
                </span><span class="hljs-subst">\$\{<span class="hljs-variable language_">this</span>.model.todos.map(todo =&gt; <span class="hljs-variable language_">this</span>.html\`<span class="language-xml">
                    &lt;</span><span class="hljs-subst">\$\{TodoItem\}</span><span class="language-xml"> key=&quot;</span><span class="hljs-subst">\$\{todo.id\}</span><span class="language-xml">&quot; model=&quot;</span><span class="hljs-subst">\$\{todo\}</span><span class="language-xml">&quot; handleRemove=</span><span class="hljs-subst">\$\{<span class="hljs-variable language_">this</span>.handleRemove\}</span><span class="language-xml"> /&gt;
                \`</span>)\}</span><span class="language-xml">
            <span class="hljs-tag">&lt;/<span class="hljs-name">ul</span>&gt;</span>
        \`</span>;
    \}
\}</code></pre></${i}>
<p>A child rendered with content between its tags, <code>&lt;\$\{Card\}&gt;…&lt;/\$\{Card\}&gt;</code>, re-renders with its parent regardless: that content belongs to the parent and may have changed with it.</p>
<h2 id="switching-components">Switching components</h2>
<p>The class in a component tag is part of the template's structure, like an element's tag name: write a fixed one there, not an expression that changes between renders. To render one component or another, branch on the structure, with a partial for each:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-comment">// Given \`Input\` and \`TextArea\` components:</span>
<span class="hljs-keyword">class</span> <span class="hljs-title class_">Field</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Component</span> \{
    <span class="hljs-title function_">template</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.html\`<span class="language-xml">
            <span class="hljs-tag">&lt;<span class="hljs-name">label</span>&gt;</span>
                </span><span class="hljs-subst">\$\{<span class="hljs-variable language_">this</span>.props.multiline
                    ? <span class="hljs-variable language_">this</span>.html\`<span class="language-xml">&lt;</span><span class="hljs-subst">\$\{TextArea\}</span><span class="language-xml"> value=&quot;</span><span class="hljs-subst">\$\{<span class="hljs-variable language_">this</span>.props.value\}</span><span class="language-xml">&quot; /&gt;\`</span>
                    : <span class="hljs-variable language_">this</span>.html\`<span class="language-xml">&lt;</span><span class="hljs-subst">\$\{Input\}</span><span class="language-xml"> value=&quot;</span><span class="hljs-subst">\$\{<span class="hljs-variable language_">this</span>.props.value\}</span><span class="language-xml">&quot; /&gt;\`</span>\}</span><span class="language-xml">
            <span class="hljs-tag">&lt;/<span class="hljs-name">label</span>&gt;</span>
        \`</span>;
    \}
\}</code></pre></${i}>
<p>Each branch is a template of its own, so each keeps its tag fixed, and switching from one to the other regenerates the content as a changed tag would.</p>
<p>A branch that is nothing but a component tag stands for its component, so two branches naming the same class recycle the instance, as a child built with <code>mount()</code> in each would be. Give them different keys for a switch to build a new one. Markup around the tag, or slotted between its tags, belongs to each branch's template and is regenerated with it.</p>
<p>A template is parsed once, on its first render, and a component tag is paired with its closing tag by the class both name. Tags that name the same class on that render are taken as the same reference from then on: if one of them later names another class, it keeps rendering the first one's.</p>
<h2 id="component-tags-and-built-components">Component tags and built components</h2>
<p>A child component is written as a tag, <code>this.html\`&lt;\$\{Row\} key="\$\{row.id\}" model="\$\{row\}" /&gt;\`</code>. An interpolation may also hold a component that an expression builds, <code>Row.mount(options)</code> or <code>new Row(options)</code>, and both are recycled by the same rules: by key in a list, by type and position anywhere else. A key identifies a child within its class: a child of another class under the same key is built anew. They differ in when the instance is built.</p>
<p>A <strong>tag</strong> hands the render a class and the options to build it with. The render builds the component only when it has none to recycle; when it recycles the previous child, the tag's attributes go to it as its new props and nothing else is created.</p>
<p>An <strong>expression</strong> has already built the component by the time the render sees it, on every render of the parent: its constructor and <code>onCreate</code> run each time. When the render recycles the previous child in its place, the new instance's props are handed to the previous one and the new instance is destroyed, running <code>onDestroy</code>, without ever rendering.</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">class</span> <span class="hljs-title class_">List</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Component</span> \{
    <span class="hljs-title function_">template</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.html\`<span class="language-xml">
            <span class="hljs-tag">&lt;<span class="hljs-name">ul</span>&gt;</span>
                </span><span class="hljs-subst">\$\{<span class="hljs-variable language_">this</span>.model.rows.map(row =&gt; <span class="hljs-variable language_">this</span>.html\`<span class="language-xml">&lt;</span><span class="hljs-subst">\$\{Row\}</span><span class="language-xml"> key=&quot;</span><span class="hljs-subst">\$\{row.id\}</span><span class="language-xml">&quot; model=&quot;</span><span class="hljs-subst">\$\{row\}</span><span class="language-xml">&quot; /&gt;\`</span>)\}</span><span class="language-xml">
            <span class="hljs-tag">&lt;/<span class="hljs-name">ul</span>&gt;</span>
        \`</span>;
    \}
\}</code></pre></${i}>
<p>Written as <code>Row.mount(\{ key : row.id, model : row \})</code>, the same list would build a <code>Row</code> for every row on every update, only to keep the ones it already had. Prefer the tag; keep the expression for when the component has to be built by code, and keep <code>onCreate</code> free of side effects that outlive the instance either way.</p>
<p>A key identifies the item itself, so the component has to be the item. Wrapped in another partial, <code>this.html\`&lt;li&gt;&lt;\$\{Row\} key="\$\{row.id\}" /&gt;&lt;/li&gt;\`</code>, it belongs to that partial and is recreated when the list reorders. Nested arrays are one list: <code>groups.map(group =&gt; group.map(row =&gt; this.html\`&lt;\$\{Row\} key="\$\{row.id\}" /&gt;\`))</code> keys and moves its rows like a flat one.</p>
<h2 id="containers-returning-a-component">Containers: returning a component</h2>
<p>If <code>template()</code> returns a single component, the component becomes a <em>container</em>: it renders that child and adopts the child's root element as its own <code>this.el</code>. This is convenient for wrapping or picking a component:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-comment">// Given a \`Button\` component:</span>

<span class="hljs-keyword">const</span> <span class="hljs-title class_">ButtonOk</span> = <span class="hljs-title class_">Component</span>.<span class="hljs-title function_">create</span>(<span class="hljs-function">(<span class="hljs-params">\{ html \}</span>) =&gt;</span> html\`<span class="language-xml">&lt;</span><span class="hljs-subst">\$\{Button\}</span><span class="language-xml"> className=&quot;ok&quot;&gt;Ok&lt;/</span><span class="hljs-subst">\$\{Button\}</span><span class="language-xml">&gt;\`</span>);

<span class="hljs-keyword">class</span> <span class="hljs-title class_">ButtonCancel</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Component</span> \{
    <span class="hljs-title function_">template</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.html\`<span class="language-xml">&lt;</span><span class="hljs-subst">\$\{Button\}</span><span class="language-xml"> className=&quot;cancel&quot;&gt;Cancel&lt;/</span><span class="hljs-subst">\$\{Button\}</span><span class="language-xml">&gt;\`</span>;
    \}
\}</code></pre></${i}>
<p><code>template()</code> may also return a component it builds, <code>Button.mount(options)</code>, which is then built on every render as described above.</p>
<p>It may also return the content slotted into it. The component then adds no element of its own: it stands on the root of that content, which must be a single element or a single component, and the components in it are its children. That makes a provider that wraps nothing (see <a href="#context">Context</a>), or a gate that shows its content once it is ready:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">const</span> <span class="hljs-title class_">ThemeProvider</span> = <span class="hljs-title class_">Component</span>.<span class="hljs-title function_">create</span>(<span class="hljs-function">(<span class="hljs-params">\{ props \}</span>) =&gt;</span> props.<span class="hljs-title function_">renderChildren</span>()).<span class="hljs-title function_">extend</span>(\{
    <span class="hljs-title function_">provide</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-keyword">return</span> \{ [<span class="hljs-title class_">Theme</span>] : \{ mode : <span class="hljs-variable language_">this</span>.<span class="hljs-property">props</span>.<span class="hljs-property">mode</span> \} \};
    \}
\});

<span class="hljs-keyword">const</span> <span class="hljs-title class_">Gate</span> = <span class="hljs-title class_">Component</span>.<span class="hljs-title function_">create</span>(<span class="hljs-function">(<span class="hljs-params">\{ props, html \}</span>) =&gt;</span> html\`<span class="language-xml">
    </span><span class="hljs-subst">\$\{props.ready ? props.renderChildren() : html\`<span class="language-xml">&lt;</span><span class="hljs-subst">\$\{Spinner\}</span><span class="language-xml"> /&gt;\`</span>\}</span><span class="language-xml">
\`</span>);

<span class="hljs-keyword">const</span> <span class="hljs-title class_">Root</span> = <span class="hljs-title class_">Component</span>.<span class="hljs-title function_">create</span>(<span class="hljs-function">(<span class="hljs-params">\{ model, html \}</span>) =&gt;</span> html\`<span class="language-xml">
    &lt;</span><span class="hljs-subst">\$\{ThemeProvider\}</span><span class="language-xml"> mode=&quot;</span><span class="hljs-subst">\$\{model.theme\}</span><span class="language-xml">&quot;&gt;
        &lt;</span><span class="hljs-subst">\$\{Gate\}</span><span class="language-xml"> ready=&quot;</span><span class="hljs-subst">\$\{model.loaded\}</span><span class="language-xml">&quot;&gt;
            &lt;</span><span class="hljs-subst">\$\{App\}</span><span class="language-xml"> /&gt;
        &lt;/</span><span class="hljs-subst">\$\{Gate\}</span><span class="language-xml">&gt;
    &lt;/</span><span class="hljs-subst">\$\{ThemeProvider\}</span><span class="language-xml">&gt;
\`</span>);</code></pre></${i}>
<h2 id="the-root-partial">The root partial</h2>
<p>The partial returned by <code>template()</code> becomes the component's root element, so it carries two restrictions that the partials rendered inside an interpolation don't have:</p>
<ul>
<li><strong>A single root element.</strong> Its outer element becomes <code>this.el</code>; anything next to it at the top level would render once and then be left out of every update, so development builds throw (<em>Invalid root template</em>). A partial rendered in an interpolation lives between the slot's markers, so it may render as many nodes as it needs.</li>
<li><strong>The same template on every render.</strong> The root is created once and then patched in place, so returning a different template throws (<em>Root template changed</em>). Branch inside the interpolations instead:</li>
</ul>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-keyword">class</span> <span class="hljs-title class_">Panel</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Component</span> \{
    <span class="hljs-title function_">template</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.html\`<span class="language-xml">
            <span class="hljs-tag">&lt;<span class="hljs-name">section</span>&gt;</span></span><span class="hljs-subst">\$\{<span class="hljs-variable language_">this</span>.props.loading ? <span class="hljs-string">&#x27;Loading…&#x27;</span> : <span class="hljs-variable language_">this</span>.renderRows()\}</span><span class="language-xml"><span class="hljs-tag">&lt;/<span class="hljs-name">section</span>&gt;</span>
        \`</span>;
    \}
\}</code></pre></${i}>
<p>Containers follow the same rule: returning a component tag and returning a built component both make one, but they count as different root templates, so a component must keep to one of them across renders.</p>
<h2 id="mounting">Mounting</h2>
<p><code>Component.mount(options, el)</code> creates a component, renders it, appends its element to <code>el</code> and hydrates it there. It starts a whole application, and it places any single component in any element, including one inside a page or an application built another way:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-title class_">App</span>.<span class="hljs-title function_">mount</span>(\{ model \}, <span class="hljs-variable language_">document</span>.<span class="hljs-property">body</span>);
<span class="hljs-title class_">Timer</span>.<span class="hljs-title function_">mount</span>(\{ model \}, <span class="hljs-variable language_">document</span>.<span class="hljs-title function_">getElementById</span>(<span class="hljs-string">&#x27;clock&#x27;</span>));</code></pre></${i}>
<p>Without an element, <code>mount(options)</code> only creates the component, as <code>new</code> does, unless the component has an <code>el</code> of its own, which it hydrates onto. <code>render()</code> then renders it in a detached fragment, and its element is yours to place: <code>sidebar.append(new Timer(\{ model \}).render().el)</code>. The difference is when <code>onHydrate</code> runs: <code>mount</code> calls it once the element is in <code>el</code>, <code>render()</code> before it has been placed, so anything that needs the element in the document, such as measuring or focusing it, belongs to a component started with <code>mount</code>.</p>
<p>Inside a template, a child is written as a component tag rather than built with <code>mount</code> or <code>new</code> (see <a href="#component-tags-and-built-components">Component tags and built components</a>).</p>
<p><code>destroy()</code> stops the component's subscriptions, removes its listeners and destroys its children, but leaves its element in the DOM. Chain <code>removeElement()</code> to take it out: <code>timer.destroy().removeElement()</code>.</p>
<p>On the server, a component renders to HTML with <code>toString()</code>. In the browser, <code>mount(options, el, true)</code> hydrates that markup instead of rendering it again:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-comment">// Server: reset the component counter on every request, to keep the markup short</span>
<span class="hljs-comment">// and the same on every request.</span>
<span class="hljs-title class_">Component</span>.<span class="hljs-title function_">resetUid</span>();
<span class="hljs-keyword">const</span> html = <span class="hljs-string">\`&lt;!doctype html&gt;&lt;html&gt;&lt;body&gt;<span class="hljs-subst">\$\{<span class="hljs-keyword">new</span> App(\{ model \})\}</span>&lt;/body&gt;&lt;/html&gt;\`</span>;

<span class="hljs-comment">// Browser: hydrate the served markup.</span>
<span class="hljs-title class_">App</span>.<span class="hljs-title function_">mount</span>(\{ model \}, <span class="hljs-variable language_">document</span>.<span class="hljs-property">body</span>, <span class="hljs-literal">true</span>);</code></pre></${i}>
<p>The browser has to render what the server rendered, with the same data and the same version of Rasti.</p>
<p>The page around the components needs no Rasti. A static page, built once or on every request, can hold the markup of several components rendered with <code>toString()</code>, and the browser hydrates each one as an island, leaving the rest of the page as it was served. Hydrated into one element, the islands take the served roots one after another, so they go in the order the server rendered them; given each its own root, they go in any order:</p>
<${i}><pre><code class="javascript language-javascript"><span class="hljs-comment">// Server or build step: a static page with two islands.</span>
<span class="hljs-keyword">const</span> html = <span class="hljs-string">\`&lt;main&gt;
    &lt;h1&gt;Shop&lt;/h1&gt;
    <span class="hljs-subst">\$\{<span class="hljs-keyword">new</span> Search()\}</span>
    &lt;section&gt;<span class="hljs-subst">\$\{<span class="hljs-keyword">new</span> Cart(\{ model \})\}</span>&lt;/section&gt;
&lt;/main&gt;\`</span>;

<span class="hljs-comment">// Browser: into one element, in the served order...</span>
<span class="hljs-keyword">const</span> main = <span class="hljs-variable language_">document</span>.<span class="hljs-title function_">querySelector</span>(<span class="hljs-string">&#x27;main&#x27;</span>);
<span class="hljs-title class_">Search</span>.<span class="hljs-title function_">mount</span>(\{\}, main, <span class="hljs-literal">true</span>);
<span class="hljs-title class_">Cart</span>.<span class="hljs-title function_">mount</span>(\{ model \}, main, <span class="hljs-literal">true</span>);

<span class="hljs-comment">// ...or each onto its own root, in any order.</span>
<span class="hljs-title class_">Cart</span>.<span class="hljs-title function_">mount</span>(\{ model \}, <span class="hljs-variable language_">document</span>.<span class="hljs-title function_">querySelector</span>(<span class="hljs-string">&#x27;.cart&#x27;</span>), <span class="hljs-literal">true</span>);
<span class="hljs-title class_">Search</span>.<span class="hljs-title function_">mount</span>(\{\}, <span class="hljs-variable language_">document</span>.<span class="hljs-title function_">querySelector</span>(<span class="hljs-string">&#x27;.search&#x27;</span>), <span class="hljs-literal">true</span>);</code></pre></${i}></article>
        `;export{c as default};