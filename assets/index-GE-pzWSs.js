const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Components-BGaieGYT.js","assets/Table-Wt8sF5-I.js","assets/TypeScript-9ITQKg0P.js","assets/Api-CvJbpuQR.js","assets/Architecture-DDwdbvYH.js"])))=>i.map(i=>d[i]);
var e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function t(e){return e}function n(e){if(typeof e!=`function`)throw TypeError(t(`Event listener must be a function`))}var r=class{on(e,t){return n(t),this.listeners||={},this.listeners[e]||(this.listeners[e]=[]),this.listeners[e].push(t),()=>this.off(e,t)}once(e,t){n(t);let r=(...n)=>{this.off(e,r),t(...n)};return this.on(e,r)}off(e,t){this.listeners&&(e?this.listeners[e]&&(t?(this.listeners[e]=this.listeners[e].filter(e=>e!==t),this.listeners[e].length||delete this.listeners[e]):delete this.listeners[e],Object.keys(this.listeners).length||delete this.listeners):delete this.listeners)}emit(e,...t){this.listeners&&this.listeners[e]&&this.listeners[e].slice().forEach(e=>e(...t))}listenTo(e,t,n){return e.on(t,n),this.listeningTo||=[],this.listeningTo.push({emitter:e,type:t,listener:n}),()=>this.stopListening(e,t,n)}listenToOnce(e,t,r){n(r);let i=(...n)=>{this.stopListening(e,t,i),r(...n)};return this.listenTo(e,t,i)}stopListening(e,t,n){this.listeningTo&&(this.listeningTo=this.listeningTo.filter(r=>!e||e===r.emitter&&!t||e===r.emitter&&t===r.type&&!n||e===r.emitter&&t===r.type&&n===r.listener?(r.emitter.off(r.type,r.listener),!1):!0),this.listeningTo.length||delete this.listeningTo)}},i=(e,t,...n)=>typeof e==`function`?e.apply(t,n):e,a=new WeakMap,o=new WeakMap,s=256,c=(e,t)=>{let n=e.constructor,r=a.get(n);r||a.set(n,r=new Map);let i=`${n.attributePrefix}\u0000${t.join(`\0`)}`,c=r.get(i);return c||(c=Object.create(Object.getPrototypeOf(e)),o.set(c,new Set),r.size<s&&r.set(i,c)),c},l=class extends r{constructor(){super(),this.preinitialize.apply(this,arguments),this.attributes=Object.assign({},i(this.defaults,this),this.parse.apply(this,arguments)),this.previous={};let e=Object.keys(this.attributes);Object.setPrototypeOf(this,c(this,e)),e.forEach(this.defineAttribute,this)}preinitialize(){}defineAttribute(e){let t=Object.getPrototypeOf(this),n=o.get(t);if(n.has(e))return;n.add(e);let r=`${this.constructor.attributePrefix}${e}`;Object.prototype.hasOwnProperty.call(this,r)||Object.defineProperty(t,r,{get(){return this.get(e)},set(t){this.set(e,t)}})}get(e){return this.attributes[e]}set(e,t,...n){let r,i;typeof e==`object`?(r=e,i=[t,...n]):(r={[e]:t},i=n);let a=this._changing;this._changing=!0;try{let e={};a||(this.previous=Object.assign({},this.attributes));let t=!1;Object.keys(r).forEach(n=>{r[n]!==this.attributes[n]&&(e[n]=r[n],this.attributes[n]=r[n],t=!0)}),t&&(this._pending?Object.assign(this._pending[2],e):this._pending=[`change`,this,e,...i]);for(let t in e)this.emit(`change:${t}`,this,r[t],...i);if(a)return this;for(;this._pending;){let e=this._pending;this._pending=null,this.emit.apply(this,e)}}finally{a||(this._pending=null,this._changing=!1)}return this}parse(e){return e}toJSON(){return Object.assign({},this.attributes)}};l.attributePrefix=``;var u=(e,t,n)=>{try{e[t]=n}catch(r){if(!(r instanceof TypeError))throw r;Object.defineProperty(e,t,{value:n,writable:!0,enumerable:!0,configurable:!0})}return e},d=new Set([`el`,`tag`,`attributes`,`events`,`model`,`template`,`onDestroy`]),f=class e extends r{constructor(e={}){super(),this.preinitialize.apply(this,arguments),this.delegatedEventListeners=[],this.children=[],this.parent=null,this.destroyQueue=[];for(let t in e)d.has(t)&&u(this,t,e[t]);this.ensureUid(),this.ensureElement()}preinitialize(){}$(e){return this.el.querySelector(e)}$$(e){return this.el.querySelectorAll(e)}destroy(){return this.destroyChildren(),this.undelegateEvents(),this.stopListening(),this.off(),this.destroyQueue.forEach(e=>e()),this.destroyQueue=[],this.onDestroy.apply(this,arguments),this.parent=null,this.destroyed=!0,this}onDestroy(){}addChild(e){return this.children.push(e),e.parent=this,e}destroyChildren(){this.children.forEach(e=>e.destroy()),this.children=[]}ensureUid(){this.uid||=`r${++e.uid}`}ensureElement(){if(this.el)this.el=i(this.el,this);else{let e=i(this.tag,this),t=i(this.attributes,this);this.el=this.createElement(e,t)}this.delegateEvents()}createElement(e=`div`,t={}){let n=document.createElement(e);return Object.keys(t).forEach(e=>n.setAttribute(e,t[e])),n}removeElement(){return this.el.remove(),this}delegateEvents(e){if(e||=i(this.events,this),!e)return this;this.delegatedEventListeners.length&&this.undelegateEvents();let r={};return Object.keys(e).forEach(i=>{let a=i.match(/^(\S+)(?:\s+(.+))*$/);if(!a){let e=`Invalid event format: ${i}`;throw Error(t(e))}let[,o,s]=a,c=e[i];typeof c==`string`&&(c=this[c]),n(c),r[o]||(r[o]=[]),r[o].push([s,c])}),Object.keys(r).forEach(e=>{let t=(t,n)=>{n.matches&&r[e].forEach(([e,r])=>{(n===this.el&&!e||n!==this.el&&n.matches(e))&&r.call(this,t,this,n)})},n=e=>{if(!e.bubbles)return;let n=[];for(let t=e.target;t;t=t===this.el?null:t.parentElement)n.push(t);for(let r=0;r<n.length&&!e.cancelBubble;r++)this.el.contains(n[r])&&t(e,n[r])},i=e=>{e.bubbles||t(e,e.target)};this.delegatedEventListeners.push([e,n,!1],[e,i,!0]),this.el.addEventListener(e,n),this.el.addEventListener(e,i,!0)}),this}undelegateEvents(){return this.delegatedEventListeners.forEach(([e,t,n])=>{this.el.removeEventListener(e,t,n)}),this.delegatedEventListeners=[],this}render(){return this}static sanitize(e){return`${e}`.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#039;`})[e])}static resetUid(){e.uid=0}};f.uid=0;var p=class{constructor(e){this.value=e}toString(){return this.value}},m=class{constructor(e,t){this.partial=e,this.descriptor=t}hydrate(){}update(){}},h=`data-rst-el`,g=(e,t)=>`data-rst-on-${e}-${t}`,ee=e=>`rst-s-${e}`,_=e=>`rst-e-${e}`,te=e=>`rst-r-${e}`,ne=(e,t)=>{let n=document.createTreeWalker(e,NodeFilter.SHOW_COMMENT),r=n.nextNode();for(;r;)t.set(r.data.trim(),r),r=n.nextNode()},re=e=>{let t=e.querySelectorAll(`[${h}]`);return e.nodeType===Node.ELEMENT_NODE?e.getAttribute(`data-rst-el`)===null?t:[e,...t]:t},ie=class{constructor(e){this.comments=new Map,ne(e,this.comments),this.elements=re(e),this.cursor=0}nextElement(){return this.elements[this.cursor++]}comment(e){return this.comments.get(e)}},ae=e=>e==null||typeof e==`boolean`,oe=(e,t=e=>``+e)=>ae(e)?``:t(e),v=e=>e!=null,se=(e,t,n)=>{for(let r=n;r<t.length;r++){let n=t[r];Array.isArray(n)?se(e,n,0):ae(n)||e.push(n)}return e};function ce(e){for(let t=0;t<e.length;t++){let n=e[t];if(Array.isArray(n)||ae(n))return se(e.slice(0,t),e,t)}return e}var le={"http://www.w3.org/2000/svg":`svg`,"http://www.w3.org/1998/Math/MathML":`math`};function ue(e,t){let n=document.createElement(`template`),r=t&&le[t.namespaceURI];if(!r)return n.innerHTML=e,n.content;let i=t.localName===r?[r]:[r,t.localName];n.innerHTML=i.map(e=>`<${e}>`).join(``)+e;let a=n.content,o=a.firstChild,s=a;for(i.forEach(()=>{s=s.firstChild});s.firstChild;)a.insertBefore(s.firstChild,o);return a.removeChild(o),a}var de,fe,pe,me;typeof document<`u`&&(de=/Chrome/.test(navigator.userAgent),fe=!!Element.prototype.moveBefore,pe=!fe||de,me=fe&&de);function he(e,t){let n=pe&&document.activeElement&&e.contains(document.activeElement)?document.activeElement:null;n&&me&&n.blur(),t.parentNode[fe?`moveBefore`:`insertBefore`](e,t),n&&n!==document.activeElement&&e.contains(n)&&n.focus()}function ge(e){let t=[],n=[];for(let r=0;r<e.length;r++){let i=e[r];if(i<0)continue;let a=t[t.length-1];if(!t.length||e[a]<i){n[r]=a,t.push(r);continue}let o=0,s=t.length-1;for(;o<s;){let n=o+s>>1;e[t[n]]<i?o=n+1:s=n}i<e[t[o]]&&(o>0&&(n[r]=t[o-1]),t[o]=r)}let r=t.length,i=t[r-1];for(;r-->0;)t[r]=i,i=n[i];return t}var _e=e=>{let t=typeof e;return e===null||t===`undefined`||t===`boolean`||t===`string`||t===`number`||t===`bigint`},ve=e=>{let t=typeof e;return t===`number`||t===`bigint`||t===`string`&&e!==``},ye=e=>`${e}`.replace(/\r\n?/g,`
`),be=(e,t)=>{if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0},xe=`components`,Se=`uniform`,Ce=`other`,we=(e,t)=>{let n=!0,r=t.length>0&&e.isPartial(t[0]),i=r?t[0].constructor:null;for(let a=0;a<t.length;a++){let o=t[a],s=e.isPartial(o);if(n&&!(s?o.isComponentTag():e.owner.isChild(o))&&(n=!1),r&&!(s&&o.constructor===i)&&(r=!1),!n&&!r)return Ce}return n?xe:r?Se:Ce},Te=class extends m{constructor(e,t){super(e,t),this.id=null,this.ref=null,this.content=null,this.keyed=null,this.order=null,this.strategy=null}evaluate(){let{partial:e,descriptor:t}=this,n=e.owner.evaluate(e.expressions[t.index],`interpolation`);return Array.isArray(n)?ce(n):n}isAnchored(){return this.partial.isAnchored()}anchorElement(){return this.partial.rootElement()}contentParent(){return this.isAnchored()?this.anchorElement().parentNode:this.ref[1].parentNode}toString(){let{partial:e}=this;this.id===null&&!this.isAnchored()&&(this.id=e.owner.nextMarkerId());let t=this.evaluate();this.content=t;let n=this.render(t,Array.isArray(t)?this.makePass():null);return this.isAnchored()?n:`<!--${ee(this.id)}-->${n}<!--${_(this.id)}-->`}render(e,t){if(!Array.isArray(e)){let n=this.renderValue(e,t);return this.keyed=this.order=this.strategy=null,n}let n=we(this.partial,e);t.keyed=new Map,t.order=n===xe?[]:null;let r=e.map(e=>this.renderValue(e,t)).join(``);return this.keyed=t.keyed,this.order=t.order,this.strategy=n,r}renderValue(e,t){if(e instanceof p)return e.toString();let{owner:n,host:r}=this.partial;if(this.partial.isPartial(e))return e.host=r,t&&e.isComponentTag()?e.toString(t):e.toString();if(n.isChild(e)){let n=t?this.claimRecyclable(e,e.constructor,t):null;return n?this.renderClaimed(n,e,t):this.renderMounted(e,t)}return oe(e,n.sanitize)}renderMounted(e,t){return t&&(t.order&&t.order.push(e),this.recordKeyed(t,e.key,e)),this.partial.host.addChild(e).toString()}renderClaimed(e,t,n){return n.order&&n.order.push(e),this.partial.host.addChild(e),n.recycled.set(t,e),this.recordKeyed(n,e.key,e),n.placed?``:`<!--${te(e.uid)}-->`}claimRecyclable(e,t,n){if(!v(e.key)||!n.previous)return null;let r=n.previous.get(e.key);return!r||r.constructor!==t||n.keyed&&n.keyed.get(e.key)===r?null:r}recordKeyed(e,t,n){v(t)&&e.keyed&&e.keyed.set(t,n)}hydrate(e){this.isAnchored()||(this.ref=[e.comment(ee(this.id)),e.comment(_(this.id))]),this.hydrateValue(this.content,e)}hydrateValue(e,t,n){let{owner:r}=this.partial;if(this.partial.isPartial(e))e.hydrate(t);else if(Array.isArray(e))for(let r=0;r<e.length;r++)this.hydrateValue(e[r],t,n);else r.isChild(e)&&!(n&&n.recycled.has(e))&&r.hydrateChild(e,t)}update(){let{partial:e}=this,t=this.evaluate(),n=this.content;if(_e(t)&&_e(n)&&(t===n||ve(t)&&ve(n)&&this.updateText(t)))return;if(e.isPartial(t)&&e.isPartial(n)&&t.constructor===n.constructor){n.update(t.expressions);return}let r=this.occupantChild(n);r&&e.owner.isChild(t)&&this.canRecycle(r,t.constructor,t.key)?(this.recycleInPlace(r,t),this.content=r):r&&e.isPartial(t)&&t.isComponentTag()?(t.host=e.host,t.adopt(r),this.content=t):this.canUpdateItems(t)?this.updateItems(t):this.regenerate(t)}updateText(e){let[t,n]=this.ref,r=t.nextSibling;return r!==n.previousSibling||r.nodeType!==Node.TEXT_NODE?!1:(r.nodeValue=ye(e),this.content=e,!0)}occupantChild(e){let{partial:t}=this;return t.owner.isChild(e)?e:t.isPartial(e)&&e.isComponentTag()?e.slots[0].content:null}keyedOccupant(){let e=this.occupantChild(this.content);return e&&v(e.key)?new Map([[e.key,e]]):null}canRecycle(e,t,n){return e.constructor===t?v(n)||v(e.key)?e.key===n:!0:!1}recycleInPlace(e,t){let{host:n}=this.partial;n.addChild(e),n.moveChild(e,null),n.reuseChild(e,t)}canUpdateItems(e){let t=this.content;return this.strategy!==Se||!Array.isArray(e)||we(this.partial,e)!==Se||e[0].constructor!==t[0].constructor?!1:e.length>=t.length||!!t[e.length].firstNode()}updateItems(e){let t=this.content,n=Math.min(t.length,e.length);for(let r=0;r<n;r++)t[r].update(e[r].expressions);if(e.length>n){let r=e.slice(n);this.appendItems(r),this.content=t.concat(r)}else t.length>n&&(this.dropItems(t[n]),this.content=t.slice(0,n))}appendItems(e){let t=this.makePass(),n=ue(e.map(e=>this.renderValue(e,t)).join(``),this.contentParent());t.index=new ie(n);let r=this.ref[1];r.parentNode.insertBefore(n,r),this.hydrateValue(e,t.index,t)}dropItems(e){let t=this.ref[1],n=document.createRange();n.setStartBefore(e.firstNode()),n.setEndBefore(t),n.deleteContents()}regenerate(e){let t=this.makePass(this.keyed||this.keyedOccupant());t.placed=this.order&&Array.isArray(e)&&we(this.partial,e)===xe?this.order:null;let n=ue(this.render(e,t),this.contentParent());t.index=new ie(n),this.isAnchored()?this.placeAnchored(n,t,e):t.placed&&t.recycled.size?this.placeInOrder(n,t,e):this.placeBetweenMarkers(n,t,e),this.finishPass(t),this.content=t.recycled.get(e)||e}placeInOrder(e,t,n){let{host:r}=this.partial,{order:i}=this,{placed:a}=t,o=this.ref[1],s=o.parentNode;if(t.recycled.forEach(e=>r.moveChild(e,null)),s.insertBefore(e,o),t.recycled.size<i.length&&this.hydrateValue(n,t.index,t),be(a,i))return;let c=new Map;for(let e=0;e<a.length;e++)c.set(a[e],e);let l=[],u=i.map(e=>{let t=c.get(e);return t===void 0?-1:(l[t]=!0,t)});for(let e=0;e<a.length;e++)l[e]||a[e].el.remove();let d=ge(u),f=d.length-1,p=o;for(let e=i.length-1;e>=0;e--){let{el:t}=i[e];f>=0&&d[f]===e?f--:t.nextSibling!==p&&he(t,p),p=t}}placeBetweenMarkers(e,t,n){let[r,i]=this.ref,a;r.nextSibling===i||(a=document.createComment(``),i.parentNode.insertBefore(a,i)),i.parentNode.insertBefore(e,i);let{host:o}=this.partial,{index:s}=t;if(t.recycled.forEach(e=>o.moveChild(e,s.comment(te(e.uid)))),this.hydrateValue(n,s,t),a){if(r.nextSibling===a)a.remove();else{let e=document.createRange();e.setStartAfter(r),e.setEndAfter(a),e.deleteContents()}}}placeAnchored(e,t,n){let r=this.anchorElement(),i=r.parentNode,a=document.createComment(``);i.insertBefore(a,r.nextSibling),i.insertBefore(e,a.nextSibling),this.hydrateValue(n,t.index,t),r.nextSibling===a&&i.removeChild(r),i.removeChild(a)}makePass(e=null){return{previous:e,keyed:null,placed:null,order:null,recycled:new Map,index:null}}finishPass(e){let{host:t}=this.partial;e.recycled.forEach((e,n)=>t.reuseChild(e,n))}},Ee=class extends m{toString(){let{partial:e}=this,{owner:t}=e;return t.sanitize(t.evaluate(e.expressions[this.descriptor.index],`dynamic tag`))}},y=class{constructor(e){this.index=e}};y.Slot=Ee;var De=class extends y{};De.Slot=Te;var Oe=class extends Te{constructor(e,t){super(e,t),this.claimed=!1}tag(){return this.partial.expressions[this.descriptor.index]}evaluate(){let{partial:e,descriptor:t}=this,n={},{attributes:r}=t;for(let t=0;t<r.length;t++)r[t].applyTo(n,e.expressions,e.owner);if(t.inner){let r=e.constructor.fromSkeleton(t.inner);n.renderChildren=()=>new r(e.expressions,e.owner)}return n}toString(e){let t=this.evaluate(),n=e?this.claimRecyclable(t,this.tag(),e):null;return this.claimed=!!n,n?(this.content=n,this.renderClaimed(n,t,e)):(this.content=this.tag().mount(t),this.renderMounted(this.content,e))}adopt(e){this.content=e,this.update()}hydrate(e){this.claimed||this.partial.owner.hydrateChild(this.content,e)}update(){let e=this.evaluate(),t=this.content,n=this.tag();this.canRecycle(t,n,e.key)?this.recycleInPlace(t,e):this.regenerate(n.mount(e))}isAnchored(){return!0}anchorElement(){return this.content.el}},ke=class extends De{constructor(e,t,n){super(e),this.attributes=t,this.inner=n}};ke.Slot=Oe;var Ae=class extends m{toString(){return this.descriptor.value}},je=class{constructor(e){this.value=e}};je.Slot=Ae;var Me=e=>e==null||e===!1,Ne=/^[^\s"'>/=\u0000-\u001F\u007F-\u009F]+$/,Pe=/[&<>"\u00A0]/,Fe=(e,t)=>{let n=`${e}`;return Pe.test(n)?(t||(n=n.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)),n.replace(/\u00A0/g,`&nbsp;`).replace(/"/g,`&quot;`)):n};function Ie(e,t){let n=[];for(let r in e){let i=e[r];Ne.test(r)&&(i===!0?n.push(r):Me(i)||n.push(`${r}="${Fe(i,!!t&&t.indexOf(r)!==-1)}"`))}return n.join(` `)}function Le(e,t={}){let n={},r=[];for(let r in e){let i=e[r];i!==t[r]&&(i===!0?n[r]=``:Me(i)||(n[r]=i))}for(let n in t){let i=e[n];(!(n in e)||t[n]!==i&&Me(i))&&r.push(n)}return{add:n,remove:r}}var Re=(e,t)=>{let n=e.indexOf(t);n!==-1&&e.splice(n,1)},ze=new Set([`value`,`checked`,`selected`]),Be=(e,t,n)=>{ze.has(t)&&t in e&&(e[t]=t===`value`?n:n!==!1&&n!==`false`)},Ve=class extends m{constructor(e,t){super(e,t),this.id=null,this.ref=null,this.previousAttributes=null}toString(){this.id===null&&(this.id=this.partial.owner.nextElementId());let e=[],t=this.buildAttributes(e);this.previousAttributes=t;let n=Ie(t,e),r=`${h}="${this.id}"`;return n?`${n} ${r}`:r}hydrate(e){this.ref=e.nextElement();let t=this.previousAttributes;for(let e in t){let n=t[e];Me(n)||Be(this.ref,e,n)}}update(){let e=this.buildAttributes(),{remove:t,add:n}=Le(e,this.previousAttributes);this.previousAttributes=e;for(let e=0;e<t.length;e++){let n=t[e];this.ref.removeAttribute(n),Be(this.ref,n,n===`value`&&``)}for(let e in n){let t=n[e];this.ref.setAttribute(e,t),Be(this.ref,e,t)}}buildAttributes(e){let{partial:t}=this,n={},r=this.descriptor.attributes;for(let i=0;i<r.length;i++)r[i].applyTo(n,t.expressions,t.owner,t.host,e);if(t.isRoot&&t.owner.rootAttributes&&this.descriptor.isFirst){let r=t.owner.rootAttributes();r&&(Object.assign(n,r),e&&Object.keys(r).forEach(t=>Re(e,t)))}return n}},He=class{constructor(e,t,n){this.attributes=e,this.isFirst=t,this.tag=n}};He.Slot=Ve;var Ue=/^on([A-Z][a-zA-Z]*)$/,We=/^on:(.+)$/,Ge=e=>{let t=Ue.exec(e);if(t)return t[1].toLowerCase();let n=We.exec(e);return n?n[1]:null},Ke=(e,t)=>e instanceof y?t[e.index]:e,qe=(e,t,n,r,i,a)=>{if(r&&a){let{attribute:t,index:o}=a.registerListener(n,r,i);e[t]=o}else e[t]=n},Je=class{constructor(e,t,n){this.key=e,this.value=t,this.quoted=n,this.eventType=typeof e==`string`?Ge(e):null}applyTo(e,t,n,r,i){let a=n.evaluate(Ke(this.key,t),`element attribute`),o=r?typeof this.key==`string`?this.eventType:Ge(a):null;if(this.value===void 0){if(a&&typeof a==`object`){let t=Object.keys(a);for(let o=0;o<t.length;o++){let s=t[o];qe(e,s,a[s],r?Ge(s):null,n,r),i&&Re(i,s)}}else typeof a==`string`&&(qe(e,a,!0,o,n,r),i&&Re(i,a))}else Array.isArray(this.value)?(qe(e,a,this.value.map(e=>e instanceof y?oe(n.evaluate(Ke(e,t),`element attribute`)):e).join(``),o,n,r),i&&Re(i,a)):(qe(e,a,this.quoted?n.evaluate(Ke(this.value,t),`element attribute`):Ke(this.value,t),o,n,r),i&&!o&&(typeof this.value==`string`?i.includes(a)||i.push(a):Re(i,a)))}},Ye=new Set([`area`,`base`,`br`,`col`,`embed`,`hr`,`img`,`input`,`link`,`meta`,`param`,`source`,`track`,`wbr`]),Xe=e=>Ye.has(`${e}`.toLowerCase()),Ze=e=>`__RASTI_EXPRESSION_${e}__`,Qe=e=>`__RASTI_ELEMENT_${e}__`,$e=e=>`__RASTI_INTERPOLATION_${e}__`,b=Ze(`(\\d+)`),et=Ze(`(?:\\d+)`),tt=new RegExp(b),nt=new RegExp(b,`g`),rt=/(?:^|\s)on(?:[A-Z][a-zA-Z]*|:[^\s"'<>/=]+)\s*=/,it=RegExp(`(</?)?${b}`,`g`),at=RegExp(`(?:${b}|([^\\s"'<>/=]+))(?:=(?:"(?:${b}|([^"]*))"|'(?:${b}|([^']*))'|(?:${b}|([^\\s>]+))))?`,`g`),x=`((?:"[^"]*"|'[^']*'|[^>"'])*?)`,ot=`[a-z][a-z0-9]*(?:-[a-z0-9]*)*`,st=RegExp(`<(${b})${x}/>|<(${b})${x}>([\\s\\S]*?)</\\4>`,`g`),ct=RegExp(`<(/)?${b}${x}(/?)>`,`g`),lt=RegExp(`<!--[\\s\\S]*?-->|<(${et}|${ot})(?:\\s*)${x}(\\s*/?>)`,`gi`),ut=RegExp(`<!--[\\s\\S]*?-->|<(/)?(${et}|${ot})(?:\\s*)${x}(\\s*/?>)`,`gi`),dt=RegExp(`^\\s*\\n\\s*(?=${et}|$)`),ft=RegExp(`(^|${et})\\s*\\n\\s*$`),pt=/^(?:pre|textarea|script|style)$/i,mt=`${Qe(`(\\d+)`)}|${$e(`(\\d+)`)}|${b}`,ht=RegExp(`^(?:${mt})$`),gt=new RegExp(mt,`g`),_t=(e,t)=>e.reduce((e,n,r)=>(e.push(n),r<t.length&&e.push(Ze(r)),e),[]).join(``),vt=(e,t,n,r)=>{t.lastIndex=0;let i=[],a=e=>{let t=r(e);t!==void 0&&i.push(t)},o=0,s;for(;(s=t.exec(e))!==null;)a(e.slice(o,s.index)),i.push(n(s)),o=s.index+s[0].length;return a(e.slice(o)),i},yt=e=>vt(e,nt,e=>new y(parseInt(e[1],10)),e=>e||void 0),bt=e=>{let t=[],n=at;n.lastIndex=0;let r;for(;(r=n.exec(e))!==null;){let[,e,n,i,a,o,s,c,l]=r,u=e=>e!==void 0,d=[i,a,o,s].some(u),f=[i,o,c].find(u),p=[a,s,l].find(u),m=u(e)?new y(parseInt(e,10)):n,h=u(f)?new y(parseInt(f,10)):p;d&&typeof h==`string`&&tt.test(h)&&(h=yt(h));let g=new Je(m,h,d);t.push(g)}return t},xt=(e,t,n)=>{let r=[];return e.replace(ct,(e,i,a,o,s)=>n(t[a])?i?!r.length||t[r[r.length-1]]!==t[a]?e:`</${Ze(r.pop())}>`:(s||r.push(a),e):e)},St=(e,t,n,r)=>e.replace(st,(e,i,a,o,s,c,l,u)=>{let d,f,p,m=null;if(s?(d=t[c],p=parseInt(c,10),f=l):(d=a===void 0?i:t[a],p=parseInt(a,10),f=o),!r(d))return e;s&&(m=At(u,t,r));let h=n.length;return n.push(new ke(p,bt(f),m)),$e(h)}),Ct=(e,t)=>e.replace(lt,t),wt=(e,t)=>{let n=!0;return Ct(e,(e,r,i,a)=>{if(!r)return e;let o=n;if(n=!1,!o&&!tt.test(i)&&!rt.test(i))return e;let s=t.length,c=tt.test(r)?null:r.toLowerCase();return t.push(new He(bt(i),o,c)),`<${r} ${Qe(s)}${a}`})},Tt=(e,t)=>e.replace(it,(e,n,r)=>{if(n)return e;let i=t.length;return t.push(new De(parseInt(r,10))),$e(i)}),Et=(e,t,n)=>{let r=e=>e[1]===void 0?e[2]===void 0?new y(parseInt(e[3],10)):n[parseInt(e[2],10)]:t[parseInt(e[1],10)],i=e.match(ht);return i?[r(i)]:vt(e,gt,r,e=>new je(e))},Dt=(e,t)=>{let n=ut;n.lastIndex=0;let r=0,i=null,a;for(;(a=n.exec(e))!==null;){let[,o,s,,c]=a,l=!!s&&!o&&!c.includes(`/`)&&!Xe(s);if(t(a,r,l,i)===!1)break;if(r=n.lastIndex,i=null,l&&pt.test(s)){i=s.toLowerCase();let t=e.toLowerCase().indexOf(`</${i}`,r);if(t===-1)break;n.lastIndex=t}}return r},Ot=e=>e.replace(ut,(e,t,n)=>n?e:e.replace(nt,``)),kt=e=>{let t=``,n=!1,r=Dt(e,(r,i,a,o)=>{let[s,c]=r,l=e.slice(i,r.index);o||(n&&(l=l.replace(dt,``)),c&&(l=l.replace(ft,`$1`))),t+=l+s,n=a});return t+e.slice(r)},At=(e,t,n,r=null)=>{let i=[],a=[];return{parts:Et(Tt(wt(St(e,t,a,n),i),a),i,a),source:r,singleRoot:null}},jt=(e,t,n=()=>!1)=>At(xt(kt(Ot(_t(e,t).trim())),t,n),t,n,null),Mt=/^<[a-zA-Z][^>]*$/,Nt=class e{constructor(e,t){this.expressions=e,this.owner=t,this.host=t,this.isRoot=!1}isPartial(t){return t instanceof e}isTransparent(){let{parts:e}=this.constructor;return e.length===1&&e[0]instanceof De}isComponentTag(){let{parts:e}=this.constructor;return e.length===1&&e[0]instanceof ke}isAnchored(){return this.isTransparent()&&(this.isRoot||this.isComponentTag())}toString(e){return this.slots||this.createSlots(),this.slots.map(t=>t.toString(e)).join(``)}adopt(e){this.createSlots(),this.slots[0].adopt(e)}createSlots(){this.slots=this.constructor.parts.map(e=>new e.constructor.Slot(this,e))}firstSlot(e){return this.slots.find(t=>t instanceof e)}hydrate(e){let{slots:t}=this;for(let n=0;n<t.length;n++)t[n].hydrate(e)}rootElement(){if(!this.isTransparent())return this.firstSlot(Ve).ref;let e=this.slots[0].content;return this.isPartial(e)?e.rootElement():e.el}rootElementId(){if(!this.isTransparent())return this.firstSlot(Ve).id;let e=this.slots[0].content;return this.isPartial(e)?e.rootElementId():this.owner.childElementId(e)}firstNode(){let{parts:e}=this.constructor;for(let t=0;t<e.length;t++){let n=e[t];if(!(n instanceof je)){let e=this.slots[t];return e instanceof Ve?e.ref:e.isAnchored()?e.anchorElement():e.ref&&e.ref[0]}if(n.value!==``&&!Mt.test(n.value))return null}return null}update(e){this.expressions=e;let{slots:t}=this;for(let e=0;e<t.length;e++)t[e].update()}static create(e,t,n){let r=this.cache.get(e);return r||(r=this.fromSkeleton(jt(e,t,n)),this.cache.set(e,r)),r}static fromSkeleton(t){let n=this.skeletonCache.get(t);return n||(n=class extends e{},Object.assign(n,t),this.skeletonCache.set(t,n)),n}};Nt.cache=new WeakMap,Nt.skeletonCache=new WeakMap;var Pt=class{constructor(e){this.uid=e,this.listeners=[],this.owners=[],this.types=new Map,this.attributes=[],this.previousSize=0}addListener(e,t){let n=this.listeners.push(e)-1;return t&&(this.owners[n]=t),n}attribute(e){let t=this.types.get(e);return t===void 0&&(t=this.types.size,this.types.set(e,t),this.attributes.push(g(t,this.uid))),this.attributes[t]}reset(){this.listeners=[],this.owners=[],this.previousSize=this.types.size}hasPendingTypes(){return this.types.size>this.previousSize}};function Ft(e,t){he(t,e),e.remove()}var It=(e,n,r)=>{try{return typeof e==`function`?e.call(n,n):e}catch(e){if(r&&!e._rasti){let r;r=t(`Error in ${n.constructor.name}#${n.uid} expression`);let i=Error(r,{cause:e});throw i._rasti=!0,i}throw e}},Lt=(e,n)=>{throw Error(t(n))},Rt=e=>!!(e&&e.prototype instanceof S),zt=new l;Object.freeze(zt);var Bt=new Set([`key`,`state`,`onCreate`,`onChange`,`onHydrate`,`onBeforeRecycle`,`onRecycle`,`onBeforeUpdate`,`onUpdate`]),Vt=e=>{let t={};for(let n in e)!Bt.has(n)&&!d.has(n)&&(t[n]=e[n]);return t},Ht=[``,``];function Ut(){return i(this.component.attributes,this.component)}var Wt=class{constructor(e){this.component=e,this.elementId=0,this.markerId=0,this.rootAttributes=e.attributes?Ut:null}evaluate(e,t){return It(e,this.component,t)}registerListener(e,t,n){let{eventsManager:r}=this.component,i=r.attribute(t);return e?{attribute:i,index:r.addListener(e,n===this?void 0:n.component)}:{attribute:i,index:null}}nextElementId(){return`${this.component.uid}-${++this.elementId}`}nextMarkerId(){return`${this.component.uid}-${++this.markerId}`}addChild(e){return this.component.addChild(e)}isChild(e){return e instanceof S}childElementId(e){return e.rootPartial.rootElementId()}sanitize(e){return S.sanitize(e)}moveChild(e,t){return e.recycle(t)}hydrateChild(e,t){return e.hydrate(t)}reuseChild(e,t){let n=t instanceof S;this.component.propsQueue.push([e,n?t.props:Vt(t)]),n&&t.destroy()}},Gt=(e,t)=>{let n=`[${h}="${e.rootPartial.rootElementId()}"]`;return t.querySelector(n)||t},S=class e extends f{constructor(e={}){super(...arguments),this.props={};for(let t in e)Bt.has(t)?u(this,t,e[t]):d.has(t)||(this.props[t]=e[t]);this.options=e,this.onChange=this.onChange.bind(this),this.onCreate.apply(this,arguments)}events(){let e={};return this.eventsManager.types.forEach((t,r)=>{let i=this.eventsManager.attributes[t],a=function(e,t,r){let a=r.getAttribute(i);if(a){let t=parseInt(a,10),i=this.eventsManager.owners[t]||this,o=this.eventsManager.listeners[t];typeof o==`string`&&(o=i[o]),n(o),o.call(i,e,i,r)}};e[`${r} [${i}]`]=a,e[r]=a}),e}createProps(e){return new l(e)}provide(){return null}inject(e){for(let t=this.parent;t;t=t.parent)if(t.contexts&&e in t.contexts){let n=t.contexts[e];return this.injected||=[],this.injected.includes(n)||(this.injected.push(n),this.hydrated&&this.subscribe(n)),n}return zt}updateContexts(){let e=this.provide();if(!e)return;this.contexts||=Object.create(null);let t=Reflect.ownKeys(e);for(let n=0;n<t.length;n++){let r=this.contexts[t[n]];r?r.set(e[t[n]]):this.contexts[t[n]]=new l(e[t[n]])}}ensureElement(){}ensureEngine(){this.eventsManager||(this.props=this.createProps(this.props),this.eventsManager=new Pt(this.uid),this.propsQueue=[],this.adapter=new Wt(this),this.partial=this.partial.bind(this),`html`in this||(this.html=this.partial),this.inject=this.inject.bind(this),this.rootPartial=this.buildRootPartial(),this.rootPartial.isRoot=!0)}buildRootPartial(){let t=It(this.template,this,`template`);if(t instanceof Nt&&t.owner===this.adapter)return t;if(t instanceof Nt||t instanceof e)return this.partial(Ht,t);Lt(!1,`Invalid template in ${this.constructor.name}#${this.uid}`)}subscribe(e,t=`change`,n=this.onChange){return e.on&&this.listenTo(e,t,n),this}hydrate(e){this._rendering=!0;try{if(this.model&&this.subscribe(this.model),this.state&&this.subscribe(this.state),this.subscribe(this.props),this.injected)for(let e=0;e<this.injected.length;e++)this.subscribe(this.injected[e]);this.rootPartial.hydrate(e),this.el=this.rootPartial.rootElement(),this.hydrated=!0,this.delegateEvents()}finally{this._rendering=!1}return this.onHydrate.call(this),this.renderIfRequested(),this}recycle(e){return this.onBeforeRecycle.call(this),e&&Ft(e,this.el),this}updateProps(e){return this.props.set(e),this.onRecycle.call(this),this}partial(e,...t){return new(Nt.create(e,t,Rt))(t,this.adapter)}template(){let e=i(this.tag,this)||`div`;return Xe(e)?this.partial`<${e} />`:this.partial`<${e}>${({props:e})=>e.renderChildren&&e.renderChildren()}</${e}>`}toString(){return this.ensureEngine(),this.updateContexts(),this.destroyChildren(),this.eventsManager.reset(),this.rootPartial.toString()}render(){return this.destroyed?this:this._rendering?(this._renderRequested=!0,this):this.hydrated?this.renderUpdate():this.renderInitial()}renderIfRequested(){this._renderRequested&&(this._renderRequested=!1,this.render())}renderInitial(e,t){let n=this.toString(),r,a;r=this.el?this.el=i(this.el,this):t?Gt(this,e):a=ue(n,e);let o=new ie(r);return a&&e&&e.append(a),this.hydrate(o)}renderUpdate(){this.onBeforeUpdate.call(this),this._rendering=!0;let e=this.children,{listeners:t,owners:n}=this.eventsManager;try{this.updateContexts(),this.eventsManager.reset(),this.children=[],this.propsQueue=[];let t=this.buildRootPartial();if(t.constructor!==this.rootPartial.constructor&&Lt(!1,`Root template changed in ${this.constructor.name}#${this.uid}`),this.rootPartial.update(t.expressions),this.rootPartial.isTransparent()){let e=this.rootPartial.rootElement(),t=this.el;for(let n=this;n&&n.el===t&&e!==t;n=n.parent)n.undelegateEvents(),n.el=e,n.delegateEvents()}if(e.length){let t=new Set(this.children);for(let n=0;n<e.length;n++)t.has(e[n])||e[n].destroy()}let{propsQueue:n}=this;for(let e=0;e<n.length;e++)n[e][0].updateProps(n[e][1]);this.eventsManager.hasPendingTypes()&&this.delegateEvents()}catch(r){this.eventsManager.listeners=t,this.eventsManager.owners=n;let i=new Set(this.children);for(let t=0;t<e.length;t++)i.has(e[t])||this.children.push(e[t]);throw r}finally{this._rendering=!1}return this.onUpdate.call(this),this.renderIfRequested(),this}onCreate(){}onChange(){this.render()}onHydrate(){}onBeforeRecycle(){}onRecycle(){}onBeforeUpdate(){}onUpdate(){}onDestroy(){}static markAsSafeHTML(e){return new p(e)}static extend(e){let t=this;class n extends t{}return Object.assign(n.prototype,typeof e==`function`?e(t.prototype):e),n}static mount(e,t,n){let r=new this(e);return t&&r.renderInitial(t,n),r}static create(e,...t){let n=typeof e==`function`?e:function(){return this.partial(e,...t)};return this.extend({template:n})}},Kt=e=>typeof e==`object`&&!!e&&!Array.isArray(e),qt=e=>e.replace(/([A-Z])/g,e=>`-${e[0].toLowerCase()}`),Jt=(e,t)=>typeof e==`function`?e.call(t):e,Yt=(e,t,n)=>Object.defineProperty(e,t,{value:n,writable:!0,enumerable:!0,configurable:!0}),Xt=/^[^\s"'>/=\u0000-\u001F\u007F-\u009F]+$/,Zt=e=>String(e).replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/\u00A0/g,`&nbsp;`),Qt=e=>String(e).replace(/<(?=\/style([\s/>]|$))/gi,`\\3c `),$t=[`prefix`,`generateUid`,`generateClassName`,`shouldAttachToDOM`,`attributes`,`renderers`],C=class e{constructor(t,n={}){this.preinitialize.apply(this,arguments),this.styles=t,this.classes={},$t.forEach(e=>{e in n&&Yt(this,e,n[e])}),this.prefix||Yt(this,`prefix`,this.constructor.prefix),this.renderers||Yt(this,`renderers`,[this.parseStyles,this.renderStyles]),this.uid=this.generateUid();let r=0,i=t=>{Object.keys(t).forEach(n=>{n in this.classes||!Kt(t[n])||(n.match(e.classRegex)?this.classes[n]=this.generateClassName(n,++r):n.match(e.atBlockRegex)&&i(t[n]))})};i(t)}preinitialize(){}generateUid(){let e=JSON.stringify(this.styles),t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=t*16777619>>>0;return t.toString(36)}generateClassName(e,t){return`${this.prefix[0]}-${this.uid}-${t}`}render(){return Jt(this.renderers,this).reduce((e,t)=>(typeof t==`string`?this[t]:t).call(this,e),this.styles)}renderStyles(t,n=1){return Object.keys(t).reduce((r,i)=>{let a=t[i];if(Kt(a)){if(Object.keys(a).length>0){let e=this.renderStyles(a,n+1);r.push(`${i}{${e}}`)}}else if(a!=null){let t=i.match(e.atRuleRegex)?` `:`:`;(Array.isArray(a)?a:[a]).forEach(e=>{e!=null&&r.push(`${i}${t}${e};`)})}return r},[]).join(``)}parseStyles(t,n,r,i){let a=e=>e in this.classes?`.${this.classes[e]}`:e,o=t=>i&&r?`${r} ${t}`:t.match(e.globalPrefixRegex)?`${r?`${r} `:``}${t.replace(e.globalPrefixRegex,``)}`:a(t).replace(e.referenceRegex,(e,t)=>a(t)).replace(e.nestedRegex,r||``);return Object.keys(t).reduce((i,a)=>{let s=t[a];if(Kt(s)){if(a.match(e.globalRegex))Object.assign(n||i,this.parseStyles(s,i,r,!0));else if((a.match(e.nestedRegex)||a.match(e.globalPrefixRegex))&&n){let e=o(a);n[e]={},Object.assign(n[e],this.parseStyles(s,n,e))}else{let e=o(a);i[e]={};let t=e.match(/@/)?[]:[i,e];Object.assign(i[e],this.parseStyles(s,...t))}}else s!=null&&(i[a.match(/-/)?a:qt(a)]=s);return i},{})}getDecoratedAttributes(){let e=Jt(this.attributes,this)||{},t=Object.keys(e).reduce((t,n)=>(e[n]!==void 0&&e[n]!==null&&(t[n]=e[n]),t),{});return t[`data-${this.prefix}-uid`]=this.uid,t}toString(){let e=this.getDecoratedAttributes();return`<style${Object.keys(e).filter(e=>Xt.test(e)).map(t=>` ${t}="${Zt(e[t])}"`).join(``)}>${Qt(this.render())}</style>`}shouldAttachToDOM(){if(typeof document>`u`)return!1;let{prefix:e,uid:t}=this;return!document.querySelector(`style[data-${e}-uid="${t}"], link[data-${e}-uids~="${t}"]`)}attach(){let{registry:e}=this.constructor;if(e.some(({uid:e})=>e===this.uid)||e.push(this),this.shouldAttachToDOM()){this.el=document.createElement(`style`);let e=this.getDecoratedAttributes();Object.keys(e).forEach(t=>{this.el.setAttribute(t,e[t])}),this.el.textContent=this.render(),document.head.appendChild(this.el)}return this}destroy(){let{registry:e}=this.constructor,t=e.indexOf(this);return t>-1&&e.splice(t,1),this.el&&=(this.el.parentNode&&this.el.parentNode.removeChild(this.el),null),this}static toString(){return this.registry.join(``)}static toCSS(){return this.registry.map(e=>e.render()).join(``)}static getLinkAttributes(){return this.registry.reduce((e,{prefix:t,uid:n})=>{let r=`data-${t}-uids`;return Xt.test(r)&&(e[r]=e[r]?`${e[r]} ${n}`:n),e},{})}static destroy(){this.registry.slice().forEach(e=>e.destroy())}};C.classRegex=/^\w+$/,C.atRuleRegex=/^@/,C.atBlockRegex=/^@(media|supports|layer|container|scope|starting-style)\b/,C.globalRegex=/^@global$/,C.globalPrefixRegex=/^@global\s+/,C.referenceRegex=/\$(\w+)/g,C.nestedRegex=/&/g,C.prefix=`fun`,C.indent=`    `,C.registry=[],C.debug=!1;var en=(e,t)=>new C(e,t).attach(),tn=(e,t)=>e&&t?e+` `+t:``+(e||t),nn=e=>{let t=``;for(let n of e){if(!n)continue;let e=typeof n;if(e===`string`||e===`number`)t=tn(t,n);else if(Array.isArray(n))t=tn(t,nn(n));else if(e===`object`)for(let e in n)n[e]&&(t=tn(t,e))}return t},w=(...e)=>nn(e),T=e=>({"@layer rui":e}),E=`@media (prefers-reduced-motion: reduce)`,D=e=>({fontFamily:`var(--rui-typography-${e}-fontFamily)`,fontWeight:`var(--rui-typography-${e}-fontWeight)`,fontSize:`var(--rui-typography-${e}-fontSize)`,lineHeight:`var(--rui-typography-${e}-lineHeight)`}),O=e=>({outline:`2px solid ${e}`,outlineOffset:`2px`}),k=e=>`var(--rui-c-${e})`,A=e=>`var(--rui-ink, ${k(e)})`,j=(e,t)=>`color-mix(in srgb, ${e} ${Math.round(t*1e3)/10}%, transparent)`,rn=(e,t)=>e.reduce((e,n,r)=>(Object.assign(e,t(n,r)),e),{}),an=(e,t=`xs`,n=`xl`)=>{let r=[`xxs`,`xs`,`sm`,`md`,`lg`,`xl`,`xxl`,`xxxl`,`xxxxl`];return rn(r.slice(r.indexOf(t),r.indexOf(n)+1),e)},on={sm:640,md:768,lg:1024,xl:1280,xxl:1536},sn=e=>`(min-width: ${on[e]}px)`,cn=e=>`@media ${sn(e)}`,ln=e=>rn([`primary`,`secondary`,`neutral`,`error`,`warning`,`success`],e),M=en,un=Symbol(`field`),dn=Symbol(`media`),fn=Symbol(`dialog`),pn=Symbol(`aside`),mn=Symbol(`buttonGroup`),hn=Symbol(`table`),N=(e,t,n,r=n)=>e[n]!==void 0&&e[n]!==null?e[n]:t[r],{classes:gn}=M(T({root:{display:`inline-flex`,alignItems:`center`,justifyContent:`space-evenly`,gap:`var(--rui-spacing-xs)`,boxSizing:`border-box`,cursor:`pointer`,borderRadius:`var(--rui-borderRadius-sm)`,padding:`var(--rui-spacing-sm)`,maxHeight:`100%`,fontFamily:`var(--rui-typography-button-fontFamily)`,fontWeight:`var(--rui-typography-button-fontWeight)`,fontSize:`var(--rui-typography-button-fontSize)`,lineHeight:`var(--rui-typography-button-lineHeight)`,textTransform:`var(--rui-typography-button-textTransform)`,textDecoration:`var(--rui-typography-button-textDecoration)`,transition:`background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), color 0.15s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1), transform 0.15s cubic-bezier(0.4, 0, 0.2, 1)`,"&:where([data-disabled])":{cursor:`not-allowed`},'& > [data-slot^="icon-"]':{display:`inline-flex`},'&:where([data-size="sm"])':{fontSize:`var(--rui-fontSize-xs)`},'&:where([data-size="lg"])':{fontSize:`var(--rui-fontSize-xl)`},'&:where([data-shape="pill"])':{borderRadius:`var(--rui-borderRadius-full)`},'&:where([data-shape="circle"])':{borderRadius:`50%`,aspectRatio:`1 / 1`,maxHeight:`none`,padding:`var(--rui-spacing-xs)`,minWidth:`var(--rui-spacing-xxxxl)`,minHeight:`var(--rui-spacing-xxxxl)`,justifyContent:`center`},'&:where([data-shape="circle"]):where([data-size="sm"])':{padding:`var(--rui-spacing-xxs)`,minWidth:`var(--rui-spacing-xxl)`,minHeight:`var(--rui-spacing-xxl)`},'&:where([data-shape="circle"]):where([data-size="lg"])':{padding:`var(--rui-spacing-sm)`,minWidth:`calc(var(--rui-spacing-xxxxl) + var(--rui-spacing-sm))`,minHeight:`calc(var(--rui-spacing-xxxxl) + var(--rui-spacing-sm))`},'&:where([data-variant="solid"])':{border:`1px solid ${k(`main`)}`,color:j(k(`contrastMain`),.95),backgroundColor:k(`main`),"&:hover":{color:j(k(`contrastDark`),.95),backgroundColor:k(`dark`),borderColor:k(`dark`)},"&:where(:not([data-disabled])):active":{backgroundColor:k(`dark`),borderColor:k(`dark`),color:j(k(`contrastDark`),.95),boxShadow:`inset 0 1px 2px rgb(0 0 0 / 0.1)`,transform:`translateY(0.5px)`},"&:where([data-disabled])":{color:j(k(`contrastMain`),.6),backgroundColor:k(`light`),borderColor:k(`light`),boxShadow:`none`,transform:`none`,"&:hover":{color:j(k(`contrastMain`),.6),backgroundColor:k(`light`),borderColor:k(`light`)},"&:active":{color:j(k(`contrastMain`),.6),backgroundColor:k(`light`),borderColor:k(`light`),boxShadow:`none`,transform:`none`}}},'&:where([data-variant="outlined"])':{border:`1px solid ${A(`main`)}`,color:A(`foregroundMain`),backgroundColor:`transparent`,"&:hover":{backgroundColor:j(A(`light`),.14)},"&:where(:not([data-disabled])):active":{backgroundColor:j(A(`main`),.12),transform:`translateY(0.5px)`},"&:where([data-disabled])":{color:j(A(`foregroundLevel3`),.6),borderColor:j(A(`light`),.6),transform:`none`,"&:hover":{color:j(A(`foregroundLevel3`),.6),backgroundColor:`transparent`},"&:active":{transform:`none`,backgroundColor:`transparent`}}},'&:where([data-variant="plain"])':{border:`none`,background:`transparent`,color:A(`foregroundMain`),"&:hover":{color:A(`foregroundDark`),backgroundColor:j(A(`main`),.05)},"&:where(:not([data-disabled])):active":{color:A(`foregroundDark`),backgroundColor:j(A(`main`),.07),transform:`translateY(0.5px)`},"&:where([data-disabled])":{color:j(A(`foregroundLight`),.6),transform:`none`,"&:hover":{color:j(A(`foregroundLight`),.6),backgroundColor:`transparent`},"&:active":{backgroundColor:`transparent`,transform:`none`}}},'&:where([data-variant="soft"])':{"--rui-ink":`initial`,border:`1px solid transparent`,color:k(`foregroundMain`),backgroundColor:k(`backgroundLevel3`),"&:hover":{backgroundColor:k(`foregroundSoftLevel3`)},"&:where(:not([data-disabled])):active":{color:k(`foregroundLevel1`),backgroundColor:k(`foregroundSoftLevel2`),transform:`translateY(0.5px)`},"&:where([data-disabled])":{color:k(`foregroundSoftLevel2`),backgroundColor:k(`backgroundLevel3`),transform:`none`,"&:hover":{backgroundColor:k(`backgroundLevel3`)},"&:active":{transform:`none`}}},'&:where([data-variant="solid"]):where(:not([data-disabled])):focus-visible':O(j(k(`contrastMain`),.95)),'&:where([data-variant="outlined"], [data-variant="plain"], [data-variant="soft"]):where(:not([data-disabled])):focus-visible':O(A(`main`)),"&:where([data-current])":{fontWeight:`var(--rui-fontWeight-xl)`},'&:where([data-variant="outlined"][data-current])':{border:`1px solid ${A(`main`)}`,backgroundColor:j(A(`main`),.05),color:A(`foregroundDark`)},'&:where([data-variant="outlined"][data-current]):hover':{backgroundColor:j(A(`main`),.08),border:`1px solid ${A(`main`)}`,color:A(`foregroundDark`)},'&:where([data-variant="plain"][data-current])':{backgroundColor:j(A(`main`),.03),color:A(`foregroundDark`)},'&:where([data-variant="plain"][data-current]):hover':{backgroundColor:j(A(`main`),.05),color:A(`foregroundDark`)},'&:where([data-variant="soft"][data-current]:not([data-disabled]))':{color:k(`foregroundLevel1`),backgroundColor:k(`foregroundSoftLevel2`)},'&:where([data-variant="soft"][data-current]:not([data-disabled])):hover':{backgroundColor:k(`foregroundSoftLevel2`)},'&:where([data-variant="solid"][data-current])':{color:j(k(`contrastMain`),.98),backgroundColor:k(`dark`),border:`1px solid ${k(`dark`)}`,boxShadow:`none`},'&:where([data-variant="solid"][data-current]):hover':{color:j(k(`contrastDark`),.95),backgroundColor:k(`dark`),borderColor:k(`dark`)}},[E]:{root:{transition:`none`,"&:active":{transform:`none`}}}})),_n=class extends S{getDataAttributes(){let{props:e}=this,t=this.inject(mn);return{"data-rui":this.rui,"data-variant":N(e,t,`variant`)||`solid`,"data-color":N(e,t,`color`)||`neutral`,"data-size":N(e,t,`size`)||`md`,"data-shape":e.shape===`circle`||e.shape===`pill`?e.shape:!1,"data-disabled":!!e.disabled,"data-current":!!e.current}}handleClick(e){this.props.disabled?e.preventDefault():this.props.handleClick&&this.props.handleClick(e)}renderContent(){let{props:e}=this;return e.renderChildren?e.renderChildren():this.html`
            ${e.renderLeftIcon?this.html`<span data-slot="icon-left">${e.renderLeftIcon()}</span>`:null}
            <span data-slot="label">${e.label}</span>
            ${e.renderRightIcon?this.html`<span data-slot="icon-right">${e.renderRightIcon()}</span>`:null}
        `}},P=class extends _n{rui=`button`;template(){let{props:e}=this;return this.html`
            <button
                class="${w(gn.root,e.className)}"
                ${this.getDataAttributes()}
                id="${e.id}"
                type="${e.type||`button`}"
                disabled="${!!e.disabled}"
                aria-pressed="${typeof e.current==`boolean`&&String(e.current)}"
                aria-label="${e.ariaLabel}"
                aria-expanded="${typeof e.ariaExpanded==`boolean`&&String(e.ariaExpanded)}"
                aria-controls="${e.ariaControls}"
                aria-haspopup="${e.ariaHaspopup}"
                title="${e.title}"
                onClick=${e=>this.handleClick(e)}
            >
                ${this.renderContent()}
            </button>
        `}},vn=S.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/>
        </svg>
    `}),{classes:yn}=M(T({root:{borderRadius:`var(--rui-borderRadius-md)`,padding:`var(--rui-spacing-md)`,backgroundColor:`var(--rui-palette-neutral-backgroundLevel2)`,fontFamily:`var(--rui-fontFamily-body)`,fontSize:`var(--rui-typography-bodyMd-fontSize)`,lineHeight:`var(--rui-typography-bodyMd-lineHeight)`,"--rui-ink":`initial`,"&:where([data-color])":{color:k(`foregroundMain`)},'&:where([data-variant="outlined"])':{border:`1px solid ${j(k(`level1`),.4)}`},'&:where([data-variant="solid"])':{backgroundColor:k(`main`),color:k(`contrastMain`),"--rui-ink":k(`contrastMain`)},...an(e=>({[`&:where([data-shadow="${e}"])`]:{boxShadow:`var(--rui-shadow-${e})`}})),'&:where([data-interactive][data-variant="solid"]):focus-visible':O(j(k(`contrastMain`),.95)),'&:where([data-interactive][data-variant="outlined"]):focus-visible':O(k(`main`)),'&:where([data-interactive][data-variant="plain"]):focus-visible':O(k(`main`))}})),{classes:F}=M(T({'@global html:has([data-rui="dialog"]:modal)':{overflow:`hidden`},root:{padding:0,border:`none`,borderRadius:`var(--rui-borderRadius-md)`,background:`none`,color:`inherit`,maxWidth:`none`,maxHeight:`none`,overflow:`visible`,transition:`opacity 0.2s ease, scale 0.2s ease`,"&::backdrop":{backgroundColor:j(`var(--rui-palette-neutral-level3)`,.2),backdropFilter:`blur(5px)`,transition:`opacity 0.2s ease`},"&:where([data-top])":{marginBlockStart:`var(--rui-spacing-md)`},"&:where([data-bottom])":{marginBlockEnd:`var(--rui-spacing-md)`},"&:where([data-left])":{marginInlineStart:`var(--rui-spacing-md)`},"&:where([data-right])":{marginInlineEnd:`var(--rui-spacing-md)`},"&:focus-visible":O(j(`var(--rui-palette-neutral-level2)`,.75))},"@starting-style":{root:{opacity:0,scale:.95},"$root::backdrop":{opacity:0}},dialog:{position:`relative`,display:`flex`,flexDirection:`column`,maxHeight:`calc(var(--rui-viewport-height) * 0.9)`,maxWidth:`calc(var(--rui-viewport-width) * 0.9)`,width:`auto`,minWidth:`250px`,padding:`var(--rui-spacing-sm)`},header:{position:`relative`,display:`flex`,justifyContent:`center`,alignItems:`center`,minHeight:`var(--rui-spacing-xxxl)`,"& :where(button)":{position:`absolute`,top:0,insetInlineEnd:0,margin:0,padding:0,borderRadius:`50%`}},title:{fontSize:`var(--rui-fontSize-md)`,fontWeight:`var(--rui-fontWeight-md)`,textAlign:`center`,padding:0,margin:`var(--rui-spacing-xs)`},content:{flex:1,overflowY:`auto`,overflowX:`hidden`,padding:`var(--rui-spacing-md)`,minHeight:0,"&:focus-visible":O(j(`var(--rui-palette-neutral-level2)`,.75))},footer:{display:`flex`,justifyContent:`space-evenly`,paddingTop:`var(--rui-spacing-md)`,flexShrink:0},[E]:{root:{transition:`none`},"$root::backdrop":{transition:`none`}}})),bn=class extends S{template(){return this.html`
            <div class="${w(F.header,this.props.className)}" data-rui="dialog-header">
                ${this.renderContent()}
            </div>
        `}renderContent(){let{props:e}=this;if(e.renderChildren)return e.renderChildren();let t=this.inject(fn),n=N(e,t,`handleClose`);return this.html`
            ${e.title?this.html`
                <h2 class="${F.title}" data-slot="title" id="${N(e,t,`titleId`)}">${e.title}</h2>
            `:null}
            ${n&&e.closeButton?this.html`
                <${P}
                    handleClick=${n}
                    color="neutral"
                    variant="outlined"
                    size="sm"
                    ariaLabel="${e.closeButtonLabel||`Close`}"
                    title="${e.closeButtonLabel||`Close`}"
                >
                    <${vn} />
                </${P}>
            `:null}
        `}},xn=S.create`
    <div class="${({props:e})=>w(F.content,e.className)}" data-rui="dialog-content" tabindex="0">
        ${({props:e})=>e.renderChildren?e.renderChildren():null}
    </div>
`,Sn=S.create`
    <div class="${({props:e})=>w(F.footer,e.className)}" data-rui="dialog-footer">
        ${({props:e})=>e.renderChildren?e.renderChildren():null}
    </div>
`,I=class extends S{provide(){return{[fn]:{titleId:this.getTitleId(),handleClose:this.props.handleClose||null}}}template(){let{props:e}=this;return this.html`
            <dialog
                class="${w(F.root,e.className)}"
                data-rui="dialog"
                data-top="${!!e.top}"
                data-bottom="${!!e.bottom}"
                data-left="${!!e.left}"
                data-right="${!!e.right}"
                aria-labelledby="${e.labelledBy||!e.ariaLabel&&this.getTitleId()}"
                aria-label="${e.ariaLabel}"
                tabindex="-1"
                onClick=${e=>this.handleBackdropClick(e)}
            >
                <div
                    class="${w(yn.root,F.dialog)}"
                    data-slot="dialog"
                    data-variant="${e.variant||`outlined`}"
                    data-color="${e.color||`neutral`}"
                    data-shadow="${e.shadow}"
                >
                    ${e.renderChildren?e.renderChildren():null}
                </div>
            </dialog>
        `}getTitleId(){return this.props.labelledBy||`rui-dialog-${this.uid}-title`}handleBackdropClick(e){this.props.handleClose&&e.target===this.el&&this.props.handleClose()}onHydrate(){let e=this.el,t=document.activeElement,n=e=>{e.preventDefault(),this.props.handleClose&&this.props.handleClose()},r=()=>{this.destroyed||e.showModal()};e.addEventListener(`cancel`,n),e.addEventListener(`close`,r),e.showModal(),this.destroyQueue.push(()=>{e.removeEventListener(`cancel`,n),e.removeEventListener(`close`,r),e.open&&e.close(),t&&t.isConnected&&t.focus()})}};I.Header=bn,I.Content=xn,I.Footer=Sn;var Cn=e=>typeof matchMedia==`function`?matchMedia(e):null,wn=class extends l{static queries=Object.fromEntries(Object.keys(on).map(e=>[e,sn(e)]));get defaults(){return Object.fromEntries(this.matchQueries().map(([e,t])=>[e,!!t&&t.matches]))}listen(){let e=this.matchQueries().filter(([,e])=>e),t=e.map(([e,t])=>[t,t=>this.set(e,t.matches)]);return this.set(Object.fromEntries(e.map(([e,t])=>[e,t.matches]))),t.forEach(([e,t])=>e.addEventListener(`change`,t)),()=>t.forEach(([e,t])=>e.removeEventListener(`change`,t))}matchQueries(){return Object.entries(this.constructor.queries).map(([e,t])=>[e,Cn(t)])}},Tn=class extends S{onCreate(){this.model||=new wn}onHydrate(){this.destroyQueue.push(this.model.listen())}provide(){return{[dn]:this.model.toJSON()}}template(){return this.props.renderChildren()}},En=e((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.PathError=e.TokenData=void 0,e.compile=l,e.match=f;var t=`/`,n=e=>e,r=/^[$_\p{ID_Start}]$/u,i=/^[$\u200c\u200d\p{ID_Continue}]$/u;function a(e){return e.replace(/[.+*?^${}()[\]|/\\]/g,`\\$&`)}var o=class{constructor(e,t){this.tokens=e,this.originalPath=t}};e.TokenData=o;var s=class extends TypeError{constructor(e,t){let n=e;t&&(n+=`: ${t}`),n+=`; visit https://git.new/pathToRegexpError for info`,super(n),this.originalPath=t}};e.PathError=s;function c(e,t={}){let{encodePath:a=n}=t,c=[...e],l=0;function u(t){let n=[],o=``;function d(){o&&=(n.push({type:`text`,value:a(o)}),``)}for(;l<c.length;){let a=c[l++];if(a===t)return d(),n;if(a===`\\`){if(l===c.length)throw new s(`Unexpected end after \\ at index ${l}`,e);o+=c[l++]}else if(a===`:`||a===`*`){let t=a===`:`?`param`:`wildcard`,o=``;if(r.test(c[l]))do o+=c[l++];while(i.test(c[l]));else if(c[l]===`"`){let t=l;for(;l<c.length;){if(c[++l]===`"`){l++,t=0;break}c[l]===`\\`&&l++,o+=c[l]}if(t)throw new s(`Unterminated quote at index ${t}`,e)}if(!o)throw new s(`Missing parameter name at index ${l}`,e);d(),n.push({type:t,name:o})}else if(a===`{`)d(),n.push({type:`group`,tokens:u(`}`)});else{if(a===`}`||a===`(`||a===`)`||a===`[`||a===`]`||a===`+`||a===`?`||a===`!`)throw new s(`Unexpected ${a} at index ${l-1}`,e);o+=a}}if(t)throw new s(`Unexpected end at index ${l}, expected ${t}`,e);return d(),n}return new o(u(``),e)}function l(e,n={}){let{encode:r=encodeURIComponent,delimiter:i=t}=n,a=u((typeof e==`object`?e:c(e,n)).tokens,i,r);return function(e={}){let t=[],n=a(e,t);if(t.length)throw TypeError(`Missing parameters: ${t.join(`, `)}`);return n}}function u(e,t,n){let r=e.map(e=>d(e,t,n));return(e,t)=>{let n=``;for(let i of r)n+=i(e,t);return n}}function d(e,t,r){if(e.type===`text`)return()=>e.value;if(e.type===`group`){let n=u(e.tokens,t,r);return(e,t)=>{let r=t.length,i=n(e,t);return t.length===r?i:(t.length=r,``)}}let i=r||n;return e.type===`wildcard`&&r!==!1?(n,r)=>{let a=n[e.name];if(a==null)return r.push(e.name),``;if(!Array.isArray(a)||a.length===0)throw TypeError(`Expected "${e.name}" to be a non-empty array`);let o=``;for(let n=0;n<a.length;n++){if(typeof a[n]!=`string`)throw TypeError(`Expected "${e.name}/${n}" to be a string`);n>0&&(o+=t),o+=i(a[n])}return o}:(t,n)=>{let r=t[e.name];if(r==null)return n.push(e.name),``;if(typeof r!=`string`)throw TypeError(`Expected "${e.name}" to be a string`);return i(r)}}function f(e,r={}){let{decode:i=decodeURIComponent,delimiter:a=t}=r,{regexp:o,keys:s}=p(e,r),c=s.map(e=>i===!1?n:e.type===`param`?i:e=>e.split(a).map(i));return function(e){let t=o.exec(e);if(!t)return!1;let n=t[0],r=Object.create(null);for(let e=1;e<t.length;e++){if(t[e]===void 0)continue;let n=s[e-1],i=c[e-1];r[n.name]=i(t[e])}return{path:n,params:r}}}function p(e,n={}){let{delimiter:r=t,end:i=!0,sensitive:o=!1,trailing:l=!0}=n,u=[],d=``,f=0;function p(e){if(Array.isArray(e)){for(let t of e)p(t);return}let t=typeof e==`object`?e:c(e,n);m(t.tokens,0,[],e=>{if(f>=256)throw new s(`Too many path combinations`,t.originalPath);f>0&&(d+=`|`),d+=h(e,r,u,t.originalPath),f++})}p(e);let g=`^(?:${d})`;return l&&(g+=`(?:`+a(r)+`$)?`),g+=i?`$`:`(?=`+a(r)+`|$)`,{regexp:new RegExp(g,o?``:`i`),keys:u}}function m(e,t,n,r){for(;t<e.length;){let i=e[t++];if(i.type===`group`){let a=n.length;m(i.tokens,0,n,n=>m(e,t,n,r)),n.length=a}else n.push(i)}r(n)}function h(e,t,n,r){let i=``,o=``,c=``,l=0,u=0,d=0;function f(n,r){for(;n<e.length;){let i=e[n++];if(i.type===r)return!0;if(i.type===`text`&&i.value.includes(t))break}return!1}function p(t){let n=``;for(;t<e.length;){let r=e[t++];if(r.type!==`text`)break;n+=r.value}return n}for(;d<e.length;){let m=e[d++];if(m.type===`text`)i+=a(m.value),o+=m.value,l===2&&(c+=m.value),m.value.includes(t)&&(u=0);else if(m.type===`param`||m.type===`wildcard`){if(l&&!o)throw new s(`Missing text before "${m.name}" ${m.type}`,r);m.type===`param`?(i+=u&2?`(${g(t,o)}+)`:f(d,`wildcard`)?`(${g(t,p(d))}+)`:u&1?`(${g(t,o)}+|${a(o)})`:`(${g(t,``)}+)`,u|=l=1):(i+=u&2?`(${g(o,``)}+)`:c?`(${g(c,``)}+|${g(t,``)}+)`:`([^]+)`,c=``,u|=l=2),n.push(m),o=``}else throw TypeError(`Unknown token type: ${m.type}`)}return i}function g(e,t){return t.length>e.length?g(t,e):(e===t&&(t=``),t.length>1?`(?:(?!${a(e)}|${a(t)})[^])`:e.length>1?`(?:(?!${a(e)})[^${a(t)}])`:`[^${a(e+t)}]`)}}))();function Dn(e,t={}){let{baseUrl:n=``}=t,r=new Map,i=null,a=null,o=e=>{if(!n||!e.startsWith(n))return e;let t=e.slice(n.length);return t===``||t.startsWith(`/`)?t:e},s=e=>{let[t,n]=e.split(`#`)[0].split(`?`);return{pathname:o(t)||`/`,query:n}},c=e=>{let t=r.get(e);return t||(t=(0,En.match)(e,{decode:decodeURIComponent}),r.set(e,t)),t},l=(e,t)=>c(t)(e),u=t=>{let{pathname:n,query:r}=s(t);for(let t of e){let e=l(n,t.path);if(e)return{route:t,location:{path:t.path,params:e.params,query:Object.fromEntries(new URLSearchParams(r).entries()),test:e=>!!l(s(e).pathname,t.path)}}}return null},d=e=>{let t=e.split(`#`)[1],n=t;if(t)try{n=decodeURIComponent(t)}catch{}let r=n?document.getElementById(n):null;r?r.scrollIntoView({behavior:`instant`}):window.scrollTo({top:0,behavior:`instant`})},f=(e,t,n)=>{let{addToHistory:r=!0,replaceHistory:o=!1,resetScroll:s=!0}=t,c=u(e);if(!c){console.error(`No route matched:`,e);return}i?.abort();let{signal:l}=i=new AbortController;a=e.split(`#`)[0],r&&typeof window<`u`&&window.history[o?`replaceState`:`pushState`]({},``,e);let f=()=>{r&&s&&!l.aborted&&typeof window<`u`&&d(e)},p=c.route.action(c.location,{signal:l});return!p||typeof p.then!=`function`?(f(),p):Promise.resolve(p).then(e=>(f(),e),e=>{if(!l.aborted){if(n)return n(e);throw e}})};return{navigate:(e,t={})=>f(e,t),createUrl:(e,t={},r={})=>{let i=(0,En.compile)(e,{encode:encodeURIComponent})(t),a=new URLSearchParams(r).toString();return`${n}${a?`${i}?${a}`:i}`},delegateNavigation:e=>{let t=e=>{if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let t=e.target,n=typeof t?.closest==`function`?t.closest(`a[data-router]`):null;if(!n)return;let r=n.getAttribute(`target`),i=n.getAttribute(`rel`);if(n.hasAttribute(`download`)||r&&r!==`_self`||i&&i.split(/\s+/).includes(`external`))return;let o=typeof n.href==`string`?n.href:n.getAttribute(`href`);if(o===null)return;let s=new URL(o,window.location.href);if(s.origin!==window.location.origin)return;let c=s.pathname+s.search;s.hash&&c===a||(e.preventDefault(),f(c+s.hash,{},()=>window.location.replace(s.href)))};return e.addEventListener(`click`,t),()=>{e.removeEventListener(`click`,t)}},bindHistory:()=>{if(typeof window>`u`)return()=>{};let e=()=>{let e=window.location.pathname+window.location.search;e!==a&&f(e,{addToHistory:!1},()=>window.location.reload())};return window.addEventListener(`popstate`,e),()=>{window.removeEventListener(`popstate`,e)}}}}var On=`/docs/:page/`,kn=`/docs/`,An=`/api/`,L=e=>`/docs/${e}/`,jn=e=>`/docs/${e}.md`,R=e=>!(!e||e.params.notFound||e.path!==`/docs/:page/`),z=e=>R(e)?e.params.page:null,Mn=(e,t)=>e?.find(e=>e.slug===t)||null,{classes:Nn}=M(T({root:{margin:0,...Object.fromEntries([`h1`,`h2`,`h3`,`h4`,`titleLg`,`titleMd`,`titleSm`,`bodyLg`,`bodyMd`,`bodySm`,`caption`].map(e=>[`&:where([data-level="${e}"])`,D(e)]))}})),Pn={h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,titleLg:`h2`,titleMd:`h2`,titleSm:`h2`},Fn=({tag:e,props:t})=>e||Pn[t.level]||`p`,B=S.create`
    <${Fn}
        class="${({props:e})=>w(Nn.root,e.className)}"
        data-rui="text"
        data-level="${({props:e})=>e.level||`bodyMd`}"
    >
        ${({props:e})=>e.renderChildren?e.renderChildren():null}
    </${Fn}>
`,In=S.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.182 16.318A4.486 4.486 0 0 0 12.016 15a4.486 4.486 0 0 0-3.198 1.318M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z"/>
        </svg>
    `}),{classes:Ln}=M({root:{display:`flex`,justifyContent:`center`,alignItems:`center`,flexDirection:`column`,gap:`var(--rui-spacing-md)`,padding:`var(--rui-spacing-lg)`,margin:`0 auto`,maxWidth:`var(--rui-app-maxWidth)`,minHeight:`var(--rui-viewport-height)`},iconContainer:{display:`flex`,justifyContent:`center`,alignItems:`center`,width:`140px`,height:`140px`,borderRadius:`50%`,backgroundColor:`var(--rui-palette-neutral-main)`,color:`var(--rui-palette-warning-main)`}}),Rn=S.create`
    <div class="${Ln.root}">
        <div class="${Ln.iconContainer}">
            <${In} width="120" height="120" />
        </div>
        <${B} level="h1">
            404
        </${B}>
        <${B} level="h3" tag="h2">
            Page Not Found
        </${B}>
        <${B} level="bodyMd">
            The page you are looking for does not exist.
        </${B}>
    </div>
`,{classes:zn}=M({"@global":{html:{scrollBehavior:`smooth`},body:{margin:0,backgroundColor:`var(--rui-palette-neutral-backgroundLevel1)`,fontFamily:`var(--rui-fontFamily-body)`},"code, pre, kbd, samp":{fontVariantLigatures:`none`},"a.anchor, h2":{scrollMarginTop:`calc(var(--rui-app-appBarHeight) + var(--rui-spacing-xs))`}},root:{}}),Bn=e=>{let t=document.head.querySelector(`link[rel="alternate"][type="text/markdown"]`);e?(t||(t=document.createElement(`link`),t.rel=`alternate`,t.type=`text/markdown`,document.head.appendChild(t)),t.setAttribute(`href`,e)):t?.remove()},Vn=e=>{let{title:t,alternateName:n,tagline:r,description:i,siteUrl:a,githubUrl:o,npmUrl:s,version:c,AppBar:u,AppBarMenuContent:d,Cover:f,Description:p,Features:m,Readme:h,AboutSite:g,Docs:ee,docsPages:_,Footer:te}=e,ne=_[0],re=Mn(_,`api`)??ne,ie=e=>{let t=R(e)&&Mn(_,z(e));return t?[t.Content]:[]},ae=e=>{let l={"@type":`Person`,name:`Alberto Masuelli`,alternateName:`8tentaculos`,url:`https://github.com/8tentaculos`},u={siteName:t,type:`website`,image:`${a}/social-preview.png`,imageAlt:`${t} logo`},d={...u,title:`Not Found – ${t}`,description:i,url:null,markdownPath:null,structuredData:null};if(e.params.notFound)return d;if(R(e)){let n=Mn(_,z(e));if(!n)return d;let r=a+L(n.slug),s=n.description||i;return{...u,title:`${n.title} – ${t}`,description:s,type:`article`,modifiedTime:n.modified,url:r,markdownPath:jn(n.slug),structuredData:{"@context":`https://schema.org`,"@graph":[{"@type":`TechArticle`,headline:n.title,description:s,url:r,image:u.image,dateModified:n.modified,inLanguage:`en`,author:l,about:{"@type":`SoftwareSourceCode`,name:t,url:`${a}/`,codeRepository:o}},{"@type":`BreadcrumbList`,itemListElement:[{"@type":`ListItem`,position:1,name:t,item:`${a}/`},{"@type":`ListItem`,position:2,name:n.title,item:r}]}]}}}return{...u,title:`${t} – ${r}`,description:i,url:`${a}/`,markdownPath:`/index.md`,structuredData:{"@context":`https://schema.org`,"@graph":[{"@type":`WebSite`,name:t,alternateName:n,url:`${a}/`,inLanguage:`en`},{"@type":`SoftwareSourceCode`,name:t,description:i,url:`${a}/`,image:u.image,codeRepository:o,sameAs:[s],softwareVersion:c,programmingLanguage:`JavaScript`,license:`https://spdx.org/licenses/MIT.html`,author:l}]}}},oe=S.create`
        <div class="${zn.root}">
            <${u}
                location="${({props:e})=>e.location}"
                handleMenuClick="${({state:e})=>()=>{e.menuOpen=!0}}"
            />

            ${({state:e,props:t,inject:n,html:r})=>e.menuOpen&&d&&!n(dn).sm?r`<${I}
                    ariaLabel="Menu"
                    handleClose=${()=>{e.menuOpen=!1}}
                    shadow="lg"
                >
                    <${I.Header} closeButton closeButtonLabel="Close menu" />
                    <${I.Content}>
                        <${d}
                            location=${t.location}
                            handleClose=${()=>{e.menuOpen=!1}}
                        />
                    </${I.Content}>
                </${I}>`:null}

            ${({props:e,html:n})=>e.location.params.notFound?n`<main><${Rn} /></main>`:R(e.location)?Mn(_,z(e.location))?n`<${ee} location=${e.location} />`:n`<main><${Rn} /></main>`:n`
                    <main data-pagefind-body data-pagefind-meta="title:${t}">
                        <${f} />
                        ${p?n`<${p} />`:null}
                        <${m} />
                        <${h} />
                        ${g?n`<${g} />`:null}
                    </main>
                `}

            <${te} />
        </div>
    `.extend({onCreate(){this.state=new l({menuOpen:!1})}}),v=S.create(({model:e,html:t})=>t`
        <${Tn}>
            <${oe} location=${e.location} />
        </${Tn}>
    `).extend({onHydrate(){let{router:e}=this.props;e&&this.destroyQueue.push(e.delegateNavigation(this.el),e.bindHistory())},getMeta(){return ae(this.model.location)}});return v.route=async e=>{let t=new l({location:null,redirect:null}),n=async(e,{signal:n})=>{if(await Promise.all(ie(e).map(e=>e.load())),!n.aborted&&(t.location=e,typeof document<`u`)){let t=ae(e);document.title=t.title,Bn(t.markdownPath)}},r=e=>{let n=typeof window<`u`?window.location.hash:``;return t.redirect=e,i.navigate(`${e}${n}`,{replaceHistory:!0})},i=Dn([{path:On,action:n},{path:kn,action:()=>r(L(ne.slug))},{path:An,action:()=>r(L(re.slug))},{path:`/`,action:n},{path:`*notFound`,action:n}]),a=typeof window<`u`?window.location.pathname+window.location.search:null,o=a!==null&&e!==a;return await i.navigate(e,o?{replaceHistory:!0,resetScroll:!1}:{addToHistory:!1}),{model:t,router:i,lazies:ie(t.location)}},v},{classes:Hn}=M(T({section:{display:`flex`,alignItems:`center`,gap:`var(--rui-spacing-sm)`},left:{flex:`0 0 auto`,justifyContent:`flex-start`},center:{flex:`1 1 auto`,justifyContent:`center`},right:{flex:`0 0 auto`,justifyContent:`flex-end`}})),Un=(e,t)=>{let n=e===`top`?`borderBottom`:`borderTop`;return{root:{position:`sticky`,[e]:0,zIndex:`var(--rui-zIndex-${t}, 1000)`,display:`flex`,alignItems:`center`,minHeight:`56px`,padding:`var(--rui-spacing-sm) var(--rui-spacing-md)`,gap:`var(--rui-spacing-md)`,[n]:`1px solid ${j(`var(--rui-palette-neutral-foregroundSoftLevel3)`,.5)}`,transition:`background-color 0.2s ease, border-color 0.2s ease`,backgroundColor:`var(--rui-palette-neutral-backgroundLevel1)`,'&:where([data-variant="outlined"])':{[`${n}Color`]:k(`foregroundSoftLevel3`)},'&:where([data-variant="solid"])':{backgroundColor:k(`main`),[`${n}Color`]:k(`main`),color:k(`contrastMain`),"--rui-ink":k(`contrastMain`)}},[E]:{root:{transition:`none`}}}},Wn=class extends S{template(){let{props:e}=this;return this.html`
            <div class="${w(Hn.section,Hn[this.position],e.className)}" data-rui="${this.rui}">
                ${e.renderChildren?e.renderChildren():null}
            </div>
        `}},Gn=Wn.extend({rui:`app-bar-left`,position:`left`}),Kn=Wn.extend({rui:`app-bar-center`,position:`center`}),qn=Wn.extend({rui:`app-bar-right`,position:`right`}),{classes:Jn}=M(T(Un(`top`,`appBar`))),V=class extends S{template(){let{props:e}=this;return this.html`
            <header
                class="${w(Jn.root,e.className)}"
                data-rui="app-bar"
                data-variant="${e.variant||`outlined`}"
                data-color="${e.color||`neutral`}"
                aria-label="${e.ariaLabel}"
            >
                ${e.renderChildren?e.renderChildren():null}
            </header>
        `}};V.Left=Gn,V.Center=Kn,V.Right=qn;var H=class extends _n{rui=`button-link`;template(){let{props:e}=this;return this.html`
            <a
                class="${w(gn.root,e.className)}"
                ${this.getDataAttributes()}
                id="${e.id}"
                href="${!e.disabled&&e.href}"
                role="${e.disabled?`link`:!1}"
                target="${e.target}"
                rel="${e.target===`_blank`&&`noopener noreferrer`}"
                download="${e.download}"
                aria-disabled="${e.disabled?`true`:!1}"
                aria-current="${e.current?`page`:!1}"
                aria-label="${e.ariaLabel}"
                title="${e.title}"
                onClick=${e=>this.handleClick(e)}
            >
                ${this.renderContent()}
            </a>
        `}},{classes:Yn}=M(T({root:{display:`inline-flex`,alignItems:`center`,gap:`var(--rui-spacing-xxs)`,boxSizing:`border-box`,paddingBlock:`var(--rui-spacing-xxs)`,paddingInline:`var(--rui-spacing-sm)`,border:`1px solid transparent`,borderRadius:`var(--rui-borderRadius-full)`,fontFamily:`var(--rui-fontFamily-body)`,fontWeight:`var(--rui-fontWeight-md)`,fontSize:`var(--rui-fontSize-sm)`,lineHeight:`var(--rui-lineHeight-sm)`,whiteSpace:`nowrap`,verticalAlign:`middle`,'& > [data-slot="icon-left"]':{display:`inline-flex`},'&:where([data-size="sm"])':{paddingBlock:0,paddingInline:`var(--rui-spacing-xs)`,fontSize:`var(--rui-fontSize-xs)`},'&:where([data-size="lg"])':{paddingInline:`var(--rui-spacing-md)`,fontSize:`var(--rui-fontSize-md)`},'&:where([data-variant="solid"])':{backgroundColor:k(`main`),color:k(`contrastMain`)},'&:where([data-variant="soft"])':{"--rui-ink":`initial`,backgroundColor:k(`backgroundLevel3`),color:k(`foregroundMain`)},'&:where([data-variant="outlined"])':{borderColor:j(A(`main`),.6),color:A(`foregroundMain`)},'&:where([data-variant="plain"])':{color:A(`foregroundMain`)}}})),Xn=class extends S{template(){let{props:e}=this;return this.html`
            <span
                class="${w(Yn.root,e.className)}"
                data-rui="badge"
                data-variant="${e.variant||`solid`}"
                data-color="${e.color||`neutral`}"
                data-size="${e.size||`md`}"
            >
                ${e.renderLeftIcon?this.html`<span data-slot="icon-left">${e.renderLeftIcon()}</span>`:null}
                ${e.renderChildren?e.renderChildren():this.html`<span data-slot="label">${e.label}</span>`}
            </span>
        `}},{classes:Zn}=M(T({root:{overflow:`visible`,transition:`opacity 0.2s ease`},"@starting-style":{root:{opacity:0}},"@supports (anchor-name: --a)":{root:{"&:where([data-placement])":{inset:`auto`,margin:0,marginBlock:`var(--rui-spacing-xs)`,positionTryFallbacks:`flip-block, flip-inline, flip-block flip-inline`},...Object.fromEntries(Object.entries({"bottom-start":`block-end span-inline-end`,bottom:`block-end`,"bottom-end":`block-end span-inline-start`,"top-start":`block-start span-inline-end`,top:`block-start`,"top-end":`block-start span-inline-start`}).map(([e,t])=>[`&:where([data-placement="${e}"])`,{positionArea:t}]))}},[E]:{root:{transition:`none`}}})),Qn=class extends S{getPopoverAttributes({popover:e=`auto`,placement:t=`bottom-start`}={}){let{props:n}=this;return{"data-placement":n.anchorId?n.placement||t:!1,style:n.anchorId?`position-anchor: ${this.anchorName()}`:!1,popover:e}}anchorName(){return`--rui-popover-${this.uid}`}linkAnchor(){let e=this.props.anchorId?document.getElementById(this.props.anchorId):null;return e&&($n(e,this.anchorName()),this.destroyQueue.push(()=>er(e,this.anchorName()))),e}showPopover(e){this.el.matches(`:popover-open`)||this.el.showPopover(e?{source:e}:void 0)}hidePopover(){this.el.matches(`:popover-open`)&&this.el.hidePopover()}onHydrate(){let e=this.el,t=this.linkAnchor(),n=e=>{e.newState===`closed`&&!this.destroyed&&this.props.handleClose&&this.props.handleClose(e)};e.addEventListener(`toggle`,n),this.showPopover(t),this.destroyQueue.push(()=>{e.removeEventListener(`toggle`,n),this.hidePopover()})}},$n=(e,t)=>{let n=e.style.anchorName;e.style.anchorName=n&&n!==`none`?`${n}, ${t}`:t},er=(e,t)=>{e.style.anchorName=e.style.anchorName.split(`,`).map(e=>e.trim()).filter(e=>e&&e!==t).join(`, `),e.getAttribute(`style`)||e.removeAttribute(`style`)},tr=300,nr=100,{classes:rr}=M(T({root:{maxWidth:`280px`,padding:`var(--rui-spacing-xs) var(--rui-spacing-sm)`,border:`none`,borderRadius:`var(--rui-borderRadius-sm)`,backgroundColor:k(`main`),color:k(`contrastMain`),boxShadow:`var(--rui-shadow-sm)`,overflowWrap:`break-word`,...D(`bodySm`)}})),U=class extends Qn{template(){let{props:e}=this;return this.html`
            <div
                class="${w(Zn.root,rr.root,e.className)}"
                data-rui="tooltip"
                data-color="${e.color||`neutral`}"
                ${this.getPopoverAttributes({popover:`hint`,placement:`top`})}
                id="${this.getId()}"
                role="tooltip"
            >
                ${e.renderChildren?e.renderChildren():e.label}
            </div>
        `}getId(){return this.props.id||`rui-tooltip-${this.uid}`}onHydrate(){let e=this.el,t=this.linkAnchor();if(!t)return;let n=this.getId(),r,i=()=>{clearTimeout(r),this.showPopover(t)},a=()=>{clearTimeout(r),this.hidePopover()},o=(e,t)=>{clearTimeout(r),r=setTimeout(e,t)},s=e=>{e.pointerType!==`touch`&&o(i,tr)},c=()=>o(a,nr),l=()=>clearTimeout(r),u=e=>{e.target.matches(`:focus-visible`)&&i()},d=e=>{e.key===`Escape`&&a()},f={pointerenter:s,pointerleave:c,pointerdown:a,focusin:u,focusout:a},p={pointerenter:l,pointerleave:c};Object.entries(f).forEach(([e,n])=>t.addEventListener(e,n)),Object.entries(p).forEach(([t,n])=>e.addEventListener(t,n)),document.addEventListener(`keydown`,d),ar(t,n),this.destroyQueue.push(()=>{clearTimeout(r),Object.entries(f).forEach(([e,n])=>t.removeEventListener(e,n)),Object.entries(p).forEach(([t,n])=>e.removeEventListener(t,n)),document.removeEventListener(`keydown`,d),or(t,n),this.hidePopover()})}},ir=e=>(e.getAttribute(`aria-describedby`)||``).split(/\s+/).filter(Boolean),ar=(e,t)=>{let n=ir(e);n.includes(t)||e.setAttribute(`aria-describedby`,[...n,t].join(` `))},or=(e,t)=>{let n=ir(e).filter(e=>e!==t);n.length?e.setAttribute(`aria-describedby`,n.join(` `)):e.removeAttribute(`aria-describedby`)},sr=S.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"/>
        </svg>
    `}),cr=S.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"/>
        </svg>
    `}),lr=S.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"/>
        </svg>
    `}),{classes:ur}=M({root:{display:`flex`,alignItems:`center`},hiddenIfLight:{display:`var(--rui-app-hiddenIfLight)`},hiddenIfDark:{display:`var(--rui-app-hiddenIfDark)`}}),dr=e=>{document.documentElement.setAttribute(`data-color-scheme`,e)},fr=S.create`
    <div class="${ur.root}">
        <span class="${ur.hiddenIfDark}">
            <${P}
                id="color-scheme-dark"
                variant="plain"
                shape="circle"
                ariaLabel="Use dark mode"
                handleClick=${()=>dr(`dark`)}
            >
                <${lr} />
            </${P}>
            <${U} anchorId="color-scheme-dark" label="Dark mode" placement="bottom" />
        </span>
        <span class="${ur.hiddenIfLight}">
            <${P}
                id="color-scheme-light"
                variant="plain"
                shape="circle"
                ariaLabel="Use light mode"
                handleClick=${()=>dr(`light`)}
            >
                <${cr} />
            </${P}>
            <${U} anchorId="color-scheme-light" label="Light mode" placement="bottom" />
        </span>
    </div>
`,W=`:is([data-slot="input"], [data-slot="textarea"], [data-slot="select"])`,{classes:pr}=M(T({root:{display:`inline-flex`,alignItems:`center`,position:`relative`,"--rui-ink":`initial`,[`& > ${W}`]:{width:`100%`,padding:`var(--rui-spacing-sm)`,borderRadius:`var(--rui-borderRadius-sm)`,fontFamily:`var(--rui-fontFamily-body)`,fontSize:`var(--rui-fontSize-md)`,lineHeight:`var(--rui-lineHeight-md)`,boxSizing:`border-box`,minHeight:`calc(var(--rui-lineHeight-md) * var(--rui-fontSize-md) + 2 * var(--rui-spacing-sm))`,outline:`none`},[`&:where([data-size="sm"]) > ${W}`]:{padding:`var(--rui-spacing-xs) var(--rui-spacing-sm)`,fontSize:`var(--rui-fontSize-sm)`,lineHeight:`var(--rui-lineHeight-sm)`,minHeight:`calc(var(--rui-lineHeight-sm) * var(--rui-fontSize-sm) + 2 * var(--rui-spacing-xs))`},[`&:where([data-size="lg"]) > ${W}`]:{padding:`var(--rui-spacing-sm) var(--rui-spacing-md)`,fontSize:`var(--rui-fontSize-lg)`,lineHeight:`var(--rui-lineHeight-lg)`,minHeight:`calc(var(--rui-lineHeight-lg) * var(--rui-fontSize-lg) + 2 * var(--rui-spacing-sm))`},"&:where([data-color])":{color:k(`foregroundMain`),[`&:focus-within > ${W}`]:{borderColor:j(k(`level2`),.6)},[`& > ${W}:focus-visible`]:O(j(k(`level2`),.85)),[`& > ${W}`]:{border:`1px solid ${j(k(`level1`),.6)}`,backgroundColor:`var(--rui-palette-neutral-backgroundLevel1)`,color:`inherit`,"&:disabled":{border:`1px solid ${j(k(`level1`),.2)}`,backgroundColor:j(`var(--rui-palette-neutral-backgroundLevel3)`,.4),color:j(`var(--rui-palette-neutral-foregroundLevel3)`,.4)}}},'&:where([data-variant="solid"])':{color:j(k(`contrastMain`),.95),[`& > ${W}`]:{borderColor:k(`main`),backgroundColor:k(`main`),"&:disabled":{borderColor:j(k(`main`),.4),backgroundColor:j(k(`main`),.4),color:j(k(`contrastMain`),.4)}},[`&:focus-within > ${W}`]:{borderColor:k(`level3`)},[`& > ${W}:focus-visible`]:O(k(`level3`))},[`&:where([data-readonly]) > ${W}`]:{cursor:`default`,backgroundColor:j(`var(--rui-palette-neutral-backgroundLevel3)`,.35),color:`var(--rui-palette-neutral-foregroundLevel2)`},[`&:where([data-readonly]):focus-within > ${W}`]:{borderColor:j(`var(--rui-palette-neutral-level1)`,.45)},[`&:where([data-readonly]) > ${W}:focus-visible`]:O(j(`var(--rui-palette-neutral-level2)`,.55)),[`&:where([data-readonly][data-variant="solid"]) > ${W}`]:{backgroundColor:j(`var(--rui-palette-neutral-backgroundLevel3)`,.5),color:`var(--rui-palette-neutral-foregroundLevel2)`,borderColor:j(`var(--rui-palette-neutral-level2)`,.5)},"&:where([data-invalid])":{[`& > ${W}`]:{borderColor:`var(--rui-palette-error-main)`,backgroundColor:`var(--rui-palette-neutral-backgroundLevel1)`,color:`inherit`},[`&:focus-within > ${W}`]:{borderColor:`var(--rui-palette-error-dark)`},[`& > ${W}:focus-visible`]:O(`var(--rui-palette-error-main)`)},'&:where([data-invalid][data-variant="solid"])':{[`& > ${W}`]:{borderColor:`var(--rui-palette-error-main)`,backgroundColor:`var(--rui-palette-error-main)`,color:j(`var(--rui-palette-error-contrastMain)`,.95)},[`&:focus-within > ${W}`]:{borderColor:`var(--rui-palette-error-dark)`},[`& > ${W}:focus-visible`]:O(`var(--rui-palette-error-level3)`)},'& > [data-slot="textarea"]':{resize:`vertical`},'& > [data-slot="select"]':{appearance:`none`,cursor:`pointer`,"&:disabled":{cursor:`not-allowed`}},'& > :is([data-slot^="icon-"], [data-slot="indicator"])':{position:`absolute`,display:`inline-flex`,alignItems:`center`},[`&:where(:has(> [data-slot="icon-left"])) > ${W}`]:{paddingInlineStart:`var(--rui-spacing-xxxxl)`},'& > [data-slot="icon-left"]':{insetInlineStart:0,"& > svg":{marginInlineStart:`var(--rui-spacing-sm)`},"& > button":{borderStartEndRadius:0,borderEndEndRadius:0}},[`&:where(:has(> :is([data-slot="icon-right"], [data-slot="indicator"]))) > ${W}`]:{paddingInlineEnd:`var(--rui-spacing-xxxxl)`},'& > [data-slot="icon-right"]':{insetInlineEnd:0,"& > svg":{marginInlineEnd:`var(--rui-spacing-sm)`},"& > button":{borderStartStartRadius:0,borderEndStartRadius:0}},'& > [data-slot="indicator"]':{insetInlineEnd:0,marginInlineEnd:`var(--rui-spacing-sm)`,pointerEvents:`none`},'&:where([data-disabled]) > [data-slot="indicator"]':{opacity:.4}}})),mr={handleChange:`onChange`,handleInput:`onInput`,handleKeyUp:`onKeyUp`,handleKeyDown:`onKeyDown`,handleFocusIn:`onFocusIn`,handleFocusOut:`onFocusOut`},hr=class extends S{getDataAttributes(){let{props:e}=this;return{"data-rui":this.rui,"data-variant":e.variant||`outlined`,"data-color":e.color||`neutral`,"data-size":e.size||`md`,"data-disabled":!!e.disabled,"data-readonly":!!e.readonly,"data-invalid":this.isInvalid()}}isInvalid(){return!!N(this.props,this.inject(un),`invalid`)}getControlAttributes(e,t={}){let{props:n}=this,r=this.inject(un),i={...n.toJSON(),id:N(n,r,`id`),required:N(n,r,`required`)},a=[n.ariaDescribedby,r.describedBy].filter(Boolean).join(` `)||null;return[...e.map(e=>[e,e]),...Object.entries(t)].reduce((e,[t,n])=>(e[n]=i[t],e),{"aria-invalid":this.isInvalid()?`true`:!1,"aria-label":n.ariaLabel,"aria-describedby":a})}getHandlers(){return Object.keys(mr).reduce((e,t)=>(this.props[t]&&(e[mr[t]]=e=>this.props[t](e)),e),{})}},gr=[`id`,`type`,`value`,`name`,`disabled`,`required`,`autocomplete`,`inputmode`,`list`,`min`,`max`,`step`,`maxlength`,`minlength`,`pattern`,`placeholder`,`readonly`,`spellcheck`],_r={htmlSize:`size`},vr=class extends hr{rui=`input`;template(){let{props:e}=this;return this.html`
            <div class="${w(pr.root,e.className)}" ${this.getDataAttributes()}>
                ${e.renderLeftIcon?this.html`<span data-slot="icon-left">${e.renderLeftIcon()}</span>`:null}
                <input
                    data-slot="input"
                    ${this.getControlAttributes(gr,_r)}
                    ${this.getHandlers()}
                />
                ${e.renderRightIcon?this.html`<span data-slot="icon-right">${e.renderRightIcon()}</span>`:null}
            </div>
        `}},yr=S.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"/>
        </svg>
    `}),{classes:br}=M({dialog:{"&[data-top]":{marginBlockStart:`min(12vh, 96px)`},'& [data-slot="dialog"]':{width:`min(640px, calc(100vw - 2 * var(--rui-spacing-md)))`}},input:{width:`100%`,boxSizing:`border-box`},status:{margin:`var(--rui-spacing-sm) 0 0`,color:`var(--rui-palette-neutral-foregroundLevel3)`,fontSize:`var(--rui-fontSize-sm)`,"&:empty":{display:`none`}},results:{listStyle:`none`,margin:`var(--rui-spacing-sm) 0 0`,padding:0,display:`flex`,flexDirection:`column`,gap:`var(--rui-spacing-xs)`,"& ul":{listStyle:`none`,margin:`0 0 0 var(--rui-spacing-md)`,padding:`0 0 0 var(--rui-spacing-sm)`,borderInlineStart:`1px solid ${j(`var(--rui-palette-neutral-foregroundLevel3)`,.3)}`},"& a":{display:`block`,padding:`var(--rui-spacing-xs) var(--rui-spacing-sm)`,borderRadius:`var(--rui-borderRadius-sm)`,color:`var(--rui-palette-neutral-foregroundLevel2)`,textDecoration:`none`,fontSize:`var(--rui-fontSize-sm)`},"& a:hover, & a:focus-visible":{backgroundColor:j(`var(--rui-palette-primary-main)`,.1),outline:`none`},"& a strong":{display:`block`,color:`var(--rui-palette-neutral-foregroundLevel1)`,fontSize:`var(--rui-fontSize-md)`},"& mark":{backgroundColor:j(`var(--rui-palette-primary-main)`,.25),color:`inherit`,borderRadius:`2px`}}}),xr=`/pagefind/pagefind.js`,Sr=8,Cr=3,wr=e=>S.markAsSafeHTML(e.replace(/<(?!\/?mark>)[^>]*>/g,``)),Tr=e=>e.target instanceof Element&&e.target.closest(`input, textarea, select, [contenteditable]`)!==null,Er=(e,{url:t,title:n,excerpt:r})=>e`
    <a href="${t}" data-router>
        <strong>${n}</strong>
        <span>${r}</span>
    </a>
