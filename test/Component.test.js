import { expect } from 'chai';
import Model from '../src/Model.js';
import View from '../src/View.js';
import Component from '../src/Component.js';
import * as Constants from '../src/core/Constants.js';

// Count the elements an update moves inside a container, to tell a list that is
// patched in place from one that is rendered back into position.
const countMoves = container => {
    const counts = { moves : 0 };
    const method = typeof container.moveBefore === 'function' ? 'moveBefore' : 'insertBefore';
    const original = container[method];
    container[method] = function(node, reference) {
        // A fragment carries the content the render produced; an element is a move.
        if (node.nodeType === 1) counts.moves++;
        return original.call(this, node, reference);
    };
    return counts;
};

describe('Component', () => {
    beforeEach(() => {
        document.body.innerHTML = '';
        View.uid = 0;
    });

    describe('Basic functionality', () => {
        it('must exists', () => {
            expect(Component).to.exist;
        });

        it('must be instantiated with new', () => {
            const c = new Component();
            expect(c.render().el.tagName.toLowerCase()).to.be.equal('div');
        });

        it('must be instantiated with new on existing element', () => {
            document.body.innerHTML = `<div id="test-node" ${Constants.ATTRIBUTE_ELEMENT}></div>`;
            const c = new Component({ el : document.getElementById('test-node') });
            expect(c.render().el.id).to.be.equal('test-node');
        });

        it('must mount on dom', () => {
            Component.create`<div id="test-node"></div>`.mount({}, document.body);
            expect(document.getElementById('test-node')).to.exist;
        });

        it('must mount outside document', () => {
            const el = document.createElement('div');
            expect(el.childNodes.length).to.be.equal(0);

            Component.create`<div></div>`.mount({}, el);
            expect(el.childNodes.length).to.be.equal(1);
        });
    });

    describe('Default template', () => {
        it('must build the root element from tag and attributes', () => {
            const c = new Component({ tag : 'section', attributes : { class : 'panel' } });
            c.render();

            expect(c.el.tagName.toLowerCase()).to.be.equal('section');
            expect(c.el.className).to.be.equal('panel');
        });

        it('must accept tag and attributes as functions', () => {
            const c = new Component({
                model : new Model({ level : 2 }),
                tag() { return `h${this.model.level}`; },
                attributes() { return { class : `title-${this.model.level}` }; }
            });
            c.render();

            expect(c.el.tagName.toLowerCase()).to.be.equal('h2');
            expect(c.el.className).to.be.equal('title-2');
        });

        it('must render the content passed by the parent', () => {
            const Inner = Component.create`<b>inner</b>`;
            const c = new Component({ tag : 'section', renderChildren : () => Inner.mount({}) });
            c.render();

            expect(c.children.length).to.be.equal(1);
            expect(c.el.querySelector('b').innerHTML).to.be.equal('inner');
        });

        it('must patch the content in place on re-render', () => {
            const model = new Model({ count : 0 });
            const c = new Component({ model, renderChildren : () => `count: ${model.count}` });
            c.render();

            const rootEl = c.el;
            expect(rootEl.tagName.toLowerCase()).to.be.equal('div');
            expect(rootEl.textContent).to.be.equal('count: 0');

            model.count = 1;
            expect(c.el).to.be.equal(rootEl);
            expect(rootEl.textContent).to.be.equal('count: 1');
        });

        it('must render a void tag self enclosed', () => {
            const model = new Model({ value : 'a' });
            const c = new Component({
                model,
                tag : 'input',
                attributes() { return { type : 'text', value : this.model.value }; }
            });
            c.render();

            expect(c.el.tagName.toLowerCase()).to.be.equal('input');
            expect(c.el.childNodes.length).to.be.equal(0);
            expect(c.el.value).to.be.equal('a');
            // The element is patched like any other root element.
            model.value = 'b';
            expect(c.el.value).to.be.equal('b');
        });

        it('must throw when a void tag is given content', () => {
            const c = new Component({ tag : 'img', renderChildren : () => 'content' });
            expect(() => c.render()).to.throw(/void element/);
        });
    });

    describe('Template creation', () => {
        it('must be created with a self enclosed tag', () => {
            const c = Component.create`<input id="test-node" type="text" />`.mount({}, document.body);
            expect(c.toString()).to.be.equal(`<input id="test-node" type="text" ${Constants.ATTRIBUTE_ELEMENT} />`);
            expect(document.getElementById('test-node')).to.exist;
        });

        it('must be created with a function tag', () => {
            const c = Component.create`<${() => 'div'} id="test-node"><span></span></${() => 'div'}>`.mount({}, document.body);
            expect(c.toString()).to.be.equal(`<div id="test-node" ${Constants.ATTRIBUTE_ELEMENT}><span></span></div>`);
            expect(document.getElementById('test-node')).to.exist;
        });

        it('must be created with a function tag with self enclosed tag', () => {
            const c = Component.create`<${() => 'input'} id="test-node" type="text" />`.mount({}, document.body);
            expect(c.toString()).to.be.equal(`<input id="test-node" type="text" ${Constants.ATTRIBUTE_ELEMENT} />`);
            expect(document.getElementById('test-node')).to.exist;
        });

        it('must keep the self-closing tag ending on elements carrying dynamic attributes', () => {
            Component.create`<svg id="test-node"><circle r="${() => 1}"/><rect width="2"/></svg>`.mount({}, document.body);
            // In foreign content the slash closes the element, so dropping it while
            // rewriting the attributes would nest the following siblings inside.
            const svg = document.getElementById('test-node');
            expect(svg.children).to.have.lengthOf(2);
            expect(svg.querySelector('rect').parentNode).to.be.equal(svg);
        });

        it('must keep the self-closing tag ending on partial elements', () => {
            Component.create`<div id="test-node">${self => self.renderShapes()}</div>`.extend({
                renderShapes() {
                    return this.partial`<svg><circle r="${() => 1}"/><rect width="2"/></svg>`;
                }
            }).mount({}, document.body);

            const svg = document.getElementById('test-node').querySelector('svg');
            expect(svg.children).to.have.lengthOf(2);
            expect(svg.querySelector('rect').parentNode).to.be.equal(svg);
        });

        it('must serialize the tag ending as written in the template', () => {
            const c = Component.create`<div id="test-node"><input value="${() => 'a'}"><img alt="${() => 'b'}"/></div>`.mount();
            expect(c.toString()).to.be.equal(
                `<div id="test-node" ${Constants.ATTRIBUTE_ELEMENT}>` +
                `<input value="a" ${Constants.ATTRIBUTE_ELEMENT}>` +
                `<img alt="b" ${Constants.ATTRIBUTE_ELEMENT}/>` +
                '</div>'
            );
        });

        it('must support header tags', () => {
            Component.create`<h1 id="test-node"></h1>`.mount({}, document.body);
            expect(document.getElementById('test-node')).to.exist;
        });

        it('must serialize literal values holding quotes and `>` without corruption', () => {
            const c = Component.create`<div id="test-node" data-json='{"a":1}' title="x > y" alt="${() => 'ok'}">t</div>`.mount();
            expect(c.toString()).to.be.equal(
                `<div id="test-node" data-json="{&quot;a&quot;:1}" title="x > y" alt="ok" ${Constants.ATTRIBUTE_ELEMENT}>t</div>`
            );
        });

        it('must serialize root literal attributes holding `>` without dynamic ones', () => {
            const c = Component.create`<div id="test-node" title="x > y">t</div>`.mount();
            expect(c.toString()).to.be.equal(
                `<div id="test-node" title="x > y" ${Constants.ATTRIBUTE_ELEMENT}>t</div>`
            );
        });

        it('must expand a component tag whose quoted attribute holds `>`', () => {
            const Child = Component.create`<span>${({ props }) => props.title}</span>`;
            Component.create`<div id="test-node"><${Child} title="a > b" /></div>`.mount({}, document.body);
            expect(document.querySelector('#test-node span').textContent).to.be.equal('a > b');
        });

        it('must expand a component tag with quoted attributes nested in another one', () => {
            const Parent = Component.create`<div>${({ props }) => props.renderChildren()}</div>`;
            const Child = Component.create`<span>${({ props }) => props.label}</span>`;
            Component.create`<div id="test-node"><${Parent} a="1"><${Child} label="b" /></${Parent}></div>`.mount({}, document.body);
            expect(document.querySelector('#test-node div span').textContent).to.be.equal('b');
        });
    });

    describe('Mixed attribute values', () => {
        it('must compose literal text and interpolations into one string', () => {
            const c = Component.create`<a id="test-node" href="/s?a=1&b=${() => 2}" class="base ${({ model }) => model.active ? 'active' : ''}">x</a>`
                .mount({ model : new Model({ active : true }) }, document.body);
            expect(c.el.getAttribute('href')).to.be.equal('/s?a=1&b=2');
            expect(c.el.className).to.be.equal('base active');
        });

        it('must serialize the composed value on first render', () => {
            // A mixed value is plain text, so its `&` serializes escaped; the DOM
            // receives the composed string as written.
            const c = Component.create`<a id="test-node" href="/s?a=1&b=${() => 2}">x</a>`.mount();
            expect(c.toString()).to.be.equal(`<a id="test-node" href="/s?a=1&amp;b=2" ${Constants.ATTRIBUTE_ELEMENT}>x</a>`);
        });

        it('must coerce nullish and boolean parts to the empty string', () => {
            const c = Component.create`<div id="test-node" title="v${() => null}${() => undefined}${() => false}${() => true}:${() => 0}"></div>`
                .mount({}, document.body);
            expect(c.el.getAttribute('title')).to.be.equal('v:0');
        });

        it('must re-join and patch a mixed value on update', () => {
            const model = new Model({ page : 1 });
            const c = Component.create`<a id="test-node" href="/items?page=${({ model }) => model.page}&size=10">x</a>`
                .mount({ model }, document.body);
            expect(c.el.getAttribute('href')).to.be.equal('/items?page=1&size=10');
            model.page = 2;
            expect(c.el.getAttribute('href')).to.be.equal('/items?page=2&size=10');
        });

        it('must not patch a mixed value whose joined string is unchanged', () => {
            const model = new Model({ count : 0 });
            const c = Component.create`<div id="test-node" data-count="${({ model }) => model.count}" title="fixed ${() => 'x'}"></div>`
                .mount({ model }, document.body);
            const calls = [];
            const setAttribute = c.el.setAttribute.bind(c.el);
            c.el.setAttribute = (name, value) => { calls.push(name); return setAttribute(name, value); };
            model.count = 1;
            expect(calls).to.include('data-count');
            expect(calls).to.not.include('title');
        });

        it('must pass a mixed component tag attribute as the joined string', () => {
            const Child = Component.create`<span>${({ props }) => props.title}</span>`;
            Component.create`<div id="test-node"><${Child} title="Mr. ${() => 'X'}" /></div>`.mount({}, document.body);
            expect(document.querySelector('#test-node span').textContent).to.be.equal('Mr. X');
        });

        it('must keep the raw value of a lone interpolation', () => {
            // A value that is exactly one interpolation is not composed: booleans keep
            // driving attribute presence.
            const html = Component.create`<input id="test-node" disabled="${() => false}" />`.mount().toString();
            expect(html).to.not.contain('disabled');
        });
    });

    describe('Attribute escaping by origin', () => {
        it('must render a dynamic entity-looking value identically on first render and update', () => {
            const model = new Model({ title : 'Tom &amp; Jerry' });
            const c = Component.create`<div id="test-node" title="${({ model }) => model.title}"></div>`
                .mount({ model }, document.body);
            expect(c.el.getAttribute('title')).to.be.equal('Tom &amp; Jerry');
            model.title = 'x';
            model.title = 'Tom &amp; Jerry';
            expect(c.el.getAttribute('title')).to.be.equal('Tom &amp; Jerry');
        });

        it('must keep a static entity as HTML source', () => {
            const c = Component.create`<a id="test-node" href="/s?a=1&amp;b=2" title="${() => 'x'}">x</a>`
                .mount({}, document.body);
            expect(c.el.getAttribute('href')).to.be.equal('/s?a=1&b=2');
            expect(c.toString()).to.contain('href="/s?a=1&amp;b=2"');
        });

        it('must pass a dynamic query string to the DOM as written', () => {
            const c = Component.create`<a id="test-node" href="${() => '/s?a=1&b=2'}">x</a>`.mount({}, document.body);
            expect(c.el.getAttribute('href')).to.be.equal('/s?a=1&b=2');
            expect(c.toString()).to.contain('href="/s?a=1&amp;b=2"');
        });

        it('must keep each convention on the same element', () => {
            const c = Component.create`<a id="test-node" href="/s?a=1&amp;b=2" title="${() => 'a & b'}">x</a>`
                .mount({}, document.body);
            expect(c.el.getAttribute('href')).to.be.equal('/s?a=1&b=2');
            expect(c.el.getAttribute('title')).to.be.equal('a & b');
        });

        it('must treat literal parts of a mixed value as plain text', () => {
            // Inside a mixed value the author composes a string, not markup: the
            // literal `&amp;` reaches the DOM as written.
            const c = Component.create`<div id="test-node" title="a &amp; ${() => 'b'}"></div>`.mount({}, document.body);
            expect(c.el.getAttribute('title')).to.be.equal('a &amp; b');
            expect(c.toString()).to.contain('title="a &amp;amp; b"');
        });

        it('must drop the source mark when a spread overwrites a literal', () => {
            const c = Component.create`<div id="test-node" title="a&amp;b" ${() => ({ title : 'a&amp;b' })}></div>`
                .mount({}, document.body);
            // The spread value is plain text: without invalidation the stale literal
            // mark would serialize it as source and the DOM would read `a&b`.
            expect(c.el.getAttribute('title')).to.be.equal('a&amp;b');
        });

        it('must drop the source mark when root attributes overwrite a literal', () => {
            const c = Component.create`<div id="test-node" title="a&amp;b"></div>`
                .extend({ attributes : { title : 'a&amp;b' } })
                .mount({}, document.body);
            expect(c.el.getAttribute('title')).to.be.equal('a&amp;b');
        });

        it('must serialize U+00A0 in a dynamic value as &nbsp;', () => {
            const c = Component.create`<div id="test-node" title="${() => 'a\u00A0b'}"></div>`
                .mount({}, document.body);
            expect(c.toString()).to.contain('title="a&nbsp;b"');
            expect(c.el.getAttribute('title')).to.be.equal('a\u00A0b');
        });

        it('must round-trip a U+00A0 value through server markup and hydration', () => {
            const Main = Component.create`<div title="${() => 'a\u00A0b'}"></div>`;
            Component.resetUid();
            const serverHtml = Main.mount({}).toString();
            expect(serverHtml).to.contain('title="a&nbsp;b"');
            // Client side: the browser parses `&nbsp;` back to U+00A0, hydration
            // leaves it alone and an update writes the same raw character.
            document.body.innerHTML = serverHtml;
            Component.resetUid();
            const client = Main.mount({}, document.body, true);
            expect(client.el.getAttribute('title')).to.be.equal('a\u00A0b');
            client.render();
            expect(client.el.getAttribute('title')).to.be.equal('a\u00A0b');
        });

        it('must serialize < and > in a dynamic value as the DOM does', () => {
            const c = Component.create`<div id="test-node" title="${() => 'a <b> c'}"></div>`
                .mount({}, document.body);
            expect(c.toString()).to.contain('title="a &lt;b&gt; c"');
            expect(c.el.outerHTML).to.contain('title="a &lt;b&gt; c"');
            expect(c.el.getAttribute('title')).to.be.equal('a <b> c');
        });

        it('must keep a dynamic value from closing a noscript element', () => {
            const Page = Component.create`<div><noscript><img alt="${({ props }) => props.alt}"></noscript></div>`;
            const html = new Page({ alt : '</noscript><img src="x" onerror="alert(1)">' }).toString();
            // With scripting enabled, the parser reads a noscript element's content as text
            // up to `</noscript>`: written as is, the value would close it.
            expect(html).to.not.contain('</noscript><img');
            expect(html).to.contain('alt="&lt;/noscript&gt;&lt;img src=&quot;x&quot; onerror=&quot;alert(1)&quot;&gt;"');
        });

        it('must keep a written &nbsp; reference in a source value as written', () => {
            const c = Component.create`<div id="test-node" title="a&nbsp;b"></div>`
                .mount({}, document.body);
            expect(c.toString()).to.contain('title="a&nbsp;b"');
            expect(c.el.getAttribute('title')).to.be.equal('a\u00A0b');
        });
    });

    describe('Value style templates', () => {
        it('must recompute plain interpolated values on each render', () => {
            const Timer = Component.extend({
                template() {
                    return this.partial`<div id="test-node">Seconds: <span>${this.model.seconds}</span></div>`;
                }
            });

            const model = new Model({ seconds : 0 });
            Timer.mount({ model }, document.body);

            const span = document.getElementById('test-node').querySelector('span');
            expect(span.textContent).to.be.equal('0');

            model.seconds = 5;
            expect(span.textContent).to.be.equal('5');
        });

        it('must see state and props in the template on the first render', () => {
            const Greeting = Component.extend({
                template() {
                    return this.partial`<div id="test-node"><span>${this.props.greeting}</span> <b>${this.state.name}</b></div>`;
                }
            });

            Greeting.mount({ state : new Model({ name : 'world' }), greeting : 'Hello' }, document.body);

            const node = document.getElementById('test-node');
            expect(node.querySelector('span').textContent).to.be.equal('Hello');
            expect(node.querySelector('b').textContent).to.be.equal('world');
        });

        it('must support a native subclass defining template()', () => {
            class Timer extends Component {
                template() {
                    return this.partial`<div id="test-node">Seconds: <span>${this.model.seconds}</span></div>`;
                }
            }

            const model = new Model({ seconds : 1 });
            Timer.mount({ model }, document.body);

            const span = document.getElementById('test-node').querySelector('span');
            expect(span.textContent).to.be.equal('1');

            model.seconds = 2;
            expect(span.textContent).to.be.equal('2');
        });

        it('must throw when the root template changes between renders', () => {
            const Toggle = Component.extend({
                template() {
                    return this.model.wide ?
                        this.partial`<section id="test-node"></section>` :
                        this.partial`<div id="test-node"></div>`;
                }
            });

            const model = new Model({ wide : false });
            Toggle.mount({ model }, document.body);

            expect(() => { model.wide = true; }).to.throw(/Root template changed/);
        });

        it('must throw when the root template has more than one root element', () => {
            // `this.el` would be the first element, and everything beside it would
            // render once and then be left out of every update.
            const Split = Component.create`<div id="test-node"></div><span></span>`;

            expect(() => Split.mount({}, document.body)).to.throw(/Invalid root template/);
        });

        it('must throw when the root template writes content beside the root element', () => {
            const Text = Component.create`text <div id="test-node"></div>`;
            const Tail = Component.create`<div id="test-node"></div>${'tail'}`;
            const Commented = Component.create`<!-- note --><div id="test-node"></div>`;

            expect(() => Text.mount({}, document.body)).to.throw(/Invalid root template/);
            expect(() => Tail.mount({}, document.body)).to.throw(/Invalid root template/);
            expect(() => Commented.mount({}, document.body)).to.throw(/Invalid root template/);
        });

        it('must accept a root that renders no element of its own', () => {
            const Child = Component.create`<div id="test-node"></div>`;
            // A container and a lone component tag have no element of their own: they
            // adopt the one their single interpolation resolves to.
            const Container = Component.create(function() {
                return new Child();
            });
            const Tag = Component.create`<${Child} />`;

            expect(() => Container.mount({}, document.body)).to.not.throw();
            expect(() => Tag.mount({}, document.body)).to.not.throw();
        });

        it('must throw when a container resolves to markup instead of a component', () => {
            // A container has no element of its own: it stands on the element of the
            // component it renders, so markup leaves it with nothing to stand on.
            const Markup = Component.create`${({ partial }) => partial`<div id="test-node"></div>`}`;

            expect(() => Markup.mount({}, document.body)).to.throw(/Invalid container template/);
        });

        it('must throw when a container resolves to a plain value', () => {
            const Text = Component.create`${({ props }) => props.label}`;

            expect(() => Text.mount({ label : 'hello' }, document.body)).to.throw(/Invalid container template/);
        });

        it('must throw when a container stops resolving to a component', () => {
            const Child = Component.create`<div id="test-node"></div>`;
            const Toggle = Component.create`${({ state, partial }) =>
                state.showChild ? Child.mount({ key : 'child' }) : partial`<span></span>`}`;

            const state = new Model({ showChild : true });
            Toggle.mount({ state }, document.body);

            expect(() => { state.showChild = false; }).to.throw(/Invalid container template/);
        });

        it('must accept a void element as the root', () => {
            const Field = Component.create`<input id="test-node">`;

            expect(() => Field.mount({}, document.body)).to.not.throw();
            expect(document.getElementById('test-node').tagName.toLowerCase()).to.be.equal('input');
        });

        it('must report the component when template throws', () => {
            class Broken extends Component {
                template() {
                    return this.partial`<div>${this.model.missing.value}</div>`;
                }
            }

            // `template()` is evaluated like any other template expression, so a failure
            // inside it is reported in the component's context.
            expect(() => Broken.mount({ model : new Model() }, document.body))
                .to.throw(/Broken#\w+ \(template\)/);
        });
    });

    describe('Child components', () => {
        it('must mount child component', () => {
            const Button = Component.create`<button>click me</button>`;
            const Main = Component.create`<div id="test-node">${() => Button.mount()}</div>`;

            const c = Main.mount({}, document.body);

            expect(document.querySelector('button')).to.be.equal(c.children[0].el);
        });

        it('must mount child component using tag component', () => {
            const Button = Component.create`<button>click me</button>`;
            const Main = Component.create`
                <div id="test-node">
                    <${Button} color="primary" disabled="${() => true}" />
                    <${Button} color="secondary" disabled="${() => false}" />
                </div>`;

            const c = Main.mount({}, document.body);

            expect(c.children[0].options.color).to.be.equal('primary');
            expect(c.children[0].options.disabled).to.be.true;
            expect(document.querySelector('button')).to.be.equal(c.children[0].el);

            expect(c.children[1].options.color).to.be.equal('secondary');
            expect(c.children[1].options.disabled).to.be.false;
            expect(document.querySelectorAll('button')[1]).to.be.equal(c.children[1].el);
        });

        it('must mount child component using tag component with children', () => {
            const Button = Component.create`<button>${({ props }) => props.renderChildren()}</button>`;

            const Main = Component.create`
                <div id="test-node">
                    <${Button} color="primary">${() => 'click me'}</${Button}>
                </div>`;

            const c = Main.mount({}, document.body);

            expect(c.children[0].options.color).to.be.equal('primary');
            expect(document.querySelector('button').innerHTML).to.be.equal(
                `<!--${Constants.MARKER_START}-->` +
                    `<!--${Constants.MARKER_START}-->click me<!--${Constants.MARKER_END}-->` +
                `<!--${Constants.MARKER_END}-->`
            );
        });

        it('must mount nested component tags with opening and closing tags', () => {
            const Surface = Component.create`<div class="${({ props }) => props.className}">${({ props }) => props.renderChildren()}</div>`;
            const Table = Component.create`<table class="${({ props }) => props.className}">${({ props }) => props.renderChildren()}</table>`;
            const LoadingRow = Component.create`<tr><td>Loading...</td></tr>`;

            const LoadingTable = Component.create`
                <${Surface} className="surface">
                    <${Table} className="table">
                        <${LoadingRow} />
                        <${LoadingRow} />
                    </${Table}>
                </${Surface}>
            `;

            LoadingTable.mount({}, document.body);

            expect(document.querySelector('.surface')).to.exist;
            expect(document.querySelector('.table')).to.exist;
            expect(document.querySelectorAll('tr').length).to.be.equal(2);
        });

        it('must mount sibling component tags with opening and closing tags', () => {
            const Surface = Component.create`<div class="${({ props }) => props.className}">${({ props }) => props.renderChildren()}</div>`;
            const Table = Component.create`<table class="${({ props }) => props.className}">${({ props }) => props.renderChildren()}</table>`;
            const LoadingRow = Component.create`<tr><td>Loading...</td></tr>`;

            const LoadingTables = Component.create`
                <${Surface} className="surface">
                    <${Table} className="table-1">
                        <${LoadingRow} />
                    </${Table}>
                    <${Table} className="table-2">
                        <${LoadingRow} />
                        <${LoadingRow} />
                    </${Table}>
                </${Surface}>
            `;

            LoadingTables.mount({}, document.body);

            expect(document.querySelector('.surface')).to.exist;
            expect(document.querySelector('.table-1')).to.exist;
            expect(document.querySelector('.table-2')).to.exist;
            expect(document.querySelector('.table-1 tr')).to.exist;
            expect(document.querySelectorAll('.table-2 tr').length).to.be.equal(2);
        });

        it('must mount mixed self-closing and non-void component tags of same type', () => {
            const Button = Component.create`<button>${({ props }) => props.renderChildren ? props.renderChildren() : props.label}</button>`;

            const Main = Component.create`
                <div class="root">
                    <ul>
                        <li>
                            <${Button} label="hello" />
                        </li>
                        <li>
                            <${Button}>
                                bye
                            </${Button}>
                        </li>
                    </ul>
                </div>
            `;

            const c = Main.mount({}, document.body);

            expect(c.children.length).to.be.equal(2);
            expect(document.querySelectorAll('button').length).to.be.equal(2);
            expect(document.querySelectorAll('button')[0].textContent.trim()).to.be.equal('hello');
            expect(document.querySelectorAll('button')[1].textContent.trim()).to.be.equal('bye');
        });

        it('must mount self-closing component with slash in attribute value', () => {
            const Link = Component.create`<a href="${({ props }) => props.href}">${({ props }) => props.label}</a>`;

            const Main = Component.create`
                <nav>
                    <${Link} href="/api/" label="API" />
                    <${Link} href="/docs/guide/" label="Guide" />
                </nav>
            `;

            const c = Main.mount({}, document.body);

            expect(c.children.length).to.be.equal(2);
            expect(document.querySelectorAll('a').length).to.be.equal(2);
            expect(document.querySelectorAll('a')[0].getAttribute('href')).to.be.equal('/api/');
            expect(document.querySelectorAll('a')[0].textContent.trim()).to.be.equal('API');
            expect(document.querySelectorAll('a')[1].getAttribute('href')).to.be.equal('/docs/guide/');
            expect(document.querySelectorAll('a')[1].textContent.trim()).to.be.equal('Guide');
        });

        it('must mount nested component tags of the same class', () => {
            const Box = Component.create`<div class="box">${({ props }) => props.renderChildren()}</div>`;
            const Other = Component.create`<section>${({ props }) => props.renderChildren()}</section>`;

            const Main = Component.create`
                <main>
                    <${Box}>
                        <${Box}>${({ props }) => props.label}</${Box}>
                        <${Other}>
                            <${Box}>inner</${Box}>
                        </${Other}>
                    </${Box}>
                </main>
            `;

            const c = Main.mount({ label : 'a' }, document.body);
            const outer = c.children[0];
            const inner = outer.children[0];

            expect(c.children.length).to.be.equal(1);
            expect(outer.children.length).to.be.equal(2);
            expect(inner).to.be.instanceOf(Box);
            expect(outer.children[1].children[0]).to.be.instanceOf(Box);
            expect(document.querySelectorAll('.box').length).to.be.equal(3);
            expect(document.querySelector('.box .box').textContent).to.be.equal('a');
            expect(document.querySelector('section .box').textContent).to.be.equal('inner');

            c.props.label = 'b';
            c.render();

            expect(outer.children[0]).to.be.equal(inner);
            expect(document.querySelector('.box .box').textContent).to.be.equal('b');
        });

        it('must hydrate nested component tags of the same class', () => {
            const Box = Component.create`<div class="box">${({ props }) => props.renderChildren()}</div>`;
            const Main = Component.create`<main><${Box}><${Box}>${() => 'x'}</${Box}></${Box}></main>`;

            Component.resetUid();
            document.body.innerHTML = Main.mount({}).toString();
            Component.resetUid();
            const c = Main.mount({}, document.body, true);
            const boxes = document.querySelectorAll('.box');

            expect(c.children[0].el).to.be.equal(boxes[0]);
            expect(c.children[0].children[0].el).to.be.equal(boxes[1]);
        });

        it('must throw error when component tag is malformed', () => {
            const Button = Component.create`<button>click me</button>`;

            // Missing closing tag - the closing tag is malformed (missing >)
            const Main = Component.create`
                <div>
                    <${Button} color="primary"</${Button}>
                </div>
            `;

            expect(() => Main.mount({}, document.body)).to.throw('uninstantiated Component class');
        });
    });

    describe('Rendering and attributes', () => {
        it('must re render on model change', () => {
            const c = Component.create`<div id="test-node">${({ model }) => model.count}</div>`.mount({
                model : new Model({ count : 0 }),
            }, document.body);

            expect(document.getElementById('test-node').innerHTML).to.be.equal(`<!--${Constants.MARKER_START}-->0<!--${Constants.MARKER_END}-->`);

            c.model.count = 1;

            expect(document.getElementById('test-node').innerHTML).to.be.equal(`<!--${Constants.MARKER_START}-->1<!--${Constants.MARKER_END}-->`);
        });

        it('must handle attributes', () => {
            // Test root element attributes.
            const RootComponent = Component.create`
                <input
                    id="test-root"
                    class="test-class-1 test-class-2"
                    type="text"
                    readonly
                    ${() => 'required'}
                    disabled="${({ model }) => model.disabled}"
                    data-custom="my-data"
                    aria-label="my-label"
                    ${() => ({ minlength : 5, placeholder : 'my placeholder' })}
                />
            `.mount({ model : new Model({ disabled : false }) }, document.body);

            const rootEl = document.getElementById('test-root');
            // Verify initial root attributes.
            expect(rootEl.className).to.be.equal('test-class-1 test-class-2');
            expect(rootEl.hasAttribute('readonly')).to.be.true;
            expect(rootEl.disabled).to.be.false;
            expect(rootEl.getAttribute('data-custom')).to.be.equal('my-data');
            expect(rootEl.hasAttribute('required')).to.be.true;
            expect(rootEl.getAttribute('minlength')).to.be.equal('5');
            expect(rootEl.getAttribute('placeholder')).to.be.equal('my placeholder');
            expect(rootEl.getAttribute('aria-label')).to.be.equal('my-label');
            // Test reactive root attribute updates.
            RootComponent.model.disabled = true;
            expect(rootEl.disabled).to.be.true;
            // Test inner element attributes.
            const InnerComponent = Component.create`
                <div id="test-inner">
                    <span 
                        class="${({ model }) => model.className}" 
                        data-value="${({ model }) => model.value}"
                        data-status="${({ model }) => model.status}"
                        ${({ model }) => model.required && 'required'}
                    >${({ model }) => model.text}</span>
                </div>
            `.mount({ model : new Model({ className : 'initial-class', value : '1', status : 'active', required : false, text : 'Hello World' }) }, document.body);

            const innerDiv = document.getElementById('test-inner');
            const innerSpan = innerDiv.querySelector('span');
            // Verify initial inner attributes.
            expect(innerSpan.className).to.be.equal('initial-class');
            expect(innerSpan.getAttribute('data-value')).to.be.equal('1');
            expect(innerSpan.getAttribute('data-status')).to.be.equal('active');
            expect(innerSpan.hasAttribute('required')).to.be.false;
            expect(innerSpan.textContent.trim()).to.be.equal('Hello World');
            // Test reactive inner attribute updates.
            InnerComponent.model.className = 'updated-class';
            InnerComponent.model.value = '2';
            InnerComponent.model.status = 'inactive';
            InnerComponent.model.required = true;
            InnerComponent.model.text = 'Updated World';
            // Verify the same element is updated, not replaced.
            expect(innerDiv.querySelector('span')).to.be.equal(innerSpan);
            expect(innerSpan.className).to.be.equal('updated-class');
            expect(innerSpan.getAttribute('data-value')).to.be.equal('2');
            expect(innerSpan.getAttribute('data-status')).to.be.equal('inactive');
            expect(innerSpan.hasAttribute('required')).to.be.true;
            expect(innerSpan.textContent.trim()).to.be.equal('Updated World');
            // Test re-render preserves attributes.
            RootComponent.render();
            expect(rootEl.className).to.be.equal('test-class-1 test-class-2');
            expect(rootEl.hasAttribute('readonly')).to.be.true;
            // Should remain true from previous update.
            expect(rootEl.disabled).to.be.true;
            expect(rootEl.getAttribute('data-custom')).to.be.equal('my-data');
            expect(rootEl.hasAttribute('required')).to.be.true;
            expect(rootEl.getAttribute('minlength')).to.be.equal('5');
            expect(rootEl.getAttribute('placeholder')).to.be.equal('my placeholder');
            expect(rootEl.getAttribute('aria-label')).to.be.equal('my-label');
        });

        it('must preserve the component attributes on re-render', () => {
            const model = new Model({ count : 0, theme : 'light' });
            const c = Component.create`<section id="test-attributes">${({ model }) => model.count}</section>`.mount({
                model,
                attributes() {
                    return { class : `theme-${this.model.theme}`, role : 'main' };
                }
            }, document.body);

            const rootEl = document.getElementById('test-attributes');
            // Verify the attributes option is merged into the root element.
            expect(rootEl.className).to.be.equal('theme-light');
            expect(rootEl.getAttribute('role')).to.be.equal('main');
            // A re-render triggered by anything else must leave them in place.
            model.count = 1;
            expect(c.el).to.be.equal(rootEl);
            expect(rootEl.className).to.be.equal('theme-light');
            expect(rootEl.getAttribute('role')).to.be.equal('main');
            // They are resolved on every render, so a change is patched in.
            model.theme = 'dark';
            expect(rootEl.className).to.be.equal('theme-dark');
            expect(rootEl.getAttribute('role')).to.be.equal('main');
        });

        it('must merge the component attributes only into the root element', () => {
            const model = new Model({ count : 0 });
            // The nested partial has elements of its own; the merge must not reach them.
            const c = Component.create`<div id="test-node">${({ model, partial }) =>
                partial`<span class="${() => `count-${model.count}`}">${() => model.count}</span>`
            }</div>`
                .extend({ attributes : { role : 'main' } })
                .mount({ model }, document.body);

            const span = c.el.querySelector('span');
            expect(c.el.getAttribute('role')).to.be.equal('main');
            expect(span.hasAttribute('role')).to.be.false;
            // Same on update renders.
            model.count = 1;
            expect(c.el.getAttribute('role')).to.be.equal('main');
            expect(span.hasAttribute('role')).to.be.false;
            expect(span.className).to.be.equal('count-1');
        });

        it('must render true and false attributes', () => {
            expect(
                Component.create`<input id="test-node" disabled="${() => false}" />`.mount().toString()
            ).to.be.equal(`<input id="test-node" ${Constants.ATTRIBUTE_ELEMENT} />`);

            expect(
                Component.create`<input id="test-node" disabled="${() => true}" />`.mount().toString()
            ).to.be.equal(`<input id="test-node" disabled ${Constants.ATTRIBUTE_ELEMENT} />`);
        });

        it('must leave out null and undefined attributes', () => {
            expect(
                Component.create`<input id="test-node" title="${() => null}" placeholder="${() => undefined}" />`.mount().toString()
            ).to.be.equal(`<input id="test-node" ${Constants.ATTRIBUTE_ELEMENT} />`);

            // An empty string is a value, and keeps the attribute.
            expect(
                Component.create`<input id="test-node" title="${() => ''}" />`.mount().toString()
            ).to.be.equal(`<input id="test-node" title="" ${Constants.ATTRIBUTE_ELEMENT} />`);
        });

        it('must leave out null and undefined attributes from a spread and from the component attributes', () => {
            const c = Component.create`<div id="test-node" ${() => ({ title : null, lang : undefined, dir : 'ltr' })}></div>`.extend({
                attributes() { return { role : null, 'aria-label' : undefined, 'data-x' : 'x' }; }
            }).mount({}, document.body);

            ['title', 'lang', 'role', 'aria-label'].forEach(name => expect(c.el.hasAttribute(name)).to.be.false);
            expect(c.el.getAttribute('dir')).to.be.equal('ltr');
            expect(c.el.getAttribute('data-x')).to.be.equal('x');
        });

        it('must add nothing for a value-less attribute that is not an object or a string', () => {
            const c = Component.create`<div id="test-node" ${() => null} ${() => undefined} ${() => false} ${() => ({ dir : 'ltr' })}></div>`
                .mount({}, document.body);

            expect(c.el.getAttribute('dir')).to.be.equal('ltr');
            expect(c.el.attributes).to.have.lengthOf(3);
        });

        it('must remove an attribute that changes to null or undefined, and add it back', () => {
            const model = new Model({ title : 'a', hidden : true });
            const c = Component.create`
                <div id="test-node" title="${({ model }) => model.title}" hidden="${({ model }) => model.hidden}"></div>
            `.mount({ model }, document.body);

            expect(c.el.getAttribute('title')).to.be.equal('a');
            expect(c.el.hasAttribute('hidden')).to.be.true;

            model.set({ title : null, hidden : undefined });

            expect(c.el.hasAttribute('title')).to.be.false;
            expect(c.el.hasAttribute('hidden')).to.be.false;

            model.set({ title : undefined, hidden : null });

            expect(c.el.hasAttribute('title')).to.be.false;
            expect(c.el.hasAttribute('hidden')).to.be.false;

            model.set({ title : 'b', hidden : true });

            expect(c.el.getAttribute('title')).to.be.equal('b');
            expect(c.el.hasAttribute('hidden')).to.be.true;
        });

        it('must clear the value property when the value attribute changes to null', () => {
            const model = new Model({ value : 'a' });
            const c = Component.create`<input id="test-node" value="${({ model }) => model.value}" />`
                .mount({ model }, document.body);

            c.el.value = 'typed';
            model.value = null;

            expect(c.el.hasAttribute('value')).to.be.false;
            expect(c.el.value).to.be.equal('');
        });

        it('must render the value of a textarea and a select on the first render', () => {
            // Neither has a `value` attribute in HTML, so the markup alone leaves them at
            // their default value.
            const model = new Model({ text : 'a', choice : 'y' });
            const c = Component.create`
                <form id="test-node">
                    <textarea value="${({ model }) => model.text}"></textarea>
                    <select value="${({ model }) => model.choice}"><option>x</option><option>y</option></select>
                </form>
            `.mount({ model }, document.body);
            const textarea = c.el.querySelector('textarea');
            const select = c.el.querySelector('select');

            expect(textarea.value).to.be.equal('a');
            expect(select.value).to.be.equal('y');

            textarea.value = 'typed';
            model.set({ text : 'b', choice : 'x' });

            expect(textarea.value).to.be.equal('b');
            expect(select.value).to.be.equal('x');
        });

        it('must render the value of a root textarea', () => {
            const c = new Component({
                tag : 'textarea',
                attributes() { return { value : 'a' }; }
            });
            c.render();

            expect(c.el.value).to.be.equal('a');
        });

        it('must leave a textarea without a value at its content', () => {
            const c = Component.create`<div id="test-node"><textarea name="${() => 'n'}">a</textarea></div>`
                .mount({}, document.body);

            expect(c.el.querySelector('textarea').value).to.be.equal('a');
        });

        it('must render the value of a textarea when hydrating server markup', () => {
            const Main = Component.create`<div><textarea value="${() => 'a'}"></textarea></div>`;
            Component.resetUid();
            document.body.innerHTML = Main.mount({}).toString();
            Component.resetUid();
            const client = Main.mount({}, document.body, true);

            expect(client.el.querySelector('textarea').value).to.be.equal('a');
        });

        it('must write the rendered properties over what changed before hydrating', () => {
            const Main = Component.create`<div><input value="${() => 'a'}" /><input type="checkbox" checked="${() => true}" /></div>`;
            Component.resetUid();
            document.body.innerHTML = Main.mount({}).toString();
            const [text, box] = document.body.querySelectorAll('input');
            text.value = 'typed';
            box.checked = false;
            Component.resetUid();
            Main.mount({}, document.body, true);

            expect(text.value).to.be.equal('a');
            expect(box.checked).to.be.true;
        });

        it('must escape attribute values', () => {
            const value = '" onload="attack()';

            const c = Component.create`
                <div id="test-node">
                    <img src="x" alt="${({ model }) => model.alt}" />
                </div>
            `.mount({ model : new Model({ alt : value }) }, document.body);

            const img = document.getElementById('test-node').querySelector('img');
            // The value is kept as text, no extra attribute is created.
            expect(img.getAttribute('alt')).to.be.equal(value);
            expect(img.hasAttribute('onload')).to.be.false;
            // Updates keep the same value.
            c.model.alt = `${value} again`;
            expect(img.getAttribute('alt')).to.be.equal(`${value} again`);
            expect(img.hasAttribute('onload')).to.be.false;
        });

        it('must escape attribute values on partials', () => {
            const value = '" onload="attack()';

            Component.create`<div id="test-node">${self => self.renderImage()}</div>`.extend({
                renderImage() {
                    return this.partial`<img src="x" alt="${({ model }) => model.alt}" />`;
                }
            }).mount({ model : new Model({ alt : value }) }, document.body);

            const img = document.getElementById('test-node').querySelector('img');

            expect(img.getAttribute('alt')).to.be.equal(value);
            expect(img.hasAttribute('onload')).to.be.false;
        });

        it('must skip attributes with invalid names', () => {
            const attrs = {
                'data-valid' : 'yes',
                'x" onload="attack()' : 'no',
                '' : 'empty',
                [`data-control${String.fromCharCode(1)}`] : 'control'
            };

            const c = Component.create`
                <div id="test-node" ${({ model }) => model.attrs}></div>
            `.mount({ model : new Model({ attrs }) }, document.body);

            const node = document.getElementById('test-node');
            // Only the valid name is serialized.
            expect(node.getAttribute('data-valid')).to.be.equal('yes');
            expect(node.hasAttribute('onload')).to.be.false;
            expect(c.el.outerHTML).to.not.contain('onload');
            expect(c.el.outerHTML).to.not.contain('empty');
            expect(c.el.outerHTML).to.not.contain('data-control');
        });

        it('must remove true and false placeholders', () => {
            expect(
                Component.create`<div id="test-node">${() => true}</div>`.mount().toString()
            ).to.be.equal(`<div id="test-node" ${Constants.ATTRIBUTE_ELEMENT}><!--${Constants.MARKER_START}--><!--${Constants.MARKER_END}--></div>`);

            expect(
                Component.create`<div id="test-node">${() => false}</div>`.mount().toString()
            ).to.be.equal(`<div id="test-node" ${Constants.ATTRIBUTE_ELEMENT}><!--${Constants.MARKER_START}--><!--${Constants.MARKER_END}--></div>`);
        });

        it('must render nullish and boolean content as empty strings', () => {
            const c = Component.create`
                <div>${() => null}${() => undefined}${() => false}${() => true}:${() => 0}</div>
            `.mount({}, document.body);

            expect(c.el.textContent).to.be.equal(':0');
        });

        it('must render and update custom elements with dynamic attributes', () => {
            const model = new Model({ variant : 'primary' });
            const c = Component.create`
                <sl-card heading="${({ model }) => model.variant}">
                    <sl-button variant="${({ model }) => model.variant}">x</sl-button>
                </sl-card>
            `.mount({ model }, document.body);

            expect(c.el.localName).to.be.equal('sl-card');
            expect(c.el.querySelector('sl-button').getAttribute('variant')).to.be.equal('primary');

            model.variant = 'danger';
            expect(c.el.getAttribute('heading')).to.be.equal('danger');
            expect(c.el.querySelector('sl-button').getAttribute('variant')).to.be.equal('danger');
        });

        it('must render content an update adds inside an SVG element in the SVG namespace', () => {
            const SVG = 'http://www.w3.org/2000/svg';
            const Dot = Component.create`<circle r="${({ props }) => props.r}" />`;
            const model = new Model({ points : [1], open : false });
            const c = Component.create(({ model, html }) => html`
                <svg>
                    <g>${model.points.map(r => html`<rect width="${r}" />`)}</g>
                    <g>${model.points.map(r => html`<${Dot} key="${r}" r="${r}" />`)}</g>
                    ${model.open && html`<path d="M0 0" />`}
                    <foreignObject>${model.open && html`<p>text</p>`}</foreignObject>
                </svg>
            `).mount({ model }, document.body);

            model.set({ points : [1, 2], open : true });
            c.el.querySelectorAll('rect, circle, path').forEach(node => expect(node.namespaceURI).to.be.equal(SVG));
            expect(c.el.querySelectorAll('rect, circle')).to.have.lengthOf(4);
            // `foreignObject` holds HTML.
            expect(c.el.querySelector('foreignObject p').namespaceURI).to.be.equal('http://www.w3.org/1999/xhtml');
        });

        it('must render a component mounted into an SVG element in the SVG namespace', () => {
            const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            document.body.appendChild(svg);

            const c = Component.create`<circle r="${({ props }) => props.r}" />`.mount({ r : 1 }, svg);

            expect(c.el.namespaceURI).to.be.equal('http://www.w3.org/2000/svg');
            expect(c.el.parentNode).to.be.equal(svg);
        });

        it('must keep an attribute name with a colon whole on an element with dynamic parts', () => {
            const XLINK = 'http://www.w3.org/1999/xlink';
            const model = new Model({ icon : '#a' });
            const c = Component.create`
                <svg><use xlink:href="${({ model }) => model.icon}" class="icon"></use><use xlink:href="#b" class="${() => 'static'}"></use></svg>
            `.mount({ model }, document.body);
            const [dynamic, literal] = c.el.querySelectorAll('use');

            expect(dynamic.getAttributeNS(XLINK, 'href')).to.be.equal('#a');
            expect(literal.getAttributeNS(XLINK, 'href')).to.be.equal('#b');
            expect(literal.hasAttribute('xlink')).to.be.false;

            model.icon = '#c';

            expect(dynamic.getAttributeNS(XLINK, 'href')).to.be.equal('#c');
        });

        it('must leave a commented-out part of the template inert', () => {
            let evaluated = 0, created = 0;
            const Child = Component.create`<i>child</i>`.extend({ onCreate() { created++; } });
            const model = new Model({ label : 'a' });
            const c = Component.create`
                <div>
                    <!-- ${() => evaluated++} <p class="${({ model }) => model.label}" onClick=${() => {}}></p> <${Child} /> -->
                    <b class="${({ model }) => model.label}">${({ model }) => model.label}</b>
                </div>
            `.mount({ model }, document.body);

            model.label = 'b';
            const b = c.el.querySelector('b');
            expect(b.className).to.be.equal('b');
            expect(b.textContent).to.be.equal('b');
            expect(c.el.textContent).to.not.contain('-->');
            expect(c.el.querySelector('p')).to.be.null;
            expect(evaluated).to.be.equal(0);
            expect(created).to.be.equal(0);
        });
    });

    describe('Text content escaping', () => {
        // The text a value renders to must not depend on whether it arrived on the
        // first render or on an update: both go through the same escape, and an
        // update that patches text instead of reparsing has to land on the same
        // characters the parser would have produced.
        const roundTrip = (value) => {
            const model = new Model({ v : value });
            const c = Component.create`<div id="test-node">${({ model }) => model.v}</div>`
                .mount({ model }, document.body);
            const first = c.el.textContent;
            model.v = 'other';
            model.v = value;
            return { first, updated : c.el.textContent };
        };

        it('must render a value as text, not as markup', () => {
            const { first, updated } = roundTrip('<script>alert(1)</script>');
            expect(first).to.be.equal('<script>alert(1)</script>');
            expect(updated).to.be.equal(first);
            expect(document.querySelector('#test-node script')).to.be.equal(null);
        });

        it('must keep an entity-looking value as written', () => {
            const { first, updated } = roundTrip('Tom &amp; Jerry');
            expect(first).to.be.equal('Tom &amp; Jerry');
            expect(updated).to.be.equal(first);
        });

        it('must keep ampersands and quotes verbatim', () => {
            const { first, updated } = roundTrip('a & b, he said "hi" and \'bye\'');
            expect(first).to.be.equal('a & b, he said "hi" and \'bye\'');
            expect(updated).to.be.equal(first);
        });

        it('must keep whitespace and non-ASCII text verbatim', () => {
            ['   ', 'a\tb', 'a\nb', 'caf\u00e9 \u2014 \u00f1', 'a\u00a0b', ''].forEach(value => {
                const { first, updated } = roundTrip(value);
                expect(first).to.be.equal(value);
                expect(updated).to.be.equal(first);
            });
        });

        it('must render numbers and zero, and nothing for nullish and boolean values', () => {
            expect(roundTrip(0).first).to.be.equal('0');
            expect(roundTrip(12345).first).to.be.equal('12345');
            [null, undefined, true, false].forEach(value => {
                const { first, updated } = roundTrip(value);
                expect(first).to.be.equal('');
                expect(updated).to.be.equal(first);
            });
        });

        it('must normalize carriage returns to line feeds, on first render and on update', () => {
            // The HTML parser normalizes CR and CRLF to LF while reading the input
            // stream, so a value carrying them never reaches the DOM as written.
            [['a\r\nb', 'a\nb'], ['a\rb', 'a\nb'], ['ab\r', 'ab\n']].forEach(([value, expected]) => {
                const { first, updated } = roundTrip(value);
                expect(first).to.be.equal(expected);
                expect(updated).to.be.equal(first);
            });
        });
    });

    describe('Component lifecycle and destruction', () => {
        it('must call onCreate', (done) => {
            Component.create`<div></div>`.extend({
                onCreate() {
                    done();
                }
            }).mount();
        });

        it('must be destroyed and stop listening', () => {
            // Mock a model that returns the model instance from `on` method.
            class CustomModel extends Model {
                on(...args) {
                    super.on(...args);
                    return this;
                }
            }

            const c = Component.create`
                <div id="test-node">${({ model }) => model.count}${({ state }) => state.count}</div>
            `.mount({ model : new Model({ count : 0 }), state : new CustomModel({ count : 0 }) }, document.body);

            expect(document.getElementById('test-node').innerHTML).to.be.equal(`<!--${Constants.MARKER_START}-->0<!--${Constants.MARKER_END}--><!--${Constants.MARKER_START}-->0<!--${Constants.MARKER_END}-->`);

            c.model.count = 1;
            c.state.count = 1;
            expect(document.getElementById('test-node').innerHTML).to.be.equal(`<!--${Constants.MARKER_START}-->1<!--${Constants.MARKER_END}--><!--${Constants.MARKER_START}-->1<!--${Constants.MARKER_END}-->`);

            c.destroy();
            c.model.count = 2;
            c.state.count = 2;
            expect(document.getElementById('test-node').innerHTML).to.be.equal(`<!--${Constants.MARKER_START}-->1<!--${Constants.MARKER_END}--><!--${Constants.MARKER_START}-->1<!--${Constants.MARKER_END}-->`);
        });

        it('must re render and destroy children', () => {
            const Button = Component.create`<button>click me</button>`;
            const Main = Component.create`<div id="test-node">${({ model }) => [Button.mount({ model })]}</div>`;

            const c = Main.mount({ model : new Model({ count : 0 }) }, document.body);

            const child = c.children[0];
            expect(document.querySelector('button')).to.be.equal(c.children[0].el);
            expect(document.getElementById('test-node').innerHTML).to.be.equal(`<!--${Constants.MARKER_START}--><button ${Constants.ATTRIBUTE_ELEMENT}="">click me</button><!--${Constants.MARKER_END}-->`);

            c.model.count = 1;

            expect(c.children[0]).not.to.be.equal(child);
            expect(document.querySelector('button')).to.be.equal(c.children[0].el);
            expect(document.getElementById('test-node').innerHTML).to.be.equal(`<!--${Constants.MARKER_START}--><button ${Constants.ATTRIBUTE_ELEMENT}="">click me</button><!--${Constants.MARKER_END}-->`);
        });

        it('must re render and recycle children with key', () => {
            const Button = Component.create`<button>click me</button>`;
            const Main = Component.create`<div id="test-node">${() => Button.mount({ key : 'btn' })}</div>`;

            const c = Main.mount({ model : new Model({ count : 0 }) }, document.body);

            const child = c.children[0];

            c.model.count = 1;

            expect(c.children[0]).to.be.equal(child);
            expect(document.querySelector('button')).to.be.equal(child.el);
        });

        it('must hydrate existing dom', () => {
            document.body.innerHTML =
                `<div ${Constants.ATTRIBUTE_ELEMENT}><!--${Constants.MARKER_START}-->` +
                `<button ${Constants.ATTRIBUTE_ELEMENT}>click me</button>` +
                `<!--${Constants.MARKER_END}--></div>`;

            const Button = Component.create`<button>click me</button>`;
            const Main = Component.create`<div>${() => Button.mount()}</div>`;

            const c = Main.mount({}, document.body, true);

            expect(document.querySelector('button')).to.be.equal(c.children[0].el);
        });
    });

    describe('Event handling', () => {
        it('must delegate events', (done) => {
            const c = Component.create`
            <section>
                <button onClick=${() => done()}>click me</button>
            </section>
        `.mount({}, document.body);

            c.$('section button').dispatchEvent(
                new MouseEvent('click', { bubbles : true })
            );
        });

        it('must delegate events on root element', (done) => {
            const c = Component.create`
                <button onClick=${() => done()}>click me</button>
            `.mount({}, document.body);

            c.el.dispatchEvent(
                new MouseEvent('click', { bubbles : true })
            );
        });

        it('must delegate multiple event types', (done) => {
            let eventsCalled = [];
            const expectedEvents = ['click', 'mouseover', 'keydown'];

            const checkComplete = () => {
                if (eventsCalled.length === expectedEvents.length) {
                    // Verify all events were called.
                    expect(eventsCalled).to.include.members(expectedEvents);
                    done();
                }
            };

            const c = Component.create`
                <div>
                    <button 
                        onClick=${() => { eventsCalled.push('click'); checkComplete(); }}
                        onMouseOver=${() => { eventsCalled.push('mouseover'); checkComplete(); }}
                        onKeyDown=${() => { eventsCalled.push('keydown'); checkComplete(); }}
                    >
                        multi events
                    </button>
                </div>
            `.mount({}, document.body);

            const button = c.$('button');
            // Dispatch different event types.
            button.dispatchEvent(new MouseEvent('click', { bubbles : true }));
            button.dispatchEvent(new MouseEvent('mouseover', { bubbles : true }));
            button.dispatchEvent(new KeyboardEvent('keydown', { bubbles : true, key : 'Enter' }));
        });

        it('must handle event bubbling from child to parent', (done) => {
            let eventsOrder = [];

            const c = Component.create`
                <div onClick=${() => { eventsOrder.push('parent'); }}>
                    <span onClick=${() => { eventsOrder.push('child'); }}>
                        <button onClick=${() => { eventsOrder.push('button'); }}>
                            click me
                        </button>
                    </span>
                </div>
            `.mount({}, document.body);

            const button = c.$('button');

            button.dispatchEvent(new MouseEvent('click', { bubbles : true }));

            // Wait for event handling to complete.
            setTimeout(() => {
                expect(eventsOrder).to.deep.equal(['button', 'child', 'parent']);
                done();
            }, 0);
        });

        it('must stop propagation when stopPropagation is called', (done) => {
            let eventsOrder = [];

            const c = Component.create`
                <div onClick=${() => { eventsOrder.push('parent'); }}>
                    <span onClick=${(e) => { eventsOrder.push('child'); e.stopPropagation(); }}>
                        <button onClick=${() => { eventsOrder.push('button'); }}>
                            click me
                        </button>
                    </span>
                </div>
            `.mount({}, document.body);

            const button = c.$('button');

            button.dispatchEvent(new MouseEvent('click', { bubbles : true }));

            // Wait for event handling to complete.
            setTimeout(() => {
                // Only button and child should be called, parent should not
                expect(eventsOrder).to.deep.equal(['button', 'child']);
                done();
            }, 0);
        });

        it('must handle keyboard events properly', (done) => {
            let keyboardEvents = [];

            const c = Component.create`
                <div>
                    <input 
                        onKeyDown=${(e) => { keyboardEvents.push('keydown-' + e.key); }}
                        onKeyUp=${(e) => { keyboardEvents.push('keyup-' + e.key); }}
                        placeholder="Type here"
                    />
                </div>
            `.mount({}, document.body);

            const input = c.$('input');

            input.dispatchEvent(new KeyboardEvent('keydown', { bubbles : true, key : 'a' }));
            input.dispatchEvent(new KeyboardEvent('keyup', { bubbles : true, key : 'a' }));
            input.dispatchEvent(new KeyboardEvent('keydown', { bubbles : true, key : 'Enter' }));

            setTimeout(() => {
                expect(keyboardEvents).to.deep.equal(['keydown-a', 'keyup-a', 'keydown-Enter']);
                done();
            }, 0);
        });

        it('must handle mouse events with coordinates', (done) => {
            let mouseEvents = [];

            const c = Component.create`
                <div>
                    <div 
                        onMouseDown=${() => { mouseEvents.push('mousedown'); }}
                        onMouseUp=${() => { mouseEvents.push('mouseup'); }}
                        onMouseMove=${() => { mouseEvents.push('mousemove'); }}
                        style="width: 100px; height: 100px;"
                    >
                        mouse area
                    </div>
                </div>
            `.mount({}, document.body);

            const mouseArea = c.$('div div');

            mouseArea.dispatchEvent(new MouseEvent('mousedown', {
                bubbles : true,
                clientX : 50,
                clientY : 50
            }));
            mouseArea.dispatchEvent(new MouseEvent('mousemove', {
                bubbles : true,
                clientX : 60,
                clientY : 60
            }));
            mouseArea.dispatchEvent(new MouseEvent('mouseup', {
                bubbles : true,
                clientX : 60,
                clientY : 60
            }));

            setTimeout(() => {
                expect(mouseEvents).to.deep.equal(['mousedown', 'mousemove', 'mouseup']);
                done();
            }, 0);
        });

        it('must handle all event attribute types: unquoted, quoted, and method names', (done) => {
            let eventsCalled = [];
            let model = { hovered : false };

            const TestComponent = Component.create`
                <div>
                    <button 
                        onClick="handleClick"
                        onMouseover="${({ model }) => () => { model.hovered = true; eventsCalled.push('quoted-hover'); }}"
                        onMouseout=${function() { eventsCalled.push('unquoted-out'); }}
                    >
                        mixed events
                    </button>
                </div>
            `.extend({ handleClick() { eventsCalled.push('method-click'); }});

            const c = TestComponent.mount({ model }, document.body);
            const button = c.$('button');
            // Test method name (string).
            button.dispatchEvent(new MouseEvent('click', { bubbles : true }));
            expect(eventsCalled).to.deep.equal(['method-click']);
            // Test quoted attribute.
            button.dispatchEvent(new MouseEvent('mouseover', { bubbles : true }));
            expect(eventsCalled).to.deep.equal(['method-click', 'quoted-hover']);
            expect(model.hovered).to.be.true;
            // Test unquoted attribute.
            button.dispatchEvent(new MouseEvent('mouseout', { bubbles : true }));
            expect(eventsCalled).to.deep.equal(['method-click', 'quoted-hover', 'unquoted-out']);

            done();
        });

        it('must delegate a handler named by a method on an element with no interpolations', () => {
            let clicks = 0;
            const TestComponent = Component.create`
                <div>
                    <button onClick="handleClick">static</button>
                </div>
            `.extend({ handleClick() { clicks++; } });

            const c = TestComponent.mount({}, document.body);
            const button = c.$('button');
            // Delegated, not written out as the native inline handler.
            expect(button.hasAttribute('onclick')).to.be.false;
            button.dispatchEvent(new MouseEvent('click', { bubbles : true }));
            expect(clicks).to.equal(1);
            c.destroy();
        });

        it('must only take a camel-cased on attribute for an event handler', () => {
            const TestComponent = Component.create`
                <div data-iconName="${() => 'star'}" data-sectionTitle="${() => 'Intro'}">x</div>
            `;

            const c = TestComponent.mount({}, document.body);
            // A name holding `on` and a capital mid-word is a plain attribute.
            expect(c.el.getAttribute('data-iconname')).to.equal('star');
            expect(c.el.getAttribute('data-sectiontitle')).to.equal('Intro');
            expect(c.eventsManager.types.size).to.equal(0);
            c.destroy();
        });

        it('must delegate events dynamically with partials and re-renders', (done) => {
            let eventsOrder = [];
            let currentStep = 0;

            const checkStep = (eventName) => {
                eventsOrder.push(eventName);
                if (eventsOrder.length === 2 && currentStep === 0) {
                    // First click completed, now change model to trigger re-render.
                    expect(eventsOrder).to.deep.equal(['partial-click', 'div-click']);
                    eventsOrder = []; // Reset for next test.
                    currentStep = 1;
                    c.model.eventType = 'mouseover';
                    // Wait for re-render, then test mouseover.
                    setTimeout(() => {
                        const partialButton = c.$('button');
                        partialButton.dispatchEvent(new MouseEvent('mouseover', { bubbles : true }));
                    }, 10);
                } else if (eventsOrder.length === 2 && currentStep === 1) {
                    // Second event test completed.
                    expect(eventsOrder).to.deep.equal(['partial-mouseover', 'div-mouseover']);
                    done();
                }
            };

            const c = Component.create`
                <div ${({ model }) => model.eventType === 'click' ? { onClick : () => checkStep('div-click') } : { onMouseOver : () => checkStep('div-mouseover') }}}>
                    ${({ partial, model }) => model.eventType === 'click' ? partial`<button onClick=${() => checkStep('partial-click')}>Click me</button>` : partial`<button onMouseOver=${() => checkStep('partial-mouseover')}>Hover me</button>`}}
                </div>
            `.mount({ model : new Model({ eventType : 'click' }) }, document.body);

            // Start test by clicking the button.
            setTimeout(() => {
                const button = c.$('button');
                button.dispatchEvent(new MouseEvent('click', { bubbles : true }));
            }, 10);
        });

        it('must not trigger parent internal node onClick when child component has onClick', (done) => {
            let parentInternalExecuted = false;
            let childExecuted = false;

            const Child = Component.create`
                <button onClick=${() => { childExecuted = true; }}>Child Button</button>
            `;

            const Parent = Component.create`
                <div>
                    <button onClick=${() => { parentInternalExecuted = true; }}>Parent Internal Button</button>
                    <${Child} />
                </div>
            `;

            const parent = Parent.mount({}, document.body);
            // Test 1: Click the parent internal button - should execute parent internal.
            // Click the parent internal button - should execute parent internal.
            const parentInternalButton = parent.$('button:first-child');
            parentInternalButton.dispatchEvent(new MouseEvent('click', { bubbles : true }));

            setTimeout(() => {
                expect(parentInternalExecuted).to.be.true;
                expect(childExecuted).to.be.false;
                // Reset for test 2.
                parentInternalExecuted = false;
                childExecuted = false;
                // Click the child button - should execute child, NOT parent internal.
                const childButton = parent.$('button:last-child');
                childButton.dispatchEvent(new MouseEvent('click', { bubbles : true }));

                setTimeout(() => {
                    expect(childExecuted).to.be.true;
                    expect(parentInternalExecuted).to.be.false;
                    done();
                }, 10);
            }, 10);
        });

        it('must bind a handler passed through a spread or under an interpolated name', () => {
            const calls = [];
            const c = Component.create`
                <div id="test-node">
                    <button class="spread" ${{ onClick : () => calls.push('spread') }}>a</button>
                    <button class="named" ${'onClick'}=${() => calls.push('named')}>b</button>
                </div>
            `.mount({}, document.body);

            c.$('.spread').dispatchEvent(new MouseEvent('click', { bubbles : true }));
            c.$('.named').dispatchEvent(new MouseEvent('click', { bubbles : true }));

            expect(calls).to.deep.equal(['spread', 'named']);
        });

        it('must let the last handler written for an event win', () => {
            const calls = [];
            const c = Component.create`
                <div id="test-node">
                    <button class="replaced" onClick=${() => calls.push('literal')} ${{ onClick : () => calls.push('spread') }}>a</button>
                    <button class="removed" onClick=${() => calls.push('removed')} ${{ onClick : null }}>b</button>
                </div>
            `.mount({}, document.body);

            c.$('.replaced').dispatchEvent(new MouseEvent('click', { bubbles : true }));
            c.$('.removed').dispatchEvent(new MouseEvent('click', { bubbles : true }));

            expect(calls).to.deep.equal(['spread']);
            expect([...c.$('.removed').attributes].some(attr => attr.name.startsWith('data-rst-on-'))).to.be.false;
        });

        it('must add and remove a handler that comes and goes between renders', () => {
            const calls = [];
            const model = new Model({ active : false });
            const c = Component.create`
                <div id="test-node"><button onClick="${({ model }) => model.active ? () => calls.push('click') : null}">a</button></div>
            `.mount({ model }, document.body);
            const click = () => c.$('button').dispatchEvent(new MouseEvent('click', { bubbles : true }));

            click();
            model.active = true;
            click();
            model.active = false;
            click();

            expect(calls).to.deep.equal(['click']);
        });

        it('must pass an on* attribute of a component tag to the child as it is', () => {
            const handler = () => {};
            const Child = Component.create`<span></span>`;
            const c = Component.create`<div id="test-node"><${Child} onSelect=${handler} /></div>`.mount({}, document.body);

            expect(c.children[0].props.onSelect).to.equal(handler);
        });

        it('must support event.stopPropagation() to prevent parent execution', (done) => {
            let parentExecuted = false;
            let childExecuted = false;

            const Child = Component.create`
                <button onClick=${(event) => { childExecuted = true; event.stopPropagation(); }}>Child Button with stopPropagation</button>
            `;

            const Parent = Component.create`
                <div onClick=${() => { parentExecuted = true; }}>
                    <${Child} />
                </div>
            `;

            const parent = Parent.mount({}, document.body);

            // Click the child button - should execute child but NOT parent due to stopPropagation.
            const childButton = parent.$('button');
            childButton.dispatchEvent(new MouseEvent('click', { bubbles : true }));

            setTimeout(() => {
                expect(childExecuted).to.be.true;
                expect(parentExecuted).to.be.false;
                done();
            }, 10);
        });

        it('must run the outer handlers when a handler re-renders its own element', () => {
            const calls = [];
            const model = new Model({ open : false });
            const c = Component.create(({ model, html }) => {
                // Two call sites: switching between them replaces the button.
                const button = model.open ?
                    html`<button class="close" onClick=${() => { calls.push('close'); model.open = false; }}>Close</button>` :
                    html`<button class="open" onClick=${() => { calls.push('open'); model.open = true; }}>Open</button>`;
                return html`
                    <section onClick=${() => calls.push('root')}>
                        <div onClick=${() => calls.push('wrapper')}>${button}</div>
                    </section>
                `;
            }).mount({ model }, document.body);

            c.$('button').dispatchEvent(new MouseEvent('click', { bubbles : true }));

            expect(calls).to.deep.equal(['open', 'wrapper', 'root']);
            expect(c.$('button').className).to.be.equal('close');
        });

        it('must allow event bubbling when stopPropagation is not called', (done) => {
            let parentExecuted = false;
            let childExecuted = false;

            const Child = Component.create`
                <button onClick=${() => { childExecuted = true; }}>Child Button without stopPropagation</button>
            `;

            const Parent = Component.create`
                <div onClick=${() => { parentExecuted = true; }}>
                    <${Child} />
                </div>
            `;

            const parent = Parent.mount({}, document.body);

            // Click the child button - should execute both child AND parent due to bubbling.
            const childButton = parent.$('button');
            childButton.dispatchEvent(new MouseEvent('click', { bubbles : true }));

            setTimeout(() => {
                expect(childExecuted).to.be.true;
                expect(parentExecuted).to.be.true;
                done();
            }, 10);
        });

        it('must call handlers of events that do not bubble on inner elements', () => {
            const calls = [];
            const c = Component.create`
                <div onFocus=${() => calls.push('root focus')}>
                    <input onFocus=${() => calls.push('focus')} onBlur=${() => calls.push('blur')} />
                    <img onError=${() => calls.push('error')} />
                    <span onMouseEnter=${() => calls.push('mouseenter')}>x</span>
                </div>
            `.mount({}, document.body);

            c.$('input').focus();
            c.$('input').blur();
            c.$('img').dispatchEvent(new Event('error'));
            c.$('span').dispatchEvent(new MouseEvent('mouseenter'));

            expect(calls).to.deep.equal(['focus', 'blur', 'error', 'mouseenter']);
        });

        it('must call the handler of an event that does not bubble once on the root element', () => {
            let calls = 0;
            const c = Component.create`<input onFocus=${() => calls++} />`.mount({}, document.body);

            c.el.focus();

            expect(calls).to.be.equal(1);
        });

        it('must call the handlers of events that do not bubble in nested components and slotted content', () => {
            const calls = [];
            const Box = Component.create(function() {
                return this.html`<section onFocus=${() => calls.push('box')}><input class="own" onFocus=${() => calls.push('box input')} />${this.props.renderChildren()}</section>`;
            });
            const c = Component.create(function() {
                return this.html`<main><${Box}><input class="slotted" onFocus=${() => calls.push('slotted input')} /></${Box}></main>`;
            }).mount({}, document.body);

            c.$('.own').focus();
            c.$('.slotted').focus();

            expect(calls).to.deep.equal(['box input', 'slotted input']);
        });

        it('must bind the event named exactly as written after `on:`', () => {
            const calls = [];
            const c = Component.create`
                <div>
                    <x-a on:sl-change=${event => calls.push(event.type)}></x-a>
                    <x-b on:ionChange=${event => calls.push(event.type)}></x-b>
                    <x-c on:htmx:afterSwap=${event => calls.push(event.type)}></x-c>
                </div>
            `.mount({}, document.body);
            const fire = (selector, type) => c.$(selector).dispatchEvent(new CustomEvent(type, { bubbles : true }));

            fire('x-a', 'sl-change');
            fire('x-b', 'ionchange');
            fire('x-b', 'ionChange');
            fire('x-c', 'htmx:afterSwap');

            expect(calls).to.deep.equal(['sl-change', 'ionChange', 'htmx:afterSwap']);
        });

        it('must call a method named by an `on:` attribute on a static element', () => {
            let call;
            class Select extends Component {
                template() {
                    return this.html`<div><x-select on:sl-change="handleChange"></x-select></div>`;
                }

                handleChange(event, component) {
                    call = { self : this, component, type : event.type };
                }
            }
            const c = Select.mount({}, document.body);

            c.$('x-select').dispatchEvent(new CustomEvent('sl-change', { bubbles : true }));

            expect(call).to.deep.equal({ self : c, component : c, type : 'sl-change' });
        });

        it('must leave an `on*` name that is neither camel-cased nor `on:` as a plain attribute', () => {
            const c = Component.create`<div><button onclick="go()" class="${() => 'b'}">ok</button></div>`.mount({}, document.body);

            expect(c.$('button').getAttribute('onclick')).to.be.equal('go()');
        });

        it('must bind a custom event on markup rendered on the server', () => {
            const calls = [];
            const Box = Component.create`<section>${({ props }) => props.renderChildren()}</section>`;
            const Page = Component.create`
                <main><x-a on:sl-change=${() => calls.push('a')}></x-a><${Box}><x-b on:my:event=${() => calls.push('b')}></x-b></${Box}></main>
            `;
            Component.resetUid();
            document.body.innerHTML = new Page().toString();
            Component.resetUid();

            const c = Page.mount({}, document.body, true);
            c.$('x-a').dispatchEvent(new CustomEvent('sl-change', { bubbles : true }));
            c.$('x-b').dispatchEvent(new CustomEvent('my:event', { bubbles : true }));

            expect(calls).to.deep.equal(['a', 'b']);
        });

        it('must call the handlers of slotted content before the ones of the host around it', () => {
            const calls = [];
            const Box = Component.create`
                <section onClick=${() => calls.push('box')}>${({ props }) => props.renderChildren()}</section>
            `;
            const c = Component.create`
                <main onClick=${() => calls.push('page')}>
                    <${Box}><button onClick=${() => calls.push('button')}>ok</button></${Box}>
                </main>
            `.mount({}, document.body);

            c.$('button').click();
            expect(calls).to.deep.equal(['button', 'box', 'page']);

            calls.length = 0;
            const Stop = Component.create`
                <main onClick=${() => calls.push('page')}>
                    <${Box}><button onClick=${event => { calls.push('button'); event.stopPropagation(); }}>ok</button></${Box}>
                </main>
            `;
            document.body.innerHTML = '';
            Stop.mount({}, document.body).$('button').click();
            expect(calls).to.deep.equal(['button']);
        });

        it('must call the handlers of content slotted through two hosts in the order of the DOM', () => {
            const calls = [];
            const Inner = Component.create`<p onClick=${() => calls.push('inner')}>${({ props }) => props.renderChildren()}</p>`;
            const Outer = Component.create`
                <section onClick=${() => calls.push('outer')}><${Inner}>${({ props }) => props.renderChildren()}</${Inner}></section>
            `;
            const c = Component.create`
                <main onClick=${() => calls.push('page')}><${Outer}><button onClick=${() => calls.push('button')}>ok</button></${Outer}></main>
            `.mount({}, document.body);

            c.$('button').click();

            expect(calls).to.deep.equal(['button', 'inner', 'outer', 'page']);
        });

        it('must call a slotted handler named by a method as the component that wrote it', () => {
            let call;
            const Box = Component.create`<section>${({ props }) => props.renderChildren()}</section>`;
            class Page extends Component {
                template() {
                    return this.html`<main><${Box}><button onClick="save">ok</button></${Box}></main>`;
                }

                save(event, component, matched) {
                    call = { self : this, component, matched };
                }
            }
            const page = Page.mount({}, document.body);

            page.$('button').click();

            expect(call.self).to.be.equal(page);
            expect(call.component).to.be.equal(page);
            expect(call.matched).to.be.equal(page.$('button'));
        });

        it('must not grow the listeners of the component that slots content when its host renders alone', () => {
            const state = new Model({ count : 0 });
            let clicks = 0;
            const Box = Component.create`
                <section><b>${({ state }) => state.count}</b>${({ props }) => props.renderChildren()}</section>
            `.extend({ onCreate() { this.state = state; } });
            const page = Component.create`
                <main><${Box}><button onClick=${() => clicks++}>ok</button></${Box}></main>
            `.mount({}, document.body);
            const [box] = page.children;
            const pageListeners = page.eventsManager.listeners.length;
            const boxListeners = box.eventsManager.listeners.length;

            state.count = 1;
            state.count = 2;
            page.$('button').click();

            expect(page.eventsManager.listeners).to.have.lengthOf(pageListeners);
            expect(box.eventsManager.listeners).to.have.lengthOf(boxListeners);
            expect(clicks).to.be.equal(1);
        });
    });

    describe('Extension and chainable methods', () => {
        it('must be extended', () => {
            const c = Component.create`<div id="test-node"></div>`.extend({
                foo : function() {},
            }).mount();

            expect(c.foo).to.be.a('function');
        });

        it('must be extended twice', () => {
            const C1 = Component.create`<div id="test-node"></div>`.extend({
                foo : function () { },
            });

            const c2 = C1.extend({
                bar : function () { },
            }).mount();

            expect(c2.foo).to.be.a('function');
            expect(c2.bar).to.be.a('function');
        });

        it('must create a component from a subclass, keeping its methods and hooks', () => {
            class Base extends Component {
                onCreate() {
                    this.state = new Model({ count : 1 });
                }

                renderLabel() {
                    return this.partial`<b>${this.props.label}</b>`;
                }
            }

            const C = Base.create`<div>${(self) => self.renderLabel()}<i>${({ state }) => state.count}</i></div>`;
            const c = C.mount({ label : 'x' }, document.body);

            expect(c).to.be.an.instanceof(Base);
            expect(c.el.textContent).to.be.equal('x1');

            c.state.count = 2;

            expect(c.el.textContent).to.be.equal('x2');
        });

        it('must return this from chainable methods', () => {
            const m = new Model();
            const c = new Component();

            document.body.appendChild(c.render().el);

            expect(c.subscribe(m)).to.be.equal(c);
            expect(c.render()).to.be.equal(c);
            expect(c.delegateEvents()).to.be.equal(c);
            expect(c.undelegateEvents()).to.be.equal(c);
            expect(c.destroy()).to.be.equal(c);
            expect(c.removeElement()).to.be.equal(c);
        });

        it('must inherit resetUid static method from View', () => {
            View.uid = 5;
            const c1 = Component.create`<div></div>`.mount();
            expect(c1.uid).to.be.equal('r6');

            Component.resetUid();
            expect(View.uid).to.be.equal(0);

            const c2 = Component.create`<div></div>`.mount();
            expect(c2.uid).to.be.equal('r1');
        });

    });

    describe('Containers', () => {
        it('must create container', () => {
            const Child = Component.create`<button>click me</button>`;
            const Container = Component.create`${() => Child.mount()}`;

            expect(Container).to.exist;

            const c = Container.mount({}, document.body);

            expect(document.querySelector('button')).to.exist;
            expect(c.el).to.be.equal(c.children[0].el);
            c.render();
            expect(document.querySelector('button')).to.exist;
            expect(c.el).to.be.equal(c.children[0].el);
        });

        it('must create nested container', () => {
            const Child = Component.create`<button>click me</button>`;
            const Container = Component.create`${() => Child.mount()}`;
            const Main = Component.create`${() => Container.mount()}`;

            const c = Main.mount({}, document.body);

            expect(document.querySelector('button')).to.exist;
            expect(c.el).to.be.equal(c.children[0].el);
            expect(c.el).to.be.equal(c.children[0].children[0].el);
            c.render();
            expect(document.querySelector('button')).to.exist;
            expect(c.el).to.be.equal(c.children[0].el);
            expect(c.el).to.be.equal(c.children[0].children[0].el);
        });

        it('must create nested containers with component sharing same model', () => {
            const model = new Model({ count : 0 });
            const Child = Component.create`<button>${({ model }) => model.count}</button>`;
            const MiddleContainer = Component.create`${({ model }) => Child.mount({ model })}`;
            const TopContainer = Component.create`${({ model }) => MiddleContainer.mount({ model })}`;

            const c = TopContainer.mount({ model }, document.body);

            expect(document.querySelector('button')).to.exist;
            expect(document.querySelector('button').textContent.trim()).to.be.equal('0');
            expect(c.el).to.be.equal(c.children[0].el);
            expect(c.el).to.be.equal(c.children[0].children[0].el);
            expect(c.model).to.be.equal(model);
            expect(c.children[0].model).to.be.equal(model);
            expect(c.children[0].children[0].model).to.be.equal(model);

            model.count = 1;
            expect(document.querySelector('button').textContent.trim()).to.be.equal('1');

            c.render();
            expect(document.querySelector('button')).to.exist;
            expect(c.el).to.be.equal(c.children[0].el);
            expect(c.el).to.be.equal(c.children[0].children[0].el);
        });

        it('must create nested containers with props and component sharing same model', () => {
            const model = new Model({ count : 0, label : 'Count' });
            const Child = Component.create`<button>${({ model, props }) => `${props.label}: ${model.count}`}</button>`;
            const MiddleContainer = Component.create`${({ model, props }) => Child.mount({ model, label : props.label })}`;
            const TopContainer = Component.create`${({ model }) => MiddleContainer.mount({ model, label : model.label })}`;

            const c = TopContainer.mount({ model }, document.body);

            expect(document.querySelector('button')).to.exist;
            expect(document.querySelector('button').textContent.trim()).to.be.equal('Count: 0');
            expect(c.el).to.be.equal(c.children[0].el);
            expect(c.el).to.be.equal(c.children[0].children[0].el);
            expect(c.model).to.be.equal(model);
            expect(c.children[0].model).to.be.equal(model);
            expect(c.children[0].children[0].model).to.be.equal(model);
            expect(c.children[0].props.label).to.be.equal('Count');
            expect(c.children[0].children[0].props.label).to.be.equal('Count');

            model.count = 1;
            expect(document.querySelector('button').textContent.trim()).to.be.equal('Count: 1');

            model.label = 'Total';
            expect(document.querySelector('button').textContent.trim()).to.be.equal('Total: 1');

            c.render();
            expect(document.querySelector('button')).to.exist;
            expect(c.el).to.be.equal(c.children[0].el);
            expect(c.el).to.be.equal(c.children[0].children[0].el);
        });

        it('must create container inside component', () => {
            const Child = Component.create`<button>click me</button>`;
            const Container = Component.create`${() => Child.mount()}`;
            const Main = Component.create`<div id="test-node">${() => Container.mount()}</div>`;

            const c = Main.mount({}, document.body);

            expect(document.querySelector('button')).to.exist;
            expect(c.children[0].el).to.be.equal(c.children[0].children[0].el);
            c.render();
            expect(document.querySelector('button')).to.exist;
            expect(c.children[0].el).to.be.equal(c.children[0].children[0].el);
        });

        it('must create container inside component with key', () => {
            const Button = Component.create`<button>click me</button>`;
            const Span = Component.create`<span>hello world</span>`;

            const ContainerButton = Component.create`${() => Button.mount()}`;
            const ContainerSpan = Component.create`${() => Span.mount({ key : 'span' })}`;

            const Main = Component.create`
                <div id="test-node">
                    ${() => [ContainerButton.mount({ key : 'btn' }), ContainerSpan.mount({ key : 'span' })]}
                </div>
            `;

            const c = Main.mount({}, document.body);

            const buttonEl = c.children[0].children[0].el;
            const spanEl = c.children[1].children[0].el;

            c.render();
            expect(document.querySelector('button')).to.be.equal(buttonEl);
            expect(document.querySelector('span')).to.be.equal(spanEl);

            c.children[0].render();
            c.children[1].render();
            // A container holds a single occupant, so both are recycled in place: the
            // unkeyed one by type and position, the keyed one by its key.
            expect(document.querySelector('button')).to.be.equal(buttonEl);
            expect(document.querySelector('span')).to.be.equal(spanEl);
        });

        it('must mount container using render', () => {
            const Child = Component.create`<button>click me</button>`;
            const Container = Component.create`${() => Child.mount()}`;

            expect(Container).to.exist;

            const c = new Container({});
            document.body.append(c.render().el);

            expect(document.querySelector('button')).to.exist;
            expect(c.el).to.be.equal(c.children[0].el);
            c.render();
            expect(document.querySelector('button')).to.exist;
            expect(c.el).to.be.equal(c.children[0].el);
        });

        it('must create container using a function', () => {
            const Child = Component.create`<button>click me</button>`;
            const Container = Component.create(() => Child.mount());

            expect(Container).to.exist;

            const c = Container.mount({}, document.body);

            expect(document.querySelector('button')).to.exist;
            expect(c.el).to.be.equal(c.children[0].el);
            c.render();
            expect(document.querySelector('button')).to.exist;
            expect(c.el).to.be.equal(c.children[0].el);
        });

        it('must create container using tag', () => {
            const Child = Component.create`<button>click me</button>`;
            const Container = Component.create`<${Child} />`;

            expect(Container).to.exist;

            const c = Container.mount({}, document.body);

            expect(document.querySelector('button')).to.exist;
            expect(c.el).to.be.equal(c.children[0].el);
            c.render();
            expect(document.querySelector('button')).to.exist;
            expect(c.el).to.be.equal(c.children[0].el);
        });

        it('must create container with children using tag', () => {
            const Button = Component.create`<button>${({ props }) => props.renderChildren()}</button>`;
            const OkButton = Component.create`<${Button} color="primary">ok</${Button}>`;
            const CancelButton = Component.create`<${Button} color="secondary">${({ props }) => props.cancel && 'cancel'}</${Button}>`;

            expect(OkButton).to.exist;

            const c1 = OkButton.mount({}, document.body);
            const c2 = CancelButton.mount({ cancel : true }, document.body);

            expect(document.querySelectorAll('button')[0].innerHTML).to.be.equal(`<!--${Constants.MARKER_START}-->ok<!--${Constants.MARKER_END}-->`);
            expect(c1.el).to.be.equal(c1.children[0].el);
            expect(c1.children[0].options.color).to.be.equal('primary');

            expect(document.querySelectorAll('button')[1].innerHTML).to.be.equal(
                `<!--${Constants.MARKER_START}-->` +
                    `<!--${Constants.MARKER_START}-->cancel<!--${Constants.MARKER_END}-->` +
                `<!--${Constants.MARKER_END}-->`
            );
            expect(c2.el).to.be.equal(c2.children[0].el);
            expect(c2.children[0].options.color).to.be.equal('secondary');

            c1.render();
            c2.render();

            expect(document.querySelectorAll('button')[0].innerHTML).to.be.equal(`<!--${Constants.MARKER_START}-->ok<!--${Constants.MARKER_END}-->`);
            expect(c1.el).to.be.equal(c1.children[0].el);

            expect(document.querySelectorAll('button')[1].innerHTML).to.be.equal(
                `<!--${Constants.MARKER_START}-->` +
                    `<!--${Constants.MARKER_START}-->cancel<!--${Constants.MARKER_END}-->` +
                `<!--${Constants.MARKER_END}-->`
            );
            expect(c2.el).to.be.equal(c2.children[0].el);
        });

        it('must create container with children using tag and key', () => {
            const Button = Component.create`<button>${({ props }) => props.renderChildren()}</button>`;
            const OkButton = Component.create`
                <${Button} color="primary" key="ok">ok</${Button}>
            `;

            expect(OkButton).to.exist;

            const c = OkButton.mount({}, document.body);

            const child = c.children[0];

            expect(c.el).to.be.equal(c.children[0].el);
            c.render();
            expect(c.el).to.be.equal(c.children[0].el);
            expect(child.el).to.be.equal(c.children[0].el);
        });

        it('must create container with children component using tag and key', () => {
            const Button = Component.create`<button>${({ props }) => props.renderChildren()}</button>`;
            const Icon = Component.create`<span class="icon"></span>`;
            const IconButton = Component.create`<${Button} color="primary" key="ok"><${Icon} /></${Button}>`;

            expect(IconButton).to.exist;

            const c = IconButton.mount({}, document.body);

            const child = c.children[0];

            expect(c.el).to.be.equal(c.children[0].el);
            c.render();
            expect(c.el).to.be.equal(c.children[0].el);
            expect(child.el).to.be.equal(c.children[0].el);
            expect(child.children[0].el).to.be.equal(c.children[0].children[0].el);
        });

        it('must delegate events in container with renderChildren content', (done) => {
            // Child accepts slotted content via renderChildren
            const Panel = Component.create`<div class="panel">${({ props }) => props.renderChildren()}</div>`;

            // Container wraps Panel and passes a button with an onClick handler as children
            const PanelWithButton = Component.create`
                <${Panel}>
                    <button onClick=${() => done()}>click me</button>
                </${Panel}>
            `;

            const c = PanelWithButton.mount({}, document.body);

            // c.el is the panel div (container — no wrapper element)
            c.el.querySelector('button').dispatchEvent(
                new MouseEvent('click', { bubbles : true })
            );
        });

        it('must move its own listeners to the element it switches to', () => {
            const A = Component.create`<button class="a">a</button>`;
            const B = Component.create`<button class="b">b</button>`;
            let clicks = 0;
            const Toggle = Component.create`${({ model, html }) => model.a ? html`<${A} />` : html`<${B} />`}`.extend({
                events() {
                    return { click : () => clicks++ };
                }
            });

            const model = new Model({ a : true });
            const c = Toggle.mount({ model }, document.body);

            model.a = false;
            c.el.click();
            model.a = true;
            c.el.click();

            expect(clicks).to.be.equal(2);
        });

        describe('switching the element it stands on', () => {
            const A = Component.create`<button class="a">a</button>`;
            const B = Component.create`<button class="b">b</button>`;
            const Toggle = Component.create`${({ state, html }) => state.a ? html`<${A} />` : html`<${B} />`}`;

            it('must move the containers around it when it renders alone', () => {
                let clicks = 0;
                const Outer = Component.create(({ props, html }) => html`<${Toggle} state=${props.toggle} />`).extend({
                    events() {
                        return { click : () => clicks++ };
                    }
                });

                const toggle = new Model({ a : true });
                const outer = Outer.mount({ toggle }, document.body);

                toggle.a = false;

                expect(outer.el).to.be.equal(document.querySelector('.b'));
                outer.el.click();
                expect(clicks).to.be.equal(1);
            });

            it('must move the containers around it when they rendered before it', () => {
                const Outer = Component.create(({ model, html }) => html`<${Toggle} state=${model} />`);

                const model = new Model({ a : true });
                // The outer container subscribes first, so it renders before the toggle switches.
                const outer = Outer.mount({ model }, document.body);

                model.a = false;

                expect(outer.el).to.be.equal(document.querySelector('.b'));
            });
        });

        describe('rendering the content slotted into it', () => {
            const Item = Component.create`<span class="item">${({ props }) => props.label}</span>`;

            [
                ['returned by a template function', Component.create(({ props }) => props.renderChildren())],
                ['interpolated in a tagged template', Component.create`${({ props }) => props.renderChildren()}`]
            ].forEach(([form, Slotted]) => {
                it(`must stand on the slotted root element when it is ${form}`, () => {
                    const calls = [];
                    const Page = Component.create`
                        <main>
                            <${Slotted}>
                                <div class="slotted" onClick=${function() { calls.push(this); }}>
                                    <${Item} label="${({ state }) => state.label}" />
                                </div>
                            </${Slotted}>
                        </main>
                    `.extend({ attributes : { class : 'page' } });

                    const page = Page.mount({ state : new Model({ label : 'a' }) }, document.body);
                    const slotted = page.children[0];
                    const item = slotted.children[0];

                    expect(slotted.el).to.be.equal(document.querySelector('.slotted'));
                    // The slotted components join the container, not the template that wrote them.
                    expect(page.children).to.have.lengthOf(1);
                    expect(item).to.be.instanceOf(Item);
                    expect(item.parent).to.be.equal(slotted);
                    // The `attributes` of the template that wrote it stay on its own root.
                    expect(slotted.el.className).to.be.equal('slotted');
                    // Its listeners run as the template that wrote them.
                    slotted.el.click();
                    expect(calls).to.deep.equal([page]);

                    page.state.label = 'b';
                    expect(slotted.children[0]).to.be.equal(item);
                    expect(item.destroyed).to.not.be.true;
                    expect(document.querySelector('.item').textContent).to.be.equal('b');

                    slotted.render();
                    expect(page.children).to.have.lengthOf(1);
                    expect(slotted.children).to.deep.equal([item]);
                    slotted.el.click();
                    expect(calls).to.deep.equal([page, page]);

                    page.destroy();
                    expect(item.destroyed).to.be.true;
                });
            });

            it('must keep the slotted listeners when it switches back to the slotted content', () => {
                const Spinner = Component.create`<i>loading</i>`;
                const Gate = Component.create`${({ state, props, html }) => state.ready ? props.renderChildren() : html`<${Spinner} />`}`;
                const state = new Model({ ready : true });
                let clicks = 0;
                const Page = Component.create`<main><${Gate} state=${state}><p onClick=${() => clicks++}>ready</p></${Gate}></main>`;

                Page.mount({}, document.body);

                state.ready = false;
                expect(document.querySelector('i')).to.exist;
                state.ready = true;
                document.querySelector('p').click();

                expect(clicks).to.be.equal(1);
            });

            it('must stand on slotted content that interpolates a single root element', () => {
                const Slotted = Component.create(({ props }) => props.renderChildren());
                const Page = Component.create(({ html }) => html`
                    <main><${Slotted}>${html`<section class="slotted"></section>`}</${Slotted}></main>
                `);

                const page = Page.mount({}, document.body);

                expect(page.children[0].el).to.be.equal(document.querySelector('.slotted'));

                page.destroy();
            });

            it('must throw when the slotted content has more than one root', () => {
                const Slotted = Component.create(({ props }) => props.renderChildren());
                const Page = Component.create`<main><${Slotted}><p>a</p><p>b</p></${Slotted}></main>`;

                expect(() => Page.mount({}, document.body)).to.throw(/Invalid container template/);
            });
        });
    });

    describe('create with a template function', () => {
        it('renders a component instance as a container', () => {
            const Btn = Component.create`<button class="btn">${({ props }) => props.label}</button>`;
            const model = new Model({ label : 'a' });
            const Wrap = Component.create(() => Btn.mount({ label : model.label }));

            const c = Wrap.mount({ model }, document.body);
            const btn = document.querySelector('.btn');
            expect(c.el).to.be.equal(btn);
            expect(btn.textContent).to.contain('a');

            model.label = 'b';
            expect(document.querySelector('.btn')).to.be.equal(btn);
            expect(btn.textContent).to.contain('b');
        });

        it('renders a partial with a single component tag as a container', () => {
            const Btn = Component.create`<button class="btn">${({ props }) => props.label}</button>`;
            const model = new Model({ label : 'a' });
            const Wrap = Component.create(function() {
                return this.partial`<${Btn} label="${() => model.label}" />`;
            });

            const c = Wrap.mount({ model }, document.body);
            const btn = document.querySelector('.btn');
            expect(c.el).to.be.equal(btn);
            expect(btn.textContent).to.contain('a');

            model.label = 'b';
            expect(document.querySelector('.btn')).to.be.equal(btn);
            expect(btn.textContent).to.contain('b');
        });

        it('renders a partial with markup as the component root', () => {
            const model = new Model({ txt : 'a' });
            const Wrap = Component.create(function() {
                return this.partial`<section id="s">Val: <span>${() => model.txt}</span></section>`;
            });

            const c = Wrap.mount({ model }, document.body);
            const section = document.getElementById('s');
            expect(c.el).to.be.equal(section);
            const span = section.querySelector('span');
            expect(span.textContent).to.be.equal('a');

            model.txt = 'b';
            expect(document.getElementById('s')).to.be.equal(section);
            expect(section.querySelector('span')).to.be.equal(span);
            expect(section.querySelector('span').textContent).to.be.equal('b');
        });

        it('updates plain values that were undefined on the first render', () => {
            const Label = Component.create`<span class="label">${({ props }) => props.text}</span>`;
            const model = new Model({ text : undefined });
            const Wrap = Component.create(function() {
                return this.partial`<div id="d" title="${model.text}"><${Label} text="${model.text}" />${model.text}</div>`;
            });

            Wrap.mount({ model }, document.body);
            const div = document.getElementById('d');
            expect(div.hasAttribute('title')).to.be.false;
            expect(div.textContent).to.be.equal('');

            model.text = 'a';
            expect(div.getAttribute('title')).to.be.equal('a');
            expect(div.querySelector('.label').textContent).to.be.equal('a');
            expect(div.textContent).to.be.equal('aa');
        });

        it('passes the component instance to the template function', () => {
            const Wrap = Component.create(self =>
                self.partial`<div id="d">${() => self.model.n}</div>`
            );
            const model = new Model({ n : 1 });
            Wrap.mount({ model }, document.body);
            expect(document.getElementById('d').textContent).to.be.equal('1');
        });
    });

    describe('Props model', () => {
        it('must keep props a plain object until the first render', () => {
            const Button = Component.create`<button>${({ props }) => props.label}</button>`;

            const button = new Button({ label : 'a' });

            // A render builds a candidate for every child it may recycle; the ones it
            // discards never render, and never pay for the model.
            expect(button.props).to.not.be.instanceOf(Model);
            expect(button.props.label).to.be.equal('a');

            button.toString();

            expect(button.props).to.be.instanceOf(Model);
            expect(button.props.label).to.be.equal('a');
        });

        it('must let the constructor read props', () => {
            const Counter = Component.create`<div>${({ state }) => state.count}</div>`.extend({
                onCreate() { this.state = new Model({ count : this.props.initial }); }
            });

            const counter = Counter.mount({ initial : 5 }, document.body);

            expect(counter.el.textContent.trim()).to.be.equal('5');
        });

        it('must share one props model shape across the instances of a component', () => {
            const Button = Component.create`<button>${({ props }) => props.label}</button>`;

            const a = Button.mount({ label : 'a' }, document.body);
            const b = Button.mount({ label : 'b' }, document.body);

            // The accessors are generated once for the set of props, not once per model.
            expect(Object.getPrototypeOf(a.props)).to.be.equal(Object.getPrototypeOf(b.props));
            expect(Object.prototype.hasOwnProperty.call(a.props, 'label')).to.be.false;
            expect(a.props.label).to.be.equal('a');
            expect(b.props.label).to.be.equal('b');
        });

        it('must tell the props of components holding different ones apart', () => {
            const One = Component.create`<i>${({ props }) => props.a}</i>`;
            const Two = Component.create`<b>${({ props }) => props.b}</b>`;

            const one = One.mount({ a : 1 }, document.body);
            const two = Two.mount({ b : 2 }, document.body);

            expect(Object.getPrototypeOf(one.props)).to.not.be.equal(Object.getPrototypeOf(two.props));
            expect(one.props.a).to.be.equal(1);
            expect(two.props.b).to.be.equal(2);
            expect(one.props.b).to.be.undefined;
        });

        it('must let a component build a props model of its own', () => {
            class ButtonProps extends Model {
                get defaults() { return { label : 'default' }; }
            }
            const Button = Component.create`<button>${({ props }) => props.label}</button>`.extend({
                createProps(props) {
                    return new ButtonProps(props);
                }
            });

            const button = Button.mount({}, document.body);

            // The template reads the model from the first render on.
            expect(button.props).to.be.instanceOf(ButtonProps);
            expect(button.el.textContent.trim()).to.be.equal('default');
        });

        it('must re-render when a prop changes', () => {
            const Button = Component.create`<button>${({ props }) => props.label}</button>`;
            const button = Button.mount({ label : 'a' }, document.body);

            button.props.set({ label : 'b' });

            expect(button.el.textContent.trim()).to.be.equal('b');
        });

        it('must reconcile a recycled child against the props of the candidate it replaced', () => {
            const Row = Component.create`<li>${({ props }) => props.text}</li>`;
            const List = Component.create`
                <ul>${({ model }) => model.items.map(item => Row.mount({ key : item.id, text : item.text }))}</ul>
            `.mount({ model : new Model({ items : [{ id : '1', text : 'a' }] }) }, document.body);

            const before = document.querySelector('li');
            // The candidate is discarded without ever rendering, so its props are read
            // off the options it was built with rather than off a model.
            List.model.items = [{ id : '1', text : 'b' }];

            expect(document.querySelector('li')).to.be.equal(before);
            expect(before.textContent.trim()).to.be.equal('b');
        });
    });

    describe('Parent', () => {
        it('must leave the parent of a root component null', () => {
            const Main = Component.create`<div></div>`;

            const c = Main.mount({}, document.body);

            expect(c.parent).to.be.null;
        });

        it('must set the parent of a child mounted by a component tag', () => {
            const Button = Component.create`<button></button>`;
            const Main = Component.create`<div><${Button} /></div>`;

            const c = Main.mount({}, document.body);

            expect(c.children[0].parent).to.be.equal(c);
        });

        it('must set the parent of a child mounted by an expression', () => {
            const Button = Component.create`<button></button>`;
            const Main = Component.create`<div>${() => Button.mount()}</div>`;

            const c = Main.mount({}, document.body);

            expect(c.children[0].parent).to.be.equal(c);
        });

        it('must set the parent before the child first renders', () => {
            let created, rendered;
            const Button = Component.create`<button>${self => { rendered = self.parent; }}</button>`.extend({
                onCreate() { created = this.parent; }
            });
            const Main = Component.create`<div><${Button} /></div>`;

            const c = Main.mount({}, document.body);

            // The constructor runs before the adoption, the template after it.
            expect(created).to.be.null;
            expect(rendered).to.be.equal(c);
        });

        it('must set the parent of slotted content to the host, not the owner', () => {
            const Input = Component.create`<input>`;
            const Field = Component.create`<div>${({ props }) => props.renderChildren()}</div>`;
            const Page = Component.create`<main><${Field}><${Input} /></${Field}></main>`;

            const page = Page.mount({}, document.body);
            const field = page.children[0];
            const input = field.children[0];

            expect(field.parent).to.be.equal(page);
            expect(input).to.be.instanceOf(Input);
            expect(input.parent).to.be.equal(field);
        });

        it('must chain the parent through a host that forwards its content', () => {
            const Input = Component.create`<input>`;
            const Wrapper = Component.create`<section>${({ props }) => props.renderChildren()}</section>`;
            const Field = Component.create`<div><${Wrapper}>${({ props }) => props.renderChildren()}</${Wrapper}></div>`;
            const Page = Component.create`<main><${Field}><${Input} /></${Field}></main>`;

            const page = Page.mount({}, document.body);
            const field = page.children[0];
            const wrapper = field.children[0];
            const input = wrapper.children[0];

            expect(input).to.be.instanceOf(Input);
            expect(input.parent).to.be.equal(wrapper);
            expect(wrapper.parent).to.be.equal(field);
            expect(field.parent).to.be.equal(page);
        });

        it('must keep the parent of a recycled child', () => {
            const Button = Component.create`<button>${({ props }) => props.label}</button>`;
            const Main = Component.create`<div><${Button} label="${({ model }) => model.label}" /></div>`;

            const c = Main.mount({ model : new Model({ label : 'a' }) }, document.body);
            const button = c.children[0];

            c.model.label = 'b';

            expect(c.children[0]).to.be.equal(button);
            expect(button.parent).to.be.equal(c);
            expect(button.el.textContent).to.be.equal('b');
        });

        it('must set the parent of the child a container renders', () => {
            const Button = Component.create`<button></button>`;
            const Container = Component.create`${() => Button.mount()}`;

            const c = Container.mount({}, document.body);

            expect(c.children[0].parent).to.be.equal(c);
        });

        it('must release the parent of a child the render destroys', () => {
            const Button = Component.create`<button></button>`;
            const Main = Component.create`<div>${({ model }) => model.show ? Button.mount() : null}</div>`;

            const c = Main.mount({ model : new Model({ show : true }) }, document.body);
            const button = c.children[0];

            c.model.show = false;

            expect(button.destroyed).to.be.true;
            expect(button.parent).to.be.null;
        });
    });

    describe('Context', () => {
        const FormControl = Symbol('formControl');
        // Provides the control id, and the id of the error when there is one.
        const Field = Component.create`<div>${({ props }) => props.renderChildren()}</div>`.extend({
            provide() {
                const { controlId, error } = this.props;
                return {
                    [FormControl] : { id : controlId, describedBy : error ? `${controlId}-error` : null }
                };
            }
        });
        // A provider of the same context, to nest under a field: a template pairs a
        // component tag with its closing tag by class.
        const Fieldset = Field.extend({});
        // An attribute whose value is `null` or `undefined` is left out.
        const Input = Component.create`
            <input
                id="${({ inject }) => inject(FormControl).id}"
                aria-describedby="${({ inject }) => inject(FormControl).describedBy}"
            >
        `;

        it('must read the context of the host on the first render', () => {
            const Page = Component.create`<main><${Field} controlId="email"><${Input} /></${Field}></main>`;

            Page.mount({}, document.body);

            expect(document.querySelector('input').id).to.be.equal('email');
            expect(document.querySelector('input').hasAttribute('aria-describedby')).to.be.false;
        });

        it('must render the context into the markup of toString', () => {
            const Page = Component.create`<main><${Field} controlId="email" error="bad"><${Input} /></${Field}></main>`;

            const html = Page.mount({}).toString();

            expect(html).to.contain('id="email"');
            expect(html).to.contain('aria-describedby="email-error"');
        });

        it('must hydrate markup rendered with a context', () => {
            const Page = Component.create`<main><${Field} controlId="email" error="bad"><${Input} /></${Field}></main>`;

            document.body.innerHTML = Page.mount({}).toString();
            Component.resetUid();
            const page = Page.mount({}, document.body, true);
            const input = page.children[0].children[0];

            expect(input.el).to.be.equal(document.querySelector('input'));
            expect(input.el.id).to.be.equal('email');
            expect(input.el.getAttribute('aria-describedby')).to.be.equal('email-error');
        });

        it('must keep one model per context, set before the children render', () => {
            const Page = Component.create`
                <main>
                    <${Field} controlId="email" error="${({ model }) => model.error}">
                        <${Input} error="${({ model }) => model.error}" />
                    </${Field}>
                </main>
            `;

            const page = Page.mount({ model : new Model({ error : null }) }, document.body);
            const field = page.children[0];
            const input = field.children[0];
            const context = input.inject(FormControl);

            expect(context).to.be.equal(field.contexts[FormControl]);

            // The input re-renders for its own prop, after the field has set the context.
            page.model.error = 'bad';

            expect(field.children[0]).to.be.equal(input);
            expect(input.inject(FormControl)).to.be.equal(context);
            expect(context.describedBy).to.be.equal('email-error');
            expect(input.el.getAttribute('aria-describedby')).to.be.equal('email-error');
        });

        it('must let a nested provider shadow the outer one', () => {
            const Page = Component.create`
                <main>
                    <${Fieldset} controlId="address">
                        <${Field} controlId="street"><${Input} /></${Field}>
                    </${Fieldset}>
                </main>
            `;

            Page.mount({}, document.body);

            expect(document.querySelector('input').id).to.be.equal('street');
        });

        it('must read the context of a parent from a provider of the same key', () => {
            const NestedField = Field.extend({
                template() {
                    return this.html`<div title="${this.inject(FormControl).id}">${this.props.renderChildren()}</div>`;
                }
            });
            const Page = Component.create`
                <main>
                    <${Field} controlId="address">
                        <${NestedField} controlId="street"><${Input} /></${NestedField}>
                    </${Field}>
                </main>
            `;

            Page.mount({}, document.body);

            expect(document.querySelector('[title]').title).to.be.equal('address');
            expect(document.querySelector('input').id).to.be.equal('street');
        });

        it('must see through a parent that does not provide the key', () => {
            const Wrapper = Component.create`<section>${({ props }) => props.renderChildren()}</section>`;
            const Page = Component.create`
                <main>
                    <${Field} controlId="email"><${Wrapper}><${Input} /></${Wrapper}></${Field}>
                </main>
            `;

            const page = Page.mount({}, document.body);
            const input = page.children[0].children[0].children[0];

            expect(input).to.be.instanceOf(Input);
            expect(input.el.id).to.be.equal('email');
        });

        it('must provide from a component that renders its slotted content as its root', () => {
            const Theme = Symbol('theme');
            const ThemeProvider = Component.create(({ props }) => props.renderChildren()).extend({
                provide() {
                    return { [Theme] : { mode : this.props.mode } };
                }
            });
            const Label = Component.create`<b>${({ inject }) => inject(Theme).mode}</b>`;
            const Page = Component.create`
                <${ThemeProvider} mode="${({ state }) => state.mode}">
                    <main><${Label} /></main>
                </${ThemeProvider}>
            `;

            const page = Page.mount({ state : new Model({ mode : 'dark' }) }, document.body);

            expect(page.el).to.be.equal(document.querySelector('main'));
            expect(document.querySelector('b').textContent).to.be.equal('dark');

            page.state.mode = 'light';

            expect(document.querySelector('b').textContent).to.be.equal('light');
        });

        it('must not look past a provider whose value is null', () => {
            const Page = Component.create`
                <main>
                    <${Fieldset} controlId="address" error="bad">
                        <${Field} controlId="street"><${Input} /></${Field}>
                    </${Fieldset}>
                </main>
            `;

            Page.mount({}, document.body);

            // The inner field provides the whole context: its null value is not filled
            // from the outer one.
            expect(document.querySelector('input').id).to.be.equal('street');
            expect(document.querySelector('input').hasAttribute('aria-describedby')).to.be.false;
        });

        it('must not see the host from an expression in slotted content', () => {
            const Label = Component.create`<span>${({ props }) => props.text}</span>`;
            const Page = Component.create`
                <main>
                    <${Field} controlId="email">
                        <${Label} text="${self => self.inject(FormControl).id || 'none'}" />
                    </${Field}>
                </main>
            `;

            Page.mount({}, document.body);

            // The expression belongs to the page, which has no provider above it.
            expect(document.querySelector('span').textContent).to.be.equal('none');
        });

        it('must return one frozen empty model without a provider', () => {
            const Other = Symbol('other');
            const input = Input.mount({}, document.body);
            const empty = input.inject(FormControl);

            expect(empty).to.be.instanceOf(Model);
            expect(empty).to.be.equal(input.inject(Other));
            expect(empty).to.be.equal(Input.mount({}, document.body).inject(FormControl));
            expect(Object.isFrozen(empty)).to.be.true;
            expect(empty.id).to.be.undefined;
            expect(empty.toJSON()).to.be.deep.equal({});
            expect(input.el.hasAttribute('id')).to.be.false;
            expect(() => empty.set({ id : 'email' })).to.throw(/No provider for this context/);
            expect(() => empty.on('change', () => {})).to.throw(/No provider for this context/);
        });

        describe('Reactivity', () => {
            // Count the update renders of a component.
            const counted = Base => Base.extend({
                onCreate() { this.updates = 0; },
                onUpdate() { this.updates++; }
            });
            const CountedInput = counted(Input);

            it('must re-render a consumer when the context changes and its props do not', () => {
                const Page = Component.create`
                    <main>
                        <${Field} controlId="email" error="${({ model }) => model.error}"><${CountedInput} /></${Field}>
                    </main>
                `;

                const page = Page.mount({ model : new Model({ error : null }) }, document.body);
                const input = page.children[0].children[0];

                page.model.error = 'bad';

                expect(input.updates).to.be.equal(1);
                expect(input.el.getAttribute('aria-describedby')).to.be.equal('email-error');
            });

            it('must re-render a consumer behind a parent that does not render', () => {
                const Control = counted(Component.create`<span><${CountedInput} /></span>`);
                const Page = Component.create`
                    <main>
                        <${Field} controlId="email" error="${({ model }) => model.error}"><${Control} /></${Field}>
                    </main>
                `;

                const page = Page.mount({ model : new Model({ error : null }) }, document.body);
                const control = page.children[0].children[0];
                const input = control.children[0];

                page.model.error = 'bad';

                expect(control.updates).to.be.equal(0);
                expect(input.updates).to.be.equal(1);
                expect(input.el.getAttribute('aria-describedby')).to.be.equal('email-error');
            });

            it('must not re-render a consumer when the provided values do not change', () => {
                const CountedField = counted(Field);
                const Page = Component.create`
                    <main>
                        <${CountedField} controlId="email" label="${({ model }) => model.label}">
                            <${CountedInput} />
                        </${CountedField}>
                    </main>
                `;

                const page = Page.mount({ model : new Model({ label : 'a' }) }, document.body);
                const field = page.children[0];
                const input = field.children[0];

                page.model.label = 'b';

                expect(field.updates).to.be.equal(1);
                expect(input.updates).to.be.equal(0);
            });

            it('must let a consumer filter context changes in its own onChange', () => {
                const IdInput = CountedInput.extend({
                    onChange(model, changed) {
                        if ('id' in changed) this.render();
                    }
                });
                const Page = Component.create`
                    <main>
                        <${Field} controlId="email" error="${({ model }) => model.error}"><${IdInput} /></${Field}>
                    </main>
                `;

                const page = Page.mount({ model : new Model({ error : null }) }, document.body);
                const input = page.children[0].children[0];

                page.model.error = 'bad';

                expect(input.updates).to.be.equal(0);
                expect(input.el.hasAttribute('aria-describedby')).to.be.false;
            });

            it('must subscribe to a context read after hydration', () => {
                const LateInput = Component.create`
                    <input id="${({ props, inject }) => props.show ? inject(FormControl).id : false}">
                `;
                const Page = Component.create`
                    <main>
                        <${Field} controlId="${({ model }) => model.id}">
                            <${LateInput} show="${({ model }) => model.show}" />
                        </${Field}>
                    </main>
                `;

                const page = Page.mount({ model : new Model({ id : 'a', show : false }) }, document.body);
                const input = page.children[0].children[0];

                expect(input.injected).to.be.undefined;

                page.model.show = true;

                expect(input.el.id).to.be.equal('a');

                // Only the context changes for the input now.
                page.model.id = 'b';

                expect(input.el.id).to.be.equal('b');
            });

            it('must subscribe once to a context read many times', () => {
                const Page = Component.create`
                    <main>
                        <${Field} controlId="email" error="${({ model }) => model.error}"><${CountedInput} /></${Field}>
                    </main>
                `;

                const page = Page.mount({ model : new Model({ error : null }) }, document.body);
                const field = page.children[0];
                const input = field.children[0];

                page.model.error = 'bad';
                page.model.error = null;

                expect(input.updates).to.be.equal(2);
                expect(input.injected).to.have.lengthOf(1);
                expect(field.contexts[FormControl].listeners.change).to.have.lengthOf(1);
            });

            it('must not subscribe to contexts in toString', () => {
                const Page = Component.create`<main><${Field} controlId="email"><${Input} /></${Field}></main>`;

                const page = Page.mount({});
                page.toString();
                const field = page.children[0];

                expect(field.children[0].injected).to.have.lengthOf(1);
                expect(field.contexts[FormControl].listeners).to.be.undefined;
            });

            it('must stop listening to the context when the consumer is destroyed', () => {
                const Page = Component.create`
                    <main>
                        <${Field} controlId="email" error="${({ model }) => model.error}">
                            ${({ model }) => model.show ? CountedInput.mount() : null}
                        </${Field}>
                    </main>
                `;

                const page = Page.mount({ model : new Model({ error : null, show : true }) }, document.body);
                const field = page.children[0];
                const input = field.children[0];
                const context = field.contexts[FormControl];

                expect(context.listeners.change).to.have.lengthOf(1);

                page.model.show = false;

                expect(input.destroyed).to.be.true;
                expect(context.listeners).to.be.undefined;

                page.model.error = 'bad';

                expect(input.updates).to.be.equal(0);
            });

            it('must not subscribe to the empty model', () => {
                const input = CountedInput.mount({}, document.body);

                expect(input.injected).to.be.undefined;
                expect(() => input.render()).to.not.throw();
                expect(input.updates).to.be.equal(1);
            });
        });
    });

    describe('Building recycled children', () => {
        const counting = () => {
            const counts = { created : 0, destroyed : 0 };
            const Row = Component.create`<li>${({ props }) => props.text}</li>`.extend({
                onCreate() { counts.created++; },
                onDestroy() { counts.destroyed++; }
            });
            return { Row, counts };
        };

        it('must not build a component tag whose previous child is recycled by key', () => {
            const { Row, counts } = counting();
            const List = Component.create`
                <ul>${({ model, html }) => model.items.map(item => html`<${Row} key="${item.id}" text="${item.text}" />`)}</ul>
            `;
            const model = new Model({ items : [{ id : '1', text : 'a' }, { id : '2', text : 'b' }] });
            List.mount({ model }, document.body);

            const before = Array.from(document.querySelectorAll('li'));
            model.items = [{ id : '2', text : 'B' }, { id : '1', text : 'A' }, { id : '3', text : 'C' }];

            const after = Array.from(document.querySelectorAll('li'));
            expect(counts.created).to.be.equal(3);
            expect(counts.destroyed).to.be.equal(0);
            expect(after.map(li => li.textContent.trim())).to.deep.equal(['B', 'A', 'C']);
            expect(after[0]).to.be.equal(before[1]);
            expect(after[1]).to.be.equal(before[0]);
        });

        it('must not build a component tag whose previous child is recycled in place', () => {
            const { Row, counts } = counting();
            const Main = Component.create`
                <div><${Row} text="${({ model }) => model.text}" /></div>
            `;
            const model = new Model({ text : 'a' });
            const main = Main.mount({ model }, document.body);

            const before = main.el.querySelector('li');
            model.text = 'b';

            expect(counts.created).to.be.equal(1);
            expect(counts.destroyed).to.be.equal(0);
            expect(main.el.querySelector('li')).to.be.equal(before);
            expect(before.textContent.trim()).to.be.equal('b');
        });

        it('must pass a recycled component tag only its props', () => {
            let props;
            const Row = Component.create`<li></li>`.extend({
                onRecycle() { props = this.props.toJSON(); }
            });
            const Main = Component.create`
                <ul><${Row} key="row" text="${({ model }) => model.text}" onBeforeRecycle=${() => {}} /></ul>
            `;
            const model = new Model({ text : 'a' });
            Main.mount({ model }, document.body);

            model.text = 'b';

            expect(props).to.deep.equal({ text : 'b' });
        });

        it('must build and destroy a component built in an expression whose previous child is recycled', () => {
            const { Row, counts } = counting();
            const List = Component.create`
                <ul>${({ model }) => model.items.map(item => Row.mount({ key : item.id, text : item.text }))}</ul>
            `;
            const model = new Model({ items : [{ id : '1', text : 'a' }] });
            List.mount({ model }, document.body);

            const before = document.querySelector('li');
            model.items = [{ id : '1', text : 'b' }];

            expect(counts.created).to.be.equal(2);
            expect(counts.destroyed).to.be.equal(1);
            expect(document.querySelector('li')).to.be.equal(before);
            expect(before.textContent.trim()).to.be.equal('b');
        });
    });

    describe('Lifecycle methods', () => {
        it('must render what a child writes to its parent model in onHydrate, keeping the parent attached', () => {
            const model = new Model({ user : 'anon' });
            const Child = Component.create`<i>child</i>`.extend({
                onHydrate() { model.user = 'alberto'; }
            });
            const c = Component.create`
                <div><b>${({ model }) => model.user}</b><${Child} /></div>
            `.mount({ model }, document.body);

            expect(c.el.parentNode).to.be.equal(document.body);
            expect(c.el.querySelector('b').textContent).to.be.equal('alberto');
            expect(model.listeners.change).to.have.lengthOf(1);

            model.user = 'later';
            expect(c.el.querySelector('b').textContent).to.be.equal('later');
        });

        it('must render once the children an update mounts report themselves in onHydrate', () => {
            const model = new Model({ ids : [1], registered : 0 });
            let renders = 0;
            const Row = Component.create`<li>${({ props }) => props.id}</li>`.extend({
                onHydrate() { model.registered++; }
            });
            const c = Component.create(({ model, html }) => {
                renders++;
                return html`<div><b>${model.registered}</b><ul>${model.ids.map(id => html`<${Row} key="${id}" id="${id}" />`)}</ul></div>`;
            }).mount({ model }, document.body);

            renders = 0;
            model.ids = [1, 2, 3];

            expect(model.registered).to.be.equal(3);
            expect(c.el.querySelector('b').textContent).to.be.equal('3');
            expect(c.el.querySelectorAll('li')).to.have.lengthOf(3);
            expect(c.el.parentNode).to.be.equal(document.body);
            // The update, then one render for everything the rows reported.
            expect(renders).to.be.equal(2);
        });

        it('must run a render a child asks of its parent after the parent\'s onHydrate', () => {
            const model = new Model({ value : 0 });
            const calls = [];
            const Child = Component.create`<i>child</i>`.extend({
                onHydrate() {
                    calls.push('child:hydrate');
                    model.value = 1;
                }
            });
            const Main = Component.create`<div><b>${({ model }) => model.value}</b><${Child} /></div>`.extend({
                onHydrate() { calls.push('parent:hydrate'); },
                onUpdate() { calls.push('parent:update'); }
            });
            const c = Main.mount({ model }, document.body);

            expect(calls).to.deep.equal(['child:hydrate', 'parent:hydrate', 'parent:update']);
            expect(c.el.querySelector('b').textContent).to.be.equal('1');
        });

        it('must let an option override a getter declared by a subclass', () => {
            class Main extends Component.create`<div></div>` {
                get state() {
                    return 'from-getter';
                }
            }

            expect(new Main().state).to.be.equal('from-getter');
            expect(new Main({ state : 'from-option' }).state).to.be.equal('from-option');
        });

        it('must call onHydrate lifecycle method', () => {
            let calls = 0;
            const onHydrate = function() {
                calls++;
            };

            const Child = Component.create`<div></div>`.extend({ onHydrate });
            const ChildContainer = Component.create`${() => Child.mount()}`.extend({ onHydrate });
            const Main = Component.create`<div>${() => ChildContainer.mount()}</div>`.extend({ onHydrate });

            expect(calls).to.be.equal(0);

            Main.mount({}, document.body);

            expect(calls).to.be.equal(3);
        });

        it('must call onHydrate and onUpdate lifecycle methods', () => {
            let hydrateCalls = 0;
            let updateCalls = 0;

            const onHydrate = function() {
                hydrateCalls++;
            };

            const onUpdate = function() {
                updateCalls++;
            };

            const Child = Component.create`<div></div>`.extend({ onHydrate, onUpdate });
            const ChildContainer = Component.create`${() => Child.mount()}`.extend({ onHydrate, onUpdate });
            const Main = Component.create`<div>${() => ChildContainer.mount()}</div>`.extend({ onHydrate, onUpdate });

            expect(hydrateCalls).to.be.equal(0);
            expect(updateCalls).to.be.equal(0);

            const main = Main.mount({}, document.body);

            expect(hydrateCalls).to.be.equal(3);
            expect(updateCalls).to.be.equal(0);

            hydrateCalls = 0;
            updateCalls = 0;

            main.render();

            expect(updateCalls).to.be.equal(1);
            expect(hydrateCalls).to.be.equal(0);
        });

        it('must call onHydrate, onUpdate and onRecycle lifecycle methods', () => {
            let hydrateCalls = 0;
            let updateCalls = 0;
            let recycleCalls = 0;

            const onHydrate = function() {
                hydrateCalls++;
            };

            const onUpdate = function() {
                updateCalls++;
            };

            const onRecycle = function() {
                recycleCalls++;
            };

            const Child = Component.create`<div></div>`.extend({ onHydrate, onUpdate, onRecycle });
            const ChildContainer = Component.create`${() => Child.mount()}`.extend({ onHydrate, onUpdate, onRecycle, key : 'child' });
            const Main = Component.create`<div>${() => ChildContainer.mount()}</div>`.extend({ onHydrate, onUpdate, onRecycle });

            expect(hydrateCalls).to.be.equal(0);
            expect(updateCalls).to.be.equal(0);
            expect(recycleCalls).to.be.equal(0);

            const main = Main.mount({}, document.body);

            expect(hydrateCalls).to.be.equal(3);
            expect(updateCalls).to.be.equal(0);
            expect(recycleCalls).to.be.equal(0);

            hydrateCalls = 0;
            updateCalls = 0;
            recycleCalls = 0;

            main.render();

            expect(updateCalls).to.be.equal(1);
            expect(recycleCalls).to.be.equal(1);
            expect(hydrateCalls).to.be.equal(0);
        });
    });

    describe('Templates that throw', () => {
        it('must render again once the model a throwing template read is fixed', () => {
            const model = new Model({ user : { name : 'one' } });
            const c = Component.create`<div>${({ model }) => model.user.name}</div>`.mount({ model }, document.body);

            expect(() => { model.user = null; }).to.throw();
            model.user = { name : 'two' };

            expect(c.el.textContent).to.be.equal('two');
        });

        it('must keep the previous event listeners when an update throws', () => {
            const model = new Model({ user : { name : 'one' } });
            let clicks = 0;
            const c = Component.create`
                <div><p>${({ model }) => model.user.name}</p><button onClick=${() => clicks++}>b</button></div>
            `.mount({ model }, document.body);

            expect(() => { model.user = null; }).to.throw();
            c.el.querySelector('button').click();

            expect(clicks).to.be.equal(1);
        });

        it('must reconcile a keyed list again after an item throws in the middle of an update', () => {
            const model = new Model({ items : [{ id : 1, name : 'a' }, { id : 2, name : 'b' }] });
            const destroyed = [];
            const Item = Component.create`<li>${({ props }) => props.item.name.toUpperCase()}</li>`.extend({
                onDestroy() { destroyed.push(this.props.item.id); }
            });
            const c = Component.create(({ model, html }) => html`
                <ul>${model.items.map(item => html`<${Item} key=${item.id} item=${item} />`)}</ul>
            `).mount({ model }, document.body);
            const [first, second] = c.children;

            expect(() => { model.items = [{ id : 1, name : 'a' }, { id : 3 }, { id : 2, name : 'b' }]; }).to.throw();
            model.items = [{ id : 2, name : 'y' }, { id : 1, name : 'x' }];

            expect(c.el.textContent).to.be.equal('YX');
            expect(c.children).to.have.members([first, second]);
            // The item mounted by the render that threw never rendered, and is destroyed by the next one.
            expect(destroyed).to.deep.equal([3]);
        });
    });

    describe('Partials and component recycling', () => {
        it('must render partial', () => {
            const Button = Component.create`<button>click me</button>`;

            const c1 = Component.create`
                <div id="test-node-1">${self => self.partial`<div>${({ options }) => options && Button.mount()}</div>`}</div>
            `.mount({}, document.body);

            expect(document.getElementById('test-node-1').innerHTML).to.be.equal(`<!--${Constants.MARKER_START}--><div ${Constants.ATTRIBUTE_ELEMENT}=""><!--${Constants.MARKER_START}--><button ${Constants.ATTRIBUTE_ELEMENT}="">click me</button><!--${Constants.MARKER_END}--></div><!--${Constants.MARKER_END}-->`);
            expect(c1.children[0].el).to.be.equal(document.querySelector('button'));

            const c2 = Component.create`
                <div id="test-node-2">${({ partial, options }) => partial`<div><${Button} /><span>${options && Button.mount()}</span></div>`}</div>
            `.mount({}, document.body);

            expect(c2.children.length).to.be.equal(2);
            expect(c2.children[0].el).to.be.equal(document.querySelector('#test-node-2 button'));
            expect(c2.children[1].el).to.be.equal(document.querySelector('#test-node-2 span button'));

            const c3 = Component.create`
                <div id="test-node-3">${({ partial }) => partial`<div><${Button} /><span>${({ partial, options }) => options.ok && partial`<${Button} />`}</span></div>`}</div>
            `.mount({ ok : true }, document.body);

            expect(c3.children.length).to.be.equal(2);
            expect(c3.children[0].el).to.be.equal(document.querySelector('#test-node-3 button'));
            expect(c3.children[1].el).to.be.equal(document.querySelector('#test-node-3 span button'));

            const ButtonWithChildren = Component.create`<button>${({ props }) => props.renderChildren()}</button>`;

            const c4 = Component.create`
                <div id="test-node-4">${({ partial }) => partial`<div><${ButtonWithChildren}>${({ options }) => options.ok && 'ok'}</${ButtonWithChildren}>`}</div>
            `.mount({ ok : true }, document.body);

            expect(c4.children.length).to.be.equal(1);
            expect(c4.children[0].el).to.be.equal(document.querySelector('#test-node-4 div button'));
            expect(document.querySelector('#test-node-4 div button').innerHTML).to.be.equal(
                `<!--${Constants.MARKER_START}-->` +
                    `<!--${Constants.MARKER_START}-->ok<!--${Constants.MARKER_END}-->` +
                `<!--${Constants.MARKER_END}-->`
            );
        });

        it('must expose partial as html', () => {
            const Button = Component.create`<button>click me</button>`;

            const c = Component.create`
                <div id="test-node">${({ html }) => html`<div><${Button} /></div>`}</div>
            `.mount({}, document.body);

            expect(c.html).to.be.equal(c.partial);
            expect(c.children.length).to.be.equal(1);
            expect(c.children[0].el).to.be.equal(document.querySelector('#test-node div button'));
        });

        it('must not overwrite an html member defined by a subclass', () => {
            class WithMethod extends Component {
                html() {
                    return 'own';
                }
            }

            class WithGetter extends Component {
                get html() {
                    return 'own';
                }
            }

            expect(new WithMethod().html()).to.be.equal('own');
            expect(new WithGetter().html).to.be.equal('own');
        });

        it('must render partial with nested component tags with opening and closing tags', () => {
            const Surface = Component.create`<div class="${({ props }) => props.className}">${({ props }) => props.renderChildren()}</div>`;
            const Table = Component.create`<table class="${({ props }) => props.className}">${({ props }) => props.renderChildren()}</table>`;
            const LoadingRow = Component.create`<tr><td>Loading...</td></tr>`;

            const Main = Component.create`
                <div id="test-node">
                    ${({ partial }) => partial`
                        <${Surface} className="surface">
                            <${Table} className="table">
                                <${LoadingRow} />
                                <${LoadingRow} />
                            </${Table}>
                        </${Surface}>
                    `}
                </div>
            `;

            Main.mount({}, document.body);

            expect(document.querySelector('.surface')).to.exist;
            expect(document.querySelector('.table')).to.exist;
            expect(document.querySelectorAll('tr').length).to.be.equal(2);
        });

        it('must sync interpolation first element using partial', () => {
            const PartialComponent = Component.create`
                <div id="test-node">
                    <div>${({ partial, model }) => partial`<span class="${model.className}" data-value="${model.value}">${model.text}</span>`}</div>
                </div>
            `.mount({ model : new Model({ className : 'initial-class', value : '1', text : 'Hello World'}) }, document.body);

            const originalDiv = document.getElementById('test-node');
            const originalSpan = originalDiv.querySelector('span');

            expect(originalSpan.className).to.be.equal('initial-class');
            expect(originalSpan.getAttribute('data-value')).to.be.equal('1');
            expect(originalSpan.textContent.trim()).to.be.equal('Hello World');
            // Update the model to trigger re-render.
            PartialComponent.model.className = 'updated-class';
            PartialComponent.model.value = '2';
            PartialComponent.model.text = 'Updated World';
            // The same span element should be synced, not replaced.
            const updatedSpan = originalDiv.querySelector('span');
            expect(updatedSpan).to.be.equal(originalSpan);
            expect(updatedSpan.className).to.be.equal('updated-class');
            expect(updatedSpan.getAttribute('data-value')).to.be.equal('2');
            expect(updatedSpan.textContent.trim()).to.be.equal('Updated World');
        });

        it('must update text content of inner element', () => {
            const ContentComponent = Component.create`
                <div id="test-node">
                    <span>${({ model }) => model.text}</span>
                </div>
            `.mount({ model : new Model({ text : 'Hello' }) }, document.body);

            const originalDiv = document.getElementById('test-node');
            const originalSpan = originalDiv.querySelector('span');

            expect(originalSpan.textContent.trim()).to.be.equal('Hello');

            ContentComponent.model.text = 'World';
            // The same span element should be updated, not replaced.
            expect(originalDiv.querySelector('span')).to.be.equal(originalSpan);
            expect(originalSpan.textContent.trim()).to.be.equal('World');
        });

        it('must transform interpolation from text node to partial with div', () => {
            const Main = Component.create`
                <div id="test-node">
                    <div>${({ model, partial }) => model.usePartial ? partial`<div class="transformed">${model.text}</div>` : model.text}</div>
                </div>
            `.mount({ model : new Model({ text : 'Hello', usePartial : false }) }, document.body);

            const originalDiv = document.getElementById('test-node');
            const innerDiv = originalDiv.querySelector('div > div');

            // Initially, the interpolation should render as a text node (no child div element).
            const initialChildDiv = innerDiv.querySelector('div');
            expect(initialChildDiv).to.be.null;
            expect(innerDiv.textContent.trim()).to.be.equal('Hello');

            // Verify that the content is a text node by checking there's no element children.
            const textNodes = Array.from(innerDiv.childNodes).filter(node => node.nodeType === Node.TEXT_NODE);
            expect(textNodes.length).to.be.greaterThan(0);
            expect(textNodes.some(node => node.textContent.trim() === 'Hello')).to.be.true;

            // Update the model to trigger re-render with partial.
            Main.model.usePartial = true;

            // After update, the interpolation should be transformed to a partial with a div.
            const transformedDiv = originalDiv.querySelector('div > div > div');
            expect(transformedDiv).to.exist;
            expect(transformedDiv.className).to.be.equal('transformed');
            expect(transformedDiv.textContent.trim()).to.be.equal('Hello');
        });

        it('must recycle child component with key and keep same element', () => {
            const ChildComponent = Component.create`<button>${({ model }) => model.text}</button>`;
            const ParentComponent = Component.create`
                <div id="test-node">
                    <div>${({ model }) => ChildComponent.mount({ model, key : 'child' })}</div>
                </div>
            `.mount({ model : new Model({ text : 'Hello' }) }, document.body);

            const originalDiv = document.getElementById('test-node');
            const originalButton = originalDiv.querySelector('button');

            expect(originalButton.textContent.trim()).to.be.equal('Hello');
            // Change the model to trigger re-render.
            ParentComponent.model.text = 'World';
            // The same button element should be recycled and updated.
            const updatedButton = originalDiv.querySelector('button');
            expect(updatedButton).to.be.equal(originalButton);
            expect(updatedButton.textContent.trim()).to.be.equal('World');
        });

        it('must recycle child component without key in same position', () => {
            const ChildComponent = Component.create`<button>${({ model }) => model.text}</button>`;
            const ParentComponent = Component.create`
                <div id="test-node">
                    <div>${({ model }) => ChildComponent.mount({ model })}</div>
                </div>
            `.mount({ model : new Model({ text : 'Hello' }) }, document.body);

            const originalDiv = document.getElementById('test-node');
            const originalButton = originalDiv.querySelector('button');

            expect(originalButton.textContent.trim()).to.be.equal('Hello');
            // Change the model to trigger re-render.
            ParentComponent.model.text = 'World';
            // The same button element should be recycled because it's in the same position.
            const newButton = originalDiv.querySelector('button');
            expect(newButton).to.be.equal(originalButton);
            expect(newButton.textContent.trim()).to.be.equal('World');
        });

        it('must recycle child component with key and update props', () => {
            // Create a child component that uses props from options.
            const ChildComponent = Component.create`
                <button 
                    class="${({ props }) => props.className}" 
                    data-color="${({ props }) => props.color}"
                    data-size="${({ props }) => props.size}"
                >
                    ${({ props }) => props.text}
                </button>
            `;
            // Create a parent component that passes props to child.
            const ParentComponent = Component.create`
                <div id="test-node">
                    <div>${({ model }) => ChildComponent.mount({ key : 'child', className : model.className, color : model.color, size : model.size, text : model.text })}</div>
                </div>
            `.mount({ model : new Model({ className : 'btn-primary', color : 'blue', size : 'medium', text : 'Hello' }) }, document.body);

            const originalDiv = document.getElementById('test-node');
            const originalButton = originalDiv.querySelector('button');
            // Verify initial props.
            expect(originalButton.className).to.be.equal('btn-primary');
            expect(originalButton.getAttribute('data-color')).to.be.equal('blue');
            expect(originalButton.getAttribute('data-size')).to.be.equal('medium');
            expect(originalButton.textContent.trim()).to.be.equal('Hello');
            // Store the child component reference.
            const originalChild = ParentComponent.children[0];
            // Update the model to trigger re-render with new props.
            ParentComponent.model.className = 'btn-secondary';
            ParentComponent.model.color = 'red';
            ParentComponent.model.size = 'large';
            ParentComponent.model.text = 'World';
            // The same button element should be recycled and updated with new props.
            const updatedButton = originalDiv.querySelector('button');
            expect(updatedButton).to.be.equal(originalButton);
            // Verify the child component instance is recycled.
            expect(ParentComponent.children[0]).to.be.equal(originalChild);
            // Verify new props are applied.
            expect(updatedButton.className).to.be.equal('btn-secondary');
            expect(updatedButton.getAttribute('data-color')).to.be.equal('red');
            expect(updatedButton.getAttribute('data-size')).to.be.equal('large');
            expect(updatedButton.textContent.trim()).to.be.equal('World');
        });

        it('must recycle components in partial by position', () => {
            const Button = Component.create`<button>${({ props }) => props.text}</button>`;
            const ParentComponent = Component.create`
                <div id="test-node">
                    ${({ model, partial }) => partial`
                        <${Button} text="${model.text1}" />
                        <${Button} text="${model.text2}" />
                    `}
                </div>
            `.mount({ model : new Model({ text1 : 'First', text2 : 'Second' }) }, document.body);

            const buttons = document.querySelectorAll('button');
            const firstButton = buttons[0];
            const secondButton = buttons[1];

            expect(firstButton.textContent.trim()).to.be.equal('First');
            expect(secondButton.textContent.trim()).to.be.equal('Second');
            // Re-render with updated text.
            ParentComponent.model.text1 = 'Updated First';
            ParentComponent.model.text2 = 'Updated Second';

            const updatedButtons = document.querySelectorAll('button');
            // Same button elements should be recycled.
            expect(updatedButtons[0]).to.be.equal(firstButton);
            expect(updatedButtons[1]).to.be.equal(secondButton);
            expect(updatedButtons[0].textContent.trim()).to.be.equal('Updated First');
            expect(updatedButtons[1].textContent.trim()).to.be.equal('Updated Second');
        });

        it('must recycle components in nested partial by position', () => {
            const Button = Component.create`<button>${({ props }) => props.text}</button>`;
            const ParentComponent = Component.create`
                <div id="test-node">
                    ${({ model, partial }) => partial`
                        <div>
                            ${partial`
                                <${Button} text="${model.text}" />
                            `}
                        </div>
                    `}
                </div>
            `.mount({ model : new Model({ text : 'Nested' }) }, document.body);

            const originalButton = document.querySelector('button');
            expect(originalButton.textContent.trim()).to.be.equal('Nested');
            // Re-render with updated text.
            ParentComponent.model.text = 'Updated Nested';

            const updatedButton = document.querySelector('button');
            // Same button element should be recycled.
            expect(updatedButton).to.be.equal(originalButton);
            expect(updatedButton.textContent.trim()).to.be.equal('Updated Nested');
        });

        it('must NOT recycle components in arrays (without keys)', () => {
            const Button = Component.create`<button>${({ props }) => props.text}</button>`;
            const ParentComponent = Component.create`
                <div id="test-node">
                    ${({ model }) => model.items.map(item => Button.mount({ text : item }))}
                </div>
            `.mount({ model : new Model({ items : ['A', 'B', 'C'] }) }, document.body);

            const originalButtons = Array.from(document.querySelectorAll('button'));
            expect(originalButtons.length).to.be.equal(3);
            // Re-render with same items (same length).
            ParentComponent.model.items = ['A', 'B', 'C'];

            const newButtons = Array.from(document.querySelectorAll('button'));
            // New button elements should be created (no recycling without keys in arrays).
            expect(newButtons[0]).not.to.be.equal(originalButtons[0]);
            expect(newButtons[1]).not.to.be.equal(originalButtons[1]);
            expect(newButtons[2]).not.to.be.equal(originalButtons[2]);
        });

        it('must recycle components in arrays WITH keys', () => {
            const Button = Component.create`<button>${({ props }) => props.text}</button>`;
            const ParentComponent = Component.create`
                <div id="test-node">
                    ${({ model }) => model.items.map(item => Button.mount({ key : item.id, text : item.text }))}
                </div>
            `.mount({ model : new Model({ items : [{ id : '1', text : 'A' }, { id : '2', text : 'B' }, { id : '3', text : 'C' }] }) }, document.body);

            const originalButtons = Array.from(document.querySelectorAll('button'));
            expect(originalButtons.length).to.be.equal(3);
            // Re-render with reordered items.
            ParentComponent.model.items = [
                { id : '3', text : 'C-updated' },
                { id : '1', text : 'A-updated' },
                { id : '2', text : 'B-updated' }
            ];

            const newButtons = Array.from(document.querySelectorAll('button'));
            // Buttons should be recycled by key.
            expect(newButtons[0]).to.be.equal(originalButtons[2]); // id '3'
            expect(newButtons[1]).to.be.equal(originalButtons[0]); // id '1'
            expect(newButtons[2]).to.be.equal(originalButtons[1]); // id '2'
            expect(newButtons[0].textContent.trim()).to.be.equal('C-updated');
            expect(newButtons[1].textContent.trim()).to.be.equal('A-updated');
            expect(newButtons[2].textContent.trim()).to.be.equal('B-updated');
        });

        it('must recycle keyed components in arrays across multiple reorders', () => {
            const Button = Component.create`<button>${({ props }) => props.text}</button>`;
            const ParentComponent = Component.create`
                <div id="test-node">
                    ${({ model }) => model.items.map(item => Button.mount({ key : item.id, text : item.text }))}
                </div>
            `.mount({ model : new Model({ items : [{ id : '1', text : 'A' }, { id : '2', text : 'B' }, { id : '3', text : 'C' }] }) }, document.body);

            // Map each keyed element by its stable text so we can track it across renders.
            const byText = {};
            Array.from(document.querySelectorAll('button')).forEach(el => { byText[el.textContent.trim()] = el; });

            // Reorder, then reorder again: the previous render's occupants must be the live
            // recycled instances, so keyed components keep recycling rather than being recreated.
            ParentComponent.model.items = [{ id : '3', text : 'C' }, { id : '1', text : 'A' }, { id : '2', text : 'B' }];
            ParentComponent.model.items = [{ id : '2', text : 'B' }, { id : '3', text : 'C' }, { id : '1', text : 'A' }];

            const finalButtons = Array.from(document.querySelectorAll('button'));
            expect(finalButtons.map(el => el.textContent.trim())).to.deep.equal(['B', 'C', 'A']);
            expect(finalButtons[0]).to.be.equal(byText['B']);
            expect(finalButtons[1]).to.be.equal(byText['C']);
            expect(finalButtons[2]).to.be.equal(byText['A']);
        });

        it('must move only the keyed components whose position changed', () => {
            const Button = Component.create`<button>${({ props }) => props.text}</button>`;
            const ParentComponent = Component.create`
                <div id="test-node">${({ model }) => model.items.map(item => Button.mount({ key : item.id, text : item.text }))}</div>
            `.mount({ model : new Model({ items : [{ id : '1', text : 'A' }, { id : '2', text : 'B' }, { id : '3', text : 'C' }, { id : '4', text : 'D' }] }) }, document.body);

            const originalButtons = Array.from(document.querySelectorAll('button'));
            const counts = countMoves(document.getElementById('test-node'));

            // Swap the first and the last item: the two in between keep their place.
            ParentComponent.model.items = [
                { id : '4', text : 'D' },
                { id : '2', text : 'B' },
                { id : '3', text : 'C' },
                { id : '1', text : 'A' }
            ];

            expect(counts.moves).to.be.equal(2);
            const newButtons = Array.from(document.querySelectorAll('button'));
            expect(newButtons.map(el => el.textContent.trim())).to.deep.equal(['D', 'B', 'C', 'A']);
            expect(newButtons[0]).to.be.equal(originalButtons[3]);
            expect(newButtons[3]).to.be.equal(originalButtons[0]);
        });

        it('must not move any keyed component when the order does not change', () => {
            const Button = Component.create`<button>${({ props }) => props.text}</button>`;
            const ParentComponent = Component.create`
                <div id="test-node">${({ model }) => model.items.map(item => Button.mount({ key : item.id, text : item.text }))}</div>
            `.mount({ model : new Model({ items : [{ id : '1', text : 'A' }, { id : '2', text : 'B' }, { id : '3', text : 'C' }] }) }, document.body);

            const counts = countMoves(document.getElementById('test-node'));

            ParentComponent.model.items = [
                { id : '1', text : 'A' },
                { id : '2', text : 'B-updated' },
                { id : '3', text : 'C' }
            ];

            expect(counts.moves).to.be.equal(0);
            expect(Array.from(document.querySelectorAll('button')).map(el => el.textContent.trim()))
                .to.deep.equal(['A', 'B-updated', 'C']);
        });

        // Nested arrays are one list: their components are siblings, placed by walking
        // them like those of a flat list.
        it('must move only the keyed components whose position changed across nested arrays', () => {
            const Button = Component.create`<button>${({ props }) => props.text}</button>`;
            const ParentComponent = Component.create`
                <div id="test-node">${({ model }) => model.groups.map(group => group.map(item => Button.mount({ key : item.id, text : item.text })))}</div>
            `.mount({ model : new Model({ groups : [
        [{ id : '1', text : 'A' }, { id : '2', text : 'B' }],
        [{ id : '3', text : 'C' }, { id : '4', text : 'D' }]
    ] }) }, document.body);

            const originalButtons = Array.from(document.querySelectorAll('button'));
            const counts = countMoves(document.getElementById('test-node'));

            // Swap the first and the last item, across groups.
            ParentComponent.model.groups = [
                [{ id : '4', text : 'D' }, { id : '2', text : 'B' }],
                [{ id : '3', text : 'C' }, { id : '1', text : 'A' }]
            ];

            expect(counts.moves).to.be.equal(2);
            const newButtons = Array.from(document.querySelectorAll('button'));
            expect(newButtons.map(el => el.textContent.trim())).to.deep.equal(['D', 'B', 'C', 'A']);
            newButtons.forEach((el, i) => expect(el).to.be.equal(originalButtons[[3, 1, 2, 0][i]]));
        });

        it('must render nested arrays that are or become empty', () => {
            const Button = Component.create`<button>${({ props }) => props.text}</button>`;
            const ParentComponent = Component.create`
                <div id="test-node">${({ model, partial }) => model.groups.map(group => group.map(item =>
        partial`<${Button} key="${item}" text="${item}" />`))}</div>
            `.mount({ model : new Model({ groups : [[], []] }) }, document.body);

            const texts = () => Array.from(document.querySelectorAll('button')).map(el => el.textContent.trim());
            expect(texts()).to.deep.equal([]);

            ParentComponent.model.groups = [['a'], [], ['b']];
            const a = document.querySelector('button');
            expect(texts()).to.deep.equal(['a', 'b']);

            ParentComponent.model.groups = [[], ['a']];
            expect(texts()).to.deep.equal(['a']);
            expect(document.querySelector('button')).to.be.equal(a);

            ParentComponent.model.groups = [[]];
            expect(texts()).to.deep.equal([]);
            expect(ParentComponent.children).to.have.lengthOf(0);
        });

        it('must remove the elements of keyed components dropped from a list', () => {
            const Button = Component.create`<button>${({ props }) => props.text}</button>`;
            const ParentComponent = Component.create`
                <div id="test-node">${({ model }) => model.items.map(item => Button.mount({ key : item.id, text : item.text }))}</div>
            `.mount({ model : new Model({ items : [{ id : '1', text : 'A' }, { id : '2', text : 'B' }, { id : '3', text : 'C' }] }) }, document.body);

            const originalButtons = Array.from(document.querySelectorAll('button'));

            ParentComponent.model.items = [{ id : '1', text : 'A' }, { id : '3', text : 'C' }];

            const newButtons = Array.from(document.querySelectorAll('button'));
            expect(newButtons.map(el => el.textContent.trim())).to.deep.equal(['A', 'C']);
            expect(newButtons[0]).to.be.equal(originalButtons[0]);
            expect(newButtons[1]).to.be.equal(originalButtons[2]);
            expect(originalButtons[1].parentNode).to.be.equal(null);
            expect(ParentComponent.children.length).to.be.equal(2);
        });

        it('must place new keyed components among the ones it keeps', () => {
            const Button = Component.create`<button>${({ props }) => props.text}</button>`;
            const ParentComponent = Component.create`
                <div id="test-node">${({ model }) => model.items.map(item => Button.mount({ key : item.id, text : item.text }))}</div>
            `.mount({ model : new Model({ items : [{ id : '1', text : 'A' }, { id : '2', text : 'B' }] }) }, document.body);

            const originalButtons = Array.from(document.querySelectorAll('button'));

            ParentComponent.model.items = [
                { id : '0', text : 'Z' },
                { id : '1', text : 'A' },
                { id : '3', text : 'C' },
                { id : '2', text : 'B' }
            ];

            const newButtons = Array.from(document.querySelectorAll('button'));
            expect(newButtons.map(el => el.textContent.trim())).to.deep.equal(['Z', 'A', 'C', 'B']);
            expect(newButtons[1]).to.be.equal(originalButtons[0]);
            expect(newButtons[3]).to.be.equal(originalButtons[1]);
        });

        it('must regenerate a list that stops resolving to components only', () => {
            const Button = Component.create`<button>${({ props }) => props.text}</button>`;
            const ParentComponent = Component.create`
                <div id="test-node">${({ model }) => model.items.map(item => typeof item === 'string' ? item : Button.mount({ key : item.id, text : item.text }))}</div>
            `.mount({ model : new Model({ items : [{ id : '1', text : 'A' }, { id : '2', text : 'B' }] }) }, document.body);

            const originalButtons = Array.from(document.querySelectorAll('button'));

            // A plain value among the items: the slot has content of its own again, so
            // it goes back to patching between its markers.
            ParentComponent.model.items = [{ id : '2', text : 'B' }, 'text', { id : '1', text : 'A' }];

            const container = document.getElementById('test-node');
            expect(container.textContent.trim()).to.be.equal('BtextA');
            const newButtons = Array.from(document.querySelectorAll('button'));
            expect(newButtons[0]).to.be.equal(originalButtons[1]);
            expect(newButtons[1]).to.be.equal(originalButtons[0]);

            // And back to components only, from content the slot did not place itself.
            ParentComponent.model.items = [{ id : '1', text : 'A' }, { id : '2', text : 'B' }];
            expect(container.textContent.trim()).to.be.equal('AB');
            expect(Array.from(document.querySelectorAll('button'))).to.deep.equal([newButtons[1], newButtons[0]]);
        });

        it('must hydrate the keyed components a reordered list mounts', () => {
            const clicked = [];
            const Row = Component.create`
                <tr class="${({ props }) => props.selected ? 'on' : ''}">
                    <td><a onClick=${function() { clicked.push(this.props.id); }}>${({ props }) => props.label}</a></td>
                </tr>
            `;
            const Table = Component.create`
                <table><tbody>${({ model, partial }) => model.rows.map(row => partial`
                    <${Row} key="${row.id}" id="${row.id}" label="${row.label}" selected="${model.selected === row.id}" />
                `)}</tbody></table>
            `.mount({ model : new Model({ rows : [{ id : '1', label : 'A' }, { id : '2', label : 'B' }], selected : null }) }, document.body);

            const originalRows = Array.from(document.querySelectorAll('tr'));
            const counts = countMoves(document.querySelector('tbody'));

            // Keep both rows, move one of them, and mount a third between them.
            Table.model.rows = [{ id : '2', label : 'B' }, { id : '3', label : 'C' }, { id : '1', label : 'A' }];

            const rows = Array.from(document.querySelectorAll('tr'));
            expect(rows.map(el => el.textContent.trim())).to.deep.equal(['B', 'C', 'A']);
            expect(rows[0]).to.be.equal(originalRows[1]);
            expect(rows[2]).to.be.equal(originalRows[0]);
            // One kept row moves, and the mounted one is placed: the other stays put.
            expect(counts.moves).to.be.equal(2);

            // The mounted row is hydrated: its events are delegated and its
            // interpolations are patched in place by a later render.
            rows[1].querySelector('a').click();
            expect(clicked).to.deep.equal(['3']);
            Table.model.selected = '3';
            expect(document.querySelectorAll('tr')[1].className).to.be.equal('on');
            expect(document.querySelectorAll('tr')[1]).to.be.equal(rows[1]);
        });

        it('must keep slotted events working when a keyed list reorders', () => {
            const clicked = [];
            const Row = Component.create`<tr><td>${({ props }) => props.renderChildren()}</td></tr>`;
            const Table = Component.create`
                <table><tbody>${({ model, partial }) => model.rows.map(row => partial`
                    <${Row} key="${row.id}"><a onClick=${() => clicked.push(row.id)}>${row.label}</a></${Row}>
                `)}</tbody></table>
            `.mount({ model : new Model({ rows : [{ id : '1', label : 'A' }, { id : '2', label : 'B' }, { id : '3', label : 'C' }] }) }, document.body);

            Table.model.rows = [{ id : '3', label : 'C' }, { id : '1', label : 'A' }, { id : '2', label : 'B' }];

            const links = Array.from(document.querySelectorAll('a'));
            expect(links.map(el => el.textContent.trim())).to.deep.equal(['C', 'A', 'B']);
            // The listener indices are positional and reset on every render of the
            // owner, so each link must still reach the row it was written for.
            links.forEach(link => link.click());
            expect(clicked).to.deep.equal(['3', '1', '2']);
        });

        it('must recycle components in partial with array map using keys', () => {
            const Button = Component.create`<button>${({ props }) => props.text}</button>`;
            const ParentComponent = Component.create`
                <div id="test-node">
                    ${({ model, partial }) => partial`
                        <div>
                            ${model.items.map(item => partial`<${Button} key="${item.id}" text="${item.text}" />`)}
                        </div>
                    `}
                </div>
            `.mount({ model : new Model({ items : [{ id : '1', text : 'A' }, { id : '2', text : 'B' }] }) }, document.body);

            const originalButtons = Array.from(document.querySelectorAll('button'));
            expect(originalButtons.length).to.be.equal(2);
            // Re-render with reordered items.
            ParentComponent.model.items = [
                { id : '2', text : 'B-updated' },
                { id : '1', text : 'A-updated' }
            ];

            const newButtons = Array.from(document.querySelectorAll('button'));
            // Buttons should be recycled by key.
            expect(newButtons[0]).to.be.equal(originalButtons[1]);
            expect(newButtons[1]).to.be.equal(originalButtons[0]);
            expect(newButtons[0].textContent.trim()).to.be.equal('B-updated');
            expect(newButtons[1].textContent.trim()).to.be.equal('A-updated');
        });

        it('must update props of recycled positioned components', () => {
            const Button = Component.create`
                <button class="${({ props }) => props.className}">
                    ${({ props }) => props.text}
                </button>
            `;
            const ParentComponent = Component.create`
                <div id="test-node">
                    ${({ model, partial }) => partial`
                        <${Button} className="${model.class1}" text="${model.text1}" />
                        <${Button} className="${model.class2}" text="${model.text2}" />
                    `}
                </div>
            `.mount({ model : new Model({ class1 : 'btn-primary', text1 : 'First', class2 : 'btn-secondary', text2 : 'Second' }) }, document.body);

            const buttons = document.querySelectorAll('button');
            const firstButton = buttons[0];
            const secondButton = buttons[1];

            expect(firstButton.className).to.be.equal('btn-primary');
            expect(firstButton.textContent.trim()).to.be.equal('First');
            expect(secondButton.className).to.be.equal('btn-secondary');
            expect(secondButton.textContent.trim()).to.be.equal('Second');
            // Update props.
            ParentComponent.model.class1 = 'btn-success';
            ParentComponent.model.text1 = 'Updated First';
            ParentComponent.model.class2 = 'btn-danger';
            ParentComponent.model.text2 = 'Updated Second';

            const updatedButtons = document.querySelectorAll('button');
            // Same elements should be recycled with updated props.
            expect(updatedButtons[0]).to.be.equal(firstButton);
            expect(updatedButtons[1]).to.be.equal(secondButton);
            expect(updatedButtons[0].className).to.be.equal('btn-success');
            expect(updatedButtons[0].textContent.trim()).to.be.equal('Updated First');
            expect(updatedButtons[1].className).to.be.equal('btn-danger');
            expect(updatedButtons[1].textContent.trim()).to.be.equal('Updated Second');
        });

        it('must recycle different component types in same position by constructor', () => {
            const Button = Component.create`<button>Button</button>`;
            const Link = Component.create`<a>Link</a>`;

            const ParentComponent = Component.create`
                <div id="test-node">
                    ${({ model }) => model.showButton ? Button.mount() : Link.mount()}
                </div>
            `.mount({ model : new Model({ showButton : true }) }, document.body);

            const originalButton = document.querySelector('button');
            expect(originalButton).to.exist;
            // Switch to Link.
            ParentComponent.model.showButton = false;

            const link = document.querySelector('a');
            expect(link).to.exist;
            expect(document.querySelector('button')).not.to.exist;
            // Switch back to Button.
            ParentComponent.model.showButton = true;

            const newButton = document.querySelector('button');
            expect(newButton).to.exist;
            // Should be a different element (different component type).
            expect(newButton).not.to.be.equal(originalButton);
        });

        it('must render conditional component inside partial', () => {
            const Child = Component.create`<span class="child">child</span>`;

            const Parent = Component.create`
                <div class="parent">
                    ${({ model, partial }) => partial`
                        ${() => model.show ? partial`<${Child} />` : null}
                    `}
                </div>
            `;

            const parent = Parent.mount({ model : new Model({ show : false }) }, document.body);
            // Initially no child element.
            expect(document.querySelector('.child')).to.not.exist;
            // Toggle to show child.
            parent.model.show = true;
            expect(document.querySelectorAll('.child').length).to.equal(1);
            // Toggle to hide child.
            parent.model.show = false;
            expect(document.querySelector('.child')).to.not.exist;
            // Toggle to show child again – must not throw and still render only one child.
            parent.model.show = true;
            expect(document.querySelectorAll('.child').length).to.equal(1);
        });
    });

    describe('Recycling behaviors', () => {
        it('must recycle single component without moving', () => {
            let recycleCalls = 0;
            let originalElement;
            let originalParent;

            const Child = Component.create`<div>${({ props }) => props.text}</div>`.extend({
                onRecycle() {
                    recycleCalls++;
                }
            });

            const Main = Component.create`
                <div id="test-node">
                    <${Child} text="${({ model }) => model.text}" />
                </div>
            `.mount({ model : new Model({ text : 'Hello' }) }, document.body);
            // Store original element and parent.
            originalElement = document.querySelector('#test-node div');
            originalParent = originalElement.parentNode;
            expect(originalElement.textContent.trim()).to.be.equal('Hello');
            // Re-render with same component (should recycle without moving).
            Main.model.text = 'World';
            // Verify same element is reused and stayed in same position (same parent).
            const updatedElement = document.querySelector('#test-node div');
            expect(updatedElement).to.be.equal(originalElement);
            expect(updatedElement.parentNode).to.be.equal(originalParent);
            expect(updatedElement.parentNode.parentNode).to.be.equal(originalParent.parentNode);
            expect(updatedElement.textContent.trim()).to.be.equal('World');
            expect(recycleCalls).to.be.equal(1); // onRecycle was called.
        });

        it('must recycle component in place when using partial', () => {
            let recycleCalls = 0;
            let originalChildElement;
            let originalInnerSpan;

            const Child = Component.create`<div>${({ props }) => props.text}</div>`.extend({
                onRecycle() {
                    recycleCalls++;
                }
            });

            const Main = Component.create`
                <div id="test-node">
                    ${({ model, partial }) => partial`<span class="outer"><span class="inner"><${Child} text="${model.text}" /></span></span>`}
                </div>
            `.mount({ model : new Model({ text : 'Hello' }) }, document.body);
            // Store original elements.
            originalChildElement = document.querySelector('#test-node .inner div');
            originalInnerSpan = document.querySelector('#test-node .inner');
            expect(originalChildElement.textContent.trim()).to.be.equal('Hello');
            // Re-render: the retained partial patches in place, so its structure is kept.
            Main.model.text = 'World';
            // Verify both the child element and the inner span are reused (patched in place).
            const updatedChildElement = document.querySelector('#test-node .inner div');
            const updatedInnerSpan = document.querySelector('#test-node .inner');

            expect(updatedChildElement).to.be.equal(originalChildElement); // Same child element object.
            expect(updatedInnerSpan).to.be.equal(originalInnerSpan); // Inner span preserved (partial patched in place).
            expect(updatedChildElement.textContent.trim()).to.be.equal('World');
            expect(recycleCalls).to.be.equal(1); // onRecycle was called.
        });

        it('must replace a component tag whose key changed', () => {
            let destroyCalls = 0;

            const Child = Component.create`<div>${({ props }) => props.text}</div>`.extend({
                onDestroy() {
                    destroyCalls++;
                }
            });

            const Main = Component.create`
                <div id="test-node">before<${Child} key="${({ model }) => model.id}" text="${({ model }) => model.text}" />after</div>
            `.mount({ model : new Model({ id : 'a', text : 'Hello' }) }, document.body);

            const originalElement = document.querySelector('#test-node div');
            expect(Main.el.textContent).to.be.equal('beforeHelloafter');
            // A different key cannot be recycled: the child is replaced, standing on its
            // own element since the tag writes no markers.
            Main.model.set({ id : 'b', text : 'World' });

            const updatedElement = document.querySelector('#test-node div');
            expect(updatedElement).to.not.be.equal(originalElement);
            expect(originalElement.parentNode).to.be.equal(null); // Old element removed.
            expect(Main.el.textContent).to.be.equal('beforeWorldafter');
            expect(Main.children.length).to.be.equal(1);
            expect(destroyCalls).to.be.equal(1);
        });

        it('must replace a keyed child with a child of another class under the same key', () => {
            const A = Component.create`<a>A</a>`;
            const B = Component.create`<b>B</b>`;

            const Main = Component.create`
                <div>${({ model }) => model.b ? B.mount({ key : 'k' }) : A.mount({ key : 'k' })}</div>
            `.mount({ model : new Model({ b : false }) }, document.body);

            const a = Main.children[0];
            Main.model.b = true;

            expect(Main.el.querySelector('a')).to.not.exist;
            expect(Main.el.querySelector('b')).to.exist;
            expect(Main.children.length).to.be.equal(1);
            expect(Main.children[0]).to.be.instanceOf(B);
            expect(a.destroyed).to.be.equal(true);
        });

        it('must not claim a keyed child of another class from a list', () => {
            const A = Component.create`<li class="a">${({ props }) => props.id}</li>`;
            const B = Component.create`<li class="b">${({ props }) => props.id}</li>`;

            const renderItem = (html, item) => item.b ?
                html`<${B} key="${item.id}" id="${item.id}" />` :
                html`<${A} key="${item.id}" id="${item.id}" />`;

            const Main = Component.create`
                <ul>${({ model, html }) => model.items.map(item => renderItem(html, item))}</ul>
            `.mount({ model : new Model({ items : [{ id : '1' }, { id : '2' }] }) }, document.body);

            const [first, second] = Main.el.querySelectorAll('li');
            Main.model.items = [{ id : '1' }, { id : '2', b : true }];

            const items = Main.el.querySelectorAll('li');
            expect(items.length).to.be.equal(2);
            expect(items[0]).to.be.equal(first);
            expect(items[1]).to.not.be.equal(second);
            expect(items[1].className).to.be.equal('b');
            expect(items[1].textContent).to.be.equal('2');
            expect(Main.children.length).to.be.equal(2);
        });

        describe('A lone component tag is the component it mounts', () => {
            const counting = () => {
                const counts = { created : 0, recycled : 0, destroyed : 0 };
                const Child = Component.create`<div class="child">${({ props }) => props.text}</div>`.extend({
                    onCreate() { counts.created++; },
                    onRecycle() { counts.recycled++; },
                    onDestroy() { counts.destroyed++; }
                });
                return { Child, counts };
            };
            // Each branch is a call site of its own, so the partials it returns are of
            // different classes even where their text is the same.
            const routes = {
                tagA : (html, Child, text) => html`<${Child} text="${text}" />`,
                tagB : (html, Child, text) => html`<${Child} text="${text}" />`,
                keyedA : (html, Child, text) => html`<${Child} key="k" text="${text}" />`,
                keyedB : (html, Child, text) => html`<${Child} key="k" text="${text}" />`,
                otherKey : (html, Child, text) => html`<${Child} key="other" text="${text}" />`,
                mounted : (html, Child, text) => Child.mount({ text }),
                keyedMounted : (html, Child, text) => Child.mount({ key : 'k', text }),
                keyedList : (html, Child, text) => [
                    html`<${Child} key="k" text="${text}" />`,
                    html`<${Child} key="z" text="z" />`
                ],
                transparent : (html, Child, text) => html`${html`<${Child} text="${text}" />`}`
            };
            const mountMain = (Child, route, text) => {
                const Main = Component.create`
                    <section>before${({ model, html }) => routes[model.route](html, Child, model.text)}after</section>
                `;
                return Main.mount({ model : new Model({ route, text }) }, document.body);
            };

            it('must recycle a component tag from another call site in place', () => {
                const { Child, counts } = counting();
                const main = mountMain(Child, 'tagA', 'a');

                const before = main.el.querySelector('.child');
                main.model.set({ route : 'tagB', text : 'b' });

                expect(main.el.querySelector('.child')).to.be.equal(before);
                expect(before.textContent).to.be.equal('b');
                expect(main.el.textContent).to.be.equal('beforebafter');
                expect(counts).to.deep.equal({ created : 1, recycled : 1, destroyed : 0 });
                expect(main.children.length).to.be.equal(1);
            });

            it('must keep updating a component tag adopted from another call site', () => {
                const { Child, counts } = counting();
                const main = mountMain(Child, 'tagA', 'a');

                const before = main.el.querySelector('.child');
                main.model.set({ route : 'tagB', text : 'b' });
                // Same call site as the adopting partial: patched in place.
                main.model.text = 'c';
                // Back to the first call site: adopted again.
                main.model.set({ route : 'tagA', text : 'd' });

                expect(main.el.querySelector('.child')).to.be.equal(before);
                expect(before.textContent).to.be.equal('d');
                expect(counts).to.deep.equal({ created : 1, recycled : 3, destroyed : 0 });
                expect(main.children.length).to.be.equal(1);
            });

            it('must recycle a keyed component tag from another call site with the same key', () => {
                const { Child, counts } = counting();
                const main = mountMain(Child, 'keyedA', 'a');

                const before = main.el.querySelector('.child');
                main.model.set({ route : 'keyedB', text : 'b' });

                expect(main.el.querySelector('.child')).to.be.equal(before);
                expect(before.textContent).to.be.equal('b');
                expect(counts).to.deep.equal({ created : 1, recycled : 1, destroyed : 0 });
            });

            it('must replace a component tag from another call site whose key changed', () => {
                const { Child, counts } = counting();
                const main = mountMain(Child, 'keyedA', 'a');

                const before = main.el.querySelector('.child');
                main.model.set({ route : 'otherKey', text : 'b' });

                expect(main.el.querySelector('.child')).to.not.be.equal(before);
                expect(before.parentNode).to.be.equal(null);
                expect(main.el.textContent).to.be.equal('beforebafter');
                expect(counts).to.deep.equal({ created : 2, recycled : 0, destroyed : 1 });
                expect(main.children.length).to.be.equal(1);
            });

            it('must replace a component tag from another call site that mounts another class', () => {
                const { Child, counts } = counting();
                const { Child : Other } = counting();
                const Main = Component.create`
                    <section>${({ model, html }) => model.other ? html`<${Other} text="b" />` : html`<${Child} text="a" />`}</section>
                `;
                const main = Main.mount({ model : new Model({ other : false }) }, document.body);

                const before = main.el.querySelector('.child');
                main.model.other = true;

                expect(main.el.querySelector('.child')).to.not.be.equal(before);
                expect(main.el.textContent).to.be.equal('b');
                expect(counts.destroyed).to.be.equal(1);
                expect(main.children.length).to.be.equal(1);
            });

            it('must replace a component tag from another call site that mounts another class under the same key', () => {
                const { Child, counts } = counting();
                const { Child : Other } = counting();
                const routes = {
                    child : html => html`<${Child} key="k" text="a" />`,
                    other : html => html`<${Other} key="k" text="b" />`,
                    mounted : () => Other.mount({ key : 'k', text : 'c' })
                };
                const Main = Component.create`
                    <section>${({ model, html }) => routes[model.route](html)}</section>
                `;
                const main = Main.mount({ model : new Model({ route : 'child' }) }, document.body);

                const child = main.children[0];
                main.model.route = 'other';

                expect(main.children.length).to.be.equal(1);
                expect(main.children[0]).to.be.instanceOf(Other);
                expect(main.el.textContent).to.be.equal('b');
                expect(child.destroyed).to.be.equal(true);
                expect(counts.destroyed).to.be.equal(1);
                // Back to the first class, now from a mounted child.
                main.model.route = 'child';
                const other = main.children[0];
                expect(other).to.be.instanceOf(Child);
                main.model.route = 'mounted';

                expect(main.children.length).to.be.equal(1);
                expect(main.children[0]).to.be.instanceOf(Other);
                expect(main.el.textContent).to.be.equal('c');
                expect(other.destroyed).to.be.equal(true);
            });

            it('must recycle a mounted child into a component tag of the same class', () => {
                const { Child, counts } = counting();
                const main = mountMain(Child, 'mounted', 'a');

                const before = main.el.querySelector('.child');
                main.model.set({ route : 'tagA', text : 'b' });

                expect(main.el.querySelector('.child')).to.be.equal(before);
                expect(before.textContent).to.be.equal('b');
                expect(counts).to.deep.equal({ created : 1, recycled : 1, destroyed : 0 });
            });

            it('must recycle a component tag into a mounted child of the same class', () => {
                const { Child, counts } = counting();
                const main = mountMain(Child, 'tagA', 'a');

                const before = main.el.querySelector('.child');
                main.model.set({ route : 'mounted', text : 'b' });

                expect(main.el.querySelector('.child')).to.be.equal(before);
                expect(before.textContent).to.be.equal('b');
                // The mounted candidate is built and discarded for its props.
                expect(counts).to.deep.equal({ created : 2, recycled : 1, destroyed : 1 });
                expect(main.children.length).to.be.equal(1);
            });

            it('must recycle a mounted child into a component tag from another call site', () => {
                const { Child, counts } = counting();
                const main = mountMain(Child, 'tagA', 'a');

                const before = main.el.querySelector('.child');
                main.model.set({ route : 'mounted', text : 'b' });
                main.model.set({ route : 'tagB', text : 'c' });

                expect(main.el.querySelector('.child')).to.be.equal(before);
                expect(before.textContent).to.be.equal('c');
                expect(counts).to.deep.equal({ created : 2, recycled : 2, destroyed : 1 });
                expect(main.children.length).to.be.equal(1);
            });

            it('must recycle a single keyed component tag into a list that holds its key', () => {
                const { Child, counts } = counting();
                const main = mountMain(Child, 'keyedA', 'a');

                const before = main.el.querySelector('.child');
                main.model.set({ route : 'keyedList', text : 'b' });

                const items = main.el.querySelectorAll('.child');
                expect(items[0]).to.be.equal(before);
                expect(before.textContent).to.be.equal('b');
                expect(items[1].textContent).to.be.equal('z');
                expect(counts).to.deep.equal({ created : 2, recycled : 1, destroyed : 0 });
                expect(main.children.length).to.be.equal(2);
            });

            it('must recycle a single keyed mounted child into a list that holds its key', () => {
                const { Child, counts } = counting();
                const main = mountMain(Child, 'keyedMounted', 'a');

                const before = main.el.querySelector('.child');
                main.model.set({ route : 'keyedList', text : 'b' });

                expect(main.el.querySelector('.child')).to.be.equal(before);
                expect(before.textContent).to.be.equal('b');
                expect(counts).to.deep.equal({ created : 2, recycled : 1, destroyed : 0 });
                expect(main.children.length).to.be.equal(2);
            });

            it('must regenerate across a transparent partial around a component tag', () => {
                const { Child, counts } = counting();
                const main = mountMain(Child, 'tagA', 'a');

                const before = main.el.querySelector('.child');
                main.model.set({ route : 'transparent', text : 'b' });

                expect(main.el.querySelector('.child')).to.not.be.equal(before);
                expect(main.el.textContent).to.be.equal('beforebafter');
                expect(counts).to.deep.equal({ created : 2, recycled : 0, destroyed : 1 });
            });

            it('must recycle the component of a tag from another call site but not the markup it slots', () => {
                const { Child : Inner, counts } = counting();
                const Wrapper = Component.create`<div class="wrapper">${({ props }) => props.renderChildren()}</div>`;
                const first = (html, model) => html`<${Wrapper}><p><${Inner} text="${model.text}" /></p></${Wrapper}>`;
                const second = (html, model) => html`<${Wrapper}><p><${Inner} text="${model.text}" /></p></${Wrapper}>`;
                const Main = Component.create`
                    <section>${({ model, html }) => (model.second ? second : first)(html, model)}</section>
                `;
                const main = Main.mount({ model : new Model({ second : false, text : 'a' }) }, document.body);

                const wrapper = main.el.querySelector('.wrapper');
                const inner = main.el.querySelector('.child');
                main.model.set({ second : true, text : 'b' });
                // The slotted markup comes from the other call site too, so the wrapper
                // regenerates it.
                expect(main.el.querySelector('.wrapper')).to.be.equal(wrapper);
                expect(main.el.querySelector('.child')).to.not.be.equal(inner);
                expect(main.el.querySelector('.child').textContent).to.be.equal('b');
                expect(counts).to.deep.equal({ created : 2, recycled : 0, destroyed : 1 });
            });

            it('must recycle a lone component tag slotted by a tag from another call site', () => {
                const { Child : Inner, counts } = counting();
                const Wrapper = Component.create`<div class="wrapper">${({ props }) => props.renderChildren()}</div>`;
                const first = (html, model) => html`<${Wrapper}><${Inner} text="${model.text}" /></${Wrapper}>`;
                const second = (html, model) => html`<${Wrapper}><${Inner} text="${model.text}" /></${Wrapper}>`;
                const Main = Component.create`
                    <section>${({ model, html }) => (model.second ? second : first)(html, model)}</section>
                `;
                const main = Main.mount({ model : new Model({ second : false, text : 'a' }) }, document.body);

                const wrapper = main.el.querySelector('.wrapper');
                const inner = main.el.querySelector('.child');
                main.model.set({ second : true, text : 'b' });
                // The slotted content is a lone component tag as well, so it is adopted too.
                expect(main.el.querySelector('.wrapper')).to.be.equal(wrapper);
                expect(main.el.querySelector('.child')).to.be.equal(inner);
                expect(inner.textContent).to.be.equal('b');
                expect(counts).to.deep.equal({ created : 1, recycled : 1, destroyed : 0 });
            });

            it('must keep the element of a container whose root switches between component tags', () => {
                const { Child, counts } = counting();
                const Container = Component.create`${({ model, html }) => model.second ?
                    html`<${Child} text="${model.text}" />` :
                    html`<${Child} text="${model.text}" />`}`;
                const container = Container.mount({ model : new Model({ second : false, text : 'a' }) }, document.body);

                const { el } = container;
                container.model.set({ second : true, text : 'b' });

                expect(container.el).to.be.equal(el);
                expect(document.body.querySelector('.child')).to.be.equal(el);
                expect(el.textContent).to.be.equal('b');
                expect(counts).to.deep.equal({ created : 1, recycled : 1, destroyed : 0 });
            });
        });
    });

    // Characterization of the observable DOM patching and hydration behavior. These lock
    // the current behavior of the render engine so any change is caught. A few tests assert
    // node identity that reflects how partials update today (they regenerate their markup);
    // they document current behavior rather than a guarantee.
    describe('DOM patching and hydration behavior', () => {
        // An interpolation resolving to text patches the node the previous render left
        // instead of rendering the region again, so the text node survives an update —
        // and with it anything the browser attaches to it, such as a selection.
        it('must patch text in place, keeping the text node', () => {
            const model = new Model({ a : 'one', b : 'two' });
            const c = Component.create`<div id="test-node"><span>${({ model }) => model.a}</span><i>${({ model }) => model.b}</i></div>`
                .mount({ model }, document.body);
            const textOf = tag => [...c.el.querySelector(tag).childNodes].find(n => n.nodeType === Node.TEXT_NODE);
            const a = textOf('span');
            const b = textOf('i');

            // A render that changes nothing leaves both nodes alone.
            c.render();
            expect(textOf('span') === a, 'the unchanged span text node was replaced').to.be.true;
            expect(textOf('i') === b, 'the unchanged i text node was replaced').to.be.true;

            // A render that changes one of them patches that node and leaves the other.
            model.a = 'changed';
            expect(textOf('span') === a, 'the patched span text node was replaced').to.be.true;
            expect(textOf('i') === b, 'the untouched i text node was replaced').to.be.true;
            expect(a.nodeValue).to.be.equal('changed');
            expect(c.el.textContent).to.be.equal('changedtwo');
        });

        it('must keep updating a value whose string form changes without its identity', () => {
            // A mutable value is not patched by identity: the same reference can render
            // different characters, so it is rendered again like any other value.
            const date = new Date(0);
            const model = new Model({ v : date });
            const c = Component.create`<div id="test-node">${({ model }) => model.v}</div>`
                .mount({ model }, document.body);
            const before = c.el.textContent;
            date.setFullYear(1999);
            c.render();
            expect(c.el.textContent).to.not.be.equal(before);
            expect(c.el.textContent).to.contain('1999');
        });

        it('must render every transition between text and nothing', () => {
            // A value that renders nothing leaves no text node, so the moves in and out
            // of that state render the region again rather than patching a node.
            const model = new Model({ v : 'hello' });
            const c = Component.create`<div id="test-node">${({ model }) => model.v}</div>`
                .mount({ model }, document.body);
            const transitions = [
                [null, ''], ['back', 'back'], ['', ''], ['again', 'again'], [undefined, ''],
                [false, ''], [0, '0'], [true, ''], ['end', 'end']
            ];
            transitions.forEach(([value, expected]) => {
                model.v = value;
                expect(c.el.textContent).to.be.equal(expected);
            });
        });

        // A component's own-template attributes are patched with an attribute diff, so the
        // DOM node is kept in place. User state on that node (focus, typed value, caret
        // position) therefore survives a re-render.
        it('must preserve focus, value and selection on own-template input update', () => {
            const Main = Component.create`
                <div id="test-node">
                    <input class="${({ model }) => model.cls}" />
                    <span>${({ model }) => model.text}</span>
                </div>
            `.mount({ model : new Model({ cls : 'a', text : 'Hello' }) }, document.body);

            const input = document.querySelector('input');
            input.focus();
            input.value = 'typed';
            input.setSelectionRange(2, 4);

            expect(document.activeElement).to.be.equal(input);
            // Trigger a re-render that only changes the class attribute.
            Main.model.cls = 'b';
            Main.model.text = 'World';

            const inputAfter = document.querySelector('input');
            // Same node → user state survives the diff.
            expect(inputAfter).to.be.equal(input);
            expect(document.activeElement).to.be.equal(inputAfter);
            expect(inputAfter.value).to.be.equal('typed');
            expect(inputAfter.selectionStart).to.be.equal(2);
            expect(inputAfter.selectionEnd).to.be.equal(4);
            // The bound attribute did update.
            expect(inputAfter.className).to.be.equal('b');
            expect(document.querySelector('span').textContent.trim()).to.be.equal('World');
        });

        // A partial is retained and patched in place on update (same call site → same
        // skeleton), so nodes inside it are diffed rather than replaced: an input inside a
        // partial keeps its identity, focus and typed value across a re-render.
        it('must preserve input node inside a partial on update', () => {
            const Main = Component.create`
                <div id="test-node">
                    ${({ model, partial }) => partial`<div><input class="${model.cls}" /><span>${model.text}</span></div>`}
                </div>
            `.mount({ model : new Model({ cls : 'a', text : 'Hello' }) }, document.body);

            const input = document.querySelector('input');
            input.focus();
            input.value = 'typed';

            Main.model.cls = 'b';
            Main.model.text = 'World';

            const inputAfter = document.querySelector('input');
            // The partial patches in place, so the input is the same node and keeps its state.
            expect(inputAfter).to.be.equal(input);
            expect(inputAfter.value).to.be.equal('typed');
            expect(document.activeElement).to.be.equal(inputAfter);
            // The bound attribute did update.
            expect(inputAfter.className).to.be.equal('b');
            expect(document.querySelector('span').textContent.trim()).to.be.equal('World');
        });

        // A partial with several sibling dynamic regions patches each region in place: the
        // container and its inner element nodes are all kept, only their bound attributes
        // and text content change.
        it('must update a partial with multiple dynamic regions', () => {
            const Main = Component.create`
                <div id="test-node">
                    ${({ model, partial }) => partial`<ul><li class="${model.c1}">${model.t1}</li><li class="${model.c2}">${model.t2}</li></ul>`}
                </div>
            `.mount({ model : new Model({ c1 : 'x', t1 : 'A', c2 : 'y', t2 : 'B' }) }, document.body);

            const ul = document.querySelector('ul');
            const li0 = ul.children[0];
            const li1 = ul.children[1];

            Main.model.t1 = 'A2';
            Main.model.c2 = 'y2';

            const ulAfter = document.querySelector('ul');
            // Container and inner element nodes all preserved, patched in place.
            expect(ulAfter).to.be.equal(ul);
            expect(ulAfter.children[0]).to.be.equal(li0);
            expect(ulAfter.children[1]).to.be.equal(li1);
            // Content is correct.
            expect(ulAfter.children[0].textContent.trim()).to.be.equal('A2');
            expect(ulAfter.children[0].className).to.be.equal('x');
            expect(ulAfter.children[1].textContent.trim()).to.be.equal('B');
            expect(ulAfter.children[1].className).to.be.equal('y2');
        });

        // Server-side rendering: toString() produces deterministic uids. After resetUid()
        // the client rebuilds the same uids and hydrates over the live document, matching
        // the elements in document order, from the root that carries its uid.
        it('must hydrate server-rendered markup with matching uids', () => {
            const Button = Component.create`<button>click me</button>`;
            const Main = Component.create`<div>${() => Button.mount()}</div>`;

            // Server side: render to string with a known uid sequence.
            Component.resetUid();
            const serverHtml = Main.mount({}).toString();
            expect(serverHtml).to.be.equal(
                `<div ${Constants.ATTRIBUTE_ELEMENT}>` +
                `<!--${Constants.MARKER_START}-->` +
                `<button ${Constants.ATTRIBUTE_ELEMENT}>click me</button>` +
                `<!--${Constants.MARKER_END}-->` +
                '</div>'
            );

            // Client side: same markup in the live document, reset uids, hydrate in place.
            document.body.innerHTML = serverHtml;
            Component.resetUid();
            const client = Main.mount({}, document.body, true);

            expect(client.uid).to.be.equal('r1');
            expect(client.el).to.be.equal(document.querySelector('div'));
            expect(client.children[0].el).to.be.equal(document.querySelector('button'));
        });

        it('must report a hydration mismatch instead of attaching to the wrong node', () => {
            const Main = Component.create`<div><span class="${() => 'a'}"></span></div>`;

            // An element the client's template writes but the markup does not hold: the
            // walk runs out before the slot that wrote it.
            document.body.innerHTML = `<div ${Constants.ATTRIBUTE_ELEMENT}></div>`;
            Component.resetUid();
            expect(() => Main.mount({}, document.body, true)).to.throw(/Hydration mismatch/);

            // An element the markup holds but the template does not write: every slot
            // after it would take the node of the one before.
            document.body.innerHTML =
                `<div ${Constants.ATTRIBUTE_ELEMENT}>` +
                `<p ${Constants.ATTRIBUTE_ELEMENT}></p>` +
                `<span ${Constants.ATTRIBUTE_ELEMENT}></span>` +
                '</div>';
            Component.resetUid();
            expect(() => Main.mount({}, document.body, true)).to.throw(/Hydration mismatch/);

            // An element of another tag in the same position: only the tag tells them apart.
            document.body.innerHTML =
                `<div ${Constants.ATTRIBUTE_ELEMENT}>` +
                `<em class="a" ${Constants.ATTRIBUTE_ELEMENT}></em>` +
                '</div>';
            Component.resetUid();
            expect(() => Main.mount({}, document.body, true)).to.throw(/in the place of <span> it found <em>/);
        });

        it('must hydrate served markup built under other uids', () => {
            // Event attributes name the uid of the component delegating them: the served
            // ones are renamed to the client's, so neither the server's counter nor what
            // the client built before hydrating matters.
            let clicks = 0;
            const Button = Component.create`<button onClick=${() => clicks++}>ok</button>`;
            const Main = Component.create`<div><${Button} /></div>`;

            const serverHtml = Main.mount({}).toString();
            document.body.innerHTML = serverHtml;
            Component.resetUid();
            Component.mount({});
            const main = Main.mount({}, document.body, true);

            const button = document.querySelector('button');
            const events = Array.from(button.attributes, ({ name }) => name).filter(name => name.startsWith('data-rst-on-'));
            expect(events).to.be.deep.equal([`data-rst-on-0-${main.children[0].uid}`]);
            button.click();
            expect(clicks).to.be.equal(1);
        });

        describe('served markup against a fresh render', () => {
            // A template exercising every kind of slot is served, hydrated and updated
            // step by step, next to the same template rendered in the browser: both must
            // hold the same markup and fire the same handlers at every step.
            const log = [];
            const Item = Component.create`
                <li class="${({ props }) => props.active ? 'on' : ''}" onClick=${function() { log.push(`item:${this.props.id}`); }} onMouseover=${function() { log.push(`over:${this.props.id}`); }}>${({ props }) => props.id}${({ props }) => props.active ? null : '!'}</li>
            `;
            const Box = Component.create`<section onClick=${() => log.push('box')}>${({ props }) => props.renderChildren()}</section>`;
            const Yes = Component.create`<em onClick=${() => log.push('em')}>yes</em>`;
            const No = Component.create`<strong>no</strong>`;
            const Switch = Component.create`${({ props }) => props.flag ? Yes.mount() : No.mount()}`;
            const Page = Component.create`
                <main title="${({ model }) => model.title}">
                    <h1 onClick=${() => log.push('h1')} onInput=${() => log.push('h1:input')}>${({ model }) => model.title}</h1>
                    <!-- a comment of the template -->
                    ${({ model }) => model.show ? Component.markAsSafeHTML('<i>safe</i>') : null}
                    <ul>${({ model, partial }) => model.items.map(id => partial`<${Item} key="${id}" id="${id}" active="${model.selected === id}" />`)}</ul>
                    <ol>${({ model }) => model.items.map(id => Item.mount({ key : id, id, active : false }))}</ol>
                    <${Box}><button onClick=${({ model }) => () => log.push(`button:${model.title}`)}>${({ model }) => model.count}</button>${({ model }) => model.flag && 'tail'}</${Box}>
                    <${Switch} flag="${({ model }) => model.flag}" />
                    ${({ model, partial }) => model.flag ? partial`<p>${model.count}<b>${model.title}</b></p>` : false}
                    <table>${({ model, partial }) => model.items.map(id => partial`<tr><td>${id}</td></tr>`)}</table>
                </main>
            `;
            const initial = () => ({ title : 'T', show : true, items : ['a', 'b', 'c'], selected : 'b', count : 1, flag : true });
            const steps = [
                model => { model.title = 'U'; },
                model => { model.items = ['c', 'a', 'd']; model.selected = 'd'; },
                model => { model.flag = false; model.show = false; },
                model => { model.count = 2; model.flag = true; model.items = []; },
                model => { model.items = ['x', 'y']; model.title = 'V'; }
            ];
            // The markup without the event attributes, whose uids differ by design.
            const markup = el => el.innerHTML.replace(/ data-rst-on-[^=]+="[^"]*"/g, '');
            const fire = el => {
                log.length = 0;
                el.querySelectorAll('li, h1, button, em, section').forEach(node => node.dispatchEvent(new MouseEvent('click', { bubbles : true })));
                el.querySelector('h1').dispatchEvent(new Event('input', { bubbles : true }));
                el.querySelectorAll('li').forEach(node => node.dispatchEvent(new MouseEvent('mouseover', { bubbles : true })));
                return log.slice();
            };
            const compare = (served) => {
                const servedEl = document.createElement('div');
                const freshEl = document.createElement('div');
                document.body.append(servedEl, freshEl);
                servedEl.innerHTML = served;
                const servedModel = new Model(initial());
                const freshModel = new Model(initial());
                Page.mount({ model : servedModel }, servedEl, true);
                Page.mount({ model : freshModel }, freshEl);

                expect(markup(servedEl)).to.be.equal(markup(freshEl));
                expect(fire(servedEl)).to.have.lengthOf(17).and.to.deep.equal(fire(freshEl));
                steps.forEach((step, i) => {
                    step(servedModel);
                    step(freshModel);
                    expect(markup(servedEl), `step ${i}`).to.be.equal(markup(freshEl));
                    expect(fire(servedEl), `step ${i}`).to.deep.equal(fire(freshEl));
                });
            };

            it('must hydrate and update like a fresh render, whatever the uids', () => {
                Component.mount({});
                const served = Page.mount({ model : new Model(initial()) }).toString();
                Component.mount({});
                compare(served);
            });

            it('must not fire a client ancestor named by a served event attribute', () => {
                // Served from r1 and hydrated from r2: each served attribute names the uid
                // the client gives the component around it.
                Component.resetUid();
                const served = Page.mount({ model : new Model(initial()) }).toString();
                Component.resetUid();
                Component.mount({});
                compare(served);
            });
        });

        it('must hydrate components in any order when each is given its root', () => {
            let clicks = '';
            const Button = Component.create`<button onClick=${function() { clicks += this.props.label; }}>${({ props }) => props.label}</button>`;
            const Nav = Component.create`<nav><${Button} label="${({ props }) => props.label}" /></nav>`;

            document.body.innerHTML = ['a', 'b'].map(label => Nav.mount({ label }).toString()).join('');
            const [a, b] = document.querySelectorAll('nav');
            Nav.mount({ label : 'b' }, b, true);
            Nav.mount({ label : 'a' }, a, true);

            document.querySelectorAll('button').forEach(button => button.click());
            expect(clicks).to.be.equal('ab');
        });

        it('must hydrate the components served into one container in order', () => {
            // Each hydration takes the next served root, as mounting appends them.
            let clicks = 0;
            const Button = Component.create`<button onClick=${() => clicks++}>${({ props }) => props.label}</button>`;
            const Nav = Component.create`<nav><${Button} label="nav" /></nav>`;
            const Wrap = Component.create`<${Button} label="wrap" />`;

            Component.resetUid();
            const html = [Nav, Wrap, Nav].map(C => C.mount({}).toString()).join('');
            document.body.innerHTML = `<p>static</p>${html}<script></script>`;

            Component.resetUid();
            const nav = Nav.mount({}, document.body, true);
            const wrap = Wrap.mount({}, document.body, true);
            const last = Nav.mount({}, document.body, true);

            const navs = document.querySelectorAll('nav');
            expect(nav.el).to.be.equal(navs[0]);
            expect(wrap.el).to.be.equal(document.querySelector('body > button'));
            expect(last.el).to.be.equal(navs[1]);
            document.querySelectorAll('button').forEach(button => button.click());
            expect(clicks).to.be.equal(3);
        });

        it('must not hydrate into a container a root already hydrated through el', () => {
            // The `el` given is a wrapper: the root taken is the one hydrated inside it.
            const Main = Component.create`<div class="${({ props }) => props.name}"></div>`;

            const [htmlA, htmlB] = ['a', 'b'].map(name => Main.mount({ name }).toString());
            document.body.innerHTML = `<section>${htmlA}</section>${htmlB}`;
            const a = Main.mount({ name : 'a', el : document.querySelector('section') });
            const b = Main.mount({ name : 'b' }, document.body, true);

            expect(a.el).to.be.equal(document.querySelector('.a'));
            expect(b.el).to.be.equal(document.querySelector('.b'));
        });

        it('must hydrate a component whose root is wrapped in static markup', () => {
            const Main = Component.create`<div class="${() => 'main'}"></div>`;

            document.body.innerHTML = `<header></header><main>${Main.mount({}).toString()}</main>`;
            const main = Main.mount({}, document.body, true);

            expect(main.el).to.be.equal(document.querySelector('.main'));
        });

        it('must hydrate in order the components served wrapped in static markup', () => {
            // The container sits inside other served markup, and each root in a wrapper.
            const Main = Component.create`<div class="${({ props }) => props.name}"></div>`;

            const html = ['a', 'b'].map(name => `<section>${Main.mount({ name }).toString()}</section>`).join('');
            document.body.innerHTML = `<main ${Constants.ATTRIBUTE_ELEMENT}><article>${html}</article></main>`;
            const container = document.querySelector('article');
            const a = Main.mount({ name : 'a' }, container, true);
            const b = Main.mount({ name : 'b' }, container, true);

            expect(a.el).to.be.equal(document.querySelector('.a'));
            expect(b.el).to.be.equal(document.querySelector('.b'));
        });

        it('must hydrate an element whose tag is an expression without checking it', () => {
            // A dynamic tag is only known at render time, so the slot takes the element as is.
            const Main = Component.create`<${'section'} class="${() => 'a'}"></${'section'}>`;

            document.body.innerHTML = `<section class="a" ${Constants.ATTRIBUTE_ELEMENT}></section>`;
            Component.resetUid();
            const main = Main.mount({}, document.body, true);

            expect(main.el).to.be.equal(document.querySelector('section'));
        });

        // Hydrating into a container indexes the component's own root element, not the
        // whole container: a component's template has a single root, so everything it
        // rendered is inside that element. A stray comment beside it carrying a marker's
        // text would otherwise be indexed over the real one.
        it('must index only its own subtree when hydrating into a container', () => {
            let label = 'a';
            const Main = Component.create`<div>${() => label}</div>`;

            Component.resetUid();
            const serverHtml = Main.mount({}).toString();
            document.body.innerHTML =
                `<p>outside</p>${serverHtml}<!--${Constants.MARKER_END}-->`;

            Component.resetUid();
            const client = Main.mount({}, document.body, true);
            expect(client.el).to.be.equal(document.querySelector('div'));

            label = 'b';
            client.render();
            expect(client.el.textContent).to.be.equal('b');
            expect(document.querySelector('p')).to.exist;
        });

        // A container renders no element of its own, and the child whose element it
        // adopts has a parent, so no uid is written: the whole container is indexed.
        it('must index the adopted element when hydrating a container into a container', () => {
            let label = 'a';
            const Child = Component.create`<button>${() => label}</button>`;
            const Container = Component.create`${() => Child.mount()}`;

            Component.resetUid();
            const serverHtml = Container.mount({}).toString();
            document.body.innerHTML =
                `<p>outside</p>${serverHtml}<!--${Constants.MARKER_END}-->`;

            Component.resetUid();
            const client = Container.mount({}, document.body, true);
            expect(client.el).to.be.equal(document.querySelector('button'));
            expect(client.el).to.be.equal(client.children[0].el);

            label = 'b';
            client.children[0].render();
            expect(client.el.textContent).to.be.equal('b');
            expect(document.querySelector('p')).to.exist;
        });

        // The default mount renders to string, parses a fragment and hydrates it on a host
        // element that is still detached from the document. Element lookups must resolve
        // inside that fragment before it is appended to the live DOM.
        it('must hydrate in a detached host before being appended', () => {
            const Button = Component.create`<button>click me</button>`;
            const Main = Component.create`<div>${({ partial }) => partial`<section><${Button} /></section>`}</div>`;

            const host = document.createElement('div');
            const c = Main.mount({}, host);
            // Hydrated while detached: child element resolved inside the fragment.
            expect(c.children.length).to.be.equal(1);
            expect(c.children[0].el).to.be.equal(host.querySelector('button'));

            document.body.appendChild(host);
            expect(document.querySelector('section button')).to.be.equal(c.children[0].el);
        });

        // A keyed component wrapped in a single-component partial (form A) must recycle by
        // key exactly like the same component mounted directly (form B): the array
        // reconciler descends through the wrapping partial to resolve the key.
        it('must recycle keyed components identically via wrapping partial and direct mount', () => {
            const Todo = Component.create`<li>${({ props }) => props.text}</li>`;

            const items = [{ id : '1', text : 'A' }, { id : '2', text : 'B' }, { id : '3', text : 'C' }];
            const reordered = [
                { id : '3', text : 'C2' },
                { id : '1', text : 'A2' },
                { id : '2', text : 'B2' }
            ];

            // Form A: single-component partial wrapping one keyed component.
            // Form B: the same keyed component mounted directly.
            const makeA = Component.create`
                <ul id="list-a">${({ model, partial }) => model.items.map(item => partial`<${Todo} key="${item.id}" text="${item.text}" />`)}</ul>
            `;
            const makeB = Component.create`
                <ul id="list-b">${({ model }) => model.items.map(item => Todo.mount({ key : item.id, text : item.text }))}</ul>
            `;

            const a = makeA.mount({ model : new Model({ items }) }, document.body);
            const b = makeB.mount({ model : new Model({ items }) }, document.body);

            const aBefore = Array.from(a.el.querySelectorAll('li'));
            const bBefore = Array.from(b.el.querySelectorAll('li'));

            a.model.items = reordered;
            b.model.items = reordered;

            const aAfter = Array.from(a.el.querySelectorAll('li'));
            const bAfter = Array.from(b.el.querySelectorAll('li'));

            // Both forms recycle by key: new[0]=old[2], new[1]=old[0], new[2]=old[1].
            const recyclePattern = [2, 0, 1];
            recyclePattern.forEach((oldIdx, newIdx) => {
                expect(aAfter[newIdx]).to.be.equal(aBefore[oldIdx]);
                expect(bAfter[newIdx]).to.be.equal(bBefore[oldIdx]);
            });
            // And content converges identically.
            expect(aAfter.map(li => li.textContent.trim())).to.deep.equal(['C2', 'A2', 'B2']);
            expect(bAfter.map(li => li.textContent.trim())).to.deep.equal(['C2', 'A2', 'B2']);
        });

        it('must recycle keyed components through nested arrays of component tags', () => {
            const Row = Component.create`
                <li data-id="${({ props }) => props.id}">${({ props }) => props.text}</li>
            `;
            const List = Component.create`
                <ul>${({ model, partial }) =>
        model.groups.map(group => group.map(item =>
            partial`<${Row} key="${item.id}" id="${item.id}" text="${item.text}" />`
        ))}</ul>
            `;
            const main = List.mount({
                model : new Model({
                    groups : [
                        [{ id : 'a', text : 'A' }, { id : 'b', text : 'B' }],
                        [{ id : 'c', text : 'C' }]
                    ]
                })
            }, document.body);

            const original = Object.fromEntries(
                Array.from(main.el.children).map(el => [el.dataset.id, el])
            );

            main.model.groups = [
                [{ id : 'c', text : 'C2' }],
                [{ id : 'a', text : 'A2' }, { id : 'b', text : 'B2' }]
            ];
            main.model.groups = [
                [{ id : 'b', text : 'B3' }, { id : 'c', text : 'C3' }],
                [{ id : 'a', text : 'A3' }]
            ];

            const updated = Array.from(main.el.children);
            expect(updated.map(el => el.dataset.id)).to.deep.equal(['b', 'c', 'a']);
            expect(updated.map(el => el.textContent)).to.deep.equal(['B3', 'C3', 'A3']);
            updated.forEach(el => expect(el).to.be.equal(original[el.dataset.id]));
        });

        // Keys are matched slot-locally: each interpolation only recycles against its own
        // previous occupants. A keyed component that moves from one interpolation to another
        // is therefore recreated, not recycled, since the target interpolation has no
        // previous child with that key.
        it('must recreate keyed component across different interpolations', () => {
            const Card = Component.create`<div class="card">${({ props }) => props.label}</div>`;
            const Main = Component.create`
                <div id="test-node">
                    <div class="colA">${({ model }) => model.inA ? Card.mount({ key : 'k1', label : 'card' }) : null}</div>
                    <div class="colB">${({ model }) => model.inA ? null : Card.mount({ key : 'k1', label : 'card' })}</div>
                </div>
            `.mount({ model : new Model({ inA : true }) }, document.body);

            const cardBefore = document.querySelector('.card');
            expect(document.querySelector('.colA .card')).to.be.equal(cardBefore);
            expect(document.querySelector('.colB .card')).to.be.null;

            // Move the keyed card from column A's interpolation to column B's.
            Main.model.inA = false;

            const cardAfter = document.querySelector('.card');
            expect(document.querySelector('.colB .card')).to.be.equal(cardAfter);
            expect(document.querySelector('.colA .card')).to.be.null;
            // Slot-local key matching: a different instance is created in the other interpolation.
            expect(cardAfter).not.to.be.equal(cardBefore);
        });

        // Every partial but a component tag is a boundary, with or without markup of its
        // own: the list a transparent partial holds is its own, so its rows are recycled
        // within it and built again when they move to another one.
        it('must keep keyed components local to the transparent partial holding their list', () => {
            const Row = Component.create`<b>${({ props }) => props.text}</b>`;
            const Main = Component.create`
                <ul>${({ model, partial }) => model.groups.map(group => partial`${group.map(item =>
        partial`<${Row} key="${item.id}" text="${item.text}" />`
    )}`)}</ul>
            `.mount({
        model : new Model({ groups : [
            [{ id : 'a', text : 'A' }, { id : 'b', text : 'B' }],
            [{ id : 'c', text : 'C' }]
        ] })
    }, document.body);

            const before = Array.from(Main.el.querySelectorAll('b'));

            // Reorder within each group: the rows keep their identity.
            Main.model.groups = [
                [{ id : 'b', text : 'B2' }, { id : 'a', text : 'A2' }],
                [{ id : 'c', text : 'C2' }]
            ];

            const reordered = Array.from(Main.el.querySelectorAll('b'));
            expect(reordered.map(el => el.textContent.trim())).to.deep.equal(['B2', 'A2', 'C2']);
            expect(reordered[0]).to.be.equal(before[1]);
            expect(reordered[1]).to.be.equal(before[0]);
            expect(reordered[2]).to.be.equal(before[2]);

            // Regroup: a row that moves to another group is built again.
            Main.model.groups = [
                [{ id : 'c', text : 'C3' }],
                [{ id : 'a', text : 'A3' }, { id : 'b', text : 'B3' }]
            ];

            const regrouped = Array.from(Main.el.querySelectorAll('b'));
            expect(regrouped.map(el => el.textContent.trim())).to.deep.equal(['C3', 'A3', 'B3']);
            regrouped.forEach(el => expect(before).to.not.include(el));
            expect(Main.children).to.have.lengthOf(3);
        });

        // A list of components placed by walking it may become a list nested under a
        // transparent partial, which is a boundary: the rows are built again inside it,
        // and the slot places them between its markers.
        describe('must recreate keyed components when a list of components becomes nested under a transparent partial', () => {
            const Row = Component.create`<b>${({ props }) => props.text}</b>`;
            const rows = (partial, items) => items.map(item => partial`<${Row} key="${item.id}" text="${item.text}" />`);
            const shapes = {
                'a transparent partial' : (partial, items) => partial`${rows(partial, items)}`,
                'a list of transparent partials' : (partial, items) => [partial`${rows(partial, items)}`],
                'a transparent partial of mounted components' : (partial, items) => partial`${items.map(item => Row.mount({ key : item.id, text : item.text }))}`
            };

            Object.keys(shapes).forEach(name => {
                it(`into ${name}`, () => {
                    const wrap = shapes[name];
                    const Main = Component.create`
                        <ul>${({ model, partial }) => model.nested ? wrap(partial, model.items) : rows(partial, model.items)}</ul>
                    `.mount({
        model : new Model({ nested : false, items : [{ id : 'a', text : 'A' }, { id : 'b', text : 'B' }] })
    }, document.body);

                    const before = Array.from(Main.el.querySelectorAll('b'));

                    Main.model.set({ nested : true, items : [{ id : 'b', text : 'B2' }, { id : 'a', text : 'A2' }] });

                    const after = Array.from(Main.el.querySelectorAll('b'));
                    expect(after.map(el => el.textContent.trim())).to.deep.equal(['B2', 'A2']);
                    after.forEach(el => expect(before).to.not.include(el));
                    expect(Main.children).to.have.lengthOf(2);
                    Main.children.forEach(child => expect(Main.el.contains(child.el)).to.be.true);
                });
            });
        });

        // A child claimed from the list's pool by a slot nested under the one that
        // regenerates must stay that slot's occupant, so the next update reconciles
        // against the live child and not against the discarded candidate.
        it('must keep updating a keyed component recycled from a list into a component tag', () => {
            const Row = Component.create`<b>${({ props }) => props.text}</b>`;
            const Main = Component.create`
                <div>${({ model, partial }) => model.solo
        ? partial`<${Row} key="a" text="${model.text}" />`
        : model.items.map(item => partial`<${Row} key="${item.id}" text="${item.text}" />`)}</div>
            `.mount({
        model : new Model({ solo : false, text : 'solo', items : [{ id : 'a', text : 'A' }, { id : 'b', text : 'B' }] })
    }, document.body);

            const before = Main.el.querySelector('b');

            Main.model.solo = true;
            expect(Main.el.querySelector('b')).to.be.equal(before);

            Main.model.text = 'solo2';
            expect(Main.el.querySelector('b')).to.be.equal(before);
            expect(Main.el.textContent.trim()).to.be.equal('solo2');
            expect(Main.children).to.have.lengthOf(1);
            expect(Main.children[0].destroyed).to.not.be.true;
        });

        // A transparent partial is a boundary: a keyed component that moves into one from
        // a list is built again there, and from then on is recycled in place inside it.
        it('must recreate a keyed component that moves from a list into a transparent partial', () => {
            const Row = Component.create`<b>${({ props }) => props.text}</b>`;
            const Main = Component.create`
                <div>${({ model, partial }) => model.solo
        ? partial`${Row.mount({ key : 'a', text : model.text })}`
        : model.items.map(item => Row.mount({ key : item.id, text : item.text }))}</div>
            `.mount({
        model : new Model({ solo : false, text : 'solo', items : [{ id : 'a', text : 'A' }, { id : 'b', text : 'B' }] })
    }, document.body);

            const before = Main.el.querySelector('b');

            Main.model.solo = true;
            const solo = Main.el.querySelector('b');
            expect(solo).to.not.be.equal(before);

            Main.model.text = 'solo2';
            expect(Main.el.querySelector('b')).to.be.equal(solo);
            expect(Main.el.textContent.trim()).to.be.equal('solo2');
            expect(Main.children).to.have.lengthOf(1);
            expect(Main.children[0].destroyed).to.not.be.true;
        });

        // A partial that contributes markup of its own is a boundary: the components in
        // its interpolations belong to it, not to the list holding it, so the list
        // neither claims them nor lends it its own. The boundary holds in both
        // directions, whichever form the component was rendered in before.
        it('must recreate keyed components wrapped in markup when the list reorders', () => {
            const Row = Component.create`<span>${({ props }) => props.text}</span>`;
            const List = Component.create`
                <ul>${({ model, partial }) => model.items.map(item =>
        partial`<li><${Row} key="${item.id}" text="${item.text}" /></li>`
    )}</ul>
            `.mount({
        model : new Model({ items : [{ id : '1', text : 'A' }, { id : '2', text : 'B' }] })
    }, document.body);

            const before = Array.from(List.el.querySelectorAll('span'));

            List.model.items = [{ id : '2', text : 'B2' }, { id : '1', text : 'A2' }];

            const after = Array.from(List.el.querySelectorAll('span'));
            // The rows are local to the partial wrapping them, which is regenerated whole.
            after.forEach(el => expect(before).to.not.include(el));
            expect(after.map(el => el.textContent.trim())).to.deep.equal(['B2', 'A2']);
        });

        it('must recreate a keyed component that becomes wrapped in markup', () => {
            const Row = Component.create`<span>${({ props }) => props.text}</span>`;
            const List = Component.create`
                <ul>${({ model, partial }) => model.wrapped
        ? model.items.map(item => partial`<li><${Row} key="${item.id}" text="${item.text}" /></li>`)
        : model.items.map(item => Row.mount({ key : item.id, text : item.text }))}</ul>
            `.mount({
        model : new Model({ wrapped : false, items : [{ id : '1', text : 'A' }] })
    }, document.body);

            const before = List.el.querySelector('span');

            // Same key, same position: the list still cannot claim it into the markup.
            List.model.wrapped = true;

            expect(List.el.querySelector('span')).to.not.be.equal(before);
        });

        // Events on slotted content (passed through renderChildren) are delegated on the
        // owner component that provides the content, and keep working after that owner
        // re-renders.
        it('must keep slotted (renderChildren) events working after a parent re-render', () => {
            let clicks = 0;
            const Panel = Component.create`<div class="panel">${({ props }) => props.renderChildren()}</div>`;
            const Main = Component.create`
                <div id="test-node">
                    <span>${({ model }) => model.label}</span>
                    <${Panel}>
                        <button onClick=${() => clicks++}>click me</button>
                    </${Panel}>
                </div>
            `.mount({ model : new Model({ label : 'before' }) }, document.body);

            document.querySelector('button').dispatchEvent(new MouseEvent('click', { bubbles : true }));
            expect(clicks).to.be.equal(1);

            // Re-render the parent; the slotted handler must survive.
            Main.model.label = 'after';
            expect(document.querySelector('span').textContent.trim()).to.be.equal('after');

            document.querySelector('button').dispatchEvent(new MouseEvent('click', { bubbles : true }));
            expect(clicks).to.be.equal(2);
        });

        // A render places its new content through more than one traversal: the child
        // components it mounted, and the markup holding them. Each slot must come out
        // of hydration holding the node it emitted, whatever order the traversals run
        // in, so the patches that follow reach it.
        it('must resolve the refs of an appended item that wraps a child in its markup', () => {
            const Row = Component.create`<span class="row-${({ props }) => props.tone}">${({ props }) => props.label}</span>`;
            const List = Component.create`
                <ul>${({ model, partial }) => model.items.map(item => partial`<li class="item-${item}"><${Row} tone="${model.tone}" label="${item}" /></li>`)}</ul>
            `.mount({ model : new Model({ items : ['a', 'b'], tone : 'plain' }) }, document.body);

            // The items the list gains are rendered apart and placed at its end.
            List.model.items = ['a', 'b', 'c', 'd'];
            // Patching is what reads the refs back: the item's class and the row's.
            List.model.tone = 'bold';

            const items = Array.from(List.el.querySelectorAll('li'));
            const rows = Array.from(List.el.querySelectorAll('span'));
            expect(items.map(el => el.className)).to.deep.equal(['item-a', 'item-b', 'item-c', 'item-d']);
            expect(rows.map(el => el.className)).to.deep.equal(['row-bold', 'row-bold', 'row-bold', 'row-bold']);
        });

        it('must resolve the refs of a regenerated list whose items wrap a child', () => {
            const Row = Component.create`<span class="row-${({ props }) => props.tone}">${({ props }) => props.label}</span>`;
            const List = Component.create`
                <ul>${({ model, partial }) => model.loading ? 'loading' : model.items.map(item => partial`<li class="item-${item}"><${Row} tone="${model.tone}" label="${item}" /></li>`)}</ul>
            `.mount({ model : new Model({ loading : true, items : ['a', 'b'], tone : 'plain' }) }, document.body);

            // The slot held a plain value, so the whole list is rendered and placed at
            // once: its markup and the rows it wraps come out of the same fragment.
            List.model.loading = false;
            List.model.tone = 'bold';

            const items = Array.from(List.el.querySelectorAll('li'));
            const rows = Array.from(List.el.querySelectorAll('span'));
            expect(items.map(el => el.className)).to.deep.equal(['item-a', 'item-b']);
            expect(rows.map(el => el.className)).to.deep.equal(['row-bold', 'row-bold']);
        });

        it('must resolve the refs of the children a keyed list mounts while it reorders', () => {
            const Row = Component.create`<li class="row-${({ props }) => props.tone}">${({ props }) => props.label}</li>`;
            const List = Component.create`
                <ul>${({ model, partial }) => model.rows.map(row => partial`<${Row} key="${row.id}" tone="${model.tone}" label="${row.label}" />`)}</ul>
            `.mount({ model : new Model({ rows : [{ id : '1', label : 'A' }, { id : '2', label : 'B' }], tone : 'plain' }) }, document.body);

            const before = Array.from(List.el.querySelectorAll('li'));

            // A kept row is already standing where the walk finds it and writes no node,
            // so the fragment the refs come out of holds the mounted ones alone.
            List.model.rows = [{ id : '3', label : 'C' }, { id : '2', label : 'B' }, { id : '4', label : 'D' }, { id : '1', label : 'A' }];
            List.model.tone = 'bold';

            const rows = Array.from(List.el.querySelectorAll('li'));
            expect(rows.map(el => el.textContent.trim())).to.deep.equal(['C', 'B', 'D', 'A']);
            expect(rows.map(el => el.className)).to.deep.equal(['row-bold', 'row-bold', 'row-bold', 'row-bold']);
            expect(rows[1]).to.be.equal(before[1]);
            expect(rows[3]).to.be.equal(before[0]);
        });

        it('must resolve the refs of the elements written after an interpolation holding a child', () => {
            const Row = Component.create`<b>${({ props }) => props.label}</b>`;
            const Parent = Component.create`
                <div>${({ model }) => Row.mount({ label : model.label })}<span class="tone-${({ model }) => model.tone}"></span></div>
            `.mount({ model : new Model({ label : 'x', tone : 'plain' }) }, document.body);

            // The child's nodes stand between the two elements of the template, so the
            // one written after it must still resolve to its own node.
            Parent.model.tone = 'bold';

            expect(Parent.el.querySelector('span').className).to.be.equal('tone-bold');
            expect(Parent.el.querySelector('b').className).to.be.equal('');
        });
    });

    describe('Positional list updates', () => {
        // Every list here is one template repeated with no keys, which warns once per
        // call site; the warning itself is covered under `Development warnings`.
        let consoleWarn;

        beforeEach(() => {
            consoleWarn = console.warn;
            console.warn = () => {};
        });

        afterEach(() => {
            console.warn = consoleWarn;
        });

        const mountList = items => Component.create`
            <ul>${({ model, partial }) => model.items.map(item => partial`<li class="row">${item}</li>`)}</ul>
        `.mount({ model : new Model({ items }) }, document.body);

        it('must patch the items of a uniform list where they stand', () => {
            const list = mountList(['a', 'b', 'c']);
            const before = Array.from(document.querySelectorAll('li'));

            list.model.items = ['x', 'y', 'z'];

            const after = Array.from(document.querySelectorAll('li'));
            expect(after).to.deep.equal(before);
            expect(after.map(el => el.textContent.trim())).to.deep.equal(['x', 'y', 'z']);
        });

        it('must patch the items of a uniform list held in nested arrays where they stand', () => {
            const list = Component.create`
                <ul>${({ model, partial }) => model.groups.map(group => group.map(item => partial`<li class="row">${item}</li>`))}</ul>
            `.mount({ model : new Model({ groups : [['a', 'b'], ['c']] }) }, document.body);
            const before = Array.from(document.querySelectorAll('li'));

            list.model.groups = [['x'], ['y', 'z']];

            const after = Array.from(document.querySelectorAll('li'));
            expect(after).to.deep.equal(before);
            expect(after.map(el => el.textContent.trim())).to.deep.equal(['x', 'y', 'z']);
        });

        it('must render only what a uniform list gained', () => {
            const list = mountList(['a', 'b']);
            const before = Array.from(document.querySelectorAll('li'));

            list.model.items = ['a', 'b', 'c', 'd'];

            const after = Array.from(document.querySelectorAll('li'));
            expect(after.map(el => el.textContent.trim())).to.deep.equal(['a', 'b', 'c', 'd']);
            expect(after[0]).to.be.equal(before[0]);
            expect(after[1]).to.be.equal(before[1]);
        });

        it('must drop the nodes of the items a uniform list no longer holds', () => {
            const list = mountList(['a', 'b', 'c']);
            const before = Array.from(document.querySelectorAll('li'));

            list.model.items = ['a'];

            const after = Array.from(document.querySelectorAll('li'));
            expect(after.length).to.be.equal(1);
            expect(after[0]).to.be.equal(before[0]);
            expect(before[1].parentNode).to.be.equal(null);
            expect(before[2].parentNode).to.be.equal(null);
            // And the list keeps working afterwards.
            list.model.items = ['a', 'b'];
            expect(Array.from(document.querySelectorAll('li')).map(el => el.textContent.trim())).to.deep.equal(['a', 'b']);
        });

        it('must drop the items of a uniform list whose items start with a component tag', () => {
            const Row = Component.create`<b>${({ props }) => props.text}</b>`;
            const list = Component.create`
                <ul>${({ model, partial }) => model.items.map(item => partial`<${Row} text="${item}" /><i>${item}</i>`)}</ul>
            `.mount({ model : new Model({ items : ['a', 'b', 'c'] }) }, document.body);

            const rows = Array.from(document.querySelectorAll('b'));
            const marks = Array.from(document.querySelectorAll('i'));

            list.model.items = ['a'];

            // The first item stays where it is: the list drops the rest from where the
            // second one's component begins.
            expect(document.querySelector('b')).to.be.equal(rows[0]);
            expect(document.querySelector('i')).to.be.equal(marks[0]);
            expect(document.querySelectorAll('b').length).to.be.equal(1);
            expect(document.querySelectorAll('i').length).to.be.equal(1);
            expect(list.children.length).to.be.equal(1);
        });

        it('must keep DOM state the engine does not write', () => {
            const list = Component.create`
                <ul>${({ model, partial }) => model.items.map(item => partial`<li><input /><span>${item}</span></li>`)}</ul>
            `.mount({ model : new Model({ items : ['a', 'b'] }) }, document.body);

            // An uncontrolled value lives on the property alone: no render writes it,
            // so it survives as long as the node does.
            const input = document.querySelector('input');
            input.value = 'typed';

            list.model.items = ['A', 'b'];

            expect(document.querySelector('input')).to.be.equal(input);
            expect(input.value).to.be.equal('typed');
            expect(document.querySelector('span').textContent.trim()).to.be.equal('A');
        });

        it('must move the delegated listeners with the content', () => {
            const clicked = [];
            const list = Component.create`
                <ul>${({ model, partial }) => model.items.map(item => partial`<li><a onClick=${() => clicked.push(item)}>${item}</a></li>`)}</ul>
            `.mount({ model : new Model({ items : ['a', 'b'] }) }, document.body);

            const before = Array.from(document.querySelectorAll('a'));
            list.model.items = ['x', 'y'];

            const after = Array.from(document.querySelectorAll('a'));
            expect(after).to.deep.equal(before);
            after.forEach(link => link.click());
            expect(clicked).to.deep.equal(['x', 'y']);
        });

        it('must regenerate a shrinking list whose items start with literal text', () => {
            const list = Component.create`
                <ul>${({ model, partial }) => model.items.map(item => partial`item ${item}`)}</ul>
            `.mount({ model : new Model({ items : ['a', 'b', 'c'] }) }, document.body);

            // The first node of such an item is a text node the engine never references,
            // so there is nothing to delete from and the slot is rebuilt instead.
            list.model.items = ['a'];

            expect(document.querySelector('ul').textContent.replace(/\s+/g, ' ').trim()).to.be.equal('item a');
        });

        it('must regenerate a list that stops being one template repeated', () => {
            const list = Component.create`
                <ul>${({ model, partial }) => model.items.map(item =>
        item === 'gap' ? partial`<hr />` : partial`<li class="row">${item}</li>`
    )}</ul>
            `.mount({ model : new Model({ items : ['a', 'b'] }) }, document.body);

            list.model.items = ['a', 'gap', 'b'];

            expect(document.querySelector('ul').children.length).to.be.equal(3);
            expect(document.querySelectorAll('li').length).to.be.equal(2);
            expect(document.querySelectorAll('hr').length).to.be.equal(1);
        });

        it('must render nothing for nullish items at the head of a list', () => {
            const Item = Component.create`<li>x</li>`;
            [[[null, Item.mount()], 'x'], [[undefined, 'a'], 'a'], [[null], '']].forEach(([items, expected]) => {
                const list = Component.create`<ul>${() => items}</ul>`.mount({}, document.body);
                expect(list.el.textContent).to.be.equal(expected);
                list.destroy();
            });
        });

        it('must render nothing for an item that turns nullish at the head of a list', () => {
            const list = Component.create`
                <ul>${({ model, partial }) => model.items.map(item => item ? partial`<li class="row">${item}</li>` : null)}</ul>
            `.mount({ model : new Model({ items : ['a', 'b'] }) }, document.body);

            list.model.items = [null, 'b'];
            expect(Array.from(document.querySelectorAll('li')).map(el => el.textContent)).to.deep.equal(['b']);

            list.model.items = ['a', 'b'];
            expect(Array.from(document.querySelectorAll('li')).map(el => el.textContent)).to.deep.equal(['a', 'b']);
        });

        it('must patch the items of a uniform list where they stand when some are skipped', () => {
            const list = Component.create`
                <ul>${({ model, partial }) => model.items.map(item => item && partial`<li class="row">${item}</li>`)}</ul>
            `.mount({ model : new Model({ items : ['a', null, 'c'] }) }, document.body);
            const before = Array.from(document.querySelectorAll('li'));

            // `null` and `false` render nothing, so they take no position in the list.
            list.model.items = ['x', false, 'z'];

            const after = Array.from(document.querySelectorAll('li'));
            expect(after).to.deep.equal(before);
            expect(after.map(el => el.textContent)).to.deep.equal(['x', 'z']);

            list.model.items = ['x', 'y', 'z'];

            const grown = Array.from(document.querySelectorAll('li'));
            expect(grown.slice(0, 2)).to.deep.equal(before);
            expect(grown.map(el => el.textContent)).to.deep.equal(['x', 'y', 'z']);
        });
    });

    describe('Development warnings', () => {
        const Row = Component.create`<b class="row">${({ props }) => props.text}</b>`;
        let warnings;
        let consoleWarn;

        beforeEach(() => {
            warnings = [];
            consoleWarn = console.warn;
            console.warn = message => warnings.push(message);
        });

        afterEach(() => {
            console.warn = consoleWarn;
        });

        describe('Context', () => {
            const Theme = Symbol('theme');
            // Provides the model's values, whatever shape they have on each render.
            const Provider = Component.create`<div>${({ props }) => props.renderChildren()}</div>`.extend({
                provide() {
                    return this.props.values;
                }
            });
            const Consumer = Component.create`<span>${({ inject }) => inject(Theme).color}</span>`;

            it('must warn once per class when inject runs before the first render', () => {
                const Early = Consumer.extend({
                    onCreate() { this.color = this.inject(Theme).color; }
                });
                const Page = Component.create`
                    <main><${Provider} values="${{ [Theme] : { color : 'red' } }}"><${Early} /><${Early} /></${Provider}></main>
                `;

                Page.mount({}, document.body);

                expect(warnings.length).to.be.equal(1);
                expect(warnings[0]).to.contain('`inject` called before');
                expect(document.querySelector('span').textContent).to.be.equal('red');
            });

            it('must not warn when a root component reads a context in its template', () => {
                Consumer.mount({}, document.body);

                expect(warnings.length).to.be.equal(0);
            });

            it('must not warn when provide keeps its shape', () => {
                const Page = Component.create`
                    <main><${Provider} values="${({ model }) => ({ [Theme] : { color : model.color } })}"><${Consumer} /></${Provider}></main>
                `;

                const page = Page.mount({ model : new Model({ color : 'red' }) }, document.body);
                page.model.color = 'blue';

                expect(warnings.length).to.be.equal(0);
                expect(document.querySelector('span').textContent).to.be.equal('blue');
            });

            it('must warn once per class when provide adds or drops a key', () => {
                const Other = Symbol('other');
                // A class of its own: the warning prints once per class.
                const Changing = Provider.extend({});
                const Page = Component.create`
                    <main><${Changing} values="${({ model }) => model.values}"><${Consumer} /></${Changing}></main>
                `;

                const page = Page.mount({ model : new Model({ values : { [Theme] : { color : 'red' } } }) }, document.body);
                page.model.values = { [Other] : { size : 1 } };
                page.model.values = { [Theme] : { color : 'red' } };

                expect(warnings.length).to.be.equal(1);
                expect(warnings[0]).to.contain('changed between renders');
                expect(warnings[0]).to.contain('Symbol(other): added');
                expect(warnings[0]).to.contain('Symbol(theme): dropped');
            });

            it('must warn when provide adds or drops a property of a context', () => {
                // A class of its own: the warning prints once per class.
                const Changing = Provider.extend({});
                const Page = Component.create`
                    <main><${Changing} values="${({ model }) => model.values}"><${Consumer} /></${Changing}></main>
                `;

                const page = Page.mount({ model : new Model({ values : { [Theme] : { color : 'red' } } }) }, document.body);
                page.model.values = { [Theme] : { size : 1 } };

                expect(warnings.length).to.be.equal(1);
                expect(warnings[0]).to.contain('Symbol(theme): added size');
                expect(warnings[0]).to.contain('Symbol(theme): dropped color');
            });
        });

        it('must warn when a component in a list has no key', () => {
            Component.create`
                <ul>${({ model, partial }) => model.items.map(item => partial`<${Row} text="${item}" />`)}</ul>
            `.mount({ model : new Model({ items : ['a', 'b'] }) }, document.body);

            expect(warnings.length).to.be.equal(1);
            expect(warnings[0]).to.contain('Component in a list without a key');
        });

        it('must not warn for a list of markup, which keeps no identity to declare', () => {
            Component.create`
                <ul>${({ model, partial }) => model.items.map(item => partial`<li>${item}</li>`)}</ul>
            `.mount({ model : new Model({ items : ['a', 'b'] }) }, document.body);

            expect(warnings.length).to.be.equal(0);
        });

        it('must warn when the key of a list item sits under markup', () => {
            Component.create`
                <ul>${({ model, partial }) => model.items.map(item =>
        partial`<span><${Row} key="${item}" text="${item}" /></span>`)}</ul>
            `.mount({ model : new Model({ items : ['a', 'b'] }) }, document.body);

            expect(warnings.length).to.be.equal(1);
            expect(warnings[0]).to.contain('Key inside a partial in a list item');
        });

        it('must warn when the key of a list item sits inside a transparent partial', () => {
            Component.create`
                <ul>${({ model, partial }) => model.items.map(item =>
        partial`${Row.mount({ key : item, text : item })}`)}</ul>
            `.mount({ model : new Model({ items : ['a', 'b'] }) }, document.body);

            expect(warnings.length).to.be.equal(1);
            expect(warnings[0]).to.contain('Key inside a partial in a list item');
        });

        it('must not warn for a keyed list nested inside a list item', () => {
            Component.create`
                <div>${({ model, partial }) => model.sections.map(section =>
        partial`<section>${section.map(item => partial`<${Row} key="${item}" text="${item}" />`)}</section>`)}</div>
            `.mount({ model : new Model({ sections : [['a', 'b'], ['c']] }) }, document.body);

            Component.create`
                <div>${({ model, partial }) => model.sections.map(section =>
        partial`${section.map(item => partial`<${Row} key="${item}" text="${item}" />`)}`)}</div>
            `.mount({ model : new Model({ sections : [['a', 'b'], ['c']] }) }, document.body);

            expect(warnings).to.be.empty;
        });

        it('must check the keys of a list held in nested arrays as one list', () => {
            Component.create`
                <ul>${({ model, partial }) => model.groups.map(group => group.map(item =>
        partial`<${Row} key="${item}" text="${item}" />`))}</ul>
            `.mount({ model : new Model({ groups : [['a', 'b'], ['c']] }) }, document.body);

            expect(warnings).to.be.empty;

            Component.create`
                <ul>${({ model, partial }) => model.groups.map(group => group.map(item =>
        partial`<${Row} text="${item}" />`))}</ul>
            `.mount({ model : new Model({ groups : [['a', 'b'], ['c']] }) }, document.body);

            Component.create`
                <ul>${({ model, partial }) => model.groups.map(group => group.map(item =>
        partial`<${Row} key="${item}" text="${item}" />`))}</ul>
            `.mount({ model : new Model({ groups : [['a', 'b'], ['a']] }) }, document.body);

            expect(warnings.length).to.be.equal(2);
            expect(warnings[0]).to.contain('Component in a list without a key');
            expect(warnings[1]).to.contain('Duplicate key "a" in a list');
        });

        it('must warn when two list items share a key', () => {
            Component.create`
                <ul>${({ model, partial }) => model.items.map(item =>
        partial`<${Row} key="dup" text="${item}" />`)}</ul>
            `.mount({ model : new Model({ items : ['a', 'b'] }) }, document.body);

            expect(warnings.length).to.be.equal(1);
            expect(warnings[0]).to.contain('Duplicate key "dup" in a list');
        });

        it('must not warn for keyed component items, nor for plain values', () => {
            Component.create`
                <ul>${({ model, partial }) => model.items.map(item =>
        partial`<${Row} key="${item}" text="${item}" />`)}</ul>
            `.mount({ model : new Model({ items : ['a', 'b'] }) }, document.body);

            Component.create`
                <ul>${({ model }) => model.items}</ul>
            `.mount({ model : new Model({ items : ['a', 'b'] }) }, document.body);

            expect(warnings).to.be.empty;
        });

        it('must warn once per call site, not on every render', () => {
            const c = Component.create`
                <ul>${({ model, partial }) => model.items.map(item => partial`<${Row} text="${item}" />`)}</ul>
            `.mount({ model : new Model({ items : ['a', 'b'] }) }, document.body);

            c.model.items = ['c', 'd'];
            c.model.items = ['e', 'f'];

            expect(warnings.length).to.be.equal(1);
        });

        it('must point at a value-style list without rendering it', () => {
            const c = Component.create(function() {
                return this.html`<ul>${this.model.items.map(item => this.html`<${Row} text="${item}" />`)}</ul>`;
            }).mount({ model : new Model({ items : ['a', 'b'] }) }, document.body);

            c.model.items = ['c', 'd'];

            expect(warnings.length).to.be.equal(1);
            expect(warnings[0]).to.contain('Component in a list without a key');
            expect(warnings[0]).to.contain('<ul>${...}</ul>');
            expect(warnings[0]).to.not.contain(Constants.ATTRIBUTE_ELEMENT);
            expect(Array.from(document.querySelectorAll('.row'), el => el.textContent)).to.be.deep.equal(['c', 'd']);
        });

        it('must warn when an attribute name holds an interpolation', () => {
            Component.create`<div data-${() => 'x'}="1"></div>`.mount({}, document.body);

            expect(warnings.length).to.be.equal(1);
            expect(warnings[0]).to.contain('Unsupported interpolation in an attribute');
            expect(warnings[0]).to.contain('Template source');
        });

        it('must warn when an unquoted value mixes literal text and an interpolation', () => {
            Component.create`<a href=x${() => 'y'}>l</a>`.mount({}, document.body);

            expect(warnings.length).to.be.equal(1);
            expect(warnings[0]).to.contain('Unsupported interpolation in an attribute');
        });

        it('must not warn for pure forms and quoted mixed values', () => {
            Component.create`<div class="a ${() => 'b'}" title="${() => 't'}" data-s="z" onClick=${() => {}}></div>`
                .mount({}, document.body);

            expect(warnings).to.be.empty;
        });

        it('must warn once per call site for an unsupported attribute, not on every render', () => {
            const c = Component.create`<div data-${() => 'x'}="1" title="${({ model }) => model.t}"></div>`
                .mount({ model : new Model({ t : 'a' }) }, document.body);

            c.model.t = 'b';
            c.model.t = 'c';

            expect(warnings.length).to.be.equal(1);
        });

        it('must warn for an unsupported component tag attribute', () => {
            const Child = Component.create`<span>x</span>`;
            Component.create`<div><${Child} data-${() => 'x'}="1" /></div>`.mount({}, document.body);

            expect(warnings.length).to.be.equal(1);
            expect(warnings[0]).to.contain('Unsupported interpolation in an attribute');
        });

        it('must omit the source block for a warning inside slotted content', () => {
            const Child = Component.create`<div>${({ props }) => props.renderChildren()}</div>`;
            Component.create`<div><${Child}><a href=x${() => 'y'}>l</a></${Child}></div>`.mount({}, document.body);

            // A component tag's inner skeleton is parsed without the template source,
            // so the warning prints without the source block.
            expect(warnings.length).to.be.equal(1);
            expect(warnings[0]).to.contain('Unsupported interpolation in an attribute');
            expect(warnings[0]).to.not.contain('Template source');
        });

        it('must warn once per call site for safe HTML holding markup rendered by Rasti', () => {
            // An element rendered by Rasti, with no interpolation and so no markers.
            const rendered = Component.create`<i class="${() => 'x'}"></i>`.mount().toString();
            const c = Component.create`<div>${({ model }) => Component.markAsSafeHTML(rendered + model.t)}</div>`
                .mount({ model : new Model({ t : 'a' }) }, document.body);

            c.model.t = 'b';

            expect(warnings.length).to.be.equal(1);
            expect(warnings[0]).to.contain('Rasti markup in safe HTML');
        });

        it('must report a hydration mismatch for safe HTML holding the markers of a render', () => {
            const rendered = Row.mount({ text : 'a' }).toString();
            const Main = Component.create`<div>${() => Component.markAsSafeHTML(rendered)}<p>${() => 'b'}</p></div>`;

            expect(() => Main.mount({}, document.body)).to.throw(/Hydration mismatch/);
            expect(warnings.length).to.be.equal(1);
        });

        it('must not warn for safe HTML holding plain markup', () => {
            Component.create`<div>${() => Component.markAsSafeHTML('<b class="x">data-rst <!-- note --></b>')}</div>`
                .mount({}, document.body);

            expect(warnings).to.be.empty;
        });
    });
});
