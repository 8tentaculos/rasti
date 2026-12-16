import Emitter from './Emitter.js';

import getResult from './utils/getResult.js';
import createDevelopmentWarningMessage from './utils/createDevelopmentWarningMessage.js';

import __DEV__ from './utils/dev.js';

/**
 * The prototypes a class keeps for the sets of attributes its models hold, by class and
 * then by that set. Two models of a class holding the same attributes take the same one.
 * @type {WeakMap<Function, Map<string, object>>}
 * @private
 */
const shapes = new WeakMap();

/**
 * The keys each of those prototypes already carries, so the accessors are generated for
 * the first model of a shape and never again.
 * @type {WeakMap<object, Set<string>>}
 * @private
 */
const defined = new WeakMap();

/**
 * The most sets of attributes a class keeps a prototype for. Models whose keys come
 * from data, such as one keyed by ids, may hold a different set each, and a prototype
 * kept for every one of them would never be released.
 * @type {number}
 * @private
 */
const MAX_SHAPES = 256;

/**
 * The prototype a model takes: the one its class already gives it, with the accessors
 * for this set of attributes on top. It goes between the model and its class rather
 * than replacing anything, so methods, `instanceof` and `constructor` are untouched.
 *
 * One per class and set of attributes, which is what keeps each of them small — an
 * engine stops treating a prototype as a fixed shape once it carries a few dozen
 * properties, and the sharing is worth nothing after that. Once a class keeps
 * `MAX_SHAPES` of them, a model holding a set it has none for takes one of its own,
 * released with the model.
 * @param {Model} model The model being constructed, still on its class's prototype.
 * @param {Array<string>} keys The attribute names it holds.
 * @return {object} The prototype to give the model.
 * @private
 */
const shapeFor = (model, keys) => {
    const Class = model.constructor;
    let byShape = shapes.get(Class);
    if (!byShape) shapes.set(Class, byShape = new Map());
    // Joined on a character an attribute name cannot hold, so `{ 'a,b' : 1 }` and
    // `{ a : 1, b : 1 }` are different shapes rather than the same one. The prefix is
    // part of it: it names the properties, so changing it makes for a different shape.
    const id = `${Class.attributePrefix}\u0000${keys.join('\u0000')}`;
    let shape = byShape.get(id);

    if (!shape) {
        shape = Object.create(Object.getPrototypeOf(model));
        defined.set(shape, new Set());
        if (byShape.size < MAX_SHAPES) byShape.set(id, shape);
    }

    return shape;
};

/**
 * Warn when an attribute's generated property would shadow a member the model already
 * has: a method it inherits (`on`, `set`, `toJSON`) or a field the constructor wrote
 * (`attributes`, `previous`). A method is gone for good — the generated property sits
 * closer than it does, including for the ones the framework itself calls; a field wins
 * instead, and the attribute is left with no property at all (see `defineAttribute`).
 * `attributePrefix` is the way out of both, which is what it is for.
 * Development only.
 * @param {Model} model The model defining the property.
 * @param {string} property The property name about to be defined.
 * @private
 */
const warnShadowedMember = (model, property) => {
    if (!(property in model)) return;
    const name = model.constructor.name || 'Model';
    // The suggestion subclasses `Model`, so a model of `Model` itself needs a name for it.
    const subclass = name === 'Model' ? 'MyModel' : name;
    console.warn(createDevelopmentWarningMessage(
        `Attribute "${property}" shadows a member of ${name}\n` +
        'The generated property is reached before the member it is named after, so\n' +
        'whatever calls that member stops working.\n' +
        '\n' +
        'Rename the attribute, or prefix the generated properties:\n' +
        '\n' +
        `  class ${subclass} extends Model {\n` +
        '      static attributePrefix = \'attr_\';\n' +
        '  }'
    ));
};