`,Dr=S.create`
    <div>
        <${P}
            id="app-bar-search"
            variant="plain"
            shape="circle"
            ariaLabel="Search"
            ariaHaspopup="dialog"
            attributes=${{"aria-keyshortcuts":`Control+K Meta+K /`}}
            handleClick="${e=>()=>e.open()}"
        >
            <${yr} />
        </${P}>
        <${U} anchorId="app-bar-search" label="Search (Ctrl K)" placement="bottom" />
        ${e=>e.state.isOpen?e.html`
            <${I}
                className="${br.dialog}"
                ariaLabel="Search the documentation"
                handleClose=${()=>e.close()}
                shadow="lg"
                top
            >
                <${I.Content}>
                    <${vr}
                        className="${br.input}"
                        type="text"
                        inputmode="search"
                        ariaLabel="Search the documentation"
                        placeholder="Search the documentation"
                        autocomplete="off"
                        spellcheck=${!1}
                        value="${e.state.query}"
                        renderLeftIcon=${()=>e.html`<${yr} width="18" height="18" />`}
                        handleInput=${t=>e.search(t.target.value)}
                        handleKeyDown=${t=>{t.key===`Enter`&&e.openFirstResult()}}
                    />
                    <p class="${br.status}" role="status">${e.statusText()}</p>
                    <ul class="${br.results}" onClick=${()=>setTimeout(()=>e.close())}>
                        ${e.state.results.map(t=>e.html`
                            <li>
                                ${Er(e.html,t)}
                                ${t.sections.length?e.html`
                                    <ul>
                                        ${t.sections.map(t=>e.html`<li>${Er(e.html,t)}</li>`)}
                                    </ul>
                                `:null}
                            </li>
                        `)}
                    </ul>
                </${I.Content}>
            </${I}>
        `:null}
    </div>
