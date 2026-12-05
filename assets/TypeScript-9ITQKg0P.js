import{d as e,l as t,o as n,r,t as i,u as a}from"./index-GE-pzWSs.js";import{t as o}from"./Table-Wt8sF5-I.js";var{classes:s}=n({root:{...t(`bodyMd`),padding:`var(--rui-spacing-lg)`,margin:`0 auto`,maxWidth:`var(--rui-app-maxWidth)`,color:`var(--rui-palette-neutral-foregroundLevel2)`,"& h1":{...t(`h2`),color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-lg) 0`},"& h2":{...t(`h3`),fontWeight:`var(--rui-fontWeight-xl)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-lg) 0`,padding:`var(--rui-spacing-sm) 0`,borderBottom:`1px solid ${r(`var(--rui-palette-neutral-foregroundLevel1)`,.2)}`},"& h3":{...t(`h4`),color:`var(--rui-palette-neutral-foregroundLevel2)`,margin:`var(--rui-spacing-lg) 0`,overflowY:`hidden`,overflowX:`auto`},"& h4":{...t(`titleLg`),color:`var(--rui-palette-neutral-foregroundLevel3)`,margin:`var(--rui-spacing-lg) 0`},"& h5":{...t(`h4`),fontWeight:`var(--rui-fontWeight-md)`,color:`var(--rui-palette-neutral-foregroundLevel3)`,margin:`var(--rui-spacing-lg) 0`},"& p, & li":{...t(`bodyMd`),color:`var(--rui-palette-neutral-foregroundLevel2)`,margin:`var(--rui-spacing-lg) 0`},"& li::marker":{color:`var(--rui-palette-neutral-foregroundLevel3)`},"& code":{fontFamily:`var(--rui-fontFamily-code)`,fontSize:`0.875em`,lineHeight:`var(--rui-lineHeight-sm)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,background:r(`var(--rui-palette-neutral-foregroundLevel3)`,.12),border:`1px solid ${r(`var(--rui-palette-neutral-foregroundLevel3)`,.16)}`,borderRadius:`var(--rui-borderRadius-xs)`,padding:`0.1em 0.35em`,overflowWrap:`break-word`},"& a > code":{color:`inherit`},"& pre > code":{fontSize:`var(--rui-fontSize-sm)`,lineHeight:`var(--rui-lineHeight-md)`,borderRadius:`var(--rui-borderRadius-sm)`,border:`none`,boxShadow:`var(--rui-shadow-xs)`,display:`block`,background:`#282c34`,color:`#abb2bf`,overflowX:`auto`,padding:`1em`,overflowWrap:`normal`},"& blockquote":{margin:`var(--rui-spacing-lg) 0`,padding:`0 var(--rui-spacing-lg)`,borderLeft:`3px solid var(--rui-palette-primary-main)`,borderRadius:`var(--rui-borderRadius-xs)`,background:r(`var(--rui-palette-primary-main)`,.08)},"& blockquote > p":{margin:0,padding:`var(--rui-spacing-md) 0`},"& hr":{border:`none`,borderTop:`1px solid ${r(`var(--rui-palette-neutral-foregroundLevel1)`,.2)}`,margin:`var(--rui-spacing-xl) 0`},"& a":{color:`var(--rui-palette-primary-foregroundMain)`,textDecoration:`none`,"&:visited, &:active":{color:`var(--rui-palette-primary-foregroundMain)`},"&:hover":{textDecoration:`underline`,color:`var(--rui-palette-primary-foregroundDark)`}},margin:0,width:`100%`,boxSizing:`border-box`},tableScroll:{overflowX:`auto`,margin:`var(--rui-spacing-lg) 0`}}),c=e.create`
            <article class="${({props:e})=>a(s.root,e.className)}"><h1 id="typescript">TypeScript</h1>
<p><strong>Rasti</strong> ships with TypeScript declarations out of the box. The types are bundled in the package and resolved automatically.</p>
<h2 id="components">Components</h2>
<p>In TypeScript the <strong>subclass form types best</strong>. The generics type <code>props</code> and <code>state</code>, the interpolations are ordinary expressions the compiler already checks, handlers are arrows that close over a typed <code>this</code>, and the class name is a value <em>and</em> a type — so no <code>InstanceType</code> alias and no annotated callbacks:</p>
<${i}><pre><code class="ts language-ts"><span class="hljs-keyword">interface</span> <span class="hljs-title class_">CounterProps</span> \{ <span class="hljs-attr">initial</span>: <span class="hljs-built_in">number</span>; <span class="hljs-attr">label</span>: <span class="hljs-built_in">string</span> \}

<span class="hljs-keyword">class</span> <span class="hljs-title class_">Counter</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Component</span>&lt;<span class="hljs-title class_">CounterProps</span>&gt; \{
    <span class="hljs-attr">timer</span>: <span class="hljs-built_in">number</span> | <span class="hljs-literal">null</span> = <span class="hljs-literal">null</span>; <span class="hljs-comment">// instance fields declared normally</span>

    <span class="hljs-title function_">template</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.html\`<span class="language-xml">
            <span class="hljs-tag">&lt;<span class="hljs-name">div</span>&gt;</span>
                <span class="hljs-tag">&lt;<span class="hljs-name">span</span>&gt;</span></span><span class="hljs-subst">\$\{<span class="hljs-variable language_">this</span>.props.label\}</span><span class="language-xml">: </span><span class="hljs-subst">\$\{<span class="hljs-variable language_">this</span>.props.initial\}</span><span class="language-xml"><span class="hljs-tag">&lt;/<span class="hljs-name">span</span>&gt;</span>
                <span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">onClick</span>=</span></span><span class="hljs-subst">\$\{() =&gt; <span class="hljs-variable language_">this</span>.increment()\}</span><span class="language-xml"><span class="hljs-tag">&gt;</span>+<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span>
            <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
        \`</span>;
    \}

    <span class="hljs-title function_">increment</span>(<span class="hljs-params"></span>) \{ <span class="hljs-comment">/* \`this\` and \`this.props\` are typed */</span> \}
\}

<span class="hljs-keyword">const</span> <span class="hljs-attr">counter</span>: <span class="hljs-title class_">Counter</span> = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Counter</span>(\{ <span class="hljs-attr">initial</span>: <span class="hljs-number">0</span>, <span class="hljs-attr">label</span>: <span class="hljs-string">&#x27;Clicks&#x27;</span> \}); <span class="hljs-comment">// ✅ \`Counter\` is also a type</span>
<span class="hljs-title class_">Counter</span>.<span class="hljs-title function_">mount</span>(\{ <span class="hljs-attr">initial</span>: <span class="hljs-number">0</span>, <span class="hljs-attr">label</span>: <span class="hljs-string">&#x27;Clicks&#x27;</span> \}, <span class="hljs-variable language_">document</span>.<span class="hljs-property">body</span>).<span class="hljs-title function_">increment</span>(); <span class="hljs-comment">// ✅ options and methods typed</span></code></pre></${i}>
<p>With <code>Component.create</code>, pass the generics explicitly to type the resulting class. A template function receives the typed component as its argument, and as <code>this</code>, so its template is checked like a subclass's, with no annotations:</p>
<${i}><pre><code class="ts language-ts"><span class="hljs-keyword">const</span> <span class="hljs-title class_">Header</span> = <span class="hljs-title class_">Component</span>.<span class="hljs-property">create</span>&lt;\{ <span class="hljs-attr">title</span>: <span class="hljs-built_in">string</span> \}&gt;(<span class="hljs-function">(<span class="hljs-params">\{ props, html \}</span>) =&gt;</span> html\`<span class="language-xml">
    <span class="hljs-tag">&lt;<span class="hljs-name">header</span>&gt;</span><span class="hljs-tag">&lt;<span class="hljs-name">h1</span>&gt;</span></span><span class="hljs-subst">\$\{props.title\}</span><span class="language-xml"><span class="hljs-tag">&lt;/<span class="hljs-name">h1</span>&gt;</span><span class="hljs-tag">&lt;/<span class="hljs-name">header</span>&gt;</span>
\`</span>);

<span class="hljs-keyword">new</span> <span class="hljs-title class_">Header</span>(\{ <span class="hljs-attr">title</span>: <span class="hljs-string">&#x27;Todos&#x27;</span> \}); <span class="hljs-comment">// ✅</span>

<span class="hljs-comment">// With a typed model:</span>
<span class="hljs-keyword">const</span> <span class="hljs-title class_">App</span> = <span class="hljs-title class_">Component</span>.<span class="hljs-property">create</span>&lt;\{\}, <span class="hljs-built_in">any</span>, <span class="hljs-title class_">AppModel</span>&gt;(<span class="hljs-function">(<span class="hljs-params">\{ model, html \}</span>) =&gt;</span> html\`<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">main</span>&gt;</span>...<span class="hljs-tag">&lt;/<span class="hljs-name">main</span>&gt;</span>\`</span>);
<span class="hljs-title class_">App</span>.<span class="hljs-title function_">mount</span>(\{ <span class="hljs-attr">model</span>: <span class="hljs-keyword">new</span> <span class="hljs-title class_">AppModel</span>() \}, <span class="hljs-variable language_">document</span>.<span class="hljs-property">body</span>);</code></pre></${i}>
<p>Unlike a subclass, a component made with <code>create</code> is a value only: to use its name as a type, alias it (see <a href="#helper-types">Helper types</a>).</p>
<p>Without generics, <code>Component.create</code> stays permissive (parity with JS):</p>
<${i}><pre><code class="ts language-ts"><span class="hljs-keyword">const</span> <span class="hljs-title class_">Plain</span> = <span class="hljs-title class_">Component</span>.<span class="hljs-property">create</span><span class="hljs-string">\`&lt;div&gt;&lt;/div&gt;\`</span>;
<span class="hljs-keyword">new</span> <span class="hljs-title class_">Plain</span>(\{ <span class="hljs-attr">anything</span>: <span class="hljs-string">&#x27;goes&#x27;</span> \}); <span class="hljs-comment">// ✅</span></code></pre></${i}>
<p>When a component is used with inner content (<code>&lt;\$\{Card\}&gt;...&lt;/\$\{Card\}&gt;</code>), rasti injects a <code>renderChildren</code> function into its props at runtime. Declare it in <code>P</code> to use it:</p>
<${i}><pre><code class="ts language-ts"><span class="hljs-keyword">interface</span> <span class="hljs-title class_">CardProps</span> \{ <span class="hljs-attr">title</span>: <span class="hljs-built_in">string</span>; <span class="hljs-attr">renderChildren</span>?: <span class="hljs-function">() =&gt;</span> <span class="hljs-built_in">any</span>; \}

<span class="hljs-keyword">const</span> <span class="hljs-title class_">Card</span> = <span class="hljs-title class_">Component</span>.<span class="hljs-property">create</span>&lt;<span class="hljs-title class_">CardProps</span>&gt;(<span class="hljs-function">(<span class="hljs-params">\{ props, html \}</span>) =&gt;</span> html\`<span class="language-xml">
    <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">&quot;card&quot;</span>&gt;</span>
        <span class="hljs-tag">&lt;<span class="hljs-name">h2</span>&gt;</span></span><span class="hljs-subst">\$\{props.title\}</span><span class="language-xml"><span class="hljs-tag">&lt;/<span class="hljs-name">h2</span>&gt;</span>
        </span><span class="hljs-subst">\$\{props.renderChildren?.()\}</span><span class="language-xml">
    <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
\`</span>);</code></pre></${i}>
<p>In the tagged form, the interpolations are typed by annotating their parameter with the component type instead (see <a href="#typing-template-interpolations">Typing template interpolations</a>).</p>
<p><code>Component.extend</code> adds the object members to the instance type. Inside its methods, <code>this</code> is the extended component, and lifecycle overrides get their parameters typed automatically:</p>
<${i}><pre><code class="ts language-ts"><span class="hljs-keyword">const</span> <span class="hljs-title class_">Counter</span> = <span class="hljs-title class_">Component</span>.<span class="hljs-property">create</span>&lt;\{ <span class="hljs-attr">initial</span>: <span class="hljs-built_in">number</span> \}&gt;(<span class="hljs-function">(<span class="hljs-params">\{ html \}</span>) =&gt;</span> html\`<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span>&gt;</span>...<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>\`</span>).<span class="hljs-title function_">extend</span>(\{
    <span class="hljs-title function_">onCreate</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-variable language_">this</span>.<span class="hljs-property">state</span> = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Model</span>(\{ <span class="hljs-attr">count</span>: <span class="hljs-variable language_">this</span>.<span class="hljs-property">props</span>.<span class="hljs-property">initial</span> \}); <span class="hljs-comment">// \`this\` is typed</span>
    \},
    <span class="hljs-title function_">onChange</span>(<span class="hljs-params">model, changed</span>) \{ <span class="hljs-comment">// parameters typed automatically</span>
        <span class="hljs-keyword">if</span> (<span class="hljs-string">&#x27;count&#x27;</span> <span class="hljs-keyword">in</span> changed) <span class="hljs-variable language_">this</span>.<span class="hljs-title function_">render</span>();
    \},
    <span class="hljs-title function_">increment</span>(<span class="hljs-params"></span>) \{ <span class="hljs-variable language_">this</span>.<span class="hljs-property">state</span>.<span class="hljs-property">count</span>++; \},
\});

<span class="hljs-title class_">Counter</span>.<span class="hljs-title function_">mount</span>(\{ <span class="hljs-attr">initial</span>: <span class="hljs-number">0</span> \}, <span class="hljs-variable language_">document</span>.<span class="hljs-property">body</span>).<span class="hljs-title function_">increment</span>(); <span class="hljs-comment">// ✅ increment is typed</span></code></pre></${i}>
<p>To read attributes off a typed <code>state</code> (or <code>model</code>) directly, define it as a named <code>Model</code> subclass with declaration merging and pass it as the <code>S</code> (or <code>M</code>) generic — then there are no casts anywhere:</p>
<${i}><pre><code class="ts language-ts"><span class="hljs-keyword">class</span> <span class="hljs-title class_">ScoreState</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Model</span>&lt;\{ <span class="hljs-attr">points</span>: <span class="hljs-built_in">number</span> \}&gt; \{\}
<span class="hljs-keyword">interface</span> <span class="hljs-title class_">ScoreState</span> \{ <span class="hljs-attr">points</span>: <span class="hljs-built_in">number</span> \} <span class="hljs-comment">// exposes this.points</span>

<span class="hljs-keyword">class</span> <span class="hljs-title class_">Scoreboard</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Component</span>&lt;\{\}, <span class="hljs-title class_">ScoreState</span>&gt; \{
    <span class="hljs-title function_">onCreate</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-variable language_">this</span>.<span class="hljs-property">state</span> = <span class="hljs-keyword">new</span> <span class="hljs-title class_">ScoreState</span>(\{ <span class="hljs-attr">points</span>: <span class="hljs-number">0</span> \});
        <span class="hljs-variable language_">this</span>.<span class="hljs-property">state</span>.<span class="hljs-property">points</span>++; <span class="hljs-comment">// ✅ typed, no cast</span>
    \}
\}</code></pre></${i}>
<h2 id="models">Models</h2>
<p>Type the attributes with <code>Model&lt;YourAttrs&gt;</code>. Use <strong>declaration merging</strong> to surface the auto-generated getters/setters as instance properties:</p>
<${i}><pre><code class="ts language-ts"><span class="hljs-keyword">import</span> \{ <span class="hljs-title class_">Model</span> \} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;rasti&#x27;</span>;

<span class="hljs-keyword">interface</span> <span class="hljs-title class_">TodoAttrs</span> \{ <span class="hljs-attr">title</span>: <span class="hljs-built_in">string</span>; <span class="hljs-attr">completed</span>: <span class="hljs-built_in">boolean</span>; \}

<span class="hljs-keyword">class</span> <span class="hljs-title class_">Todo</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Model</span>&lt;<span class="hljs-title class_">TodoAttrs</span>&gt; \{
    <span class="hljs-keyword">get</span> <span class="hljs-title function_">defaults</span>() \{ <span class="hljs-keyword">return</span> \{ <span class="hljs-attr">title</span>: <span class="hljs-string">&#x27;&#x27;</span>, <span class="hljs-attr">completed</span>: <span class="hljs-literal">false</span> \}; \}
    <span class="hljs-title function_">toggle</span>(<span class="hljs-params"></span>) \{ <span class="hljs-variable language_">this</span>.<span class="hljs-property">completed</span> = !<span class="hljs-variable language_">this</span>.<span class="hljs-property">completed</span>; \}
\}
<span class="hljs-keyword">interface</span> <span class="hljs-title class_">Todo</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_">TodoAttrs</span> \{\} <span class="hljs-comment">// Exposes this.title, this.completed</span>

<span class="hljs-keyword">const</span> t = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Todo</span>(\{ <span class="hljs-attr">title</span>: <span class="hljs-string">&#x27;x&#x27;</span> \});
t.<span class="hljs-property">title</span>.<span class="hljs-title function_">toUpperCase</span>(); <span class="hljs-comment">// ✅</span>
t.<span class="hljs-title function_">on</span>(<span class="hljs-string">&#x27;change:completed&#x27;</span>, <span class="hljs-function">(<span class="hljs-params">m, value</span>) =&gt;</span> value &amp;&amp; <span class="hljs-comment">/* boolean */</span> <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-string">&#x27;done&#x27;</span>));</code></pre></${i}>
<h2 id="helper-types">Helper types</h2>
<${i}><pre><code class="ts language-ts"><span class="hljs-keyword">import</span> \{
    <span class="hljs-title class_">EventHandler</span>,
    <span class="hljs-title class_">RenderExpression</span>,
    <span class="hljs-title class_">ModelAttrs</span>,
    <span class="hljs-title class_">ComponentProps</span>,
    <span class="hljs-title class_">ComponentState</span>,
    <span class="hljs-title class_">ComponentModel</span>,
\} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;rasti&#x27;</span>;

<span class="hljs-comment">// \`Counter\` (defined above with Component.create) is a *value*. To use the name in</span>
<span class="hljs-comment">// type position, alias it once — now \`Counter\` is both a value and a type:</span>
<span class="hljs-keyword">type</span> <span class="hljs-title class_">Counter</span> = <span class="hljs-title class_">InstanceType</span>&lt;<span class="hljs-keyword">typeof</span> <span class="hljs-title class_">Counter</span>&gt;;

<span class="hljs-comment">// Typed event handler with \`this\` bound to the component</span>
<span class="hljs-keyword">const</span> <span class="hljs-attr">onClick</span>: <span class="hljs-title class_">EventHandler</span>&lt;<span class="hljs-title class_">Counter</span>, <span class="hljs-title class_">MouseEvent</span>&gt; = <span class="hljs-keyword">function</span>(<span class="hljs-params">ev</span>) \{
    <span class="hljs-variable language_">this</span>.<span class="hljs-property">props</span>.<span class="hljs-property">initial</span>;
\};

<span class="hljs-comment">// Typed render expression (\`(component) =&gt; any\`)</span>
<span class="hljs-keyword">const</span> <span class="hljs-attr">renderLabel</span>: <span class="hljs-title class_">RenderExpression</span>&lt;<span class="hljs-title class_">Counter</span>&gt; = <span class="hljs-function">(<span class="hljs-params">\{ props \}</span>) =&gt;</span> props.<span class="hljs-property">initial</span>;

<span class="hljs-comment">// Extract types from existing classes</span>
<span class="hljs-keyword">type</span> A = <span class="hljs-title class_">ModelAttrs</span>&lt;<span class="hljs-title class_">Todo</span>&gt;;        <span class="hljs-comment">// Todo extends Model → already a type, no alias</span>
<span class="hljs-keyword">type</span> P = <span class="hljs-title class_">ComponentProps</span>&lt;<span class="hljs-title class_">Counter</span>&gt;; <span class="hljs-comment">// pass the instance; \`ComponentProps&lt;typeof Counter&gt;\` is \`never\`</span>
<span class="hljs-keyword">type</span> S = <span class="hljs-title class_">ComponentState</span>&lt;<span class="hljs-title class_">Counter</span>&gt;;</code></pre></${i}>
<blockquote>
  <p>Components made with <code>Component.create</code> are <strong>values</strong>, not types. To use one as a type outside its own template — as with <code>Counter</code> above — add <code>type X = InstanceType&lt;typeof X&gt;</code> next to the definition, or write <code>InstanceType&lt;typeof X&gt;</code> inline. Inside its own template, use <code>Component&lt;P, S, M&gt;</code> instead (see <a href="#typing-template-interpolations">Typing template interpolations</a>). Neither a <code>Model</code> subclass nor a component authored as a subclass needs an alias, since <code>class</code> already declares both a value and a type.</p>
</blockquote>
<p>A typed component is a <code>Component</code>, and a typed model a <code>Model</code>, so code written for any of them takes it. For any component class, write <code>typeof Component&lt;any&gt;</code>: <code>typeof Component</code> is a class whose constructor takes any options, which a component with required props is not.</p>
<${i}><pre><code class="ts language-ts"><span class="hljs-keyword">function</span> <span class="hljs-title function_">openDialog</span>(<span class="hljs-params"><span class="hljs-attr">dialog</span>: <span class="hljs-title class_">Component</span></span>) \{ <span class="hljs-variable language_">document</span>.<span class="hljs-property">body</span>.<span class="hljs-title function_">append</span>(dialog.<span class="hljs-property">el</span>); \}
<span class="hljs-title function_">openDialog</span>(<span class="hljs-keyword">new</span> <span class="hljs-title class_">Counter</span>(\{ <span class="hljs-attr">initial</span>: <span class="hljs-number">0</span> \})); <span class="hljs-comment">// ✅</span>

<span class="hljs-keyword">const</span> <span class="hljs-attr">routes</span>: <span class="hljs-title class_">Record</span>&lt;<span class="hljs-built_in">string</span>, <span class="hljs-keyword">typeof</span> <span class="hljs-title class_">Component</span>&lt;<span class="hljs-built_in">any</span>&gt;&gt; = \{ <span class="hljs-attr">counter</span>: <span class="hljs-title class_">Counter</span>, <span class="hljs-attr">header</span>: <span class="hljs-title class_">Header</span> \}; <span class="hljs-comment">// ✅</span></code></pre></${i}>
<h2 id="contexts">Contexts</h2>
<p>Type a context key with <code>InjectionKey&lt;T&gt;</code>, where <code>T</code> is the shape of the values it carries. At runtime it is a plain <code>Symbol</code>, so it keys the object <code>provide()</code> returns:</p>
<${i}><pre><code class="ts language-ts"><span class="hljs-keyword">import</span> \{ <span class="hljs-title class_">Component</span>, <span class="hljs-title class_">InjectionKey</span> \} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;rasti&#x27;</span>;

<span class="hljs-comment">// form-control.ts</span>
<span class="hljs-keyword">interface</span> <span class="hljs-title class_">FormControlValues</span> \{ <span class="hljs-attr">id</span>: <span class="hljs-built_in">string</span> | <span class="hljs-literal">null</span>; <span class="hljs-attr">describedBy</span>: <span class="hljs-built_in">string</span> | <span class="hljs-literal">null</span>; <span class="hljs-attr">invalid</span>: <span class="hljs-built_in">boolean</span>; \}
<span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="hljs-title class_">FormControl</span>: <span class="hljs-title class_">InjectionKey</span>&lt;<span class="hljs-title class_">FormControlValues</span>&gt; = <span class="hljs-title class_">Symbol</span>(<span class="hljs-string">&#x27;formControl&#x27;</span>);

<span class="hljs-keyword">class</span> <span class="hljs-title class_">Field</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Component</span>&lt;\{ <span class="hljs-attr">controlId</span>: <span class="hljs-built_in">string</span>; <span class="hljs-attr">error</span>?: <span class="hljs-built_in">string</span> \}&gt; \{
    <span class="hljs-title function_">provide</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-keyword">const</span> \{ controlId, error \} = <span class="hljs-variable language_">this</span>.<span class="hljs-property">props</span>;
        <span class="hljs-keyword">return</span> \{
            [<span class="hljs-title class_">FormControl</span>]: \{ <span class="hljs-attr">id</span>: controlId, <span class="hljs-attr">describedBy</span>: error ? <span class="hljs-string">\`<span class="hljs-subst">\$\{controlId\}</span>-error\`</span> : <span class="hljs-literal">null</span>, <span class="hljs-attr">invalid</span>: !!error \},
        \};
    \}
\}

<span class="hljs-keyword">class</span> <span class="hljs-title class_">Input</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Component</span>&lt;\{ <span class="hljs-attr">id</span>?: <span class="hljs-built_in">string</span> \}&gt; \{
    <span class="hljs-title function_">template</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-keyword">const</span> control = <span class="hljs-variable language_">this</span>.<span class="hljs-title function_">inject</span>(<span class="hljs-title class_">FormControl</span>); <span class="hljs-comment">// Model&lt;FormControlValues&gt; &amp; Partial&lt;FormControlValues&gt;</span>
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.html\`<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">id</span>=<span class="hljs-string">&quot;</span></span></span><span class="hljs-subst">\$\{<span class="hljs-variable language_">this</span>.props.id || control.id\}</span><span class="language-xml"><span class="hljs-tag"><span class="hljs-string">&quot;</span>&gt;</span>\`</span>;
    \}
\}</code></pre></${i}>
<p><code>inject</code> returns the provider's model typed by the key. Its values are <code>Partial</code>, because without a provider the model is empty. A plain <code>Symbol</code> or a string key reads as <code>Record&lt;string, any&gt;</code>.</p>
<h2 id="typing-template-interpolations">Typing template interpolations</h2>
<p>This section applies to the <strong>tagged <code>Component.create</code> form</strong>. In the subclass and <code>create(fn)</code> forms the template body is ordinary code inside a typed method, so its interpolations are checked without helpers — that is the simplest way to get full typing.</p>
<p>Functions inside a tagged template are <code>any</code> — rasti can't infer them from the surrounding string. How to type one depends on what rasti calls it with, and that depends on where it sits in the template.</p>
<blockquote>
  <p>Under <code>strict</code> / <code>noImplicitAny</code>, an untyped interpolation callback is an error (TS7031/TS7006), not a silent <code>any</code>. In non-strict mode typing is opt-in.</p>
</blockquote>
<div class="${s.tableScroll}"><${o} border="all">
<thead>
<tr>
<th>Interpolation</th>
<th>Called with</th>
<th>Type it with</th>
</tr>
</thead>
<tbody>
<tr>
<td>Content <code>\$\{fn\}</code> or quoted attr <code>attr="\$\{fn\}"</code></td>
<td>The component, as its argument and as <code>this</code></td>
<td>An arrow annotated with the component type: <code>(\{ props \}: C) =&gt; …</code></td>
</tr>
<tr>
<td>Unquoted <code>onX=\$\{fn\}</code></td>
<td><code>(event, component, matched)</code>, with <code>this</code> the component</td>
<td><code>satisfies EventHandler&lt;C, E&gt;</code></td>
</tr>
<tr>
<td>Function passed to a child (<code>handler=\$\{fn\}</code>)</td>
<td>Whatever the child calls it with</td>
<td><code>satisfies ChildProps['handler']</code></td>
</tr>
</tbody>
</${o}></div>
<p>The component type <code>C</code> is <code>Component&lt;P, S, M&gt;</code> with the same generics passed to <code>create</code>, aliased next to the component. It is not a copy: it is the exact type of the component's instances.</p>
<${i}><pre><code class="ts language-ts"><span class="hljs-keyword">interface</span> <span class="hljs-title class_">ToggleProps</span> \{ <span class="hljs-attr">label</span>: <span class="hljs-built_in">string</span>; \}
<span class="hljs-keyword">class</span> <span class="hljs-title class_">ToggleState</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Model</span>&lt;\{ <span class="hljs-attr">active</span>: <span class="hljs-built_in">boolean</span> \}&gt; \{\}
<span class="hljs-keyword">interface</span> <span class="hljs-title class_">ToggleState</span> \{ <span class="hljs-attr">active</span>: <span class="hljs-built_in">boolean</span>; \}
<span class="hljs-keyword">type</span> <span class="hljs-title class_">ToggleComponent</span> = <span class="hljs-title class_">Component</span>&lt;<span class="hljs-title class_">ToggleProps</span>, <span class="hljs-title class_">ToggleState</span>&gt;;

<span class="hljs-keyword">const</span> <span class="hljs-title class_">Toggle</span> = <span class="hljs-title class_">Component</span>.<span class="hljs-property">create</span>&lt;<span class="hljs-title class_">ToggleProps</span>, <span class="hljs-title class_">ToggleState</span>&gt;<span class="hljs-string">\`
    &lt;button onClick=<span class="hljs-subst">\$\{(<span class="hljs-keyword">function</span>() \{ <span class="hljs-variable language_">this</span>.state!.active = !<span class="hljs-variable language_">this</span>.state!.active; \}) <span class="hljs-keyword">satisfies</span> EventHandler&lt;ToggleComponent, MouseEvent&gt;\}</span>&gt;
        <span class="hljs-subst">\$\{(\{ props, state \}: ToggleComponent) =&gt; <span class="hljs-string">\`<span class="hljs-subst">\$\{props.label\}</span>: <span class="hljs-subst">\$\{state!.active ? <span class="hljs-string">&#x27;on&#x27;</span> : <span class="hljs-string">&#x27;off&#x27;</span>\}</span>\`</span>\}</span>
    &lt;/button&gt;
\`</span>.<span class="hljs-title function_">extend</span>(\{
    <span class="hljs-title function_">onCreate</span>(<span class="hljs-params"></span>) \{ <span class="hljs-variable language_">this</span>.<span class="hljs-property">state</span> = <span class="hljs-keyword">new</span> <span class="hljs-title class_">ToggleState</span>(\{ <span class="hljs-attr">active</span>: <span class="hljs-literal">false</span> \}); \}
\});</code></pre></${i}>
<p>Inside its own template, a component can't use <code>InstanceType&lt;typeof Toggle&gt;</code>: the type of <code>Toggle</code> depends on the template itself, so TypeScript reports a circular reference (TS7022).</p>
<p><strong>Content and quoted attributes</strong> receive the component as their argument, so annotating the parameter types everything they read. A <code>function</code> that reads <code>this</code> instead needs <code>satisfies RenderExpression&lt;C&gt;</code>, which types <code>this</code> as well:</p>
<${i}><pre><code class="ts language-ts">\$\{(<span class="hljs-keyword">function</span>(<span class="hljs-params"></span>) \{ <span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.<span class="hljs-property">props</span>.<span class="hljs-property">label</span>; \}) <span class="hljs-keyword">satisfies</span> <span class="hljs-title class_">RenderExpression</span>&lt;<span class="hljs-title class_">ToggleComponent</span>&gt;\}</code></pre></${i}>
<p><strong>Unquoted handlers</strong> receive the event first, not the component. An annotated parameter still compiles there, since the template's expressions are <code>any</code>, and fails at runtime. <code>satisfies</code> checks the function against what rasti passes it:</p>
<${i}><pre><code class="ts language-ts"><span class="hljs-comment">// Compiles, but the argument is the MouseEvent: \`props\` is undefined at runtime.</span>
onClick=\$\{<span class="hljs-function">(<span class="hljs-params">\{ props \}: <span class="hljs-title class_">ToggleComponent</span></span>) =&gt;</span> <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(props.<span class="hljs-property">label</span>)\}

<span class="hljs-comment">// Rejected (TS2339): \`props\` does not exist on \`MouseEvent\`.</span>
onClick=\$\{(<span class="hljs-function">(<span class="hljs-params">\{ props \}</span>) =&gt;</span> <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(props.<span class="hljs-property">label</span>)) <span class="hljs-keyword">satisfies</span> <span class="hljs-title class_">EventHandler</span>&lt;<span class="hljs-title class_">ToggleComponent</span>, <span class="hljs-title class_">MouseEvent</span>&gt;\}</code></pre></${i}>
<h3 id="templates-that-call-the-components-own-methods">Templates that call the component's own methods</h3>
<p>When the template calls the component's own methods, as in <code>(self) =&gt; self.renderItems()</code>, <code>Component&lt;P, S, M&gt;</code> doesn't have them. Declare them in a class and call <code>create</code> on it. The new component extends that class, so the class is the type to use:</p>
<${i}><pre><code class="ts language-ts"><span class="hljs-keyword">interface</span> <span class="hljs-title class_">ListProps</span> \{ <span class="hljs-attr">items</span>: <span class="hljs-built_in">string</span>[]; <span class="hljs-attr">handleSelect</span>: <span class="hljs-function">(<span class="hljs-params"><span class="hljs-attr">item</span>: <span class="hljs-built_in">string</span></span>) =&gt;</span> <span class="hljs-built_in">void</span>; \}

<span class="hljs-keyword">class</span> <span class="hljs-title class_">ListBase</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Component</span>&lt;<span class="hljs-title class_">ListProps</span>&gt; \{
    <span class="hljs-title function_">renderItems</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.<span class="hljs-property">props</span>.<span class="hljs-property">items</span>.<span class="hljs-title function_">map</span>(<span class="hljs-function">(<span class="hljs-params">item</span>) =&gt;</span> <span class="hljs-variable language_">this</span>.html\`<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">li</span>&gt;</span></span><span class="hljs-subst">\$\{item\}</span><span class="language-xml"><span class="hljs-tag">&lt;/<span class="hljs-name">li</span>&gt;</span>\`</span>);
    \}
    <span class="hljs-title function_">select</span>(<span class="hljs-params"><span class="hljs-attr">ev</span>: <span class="hljs-title class_">MouseEvent</span></span>) \{
        <span class="hljs-keyword">const</span> li = (ev.<span class="hljs-property">target</span> <span class="hljs-keyword">as</span> <span class="hljs-title class_">HTMLElement</span>).<span class="hljs-title function_">closest</span>(<span class="hljs-string">&#x27;li&#x27;</span>);
        <span class="hljs-keyword">if</span> (li) <span class="hljs-variable language_">this</span>.<span class="hljs-property">props</span>.<span class="hljs-title function_">handleSelect</span>(li.<span class="hljs-property">textContent</span>!);
    \}
\}

<span class="hljs-keyword">const</span> <span class="hljs-title class_">List</span> = <span class="hljs-title class_">ListBase</span>.<span class="hljs-property">create</span><span class="hljs-string">\`
    &lt;ul onClick=<span class="hljs-subst">\$\{(<span class="hljs-keyword">function</span>(ev) \{ <span class="hljs-variable language_">this</span>.select(ev); \}) <span class="hljs-keyword">satisfies</span> EventHandler&lt;ListBase, MouseEvent&gt;\}</span>&gt;
        <span class="hljs-subst">\$\{(<span class="hljs-variable language_">self</span>: ListBase) =&gt; <span class="hljs-variable language_">self</span>.renderItems()\}</span>
    &lt;/ul&gt;
\`</span>;

<span class="hljs-title class_">List</span>.<span class="hljs-title function_">mount</span>(\{ <span class="hljs-attr">items</span>: [<span class="hljs-string">&#x27;a&#x27;</span>, <span class="hljs-string">&#x27;b&#x27;</span>], <span class="hljs-attr">handleSelect</span>: <span class="hljs-function">(<span class="hljs-params">item</span>) =&gt;</span> <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(item) \}, <span class="hljs-variable language_">document</span>.<span class="hljs-property">body</span>);</code></pre></${i}>
<p>A subclass that defines <code>template()</code> itself, as in <a href="#components">Components</a>, needs neither the helpers nor <code>create</code>.</p>
<h3 id="functions-passed-to-a-child">Functions passed to a child</h3>
<p>For a function passed to a child, neither helper fits — its type comes from the child's prop. Type it against that prop's declared type (rasti can't connect the attribute to the child, since both live inside the template string):</p>
<${i}><pre><code class="ts language-ts"><span class="hljs-comment">// where the child was created with Component.create&lt;ToggleAllProps&gt;\`...\`</span>
handleChange=\$\{(<span class="hljs-function">(<span class="hljs-params">checked</span>) =&gt;</span> model.<span class="hljs-title function_">toggleAll</span>(checked)) <span class="hljs-keyword">satisfies</span> <span class="hljs-title class_">ToggleAllProps</span>[<span class="hljs-string">&#x27;handleChange&#x27;</span>]\}</code></pre></${i}>
<p>A quoted value is the result of a function the parent runs, so what reaches the child is what that function returns. Annotate its return type with the child's prop: that checks the value, and it types the parameters of a callback returned by a thunk, which would otherwise be an implicit <code>any</code> (TS7006):</p>
<${i}><pre><code class="ts language-ts"><span class="hljs-comment">// where the child was created with Component.create&lt;HeaderProps&gt;\`...\`</span>
handleAddTodo=<span class="hljs-string">&quot;\$\{(\{ model \}: AppComponent): HeaderProps[&#x27;handleAddTodo&#x27;] =&gt; (title) =&gt; model!.addTodo(title)\}&quot;</span></code></pre></${i}>
<p><code>satisfies</code> on the returned callback does the same, <code>(\{ model \}: AppComponent) =&gt; ((title) =&gt; model!.addTodo(title)) satisfies HeaderProps['handleAddTodo']</code>; the return type keeps the whole contract in the signature.</p>
<h2 id="known-limitations">Known limitations</h2>
<ul>
<li><strong>Template interpolation callbacks are <code>any</code></strong> <em>(tagged form only)</em>. Functions in <code>Component.create\`...\`</code> templates can't be inferred from the surrounding string — type them by where they sit in the template (see <a href="#typing-template-interpolations">Typing template interpolations</a>), or author the component as a subclass, where the template body is checked like any other method.</li>
<li><strong>A component can't name its own type in its template</strong> <em>(tagged form only)</em>. <code>InstanceType&lt;typeof X&gt;</code> is circular there (TS7022). Use <code>Component&lt;P, S, M&gt;</code> (see <a href="#typing-template-interpolations">Typing template interpolations</a>), or the class <code>create</code> is called on when the template calls its methods (see <a href="#templates-that-call-the-components-own-methods">Templates that call the component's own methods</a>).</li>
<li><strong><code>Model&lt;A&gt;</code> instance keys require declaration merging</strong>. TypeScript can't add <code>A</code>'s keys to a <code>class extends Model&lt;A&gt;</code> automatically — see the <code>interface Todo extends TodoAttrs \{\}</code> pattern above.</li>
<li><strong>An attribute can't be named after a member of <code>Model</code></strong>. With declaration merging, an attribute such as <code>on</code>, <code>get</code> or <code>set</code> conflicts with the member it shadows, and TypeScript reports it on the merged interface (TS2320). The shadowing breaks the model at runtime too, and development builds warn about it: rename the attribute, or prefix the generated properties with <code>static attributePrefix</code>.</li>
<li><strong><code>provide()</code> is not checked against its keys</strong>. A computed key keeps the value's type, not the <code>InjectionKey</code>'s, so the object <code>provide()</code> returns is typed as values by key and a value of the wrong shape compiles. <code>inject</code> is typed by the key.</li>
<li><strong><code>this.\$()</code> can return <code>null</code></strong>. It mirrors <code>querySelector</code>, so handle the empty case (<code>?.</code>) and pass a type argument to narrow the element: <code>this.\$&lt;HTMLInputElement&gt;('input.edit')?.focus()</code>. <code>this.\$\$()</code> returns a <code>NodeListOf&lt;HTMLElement&gt;</code> (also narrowable).</li>
<li><strong><code>this.model</code> / <code>this.state</code> are optional</strong>. Both are <code>undefined</code> unless provided, so guard (<code>this.model?.foo</code>) or assert (<code>this.model!</code>) when you know one was passed. Both accept a Rasti <code>Model</code> or a model from another library (e.g. Backbone); Components subscribe to <code>change</code> events automatically when the object exposes <code>on</code>/<code>off</code>.</li>
<li><strong><code>state</code> / <code>model</code> are raw generics, <code>props</code> is not</strong>. <code>this.props</code> is <em>always</em> a <code>Model</code> built by rasti, so it's typed <code>Model&lt;P&gt; &amp; P</code> (direct access to <code>P</code>'s keys). But <code>state</code> and <code>model</code> can be anything you provide — a Rasti <code>Model</code>, a Backbone model, a store, or a plain object — so they stay the raw generic. To read a typed <code>Model</code> state/model directly, define it as a named subclass with declaration merging and pass it as the <code>S</code>/<code>M</code> generic (see the <code>Scoreboard</code> example above) — no casts needed.</li>
<li><strong>Weak-type error on narrow props</strong>. If a component's <code>P</code> has no required keys and you pass only options not declared in it, TypeScript reports <em>"has no properties in common"</em> (weak-type check). Fix: declare those options in <code>P</code> — non-reserved options become props at runtime.</li>
<li><strong>Instance fields set in <code>.extend</code> hooks need predeclaration</strong>. <code>.extend</code> infers the instance type from the object's members only, so a field first assigned in <code>onCreate</code> (<code>this.router = ...</code>) isn't known. Predeclare it in the object: <code>router: null as unknown as Router</code>. For components with many instance fields, a class is usually cleaner than <code>.extend</code>: <code>declare router: Router</code> in the class body, assigned in <code>onCreate</code>, and <code>create</code> called on the class (see <a href="#templates-that-call-the-components-own-methods">Templates that call the component's own methods</a>).</li>
</ul></article>
        `;export{c as default};