/**
 * - Orchestrates data and business logic.
 * - Emits events when data changes.
 * 
 * A `Model` manages an internal table of data attributes and triggers change events when any of its data is modified.  
 * Models may handle syncing data with a persistence layer. To design your models, create atomic, reusable objects 
 * that contain all the necessary functions for manipulating their specific data.  
 * Models should be easily passed throughout your app and used anywhere the corresponding data is needed.
 * 
 * ## Construction Flow
 * 1. `preinitialize()` is called with all constructor arguments
 * 2. `this.defaults` are resolved (if function, it's called and bound to the model)
 * 3. `parse()` is called with all constructor arguments to process the data
 * 4. `this.attributes` is built by merging defaults and parsed data
 * 5. Getters/setters are generated for each attribute to emit change events
 * 
 * @module
 * @extends Emitter
 * @param {object} [attributes={}] Primary data object containing model attributes
 * @param {...*} [args] Additional arguments passed to `preinitialize` and `parse` methods
 * @property {object|Function} defaults Default attributes for the model. If a function, it's called bound to the model instance to get defaults.
 * @property {object} previous Object containing previous attributes when a change occurs.
 * @example
 * import { Model } from 'rasti';
 * 
 * // User model
 * class User extends Model {
 *     preinitialize() {
 *         this.defaults = { name : '', email : '', role : 'user' };
 *     }
 * }
 * // Order model with nested User and custom methods
 * class Order extends Model {
 *     preinitialize(attributes, options = {}) {
 *         this.defaults = {
 *             id : null,
 *             total : 0,
 *             status : 'pending',
 *             user : null
 *         };
 * 
 *         this.apiUrl = options.apiUrl || '/api/orders';
 *     }
 *
 *     parse(data, options = {}) {
 *         const parsed = { ...data };
 *         
 *         // Convert user object to User model instance
 *         if (data.user && !(data.user instanceof User)) {
 *             parsed.user = new User(data.user);
 *         }
 * 
 *         return parsed;
 *     }
 * 
 *     toJSON() {
 *         const result = {};
 *         for (const [key, value] of Object.entries(this.attributes)) {
 *             if (value instanceof Model) {
 *                 result[key] = value.toJSON();
 *             } else {
 *                 result[key] = value;
 *             }
 *         }
 *         return result;
 *     }
 * 
 *     async fetch() {
 *         try {
 *             const response = await fetch(`${this.apiUrl}/${this.id}`);
 *             const data = await response.json();
 *             
 *             // Parse the fetched data and update model
 *             const parsed = this.parse(data);
 *             this.set(parsed, { source : 'fetch' });
 * 
 *             return this;
 *         } catch (error) {
 *             console.error('Failed to fetch order:', error);
 *             throw error;
 *         }
 *     }
 * }
 * 
 * // Create order with nested user data
 * const order = new Order({
 *     id : 123,
 *     total : 99.99,
 *     user : { name : 'Alice', email : 'alice@example.com' }
 * });
 * 
 * console.log(order.user instanceof User); // true
 * // Serialize with nested models
 * const json = order.toJSON();
 * console.log(json); // { id: 123, total: 99.99, status: 'pending', user: { name: 'Alice', email: 'alice@example.com', role: 'user' } }
 * 
 * // Listen to fetch updates
 * order.on('change', (model, changed, options) => {
 *     if (options?.source === 'fetch') {
 *         console.log('Order updated from server:', changed);
 *     }
 * });
 * 
 * // Fetch latest data from server
 * await order.fetch();
 */
export default class Model extends Emitter {
    constructor() {
        super();
        // Call preinitialize.
        this.preinitialize.apply(this, arguments);
        // Set attributes object with defaults and passed attributes.
        this.attributes = Object.assign({}, getResult(this.defaults, this), this.parse.apply(this, arguments));
        // Object to store previous attributes when a change occurs.
        this.previous = {};
        const keys = Object.keys(this.attributes);
        // Take the prototype this class keeps for these attributes, so every model of
        // the same shape reads them through the same properties.
        Object.setPrototypeOf(this, shapeFor(this, keys));
        // Generate getters/setters for every attribute.
        keys.forEach(this.defineAttribute, this);
    }

    /**
     * Called before any instantiation logic runs for the Model.
     * Receives all constructor arguments, allowing for flexible initialization patterns.
     * Use this to set up `defaults`, configure the model, or handle custom constructor arguments.
     * @param {object} [attributes={}] Primary data object containing model attributes
     * @param {...*} [args] Additional arguments passed from the constructor
     * @example
     * class User extends Model {
     *     preinitialize(attributes, options = {}) {
     *         this.defaults = { name : '', role : options.defaultRole || 'user' };
     *         this.apiEndpoint = options.apiEndpoint || '/users';
     *     }
     * }
     * const user = new User({ name : 'Alice' }, { defaultRole : 'admin', apiEndpoint : '/api/users' });
     */
    preinitialize() {}