`.extend({onCreate(){this.state=new l({isOpen:!1,query:``,results:[],status:`idle`}),this.pagefind=null},onHydrate(){let e=e=>{(e.key===`k`&&(e.ctrlKey||e.metaKey)||e.key===`/`&&!e.ctrlKey&&!e.metaKey&&!Tr(e))&&!this.state.isOpen&&(e.preventDefault(),this.open())};document.addEventListener(`keydown`,e),this.destroyQueue.push(()=>document.removeEventListener(`keydown`,e))},open(){this.state.isOpen=!0,this.loadPagefind(),this.el.querySelector(`[data-rui="dialog"] input`)?.focus()},close(){this.state.isOpen=!1},loadPagefind(){return this.pagefind??=import(xr).catch(()=>(this.state.status=`unavailable`,null)),this.pagefind},async search(e){this.state.query=e;let t=await this.loadPagefind();if(!t)return;if(!e.trim()){this.state.set({results:[],status:`idle`});return}this.state.status=`searching`;let n=await t.debouncedSearch(e,{},150);if(!n)return;let r=await Promise.all(n.results.slice(0,Sr).map(e=>e.data()));e===this.state.query&&this.state.set({status:`done`,results:r.map(e=>({url:e.url,title:e.meta.title,excerpt:wr(e.excerpt),sections:e.sub_results.filter(t=>t.url.includes(`#`)&&t.title!==e.meta.title).slice(0,Cr).map(e=>({url:e.url,title:e.title,excerpt:wr(e.excerpt)}))}))})},openFirstResult(){this.el.querySelector(`.${br.results} a`)?.click()},statusText(){let{status:e,results:t}=this.state;return e===`unavailable`?`Search is available in the static build.`:e===`done`&&!t.length?`No results.`:e===`done`?`${t.length} ${t.length===1?`page`:`pages`} found.`:``}}),Or=S.create`
    <svg class="${({props:e})=>e.className||``}" width="${({props:e})=>e.width||`24`}" height="${({props:e})=>e.height||`24`}" xmlns="http://www.w3.org/2000/svg" fill="currentColor" aria-hidden="true" viewBox="0 0 30 30">
        <path d="M15,3C8.373,3,3,8.373,3,15c0,5.623,3.872,10.328,9.092,11.63C12.036,26.468,12,26.28,12,26.047v-2.051 c-0.487,0-1.303,0-1.508,0c-0.821,0-1.551-0.353-1.905-1.009c-0.393-0.729-0.461-1.844-1.435-2.526 c-0.289-0.227-0.069-0.486,0.264-0.451c0.615,0.174,1.125,0.596,1.605,1.222c0.478,0.627,0.703,0.769,1.596,0.769 c0.433,0,1.081-0.025,1.691-0.121c0.328-0.833,0.895-1.6,1.588-1.962c-3.996-0.411-5.903-2.399-5.903-5.098 c0-1.162,0.495-2.286,1.336-3.233C9.053,10.647,8.706,8.73,9.435,8c1.798,0,2.885,1.166,3.146,1.481C13.477,9.174,14.461,9,15.495,9 c1.036,0,2.024,0.174,2.922,0.483C18.675,9.17,19.763,8,21.565,8c0.732,0.731,0.381,2.656,0.102,3.594 c0.836,0.945,1.328,2.066,1.328,3.226c0,2.697-1.904,4.684-5.894,5.097C18.199,20.49,19,22.1,19,23.313v2.734 c0,0.104-0.023,0.179-0.035,0.268C23.641,24.676,27,20.236,27,15C27,8.373,21.627,3,15,3z"></path>
    </svg>
