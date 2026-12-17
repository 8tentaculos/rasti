import { expect } from 'chai';
import Partial from '../src/core/Partial.js';
import ElementSlot from '../src/core/ElementSlot.js';
import InterpolationSlot from '../src/core/InterpolationSlot.js';
import LiteralSlot from '../src/core/LiteralSlot.js';
import HydrationIndex from '../src/core/HydrationIndex.js';
import * as Constants from '../src/core/Constants.js';

// Capture a real tagged-template `strings` array plus its expressions.
const tag = (strings, ...expressions) => ({ strings, expressions });

// Owner handlers for a component rendered under a parent: its root element carries no uid.
const makeOwner = (uid = 'r1') => {
    const listeners = [];
    return {
        listeners,
        evaluate : expr => typeof expr === 'function' ? expr() : expr,
        registerListener : (fn, type) => {
            listeners.push({ fn, type });
            return { attribute : `data-rst-on-${type}-${uid}`, index : listeners.length - 1 };
        },
        isChild : () => false,
        addChild : child => child,
        sanitize : value => `${value}`
    };
};

const makePartial = ({ strings, expressions }, owner = makeOwner()) =>
    new (Partial.create(strings, expressions))(expressions, owner);

describe('Partial', () => {
    describe('create', () => {
        it('must cache one subclass per strings identity', () => {
            let strings;
            const build = value => {
                const captured = tag`<div>${value}</div>`;
                strings = captured.strings;
                return Partial.create(captured.strings, captured.expressions);
            };
            const first = build('a');
            const second = Partial.create(strings, ['b']);

            expect(second).to.equal(first);
            expect(first.prototype).to.be.instanceOf(Partial);
        });

        it('must give partials from different call sites different constructors', () => {
            const a = makePartial(tag`<div>${'a'}</div>`);
            const b = makePartial(tag`<span>${'b'}</span>`);

            expect(a.constructor).to.not.equal(b.constructor);
            expect(a).to.be.instanceOf(Partial);
            expect(b).to.be.instanceOf(Partial);
        });
    });

    describe('toString', () => {
        it('must render elements with their mark and interpolations with markers', () => {
            const partial = makePartial(tag`<div class="${'btn'}">${'hi'}</div>`);

            expect(partial.toString()).to.equal(
                '<div class="btn" data-rst><!--rst-s-->hi<!--rst-e--></div>'
            );
        });

        it('must create slot state lazily on first render, one slot per part', () => {
            const partial = makePartial(tag`<div class="${'btn'}">${'hi'}</div>`);

            expect(partial.slots).to.be.undefined;

            partial.toString();

            // `<div `, element, `>`, interpolation, `</div>`: every part gets a slot of
            // the class it names, paired by position.
            const { parts } = partial.constructor;
            expect(partial.slots).to.have.lengthOf(5);
            expect(partial.slots.map(slot => slot.constructor)).to.deep.equal([
                LiteralSlot, ElementSlot, LiteralSlot, InterpolationSlot, LiteralSlot
            ]);
            partial.slots.forEach((slot, i) => expect(slot.descriptor).to.equal(parts[i]));
        });

        it('must render a nested partial recursively', () => {
            const owner = makeOwner();
            const inner = makePartial(tag`<span class="${'i'}">${'x'}</span>`, owner);
            const outer = makePartial(tag`<div>${inner}</div>`, owner);

            expect(outer.toString()).to.equal(
                '<div data-rst><!--rst-s-->' +
                    '<span class="i" data-rst><!--rst-s-->x<!--rst-e--></span>' +
                '<!--rst-e--></div>'
            );
        });

        it('must render arrays by flattening each item', () => {
            const partial = makePartial(tag`<ul>${['a', 'b']}</ul>`);

            expect(partial.toString()).to.equal('<ul data-rst><!--rst-s-->ab<!--rst-e--></ul>');
        });

        it('must skip null and boolean values, keeping their markers empty', () => {
            const partial = makePartial(tag`<div>${null}${false}${true}</div>`);

            expect(partial.toString()).to.equal(
                '<div data-rst>' +
                    '<!--rst-s--><!--rst-e-->' +
                    '<!--rst-s--><!--rst-e-->' +
                    '<!--rst-s--><!--rst-e-->' +
                '</div>'
            );
        });
    });

    describe('anchoring', () => {
        it('must render a single-interpolation partial with markers', () => {
            const partial = makePartial(tag`${'solo'}`);

            expect(partial.isAnchored()).to.be.false;
            expect(partial.toString()).to.equal('<!--rst-s-->solo<!--rst-e-->');
        });

        it('must anchor a lone component tag, which writes no markers', () => {
            const Child = class {};
            const { strings, expressions } = tag`<${Child} />`;
            const PartialClass = Partial.create(strings, expressions, value => value === Child);
            const partial = new PartialClass(expressions, makeOwner());

            expect(partial.isComponentTag()).to.be.true;
            expect(partial.isAnchored()).to.be.true;
        });

        it('must anchor a transparent root partial, whose component takes its element', () => {
            const partial = makePartial(tag`${'solo'}`);

            partial.isRoot = true;
            expect(partial.isAnchored()).to.be.true;
        });

        it('must not anchor a root partial whose template has markup', () => {
            const partial = makePartial(tag`<div>${'solo'}</div>`);

            partial.isRoot = true;
            expect(partial.isTransparent()).to.be.false;
            expect(partial.isAnchored()).to.be.false;
        });
    });

    describe('hydrate', () => {
        it('must attach element and interpolation refs from the rendered DOM', () => {
            const partial = makePartial(tag`<div class="${'btn'}">${'hi'}</div>`);
            document.body.innerHTML = partial.toString();

            // Every ref comes out of the index, in the order the render wrote it.
            partial.hydrate(new HydrationIndex(document.body));

            expect(partial.slots[1].ref).to.equal(document.querySelector('div'));
            const [start, end] = partial.slots[3].ref;
            expect(start.data).to.equal('rst-s');
            expect(end.data).to.equal('rst-e');
        });
    });

    describe('update', () => {
        it('must patch element attributes against swapped expressions', () => {
            const partial = makePartial(tag`<div class="${'a'}"></div>`);
            document.body.innerHTML = partial.toString();
            partial.hydrate(new HydrationIndex(document.body));

            expect(partial.slots[1].ref.getAttribute('class')).to.equal('a');

            partial.update(['b']);
            expect(partial.slots[1].ref.getAttribute('class')).to.equal('b');
        });
    });

    describe('hydration index', () => {
        const markup =
            `<div ${Constants.ATTRIBUTE_ELEMENT}>` +
            `<section ${Constants.ATTRIBUTE_ELEMENT}><!--rst-s--><!--rst-e--></section>` +
            `<span ${Constants.ATTRIBUTE_ELEMENT}><!--rst-s--><!--rst-e--></span>` +
            '</div>';

        it('must hand out a whole subtree in document order, nested components included', () => {
            // Hydration walks the render in document order, so one index answers for the
            // whole subtree: a nested component's elements are the ones its owner wrote
            // around them, taken in turn.
            document.body.innerHTML = markup;

            const index = new HydrationIndex(document.body);
            const root = document.body.firstChild;
            const section = document.querySelector('section');
            const span = document.querySelector('span');

            expect(index.nextElement()).to.equal(root);
            expect(index.nextElement()).to.equal(section);
            expect(index.nextElement()).to.equal(span);
            expect(index.nextElement()).to.be.undefined;
        });

        it('must hand out the markers in document order, leaving the template\'s comments out', () => {
            document.body.innerHTML =
                '<section><!--rst-s--><!--rst-e--></section>' +
                '<span><!--rst-s--><!-- note --><!--rst-e--></span>';

            const index = new HydrationIndex(document.body);
            const section = document.querySelector('section');
            const span = document.querySelector('span');

            expect(index.nextMarker()).to.equal(section.firstChild);
            expect(index.nextMarker()).to.equal(section.lastChild);
            expect(index.nextMarker()).to.equal(span.firstChild);
            expect(index.nextMarker()).to.equal(span.lastChild);
            expect(index.nextMarker()).to.be.undefined;
        });

        it('must hand out an element root before the elements under it', () => {
            // Server-rendered markup is indexed from the component's own element, which
            // `querySelectorAll` leaves out: it is the first element the render wrote.
            document.body.innerHTML = markup;
            const root = document.body.firstChild;

            const index = new HydrationIndex(root);

            expect(index.nextElement()).to.equal(root);
            expect(index.nextElement()).to.equal(document.querySelector('section'));
            expect(index.nextElement()).to.equal(document.querySelector('span'));
        });

        it('must keep the elements a render wrote when the DOM changes under it', () => {
            // The snapshot is taken before anything is hydrated, so moving nodes in
            // (a recycled child, or the user's `onHydrate`) cannot shift what is left.
            document.body.innerHTML = markup;
            const index = new HydrationIndex(document.body);
            const span = document.querySelector('span');

            index.nextElement();
            const intruder = document.createElement('p');
            intruder.setAttribute(Constants.ATTRIBUTE_ELEMENT, '');
            document.querySelector('div').insertBefore(intruder, span);

            expect(index.nextElement()).to.equal(document.querySelector('section'));
            expect(index.nextElement()).to.equal(span);
        });
    });
});