    /**
     * Generate getter/setter for the given attribute key to emit `change` events.
     * The property name uses `attributePrefix` + key (e.g., with prefix 'attr_', key 'name' becomes 'attr_name').
     * Called internally by the constructor for each key in `this.attributes`.
     * Override with an empty method if you don't want automatic getters/setters.
     *
     * The accessors are generated once for each class and set of attributes, on a
     * prototype shared by every model holding them, so they are inherited rather than
     * own properties of the model. A class shares them for up to 256 sets; a model
     * holding any other set gets a prototype of its own.
     *
     * @param {string} key Attribute key from `this.attributes`
     * @example
     * // Custom prefix for all attributes
     * class PrefixedModel extends Model {
     *     static attributePrefix = 'attr_';
     * }
     * const model = new PrefixedModel({ name: 'Alice' });
     * console.log(model.attr_name); // 'Alice'
     * 
     * // Disable automatic getters/setters
     * class ManualModel extends Model {
     *     defineAttribute() {
     *         // Empty - no getters/setters generated
     *     }
     *     
     *     getName() {
     *         return this.get('name'); // Manual getter
     *     }
     * }
     */
    defineAttribute(key) {
        // The prototype the model took for its attributes (see `shapeFor`): the accessors
        // go there, generated for the first model of a shape and shared by the rest.
        const target = Object.getPrototypeOf(this);
        const keys = defined.get(target);
        if (keys.has(key)) return;
        keys.add(key);

        const property = `${this.constructor.attributePrefix}${key}`;

        if (__DEV__) warnShadowedMember(this, property);
        // A field the constructor wrote is not one an accessor can take over: from the
        // prototype it would catch the next model's `this.attributes = ...` in its
        // setter, which reads `this.attributes` back and never returns. The attribute
        // keeps its place in `attributes` and is reached through `get` and `set`. The
        // key is in the class's set either way, so the choice is made once, not per
        // model.
        if (Object.prototype.hasOwnProperty.call(this, property)) return;

        Object.defineProperty(target, property, {
            get() { return this.get(key); },
            set(value) { this.set(key, value); }
        });
    }

    /**
     * Get an attribute from `this.attributes`.
     * This method is called internally by generated getters.
     * @param {string} key Attribute key.
     * @return {any} The attribute value.
     */
    get(key) {
        return this.attributes[key];
    }

    /**
     * Set one or more attributes into `this.attributes` and emit change events.
     * Supports two call signatures: `set(key, value, ...args)` or `set(object, ...args)`.
     * Additional arguments are passed to change event listeners, enabling custom behavior.
     * 
     * A `set` called from a `change:attribute` listener joins the `change` event of the
     * `set` that triggered it: that event is emitted once, after every `change:attribute`,
     * with all the attributes changed in between and the arguments of the first `set`.
     * A `set` called from a `change` listener emits a `change` event of its own.
     * 
     * @param {string|object} key Attribute key (string) or object containing key-value pairs
     * @param {*} [value] Attribute value (when key is string)
     * @param {...*} [args] Additional arguments passed to event listeners
     * @return {Model} This model instance for chaining
     * @emits change Emitted when any attribute changes. Listeners receive `(model, changedAttributes, ...args)`
     * @emits change:attribute Emitted for each changed attribute. Listeners receive `(model, newValue, ...args)`
     * @example
     * // Basic usage
     * model.set('name', 'Alice');
     * model.set({ name : 'Alice', age : 30 });
     * 
     * // With options for listeners
     * model.set('name', 'Bob', { silent : false, validate : true });
     * model.on('change:name', (model, value, options) => {
     *     if (options?.validate) {
     *         // Custom validation logic
     *     }
     * });
     */
    set(key, value) {
        // Are we in a nested `set` call?
        // Calling a `set` inside a `change:attribute` or `change` event listener
        const changing = this._changing;
        this._changing = true;
        try {
            // Store previous attributes.
            if (!changing) {
                this.previous = Object.assign({}, this.attributes);
            }
            // Changed attributes, or undefined when nothing changes, and the position of
            // the first extra argument: after the value, or after the attributes object.
            let changed, argsOffset = 2;
            // Handle both `"key", value` and `{key: value}` style arguments.
            if (typeof key === 'object') {
                argsOffset = 1;
                // Set attributes.
                for (const k in key) {
                    // Use equality to determine if value changed.
                    if (key[k] !== this.attributes[k]) {
                        if (!changed) changed = {};
                        changed[k] = key[k];
                        this.attributes[k] = key[k];
                    }
                }
            } else if (value !== this.attributes[key]) {
                changed = { [key] : value };
                this.attributes[key] = value;
            }
            // Pending `change` event: the changed attributes, then the extra arguments.
            // A `set` nested in a `change:attribute` listener merges its changes into the
            // event still pending, which keeps the arguments of the `set` that started it.
            if (changed) {
                // Extra arguments for the listeners, or false when there are none.
                const args = arguments.length > argsOffset && Array.prototype.slice.call(arguments, argsOffset);
                if (this._pending) Object.assign(this._pending[0], changed);
                else this._pending = args ? [changed, ...args] : [changed];
                // Emit `change:attribute` events.
                for (const key in changed) {
                    if (args) {
                        this.emit(`change:${key}`, this, changed[key], ...args);
                    } else {
                        this.emit(`change:${key}`, this, changed[key]);
                    }
                }
            }
            // Don't emit `change` event until the end of the nested
            // `set` calls inside `change:attribute` event listeners.
            if (changing) return this;
            // Emit `change` events, that might be nested.
            while (this._pending) {
                const pendingChange = this._pending;
                this._pending = null;
                if (pendingChange.length > 1) this.emit('change', this, ...pendingChange);
                else this.emit('change', this, pendingChange[0]);
            }
        } finally {
            // Reset flags once the outermost `set` is done, even when a listener throws,
            // so the next `set` is not taken for a nested one and still emits `change`.
            if (!changing) {
                this._pending = null;
                this._changing = false;
            }
        }

        return this;
    }