`,kr=S.create`
    <svg class="${({props:e})=>e.className||``}" width="${({props:e})=>e.width||`24`}" height="${({props:e})=>e.height||`24`}" xmlns="http://www.w3.org/2000/svg" fill="currentColor" aria-hidden="true" viewBox="0 0 32 32">
        <path d="M 0 10 L 0 21 L 9 21 L 9 23 L 16 23 L 16 21 L 32 21 L 32 10 L 0 10 z M 1.7773438 11.777344 L 8.8886719 11.777344 L 8.890625 11.777344 L 8.890625 19.445312 L 7.1113281 19.445312 L 7.1113281 13.556641 L 5.3339844 13.556641 L 5.3339844 19.445312 L 1.7773438 19.445312 L 1.7773438 11.777344 z M 10.667969 11.777344 L 17.777344 11.777344 L 17.779297 11.777344 L 17.779297 19.443359 L 14.222656 19.443359 L 14.222656 21.222656 L 10.667969 21.222656 L 10.667969 11.777344 z M 19.556641 11.777344 L 30.222656 11.777344 L 30.224609 11.777344 L 30.224609 19.445312 L 28.445312 19.445312 L 28.445312 13.556641 L 26.667969 13.556641 L 26.667969 19.445312 L 24.890625 19.445312 L 24.890625 13.556641 L 23.111328 13.556641 L 23.111328 19.445312 L 19.556641 19.445312 L 19.556641 11.777344 z M 14.222656 13.556641 L 14.222656 17.667969 L 16 17.667969 L 16 13.556641 L 14.222656 13.556641 z"></path>
    </svg>
