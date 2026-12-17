import { expect } from 'chai';
import parseTemplate from '../src/core/parseTemplate.js';
import LiteralDescriptor from '../src/core/LiteralDescriptor.js';
import ElementDescriptor from '../src/core/ElementDescriptor.js';
import InterpolationDescriptor from '../src/core/InterpolationDescriptor.js';
import ComponentDescriptor from '../src/core/ComponentDescriptor.js';
import Attribute from '../src/core/Attribute.js';
import ExpressionDescriptor from '../src/core/ExpressionDescriptor.js';

// Capture a real tagged-template `strings` array (frozen, stable identity per
// call site) alongside its expressions.
const tag = (strings, ...expressions) => ({ strings, expressions });

// Stand-in for a component class plus the injected predicate, so parsing can
// detect component tags without importing Component.
const makeComponent = () => {
    const Comp = function() {};
    Comp.isStubComponent = true;
    return Comp;
};
const isComponentClass = x => !!(x && x.isStubComponent);

// Assert a parsed key or value: a number expects a reference to that expression,
// anything else a literal parsed from the template.
const expectPart = (part, expected) => {
    if (typeof expected === 'number') {
        expect(part).to.be.instanceOf(ExpressionDescriptor);
        expect(part.index).to.equal(expected);
        return;
    }
    expect(part).to.equal(expected);
};

// Assert an Attribute's key/value (expression or literal) and quoted flag.
const expectAttr = (attr, key, value, quoted) => {
    expect(attr).to.be.instanceOf(Attribute);
    expectPart(attr.key, key);
    expectPart(attr.value, value);
    if (typeof quoted !== 'undefined') expect(attr.quoted).to.equal(quoted);
};

// The skeleton keeps a single list, so the dynamic parts of a given kind are read
// back by filtering it. `ComponentDescriptor` extends `InterpolationDescriptor`, so
// interpolations include component tags.
const dynamicParts = (parts, Descriptor) => parts.filter(part => part instanceof Descriptor);
const elementsOf = parts => dynamicParts(parts, ElementDescriptor);
const interpolationsOf = parts => dynamicParts(parts, InterpolationDescriptor);