    /**
     * Transforms and validates data before it becomes model attributes.
     * Called during construction with all constructor arguments, allowing flexible data processing.
     * Override this method to transform incoming data, create nested models, or handle different data formats.
     * 
     * @param {object} [data={}] Primary data object to be parsed into attributes
     * @param {...*} [args] Additional arguments from constructor, useful for parsing options
     * @return {object} Processed data that will become the model's attributes
     * @example
     * // Transform nested objects into models
     * class User extends Model {}
     * class Order extends Model {
     *     parse(data, options = {}) {
     *         // Skip parsing if requested
     *         if (options.raw) return data;
     *         // Transform user data into User model
     *         const parsed = { ...data };
     *         if (data.user && !(data.user instanceof User)) {
     *             parsed.user = new User(data.user);
     *         }
     *         return parsed;
     *     }
     * }
     * 
     * // Usage with parsing options
     * const order1 = new Order({ id : 1, user : { name : 'Alice' } }); // user becomes User model
     * const order2 = new Order({ id : 2, user : { name : 'Bob' } }, { raw : true }); // user stays plain object
     */
    parse(data) {
        return data;
    }

    /**
     * Return object representation of the model to be used for JSON serialization.
     * By default returns a copy of `this.attributes`.
     * You can override this method to customize serialization behavior, such as calling `toJSON` recursively on nested Model instances.
     * @return {object} Object representation of the model to be used for JSON serialization.
     * @example
     * // Basic usage - returns a copy of model attributes:
     * const user = new Model({ name : 'Alice', age : 30 });
     * const json = user.toJSON();
     * console.log(json); // { name : 'Alice', age : 30 }
     * 
     * // Override toJSON for recursive serialization of nested models:
     * class User extends Model {}
     * class Order extends Model {
     *     parse(data) {
     *         // Ensure user is always a User model
     *         return { ...data, user : data.user instanceof User ? data.user : new User(data.user) };
     *     }
     * 
     *     toJSON() {
     *         const result = {};
     *         for (const [key, value] of Object.entries(this.attributes)) {
     *             if (value instanceof Model) {
     *                 result[key] = value.toJSON();
     *             } else {
     *                 result[key] = value;
     *             }
     *         }
     *         return result;
     *     }
     * }
     * const order = new Order({ id : 1, user : { name : 'Alice' } });
     * const json = order.toJSON();
     * console.log(json); // { id : 1, user : { name : 'Alice' } }
     */
    toJSON() {
        return Object.assign({}, this.attributes);
    }
}

/**
 * Static property that defines a prefix for generated getters/setters.
 * When set, all attribute properties will be prefixed (e.g., 'attr_name' instead of 'name').
 * Useful for avoiding naming conflicts or creating a consistent property naming convention.
 * @static
 * @memberof module:Model
 * @name attributePrefix
 * @type {string}
 * @default ''
 * @example
 * // Set prefix for all models of this class
 * class ApiModel extends Model {
 *     static attributePrefix = 'attr_';
 * }
 * 
 * const user = new ApiModel({ name : 'Alice', email : 'alice@example.com' });
 * console.log(user.attr_name);  // 'Alice'
 * console.log(user.attr_email); // 'alice@example.com'
 * 
 * // Still access via get/set methods without prefix
 * console.log(user.get('name')); // 'Alice'
 * user.set('name', 'Bob');
 * console.log(user.attr_name); // 'Bob'
 */
Model.attributePrefix = '';