`,{classes:G}=M({root:{boxSizing:`border-box`,height:`var(--rui-app-appBarHeight)`,backgroundColor:j(`var(--rui-palette-neutral-backgroundLevel2)`,.75),backdropFilter:`saturate(1.4) blur(12px)`,position:`fixed`,top:0,left:0,right:0,zIndex:1e3},leftContent:{display:`flex`,alignItems:`center`,gap:`var(--rui-spacing-sm)`},version:{display:`flex`,textDecoration:`none`},rightContent:{display:`flex`,alignItems:`center`,gap:`var(--rui-spacing-sm)`},navLinks:{display:`none`,"& ul":{display:`flex`,alignItems:`center`,listStyle:`none`,padding:0,margin:0,gap:`var(--rui-spacing-sm)`}},menuButton:{display:`flex`},hiddenIfLight:{display:`var(--rui-app-hiddenIfLight)`},hiddenIfDark:{display:`var(--rui-app-hiddenIfDark)`},logoInactive:{opacity:.5},menuContent:{display:`flex`,justifyContent:`center`,"& ul":{display:`flex`,flexDirection:`column`,alignItems:`center`,gap:`var(--rui-spacing-md)`,listStyle:`none`,padding:0,margin:`var(--rui-spacing-md) 0`}},[cn(`sm`)]:{$navLinks:{display:`block`},$menuButton:{display:`none`}}}),Ar=e=>{let{logoAlt:t,playgroundUrl:n,githubUrl:r,npmUrl:i,version:a,changelogUrl:o,docsHref:s=kn}=e,c=S.create`
        <nav class="${G.menuContent}" aria-label="Main">
            <ul>
                <li>
                    <${H}
                        href="${s}"
                        attributes=${{"data-router":!0}}
                        label="Documentation"
                        variant="plain"
                        size="lg"
                        color="${({props:e})=>R(e.location)?`primary`:`neutral`}"
                        current="${({props:e})=>R(e.location)}"
                        handleClick="${({props:e})=>e.handleClose}"
                    />
                </li>
                <li>
                    <${H}
                        href="${n}"
                        target="_blank"
                        label="Playground"
                        variant="plain"
                        size="lg"
                        handleClick="${({props:e})=>e.handleClose}"
                    />
                </li>
                <li>
                    <${H}
                        href="${r}"
                        target="_blank"
                        label="GitHub"
                        variant="plain"
                        size="lg"
                        renderLeftIcon="${({html:e})=>()=>e`<${Or} />`}"
                        handleClick="${({props:e})=>e.handleClose}"
                    />
                </li>
                <li>
                    <${H}
                        href="${i}"
                        target="_blank"
                        label="npm"
                        variant="plain"
                        size="lg"
                        renderLeftIcon="${({html:e})=>()=>e`<${kr} />`}"
                        handleClick="${({props:e})=>e.handleClose}"
                    />
                </li>
            </ul>
        </nav>
    `;return{AppBar:S.create`
        <${V} className="${G.root}">
            <${V.Left}>
                <div class="${G.leftContent}">
                    <a href="/" class="${({props:e})=>e.location.params.notFound||!e.location.test(`/`)?G.logoInactive:``}" aria-current="${({props:e})=>e.location.test(`/`)?`page`:null}" data-router>
                        <img height="24" class="${G.hiddenIfLight}" alt="${t}" src="/logo-dark.svg">
                        <img height="24" class="${G.hiddenIfDark}" alt="${t}" src="/logo.svg">
                    </a>
                    <a id="app-bar-version" class="${G.version}" href="${o}" target="_blank">
                        <${Xn} label="${`v${a}`}" variant="soft" size="sm" />
                    </a>
                    <${U} anchorId="app-bar-version" label="Changelog" placement="bottom" />
                </div>
            </${V.Left}>
            <${V.Center}>
            </${V.Center}>
            <${V.Right}>
                <div class="${G.rightContent}">
                    <nav class="${G.navLinks}" aria-label="Main">
                        <ul>
                            <li>
                                <${H}
                                    href="${s}"
                                    attributes=${{"data-router":!0}}
                                    label="Documentation"
                                    variant="plain"
                                    color="${({props:e})=>R(e.location)?`primary`:`neutral`}"
                                    current="${({props:e})=>R(e.location)}"
                                />
                            </li>
                            <li>
                                <${H}
                                    href="${n}"
                                    target="_blank"
                                    label="Playground"
                                    variant="plain"
                                />
                            </li>
                            <li>
                                <${H}
                                    id="app-bar-github"
                                    href="${r}"
                                    target="_blank"
                                    variant="plain"
                                    shape="circle"
                                    ariaLabel="GitHub"
                                >
                                    <${Or} />
                                </${H}>
                                <${U} anchorId="app-bar-github" label="GitHub repository" placement="bottom" />
                            </li>
                            <li>
                                <${H}
                                    id="app-bar-npm"
                                    href="${i}"
                                    target="_blank"
                                    variant="plain"
                                    shape="circle"
                                    ariaLabel="npm"
                                >
                                    <${kr} />
                                </${H}>
                                <${U} anchorId="app-bar-npm" label="npm package" placement="bottom" />
                            </li>
                        </ul>
                    </nav>
                    <${Dr} />
                    <${fr} />
                    <div class="${G.menuButton}">
                        <${P}
                            variant="plain"
                            shape="circle"
                            size="lg"
                            ariaLabel="Menu"
                            ariaHaspopup="dialog"
                            handleClick="${({props:e})=>e.handleMenuClick}"
                        >
                            <${sr} />
                        </${P}>
                    </div>
                </div>
            </${V.Right}>
        </${V}>
    `,AppBarMenuContent:c}},jr=[`button`,`a`,`input`,`select`,`textarea`,`summary`],K=class extends S{template(){let{props:e}=this,t=this.tag||`div`,n=!!e.interactive&&!jr.includes(t.toLowerCase());return this.html`
            <${t}
                class="${w(yn.root,e.className)}"
                data-rui="surface"
                data-variant="${e.variant||`outlined`}"
                data-color="${e.color||`neutral`}"
                data-shadow="${e.shadow}"
                data-interactive="${!!e.interactive}"
                tabindex="${n?`0`:!1}"
                role="${n&&e.handleClick?`button`:!1}"
                aria-label="${e.ariaLabel}"
                onClick=${t=>e.handleClick&&e.handleClick(t)}
                onKeyDown=${e=>this.handleKeyDown(e,n)}
            >
                ${e.renderChildren?e.renderChildren():null}
            </${t}>
        `}handleKeyDown(e,t){t&&this.props.handleClick&&e.target===this.el&&(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),this.props.handleClick(e))}},{classes:Mr}=M({root:{maxWidth:`var(--rui-app-maxWidth)`,margin:`0 auto var(--rui-spacing-xxxxl)`,padding:`var(--rui-spacing-lg)`,color:`var(--rui-palette-neutral-foregroundLevel2)`},panel:{display:`flex`,flexDirection:`column`,alignItems:`flex-start`,padding:`var(--rui-spacing-xl)`,"& a":{color:`var(--rui-palette-primary-foregroundMain)`,textDecoration:`none`,"&:visited, &:active":{color:`var(--rui-palette-primary-foregroundMain)`},"&:hover":{color:`var(--rui-palette-primary-foregroundDark)`,textDecoration:`underline`}}},text:{margin:`0 0 var(--rui-spacing-lg)`},lastText:{margin:0}}),Nr=e=>{let{projectName:t,projectGithubUrl:n}=e;return S.create`
        <section id="how-this-site-is-built" class="${Mr.root}">
            <${K} className="${Mr.panel}" variant="outlined" shadow="xs">
                <${B} level="h2">How this website is built</${B}>
                <${B} level="bodyLg" className="${Mr.text}">
                    This website is built with
                    <a href="https://rasti.js.org" target="_blank">Rasti</a> and
                    <a href="https://cssfun.js.org" target="_blank">CSSFUN</a>, using the
                    Static scaffold provided by
                    <a href="https://github.com/8tentaculos/create-rasti" target="_blank">create-rasti</a>.
                </${B}>
                <${B} level="bodyMd" className="${Mr.text}">
                    The Static template writes each public route as HTML that can be hosted
                    on services such as GitHub Pages. This combines fast static delivery and
                    SEO-friendly pages with fluid SPA navigation once Rasti hydrates the
                    markup in the browser.
                </${B}>
                <${B} level="bodyMd" className="${Mr.lastText}">
                    The home page and documentation are generated directly from the
                    Markdown in the
                    <a href="${n}" target="_blank">${t} repository</a>,
                    keeping the published website aligned with the project source.
                </${B}>
            </${K}>
        </section>
    `},{classes:q}=M({root:{position:`relative`,display:`flex`,justifyContent:`center`,alignItems:`center`,flexDirection:`column`,gap:`var(--rui-spacing-md)`,padding:`var(--rui-spacing-xxxxl) var(--rui-spacing-lg) calc(var(--rui-spacing-xxxxl) * 1.5)`,textAlign:`center`,backgroundColor:`var(--rui-palette-neutral-backgroundLevel2)`,"&::before":{content:`""`,position:`absolute`,top:0,left:0,right:0,height:`3px`,background:`linear-gradient(90deg, var(--rui-palette-primary-main), var(--rui-palette-secondary-main))`},"& a":{color:`var(--rui-palette-primary-foregroundMain)`,textDecoration:`none`,textUnderlineOffset:`3px`,"&:visited, &:active":{color:`var(--rui-palette-primary-foregroundMain)`},"&:hover":{textDecoration:`underline`,color:`var(--rui-palette-primary-foregroundDark)`}}},license:{color:`var(--rui-palette-neutral-foregroundLevel1)`,letterSpacing:`0.01em`},text:{color:`var(--rui-palette-neutral-foregroundLevel3)`,letterSpacing:`0.02em`},llmsLine:{marginTop:`var(--rui-spacing-lg)`},llms:{display:`inline-block`,marginLeft:`var(--rui-spacing-xs)`,padding:`1px var(--rui-spacing-sm)`,fontFamily:`var(--rui-fontFamily-code)`,fontSize:`0.9em`,border:`1px solid ${j(`var(--rui-palette-primary-main)`,.4)}`,borderRadius:`var(--rui-borderRadius-full)`,backgroundColor:j(`var(--rui-palette-primary-main)`,.08)}}),Pr=e=>{let{licenseUrl:t,startYear:n}=e;return S.create`
        <footer class="${q.root}">
            <${B} level="titleMd" tag="p" className="${q.license}">
                Released under the <a href="${t}" target="_blank">MIT License</a>
            </${B}>
            <${B} level="bodySm" tag="p" className="${q.text}">
                Copyright © ${()=>{let e=new Date().getFullYear();return e===n?e:`${n}–${e}`}} by <a href="https://github.com/8tentaculos/" target="_blank">8tentaculos</a>
            </${B}>
            <${B} level="bodySm" tag="p" className="${w(q.text,q.llmsLine)}">
                Docs for LLMs:<a class="${q.llms}" href="/llms.txt">llms.txt</a>
            </${B}>
        </footer>
    `},Fr=S.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 7.5V6.108c0-1.135.845-2.098 1.976-2.192.373-.03.748-.057 1.123-.08M15.75 18H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08M15.75 18.75v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5A3.375 3.375 0 0 0 6.375 7.5H5.25m11.9-3.664A2.251 2.251 0 0 0 15 2.25h-1.5a2.251 2.251 0 0 0-2.15 1.586m5.8 0c.065.21.1.433.1.664v.75h-6V4.5c0-.231.035-.454.1-.664M6.75 7.5H4.875c-.621 0-1.125.504-1.125 1.125v12c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V16.5a9 9 0 0 0-9-9Z"/>
        </svg>
    `}),Ir=S.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/>
        </svg>
    `}),{classes:Lr}=M({root:{"--rui-ink":`#abb2bf`,display:`inline-flex`,alignItems:`center`,gap:`var(--rui-spacing-sm)`,maxWidth:`100%`,boxSizing:`border-box`,padding:`var(--rui-spacing-xs) var(--rui-spacing-xs) var(--rui-spacing-xs) var(--rui-spacing-lg)`,borderRadius:`var(--rui-borderRadius-sm)`,boxShadow:`var(--rui-shadow-xs)`,backgroundColor:`#282c34`},prompt:{fontFamily:`var(--rui-fontFamily-code)`,fontSize:`var(--rui-fontSize-md)`,color:`#5c6370`,userSelect:`none`},command:{fontFamily:`var(--rui-fontFamily-code)`,fontSize:`var(--rui-fontSize-md)`,color:`#abb2bf`,whiteSpace:`nowrap`,overflowX:`auto`,userSelect:`all`},status:{position:`absolute`,width:`1px`,height:`1px`,padding:0,margin:`-1px`,overflow:`hidden`,clip:`rect(0, 0, 0, 0)`,whiteSpace:`nowrap`,border:0}}),Rr=2e3,zr=S.create`
    <div class="${Lr.root}">
        <span class="${Lr.prompt}" aria-hidden="true">$</span>
        <code class="${Lr.command}">${({props:e})=>e.command}</code>
        <${P}
            id="install-command-copy"
            variant="plain"
            color="neutral"
            size="sm"
            shape="circle"
            ariaLabel="Copy install command"
            handleClick="${e=>()=>e.copy()}"
        >
            ${({state:e,html:t})=>e.copied?t`<${Ir} width="18" height="18" />`:t`<${Fr} width="18" height="18" />`}
        </${P}>
        <${U}
            anchorId="install-command-copy"
            label="${({state:e})=>e.copied?`Copied`:`Copy to clipboard`}"
            placement="bottom"
        />
        <span class="${Lr.status}" aria-live="polite">${({state:e})=>e.copied?`Copied to clipboard`:``}</span>
    </div>