describe('parseTemplate', () => {
    describe('skeleton shape', () => {
        it('must split a template into typed parts', () => {
            const { strings, expressions } = tag`<div class=${'a'}>${'b'}</div>`;
            const { parts } = parseTemplate(strings, expressions);

            expect(parts).to.have.lengthOf(5);
            expect(parts[0]).to.be.instanceOf(LiteralDescriptor);
            expect(parts[0].value).to.equal('<div ');
            expect(parts[1]).to.be.instanceOf(ElementDescriptor);
            expect(parts[2]).to.be.instanceOf(LiteralDescriptor);
            expect(parts[2].value).to.equal('>');
            expect(parts[3]).to.be.instanceOf(InterpolationDescriptor);
            expect(parts[4]).to.be.instanceOf(LiteralDescriptor);
            expect(parts[4].value).to.equal('</div>');
        });

        it('must keep a dynamic tag name as an expression part', () => {
            const { strings, expressions } = tag`<${'section'}>${'a'}</${'section'}>`;
            const { parts } = parseTemplate(strings, expressions);

            // The tag names are parts of their own, and the element still gets a
            // descriptor, since the root always does.
            expect(elementsOf(parts)).to.have.lengthOf(1);
            expect(parts[0]).to.be.instanceOf(LiteralDescriptor);
            expect(parts[0].value).to.equal('<');
            expect(parts[1]).to.be.instanceOf(ExpressionDescriptor);
            expect(parts[1].index).to.equal(0);
            expect(parts[parts.length - 2]).to.be.instanceOf(ExpressionDescriptor);
            expect(parts[parts.length - 2].index).to.equal(2);
        });

        it('must store expression indices, not values, in descriptors', () => {
            const { strings, expressions } = tag`<div class=${'a'}>${'b'}</div>`;
            const { parts } = parseTemplate(strings, expressions);

            expect(parts[1].attributes).to.have.lengthOf(1);
            expectAttr(parts[1].attributes[0], 'class', 0, false);

            expect(parts[3].index).to.equal(1);
        });

        it('must give the root element a descriptor even when otherwise static', () => {
            const { strings, expressions } = tag`<div>hello</div>`;
            const { parts } = parseTemplate(strings, expressions);

            // The first (root) element always gets a descriptor so it can be
            // adopted as a component's element and located on hydration.
            expect(parts).to.have.lengthOf(3);
            expect(parts[1]).to.be.instanceOf(ElementDescriptor);
            expect(parts[1].attributes).to.be.empty;
            expect(interpolationsOf(parts)).to.be.empty;
        });

        it('must give an element naming a handler method a descriptor', () => {
            const { strings, expressions } = tag`<div><button onClick="save">x</button><i title="t">y</i></div>`;
            const { parts } = parseTemplate(strings, expressions);

            // The root and the button: a literal handler name still has to be
            // registered, while the static <i> stays literal markup.
            const elements = elementsOf(parts);
            expect(elements).to.have.lengthOf(2);
            expect(elements[1].attributes).to.have.lengthOf(1);
            expectAttr(elements[1].attributes[0], 'onClick', 'save', true);
        });

        it('must read a custom element name with dashes as the tag name', () => {
            const { strings, expressions } = tag`<sl-card heading="${'h'}"><sl-button variant="${'v'}">x</sl-button></sl-card>`;
            const { parts, singleRoot } = parseTemplate(strings, expressions);

            const elements = elementsOf(parts);
            expect(elements.map(element => element.tag)).to.deep.equal(['sl-card', 'sl-button']);
            expectAttr(elements[1].attributes[0], 'variant', 1, true);
            expect(singleRoot).to.be.true;
        });

        it('must leave the markup and expressions inside a comment inert', () => {
            const Comp = makeComponent();
            const { strings, expressions } = tag`<!-- <p class="${'a'}" onClick=${() => {}}>${'b'}</p> <${Comp} /> --><div title="<!-- ${'c'} -->">${'d'}</div>`;
            const { parts } = parseTemplate(strings, expressions, isComponentClass);

            // Only the element after the comment is parsed, as the first one, and only
            // the expressions outside the comment are referenced.
            const elements = elementsOf(parts);
            expect(elements).to.have.lengthOf(1);
            expect(elements[0].isFirst).to.be.true;
            const { value } = elements[0].attributes[0];
            expectPart(value[0], '<!-- ');
            expectPart(value[1], 4);
            expectPart(value[2], ' -->');
            expect(interpolationsOf(parts).map(interpolation => interpolation.index)).to.deep.equal([5]);
            expect(dynamicParts(parts, ComponentDescriptor)).to.be.empty;
        });
    });

    describe('template structure', () => {
        // `singleRoot` is the fact a component checks before adopting a partial as
        // its root. Asserted on the parsed skeleton, with no component involved.
        const singleRootOf = ({ strings, expressions }) =>
            parseTemplate(strings, expressions, isComponentClass).singleRoot;

        it('must report a single root element', () => {
            expect(singleRootOf(tag`<div>a</div>`)).to.be.true;
            expect(singleRootOf(tag`<div><span>a</span></div>`)).to.be.true;
            expect(singleRootOf(tag`<div class=${'a'}>${'b'}</div>`)).to.be.true;
            expect(singleRootOf(tag`<div><${makeComponent()} /></div>`)).to.be.true;
            expect(singleRootOf(tag`<div>  </div>  `)).to.be.true;
        });

        it('must count a void or self-closed root as complete', () => {
            expect(singleRootOf(tag`<input>`)).to.be.true;
            expect(singleRootOf(tag`<img/>`)).to.be.true;
            expect(singleRootOf(tag`<div><br></div>`)).to.be.true;
            expect(singleRootOf(tag`<svg><circle r="${1}"/></svg>`)).to.be.true;
        });

        it('must report siblings of the root element', () => {
            // A repeated tag is the case a root-and-closing-tag match cannot tell
            // from a single root, since the pair spans both elements.
            expect(singleRootOf(tag`<div></div><div></div>`)).to.be.false;
            expect(singleRootOf(tag`<div></div><span></span>`)).to.be.false;
            expect(singleRootOf(tag`text <div></div>`)).to.be.false;
            expect(singleRootOf(tag`<div></div> tail`)).to.be.false;
            expect(singleRootOf(tag`${'a'}<div></div>`)).to.be.false;
            expect(singleRootOf(tag`<div></div>${'a'}`)).to.be.false;
        });

        it('must report a template with no root element', () => {
            expect(singleRootOf(tag`hello`)).to.be.false;
            expect(singleRootOf(tag`${'a'}`)).to.be.false;
            expect(singleRootOf(tag`${'a'}${'b'}`)).to.be.false;
            expect(singleRootOf(tag`<${makeComponent()} />`)).to.be.false;
        });

        it('must not report a second node it cannot see', () => {
            // The closing tags HTML fills in leave the walk inside the root, so the
            // answer is conservative rather than wrong: these all have a single root.
            expect(singleRootOf(tag`<ul><li>a<li>b</ul>`)).to.be.true;
            expect(singleRootOf(tag`<table><tr><td>a<td>b</table>`)).to.be.true;
            expect(singleRootOf(tag`<p>one<p>two`)).to.be.true;
            // Unclosed markup, closed by the parser at the end of the root.
            expect(singleRootOf(tag`<div>a`)).to.be.true;
            // A closing tag with nothing open is dropped by the parser too.
            expect(singleRootOf(tag`</div><div></div>`)).to.be.true;
        });

        it('must read structure through comments and quoted attribute values', () => {
            // Tags written inside a comment are not markup.
            expect(singleRootOf(tag`<div><!-- <span> --></div>`)).to.be.true;
            // A comment beside the root is a node of its own.
            expect(singleRootOf(tag`<!-- x --><div></div>`)).to.be.false;
            // A quoted value holding `>` does not end the tag.
            expect(singleRootOf(tag`<div title="x > y"></div>`)).to.be.true;
            expect(singleRootOf(tag`<div data-json='{"a":1}'></div>`)).to.be.true;
        });

        it('must not read markup inside verbatim elements', () => {
            // A tag written inside one is text, so it neither opens nor closes a level.
            expect(singleRootOf(tag`<pre><div></pre><pre></pre>`)).to.be.false;
            expect(singleRootOf(tag`<script>if (a</div>) {}</script>`)).to.be.true;
        });

        it('must accept a dynamic tag name as the root element', () => {
            expect(singleRootOf(tag`<${'section'}>${'a'}</${'section'}>`)).to.be.true;
            expect(singleRootOf(tag`<${'img'} />`)).to.be.true;
        });
    });

    describe('text elements', () => {
        const parse = ({ strings, expressions }) => () => parseTemplate(strings, expressions, isComponentClass);

        it('must throw on an interpolation inside a textarea or a script', () => {
            expect(parse(tag`<div><textarea>${'a'}</textarea></div>`)).to.throw(/Interpolation inside a <textarea>/);
            expect(parse(tag`<div><TEXTAREA>a ${'b'}</TEXTAREA></div>`)).to.throw(/Interpolation inside a <textarea>/);
            expect(parse(tag`<div><textarea><${makeComponent()} /></textarea></div>`)).to.throw(/<textarea>/);
            expect(parse(tag`<div><script>var a = ${1};</script></div>`)).to.throw(/Interpolation inside a <script>/);
        });

        it('must point at the interpolation in the template source', () => {
            const value = () => 'a';
            expect(parse(tag`<div><textarea>${value}</textarea></div>`)).to.throw(/\^+ <-- This interpolation/);
        });

        it('must accept interpolations around a textarea or a script', () => {
            expect(parse(tag`<div><textarea value="${'a'}" name="${'b'}"></textarea>${'c'}</div>`)).not.to.throw();
            expect(parse(tag`<div><textarea>a</textarea><p>${'b'}</p></div>`)).not.to.throw();
            expect(parse(tag`<div><script>var a = 1;</script>${'b'}</div>`)).not.to.throw();
            expect(parse(tag`<div><!-- <textarea>${'a'}</textarea> --></div>`)).not.to.throw();
        });

        it('must throw on an interpolation inside a style or a title, in SVG too', () => {
            expect(parse(tag`<div><style>.a { color: ${'red'}; }</style></div>`)).to.throw(/Interpolation inside a <style>/);
            expect(parse(tag`<head><title>${'a'}</title></head>`)).to.throw(/Interpolation inside a <title>/);
            expect(parse(tag`<svg><style>.a { fill: ${'red'}; }</style></svg>`)).to.throw(/Interpolation inside a <style>/);
            expect(parse(tag`<circle><TITLE>a ${'b'}</TITLE></circle>`)).to.throw(/Interpolation inside a <title>/);
        });

        it('must accept interpolations around a style or a title', () => {
            expect(parse(tag`<div><title>a</title><style>.a {}</style><p>${'b'}</p></div>`)).not.to.throw();
        });
    });

    describe('attribute descriptors', () => {
        it('must parse unquoted, quoted, value-less and static attributes', () => {
            const { strings, expressions } = tag`<a href=${'/x'} title="${'t'}" hidden=${true} data-static="z"></a>`;
            const elements = elementsOf(parseTemplate(strings, expressions).parts);

            expect(elements).to.have.lengthOf(1);
            const attributes = elements[0].attributes;
            expect(attributes).to.have.lengthOf(4);

            expectAttr(attributes[0], 'href', 0, false);
            expectAttr(attributes[1], 'title', 1, true);
            expectAttr(attributes[2], 'hidden', 2, false);
            expectAttr(attributes[3], 'data-static', 'z', true);
        });

        it('must parse a value-less placeholder attribute (object spread / boolean)', () => {
            const { strings, expressions } = tag`<input ${{ type : 'text' }}/>`;
            const elements = elementsOf(parseTemplate(strings, expressions).parts);

            expect(elements[0].attributes).to.have.lengthOf(1);
            expectAttr(elements[0].attributes[0], 0, undefined, false);
        });

        it('must keep a placeholder for an expression that is undefined at parse time', () => {
            const { strings, expressions } = tag`<a title="${undefined}">${undefined}</a>`;
            const { parts } = parseTemplate(strings, expressions);

            expectAttr(elementsOf(parts)[0].attributes[0], 'title', 0, true);
            expect(interpolationsOf(parts)).to.have.lengthOf(1);
        });

        it('must parse a single-quoted placeholder value and an empty quoted value', () => {
            const { strings, expressions } = tag`<a title='${'t'}' alt="">x</a>`;
            const attributes = elementsOf(parseTemplate(strings, expressions).parts)[0].attributes;

            expect(attributes).to.have.lengthOf(2);
            expectAttr(attributes[0], 'title', 0, true);
            expectAttr(attributes[1], 'alt', '', true);
        });

        it('must parse literal values holding the other quote, `>` and JSON', () => {
            const { strings, expressions } = tag`<div data-json='{"a":1}' title="x > y" alt="say 'hi'" aria-label='say "hi"' dynamic="${'d'}">t</div>`;
            const attributes = elementsOf(parseTemplate(strings, expressions).parts)[0].attributes;

            expect(attributes).to.have.lengthOf(5);
            expectAttr(attributes[0], 'data-json', '{"a":1}', true);
            expectAttr(attributes[1], 'title', 'x > y', true);
            expectAttr(attributes[2], 'alt', 'say \'hi\'', true);
            expectAttr(attributes[3], 'aria-label', 'say "hi"', true);
            expectAttr(attributes[4], 'dynamic', 0, true);
        });

        it('must read a name with a colon or other punctuation as one attribute', () => {
            const { strings, expressions } = tag`<use xlink:href="#icon" xml:lang="en" @click="go" :class="a" x-on:click="b" class="${'c'}"></use>`;
            const attributes = elementsOf(parseTemplate(strings, expressions).parts)[0].attributes;

            expect(attributes).to.have.lengthOf(6);
            expectAttr(attributes[0], 'xlink:href', '#icon', true);
            expectAttr(attributes[1], 'xml:lang', 'en', true);
            expectAttr(attributes[2], '@click', 'go', true);
            expectAttr(attributes[3], ':class', 'a', true);
            expectAttr(attributes[4], 'x-on:click', 'b', true);
            expectAttr(attributes[5], 'class', 0, true);
        });

        it('must parse root element literals holding `>` when it has no dynamic attributes', () => {
            const { strings, expressions } = tag`<div title="x > y">t</div>`;
            const attributes = elementsOf(parseTemplate(strings, expressions).parts)[0].attributes;

            expect(attributes).to.have.lengthOf(1);
            expectAttr(attributes[0], 'title', 'x > y', true);
        });

        it('must split a quoted mixed value into literal and expression parts', () => {
            const { strings, expressions } = tag`<a href="/s?a=1&b=${2}&c=${3}">x</a>`;
            const attributes = elementsOf(parseTemplate(strings, expressions).parts)[0].attributes;

            expect(attributes).to.have.lengthOf(1);
            expect(attributes[0].quoted).to.equal(true);
            const { value } = attributes[0];
            expect(value).to.be.an('array').with.lengthOf(4);
            expectPart(value[0], '/s?a=1&b=');
            expectPart(value[1], 0);
            expectPart(value[2], '&c=');
            expectPart(value[3], 1);
        });

        it('must drop empty literal parts of a mixed value', () => {
            const { strings, expressions } = tag`<a class="${'a'}${'b'}">x</a>`;
            const { value } = elementsOf(parseTemplate(strings, expressions).parts)[0].attributes[0];

            expect(value).to.be.an('array').with.lengthOf(2);
            expectPart(value[0], 0);
            expectPart(value[1], 1);
        });

        it('must not split an unquoted literal holding a placeholder', () => {
            const { strings, expressions } = tag`<a href=x${'y'}>x</a>`;
            const { value, quoted } = elementsOf(parseTemplate(strings, expressions).parts)[0].attributes[0];

            // Unquoted values take a single interpolation; a trailing placeholder in
            // an unquoted literal stays opaque (and warns — see the mixed warnings).
            expect(quoted).to.equal(false);
            expect(value).to.be.a('string');
        });

        it('must record the first unresolved expression of an unsupported form', () => {
            const { strings, expressions } = tag`<a data-${'x'}="1" href=y${'z'}>l</a>`;
            const attributes = elementsOf(parseTemplate(strings, expressions).parts)[0].attributes;

            // A placeholder in a literal name, or in an unquoted literal value, marks
            // the attribute so the slot can warn on first render (dev only).
            expect(attributes[0].unsupportedIndex).to.equal(0);
            expect(attributes[1].unsupportedIndex).to.equal(1);
        });
    });

    describe('multiple dynamic regions and ordering', () => {
        it('must give every element and interpolation its own descriptor', () => {
            const { strings, expressions } = tag`<ul class=${'l'}><li>${'a'}</li><li id=${'x'}>${'b'}</li></ul>`;
            const { parts } = parseTemplate(strings, expressions);

            const elements = elementsOf(parts);
            expect(elements).to.have.lengthOf(2);
            expectAttr(elements[0].attributes[0], 'class', 0);
            expectAttr(elements[1].attributes[0], 'id', 2);

            expect(interpolationsOf(parts).map(i => i.index)).to.deep.equal([1, 3]);
        });

        it('must place component tags in document order among the other parts', () => {
            const Comp = makeComponent();
            const { strings, expressions } = tag`<div><input value=${'v'}><p>${'t'}</p><${Comp}/></div>`;
            const { parts } = parseTemplate(strings, expressions, isComponentClass);

            // Component tags are extracted before text interpolations, so `parts` is
            // what puts them back where the template wrote them.
            const interpolations = interpolationsOf(parts);
            expect(interpolations).to.have.lengthOf(2);
            expect(interpolations[0]).to.not.be.instanceOf(ComponentDescriptor);
            expect(interpolations[0].index).to.equal(1);
            expect(interpolations[1]).to.be.instanceOf(ComponentDescriptor);
        });

        it('must parse a multi-root fragment (role-agnostic, no single-root validation)', () => {
            const { strings, expressions } = tag`<span>${'a'}</span><span>${'b'}</span>`;
            const parse = () => parseTemplate(strings, expressions);

            expect(parse).to.not.throw();
            expect(interpolationsOf(parse().parts)).to.have.lengthOf(2);
        });

        it('must parse an interpolation after a literal < in text', () => {
            const { strings, expressions } = tag`<div>a < b ${'x'}</div>`;
            const { parts } = parseTemplate(strings, expressions);

            // Only a placeholder immediately after `<` or `</` reads as a dynamic
            // tag name; a lone `<` in text does not swallow the interpolations
            // after it.
            const interpolations = interpolationsOf(parts);
            expect(interpolations).to.have.lengthOf(1);
            expect(interpolations[0].index).to.equal(0);
        });

        it('must read a placeholder immediately after < as a dynamic tag name', () => {
            const { strings, expressions } = tag`<div>a <${'em'}>x</${'em'}></div>`;
            const { parts } = parseTemplate(strings, expressions);

            // `<${tag}` is a dynamic tag opening: both references stay as
            // expression parts, not interpolations.
            expect(interpolationsOf(parts)).to.have.lengthOf(0);
            expect(parts.filter(part => part instanceof ExpressionDescriptor)).to.have.lengthOf(2);
        });
    });

    describe('component tags', () => {
        it('must extract a self-closing component tag as a ComponentDescriptor', () => {
            const Comp = makeComponent();
            const { strings, expressions } = tag`<div><${Comp} className=${'x'}/></div>`;
            const { parts } = parseTemplate(strings, expressions, isComponentClass);

            // The wrapping `<div>` is the forced root element.
            expect(elementsOf(parts)).to.have.lengthOf(1);
            expect(parts).to.have.lengthOf(5);

            const desc = parts[3];
            expect(desc).to.be.instanceOf(ComponentDescriptor);
            expect(desc).to.be.instanceOf(InterpolationDescriptor);
            expect(expressions[desc.index]).to.equal(Comp);
            expect(desc.inner).to.be.null;
            expectAttr(desc.attributes[0], 'className', 1);
        });

        it('must parse inner content as a nested fragment skeleton sharing parent expressions', () => {
            const Comp = makeComponent();
            const { strings, expressions } = tag`<div><${Comp}>${'hi'}</${Comp}></div>`;
            const { parts } = parseTemplate(strings, expressions, isComponentClass);

            const desc = interpolationsOf(parts)[0];
            expect(desc).to.be.instanceOf(ComponentDescriptor);
            const inner = interpolationsOf(desc.inner.parts);
            expect(inner).to.have.lengthOf(1);
            expect(inner[0].index).to.equal(1);
        });

        it('must parse a lone component tag as a single-part container skeleton', () => {
            const Comp = makeComponent();
            const { strings, expressions } = tag`<${Comp} className=${'ok'}/>`;
            const { parts } = parseTemplate(strings, expressions, isComponentClass);

            expect(parts).to.have.lengthOf(1);
            expect(parts[0]).to.be.instanceOf(ComponentDescriptor);
        });

        it('must parse nested component tags inside inner content', () => {
            const Outer = makeComponent();
            const Inner = makeComponent();
            const { strings, expressions } = tag`<div><${Outer}><${Inner}/></${Outer}></div>`;
            const { parts } = parseTemplate(strings, expressions, isComponentClass);

            const outer = interpolationsOf(parts)[0];
            expect(outer).to.be.instanceOf(ComponentDescriptor);
            const inner = interpolationsOf(outer.inner.parts);
            expect(inner).to.have.lengthOf(1);
            expect(inner[0]).to.be.instanceOf(ComponentDescriptor);
        });

        it('must expand a self-closing component tag whose quoted attributes hold `>` and quotes', () => {
            const Comp = makeComponent();
            const { strings, expressions } = tag`<div><${Comp} title="a > b" alt='say "hi"'/></div>`;
            const { parts } = parseTemplate(strings, expressions, isComponentClass);

            const desc = interpolationsOf(parts)[0];
            expect(desc).to.be.instanceOf(ComponentDescriptor);
            expectAttr(desc.attributes[0], 'title', 'a > b', true);
            expectAttr(desc.attributes[1], 'alt', 'say "hi"', true);
        });

        it('must expand a non-void component tag whose quoted attribute holds `>`', () => {
            const Comp = makeComponent();
            const { strings, expressions } = tag`<div><${Comp} title="a > b">${'hi'}</${Comp}></div>`;
            const { parts } = parseTemplate(strings, expressions, isComponentClass);

            const desc = interpolationsOf(parts)[0];
            expect(desc).to.be.instanceOf(ComponentDescriptor);
            expectAttr(desc.attributes[0], 'title', 'a > b', true);
            expect(interpolationsOf(desc.inner.parts)).to.have.lengthOf(1);
        });

        it('must coalesce open and close tag references to a single descriptor', () => {
            const Comp = makeComponent();
            const { strings, expressions } = tag`<${Comp}>${'a'}</${Comp}>`;
            const { parts } = parseTemplate(strings, expressions, isComponentClass);

            const interpolations = interpolationsOf(parts);
            expect(interpolations).to.have.lengthOf(1);
            expect(interpolations[0]).to.be.instanceOf(ComponentDescriptor);
            expect(expressions[interpolations[0].index]).to.equal(Comp);
        });

        it('must keep each repeated tag of the same class on its own expression', () => {
            const Comp = makeComponent();
            const { strings, expressions } = tag`<div><${Comp} a=${'x'}/><${Comp} b=${'y'}/></div>`;
            const { parts } = parseTemplate(strings, expressions, isComponentClass);

            const interpolations = interpolationsOf(parts);
            expect(interpolations).to.have.lengthOf(2);
            interpolations.forEach(desc => expect(desc).to.be.instanceOf(ComponentDescriptor));
            expect(interpolations[0].index).to.equal(0);
            expect(interpolations[1].index).to.equal(2);
            expectAttr(interpolations[0].attributes[0], 'a', 1);
            expectAttr(interpolations[1].attributes[0], 'b', 3);
        });

        it('must pair repeated non-void tags of the same class with their own closings', () => {
            const Comp = makeComponent();
            const { strings, expressions } = tag`<div><${Comp}>${'a'}</${Comp}><${Comp}>${'b'}</${Comp}></div>`;
            const { parts } = parseTemplate(strings, expressions, isComponentClass);

            const interpolations = interpolationsOf(parts);
            expect(interpolations).to.have.lengthOf(2);
            expect(interpolationsOf(interpolations[0].inner.parts)[0].index).to.equal(1);
            expect(interpolationsOf(interpolations[1].inner.parts)[0].index).to.equal(4);
        });

        it('must pair nested tags of the same class by depth', () => {
            const Comp = makeComponent();
            const { strings, expressions } = tag`<${Comp}><${Comp}>${'a'}</${Comp}></${Comp}>`;
            const { parts } = parseTemplate(strings, expressions, isComponentClass);

            const outer = interpolationsOf(parts);
            expect(outer).to.have.lengthOf(1);
            expect(outer[0]).to.be.instanceOf(ComponentDescriptor);
            expect(outer[0].index).to.equal(0);

            const inner = interpolationsOf(outer[0].inner.parts);
            expect(inner).to.have.lengthOf(1);
            expect(inner[0]).to.be.instanceOf(ComponentDescriptor);
            expect(inner[0].index).to.equal(1);
            expect(interpolationsOf(inner[0].inner.parts)[0].index).to.equal(2);
        });

        it('must pair tags of the same class nested through another class', () => {
            const A = makeComponent();
            const B = makeComponent();
            const { strings, expressions } = tag`<${A}><${B}><${A}>${'a'}</${A}></${B}></${A}>`;
            const { parts } = parseTemplate(strings, expressions, isComponentClass);

            const outer = interpolationsOf(parts);
            expect(outer).to.have.lengthOf(1);
            expect(expressions[outer[0].index]).to.equal(A);

            const middle = interpolationsOf(outer[0].inner.parts);
            expect(middle).to.have.lengthOf(1);
            expect(expressions[middle[0].index]).to.equal(B);

            const inner = interpolationsOf(middle[0].inner.parts);
            expect(inner).to.have.lengthOf(1);
            expect(inner[0]).to.be.instanceOf(ComponentDescriptor);
            expect(expressions[inner[0].index]).to.equal(A);
            expect(interpolationsOf(inner[0].inner.parts)[0].index).to.equal(3);
        });

        it('must not pair a closing tag of a different class', () => {
            const A = makeComponent();
            const B = makeComponent();
            const { strings, expressions } = tag`<div><${A}>${'a'}</${B}></div>`;
            const { parts } = parseTemplate(strings, expressions, isComponentClass);

            interpolationsOf(parts).forEach(desc => expect(desc).to.not.be.instanceOf(ComponentDescriptor));
        });
    });

    describe('indentation', () => {
        // The static markup of a skeleton's parts, with each dynamic part (the root
        // element's descriptor included) as `·`.
        const markupOfParts = parts => parts
            .map(part => part instanceof LiteralDescriptor ? part.value : '·')
            .join('');
        const markupOf = ({ strings, expressions }) =>
            markupOfParts(parseTemplate(strings, expressions, isComponentClass).parts);

        it('must remove indentation as first or last child', () => {
            expect(markupOf(tag`<div>\n    <span>a</span>\n    <span>b</span>\n</div>`))
                .to.equal('<div ·><span>a</span>\n    <span>b</span></div>');
            expect(markupOf(tag`<ul>\n    ${'a'}\n</ul>`)).to.equal('<ul ·>·</ul>');
            expect(markupOf(tag`<div>\n    <!-- a -->\n</div>`)).to.equal('<div ·><!-- a --></div>');
            expect(markupOf(tag`<div>\n</div>`)).to.equal('<div ·></div>');
        });

        it('must keep whitespace between siblings, without a line break or around text', () => {
            expect(markupOf(tag`<p><b>a</b>\n<b>b</b></p>`)).to.equal('<p ·><b>a</b>\n<b>b</b></p>');
            expect(markupOf(tag`<p> ${'a'} </p>`)).to.equal('<p ·> · </p>');
            expect(markupOf(tag`<p>\n    Hello\n</p>`)).to.equal('<p ·>\n    Hello\n</p>');
            expect(markupOf(tag`<p>\n    ${'a'} b\n</p>`)).to.equal('<p ·>· b\n</p>');
        });

        it('must keep the content of verbatim elements', () => {
            expect(markupOf(tag`<pre>\n    a\n</pre>`)).to.equal('<pre ·>\n    a\n</pre>');
            expect(markupOf(tag`<pre>\n    ${'a'}\n</pre>`)).to.equal('<pre ·>\n    ·\n</pre>');
            expect(markupOf(tag`<textarea>\n    a\n</textarea>`)).to.equal('<textarea ·>\n    a\n</textarea>');
            expect(markupOf(tag`<div>\n    <pre>\n    <b>a</b>\n    </pre>\n</div>`))
                .to.equal('<div ·><pre>\n    <b>a</b>\n    </pre></div>');
        });

        it('must not read markup inside attribute values', () => {
            const { strings, expressions } = tag`<div title="a>\n    <b">\n    <i></i>\n</div>`;
            const { parts } = parseTemplate(strings, expressions);

            expect(markupOfParts(parts)).to.equal('<div ·><i></i></div>');
            expectAttr(elementsOf(parts)[0].attributes[0], 'title', 'a>\n    <b');
        });

        it('must remove indentation inside component tags', () => {
            const A = makeComponent();
            const { strings, expressions } = tag`<div>\n    <${A}>\n        <b>a</b>\n    </${A}>\n</div>`;
            const { parts } = parseTemplate(strings, expressions, isComponentClass);
            const [component] = interpolationsOf(parts);

            expect(markupOfParts(parts)).to.equal('<div ·>·</div>');
            expect(markupOfParts(component.inner.parts)).to.equal('<b ·>a</b>');
        });
    });

    it('must return fresh skeleton data on each call (no caching here)', () => {
        const { strings, expressions } = tag`<div>${'a'}</div>`;
        expect(parseTemplate(strings, expressions)).to.not.equal(parseTemplate(strings, expressions));
    });
});