`.extend({onCreate(){this.state=new l({copied:!1}),this.copiedTimeout=null},onHydrate(){this.destroyQueue.push(()=>clearTimeout(this.copiedTimeout))},async copy(){try{await navigator.clipboard.writeText(this.props.command)}catch{return}this.state.copied=!0,clearTimeout(this.copiedTimeout),this.copiedTimeout=setTimeout(()=>{this.state.copied=!1},Rr)}}),{classes:J}=M({root:{position:`relative`,isolation:`isolate`,boxSizing:`border-box`,backgroundColor:`var(--rui-palette-neutral-backgroundLevel3)`,boxShadow:`var(--rui-shadow-xs)`,padding:`calc(var(--rui-app-appBarHeight) + var(--rui-spacing-xxxxl)) var(--rui-spacing-xl) var(--rui-spacing-xxxxl)`,overflow:`hidden`,"&::before":{content:`""`,position:`absolute`,inset:0,zIndex:-1,background:[`radial-gradient(40rem 26rem at 15% 25%, ${j(`var(--rui-palette-primary-main)`,.18)}, transparent 70%)`,`radial-gradient(36rem 26rem at 90% 85%, ${j(`var(--rui-palette-secondary-main)`,.14)}, transparent 70%)`].join(`, `)}},layout:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,justifyItems:`center`,textAlign:`center`,maxWidth:`1200px`,margin:`0 auto`},logo:{margin:0,"& img":{verticalAlign:`top`,width:`100%`,maxWidth:`520px`}},tagline:{color:`var(--rui-palette-neutral-foregroundLevel2)`,margin:`var(--rui-spacing-xl) 0 0`},subtitle:{color:`var(--rui-palette-neutral-foregroundLevel3)`,margin:`var(--rui-spacing-sm) 0 0`},example:{"--rui-ink":`#abb2bf`,maxWidth:`100%`,marginTop:`var(--rui-spacing-xxl)`,borderRadius:`var(--rui-borderRadius-md)`,boxShadow:`var(--rui-shadow-md)`,backgroundColor:`#282c34`,color:`#abb2bf`,textAlign:`left`,overflow:`hidden`,"& pre":{margin:0},"& pre code":{display:`block`,fontFamily:`var(--rui-fontFamily-code)`,fontSize:`var(--rui-fontSize-xs)`,overflowX:`auto`,padding:`1.25em`}},demo:{borderTop:`1px solid ${j(`#abb2bf`,.15)}`,padding:`var(--rui-spacing-md) 1.25em`},install:{marginTop:`var(--rui-spacing-xxl)`},buttons:{display:`flex`,flexWrap:`wrap`,justifyContent:`center`,gap:`var(--rui-spacing-md)`,marginTop:`var(--rui-spacing-xxl)`},[cn(`lg`)]:{$root:{padding:`calc(var(--rui-app-appBarHeight) + var(--rui-spacing-xxxxl) * 2) var(--rui-spacing-xxxxl) calc(var(--rui-spacing-xxxxl) * 2)`},$layout:{gridTemplateColumns:`minmax(0, 5fr) minmax(0, 6fr)`,gridTemplateRows:`auto auto auto auto 1fr`,gridTemplateAreas:`"logo example" "tagline example" "subtitle example" "install example" "buttons example"`,columnGap:`calc(var(--rui-spacing-xxxxl) * 2)`,alignItems:`center`,justifyItems:`start`,textAlign:`left`},$logo:{gridArea:`logo`},$tagline:{gridArea:`tagline`},$subtitle:{gridArea:`subtitle`},$example:{gridArea:`example`,marginTop:0,justifySelf:`stretch`},$install:{gridArea:`install`},$buttons:{gridArea:`buttons`,alignSelf:`start`,justifyContent:`flex-start`}},hiddenIfLight:{display:`var(--rui-app-hiddenIfLight)`},hiddenIfDark:{display:`var(--rui-app-hiddenIfDark)`}}),Br=e=>{let{logoAlt:t,tagline:n,renderSubtitle:r,CoverCodeExample:i,CoverDemo:a,packageName:o,githubUrl:s}=e;return S.create`
        <section class="${J.root}">
            <div class="${J.layout}">
                <h1 class="${J.logo}">
                    <img class="${J.hiddenIfLight}" alt="${t}" src="/logo-dark.svg">
                    <img class="${J.hiddenIfDark}" alt="${t}" src="/logo.svg">
                </h1>

                <${B} level="h2" tag="p" className="${J.tagline}">${n}</${B}>

                ${({html:e})=>r?e`<${B} level="h4" tag="p" className="${J.subtitle}">${r}</${B}>`:null}

                <div class="${J.example}">
                    <${i} />
                    ${({html:e})=>a?e`<div class="${J.demo}"><${a} /></div>`:null}
                </div>

                <div class="${J.install}">
                    <${zr} command="${`npm i ${o}`}" />
                </div>

                <div class="${J.buttons}">
                    <${H}
                        label="Get Started"
                        color="primary"
                        variant="solid"
                        size="lg"
                        href="#getting-started"
                    />
                    <${H}
                        label="GitHub"
                        color="secondary"
                        variant="outlined"
                        size="lg"
                        href="${s}"
                        target="_blank"
                        renderLeftIcon="${({html:e})=>()=>e`<${Or} />`}"
                    />
                </div>
            </div>
        </section>
    `},Vr=S.create`
    <pre><code class="javascript language-javascript"><span class="hljs-keyword">const</span> <span class="hljs-title class_">Counter</span> = <span class="hljs-title class_">Component</span>.<span class="hljs-title function_">create</span>(<span class="hljs-function">(<span class="hljs-params">\{ model, html \}</span>) =&gt;</span> html\`<span class="language-xml">
    <span class="hljs-tag">&lt;<span class="hljs-name">div</span>&gt;</span>
        <span class="hljs-tag">&lt;<span class="hljs-name">div</span>&gt;</span>Counter: </span><span class="hljs-subst">\$\{model.count\}</span><span class="language-xml"><span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
        <span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">onClick</span>=</span></span><span class="hljs-subst">\$\{() =&gt; model.count++\}</span><span class="language-xml"><span class="hljs-tag">&gt;</span>Increment<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span>
        <span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">onClick</span>=</span></span><span class="hljs-subst">\$\{() =&gt; model.count--\}</span><span class="language-xml"><span class="hljs-tag">&gt;</span>Decrement<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span>
    <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
\`</span>);

<span class="hljs-title class_">Counter</span>.<span class="hljs-title function_">mount</span>(\{ model : <span class="hljs-keyword">new</span> <span class="hljs-title class_">Model</span>(\{ count : <span class="hljs-number">0</span> \}) \}, <span class="hljs-variable language_">document</span>.<span class="hljs-property">body</span>);</code></pre>
`,{classes:Hr}=M({root:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`var(--rui-spacing-sm)`},count:{fontFamily:`var(--rui-fontFamily-code)`,fontVariantNumeric:`tabular-nums`,marginRight:`auto`}}),Ur=Br({logoAlt:`Rasti`,tagline:`HTML-first, composable user interfaces`,CoverCodeExample:Vr,CoverDemo:S.create(({model:e,html:t})=>t`
    <div class="${Hr.root}">
        <div class="${Hr.count}" aria-live="polite">Counter: ${e.count}</div>
        <${P} label="Increment" size="sm" variant="outlined" color="neutral" handleClick=${()=>e.count++} />
        <${P} label="Decrement" size="sm" variant="outlined" color="neutral" handleClick=${()=>e.count--} />
    </div>
`).extend({onCreate(){this.model=new l({count:0})}}),packageName:`rasti`,githubUrl:`https://github.com/8tentaculos/rasti`}),{classes:Wr}=M({root:{...D(`bodyMd`),padding:`var(--rui-spacing-lg)`,margin:`0 auto`,maxWidth:`var(--rui-app-maxWidth)`,color:`var(--rui-palette-neutral-foregroundLevel2)`,"& h1":{...D(`h2`),color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-lg) 0`},"& h2":{...D(`h3`),fontWeight:`var(--rui-fontWeight-xl)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-lg) 0`,padding:`var(--rui-spacing-sm) 0`,borderBottom:`1px solid ${j(`var(--rui-palette-neutral-foregroundLevel1)`,.2)}`},"& h3":{...D(`h4`),color:`var(--rui-palette-neutral-foregroundLevel2)`,margin:`var(--rui-spacing-lg) 0`,overflowY:`hidden`,overflowX:`auto`},"& h4":{...D(`titleLg`),color:`var(--rui-palette-neutral-foregroundLevel3)`,margin:`var(--rui-spacing-lg) 0`},"& h5":{...D(`h4`),fontWeight:`var(--rui-fontWeight-md)`,color:`var(--rui-palette-neutral-foregroundLevel3)`,margin:`var(--rui-spacing-lg) 0`},"& p, & li":{...D(`bodyMd`),color:`var(--rui-palette-neutral-foregroundLevel2)`,margin:`var(--rui-spacing-lg) 0`},"& li::marker":{color:`var(--rui-palette-neutral-foregroundLevel3)`},"& code":{fontFamily:`var(--rui-fontFamily-code)`,fontSize:`0.875em`,lineHeight:`var(--rui-lineHeight-sm)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,background:j(`var(--rui-palette-neutral-foregroundLevel3)`,.12),border:`1px solid ${j(`var(--rui-palette-neutral-foregroundLevel3)`,.16)}`,borderRadius:`var(--rui-borderRadius-xs)`,padding:`0.1em 0.35em`,overflowWrap:`break-word`},"& a > code":{color:`inherit`},"& pre > code":{fontSize:`var(--rui-fontSize-sm)`,lineHeight:`var(--rui-lineHeight-md)`,borderRadius:`var(--rui-borderRadius-sm)`,border:`none`,boxShadow:`var(--rui-shadow-xs)`,display:`block`,background:`#282c34`,color:`#abb2bf`,overflowX:`auto`,padding:`1em`,overflowWrap:`normal`},"& blockquote":{margin:`var(--rui-spacing-lg) 0`,padding:`0 var(--rui-spacing-lg)`,borderLeft:`3px solid var(--rui-palette-primary-main)`,borderRadius:`var(--rui-borderRadius-xs)`,background:j(`var(--rui-palette-primary-main)`,.08)},"& blockquote > p":{margin:0,padding:`var(--rui-spacing-md) 0`},"& hr":{border:`none`,borderTop:`1px solid ${j(`var(--rui-palette-neutral-foregroundLevel1)`,.2)}`,margin:`var(--rui-spacing-xl) 0`},"& a":{color:`var(--rui-palette-primary-foregroundMain)`,textDecoration:`none`,"&:visited, &:active":{color:`var(--rui-palette-primary-foregroundMain)`},"&:hover":{textDecoration:`underline`,color:`var(--rui-palette-primary-foregroundDark)`}},"& p, & li":{...D(`bodyLg`)},"& > p:first-child":{...D(`h4`),color:`var(--rui-palette-neutral-foregroundLevel1)`}},tableScroll:{overflowX:`auto`,margin:`var(--rui-spacing-lg) 0`}}),Gr=S.create`
            <section class="${({props:e})=>w(Wr.root,e.className)}"><p><strong>Rasti is a library for building state-driven user interfaces from HTML-first components.</strong></p>
<p>A component's template renders as <strong>HTML first</strong>. That markup is then <strong>hydrated</strong>, and from then on, when state changes, Rasti <strong>patches only the regions that changed</strong>.</p>
<p>This has two consequences:</p>
<ul>
<li>Parsing and DOM creation are delegated to the browser's own parser.</li>
<li>Server rendering, static builds and browser rendering all follow the same path.</li>
</ul>
<p>Underneath sits a small MVC core: a component is a <strong>view</strong>, <strong>models</strong> hold its state, and <strong>event emitters</strong> tie the two together.</p></section>
        `,Kr=S.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5"/>
        </svg>
    `}),qr=S.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.042 21.672 13.684 16.6m0 0-2.51 2.225.569-9.47 5.227 7.917-3.286-.672ZM12 2.25V4.5m5.834.166-1.591 1.591M20.25 10.5H18M7.757 14.743l-1.59 1.59M6 10.5H3.75m4.007-4.243-1.59-1.59"/>
        </svg>
    `}),Jr=S.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"/>
        </svg>
    `}),Yr=S.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9.348 14.652a3.75 3.75 0 0 1 0-5.304m5.304 0a3.75 3.75 0 0 1 0 5.304m-7.425 2.121a6.75 6.75 0 0 1 0-9.546m9.546 0a6.75 6.75 0 0 1 0 9.546M5.106 18.894c-3.808-3.807-3.808-9.98 0-13.788m13.788 0c3.808 3.807 3.808 9.98 0 13.788M12 12h.008v.008H12V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"/>
        </svg>
    `}),Xr=S.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="m21 7.5-2.25-1.313M21 7.5v2.25m0-2.25-2.25 1.313M3 7.5l2.25-1.313M3 7.5l2.25 1.313M3 7.5v2.25m9 3 2.25-1.313M12 12.75l-2.25-1.313M12 12.75V15m0 6.75 2.25-1.313M12 21.75V19.5m0 2.25-2.25-1.313m0-16.875L12 2.25l2.25 1.313M21 14.25v2.25l-2.25 1.313m-13.5 0L3 16.5v-2.25"/>
        </svg>
    `}),Zr=S.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5.25 14.25h13.5m-13.5 0a3 3 0 0 1-3-3m3 3a3 3 0 1 0 0 6h13.5a3 3 0 1 0 0-6m-16.5-3a3 3 0 0 1 3-3h13.5a3 3 0 0 1 3 3m-19.5 0a4.5 4.5 0 0 1 .9-2.7L5.737 5.1a3.375 3.375 0 0 1 2.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 0 1 .9 2.7m0 0a3 3 0 0 1-3 3m0 3h.008v.008h-.008v-.008Zm0-6h.008v.008h-.008v-.008Zm-3 6h.008v.008h-.008v-.008Zm0-6h.008v.008h-.008v-.008Z"/>
        </svg>
    `}),Qr=S.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"/>
        </svg>
    `}),{classes:Y}=M({root:{...D(`bodyMd`),padding:`var(--rui-spacing-lg)`,margin:`0 auto`,maxWidth:`var(--rui-app-maxWidth)`,color:`var(--rui-palette-neutral-foregroundLevel2)`,"& h1":{...D(`h2`),color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-lg) 0`},"& h2":{...D(`h3`),fontWeight:`var(--rui-fontWeight-xl)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-lg) 0`,padding:`var(--rui-spacing-sm) 0`,borderBottom:`1px solid ${j(`var(--rui-palette-neutral-foregroundLevel1)`,.2)}`},"& h3":{...D(`h4`),color:`var(--rui-palette-neutral-foregroundLevel2)`,margin:`var(--rui-spacing-lg) 0`,overflowY:`hidden`,overflowX:`auto`},"& h4":{...D(`titleLg`),color:`var(--rui-palette-neutral-foregroundLevel3)`,margin:`var(--rui-spacing-lg) 0`},"& h5":{...D(`h4`),fontWeight:`var(--rui-fontWeight-md)`,color:`var(--rui-palette-neutral-foregroundLevel3)`,margin:`var(--rui-spacing-lg) 0`},"& p, & li":{...D(`bodyMd`),color:`var(--rui-palette-neutral-foregroundLevel2)`,margin:`var(--rui-spacing-lg) 0`},"& li::marker":{color:`var(--rui-palette-neutral-foregroundLevel3)`},"& code":{fontFamily:`var(--rui-fontFamily-code)`,fontSize:`0.875em`,lineHeight:`var(--rui-lineHeight-sm)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,background:j(`var(--rui-palette-neutral-foregroundLevel3)`,.12),border:`1px solid ${j(`var(--rui-palette-neutral-foregroundLevel3)`,.16)}`,borderRadius:`var(--rui-borderRadius-xs)`,padding:`0.1em 0.35em`,overflowWrap:`break-word`},"& a > code":{color:`inherit`},"& pre > code":{fontSize:`var(--rui-fontSize-sm)`,lineHeight:`var(--rui-lineHeight-md)`,borderRadius:`var(--rui-borderRadius-sm)`,border:`none`,boxShadow:`var(--rui-shadow-xs)`,display:`block`,background:`#282c34`,color:`#abb2bf`,overflowX:`auto`,padding:`1em`,overflowWrap:`normal`},"& blockquote":{margin:`var(--rui-spacing-lg) 0`,padding:`0 var(--rui-spacing-lg)`,borderLeft:`3px solid var(--rui-palette-primary-main)`,borderRadius:`var(--rui-borderRadius-xs)`,background:j(`var(--rui-palette-primary-main)`,.08)},"& blockquote > p":{margin:0,padding:`var(--rui-spacing-md) 0`},"& hr":{border:`none`,borderTop:`1px solid ${j(`var(--rui-palette-neutral-foregroundLevel1)`,.2)}`,margin:`var(--rui-spacing-xl) 0`},"& a":{color:`var(--rui-palette-primary-foregroundMain)`,textDecoration:`none`,"&:visited, &:active":{color:`var(--rui-palette-primary-foregroundMain)`},"&:hover":{textDecoration:`underline`,color:`var(--rui-palette-primary-foregroundDark)`}},display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,gridAutoFlow:`dense`,gap:`var(--rui-spacing-xl)`,"& > h2":{position:`absolute`,width:`1px`,height:`1px`,padding:0,margin:`-1px`,overflow:`hidden`,clip:`rect(0, 0, 0, 0)`,whiteSpace:`nowrap`,border:0},"& > section":{transition:`transform 0.15s ease, box-shadow 0.15s ease`,"&:hover":{transform:`translateY(-2px)`,boxShadow:`var(--rui-shadow-md)`},[E]:{transition:`none`,"&:hover":{transform:`none`}},"& h3":{color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-sm) 0 var(--rui-spacing-xs)`,padding:`0`}}},tableScroll:{overflowX:`auto`,margin:`var(--rui-spacing-lg) 0`},icon:{display:`inline-flex`,alignItems:`center`,justifyContent:`center`,width:`36px`,height:`36px`,borderRadius:`var(--rui-borderRadius-md)`,color:`var(--rui-palette-primary-foregroundMain)`,backgroundColor:j(`var(--rui-palette-primary-main)`,.12)},wide:{},tall:{},area5:{},[cn(`sm`)]:{$root:{gridTemplateColumns:`repeat(2, minmax(0, 1fr))`},$wide:{gridColumn:`span 2`}},[cn(`lg`)]:{$root:{gridTemplateColumns:`repeat(3, minmax(0, 1fr))`,maxWidth:`1200px`},$tall:{gridRow:`span 2`},$area5:{gridArea:`2 / 3 / 4 / 4`}}}),$r=S.create`
            <section class="${({props:e})=>w(Y.root,e.className)}"><h2>Key Features</h2><${K} tag="section" shadow="xs" className="${w(Y.wide)}"><span class="${Y.icon}" aria-hidden="true"><${Kr} width="20" height="20" /></span><h3 id="template-literals-components-as-tags">Template literals, components as tags</h3>
<p>Templates are standard tagged template literals: no JSX, no compiler, no build step. A component is used inside another template as a tag, with props and children: <code>&lt;\$\{Link\} href="\$\{href\}"&gt;\$\{label\}&lt;/\$\{Link\}&gt;</code>. No registry, no custom elements.</p></${K}><${K} tag="section" shadow="xs"><span class="${Y.icon}" aria-hidden="true"><${qr} width="20" height="20" /></span><h3 id="handlers-in-the-markup">Handlers in the markup</h3>
<p>Event handlers are written as attributes: <code>onClick=\$\{() =&gt; this.increment()\}</code>. They are delegated from the component's root element, so re-renders never bind listeners and an inline handler binds nothing.</p></${K}><${K} tag="section" shadow="xs"><span class="${Y.icon}" aria-hidden="true"><${Jr} width="20" height="20" /></span><h3 id="updates-in-place">Updates in place</h3>
<p>When state changes, Rasti re-evaluates the template and writes only the values that differ. The DOM is patched, not rebuilt, so focus, selection and input values persist.</p></${K}><${K} tag="section" shadow="xs"><span class="${Y.icon}" aria-hidden="true"><${Yr} width="20" height="20" /></span><h3 id="state-in-models-or-anything-that-emits">State in models, or anything that emits</h3>
<p><code>model</code>, <code>state</code> and <code>props</code> are Rasti models, and a component re-renders when they change. Anything else that emits <code>change</code> works too, such as a Backbone model or a store of your own.</p></${K}><${K} tag="section" shadow="xs"><span class="${Y.icon}" aria-hidden="true"><${Xr} width="20" height="20" /></span><h3 id="real-dom-no-wrapper">Real DOM, no wrapper</h3>
<p><code>render().el</code> is the element itself: no shadow DOM, no synthetic events, nothing between you and the node. Query it, style it, or hand it to another library.</p></${K}><${K} tag="section" shadow="xs" className="${w(Y.tall,Y.area5)}"><span class="${Y.icon}" aria-hidden="true"><${Zr} width="20" height="20" /></span><h3 id="server-rendering-and-hydration">Server rendering and hydration</h3>
<p>Rendering is just <code>toString</code>: a component drops into any HTML string, anywhere JavaScript runs — <code>const html = \`&lt;body&gt;\$\{new App(\{ model \})\}&lt;/body&gt;\`</code> — and picks up the served markup in the browser without recreating it.</p></${K}><${K} tag="section" shadow="xs"><span class="${Y.icon}" aria-hidden="true"><${Qr} width="20" height="20" /></span><h3 id="typed">Typed</h3>
<p>TypeScript declarations ship with the package, covering components, models and template interpolations.</p></${K}></section>
        `,{classes:ei}=M({root:{"--rui-ink":`#abb2bf`,position:`relative`,margin:`1em 0`,"& > pre":{margin:0},"&:hover $copy, &:focus-within $copy":{opacity:1}},copy:{position:`absolute`,top:`var(--rui-spacing-xs)`,right:`var(--rui-spacing-xs)`,backgroundColor:`#282c34`,opacity:0,transition:`opacity 0.15s ease`,"@media (hover: none)":{opacity:1}},status:{position:`absolute`,width:`1px`,height:`1px`,padding:0,margin:`-1px`,overflow:`hidden`,clip:`rect(0, 0, 0, 0)`,whiteSpace:`nowrap`,border:0}}),ti=2e3,X=S.create`
    <div class="${ei.root}">
        ${({props:e})=>e.renderChildren?e.renderChildren():null}
        <${P}
            className="${ei.copy}"
            variant="plain"
            color="neutral"
            size="sm"
            shape="circle"
            ariaLabel="Copy code"
            handleClick="${e=>()=>e.copy()}"
        >
            ${({state:e,html:t})=>e.copied?t`<${Ir} width="16" height="16" />`:t`<${Fr} width="16" height="16" />`}
        </${P}>
        <span class="${ei.status}" aria-live="polite">${({state:e})=>e.copied?`Copied to clipboard`:``}</span>
    </div>
`.extend({onCreate(){this.state=new l({copied:!1}),this.copiedTimeout=null},onHydrate(){this.destroyQueue.push(()=>clearTimeout(this.copiedTimeout))},async copy(){try{await navigator.clipboard.writeText(this.el.querySelector(`code`).textContent)}catch{return}this.state.copied=!0,clearTimeout(this.copiedTimeout),this.copiedTimeout=setTimeout(()=>{this.state.copied=!1},ti)}}),{classes:ni}=M({root:{...D(`bodyMd`),padding:`var(--rui-spacing-lg)`,margin:`0 auto`,maxWidth:`var(--rui-app-maxWidth)`,color:`var(--rui-palette-neutral-foregroundLevel2)`,"& h1":{...D(`h2`),color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-lg) 0`},"& h2":{...D(`h3`),fontWeight:`var(--rui-fontWeight-xl)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-lg) 0`,padding:`var(--rui-spacing-sm) 0`,borderBottom:`1px solid ${j(`var(--rui-palette-neutral-foregroundLevel1)`,.2)}`},"& h3":{...D(`h4`),color:`var(--rui-palette-neutral-foregroundLevel2)`,margin:`var(--rui-spacing-lg) 0`,overflowY:`hidden`,overflowX:`auto`},"& h4":{...D(`titleLg`),color:`var(--rui-palette-neutral-foregroundLevel3)`,margin:`var(--rui-spacing-lg) 0`},"& h5":{...D(`h4`),fontWeight:`var(--rui-fontWeight-md)`,color:`var(--rui-palette-neutral-foregroundLevel3)`,margin:`var(--rui-spacing-lg) 0`},"& p, & li":{...D(`bodyMd`),color:`var(--rui-palette-neutral-foregroundLevel2)`,margin:`var(--rui-spacing-lg) 0`},"& li::marker":{color:`var(--rui-palette-neutral-foregroundLevel3)`},"& code":{fontFamily:`var(--rui-fontFamily-code)`,fontSize:`0.875em`,lineHeight:`var(--rui-lineHeight-sm)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,background:j(`var(--rui-palette-neutral-foregroundLevel3)`,.12),border:`1px solid ${j(`var(--rui-palette-neutral-foregroundLevel3)`,.16)}`,borderRadius:`var(--rui-borderRadius-xs)`,padding:`0.1em 0.35em`,overflowWrap:`break-word`},"& a > code":{color:`inherit`},"& pre > code":{fontSize:`var(--rui-fontSize-sm)`,lineHeight:`var(--rui-lineHeight-md)`,borderRadius:`var(--rui-borderRadius-sm)`,border:`none`,boxShadow:`var(--rui-shadow-xs)`,display:`block`,background:`#282c34`,color:`#abb2bf`,overflowX:`auto`,padding:`1em`,overflowWrap:`normal`},"& blockquote":{margin:`var(--rui-spacing-lg) 0`,padding:`0 var(--rui-spacing-lg)`,borderLeft:`3px solid var(--rui-palette-primary-main)`,borderRadius:`var(--rui-borderRadius-xs)`,background:j(`var(--rui-palette-primary-main)`,.08)},"& blockquote > p":{margin:0,padding:`var(--rui-spacing-md) 0`},"& hr":{border:`none`,borderTop:`1px solid ${j(`var(--rui-palette-neutral-foregroundLevel1)`,.2)}`,margin:`var(--rui-spacing-xl) 0`},"& a":{color:`var(--rui-palette-primary-foregroundMain)`,textDecoration:`none`,"&:visited, &:active":{color:`var(--rui-palette-primary-foregroundMain)`},"&:hover":{textDecoration:`underline`,color:`var(--rui-palette-primary-foregroundDark)`}}},tableScroll:{overflowX:`auto`,margin:`var(--rui-spacing-lg) 0`}}),ri=S.create`
            <section class="${({props:e})=>w(ni.root,e.className)}"><h2 id="getting-started">Getting Started</h2>
<h3 id="installing-via-npm">Installing via npm</h3>
<${X}><pre><code class="bash language-bash">\$ npm install rasti</code></pre></${X}>
<${X}><pre><code class="javascript language-javascript"><span class="hljs-keyword">import</span> \{ <span class="hljs-title class_">Model</span>, <span class="hljs-title class_">Component</span> \} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;rasti&#x27;</span>;</code></pre></${X}>
<h3 id="using-native-es-modules">Using native ES modules</h3>
<p>No bundler needed: an import map points <code>rasti</code> to the ES module build, so imports read the same as with npm.</p>
<${X}><pre><code class="html language-html"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">type</span>=<span class="hljs-string">&quot;importmap&quot;</span>&gt;</span><span class="language-javascript">
    \{
        <span class="hljs-string">&quot;imports&quot;</span>: \{
            <span class="hljs-string">&quot;rasti&quot;</span>: <span class="hljs-string">&quot;https://cdn.jsdelivr.net/npm/rasti/dist/rasti.esm.min.js&quot;</span>
        \}
    \}
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span>

<span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">type</span>=<span class="hljs-string">&quot;module&quot;</span>&gt;</span><span class="language-javascript">
    <span class="hljs-keyword">import</span> \{ <span class="hljs-title class_">Model</span>, <span class="hljs-title class_">Component</span> \} <span class="hljs-keyword">from</span> <span class="hljs-string">&#x27;rasti&#x27;</span>;
</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></code></pre></${X}>
<p>The import map can also point to a copy of the file served from your own site, or to <code>https://esm.run/rasti</code>. During development, use <code>rasti.esm.js</code> for development warnings and detailed error messages.</p>
<h3 id="using-the-umd-build">Using the UMD build</h3>
<p>For a classic <code>&lt;script&gt;</code> tag, the UMD build exposes the <code>Rasti</code> global object. It also loads as an AMD module, with RequireJS for example.</p>
<${X}><pre><code class="html language-html"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">src</span>=<span class="hljs-string">&quot;https://cdn.jsdelivr.net/npm/rasti/dist/rasti.umd.min.js&quot;</span>&gt;</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></code></pre></${X}>
<${X}><pre><code class="javascript language-javascript"><span class="hljs-keyword">const</span> \{ <span class="hljs-title class_">Model</span>, <span class="hljs-title class_">Component</span> \} = <span class="hljs-title class_">Rasti</span>;</code></pre></${X}>
<p>The development build is <code>rasti.umd.js</code>.</p>
<h3 id="create-a-component">Create a <code>Component</code></h3>
<${X}><pre><code class="javascript language-javascript"><span class="hljs-comment">// Define a Timer component that displays the number of seconds from the model.</span>
<span class="hljs-keyword">const</span> <span class="hljs-title class_">Timer</span> = <span class="hljs-title class_">Component</span>.<span class="hljs-title function_">create</span>(<span class="hljs-function">(<span class="hljs-params">\{ model, html \}</span>) =&gt;</span> html\`<span class="language-xml">
    <span class="hljs-tag">&lt;<span class="hljs-name">div</span>&gt;</span>
        Seconds: <span class="hljs-tag">&lt;<span class="hljs-name">span</span>&gt;</span></span><span class="hljs-subst">\$\{model.seconds\}</span><span class="language-xml"><span class="hljs-tag">&lt;/<span class="hljs-name">span</span>&gt;</span>
    <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
\`</span>);

<span class="hljs-comment">// Create a model to store the seconds.</span>
<span class="hljs-keyword">const</span> model = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Model</span>(\{ seconds : <span class="hljs-number">0</span> \});

<span class="hljs-comment">// Mount the Timer component to the body and pass the model as an option.</span>
<span class="hljs-title class_">Timer</span>.<span class="hljs-title function_">mount</span>(\{ model \}, <span class="hljs-variable language_">document</span>.<span class="hljs-property">body</span>);

<span class="hljs-comment">// Increment the \`seconds\` property of the model every second.</span>
<span class="hljs-comment">// Only the text node inside the &lt;span&gt; gets updated on each render.</span>
<span class="hljs-built_in">setInterval</span>(<span class="hljs-function">() =&gt;</span> model.<span class="hljs-property">seconds</span>++, <span class="hljs-number">1000</span>);</code></pre></${X}>
<p><a target="_blank" href="https://codepen.io/editor/8tentaculos/pen/01a16f1f-f332-7489-aae3-1cc2a6671020?tab=script.js">Try it on CodePen</a></p>
<h3 id="adding-sub-components">Adding sub components</h3>
<${X}><pre><code class="javascript language-javascript"><span class="hljs-comment">// Define the routes for the navigation menu.</span>
<span class="hljs-keyword">const</span> routes = [
    \{ label : <span class="hljs-string">&#x27;Home&#x27;</span>, href : <span class="hljs-string">&#x27;#&#x27;</span> \},
    \{ label : <span class="hljs-string">&#x27;Faq&#x27;</span>, href : <span class="hljs-string">&#x27;#faq&#x27;</span> \},
    \{ label : <span class="hljs-string">&#x27;Contact&#x27;</span>, href : <span class="hljs-string">&#x27;#contact&#x27;</span> \},
];

<span class="hljs-comment">// Create a Link component for navigation items.</span>
<span class="hljs-keyword">const</span> <span class="hljs-title class_">Link</span> = <span class="hljs-title class_">Component</span>.<span class="hljs-title function_">create</span>(<span class="hljs-function">(<span class="hljs-params">\{ props, html \}</span>) =&gt;</span> html\`<span class="language-xml">
    <span class="hljs-tag">&lt;<span class="hljs-name">a</span> <span class="hljs-attr">href</span>=<span class="hljs-string">&quot;</span></span></span><span class="hljs-subst">\$\{props.href\}</span><span class="language-xml"><span class="hljs-tag"><span class="hljs-string">&quot;</span>&gt;</span>
        </span><span class="hljs-subst">\$\{props.renderChildren()\}</span><span class="language-xml">
    <span class="hljs-tag">&lt;/<span class="hljs-name">a</span>&gt;</span>
\`</span>);

<span class="hljs-comment">// Create a Navigation component that renders Link components for each route.</span>
<span class="hljs-comment">// \`html\` builds a partial: a sub-template for lists and conditional blocks.</span>
<span class="hljs-keyword">const</span> <span class="hljs-title class_">Navigation</span> = <span class="hljs-title class_">Component</span>.<span class="hljs-title function_">create</span>(<span class="hljs-function">(<span class="hljs-params">\{ props, html \}</span>) =&gt;</span> html\`<span class="language-xml">
    <span class="hljs-tag">&lt;<span class="hljs-name">nav</span>&gt;</span>
        </span><span class="hljs-subst">\$\{props.routes.map((\{ label, href \}) =&gt; html\`<span class="language-xml">&lt;</span><span class="hljs-subst">\$\{Link\}</span><span class="language-xml"> key=&quot;</span><span class="hljs-subst">\$\{href\}</span><span class="language-xml">&quot; href=&quot;</span><span class="hljs-subst">\$\{href\}</span><span class="language-xml">&quot;&gt;</span><span class="hljs-subst">\$\{label\}</span><span class="language-xml">&lt;/</span><span class="hljs-subst">\$\{Link\}</span><span class="language-xml">&gt;\`</span>)\}</span><span class="language-xml">
    <span class="hljs-tag">&lt;/<span class="hljs-name">nav</span>&gt;</span>
\`</span>);

<span class="hljs-comment">// Create a Main component that includes the Navigation and displays the current route&#x27;s label as the title.</span>
<span class="hljs-keyword">class</span> <span class="hljs-title class_">Main</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Component</span> \{
    <span class="hljs-title function_">template</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.html\`<span class="language-xml">
            <span class="hljs-tag">&lt;<span class="hljs-name">main</span>&gt;</span>
                &lt;</span><span class="hljs-subst">\$\{Navigation\}</span><span class="language-xml"> routes=&quot;</span><span class="hljs-subst">\$\{<span class="hljs-variable language_">this</span>.props.routes\}</span><span class="language-xml">&quot; /&gt;
                <span class="hljs-tag">&lt;<span class="hljs-name">section</span>&gt;</span>
                    <span class="hljs-tag">&lt;<span class="hljs-name">h1</span>&gt;</span></span><span class="hljs-subst">\$\{<span class="hljs-variable language_">this</span>.currentRoute().label\}</span><span class="language-xml"><span class="hljs-tag">&lt;/<span class="hljs-name">h1</span>&gt;</span>
                <span class="hljs-tag">&lt;/<span class="hljs-name">section</span>&gt;</span>
            <span class="hljs-tag">&lt;/<span class="hljs-name">main</span>&gt;</span>
        \`</span>;
    \}

    <span class="hljs-title function_">currentRoute</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.<span class="hljs-property">props</span>.<span class="hljs-property">routes</span>.<span class="hljs-title function_">find</span>(<span class="hljs-function">(<span class="hljs-params">\{ href \}</span>) =&gt;</span> href === (<span class="hljs-variable language_">this</span>.<span class="hljs-property">model</span>.<span class="hljs-property">location</span> || <span class="hljs-string">&#x27;#&#x27;</span>));
    \}
\}

<span class="hljs-comment">// Initialize a model to store the current location.</span>
<span class="hljs-keyword">const</span> model = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Model</span>(\{ location : <span class="hljs-variable language_">document</span>.<span class="hljs-property">location</span>.<span class="hljs-property">hash</span> \});

<span class="hljs-comment">// Update the model&#x27;s location state when the browser&#x27;s history changes.</span>
<span class="hljs-variable language_">window</span>.<span class="hljs-title function_">addEventListener</span>(<span class="hljs-string">&#x27;popstate&#x27;</span>, <span class="hljs-function">() =&gt;</span> model.<span class="hljs-property">location</span> = <span class="hljs-variable language_">document</span>.<span class="hljs-property">location</span>.<span class="hljs-property">hash</span>);

<span class="hljs-comment">// Mount the Main component to the body, passing the routes and model as options.</span>
<span class="hljs-title class_">Main</span>.<span class="hljs-title function_">mount</span>(\{ routes, model \}, <span class="hljs-variable language_">document</span>.<span class="hljs-property">body</span>);</code></pre></${X}>
<p><a target="_blank" href="https://codepen.io/editor/8tentaculos/pen/01a16f20-4f32-7120-be31-f46697ad6d6c?tab=script.js">Try it on CodePen</a></p>
<h3 id="handling-events-and-state">Handling events and state</h3>
<${X}><pre><code class="javascript language-javascript"><span class="hljs-comment">// Create a Filter component that keeps its query in internal state.</span>
<span class="hljs-keyword">class</span> <span class="hljs-title class_">Filter</span> <span class="hljs-keyword">extends</span> <span class="hljs-title class_ inherited__">Component</span> \{
    <span class="hljs-title function_">onCreate</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-comment">// Initialize the component&#x27;s state.</span>
        <span class="hljs-variable language_">this</span>.<span class="hljs-property">state</span> = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Model</span>(\{ query : <span class="hljs-string">&#x27;&#x27;</span> \});
    \}

    <span class="hljs-title function_">template</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.html\`<span class="language-xml">
            <span class="hljs-tag">&lt;<span class="hljs-name">div</span>&gt;</span>
                <span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">placeholder</span>=<span class="hljs-string">&quot;Filter…&quot;</span> <span class="hljs-attr">onInput</span>=</span></span><span class="hljs-subst">\$\{(ev) =&gt; <span class="hljs-variable language_">this</span>.search(ev.target.value)\}</span><span class="language-xml"><span class="hljs-tag"> /&gt;</span>
                <span class="hljs-tag">&lt;<span class="hljs-name">ul</span>&gt;</span></span><span class="hljs-subst">\$\{<span class="hljs-variable language_">this</span>.matches().map((item) =&gt; <span class="hljs-variable language_">this</span>.html\`<span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">li</span>&gt;</span></span><span class="hljs-subst">\$\{item\}</span><span class="language-xml"><span class="hljs-tag">&lt;/<span class="hljs-name">li</span>&gt;</span>\`</span>)\}</span><span class="language-xml"><span class="hljs-tag">&lt;/<span class="hljs-name">ul</span>&gt;</span>
            <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>
        \`</span>;
    \}

    <span class="hljs-title function_">search</span>(<span class="hljs-params">query</span>) \{
        <span class="hljs-variable language_">this</span>.<span class="hljs-property">state</span>.<span class="hljs-property">query</span> = query;
    \}

    <span class="hljs-title function_">matches</span>(<span class="hljs-params"></span>) \{
        <span class="hljs-keyword">const</span> query = <span class="hljs-variable language_">this</span>.<span class="hljs-property">state</span>.<span class="hljs-property">query</span>.<span class="hljs-title function_">toLowerCase</span>();
        <span class="hljs-keyword">return</span> <span class="hljs-variable language_">this</span>.<span class="hljs-property">props</span>.<span class="hljs-property">items</span>.<span class="hljs-title function_">filter</span>(<span class="hljs-function">(<span class="hljs-params">item</span>) =&gt;</span> item.<span class="hljs-title function_">toLowerCase</span>().<span class="hljs-title function_">includes</span>(query));
    \}
\}

<span class="hljs-comment">// Mount the Filter component to the body and pass the items as a prop.</span>
<span class="hljs-title class_">Filter</span>.<span class="hljs-title function_">mount</span>(\{ items : [<span class="hljs-string">&#x27;Model&#x27;</span>, <span class="hljs-string">&#x27;View&#x27;</span>, <span class="hljs-string">&#x27;Component&#x27;</span>, <span class="hljs-string">&#x27;Emitter&#x27;</span>] \}, <span class="hljs-variable language_">document</span>.<span class="hljs-property">body</span>);

<span class="hljs-comment">// Event listeners are delegated from the component&#x27;s root element.</span>
<span class="hljs-comment">// The DOM is patched, not rebuilt: the input keeps its focus and value while the list updates.</span></code></pre></${X}>
<p><a target="_blank" href="https://codepen.io/editor/8tentaculos/pen/01a16f20-8f88-7131-b1d4-d3a57b1c008a?tab=script.js">Try it on CodePen</a></p>
<h3 id="writing-components">Writing components</h3>
<p>A component renders from its <strong><code>template()</code> method</strong>, which returns a <strong>partial</strong> built with <code>html</code> (an alias of <code>partial</code>). For short presentational components like <code>Timer</code>, <code>Link</code> and <code>Navigation</code>, pass <code>Component.create</code> a template function: it becomes <code>template()</code> and receives the component as its argument. When the component has methods or state, as <code>Main</code> and <code>Filter</code> do, write a subclass that defines <code>template()</code> next to them. <code>create</code> also takes a tagged template, the main form up to Rasti 4: its interpolations are defined once, with the declaration, so dynamic values have to be functions, which pays off in a few specific cases. The three forms, how they differ and when to use each are in <a data-router href="/docs/components/">Writing components</a>.</p>
<h2 id="scaffolding-a-new-project">Scaffolding a New Project</h2>
<p>The fastest way to start a real-world <strong>Rasti</strong> project is <a target="_blank" href="https://github.com/8tentaculos/create-rasti"><code>create-rasti</code></a>, the official scaffolding tool. It generates a ready-to-use <strong>Rasti</strong> + <strong>Vite</strong> setup with optional server-side rendering, routing, styling, and icon components.</p>
<${X}><pre><code class="bash language-bash"><span class="hljs-comment"># Interactive setup</span>
npm create rasti

<span class="hljs-comment"># Non-interactive single-page app</span>
npm create rasti my-app

<span class="hljs-comment"># Server-side rendering with routing and Tailwind CSS</span>
npm create rasti my-app --ssr --router --tailwind</code></pre></${X}>
<p>Available options include:</p>
<ul>
<li><strong>Rendering</strong> — Single-page app (default), server-side rendering (<code>--ssr</code>), or static pre-rendering (<code>--static</code>).</li>
<li><strong>Styling</strong> — Plain CSS (default), Tailwind CSS (<code>--tailwind</code>), or CSSFUN with light/dark theme support (<code>--cssfun</code>).</li>
<li><strong>Routing</strong> (<code>--router</code>) — A small universal router built on <code>path-to-regexp</code>.</li>
<li><strong>Icons</strong> (<code>--icons</code>) — Generate <strong>Rasti</strong> components from popular SVG icon sets (heroicons, akar-icons, feathericon, pixelarticons, and more).</li>
</ul>
<p>See the <a target="_blank" href="https://github.com/8tentaculos/create-rasti"><code>create-rasti</code> repository</a> for the full list of templates and options.</p>
<h2 id="example">Example</h2>
<p>To see how <strong>Rasti</strong>'s API and architecture come together in a small app, explore the sample <strong>TODO application</strong> in the <a target="_blank" href="https://github.com/8tentaculos/rasti/tree/master/example/todo">example folder</a> of the <strong>Rasti</strong> <a target="_blank" href="https://github.com/8tentaculos/rasti">GitHub repository</a>. It's a concise, self-contained reference for understanding how models, views, and components fit together in a simple application. Try it live <a target="_blank" href="https://rasti.js.org/example/todo/index.html">here</a>.</p>
<p>To scaffold a real-world project, use <a href="#scaffolding-a-new-project"><code>create-rasti</code></a>.</p>
<h2 id="documentation">Documentation</h2>
<ul>
<li><a data-router href="/docs/components/">Writing components</a> — the three forms and which to use, interpolations, containers and the root partial.</li>
<li><a data-router href="/docs/typescript/">TypeScript</a> — typing components, models and template interpolations.</li>
<li><a data-router href="/docs/api/">API documentation</a> — every Rasti class, method and option.</li>
<li><a data-router href="/docs/architecture/">Architecture overview</a> — how the pieces fit together: components, the render engine, recycling and SSR.</li>
<li><a target="_blank" href="https://github.com/8tentaculos/rasti/blob/master/skills/rasti/SKILL.md">Agent skill</a> — the API, patterns and best practices for coding agents. Install it with <code>npx skills add 8tentaculos/rasti</code>, or copy <code>node_modules/rasti/skills/rasti</code> into your agent's skills folder.</li>
</ul>
<h2 id="typescript">TypeScript</h2>
<p><strong>Rasti</strong> ships with TypeScript declarations out of the box. The types are bundled in the package and resolved automatically. How to type components, models and template interpolations is in the <a data-router href="/docs/typescript/">TypeScript guide</a>.</p>
<h2 id="changelog">Changelog</h2>
<p>Release history and migration notes for major versions are in <a target="_blank" href="https://github.com/8tentaculos/rasti/blob/master/CHANGELOG.md">CHANGELOG.md</a>.</p></section>
        `,{classes:ii}=M(T({header:{display:`flex`,alignItems:`center`,gap:`var(--rui-spacing-xs)`,marginBottom:`var(--rui-spacing-sm)`,flexShrink:0,"&:where([data-collapsed]) $pane":{fillOpacity:0},'&:where([data-variant="solid"]) > $toggle':{opacity:1}},toggle:{width:`32px`,height:`32px`,padding:0,opacity:.65,transition:`opacity 0.2s ease`,"&:hover, &:focus-visible":{opacity:1},"&:dir(rtl) svg":{transform:`scaleX(-1)`}},pane:{fill:`currentColor`,fillOpacity:.25,transition:`fill-opacity 0.2s ease`},[E]:{toggle:{transition:`none`},pane:{transition:`none`}}})),ai=S.create`
    <svg width="20" height="20" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
        <path class="${ii.pane}" stroke="none" d="M4.5 4.5h4.5v15H4.5a1.5 1.5 0 0 1-1.5-1.5V6a1.5 1.5 0 0 1 1.5-1.5Z"/>
        <rect x="3" y="4.5" width="18" height="15" rx="1.5" stroke-linejoin="round"/>
        <path stroke-linecap="round" d="M9 4.5v15"/>
    </svg>
`,oi=class extends S{template(){let{props:e}=this,t=this.inject(pn),n=!!N(e,t,`collapsed`),r=N(e,t,`color`)||`neutral`,i=e.collapseButtonTitle||`Toggle sidebar`;return this.html`
            <div
                class="${w(ii.header,e.className)}"
                data-rui="aside-header"
                data-variant="${N(e,t,`variant`)||`outlined`}"
                data-color="${r}"
                data-collapsed="${n}"
            >
                <${P}
                    variant="plain"
                    color="${r}"
                    size="sm"
                    title="${i}"
                    ariaLabel="${i}"
                    ariaExpanded="${!n}"
                    ariaControls="${N(e,t,`contentId`)}"
                    className="${ii.toggle}"
                    handleClick=${e.handleToggle}
                >
                    <${ai} />
                </${P}>
            </div>
        `}},{classes:si}=M(T({root:{position:`sticky`,top:0,alignSelf:`flex-start`,height:`100%`,maxHeight:`var(--rui-viewport-height)`,display:`flex`,flexDirection:`column`,maxWidth:`280px`,borderInlineEnd:`1px solid ${j(`var(--rui-palette-neutral-foregroundSoftLevel3)`,.5)}`,transition:`max-width 0.2s ease, padding 0.2s ease, background-color 0.2s ease, border-color 0.2s ease`,padding:`var(--rui-spacing-lg)`,"&:where([data-collapsed])":{maxWidth:`32px`,overflow:`hidden`},'&:where([data-variant="outlined"])':{borderInlineEndColor:k(`foregroundSoftLevel3`)},'&:where([data-variant="solid"])':{backgroundColor:k(`main`),borderInlineEndColor:k(`main`),color:k(`contrastMain`),"--rui-ink":k(`contrastMain`)}},content:{flex:1,minHeight:0,overflowY:`auto`,overflowX:`hidden`,opacity:1,transition:`opacity 0.2s ease, color 0.2s ease`,"&:where([data-collapsed])":{opacity:0,visibility:`hidden`}},[E]:{root:{transition:`none`},content:{transition:`none`}}})),ci=S.create`
    <div
        class="${({props:e})=>w(si.content,e.className)}"
        data-rui="aside-content"
        id="${({props:e,inject:t})=>N(e,t(pn),`id`,`contentId`)}"
        data-collapsed="${({props:e,inject:t})=>!!N(e,t(pn),`collapsed`)}"
    >
        ${({props:e})=>e.renderChildren?e.renderChildren():null}
    </div>
`,Z=class extends S{provide(){let{props:e}=this;return{[pn]:{collapsed:!!e.collapsed,variant:e.variant||`outlined`,color:e.color||`neutral`,contentId:`rui-aside-${this.uid}-content`}}}template(){let{props:e}=this;return this.html`
            <aside
                class="${w(si.root,e.className)}"
                data-rui="aside"
                data-variant="${e.variant||`outlined`}"
                data-color="${e.color||`neutral`}"
                data-collapsed="${!!e.collapsed}"
                aria-label="${e.ariaLabel}"
            >
                ${e.renderChildren?e.renderChildren():null}
            </aside>
        `}};Z.Header=oi,Z.Content=ci;var li=S.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 12h.007v.008H3.75V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm-.375 5.25h.007v.008H3.75v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"/>
        </svg>
    `}),ui=S.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"/>
        </svg>
    `}),di=S.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"/>
        </svg>
    `}),fi=S.create(function(){let{className:e,size:t=`24`,width:n=t,height:r=t,label:i}=this.props;return this.html`
        <svg class="${e}" width="${n}" height="${r}" role="${i?`img`:null}" aria-label="${i}" aria-hidden="${i?null:`true`}" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" data-slot="icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"/>
        </svg>
    `}),{classes:Q}=M({root:{display:`flex`,flexDirection:`column`,marginTop:`var(--rui-app-appBarHeight)`,minHeight:`calc(var(--rui-viewport-height) - var(--rui-app-appBarHeight))`,"& a.anchor, & h2, & h3":{scrollMarginTop:`calc(var(--rui-app-appBarHeight) * 2 + var(--rui-spacing-xs) * 6)`},'& nav a[aria-current="location"]':{color:`var(--rui-palette-neutral-foregroundLevel1)`,fontWeight:`var(--rui-fontWeight-md)`}},aside:{display:`none`,flexShrink:0,width:`280px`,position:`static`,alignSelf:`stretch`,height:`auto`,maxHeight:`none`,"&[data-collapsed]":{overflow:`clip`}},asidePanel:{position:`sticky`,top:`calc(var(--rui-app-appBarHeight) + var(--rui-spacing-lg))`,display:`flex`,flexDirection:`column`,minHeight:0,maxHeight:`calc(var(--rui-viewport-height) - var(--rui-app-appBarHeight) - var(--rui-spacing-lg) * 2)`,"& > *:last-child":{paddingBottom:`var(--rui-spacing-md)`}},content:{flex:1,minWidth:0,width:`100%`,paddingTop:`var(--rui-app-appBarHeight)`},secondaryHeader:{position:`fixed`,top:`calc(var(--rui-app-appBarHeight) + var(--rui-spacing-lg))`,left:`var(--rui-spacing-md)`,right:`var(--rui-spacing-md)`,zIndex:`calc(var(--rui-zIndex-appBar, 1000) - 1)`,display:`flex`,alignItems:`center`,justifyContent:`flex-start`,padding:`var(--rui-spacing-sm) var(--rui-spacing-md)`},docsNav:{fontFamily:`var(--rui-fontFamily-body)`,fontWeight:`var(--rui-fontWeight-md)`,fontSize:`var(--rui-fontSize-md)`,lineHeight:`var(--rui-lineHeight-sm)`,marginBottom:`var(--rui-spacing-md)`,"& ul":{listStyle:`none`,padding:0,margin:0},"& li":{margin:`var(--rui-spacing-xs) 0`,padding:0},"& a":{color:`var(--rui-palette-primary-foregroundMain)`,textDecoration:`none`,"&:visited, &:active":{color:`var(--rui-palette-primary-foregroundMain)`},"&:hover":{textDecoration:`underline`,color:`var(--rui-palette-primary-foregroundDark)`},'&[aria-current="page"]':{color:`var(--rui-palette-neutral-foregroundLevel1)`,fontWeight:`var(--rui-fontWeight-lg)`}}},nestedIndex:{paddingLeft:`var(--rui-spacing-lg)`},markdownLink:{display:`inline-flex`,alignItems:`center`,gap:`var(--rui-spacing-xs)`,fontFamily:`var(--rui-fontFamily-body)`,fontSize:`var(--rui-fontSize-sm)`,color:`var(--rui-palette-neutral-foregroundLevel2)`,textDecoration:`none`,"&:visited, &:active":{color:`var(--rui-palette-neutral-foregroundLevel2)`},"&:hover":{textDecoration:`underline`,color:`var(--rui-palette-neutral-foregroundLevel1)`}},pager:{display:`grid`,gridTemplateColumns:`repeat(2, minmax(0, 1fr))`,gap:`var(--rui-spacing-md)`,boxSizing:`border-box`,maxWidth:`var(--rui-app-maxWidth)`,margin:`0 auto`,padding:`var(--rui-spacing-lg) var(--rui-spacing-lg) calc(var(--rui-spacing-xxxxl) * 2)`},pagerLink:{display:`grid`,gap:`var(--rui-spacing-xxs)`,padding:`var(--rui-spacing-md) var(--rui-spacing-lg)`,border:`1px solid ${j(`var(--rui-palette-neutral-foregroundLevel1)`,.2)}`,borderRadius:`var(--rui-borderRadius-md)`,textDecoration:`none`,color:`var(--rui-palette-neutral-foregroundLevel1)`,transition:`border-color 0.15s ease`,"&:hover":{borderColor:`var(--rui-palette-primary-main)`},"&:focus-visible":{outline:`2px solid var(--rui-palette-primary-main)`,outlineOffset:`2px`},"& span":{display:`inline-flex`,alignItems:`center`,gap:`var(--rui-spacing-xs)`,fontSize:`var(--rui-fontSize-sm)`,color:`var(--rui-palette-neutral-foregroundLevel3)`},"& strong":{fontFamily:`var(--rui-fontFamily-heading)`,fontWeight:`var(--rui-fontWeight-lg)`,color:`var(--rui-palette-primary-foregroundMain)`}},pagerNext:{gridColumn:2,textAlign:`end`,"& span":{justifyContent:`flex-end`}},[cn(`sm`)]:{$root:{flexDirection:`row`,"& a.anchor, & h2, & h3":{scrollMarginTop:`var(--rui-app-appBarHeight)`}},$aside:{display:`flex`},$content:{flex:1,minWidth:0,paddingTop:0,paddingLeft:`var(--rui-spacing-xl)`,paddingRight:`var(--rui-spacing-xl)`},$secondaryHeader:{display:`none`}}}),pi=S.create`
    <nav class="${Q.docsNav}" aria-label="Documentation pages">
        <ul>
            ${({props:e,html:t})=>e.pages.map(n=>{let r=z(e.location)===n.slug;return t`<li>
                    <a
                        href="${L(n.slug)}"
                        data-router
                        aria-current="${r?`page`:null}"
                    >${n.title}</a>
                    ${r&&n.Index?t`<${n.Index} className="${Q.nestedIndex}" />`:null}
                </li>`})}
        </ul>
    </nav>
`,mi=S.create`
    <a
        class="${Q.markdownLink}"
        href="${({props:e})=>jn(e.slug)}"
        type="text/markdown"
    >
        <${ui} width="16" height="16" />
        View as Markdown
    </a>
`,hi=S.create`
    <nav class="${Q.pager}" aria-label="Previous and next pages" data-pagefind-ignore>
        ${({props:e,html:t})=>{let n=e.pages.findIndex(t=>t.slug===e.slug),r=e.pages[n-1],i=e.pages[n+1];return[r?t`<a class="${Q.pagerLink}" href="${L(r.slug)}" data-router rel="prev">
                    <span><${di} width="14" height="14" />Previous</span>
                    <strong>${r.title}</strong>
                </a>`:null,i?t`<a class="${w(Q.pagerLink,Q.pagerNext)}" href="${L(i.slug)}" data-router rel="next">
                    <span>Next<${fi} width="14" height="14" /></span>
                    <strong>${i.title}</strong>
                </a>`:null]}}
    </nav>
`,gi=e=>{let{pages:t}=e,n=t.length>1,r=(e,r)=>{let i=t.find(e=>e.slug===z(r));return e`
            ${n?e`<${pi} pages=${t} location=${r} />`:i?.Index?e`<${i.Index} />`:null}
            ${i?e`<${mi} slug="${i.slug}" />`:null}
        `},i=S.create`
        <div class="${Q.root}">
            <${Z}
                className="${Q.aside}"
                ariaLabel="Documentation"
                collapsed="${({state:e})=>e.collapsed}"
            >
                <div class="${Q.asidePanel}">
                    <${Z.Header}
                        collapseButtonTitle="Toggle sidebar"
                        handleToggle="${({state:e})=>()=>{e.collapsed=!e.collapsed}}"
                    />
                    <${Z.Content}>
                        ${({props:e,html:t})=>r(t,e.location)}
                    </${Z.Content}>
                </div>
            </${Z}>
            <${K}
                className="${Q.secondaryHeader}"
                color="neutral"
            >
                <${P}
                    label="Index"
                    variant="plain"
                    color="neutral"
                    ariaHaspopup="dialog"
                    renderLeftIcon="${({html:e})=>()=>e`<${li} />`}"
                    handleClick="${({state:e})=>()=>{e.dialogOpen=!0}}"
                />
            </${K}>
            ${({state:e,props:t,inject:n,html:i})=>e.dialogOpen&&!n(dn).sm?i`<${I}
                    handleClose=${()=>{e.dialogOpen=!1}}
                    shadow="lg"
                >
                    <${I.Header} title="Index" closeButton />
                    <${I.Content}>
                        <div onClick=${t=>{t.target.closest(`a`)&&(e.dialogOpen=!1)}}>
                            ${r(i,t.location)}
                        </div>
                    </${I.Content}>
                </${I}>`:null}
            <main
                class="${Q.content}"
                data-pagefind-body
                data-pagefind-meta="${({props:e})=>`title:${t.find(t=>t.slug===z(e.location))?.title??``}`}"
            >
                ${({props:e,html:n})=>{let r=t.find(t=>t.slug===z(e.location));return r?n`<${r.Content.Component} />`:null}}
                ${({props:e,html:r})=>n?r`<${hi} pages=${t} slug="${z(e.location)}" />`:null}
            </main>
        </div>
    `.extend({onCreate(){this.state=new l({collapsed:!1,dialogOpen:!1})},onHydrate(){this.currentSectionId=null;let e=null,t=()=>{e===null&&(e=requestAnimationFrame(()=>{e=null,this.updateCurrentSection()}))};window.addEventListener(`scroll`,t,{passive:!0}),window.addEventListener(`resize`,t),this.destroyQueue.push(()=>{window.removeEventListener(`scroll`,t),window.removeEventListener(`resize`,t),e!==null&&cancelAnimationFrame(e)}),this.updateCurrentSection()},onUpdate(){this.updateCurrentSection()},updateCurrentSection(){let e=[...this.el.querySelectorAll(`nav[aria-label="On this page"] a[href*="#"]`)],t=e=>decodeURIComponent(e.hash.slice(1)),n=[...new Set(e.map(t))].map(e=>document.getElementById(e)).filter(Boolean),r=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-1,i=window.innerHeight/3,a=r?n[n.length-1]:n.findLast(e=>e.getBoundingClientRect().top<=i);e.forEach(e=>{a&&t(e)===a.id?e.setAttribute(`aria-current`,`location`):e.removeAttribute(`aria-current`)});let o=a?.id??null;if(o===this.currentSectionId)return;this.currentSectionId=o;let s=this.el.querySelector(`[data-rui="aside-content"] a[aria-current="location"]`),c=s?.closest(`[data-rui="aside-content"]`);if(!c)return;let l=s.getBoundingClientRect(),u=c.getBoundingClientRect();(l.top<u.top||l.bottom>u.bottom)&&(c.scrollTop+=l.top-u.top-c.clientHeight/2)}});return i.pages=t,i},_i=[],vi=(e,t)=>{let n=null,r={source:t,Component:null,load(){return n??=e().then(e=>{r.Component=e.default},e=>{throw n=null,e}),n}};return _i.push(r),r},{classes:yi}=M({root:{fontFamily:`var(--rui-fontFamily-body)`,fontWeight:`var(--rui-fontWeight-xs)`,fontSize:`var(--rui-fontSize-sm)`,lineHeight:`var(--rui-lineHeight-sm)`,color:`var(--rui-palette-neutral-foregroundLevel2)`,"& > p":{fontFamily:`var(--rui-fontFamily-body)`,fontWeight:`var(--rui-fontWeight-lg)`,fontSize:`var(--rui-fontSize-lg)`,lineHeight:`var(--rui-lineHeight-xs)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-sm) 0`,padding:`0`,borderBottom:`none`},"& ul":{listStyle:`none`,padding:`0`,margin:`0`},"& li":{margin:`var(--rui-spacing-xs) 0`,padding:`0`},"& a":{color:`var(--rui-palette-primary-foregroundMain)`,textDecoration:`none`,"&:visited, &:active":{color:`var(--rui-palette-primary-foregroundMain)`},"&:hover":{textDecoration:`underline`,color:`var(--rui-palette-primary-foregroundDark)`}},"& code":{fontSize:`var(--rui-fontSize-sm)`},"& ul ul":{paddingLeft:`var(--rui-spacing-lg)`}}}),bi=S.create`
            <nav aria-label="On this page" class="${({props:e})=>w(yi.root,e.className)}"><ul><li><a href="/docs/components/#three-ways-to-write-a-component">Three ways to write a component</a><ul><li><a href="/docs/components/#which-one-to-use">Which one to use</a></li></ul></li><li><a href="/docs/components/#combining-the-forms">Combining the forms</a></li><li><a href="/docs/components/#function-vs-value-interpolations">Function vs. value interpolations</a></li><li><a href="/docs/components/#attribute-values">Attribute values</a></li><li><a href="/docs/components/#event-handlers">Event handlers</a></li><li><a href="/docs/components/#props-and-callbacks">Props and callbacks</a></li><li><a href="/docs/components/#context">Context</a></li><li><a href="/docs/components/#lists">Lists</a></li><li><a href="/docs/components/#functions-across-renders">Functions across renders</a></li><li><a href="/docs/components/#switching-components">Switching components</a></li><li><a href="/docs/components/#component-tags-and-built-components">Component tags and built components</a></li><li><a href="/docs/components/#containers-returning-a-component">Containers: returning a component</a></li><li><a href="/docs/components/#the-root-partial">The root partial</a></li></ul></nav>
        `,{classes:xi}=M({root:{fontFamily:`var(--rui-fontFamily-body)`,fontWeight:`var(--rui-fontWeight-xs)`,fontSize:`var(--rui-fontSize-sm)`,lineHeight:`var(--rui-lineHeight-sm)`,color:`var(--rui-palette-neutral-foregroundLevel2)`,"& > p":{fontFamily:`var(--rui-fontFamily-body)`,fontWeight:`var(--rui-fontWeight-lg)`,fontSize:`var(--rui-fontSize-lg)`,lineHeight:`var(--rui-lineHeight-xs)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-sm) 0`,padding:`0`,borderBottom:`none`},"& ul":{listStyle:`none`,padding:`0`,margin:`0`},"& li":{margin:`var(--rui-spacing-xs) 0`,padding:`0`},"& a":{color:`var(--rui-palette-primary-foregroundMain)`,textDecoration:`none`,"&:visited, &:active":{color:`var(--rui-palette-primary-foregroundMain)`},"&:hover":{textDecoration:`underline`,color:`var(--rui-palette-primary-foregroundDark)`}},"& code":{fontSize:`var(--rui-fontSize-sm)`},"& ul ul":{paddingLeft:`var(--rui-spacing-lg)`}}}),Si=S.create`
            <nav aria-label="On this page" class="${({props:e})=>w(xi.root,e.className)}"><ul><li><a href="/docs/typescript/#components">Components</a></li><li><a href="/docs/typescript/#models">Models</a></li><li><a href="/docs/typescript/#helper-types">Helper types</a></li><li><a href="/docs/typescript/#contexts">Contexts</a></li><li><a href="/docs/typescript/#typing-template-interpolations">Typing template interpolations</a><ul><li><a href="/docs/typescript/#templates-that-call-the-components-own-methods">Templates that call the component's own methods</a></li><li><a href="/docs/typescript/#functions-passed-to-a-child">Functions passed to a child</a></li></ul></li><li><a href="/docs/typescript/#known-limitations">Known limitations</a></li></ul></nav>
        `,{classes:Ci}=M({root:{fontFamily:`var(--rui-fontFamily-body)`,fontWeight:`var(--rui-fontWeight-xs)`,fontSize:`var(--rui-fontSize-sm)`,lineHeight:`var(--rui-lineHeight-sm)`,color:`var(--rui-palette-neutral-foregroundLevel2)`,"& > p":{fontFamily:`var(--rui-fontFamily-body)`,fontWeight:`var(--rui-fontWeight-lg)`,fontSize:`var(--rui-fontSize-lg)`,lineHeight:`var(--rui-lineHeight-xs)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-sm) 0`,padding:`0`,borderBottom:`none`},"& ul":{listStyle:`none`,padding:`0`,margin:`0`},"& li":{margin:`var(--rui-spacing-xs) 0`,padding:`0`},"& a":{color:`var(--rui-palette-primary-foregroundMain)`,textDecoration:`none`,"&:visited, &:active":{color:`var(--rui-palette-primary-foregroundMain)`},"&:hover":{textDecoration:`underline`,color:`var(--rui-palette-primary-foregroundDark)`}},"& code":{fontSize:`var(--rui-fontSize-sm)`},"& > ul > li":{fontSize:`var(--rui-fontSize-md)`,fontWeight:`var(--rui-fontWeight-md)`},"& ul ul":{paddingLeft:`var(--rui-spacing-lg)`,marginTop:`var(--rui-spacing-xs)`,fontSize:`var(--rui-fontSize-sm)`,fontWeight:`var(--rui-fontWeight-sm)`}}}),wi=S.create`
            <nav aria-label="On this page" class="${({props:e})=>w(Ci.root,e.className)}"><p>Modules</p>
<ul>
<li><a href="/docs/api/#module_component">Component</a><ul>
<li><em>instance</em><ul>
<li><a href="/docs/api/#module_component__createprops">.createProps(props)</a></li>
<li><a href="/docs/api/#module_component__provide">.provide()</a></li>
<li><a href="/docs/api/#module_component__inject">.inject(key)</a></li>
<li><a href="/docs/api/#module_component__subscribe">.subscribe(model, [type], [listener])</a></li>
<li><a href="/docs/api/#module_component__partial">.partial(strings, …expressions)</a></li>
<li><a href="/docs/api/#module_component__template">.template()</a></li>
<li><a href="/docs/api/#module_component__tostring">.toString()</a></li>
<li><a href="/docs/api/#module_component__render">.render()</a></li>
<li><a href="/docs/api/#module_component__oncreate">.onCreate(…args)</a></li>
<li><a href="/docs/api/#module_component__onchange">.onChange(model, changed)</a></li>
<li><a href="/docs/api/#module_component__onhydrate">.onHydrate()</a></li>
<li><a href="/docs/api/#module_component__onbeforerecycle">.onBeforeRecycle()</a></li>
<li><a href="/docs/api/#module_component__onrecycle">.onRecycle()</a></li>
<li><a href="/docs/api/#module_component__onbeforeupdate">.onBeforeUpdate()</a></li>
<li><a href="/docs/api/#module_component__onupdate">.onUpdate()</a></li>
<li><a href="/docs/api/#module_component__ondestroy">.onDestroy(…args)</a></li></ul></li>
<li><em>static</em><ul>
<li><a href="/docs/api/#module_component_markassafehtml">.markAsSafeHTML(value)</a></li>
<li><a href="/docs/api/#module_component_extend">.extend(object)</a></li>
<li><a href="/docs/api/#module_component_mount">.mount([options], [containerEl], [shouldHydrateExistingDOM])</a></li>
<li><a href="/docs/api/#module_component_create">.create(strings, …expressions)</a></li></ul></li></ul></li>
<li><a href="/docs/api/#module_emitter">Emitter</a><ul>
<li><a href="/docs/api/#module_emitter__on">.on(type, listener)</a></li>
<li><a href="/docs/api/#module_emitter__once">.once(type, listener)</a></li>
<li><a href="/docs/api/#module_emitter__off">.off([type], [listener])</a></li>
<li><a href="/docs/api/#module_emitter__emit">.emit(type, […args])</a></li>
<li><a href="/docs/api/#module_emitter__listento">.listenTo(emitter, type, listener)</a></li>
<li><a href="/docs/api/#module_emitter__listentoonce">.listenToOnce(emitter, type, listener)</a></li>
<li><a href="/docs/api/#module_emitter__stoplistening">.stopListening([emitter], [type], [listener])</a></li></ul></li>
<li><a href="/docs/api/#module_model">Model</a><ul>
<li><em>instance</em><ul>
<li><a href="/docs/api/#module_model__preinitialize">.preinitialize([attributes], […args])</a></li>
<li><a href="/docs/api/#module_model__defineattribute">.defineAttribute(key)</a></li>
<li><a href="/docs/api/#module_model__get">.get(key)</a></li>
<li><a href="/docs/api/#module_model__set">.set(key, [value], […args])</a></li>
<li><a href="/docs/api/#module_model__parse">.parse([data], […args])</a></li>
<li><a href="/docs/api/#module_model__tojson">.toJSON()</a></li></ul></li>
<li><em>static</em><ul>
<li><a href="/docs/api/#module_model_attributeprefix">.attributePrefix</a> : <code>string</code></li></ul></li></ul></li>
<li><a href="/docs/api/#module_view">View</a><ul>
<li><em>instance</em><ul>
<li><a href="/docs/api/#module_view__preinitialize">.preinitialize(options)</a></li>
<li><a href="/docs/api/#module_view__\$">.\$(selector)</a></li>
<li><a href="/docs/api/#module_view__\$\$">.\$\$(selector)</a></li>
<li><a href="/docs/api/#module_view__destroy">.destroy(options)</a></li>
<li><a href="/docs/api/#module_view__ondestroy">.onDestroy(options)</a></li>
<li><a href="/docs/api/#module_view__addchild">.addChild(child)</a></li>
<li><a href="/docs/api/#module_view__destroychildren">.destroyChildren()</a></li>
<li><a href="/docs/api/#module_view__ensureuid">.ensureUid()</a></li>
<li><a href="/docs/api/#module_view__ensureelement">.ensureElement()</a></li>
<li><a href="/docs/api/#module_view__createelement">.createElement(tag, attributes)</a></li>
<li><a href="/docs/api/#module_view__removeelement">.removeElement()</a></li>
<li><a href="/docs/api/#module_view__delegateevents">.delegateEvents([events])</a></li>
<li><a href="/docs/api/#module_view__undelegateevents">.undelegateEvents()</a></li>
<li><a href="/docs/api/#module_view__render">.render()</a></li></ul></li>
<li><em>static</em><ul>
<li><a href="/docs/api/#module_view_uid">.uid</a> : <code>number</code></li>
<li><a href="/docs/api/#module_view_sanitize">.sanitize(value)</a></li>
<li><a href="/docs/api/#module_view_resetuid">.resetUid()</a></li></ul></li></ul></li>
</ul>
<p>Typedefs</p>
<ul>
<li><a href="/docs/api/#componentpartial">ComponentPartial</a> : <code>object</code></li>
</ul>
</nav>
        `,{classes:Ti}=M({root:{fontFamily:`var(--rui-fontFamily-body)`,fontWeight:`var(--rui-fontWeight-xs)`,fontSize:`var(--rui-fontSize-sm)`,lineHeight:`var(--rui-lineHeight-sm)`,color:`var(--rui-palette-neutral-foregroundLevel2)`,"& > p":{fontFamily:`var(--rui-fontFamily-body)`,fontWeight:`var(--rui-fontWeight-lg)`,fontSize:`var(--rui-fontSize-lg)`,lineHeight:`var(--rui-lineHeight-xs)`,color:`var(--rui-palette-neutral-foregroundLevel1)`,margin:`var(--rui-spacing-sm) 0`,padding:`0`,borderBottom:`none`},"& ul":{listStyle:`none`,padding:`0`,margin:`0`},"& li":{margin:`var(--rui-spacing-xs) 0`,padding:`0`},"& a":{color:`var(--rui-palette-primary-foregroundMain)`,textDecoration:`none`,"&:visited, &:active":{color:`var(--rui-palette-primary-foregroundMain)`},"&:hover":{textDecoration:`underline`,color:`var(--rui-palette-primary-foregroundDark)`}},"& code":{fontSize:`var(--rui-fontSize-sm)`},"& ul ul":{paddingLeft:`var(--rui-spacing-lg)`}}}),Ei=S.create`
            <nav aria-label="On this page" class="${({props:e})=>w(Ti.root,e.className)}"><ul><li><a href="/docs/architecture/#1-overview">1. Overview</a><ul><li><a href="/docs/architecture/#directory-map">Directory map</a></li></ul></li><li><a href="/docs/architecture/#2-emitter">2. Emitter</a></li><li><a href="/docs/architecture/#3-model">3. Model</a></li><li><a href="/docs/architecture/#4-view">4. View</a></li><li><a href="/docs/architecture/#5-component">5. Component</a><ul><li><a href="/docs/architecture/#authoring">Authoring</a></li><li><a href="/docs/architecture/#root-restrictions">Root restrictions</a></li><li><a href="/docs/architecture/#lifecycle">Lifecycle</a></li><li><a href="/docs/architecture/#slotted-content">Slotted content</a></li><li><a href="/docs/architecture/#context">Context</a></li><li><a href="/docs/architecture/#handlers-and-props-across-renders">Handlers and props across renders</a></li></ul></li><li><a href="/docs/architecture/#6-the-render-engine">6. The render engine</a><ul><li><a href="/docs/architecture/#skeleton-and-partial">Skeleton and partial</a></li><li><a href="/docs/architecture/#slots">Slots</a></li><li><a href="/docs/architecture/#three-phases">Three phases</a></li><li><a href="/docs/architecture/#emission-is-tostring">Emission is <code>toString</code></a></li><li><a href="/docs/architecture/#interpolation-reconcile">Interpolation reconcile</a></li><li><a href="/docs/architecture/#slot-based-recycling">Slot-based recycling</a></li><li><a href="/docs/architecture/#transparent-container-anchored">Transparent, container, anchored</a></li><li><a href="/docs/architecture/#attributes">Attributes</a></li><li><a href="/docs/architecture/#wire-format-constants">Wire format (<code>Constants</code>)</a></li></ul></li><li><a href="/docs/architecture/#7-ssr-and-hydration">7. SSR and hydration</a></li><li><a href="/docs/architecture/#8-development-mode">8. Development mode</a></li><li><a href="/docs/architecture/#9-internal-boundary-and-extension-points">9. Internal boundary and extension points</a></li><li><a href="/docs/architecture/#10-glossary">10. Glossary</a></li><li><a href="/docs/architecture/#related">Related</a></li></ul></nav>
        `,Di=`modulepreload`,Oi=function(e){return`/`+e},ki={},Ai=function(e){return e.pathname.endsWith(`.css`)},ji=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},Mi=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Oi(t,n);let r=s(t),i=Ai(r);return ji(ki,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Di,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Ni=[{slug:`components`,title:`Writing components`,description:`The three forms and which to use, interpolations, containers and the root partial.`,modified:`2026-12-01`,Index:bi,Content:vi(()=>Mi(()=>import(`./Components-BGaieGYT.js`),__vite__mapDeps([0,1])),`src/Components.js`)},{slug:`typescript`,title:`TypeScript`,description:`Typing components, models and template interpolations.`,modified:`2026-12-01`,Index:Si,Content:vi(()=>Mi(()=>import(`./TypeScript-9ITQKg0P.js`),__vite__mapDeps([2,1])),`src/TypeScript.js`)},{slug:`api`,title:`API`,description:`Every Rasti class, method and option.`,modified:`2026-12-01`,Index:wi,Content:vi(()=>Mi(()=>import(`./Api-CvJbpuQR.js`),__vite__mapDeps([3,1])),`src/Api.js`)},{slug:`architecture`,title:`Architecture`,description:`How the pieces fit together: components, the render engine, recycling and SSR.`,modified:`2026-12-01`,Index:Ei,Content:vi(()=>Mi(()=>import(`./Architecture-DDwdbvYH.js`),__vite__mapDeps([4,1])),`src/Architecture.js`)}],Pi=gi({pages:Ni}),Fi=`5.0.0`,$=`https://github.com/8tentaculos/rasti`,Ii=`https://www.npmjs.com/package/rasti`,{AppBar:Li,AppBarMenuContent:Ri}=Ar({docsHref:L(Ni[0].slug),logoAlt:`Rasti`,playgroundUrl:`https://codepen.io/editor/8tentaculos/pen/01a16f20-8f88-7131-b1d4-d3a57b1c008a?tab=script.js`,githubUrl:$,npmUrl:Ii,version:Fi,changelogUrl:`${$}/blob/master/CHANGELOG.md`}),zi=Vn({title:`Rasti`,alternateName:`Rasti.js`,tagline:`HTML-first, composable user interfaces`,description:`Rasti is a library for building state-driven user interfaces from HTML-first components.`,siteUrl:`https://rasti.js.org`,githubUrl:$,npmUrl:Ii,version:Fi,AppBar:Li,AppBarMenuContent:Ri,Cover:Ur,Description:Gr,Features:$r,Readme:ri,AboutSite:Nr({projectName:`Rasti`,projectGithubUrl:$}),Docs:Pi,docsPages:Ni,Footer:Pr({licenseUrl:`${$}/blob/master/LICENSE`,startYear:2018})});zi.route(window.__APP_OPTIONS__.url).then(({model:e,router:t})=>zi.mount({model:e,router:t},document.getElementById(`root`),!0),e=>console.error(`Could not load the page to hydrate it`,e));export{k as a,T as c,S as d,ln as i,D as l,hn as n,M as o,j as r,O as s,X as t,w as u};