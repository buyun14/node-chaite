import { t as __commonJS } from "../../rolldown-runtime-DVriDoez.mjs";

//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/es5.js
var require_es5 = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/es5.js": ((exports, module) => {
	var isES5 = (function() {
		return this === void 0;
	})();
	if (isES5) module.exports = {
		freeze: Object.freeze,
		defineProperty: Object.defineProperty,
		getDescriptor: Object.getOwnPropertyDescriptor,
		keys: Object.keys,
		names: Object.getOwnPropertyNames,
		getPrototypeOf: Object.getPrototypeOf,
		isArray: Array.isArray,
		isES5,
		propertyIsWritable: function(obj, prop) {
			var descriptor = Object.getOwnPropertyDescriptor(obj, prop);
			return !!(!descriptor || descriptor.writable || descriptor.set);
		}
	};
	else {
		var has = {}.hasOwnProperty;
		var str = {}.toString;
		var proto = {}.constructor.prototype;
		var ObjectKeys = function(o) {
			var ret$1 = [];
			for (var key in o) if (has.call(o, key)) ret$1.push(key);
			return ret$1;
		};
		var ObjectGetDescriptor = function(o, key) {
			return { value: o[key] };
		};
		var ObjectDefineProperty = function(o, key, desc) {
			o[key] = desc.value;
			return o;
		};
		var ObjectFreeze = function(obj) {
			return obj;
		};
		var ObjectGetPrototypeOf = function(obj) {
			try {
				return Object(obj).constructor.prototype;
			} catch (e) {
				return proto;
			}
		};
		var ArrayIsArray = function(obj) {
			try {
				return str.call(obj) === "[object Array]";
			} catch (e) {
				return false;
			}
		};
		module.exports = {
			isArray: ArrayIsArray,
			keys: ObjectKeys,
			names: ObjectKeys,
			defineProperty: ObjectDefineProperty,
			getDescriptor: ObjectGetDescriptor,
			freeze: ObjectFreeze,
			getPrototypeOf: ObjectGetPrototypeOf,
			isES5,
			propertyIsWritable: function() {
				return true;
			}
		};
	}
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/util.js
var require_util = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/util.js": ((exports, module) => {
	var es5$2 = require_es5();
	var canEvaluate = typeof navigator == "undefined";
	var errorObj = { e: {} };
	var tryCatchTarget;
	var globalObject = typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : exports !== void 0 ? exports : null;
	function tryCatcher() {
		try {
			var target = tryCatchTarget;
			tryCatchTarget = null;
			return target.apply(this, arguments);
		} catch (e) {
			errorObj.e = e;
			return errorObj;
		}
	}
	function tryCatch(fn) {
		tryCatchTarget = fn;
		return tryCatcher;
	}
	var inherits$1 = function(Child, Parent) {
		var hasProp = {}.hasOwnProperty;
		function T() {
			this.constructor = Child;
			this.constructor$ = Parent;
			for (var propertyName in Parent.prototype) if (hasProp.call(Parent.prototype, propertyName) && propertyName.charAt(propertyName.length - 1) !== "$") this[propertyName + "$"] = Parent.prototype[propertyName];
		}
		T.prototype = Parent.prototype;
		Child.prototype = new T();
		return Child.prototype;
	};
	function isPrimitive(val) {
		return val == null || val === true || val === false || typeof val === "string" || typeof val === "number";
	}
	function isObject(value) {
		return typeof value === "function" || typeof value === "object" && value !== null;
	}
	function maybeWrapAsError$1(maybeError) {
		if (!isPrimitive(maybeError)) return maybeError;
		return new Error(safeToString(maybeError));
	}
	function withAppended(target, appendee) {
		var len = target.length;
		var ret$1 = new Array(len + 1);
		var i$1;
		for (i$1 = 0; i$1 < len; ++i$1) ret$1[i$1] = target[i$1];
		ret$1[i$1] = appendee;
		return ret$1;
	}
	function getDataPropertyOrDefault(obj, key, defaultValue) {
		if (es5$2.isES5) {
			var desc = Object.getOwnPropertyDescriptor(obj, key);
			if (desc != null) return desc.get == null && desc.set == null ? desc.value : defaultValue;
		} else return {}.hasOwnProperty.call(obj, key) ? obj[key] : void 0;
	}
	function notEnumerableProp$1(obj, name, value) {
		if (isPrimitive(obj)) return obj;
		var descriptor = {
			value,
			configurable: true,
			enumerable: false,
			writable: true
		};
		es5$2.defineProperty(obj, name, descriptor);
		return obj;
	}
	function thrower(r) {
		throw r;
	}
	var inheritedDataKeys = (function() {
		var excludedPrototypes = [
			Array.prototype,
			Object.prototype,
			Function.prototype
		];
		var isExcludedProto = function(val) {
			for (var i$1 = 0; i$1 < excludedPrototypes.length; ++i$1) if (excludedPrototypes[i$1] === val) return true;
			return false;
		};
		if (es5$2.isES5) {
			var getKeys = Object.getOwnPropertyNames;
			return function(obj) {
				var ret$1 = [];
				var visitedKeys = Object.create(null);
				while (obj != null && !isExcludedProto(obj)) {
					var keys;
					try {
						keys = getKeys(obj);
					} catch (e) {
						return ret$1;
					}
					for (var i$1 = 0; i$1 < keys.length; ++i$1) {
						var key = keys[i$1];
						if (visitedKeys[key]) continue;
						visitedKeys[key] = true;
						var desc = Object.getOwnPropertyDescriptor(obj, key);
						if (desc != null && desc.get == null && desc.set == null) ret$1.push(key);
					}
					obj = es5$2.getPrototypeOf(obj);
				}
				return ret$1;
			};
		} else {
			var hasProp = {}.hasOwnProperty;
			return function(obj) {
				if (isExcludedProto(obj)) return [];
				var ret$1 = [];
				enumeration: for (var key in obj) if (hasProp.call(obj, key)) ret$1.push(key);
				else {
					for (var i$1 = 0; i$1 < excludedPrototypes.length; ++i$1) if (hasProp.call(excludedPrototypes[i$1], key)) continue enumeration;
					ret$1.push(key);
				}
				return ret$1;
			};
		}
	})();
	var thisAssignmentPattern = /this\s*\.\s*\S+\s*=/;
	function isClass(fn) {
		try {
			if (typeof fn === "function") {
				var keys = es5$2.names(fn.prototype);
				var hasMethods = es5$2.isES5 && keys.length > 1;
				var hasMethodsOtherThanConstructor = keys.length > 0 && !(keys.length === 1 && keys[0] === "constructor");
				var hasThisAssignmentAndStaticMethods = thisAssignmentPattern.test(fn + "") && es5$2.names(fn).length > 0;
				if (hasMethods || hasMethodsOtherThanConstructor || hasThisAssignmentAndStaticMethods) return true;
			}
			return false;
		} catch (e) {
			return false;
		}
	}
	function toFastProperties(obj) {
		function FakeConstructor() {}
		FakeConstructor.prototype = obj;
		var l = 8;
		while (l--) new FakeConstructor();
		return obj;
	}
	var rident = /^[a-z$_][a-z$_0-9]*$/i;
	function isIdentifier(str$1) {
		return rident.test(str$1);
	}
	function filledRange(count, prefix, suffix) {
		var ret$1 = new Array(count);
		for (var i$1 = 0; i$1 < count; ++i$1) ret$1[i$1] = prefix + i$1 + suffix;
		return ret$1;
	}
	function safeToString(obj) {
		try {
			return obj + "";
		} catch (e) {
			return "[no string representation]";
		}
	}
	function isError(obj) {
		return obj !== null && typeof obj === "object" && typeof obj.message === "string" && typeof obj.name === "string";
	}
	function markAsOriginatingFromRejection(e) {
		try {
			notEnumerableProp$1(e, "isOperational", true);
		} catch (ignore) {}
	}
	function originatesFromRejection(e) {
		if (e == null) return false;
		return e instanceof Error["__BluebirdErrorTypes__"].OperationalError || e["isOperational"] === true;
	}
	function canAttachTrace(obj) {
		return isError(obj) && es5$2.propertyIsWritable(obj, "stack");
	}
	var ensureErrorObject = (function() {
		if (!("stack" in /* @__PURE__ */ new Error())) return function(value) {
			if (canAttachTrace(value)) return value;
			try {
				throw new Error(safeToString(value));
			} catch (err) {
				return err;
			}
		};
		else return function(value) {
			if (canAttachTrace(value)) return value;
			return new Error(safeToString(value));
		};
	})();
	function classString(obj) {
		return {}.toString.call(obj);
	}
	function copyDescriptors(from, to, filter) {
		var keys = es5$2.names(from);
		for (var i$1 = 0; i$1 < keys.length; ++i$1) {
			var key = keys[i$1];
			if (filter(key)) try {
				es5$2.defineProperty(to, key, es5$2.getDescriptor(from, key));
			} catch (ignore) {}
		}
	}
	var asArray = function(v) {
		if (es5$2.isArray(v)) return v;
		return null;
	};
	if (typeof Symbol !== "undefined" && Symbol.iterator) {
		var ArrayFrom = typeof Array.from === "function" ? function(v) {
			return Array.from(v);
		} : function(v) {
			var ret$1 = [];
			var it = v[Symbol.iterator]();
			var itResult;
			while (!(itResult = it.next()).done) ret$1.push(itResult.value);
			return ret$1;
		};
		asArray = function(v) {
			if (es5$2.isArray(v)) return v;
			else if (v != null && typeof v[Symbol.iterator] === "function") return ArrayFrom(v);
			return null;
		};
	}
	var isNode = typeof process !== "undefined" && classString(process).toLowerCase() === "[object process]";
	var hasEnvVariables = typeof process !== "undefined" && typeof process.env !== "undefined";
	function env(key) {
		return hasEnvVariables ? process.env[key] : void 0;
	}
	function getNativePromise() {
		if (typeof Promise === "function") try {
			var promise = new Promise(function() {});
			if ({}.toString.call(promise) === "[object Promise]") return Promise;
		} catch (e) {}
	}
	function domainBind(self$1, cb) {
		return self$1.bind(cb);
	}
	var ret = {
		isClass,
		isIdentifier,
		inheritedDataKeys,
		getDataPropertyOrDefault,
		thrower,
		isArray: es5$2.isArray,
		asArray,
		notEnumerableProp: notEnumerableProp$1,
		isPrimitive,
		isObject,
		isError,
		canEvaluate,
		errorObj,
		tryCatch,
		inherits: inherits$1,
		withAppended,
		maybeWrapAsError: maybeWrapAsError$1,
		toFastProperties,
		filledRange,
		toString: safeToString,
		canAttachTrace,
		ensureErrorObject,
		originatesFromRejection,
		markAsOriginatingFromRejection,
		classString,
		copyDescriptors,
		hasDevTools: typeof chrome !== "undefined" && chrome && typeof chrome.loadTimes === "function",
		isNode,
		hasEnvVariables,
		env,
		global: globalObject,
		getNativePromise,
		domainBind
	};
	ret.isRecentNode = ret.isNode && (function() {
		var version = process.versions.node.split(".").map(Number);
		return version[0] === 0 && version[1] > 10 || version[0] > 0;
	})();
	if (ret.isNode) ret.toFastProperties(process);
	try {
		throw new Error();
	} catch (e) {
		ret.lastLineError = e;
	}
	module.exports = ret;
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/schedule.js
var require_schedule = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/schedule.js": ((exports, module) => {
	var util$3 = require_util();
	var schedule$1;
	var noAsyncScheduler = function() {
		throw new Error("No async scheduler available\n\n    See http://goo.gl/MqrFmX\n");
	};
	var NativePromise = util$3.getNativePromise();
	if (util$3.isNode && typeof MutationObserver === "undefined") {
		var GlobalSetImmediate = global.setImmediate;
		var ProcessNextTick = process.nextTick;
		schedule$1 = util$3.isRecentNode ? function(fn) {
			GlobalSetImmediate.call(global, fn);
		} : function(fn) {
			ProcessNextTick.call(process, fn);
		};
	} else if (typeof NativePromise === "function" && typeof NativePromise.resolve === "function") {
		var nativePromise = NativePromise.resolve();
		schedule$1 = function(fn) {
			nativePromise.then(fn);
		};
	} else if (typeof MutationObserver !== "undefined" && !(typeof window !== "undefined" && window.navigator && (window.navigator.standalone || window.cordova))) schedule$1 = (function() {
		var div = document.createElement("div");
		var opts = { attributes: true };
		var toggleScheduled = false;
		var div2 = document.createElement("div");
		new MutationObserver(function() {
			div.classList.toggle("foo");
			toggleScheduled = false;
		}).observe(div2, opts);
		var scheduleToggle = function() {
			if (toggleScheduled) return;
			toggleScheduled = true;
			div2.classList.toggle("foo");
		};
		return function schedule$2(fn) {
			var o = new MutationObserver(function() {
				o.disconnect();
				fn();
			});
			o.observe(div, opts);
			scheduleToggle();
		};
	})();
	else if (typeof setImmediate !== "undefined") schedule$1 = function(fn) {
		setImmediate(fn);
	};
	else if (typeof setTimeout !== "undefined") schedule$1 = function(fn) {
		setTimeout(fn, 0);
	};
	else schedule$1 = noAsyncScheduler;
	module.exports = schedule$1;
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/queue.js
var require_queue = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/queue.js": ((exports, module) => {
	function arrayMove(src, srcIndex, dst, dstIndex, len) {
		for (var j = 0; j < len; ++j) {
			dst[j + dstIndex] = src[j + srcIndex];
			src[j + srcIndex] = void 0;
		}
	}
	function Queue$1(capacity) {
		this._capacity = capacity;
		this._length = 0;
		this._front = 0;
	}
	Queue$1.prototype._willBeOverCapacity = function(size) {
		return this._capacity < size;
	};
	Queue$1.prototype._pushOne = function(arg) {
		var length = this.length();
		this._checkCapacity(length + 1);
		var i$1 = this._front + length & this._capacity - 1;
		this[i$1] = arg;
		this._length = length + 1;
	};
	Queue$1.prototype.push = function(fn, receiver, arg) {
		var length = this.length() + 3;
		if (this._willBeOverCapacity(length)) {
			this._pushOne(fn);
			this._pushOne(receiver);
			this._pushOne(arg);
			return;
		}
		var j = this._front + length - 3;
		this._checkCapacity(length);
		var wrapMask = this._capacity - 1;
		this[j + 0 & wrapMask] = fn;
		this[j + 1 & wrapMask] = receiver;
		this[j + 2 & wrapMask] = arg;
		this._length = length;
	};
	Queue$1.prototype.shift = function() {
		var front = this._front, ret$1 = this[front];
		this[front] = void 0;
		this._front = front + 1 & this._capacity - 1;
		this._length--;
		return ret$1;
	};
	Queue$1.prototype.length = function() {
		return this._length;
	};
	Queue$1.prototype._checkCapacity = function(size) {
		if (this._capacity < size) this._resizeTo(this._capacity << 1);
	};
	Queue$1.prototype._resizeTo = function(capacity) {
		var oldCapacity = this._capacity;
		this._capacity = capacity;
		var moveItemsCount = this._front + this._length & oldCapacity - 1;
		arrayMove(this, 0, this, oldCapacity, moveItemsCount);
	};
	module.exports = Queue$1;
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/async.js
var require_async = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/async.js": ((exports, module) => {
	var firstLineError;
	try {
		throw new Error();
	} catch (e) {
		firstLineError = e;
	}
	var schedule = require_schedule();
	var Queue = require_queue();
	var util$2 = require_util();
	function Async() {
		this._customScheduler = false;
		this._isTickUsed = false;
		this._lateQueue = new Queue(16);
		this._normalQueue = new Queue(16);
		this._haveDrainedQueues = false;
		this._trampolineEnabled = true;
		var self$1 = this;
		this.drainQueues = function() {
			self$1._drainQueues();
		};
		this._schedule = schedule;
	}
	Async.prototype.setScheduler = function(fn) {
		var prev = this._schedule;
		this._schedule = fn;
		this._customScheduler = true;
		return prev;
	};
	Async.prototype.hasCustomScheduler = function() {
		return this._customScheduler;
	};
	Async.prototype.enableTrampoline = function() {
		this._trampolineEnabled = true;
	};
	Async.prototype.disableTrampolineIfNecessary = function() {
		if (util$2.hasDevTools) this._trampolineEnabled = false;
	};
	Async.prototype.haveItemsQueued = function() {
		return this._isTickUsed || this._haveDrainedQueues;
	};
	Async.prototype.fatalError = function(e, isNode$1) {
		if (isNode$1) {
			process.stderr.write("Fatal " + (e instanceof Error ? e.stack : e) + "\n");
			process.exit(2);
		} else this.throwLater(e);
	};
	Async.prototype.throwLater = function(fn, arg) {
		if (arguments.length === 1) {
			arg = fn;
			fn = function() {
				throw arg;
			};
		}
		if (typeof setTimeout !== "undefined") setTimeout(function() {
			fn(arg);
		}, 0);
		else try {
			this._schedule(function() {
				fn(arg);
			});
		} catch (e) {
			throw new Error("No async scheduler available\n\n    See http://goo.gl/MqrFmX\n");
		}
	};
	function AsyncInvokeLater(fn, receiver, arg) {
		this._lateQueue.push(fn, receiver, arg);
		this._queueTick();
	}
	function AsyncInvoke(fn, receiver, arg) {
		this._normalQueue.push(fn, receiver, arg);
		this._queueTick();
	}
	function AsyncSettlePromises(promise) {
		this._normalQueue._pushOne(promise);
		this._queueTick();
	}
	if (!util$2.hasDevTools) {
		Async.prototype.invokeLater = AsyncInvokeLater;
		Async.prototype.invoke = AsyncInvoke;
		Async.prototype.settlePromises = AsyncSettlePromises;
	} else {
		Async.prototype.invokeLater = function(fn, receiver, arg) {
			if (this._trampolineEnabled) AsyncInvokeLater.call(this, fn, receiver, arg);
			else this._schedule(function() {
				setTimeout(function() {
					fn.call(receiver, arg);
				}, 100);
			});
		};
		Async.prototype.invoke = function(fn, receiver, arg) {
			if (this._trampolineEnabled) AsyncInvoke.call(this, fn, receiver, arg);
			else this._schedule(function() {
				fn.call(receiver, arg);
			});
		};
		Async.prototype.settlePromises = function(promise) {
			if (this._trampolineEnabled) AsyncSettlePromises.call(this, promise);
			else this._schedule(function() {
				promise._settlePromises();
			});
		};
	}
	Async.prototype._drainQueue = function(queue) {
		while (queue.length() > 0) {
			var fn = queue.shift();
			if (typeof fn !== "function") {
				fn._settlePromises();
				continue;
			}
			var receiver = queue.shift();
			var arg = queue.shift();
			fn.call(receiver, arg);
		}
	};
	Async.prototype._drainQueues = function() {
		this._drainQueue(this._normalQueue);
		this._reset();
		this._haveDrainedQueues = true;
		this._drainQueue(this._lateQueue);
	};
	Async.prototype._queueTick = function() {
		if (!this._isTickUsed) {
			this._isTickUsed = true;
			this._schedule(this.drainQueues);
		}
	};
	Async.prototype._reset = function() {
		this._isTickUsed = false;
	};
	module.exports = Async;
	module.exports.firstLineError = firstLineError;
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/errors.js
var require_errors = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/errors.js": ((exports, module) => {
	var es5$1 = require_es5();
	var Objectfreeze = es5$1.freeze;
	var util$1 = require_util();
	var inherits = util$1.inherits;
	var notEnumerableProp = util$1.notEnumerableProp;
	function subError(nameProperty, defaultMessage) {
		function SubError(message) {
			if (!(this instanceof SubError)) return new SubError(message);
			notEnumerableProp(this, "message", typeof message === "string" ? message : defaultMessage);
			notEnumerableProp(this, "name", nameProperty);
			if (Error.captureStackTrace) Error.captureStackTrace(this, this.constructor);
			else Error.call(this);
		}
		inherits(SubError, Error);
		return SubError;
	}
	var _TypeError, _RangeError;
	var Warning = subError("Warning", "warning");
	var CancellationError = subError("CancellationError", "cancellation error");
	var TimeoutError = subError("TimeoutError", "timeout error");
	var AggregateError = subError("AggregateError", "aggregate error");
	try {
		_TypeError = TypeError;
		_RangeError = RangeError;
	} catch (e) {
		_TypeError = subError("TypeError", "type error");
		_RangeError = subError("RangeError", "range error");
	}
	var methods = "join pop push shift unshift slice filter forEach some every map indexOf lastIndexOf reduce reduceRight sort reverse".split(" ");
	for (var i = 0; i < methods.length; ++i) if (typeof Array.prototype[methods[i]] === "function") AggregateError.prototype[methods[i]] = Array.prototype[methods[i]];
	es5$1.defineProperty(AggregateError.prototype, "length", {
		value: 0,
		configurable: false,
		writable: true,
		enumerable: true
	});
	AggregateError.prototype["isOperational"] = true;
	var level = 0;
	AggregateError.prototype.toString = function() {
		var indent = Array(level * 4 + 1).join(" ");
		var ret$1 = "\n" + indent + "AggregateError of:\n";
		level++;
		indent = Array(level * 4 + 1).join(" ");
		for (var i$1 = 0; i$1 < this.length; ++i$1) {
			var str$1 = this[i$1] === this ? "[Circular AggregateError]" : this[i$1] + "";
			var lines = str$1.split("\n");
			for (var j = 0; j < lines.length; ++j) lines[j] = indent + lines[j];
			str$1 = lines.join("\n");
			ret$1 += str$1 + "\n";
		}
		level--;
		return ret$1;
	};
	function OperationalError$1(message) {
		if (!(this instanceof OperationalError$1)) return new OperationalError$1(message);
		notEnumerableProp(this, "name", "OperationalError");
		notEnumerableProp(this, "message", message);
		this.cause = message;
		this["isOperational"] = true;
		if (message instanceof Error) {
			notEnumerableProp(this, "message", message.message);
			notEnumerableProp(this, "stack", message.stack);
		} else if (Error.captureStackTrace) Error.captureStackTrace(this, this.constructor);
	}
	inherits(OperationalError$1, Error);
	var errorTypes = Error["__BluebirdErrorTypes__"];
	if (!errorTypes) {
		errorTypes = Objectfreeze({
			CancellationError,
			TimeoutError,
			OperationalError: OperationalError$1,
			RejectionError: OperationalError$1,
			AggregateError
		});
		es5$1.defineProperty(Error, "__BluebirdErrorTypes__", {
			value: errorTypes,
			writable: false,
			enumerable: false,
			configurable: false
		});
	}
	module.exports = {
		Error,
		TypeError: _TypeError,
		RangeError: _RangeError,
		CancellationError: errorTypes.CancellationError,
		OperationalError: errorTypes.OperationalError,
		TimeoutError: errorTypes.TimeoutError,
		AggregateError: errorTypes.AggregateError,
		Warning
	};
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/thenables.js
var require_thenables = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/thenables.js": ((exports, module) => {
	module.exports = function(Promise$1, INTERNAL) {
		var util$4 = require_util();
		var errorObj$1 = util$4.errorObj;
		var isObject$1 = util$4.isObject;
		function tryConvertToPromise(obj, context) {
			if (isObject$1(obj)) {
				if (obj instanceof Promise$1) return obj;
				var then = getThen(obj);
				if (then === errorObj$1) {
					if (context) context._pushContext();
					var ret$1 = Promise$1.reject(then.e);
					if (context) context._popContext();
					return ret$1;
				} else if (typeof then === "function") {
					if (isAnyBluebirdPromise(obj)) {
						var ret$1 = new Promise$1(INTERNAL);
						obj._then(ret$1._fulfill, ret$1._reject, void 0, ret$1, null);
						return ret$1;
					}
					return doThenable(obj, then, context);
				}
			}
			return obj;
		}
		function doGetThen(obj) {
			return obj.then;
		}
		function getThen(obj) {
			try {
				return doGetThen(obj);
			} catch (e) {
				errorObj$1.e = e;
				return errorObj$1;
			}
		}
		var hasProp = {}.hasOwnProperty;
		function isAnyBluebirdPromise(obj) {
			try {
				return hasProp.call(obj, "_promise0");
			} catch (e) {
				return false;
			}
		}
		function doThenable(x, then, context) {
			var promise = new Promise$1(INTERNAL);
			var ret$1 = promise;
			if (context) context._pushContext();
			promise._captureStackTrace();
			if (context) context._popContext();
			var synchronous = true;
			var result = util$4.tryCatch(then).call(x, resolve, reject);
			synchronous = false;
			if (promise && result === errorObj$1) {
				promise._rejectCallback(result.e, true, true);
				promise = null;
			}
			function resolve(value) {
				if (!promise) return;
				promise._resolveCallback(value);
				promise = null;
			}
			function reject(reason) {
				if (!promise) return;
				promise._rejectCallback(reason, synchronous, true);
				promise = null;
			}
			return ret$1;
		}
		return tryConvertToPromise;
	};
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/promise_array.js
var require_promise_array = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/promise_array.js": ((exports, module) => {
	module.exports = function(Promise$1, INTERNAL, tryConvertToPromise, apiRejection, Proxyable) {
		var util$4 = require_util();
		util$4.isArray;
		function toResolutionValue(val) {
			switch (val) {
				case -2: return [];
				case -3: return {};
			}
		}
		function PromiseArray(values) {
			var promise = this._promise = new Promise$1(INTERNAL);
			if (values instanceof Promise$1) promise._propagateFrom(values, 3);
			promise._setOnCancel(this);
			this._values = values;
			this._length = 0;
			this._totalResolved = 0;
			this._init(void 0, -2);
		}
		util$4.inherits(PromiseArray, Proxyable);
		PromiseArray.prototype.length = function() {
			return this._length;
		};
		PromiseArray.prototype.promise = function() {
			return this._promise;
		};
		PromiseArray.prototype._init = function init(_, resolveValueIfEmpty) {
			var values = tryConvertToPromise(this._values, this._promise);
			if (values instanceof Promise$1) {
				values = values._target();
				var bitField = values._bitField;
				this._values = values;
				if ((bitField & 50397184) === 0) {
					this._promise._setAsyncGuaranteed();
					return values._then(init, this._reject, void 0, this, resolveValueIfEmpty);
				} else if ((bitField & 33554432) !== 0) values = values._value();
				else if ((bitField & 16777216) !== 0) return this._reject(values._reason());
				else return this._cancel();
			}
			values = util$4.asArray(values);
			if (values === null) {
				var err = apiRejection("expecting an array or an iterable object but got " + util$4.classString(values)).reason();
				this._promise._rejectCallback(err, false);
				return;
			}
			if (values.length === 0) {
				if (resolveValueIfEmpty === -5) this._resolveEmptyArray();
				else this._resolve(toResolutionValue(resolveValueIfEmpty));
				return;
			}
			this._iterate(values);
		};
		PromiseArray.prototype._iterate = function(values) {
			var len = this.getActualLength(values.length);
			this._length = len;
			this._values = this.shouldCopyValues() ? new Array(len) : this._values;
			var result = this._promise;
			var isResolved = false;
			var bitField = null;
			for (var i$1 = 0; i$1 < len; ++i$1) {
				var maybePromise = tryConvertToPromise(values[i$1], result);
				if (maybePromise instanceof Promise$1) {
					maybePromise = maybePromise._target();
					bitField = maybePromise._bitField;
				} else bitField = null;
				if (isResolved) {
					if (bitField !== null) maybePromise.suppressUnhandledRejections();
				} else if (bitField !== null) if ((bitField & 50397184) === 0) {
					maybePromise._proxy(this, i$1);
					this._values[i$1] = maybePromise;
				} else if ((bitField & 33554432) !== 0) isResolved = this._promiseFulfilled(maybePromise._value(), i$1);
				else if ((bitField & 16777216) !== 0) isResolved = this._promiseRejected(maybePromise._reason(), i$1);
				else isResolved = this._promiseCancelled(i$1);
				else isResolved = this._promiseFulfilled(maybePromise, i$1);
			}
			if (!isResolved) result._setAsyncGuaranteed();
		};
		PromiseArray.prototype._isResolved = function() {
			return this._values === null;
		};
		PromiseArray.prototype._resolve = function(value) {
			this._values = null;
			this._promise._fulfill(value);
		};
		PromiseArray.prototype._cancel = function() {
			if (this._isResolved() || !this._promise._isCancellable()) return;
			this._values = null;
			this._promise._cancel();
		};
		PromiseArray.prototype._reject = function(reason) {
			this._values = null;
			this._promise._rejectCallback(reason, false);
		};
		PromiseArray.prototype._promiseFulfilled = function(value, index) {
			this._values[index] = value;
			if (++this._totalResolved >= this._length) {
				this._resolve(this._values);
				return true;
			}
			return false;
		};
		PromiseArray.prototype._promiseCancelled = function() {
			this._cancel();
			return true;
		};
		PromiseArray.prototype._promiseRejected = function(reason) {
			this._totalResolved++;
			this._reject(reason);
			return true;
		};
		PromiseArray.prototype._resultCancelled = function() {
			if (this._isResolved()) return;
			var values = this._values;
			this._cancel();
			if (values instanceof Promise$1) values.cancel();
			else for (var i$1 = 0; i$1 < values.length; ++i$1) if (values[i$1] instanceof Promise$1) values[i$1].cancel();
		};
		PromiseArray.prototype.shouldCopyValues = function() {
			return true;
		};
		PromiseArray.prototype.getActualLength = function(len) {
			return len;
		};
		return PromiseArray;
	};
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/context.js
var require_context = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/context.js": ((exports, module) => {
	module.exports = function(Promise$1) {
		var longStackTraces = false;
		var contextStack = [];
		Promise$1.prototype._promiseCreated = function() {};
		Promise$1.prototype._pushContext = function() {};
		Promise$1.prototype._popContext = function() {
			return null;
		};
		Promise$1._peekContext = Promise$1.prototype._peekContext = function() {};
		function Context() {
			this._trace = new Context.CapturedTrace(peekContext());
		}
		Context.prototype._pushContext = function() {
			if (this._trace !== void 0) {
				this._trace._promiseCreated = null;
				contextStack.push(this._trace);
			}
		};
		Context.prototype._popContext = function() {
			if (this._trace !== void 0) {
				var trace = contextStack.pop();
				var ret$1 = trace._promiseCreated;
				trace._promiseCreated = null;
				return ret$1;
			}
			return null;
		};
		function createContext() {
			if (longStackTraces) return new Context();
		}
		function peekContext() {
			var lastIndex = contextStack.length - 1;
			if (lastIndex >= 0) return contextStack[lastIndex];
		}
		Context.CapturedTrace = null;
		Context.create = createContext;
		Context.deactivateLongStackTraces = function() {};
		Context.activateLongStackTraces = function() {
			var Promise_pushContext = Promise$1.prototype._pushContext;
			var Promise_popContext = Promise$1.prototype._popContext;
			var Promise_PeekContext = Promise$1._peekContext;
			var Promise_peekContext = Promise$1.prototype._peekContext;
			var Promise_promiseCreated = Promise$1.prototype._promiseCreated;
			Context.deactivateLongStackTraces = function() {
				Promise$1.prototype._pushContext = Promise_pushContext;
				Promise$1.prototype._popContext = Promise_popContext;
				Promise$1._peekContext = Promise_PeekContext;
				Promise$1.prototype._peekContext = Promise_peekContext;
				Promise$1.prototype._promiseCreated = Promise_promiseCreated;
				longStackTraces = false;
			};
			longStackTraces = true;
			Promise$1.prototype._pushContext = Context.prototype._pushContext;
			Promise$1.prototype._popContext = Context.prototype._popContext;
			Promise$1._peekContext = Promise$1.prototype._peekContext = peekContext;
			Promise$1.prototype._promiseCreated = function() {
				var ctx = this._peekContext();
				if (ctx && ctx._promiseCreated == null) ctx._promiseCreated = this;
			};
		};
		return Context;
	};
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/debuggability.js
var require_debuggability = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/debuggability.js": ((exports, module) => {
	module.exports = function(Promise$1, Context) {
		var getDomain = Promise$1._getDomain;
		var async = Promise$1._async;
		var Warning$1 = require_errors().Warning;
		var util$4 = require_util();
		var canAttachTrace$1 = util$4.canAttachTrace;
		var unhandledRejectionHandled;
		var possiblyUnhandledRejection;
		var bluebirdFramePattern = /[\\\/]bluebird[\\\/]js[\\\/](release|debug|instrumented)/;
		var nodeFramePattern = /\((?:timers\.js):\d+:\d+\)/;
		var parseLinePattern = /[\/<\(](.+?):(\d+):(\d+)\)?\s*$/;
		var stackFramePattern = null;
		var formatStack = null;
		var indentStackFrames = false;
		var printWarning;
		var debugging = !!(util$4.env("BLUEBIRD_DEBUG") != 0 && (util$4.env("BLUEBIRD_DEBUG") || util$4.env("NODE_ENV") === "development"));
		var warnings = !!(util$4.env("BLUEBIRD_WARNINGS") != 0 && (debugging || util$4.env("BLUEBIRD_WARNINGS")));
		var longStackTraces = !!(util$4.env("BLUEBIRD_LONG_STACK_TRACES") != 0 && (debugging || util$4.env("BLUEBIRD_LONG_STACK_TRACES")));
		var wForgottenReturn = util$4.env("BLUEBIRD_W_FORGOTTEN_RETURN") != 0 && (warnings || !!util$4.env("BLUEBIRD_W_FORGOTTEN_RETURN"));
		Promise$1.prototype.suppressUnhandledRejections = function() {
			var target = this._target();
			target._bitField = target._bitField & -1048577 | 524288;
		};
		Promise$1.prototype._ensurePossibleRejectionHandled = function() {
			if ((this._bitField & 524288) !== 0) return;
			this._setRejectionIsUnhandled();
			async.invokeLater(this._notifyUnhandledRejection, this, void 0);
		};
		Promise$1.prototype._notifyUnhandledRejectionIsHandled = function() {
			fireRejectionEvent("rejectionHandled", unhandledRejectionHandled, void 0, this);
		};
		Promise$1.prototype._setReturnedNonUndefined = function() {
			this._bitField = this._bitField | 268435456;
		};
		Promise$1.prototype._returnedNonUndefined = function() {
			return (this._bitField & 268435456) !== 0;
		};
		Promise$1.prototype._notifyUnhandledRejection = function() {
			if (this._isRejectionUnhandled()) {
				var reason = this._settledValue();
				this._setUnhandledRejectionIsNotified();
				fireRejectionEvent("unhandledRejection", possiblyUnhandledRejection, reason, this);
			}
		};
		Promise$1.prototype._setUnhandledRejectionIsNotified = function() {
			this._bitField = this._bitField | 262144;
		};
		Promise$1.prototype._unsetUnhandledRejectionIsNotified = function() {
			this._bitField = this._bitField & -262145;
		};
		Promise$1.prototype._isUnhandledRejectionNotified = function() {
			return (this._bitField & 262144) > 0;
		};
		Promise$1.prototype._setRejectionIsUnhandled = function() {
			this._bitField = this._bitField | 1048576;
		};
		Promise$1.prototype._unsetRejectionIsUnhandled = function() {
			this._bitField = this._bitField & -1048577;
			if (this._isUnhandledRejectionNotified()) {
				this._unsetUnhandledRejectionIsNotified();
				this._notifyUnhandledRejectionIsHandled();
			}
		};
		Promise$1.prototype._isRejectionUnhandled = function() {
			return (this._bitField & 1048576) > 0;
		};
		Promise$1.prototype._warn = function(message, shouldUseOwnTrace, promise) {
			return warn(message, shouldUseOwnTrace, promise || this);
		};
		Promise$1.onPossiblyUnhandledRejection = function(fn) {
			var domain = getDomain();
			possiblyUnhandledRejection = typeof fn === "function" ? domain === null ? fn : util$4.domainBind(domain, fn) : void 0;
		};
		Promise$1.onUnhandledRejectionHandled = function(fn) {
			var domain = getDomain();
			unhandledRejectionHandled = typeof fn === "function" ? domain === null ? fn : util$4.domainBind(domain, fn) : void 0;
		};
		var disableLongStackTraces = function() {};
		Promise$1.longStackTraces = function() {
			if (async.haveItemsQueued() && !config.longStackTraces) throw new Error("cannot enable long stack traces after promises have been created\n\n    See http://goo.gl/MqrFmX\n");
			if (!config.longStackTraces && longStackTracesIsSupported()) {
				var Promise_captureStackTrace = Promise$1.prototype._captureStackTrace;
				var Promise_attachExtraTrace = Promise$1.prototype._attachExtraTrace;
				config.longStackTraces = true;
				disableLongStackTraces = function() {
					if (async.haveItemsQueued() && !config.longStackTraces) throw new Error("cannot enable long stack traces after promises have been created\n\n    See http://goo.gl/MqrFmX\n");
					Promise$1.prototype._captureStackTrace = Promise_captureStackTrace;
					Promise$1.prototype._attachExtraTrace = Promise_attachExtraTrace;
					Context.deactivateLongStackTraces();
					async.enableTrampoline();
					config.longStackTraces = false;
				};
				Promise$1.prototype._captureStackTrace = longStackTracesCaptureStackTrace;
				Promise$1.prototype._attachExtraTrace = longStackTracesAttachExtraTrace;
				Context.activateLongStackTraces();
				async.disableTrampolineIfNecessary();
			}
		};
		Promise$1.hasLongStackTraces = function() {
			return config.longStackTraces && longStackTracesIsSupported();
		};
		var fireDomEvent = (function() {
			try {
				if (typeof CustomEvent === "function") {
					var event = new CustomEvent("CustomEvent");
					util$4.global.dispatchEvent(event);
					return function(name, event$1) {
						var domEvent = new CustomEvent(name.toLowerCase(), {
							detail: event$1,
							cancelable: true
						});
						return !util$4.global.dispatchEvent(domEvent);
					};
				} else if (typeof Event === "function") {
					var event = new Event("CustomEvent");
					util$4.global.dispatchEvent(event);
					return function(name, event$1) {
						var domEvent = new Event(name.toLowerCase(), { cancelable: true });
						domEvent.detail = event$1;
						return !util$4.global.dispatchEvent(domEvent);
					};
				} else {
					var event = document.createEvent("CustomEvent");
					event.initCustomEvent("testingtheevent", false, true, {});
					util$4.global.dispatchEvent(event);
					return function(name, event$1) {
						var domEvent = document.createEvent("CustomEvent");
						domEvent.initCustomEvent(name.toLowerCase(), false, true, event$1);
						return !util$4.global.dispatchEvent(domEvent);
					};
				}
			} catch (e) {}
			return function() {
				return false;
			};
		})();
		var fireGlobalEvent = (function() {
			if (util$4.isNode) return function() {
				return process.emit.apply(process, arguments);
			};
			else {
				if (!util$4.global) return function() {
					return false;
				};
				return function(name) {
					var methodName = "on" + name.toLowerCase();
					var method = util$4.global[methodName];
					if (!method) return false;
					method.apply(util$4.global, [].slice.call(arguments, 1));
					return true;
				};
			}
		})();
		function generatePromiseLifecycleEventObject(name, promise) {
			return { promise };
		}
		var eventToObjectGenerator = {
			promiseCreated: generatePromiseLifecycleEventObject,
			promiseFulfilled: generatePromiseLifecycleEventObject,
			promiseRejected: generatePromiseLifecycleEventObject,
			promiseResolved: generatePromiseLifecycleEventObject,
			promiseCancelled: generatePromiseLifecycleEventObject,
			promiseChained: function(name, promise, child) {
				return {
					promise,
					child
				};
			},
			warning: function(name, warning) {
				return { warning };
			},
			unhandledRejection: function(name, reason, promise) {
				return {
					reason,
					promise
				};
			},
			rejectionHandled: generatePromiseLifecycleEventObject
		};
		var activeFireEvent = function(name) {
			var globalEventFired = false;
			try {
				globalEventFired = fireGlobalEvent.apply(null, arguments);
			} catch (e) {
				async.throwLater(e);
				globalEventFired = true;
			}
			var domEventFired = false;
			try {
				domEventFired = fireDomEvent(name, eventToObjectGenerator[name].apply(null, arguments));
			} catch (e) {
				async.throwLater(e);
				domEventFired = true;
			}
			return domEventFired || globalEventFired;
		};
		Promise$1.config = function(opts) {
			opts = Object(opts);
			if ("longStackTraces" in opts) {
				if (opts.longStackTraces) Promise$1.longStackTraces();
				else if (!opts.longStackTraces && Promise$1.hasLongStackTraces()) disableLongStackTraces();
			}
			if ("warnings" in opts) {
				var warningsOption = opts.warnings;
				config.warnings = !!warningsOption;
				wForgottenReturn = config.warnings;
				if (util$4.isObject(warningsOption)) {
					if ("wForgottenReturn" in warningsOption) wForgottenReturn = !!warningsOption.wForgottenReturn;
				}
			}
			if ("cancellation" in opts && opts.cancellation && !config.cancellation) {
				if (async.haveItemsQueued()) throw new Error("cannot enable cancellation after promises are in use");
				Promise$1.prototype._clearCancellationData = cancellationClearCancellationData;
				Promise$1.prototype._propagateFrom = cancellationPropagateFrom;
				Promise$1.prototype._onCancel = cancellationOnCancel;
				Promise$1.prototype._setOnCancel = cancellationSetOnCancel;
				Promise$1.prototype._attachCancellationCallback = cancellationAttachCancellationCallback;
				Promise$1.prototype._execute = cancellationExecute;
				propagateFromFunction = cancellationPropagateFrom;
				config.cancellation = true;
			}
			if ("monitoring" in opts) {
				if (opts.monitoring && !config.monitoring) {
					config.monitoring = true;
					Promise$1.prototype._fireEvent = activeFireEvent;
				} else if (!opts.monitoring && config.monitoring) {
					config.monitoring = false;
					Promise$1.prototype._fireEvent = defaultFireEvent;
				}
			}
			return Promise$1;
		};
		function defaultFireEvent() {
			return false;
		}
		Promise$1.prototype._fireEvent = defaultFireEvent;
		Promise$1.prototype._execute = function(executor, resolve, reject) {
			try {
				executor(resolve, reject);
			} catch (e) {
				return e;
			}
		};
		Promise$1.prototype._onCancel = function() {};
		Promise$1.prototype._setOnCancel = function(handler) {};
		Promise$1.prototype._attachCancellationCallback = function(onCancel) {};
		Promise$1.prototype._captureStackTrace = function() {};
		Promise$1.prototype._attachExtraTrace = function() {};
		Promise$1.prototype._clearCancellationData = function() {};
		Promise$1.prototype._propagateFrom = function(parent, flags) {};
		function cancellationExecute(executor, resolve, reject) {
			var promise = this;
			try {
				executor(resolve, reject, function(onCancel) {
					if (typeof onCancel !== "function") throw new TypeError("onCancel must be a function, got: " + util$4.toString(onCancel));
					promise._attachCancellationCallback(onCancel);
				});
			} catch (e) {
				return e;
			}
		}
		function cancellationAttachCancellationCallback(onCancel) {
			if (!this._isCancellable()) return this;
			var previousOnCancel = this._onCancel();
			if (previousOnCancel !== void 0) if (util$4.isArray(previousOnCancel)) previousOnCancel.push(onCancel);
			else this._setOnCancel([previousOnCancel, onCancel]);
			else this._setOnCancel(onCancel);
		}
		function cancellationOnCancel() {
			return this._onCancelField;
		}
		function cancellationSetOnCancel(onCancel) {
			this._onCancelField = onCancel;
		}
		function cancellationClearCancellationData() {
			this._cancellationParent = void 0;
			this._onCancelField = void 0;
		}
		function cancellationPropagateFrom(parent, flags) {
			if ((flags & 1) !== 0) {
				this._cancellationParent = parent;
				var branchesRemainingToCancel = parent._branchesRemainingToCancel;
				if (branchesRemainingToCancel === void 0) branchesRemainingToCancel = 0;
				parent._branchesRemainingToCancel = branchesRemainingToCancel + 1;
			}
			if ((flags & 2) !== 0 && parent._isBound()) this._setBoundTo(parent._boundTo);
		}
		function bindingPropagateFrom(parent, flags) {
			if ((flags & 2) !== 0 && parent._isBound()) this._setBoundTo(parent._boundTo);
		}
		var propagateFromFunction = bindingPropagateFrom;
		function boundValueFunction() {
			var ret$1 = this._boundTo;
			if (ret$1 !== void 0) {
				if (ret$1 instanceof Promise$1) if (ret$1.isFulfilled()) return ret$1.value();
				else return;
			}
			return ret$1;
		}
		function longStackTracesCaptureStackTrace() {
			this._trace = new CapturedTrace(this._peekContext());
		}
		function longStackTracesAttachExtraTrace(error, ignoreSelf) {
			if (canAttachTrace$1(error)) {
				var trace = this._trace;
				if (trace !== void 0) {
					if (ignoreSelf) trace = trace._parent;
				}
				if (trace !== void 0) trace.attachExtraTrace(error);
				else if (!error.__stackCleaned__) {
					var parsed = parseStackAndMessage(error);
					util$4.notEnumerableProp(error, "stack", parsed.message + "\n" + parsed.stack.join("\n"));
					util$4.notEnumerableProp(error, "__stackCleaned__", true);
				}
			}
		}
		function checkForgottenReturns(returnValue, promiseCreated, name, promise, parent) {
			if (returnValue === void 0 && promiseCreated !== null && wForgottenReturn) {
				if (parent !== void 0 && parent._returnedNonUndefined()) return;
				if ((promise._bitField & 65535) === 0) return;
				if (name) name = name + " ";
				var handlerLine = "";
				var creatorLine = "";
				if (promiseCreated._trace) {
					var traceLines = promiseCreated._trace.stack.split("\n");
					var stack = cleanStack(traceLines);
					for (var i$1 = stack.length - 1; i$1 >= 0; --i$1) {
						var line = stack[i$1];
						if (!nodeFramePattern.test(line)) {
							var lineMatches = line.match(parseLinePattern);
							if (lineMatches) handlerLine = "at " + lineMatches[1] + ":" + lineMatches[2] + ":" + lineMatches[3] + " ";
							break;
						}
					}
					if (stack.length > 0) {
						var firstUserLine = stack[0];
						for (var i$1 = 0; i$1 < traceLines.length; ++i$1) if (traceLines[i$1] === firstUserLine) {
							if (i$1 > 0) creatorLine = "\n" + traceLines[i$1 - 1];
							break;
						}
					}
				}
				var msg = "a promise was created in a " + name + "handler " + handlerLine + "but was not returned from it, see http://goo.gl/rRqMUw" + creatorLine;
				promise._warn(msg, true, promiseCreated);
			}
		}
		function deprecated(name, replacement) {
			var message = name + " is deprecated and will be removed in a future version.";
			if (replacement) message += " Use " + replacement + " instead.";
			return warn(message);
		}
		function warn(message, shouldUseOwnTrace, promise) {
			if (!config.warnings) return;
			var warning = new Warning$1(message);
			var ctx;
			if (shouldUseOwnTrace) promise._attachExtraTrace(warning);
			else if (config.longStackTraces && (ctx = Promise$1._peekContext())) ctx.attachExtraTrace(warning);
			else {
				var parsed = parseStackAndMessage(warning);
				warning.stack = parsed.message + "\n" + parsed.stack.join("\n");
			}
			if (!activeFireEvent("warning", warning)) formatAndLogError(warning, "", true);
		}
		function reconstructStack(message, stacks) {
			for (var i$1 = 0; i$1 < stacks.length - 1; ++i$1) {
				stacks[i$1].push("From previous event:");
				stacks[i$1] = stacks[i$1].join("\n");
			}
			if (i$1 < stacks.length) stacks[i$1] = stacks[i$1].join("\n");
			return message + "\n" + stacks.join("\n");
		}
		function removeDuplicateOrEmptyJumps(stacks) {
			for (var i$1 = 0; i$1 < stacks.length; ++i$1) if (stacks[i$1].length === 0 || i$1 + 1 < stacks.length && stacks[i$1][0] === stacks[i$1 + 1][0]) {
				stacks.splice(i$1, 1);
				i$1--;
			}
		}
		function removeCommonRoots(stacks) {
			var current = stacks[0];
			for (var i$1 = 1; i$1 < stacks.length; ++i$1) {
				var prev = stacks[i$1];
				var currentLastIndex = current.length - 1;
				var currentLastLine = current[currentLastIndex];
				var commonRootMeetPoint = -1;
				for (var j = prev.length - 1; j >= 0; --j) if (prev[j] === currentLastLine) {
					commonRootMeetPoint = j;
					break;
				}
				for (var j = commonRootMeetPoint; j >= 0; --j) {
					var line = prev[j];
					if (current[currentLastIndex] === line) {
						current.pop();
						currentLastIndex--;
					} else break;
				}
				current = prev;
			}
		}
		function cleanStack(stack) {
			var ret$1 = [];
			for (var i$1 = 0; i$1 < stack.length; ++i$1) {
				var line = stack[i$1];
				var isTraceLine = "    (No stack trace)" === line || stackFramePattern.test(line);
				var isInternalFrame = isTraceLine && shouldIgnore(line);
				if (isTraceLine && !isInternalFrame) {
					if (indentStackFrames && line.charAt(0) !== " ") line = "    " + line;
					ret$1.push(line);
				}
			}
			return ret$1;
		}
		function stackFramesAsArray(error) {
			var stack = error.stack.replace(/\s+$/g, "").split("\n");
			for (var i$1 = 0; i$1 < stack.length; ++i$1) {
				var line = stack[i$1];
				if ("    (No stack trace)" === line || stackFramePattern.test(line)) break;
			}
			if (i$1 > 0 && error.name != "SyntaxError") stack = stack.slice(i$1);
			return stack;
		}
		function parseStackAndMessage(error) {
			var stack = error.stack;
			var message = error.toString();
			stack = typeof stack === "string" && stack.length > 0 ? stackFramesAsArray(error) : ["    (No stack trace)"];
			return {
				message,
				stack: error.name == "SyntaxError" ? stack : cleanStack(stack)
			};
		}
		function formatAndLogError(error, title, isSoft) {
			if (typeof console !== "undefined") {
				var message;
				if (util$4.isObject(error)) {
					var stack = error.stack;
					message = title + formatStack(stack, error);
				} else message = title + String(error);
				if (typeof printWarning === "function") printWarning(message, isSoft);
				else if (typeof console.log === "function" || typeof console.log === "object") console.log(message);
			}
		}
		function fireRejectionEvent(name, localHandler, reason, promise) {
			var localEventFired = false;
			try {
				if (typeof localHandler === "function") {
					localEventFired = true;
					if (name === "rejectionHandled") localHandler(promise);
					else localHandler(reason, promise);
				}
			} catch (e) {
				async.throwLater(e);
			}
			if (name === "unhandledRejection") {
				if (!activeFireEvent(name, reason, promise) && !localEventFired) formatAndLogError(reason, "Unhandled rejection ");
			} else activeFireEvent(name, promise);
		}
		function formatNonError(obj) {
			var str$1;
			if (typeof obj === "function") str$1 = "[function " + (obj.name || "anonymous") + "]";
			else {
				str$1 = obj && typeof obj.toString === "function" ? obj.toString() : util$4.toString(obj);
				if (/\[object [a-zA-Z0-9$_]+\]/.test(str$1)) try {
					str$1 = JSON.stringify(obj);
				} catch (e) {}
				if (str$1.length === 0) str$1 = "(empty array)";
			}
			return "(<" + snip(str$1) + ">, no stack trace)";
		}
		function snip(str$1) {
			var maxChars = 41;
			if (str$1.length < maxChars) return str$1;
			return str$1.substr(0, maxChars - 3) + "...";
		}
		function longStackTracesIsSupported() {
			return typeof captureStackTrace === "function";
		}
		var shouldIgnore = function() {
			return false;
		};
		var parseLineInfoRegex = /[\/<\(]([^:\/]+):(\d+):(?:\d+)\)?\s*$/;
		function parseLineInfo(line) {
			var matches = line.match(parseLineInfoRegex);
			if (matches) return {
				fileName: matches[1],
				line: parseInt(matches[2], 10)
			};
		}
		function setBounds(firstLineError$1, lastLineError) {
			if (!longStackTracesIsSupported()) return;
			var firstStackLines = firstLineError$1.stack.split("\n");
			var lastStackLines = lastLineError.stack.split("\n");
			var firstIndex = -1;
			var lastIndex = -1;
			var firstFileName;
			var lastFileName;
			for (var i$1 = 0; i$1 < firstStackLines.length; ++i$1) {
				var result = parseLineInfo(firstStackLines[i$1]);
				if (result) {
					firstFileName = result.fileName;
					firstIndex = result.line;
					break;
				}
			}
			for (var i$1 = 0; i$1 < lastStackLines.length; ++i$1) {
				var result = parseLineInfo(lastStackLines[i$1]);
				if (result) {
					lastFileName = result.fileName;
					lastIndex = result.line;
					break;
				}
			}
			if (firstIndex < 0 || lastIndex < 0 || !firstFileName || !lastFileName || firstFileName !== lastFileName || firstIndex >= lastIndex) return;
			shouldIgnore = function(line) {
				if (bluebirdFramePattern.test(line)) return true;
				var info = parseLineInfo(line);
				if (info) {
					if (info.fileName === firstFileName && firstIndex <= info.line && info.line <= lastIndex) return true;
				}
				return false;
			};
		}
		function CapturedTrace(parent) {
			this._parent = parent;
			this._promisesCreated = 0;
			var length = this._length = 1 + (parent === void 0 ? 0 : parent._length);
			captureStackTrace(this, CapturedTrace);
			if (length > 32) this.uncycle();
		}
		util$4.inherits(CapturedTrace, Error);
		Context.CapturedTrace = CapturedTrace;
		CapturedTrace.prototype.uncycle = function() {
			var length = this._length;
			if (length < 2) return;
			var nodes = [];
			var stackToIndex = {};
			for (var i$1 = 0, node = this; node !== void 0; ++i$1) {
				nodes.push(node);
				node = node._parent;
			}
			length = this._length = i$1;
			for (var i$1 = length - 1; i$1 >= 0; --i$1) {
				var stack = nodes[i$1].stack;
				if (stackToIndex[stack] === void 0) stackToIndex[stack] = i$1;
			}
			for (var i$1 = 0; i$1 < length; ++i$1) {
				var index = stackToIndex[nodes[i$1].stack];
				if (index !== void 0 && index !== i$1) {
					if (index > 0) {
						nodes[index - 1]._parent = void 0;
						nodes[index - 1]._length = 1;
					}
					nodes[i$1]._parent = void 0;
					nodes[i$1]._length = 1;
					var cycleEdgeNode = i$1 > 0 ? nodes[i$1 - 1] : this;
					if (index < length - 1) {
						cycleEdgeNode._parent = nodes[index + 1];
						cycleEdgeNode._parent.uncycle();
						cycleEdgeNode._length = cycleEdgeNode._parent._length + 1;
					} else {
						cycleEdgeNode._parent = void 0;
						cycleEdgeNode._length = 1;
					}
					var currentChildLength = cycleEdgeNode._length + 1;
					for (var j = i$1 - 2; j >= 0; --j) {
						nodes[j]._length = currentChildLength;
						currentChildLength++;
					}
					return;
				}
			}
		};
		CapturedTrace.prototype.attachExtraTrace = function(error) {
			if (error.__stackCleaned__) return;
			this.uncycle();
			var parsed = parseStackAndMessage(error);
			var message = parsed.message;
			var stacks = [parsed.stack];
			var trace = this;
			while (trace !== void 0) {
				stacks.push(cleanStack(trace.stack.split("\n")));
				trace = trace._parent;
			}
			removeCommonRoots(stacks);
			removeDuplicateOrEmptyJumps(stacks);
			util$4.notEnumerableProp(error, "stack", reconstructStack(message, stacks));
			util$4.notEnumerableProp(error, "__stackCleaned__", true);
		};
		var captureStackTrace = (function stackDetection() {
			var v8stackFramePattern = /^\s*at\s*/;
			var v8stackFormatter = function(stack, error) {
				if (typeof stack === "string") return stack;
				if (error.name !== void 0 && error.message !== void 0) return error.toString();
				return formatNonError(error);
			};
			if (typeof Error.stackTraceLimit === "number" && typeof Error.captureStackTrace === "function") {
				Error.stackTraceLimit += 6;
				stackFramePattern = v8stackFramePattern;
				formatStack = v8stackFormatter;
				var captureStackTrace$1 = Error.captureStackTrace;
				shouldIgnore = function(line) {
					return bluebirdFramePattern.test(line);
				};
				return function(receiver, ignoreUntil) {
					Error.stackTraceLimit += 6;
					captureStackTrace$1(receiver, ignoreUntil);
					Error.stackTraceLimit -= 6;
				};
			}
			var err = /* @__PURE__ */ new Error();
			if (typeof err.stack === "string" && err.stack.split("\n")[0].indexOf("stackDetection@") >= 0) {
				stackFramePattern = /@/;
				formatStack = v8stackFormatter;
				indentStackFrames = true;
				return function captureStackTrace$2(o) {
					o.stack = (/* @__PURE__ */ new Error()).stack;
				};
			}
			var hasStackAfterThrow;
			try {
				throw new Error();
			} catch (e) {
				hasStackAfterThrow = "stack" in e;
			}
			if (!("stack" in err) && hasStackAfterThrow && typeof Error.stackTraceLimit === "number") {
				stackFramePattern = v8stackFramePattern;
				formatStack = v8stackFormatter;
				return function captureStackTrace$2(o) {
					Error.stackTraceLimit += 6;
					try {
						throw new Error();
					} catch (e) {
						o.stack = e.stack;
					}
					Error.stackTraceLimit -= 6;
				};
			}
			formatStack = function(stack, error) {
				if (typeof stack === "string") return stack;
				if ((typeof error === "object" || typeof error === "function") && error.name !== void 0 && error.message !== void 0) return error.toString();
				return formatNonError(error);
			};
			return null;
		})([]);
		if (typeof console !== "undefined" && typeof console.warn !== "undefined") {
			printWarning = function(message) {
				console.warn(message);
			};
			if (util$4.isNode && process.stderr.isTTY) printWarning = function(message, isSoft) {
				var color = isSoft ? "\x1B[33m" : "\x1B[31m";
				console.warn(color + message + "\x1B[0m\n");
			};
			else if (!util$4.isNode && typeof (/* @__PURE__ */ new Error()).stack === "string") printWarning = function(message, isSoft) {
				console.warn("%c" + message, isSoft ? "color: darkorange" : "color: red");
			};
		}
		var config = {
			warnings,
			longStackTraces: false,
			cancellation: false,
			monitoring: false
		};
		if (longStackTraces) Promise$1.longStackTraces();
		return {
			longStackTraces: function() {
				return config.longStackTraces;
			},
			warnings: function() {
				return config.warnings;
			},
			cancellation: function() {
				return config.cancellation;
			},
			monitoring: function() {
				return config.monitoring;
			},
			propagateFromFunction: function() {
				return propagateFromFunction;
			},
			boundValueFunction: function() {
				return boundValueFunction;
			},
			checkForgottenReturns,
			setBounds,
			warn,
			deprecated,
			CapturedTrace,
			fireDomEvent,
			fireGlobalEvent
		};
	};
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/finally.js
var require_finally = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/finally.js": ((exports, module) => {
	module.exports = function(Promise$1, tryConvertToPromise) {
		var util$4 = require_util();
		var CancellationError$1 = Promise$1.CancellationError;
		var errorObj$1 = util$4.errorObj;
		function PassThroughHandlerContext(promise, type, handler) {
			this.promise = promise;
			this.type = type;
			this.handler = handler;
			this.called = false;
			this.cancelPromise = null;
		}
		PassThroughHandlerContext.prototype.isFinallyHandler = function() {
			return this.type === 0;
		};
		function FinallyHandlerCancelReaction(finallyHandler$1) {
			this.finallyHandler = finallyHandler$1;
		}
		FinallyHandlerCancelReaction.prototype._resultCancelled = function() {
			checkCancel(this.finallyHandler);
		};
		function checkCancel(ctx, reason) {
			if (ctx.cancelPromise != null) {
				if (arguments.length > 1) ctx.cancelPromise._reject(reason);
				else ctx.cancelPromise._cancel();
				ctx.cancelPromise = null;
				return true;
			}
			return false;
		}
		function succeed() {
			return finallyHandler.call(this, this.promise._target()._settledValue());
		}
		function fail(reason) {
			if (checkCancel(this, reason)) return;
			errorObj$1.e = reason;
			return errorObj$1;
		}
		function finallyHandler(reasonOrValue) {
			var promise = this.promise;
			var handler = this.handler;
			if (!this.called) {
				this.called = true;
				var ret$1 = this.isFinallyHandler() ? handler.call(promise._boundValue()) : handler.call(promise._boundValue(), reasonOrValue);
				if (ret$1 !== void 0) {
					promise._setReturnedNonUndefined();
					var maybePromise = tryConvertToPromise(ret$1, promise);
					if (maybePromise instanceof Promise$1) {
						if (this.cancelPromise != null) {
							if (maybePromise._isCancelled()) {
								var reason = new CancellationError$1("late cancellation observer");
								promise._attachExtraTrace(reason);
								errorObj$1.e = reason;
								return errorObj$1;
							} else if (maybePromise.isPending()) maybePromise._attachCancellationCallback(new FinallyHandlerCancelReaction(this));
						}
						return maybePromise._then(succeed, fail, void 0, this, void 0);
					}
				}
			}
			if (promise.isRejected()) {
				checkCancel(this);
				errorObj$1.e = reasonOrValue;
				return errorObj$1;
			} else {
				checkCancel(this);
				return reasonOrValue;
			}
		}
		Promise$1.prototype._passThrough = function(handler, type, success, fail$1) {
			if (typeof handler !== "function") return this.then();
			return this._then(success, fail$1, void 0, new PassThroughHandlerContext(this, type, handler), void 0);
		};
		Promise$1.prototype.lastly = Promise$1.prototype["finally"] = function(handler) {
			return this._passThrough(handler, 0, finallyHandler, finallyHandler);
		};
		Promise$1.prototype.tap = function(handler) {
			return this._passThrough(handler, 1, finallyHandler);
		};
		return PassThroughHandlerContext;
	};
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/catch_filter.js
var require_catch_filter = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/catch_filter.js": ((exports, module) => {
	module.exports = function(NEXT_FILTER) {
		var util$4 = require_util();
		var getKeys = require_es5().keys;
		var tryCatch$1 = util$4.tryCatch;
		var errorObj$1 = util$4.errorObj;
		function catchFilter(instances, cb, promise) {
			return function(e) {
				var boundTo = promise._boundValue();
				predicateLoop: for (var i$1 = 0; i$1 < instances.length; ++i$1) {
					var item = instances[i$1];
					if (item === Error || item != null && item.prototype instanceof Error) {
						if (e instanceof item) return tryCatch$1(cb).call(boundTo, e);
					} else if (typeof item === "function") {
						var matchesPredicate = tryCatch$1(item).call(boundTo, e);
						if (matchesPredicate === errorObj$1) return matchesPredicate;
						else if (matchesPredicate) return tryCatch$1(cb).call(boundTo, e);
					} else if (util$4.isObject(e)) {
						var keys = getKeys(item);
						for (var j = 0; j < keys.length; ++j) {
							var key = keys[j];
							if (item[key] != e[key]) continue predicateLoop;
						}
						return tryCatch$1(cb).call(boundTo, e);
					}
				}
				return NEXT_FILTER;
			};
		}
		return catchFilter;
	};
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/nodeback.js
var require_nodeback = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/nodeback.js": ((exports, module) => {
	var util = require_util();
	var maybeWrapAsError = util.maybeWrapAsError;
	var OperationalError = require_errors().OperationalError;
	var es5 = require_es5();
	function isUntypedError(obj) {
		return obj instanceof Error && es5.getPrototypeOf(obj) === Error.prototype;
	}
	var rErrorKey = /^(?:name|message|stack|cause)$/;
	function wrapAsOperationalError(obj) {
		var ret$1;
		if (isUntypedError(obj)) {
			ret$1 = new OperationalError(obj);
			ret$1.name = obj.name;
			ret$1.message = obj.message;
			ret$1.stack = obj.stack;
			var keys = es5.keys(obj);
			for (var i$1 = 0; i$1 < keys.length; ++i$1) {
				var key = keys[i$1];
				if (!rErrorKey.test(key)) ret$1[key] = obj[key];
			}
			return ret$1;
		}
		util.markAsOriginatingFromRejection(obj);
		return obj;
	}
	function nodebackForPromise(promise, multiArgs) {
		return function(err, value) {
			if (promise === null) return;
			if (err) {
				var wrapped = wrapAsOperationalError(maybeWrapAsError(err));
				promise._attachExtraTrace(wrapped);
				promise._reject(wrapped);
			} else if (!multiArgs) promise._fulfill(value);
			else {
				var $_len = arguments.length;
				var args = new Array(Math.max($_len - 1, 0));
				for (var $_i = 1; $_i < $_len; ++$_i) args[$_i - 1] = arguments[$_i];
				promise._fulfill(args);
			}
			promise = null;
		};
	}
	module.exports = nodebackForPromise;
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/method.js
var require_method = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/method.js": ((exports, module) => {
	module.exports = function(Promise$1, INTERNAL, tryConvertToPromise, apiRejection, debug) {
		var util$4 = require_util();
		var tryCatch$1 = util$4.tryCatch;
		Promise$1.method = function(fn) {
			if (typeof fn !== "function") throw new Promise$1.TypeError("expecting a function but got " + util$4.classString(fn));
			return function() {
				var ret$1 = new Promise$1(INTERNAL);
				ret$1._captureStackTrace();
				ret$1._pushContext();
				var value = tryCatch$1(fn).apply(this, arguments);
				var promiseCreated = ret$1._popContext();
				debug.checkForgottenReturns(value, promiseCreated, "Promise.method", ret$1);
				ret$1._resolveFromSyncValue(value);
				return ret$1;
			};
		};
		Promise$1.attempt = Promise$1["try"] = function(fn) {
			if (typeof fn !== "function") return apiRejection("expecting a function but got " + util$4.classString(fn));
			var ret$1 = new Promise$1(INTERNAL);
			ret$1._captureStackTrace();
			ret$1._pushContext();
			var value;
			if (arguments.length > 1) {
				debug.deprecated("calling Promise.try with more than 1 argument");
				var arg = arguments[1];
				var ctx = arguments[2];
				value = util$4.isArray(arg) ? tryCatch$1(fn).apply(ctx, arg) : tryCatch$1(fn).call(ctx, arg);
			} else value = tryCatch$1(fn)();
			var promiseCreated = ret$1._popContext();
			debug.checkForgottenReturns(value, promiseCreated, "Promise.try", ret$1);
			ret$1._resolveFromSyncValue(value);
			return ret$1;
		};
		Promise$1.prototype._resolveFromSyncValue = function(value) {
			if (value === util$4.errorObj) this._rejectCallback(value.e, false);
			else this._resolveCallback(value, true);
		};
	};
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/bind.js
var require_bind = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/bind.js": ((exports, module) => {
	module.exports = function(Promise$1, INTERNAL, tryConvertToPromise, debug) {
		var calledBind = false;
		var rejectThis = function(_, e) {
			this._reject(e);
		};
		var targetRejected = function(e, context) {
			context.promiseRejectionQueued = true;
			context.bindingPromise._then(rejectThis, rejectThis, null, this, e);
		};
		var bindingResolved = function(thisArg, context) {
			if ((this._bitField & 50397184) === 0) this._resolveCallback(context.target);
		};
		var bindingRejected = function(e, context) {
			if (!context.promiseRejectionQueued) this._reject(e);
		};
		Promise$1.prototype.bind = function(thisArg) {
			if (!calledBind) {
				calledBind = true;
				Promise$1.prototype._propagateFrom = debug.propagateFromFunction();
				Promise$1.prototype._boundValue = debug.boundValueFunction();
			}
			var maybePromise = tryConvertToPromise(thisArg);
			var ret$1 = new Promise$1(INTERNAL);
			ret$1._propagateFrom(this, 1);
			var target = this._target();
			ret$1._setBoundTo(maybePromise);
			if (maybePromise instanceof Promise$1) {
				var context = {
					promiseRejectionQueued: false,
					promise: ret$1,
					target,
					bindingPromise: maybePromise
				};
				target._then(INTERNAL, targetRejected, void 0, ret$1, context);
				maybePromise._then(bindingResolved, bindingRejected, void 0, ret$1, context);
				ret$1._setOnCancel(maybePromise);
			} else ret$1._resolveCallback(target);
			return ret$1;
		};
		Promise$1.prototype._setBoundTo = function(obj) {
			if (obj !== void 0) {
				this._bitField = this._bitField | 2097152;
				this._boundTo = obj;
			} else this._bitField = this._bitField & -2097153;
		};
		Promise$1.prototype._isBound = function() {
			return (this._bitField & 2097152) === 2097152;
		};
		Promise$1.bind = function(thisArg, value) {
			return Promise$1.resolve(value).bind(thisArg);
		};
	};
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/cancel.js
var require_cancel = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/cancel.js": ((exports, module) => {
	module.exports = function(Promise$1, PromiseArray, apiRejection, debug) {
		var util$4 = require_util();
		var tryCatch$1 = util$4.tryCatch;
		var errorObj$1 = util$4.errorObj;
		var async = Promise$1._async;
		Promise$1.prototype["break"] = Promise$1.prototype.cancel = function() {
			if (!debug.cancellation()) return this._warn("cancellation is disabled");
			var promise = this;
			var child = promise;
			while (promise._isCancellable()) {
				if (!promise._cancelBy(child)) {
					if (child._isFollowing()) child._followee().cancel();
					else child._cancelBranched();
					break;
				}
				var parent = promise._cancellationParent;
				if (parent == null || !parent._isCancellable()) {
					if (promise._isFollowing()) promise._followee().cancel();
					else promise._cancelBranched();
					break;
				} else {
					if (promise._isFollowing()) promise._followee().cancel();
					promise._setWillBeCancelled();
					child = promise;
					promise = parent;
				}
			}
		};
		Promise$1.prototype._branchHasCancelled = function() {
			this._branchesRemainingToCancel--;
		};
		Promise$1.prototype._enoughBranchesHaveCancelled = function() {
			return this._branchesRemainingToCancel === void 0 || this._branchesRemainingToCancel <= 0;
		};
		Promise$1.prototype._cancelBy = function(canceller) {
			if (canceller === this) {
				this._branchesRemainingToCancel = 0;
				this._invokeOnCancel();
				return true;
			} else {
				this._branchHasCancelled();
				if (this._enoughBranchesHaveCancelled()) {
					this._invokeOnCancel();
					return true;
				}
			}
			return false;
		};
		Promise$1.prototype._cancelBranched = function() {
			if (this._enoughBranchesHaveCancelled()) this._cancel();
		};
		Promise$1.prototype._cancel = function() {
			if (!this._isCancellable()) return;
			this._setCancelled();
			async.invoke(this._cancelPromises, this, void 0);
		};
		Promise$1.prototype._cancelPromises = function() {
			if (this._length() > 0) this._settlePromises();
		};
		Promise$1.prototype._unsetOnCancel = function() {
			this._onCancelField = void 0;
		};
		Promise$1.prototype._isCancellable = function() {
			return this.isPending() && !this._isCancelled();
		};
		Promise$1.prototype.isCancellable = function() {
			return this.isPending() && !this.isCancelled();
		};
		Promise$1.prototype._doInvokeOnCancel = function(onCancelCallback, internalOnly) {
			if (util$4.isArray(onCancelCallback)) for (var i$1 = 0; i$1 < onCancelCallback.length; ++i$1) this._doInvokeOnCancel(onCancelCallback[i$1], internalOnly);
			else if (onCancelCallback !== void 0) if (typeof onCancelCallback === "function") {
				if (!internalOnly) {
					var e = tryCatch$1(onCancelCallback).call(this._boundValue());
					if (e === errorObj$1) {
						this._attachExtraTrace(e.e);
						async.throwLater(e.e);
					}
				}
			} else onCancelCallback._resultCancelled(this);
		};
		Promise$1.prototype._invokeOnCancel = function() {
			var onCancelCallback = this._onCancel();
			this._unsetOnCancel();
			async.invoke(this._doInvokeOnCancel, this, onCancelCallback);
		};
		Promise$1.prototype._invokeInternalOnCancel = function() {
			if (this._isCancellable()) {
				this._doInvokeOnCancel(this._onCancel(), true);
				this._unsetOnCancel();
			}
		};
		Promise$1.prototype._resultCancelled = function() {
			this.cancel();
		};
	};
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/direct_resolve.js
var require_direct_resolve = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/direct_resolve.js": ((exports, module) => {
	module.exports = function(Promise$1) {
		function returner() {
			return this.value;
		}
		function thrower$1() {
			throw this.reason;
		}
		Promise$1.prototype["return"] = Promise$1.prototype.thenReturn = function(value) {
			if (value instanceof Promise$1) value.suppressUnhandledRejections();
			return this._then(returner, void 0, void 0, { value }, void 0);
		};
		Promise$1.prototype["throw"] = Promise$1.prototype.thenThrow = function(reason) {
			return this._then(thrower$1, void 0, void 0, { reason }, void 0);
		};
		Promise$1.prototype.catchThrow = function(reason) {
			if (arguments.length <= 1) return this._then(void 0, thrower$1, void 0, { reason }, void 0);
			else {
				var _reason = arguments[1];
				var handler = function() {
					throw _reason;
				};
				return this.caught(reason, handler);
			}
		};
		Promise$1.prototype.catchReturn = function(value) {
			if (arguments.length <= 1) {
				if (value instanceof Promise$1) value.suppressUnhandledRejections();
				return this._then(void 0, returner, void 0, { value }, void 0);
			} else {
				var _value = arguments[1];
				if (_value instanceof Promise$1) _value.suppressUnhandledRejections();
				var handler = function() {
					return _value;
				};
				return this.caught(value, handler);
			}
		};
	};
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/synchronous_inspection.js
var require_synchronous_inspection = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/synchronous_inspection.js": ((exports, module) => {
	module.exports = function(Promise$1) {
		function PromiseInspection(promise) {
			if (promise !== void 0) {
				promise = promise._target();
				this._bitField = promise._bitField;
				this._settledValueField = promise._isFateSealed() ? promise._settledValue() : void 0;
			} else {
				this._bitField = 0;
				this._settledValueField = void 0;
			}
		}
		PromiseInspection.prototype._settledValue = function() {
			return this._settledValueField;
		};
		var value = PromiseInspection.prototype.value = function() {
			if (!this.isFulfilled()) throw new TypeError("cannot get fulfillment value of a non-fulfilled promise\n\n    See http://goo.gl/MqrFmX\n");
			return this._settledValue();
		};
		var reason = PromiseInspection.prototype.error = PromiseInspection.prototype.reason = function() {
			if (!this.isRejected()) throw new TypeError("cannot get rejection reason of a non-rejected promise\n\n    See http://goo.gl/MqrFmX\n");
			return this._settledValue();
		};
		var isFulfilled = PromiseInspection.prototype.isFulfilled = function() {
			return (this._bitField & 33554432) !== 0;
		};
		var isRejected = PromiseInspection.prototype.isRejected = function() {
			return (this._bitField & 16777216) !== 0;
		};
		var isPending = PromiseInspection.prototype.isPending = function() {
			return (this._bitField & 50397184) === 0;
		};
		var isResolved = PromiseInspection.prototype.isResolved = function() {
			return (this._bitField & 50331648) !== 0;
		};
		PromiseInspection.prototype.isCancelled = function() {
			return (this._bitField & 8454144) !== 0;
		};
		Promise$1.prototype.__isCancelled = function() {
			return (this._bitField & 65536) === 65536;
		};
		Promise$1.prototype._isCancelled = function() {
			return this._target().__isCancelled();
		};
		Promise$1.prototype.isCancelled = function() {
			return (this._target()._bitField & 8454144) !== 0;
		};
		Promise$1.prototype.isPending = function() {
			return isPending.call(this._target());
		};
		Promise$1.prototype.isRejected = function() {
			return isRejected.call(this._target());
		};
		Promise$1.prototype.isFulfilled = function() {
			return isFulfilled.call(this._target());
		};
		Promise$1.prototype.isResolved = function() {
			return isResolved.call(this._target());
		};
		Promise$1.prototype.value = function() {
			return value.call(this._target());
		};
		Promise$1.prototype.reason = function() {
			var target = this._target();
			target._unsetRejectionIsUnhandled();
			return reason.call(target);
		};
		Promise$1.prototype._value = function() {
			return this._settledValue();
		};
		Promise$1.prototype._reason = function() {
			this._unsetRejectionIsUnhandled();
			return this._settledValue();
		};
		Promise$1.PromiseInspection = PromiseInspection;
	};
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/join.js
var require_join = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/join.js": ((exports, module) => {
	module.exports = function(Promise$1, PromiseArray, tryConvertToPromise, INTERNAL, async, getDomain) {
		var util$4 = require_util();
		var canEvaluate$1 = util$4.canEvaluate;
		var tryCatch$1 = util$4.tryCatch;
		var errorObj$1 = util$4.errorObj;
		var reject;
		if (canEvaluate$1) {
			var thenCallback = function(i$2) {
				return new Function("value", "holder", "                             \n            'use strict';                                                    \n            holder.pIndex = value;                                           \n            holder.checkFulfillment(this);                                   \n            ".replace(/Index/g, i$2));
			};
			var promiseSetter = function(i$2) {
				return new Function("promise", "holder", "                           \n            'use strict';                                                    \n            holder.pIndex = promise;                                         \n            ".replace(/Index/g, i$2));
			};
			var generateHolderClass = function(total) {
				var props = new Array(total);
				for (var i$2 = 0; i$2 < props.length; ++i$2) props[i$2] = "this.p" + (i$2 + 1);
				var assignment = props.join(" = ") + " = null;";
				var cancellationCode = "var promise;\n" + props.map(function(prop) {
					return "                                                         \n                promise = " + prop + ";                                      \n                if (promise instanceof Promise) {                            \n                    promise.cancel();                                        \n                }                                                            \n            ";
				}).join("\n");
				var passedArguments = props.join(", ");
				var name = "Holder$" + total;
				var code = "return function(tryCatch, errorObj, Promise, async) {    \n            'use strict';                                                    \n            function [TheName](fn) {                                         \n                [TheProperties]                                              \n                this.fn = fn;                                                \n                this.asyncNeeded = true;                                     \n                this.now = 0;                                                \n            }                                                                \n                                                                             \n            [TheName].prototype._callFunction = function(promise) {          \n                promise._pushContext();                                      \n                var ret = tryCatch(this.fn)([ThePassedArguments]);           \n                promise._popContext();                                       \n                if (ret === errorObj) {                                      \n                    promise._rejectCallback(ret.e, false);                   \n                } else {                                                     \n                    promise._resolveCallback(ret);                           \n                }                                                            \n            };                                                               \n                                                                             \n            [TheName].prototype.checkFulfillment = function(promise) {       \n                var now = ++this.now;                                        \n                if (now === [TheTotal]) {                                    \n                    if (this.asyncNeeded) {                                  \n                        async.invoke(this._callFunction, this, promise);     \n                    } else {                                                 \n                        this._callFunction(promise);                         \n                    }                                                        \n                                                                             \n                }                                                            \n            };                                                               \n                                                                             \n            [TheName].prototype._resultCancelled = function() {              \n                [CancellationCode]                                           \n            };                                                               \n                                                                             \n            return [TheName];                                                \n        }(tryCatch, errorObj, Promise, async);                               \n        ";
				code = code.replace(/\[TheName\]/g, name).replace(/\[TheTotal\]/g, total).replace(/\[ThePassedArguments\]/g, passedArguments).replace(/\[TheProperties\]/g, assignment).replace(/\[CancellationCode\]/g, cancellationCode);
				return new Function("tryCatch", "errorObj", "Promise", "async", code)(tryCatch$1, errorObj$1, Promise$1, async);
			};
			var holderClasses = [];
			var thenCallbacks = [];
			var promiseSetters = [];
			for (var i$1 = 0; i$1 < 8; ++i$1) {
				holderClasses.push(generateHolderClass(i$1 + 1));
				thenCallbacks.push(thenCallback(i$1 + 1));
				promiseSetters.push(promiseSetter(i$1 + 1));
			}
			reject = function(reason) {
				this._reject(reason);
			};
		}
		Promise$1.join = function() {
			var last = arguments.length - 1;
			var fn;
			if (last > 0 && typeof arguments[last] === "function") {
				fn = arguments[last];
				if (last <= 8 && canEvaluate$1) {
					var ret$1 = new Promise$1(INTERNAL);
					ret$1._captureStackTrace();
					var HolderClass = holderClasses[last - 1];
					var holder = new HolderClass(fn);
					var callbacks = thenCallbacks;
					for (var i$2 = 0; i$2 < last; ++i$2) {
						var maybePromise = tryConvertToPromise(arguments[i$2], ret$1);
						if (maybePromise instanceof Promise$1) {
							maybePromise = maybePromise._target();
							var bitField = maybePromise._bitField;
							if ((bitField & 50397184) === 0) {
								maybePromise._then(callbacks[i$2], reject, void 0, ret$1, holder);
								promiseSetters[i$2](maybePromise, holder);
								holder.asyncNeeded = false;
							} else if ((bitField & 33554432) !== 0) callbacks[i$2].call(ret$1, maybePromise._value(), holder);
							else if ((bitField & 16777216) !== 0) ret$1._reject(maybePromise._reason());
							else ret$1._cancel();
						} else callbacks[i$2].call(ret$1, maybePromise, holder);
					}
					if (!ret$1._isFateSealed()) {
						if (holder.asyncNeeded) {
							var domain = getDomain();
							if (domain !== null) holder.fn = util$4.domainBind(domain, holder.fn);
						}
						ret$1._setAsyncGuaranteed();
						ret$1._setOnCancel(holder);
					}
					return ret$1;
				}
			}
			var $_len = arguments.length;
			var args = new Array($_len);
			for (var $_i = 0; $_i < $_len; ++$_i) args[$_i] = arguments[$_i];
			if (fn) args.pop();
			var ret$1 = new PromiseArray(args).promise();
			return fn !== void 0 ? ret$1.spread(fn) : ret$1;
		};
	};
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/map.js
var require_map = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/map.js": ((exports, module) => {
	module.exports = function(Promise$1, PromiseArray, apiRejection, tryConvertToPromise, INTERNAL, debug) {
		var getDomain = Promise$1._getDomain;
		var util$4 = require_util();
		var tryCatch$1 = util$4.tryCatch;
		var errorObj$1 = util$4.errorObj;
		var async = Promise$1._async;
		function MappingPromiseArray(promises, fn, limit, _filter) {
			this.constructor$(promises);
			this._promise._captureStackTrace();
			var domain = getDomain();
			this._callback = domain === null ? fn : util$4.domainBind(domain, fn);
			this._preservedValues = _filter === INTERNAL ? new Array(this.length()) : null;
			this._limit = limit;
			this._inFlight = 0;
			this._queue = [];
			async.invoke(this._asyncInit, this, void 0);
		}
		util$4.inherits(MappingPromiseArray, PromiseArray);
		MappingPromiseArray.prototype._asyncInit = function() {
			this._init$(void 0, -2);
		};
		MappingPromiseArray.prototype._init = function() {};
		MappingPromiseArray.prototype._promiseFulfilled = function(value, index) {
			var values = this._values;
			var length = this.length();
			var preservedValues = this._preservedValues;
			var limit = this._limit;
			if (index < 0) {
				index = index * -1 - 1;
				values[index] = value;
				if (limit >= 1) {
					this._inFlight--;
					this._drainQueue();
					if (this._isResolved()) return true;
				}
			} else {
				if (limit >= 1 && this._inFlight >= limit) {
					values[index] = value;
					this._queue.push(index);
					return false;
				}
				if (preservedValues !== null) preservedValues[index] = value;
				var promise = this._promise;
				var callback = this._callback;
				var receiver = promise._boundValue();
				promise._pushContext();
				var ret$1 = tryCatch$1(callback).call(receiver, value, index, length);
				var promiseCreated = promise._popContext();
				debug.checkForgottenReturns(ret$1, promiseCreated, preservedValues !== null ? "Promise.filter" : "Promise.map", promise);
				if (ret$1 === errorObj$1) {
					this._reject(ret$1.e);
					return true;
				}
				var maybePromise = tryConvertToPromise(ret$1, this._promise);
				if (maybePromise instanceof Promise$1) {
					maybePromise = maybePromise._target();
					var bitField = maybePromise._bitField;
					if ((bitField & 50397184) === 0) {
						if (limit >= 1) this._inFlight++;
						values[index] = maybePromise;
						maybePromise._proxy(this, (index + 1) * -1);
						return false;
					} else if ((bitField & 33554432) !== 0) ret$1 = maybePromise._value();
					else if ((bitField & 16777216) !== 0) {
						this._reject(maybePromise._reason());
						return true;
					} else {
						this._cancel();
						return true;
					}
				}
				values[index] = ret$1;
			}
			if (++this._totalResolved >= length) {
				if (preservedValues !== null) this._filter(values, preservedValues);
				else this._resolve(values);
				return true;
			}
			return false;
		};
		MappingPromiseArray.prototype._drainQueue = function() {
			var queue = this._queue;
			var limit = this._limit;
			var values = this._values;
			while (queue.length > 0 && this._inFlight < limit) {
				if (this._isResolved()) return;
				var index = queue.pop();
				this._promiseFulfilled(values[index], index);
			}
		};
		MappingPromiseArray.prototype._filter = function(booleans, values) {
			var len = values.length;
			var ret$1 = new Array(len);
			var j = 0;
			for (var i$1 = 0; i$1 < len; ++i$1) if (booleans[i$1]) ret$1[j++] = values[i$1];
			ret$1.length = j;
			this._resolve(ret$1);
		};
		MappingPromiseArray.prototype.preservedValues = function() {
			return this._preservedValues;
		};
		function map(promises, fn, options, _filter) {
			if (typeof fn !== "function") return apiRejection("expecting a function but got " + util$4.classString(fn));
			var limit = 0;
			if (options !== void 0) if (typeof options === "object" && options !== null) {
				if (typeof options.concurrency !== "number") return Promise$1.reject(/* @__PURE__ */ new TypeError("'concurrency' must be a number but it is " + util$4.classString(options.concurrency)));
				limit = options.concurrency;
			} else return Promise$1.reject(/* @__PURE__ */ new TypeError("options argument must be an object but it is " + util$4.classString(options)));
			limit = typeof limit === "number" && isFinite(limit) && limit >= 1 ? limit : 0;
			return new MappingPromiseArray(promises, fn, limit, _filter).promise();
		}
		Promise$1.prototype.map = function(fn, options) {
			return map(this, fn, options, null);
		};
		Promise$1.map = function(promises, fn, options, _filter) {
			return map(promises, fn, options, _filter);
		};
	};
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/call_get.js
var require_call_get = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/call_get.js": ((exports, module) => {
	var cr = Object.create;
	if (cr) {
		var callerCache = cr(null);
		var getterCache = cr(null);
		callerCache[" size"] = getterCache[" size"] = 0;
	}
	module.exports = function(Promise$1) {
		var util$4 = require_util();
		var canEvaluate$1 = util$4.canEvaluate;
		var isIdentifier$1 = util$4.isIdentifier;
		var getMethodCaller;
		var getGetter;
		var makeMethodCaller = function(methodName) {
			return new Function("ensureMethod", "                                    \n        return function(obj) {                                               \n            'use strict'                                                     \n            var len = this.length;                                           \n            ensureMethod(obj, 'methodName');                                 \n            switch(len) {                                                    \n                case 1: return obj.methodName(this[0]);                      \n                case 2: return obj.methodName(this[0], this[1]);             \n                case 3: return obj.methodName(this[0], this[1], this[2]);    \n                case 0: return obj.methodName();                             \n                default:                                                     \n                    return obj.methodName.apply(obj, this);                  \n            }                                                                \n        };                                                                   \n        ".replace(/methodName/g, methodName))(ensureMethod);
		};
		var makeGetter = function(propertyName) {
			return new Function("obj", "                                             \n        'use strict';                                                        \n        return obj.propertyName;                                             \n        ".replace("propertyName", propertyName));
		};
		var getCompiled = function(name, compiler, cache) {
			var ret$1 = cache[name];
			if (typeof ret$1 !== "function") {
				if (!isIdentifier$1(name)) return null;
				ret$1 = compiler(name);
				cache[name] = ret$1;
				cache[" size"]++;
				if (cache[" size"] > 512) {
					var keys = Object.keys(cache);
					for (var i$1 = 0; i$1 < 256; ++i$1) delete cache[keys[i$1]];
					cache[" size"] = keys.length - 256;
				}
			}
			return ret$1;
		};
		getMethodCaller = function(name) {
			return getCompiled(name, makeMethodCaller, callerCache);
		};
		getGetter = function(name) {
			return getCompiled(name, makeGetter, getterCache);
		};
		function ensureMethod(obj, methodName) {
			var fn;
			if (obj != null) fn = obj[methodName];
			if (typeof fn !== "function") {
				var message = "Object " + util$4.classString(obj) + " has no method '" + util$4.toString(methodName) + "'";
				throw new Promise$1.TypeError(message);
			}
			return fn;
		}
		function caller(obj) {
			return ensureMethod(obj, this.pop()).apply(obj, this);
		}
		Promise$1.prototype.call = function(methodName) {
			var $_len = arguments.length;
			var args = new Array(Math.max($_len - 1, 0));
			for (var $_i = 1; $_i < $_len; ++$_i) args[$_i - 1] = arguments[$_i];
			if (canEvaluate$1) {
				var maybeCaller = getMethodCaller(methodName);
				if (maybeCaller !== null) return this._then(maybeCaller, void 0, void 0, args, void 0);
			}
			args.push(methodName);
			return this._then(caller, void 0, void 0, args, void 0);
		};
		function namedGetter(obj) {
			return obj[this];
		}
		function indexedGetter(obj) {
			var index = +this;
			if (index < 0) index = Math.max(0, index + obj.length);
			return obj[index];
		}
		Promise$1.prototype.get = function(propertyName) {
			var isIndex = typeof propertyName === "number";
			var getter;
			if (!isIndex) if (canEvaluate$1) {
				var maybeGetter = getGetter(propertyName);
				getter = maybeGetter !== null ? maybeGetter : namedGetter;
			} else getter = namedGetter;
			else getter = indexedGetter;
			return this._then(getter, void 0, void 0, propertyName, void 0);
		};
	};
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/using.js
var require_using = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/using.js": ((exports, module) => {
	module.exports = function(Promise$1, apiRejection, tryConvertToPromise, createContext, INTERNAL, debug) {
		var util$4 = require_util();
		var TypeError$1 = require_errors().TypeError;
		var inherits$2 = require_util().inherits;
		var errorObj$1 = util$4.errorObj;
		var tryCatch$1 = util$4.tryCatch;
		var NULL = {};
		function thrower$1(e) {
			setTimeout(function() {
				throw e;
			}, 0);
		}
		function castPreservingDisposable(thenable) {
			var maybePromise = tryConvertToPromise(thenable);
			if (maybePromise !== thenable && typeof thenable._isDisposable === "function" && typeof thenable._getDisposer === "function" && thenable._isDisposable()) maybePromise._setDisposable(thenable._getDisposer());
			return maybePromise;
		}
		function dispose(resources, inspection) {
			var i$1 = 0;
			var len = resources.length;
			var ret$1 = new Promise$1(INTERNAL);
			function iterator() {
				if (i$1 >= len) return ret$1._fulfill();
				var maybePromise = castPreservingDisposable(resources[i$1++]);
				if (maybePromise instanceof Promise$1 && maybePromise._isDisposable()) {
					try {
						maybePromise = tryConvertToPromise(maybePromise._getDisposer().tryDispose(inspection), resources.promise);
					} catch (e) {
						return thrower$1(e);
					}
					if (maybePromise instanceof Promise$1) return maybePromise._then(iterator, thrower$1, null, null, null);
				}
				iterator();
			}
			iterator();
			return ret$1;
		}
		function Disposer(data, promise, context) {
			this._data = data;
			this._promise = promise;
			this._context = context;
		}
		Disposer.prototype.data = function() {
			return this._data;
		};
		Disposer.prototype.promise = function() {
			return this._promise;
		};
		Disposer.prototype.resource = function() {
			if (this.promise().isFulfilled()) return this.promise().value();
			return NULL;
		};
		Disposer.prototype.tryDispose = function(inspection) {
			var resource = this.resource();
			var context = this._context;
			if (context !== void 0) context._pushContext();
			var ret$1 = resource !== NULL ? this.doDispose(resource, inspection) : null;
			if (context !== void 0) context._popContext();
			this._promise._unsetDisposable();
			this._data = null;
			return ret$1;
		};
		Disposer.isDisposer = function(d) {
			return d != null && typeof d.resource === "function" && typeof d.tryDispose === "function";
		};
		function FunctionDisposer(fn, promise, context) {
			this.constructor$(fn, promise, context);
		}
		inherits$2(FunctionDisposer, Disposer);
		FunctionDisposer.prototype.doDispose = function(resource, inspection) {
			return this.data().call(resource, resource, inspection);
		};
		function maybeUnwrapDisposer(value) {
			if (Disposer.isDisposer(value)) {
				this.resources[this.index]._setDisposable(value);
				return value.promise();
			}
			return value;
		}
		function ResourceList(length) {
			this.length = length;
			this.promise = null;
			this[length - 1] = null;
		}
		ResourceList.prototype._resultCancelled = function() {
			var len = this.length;
			for (var i$1 = 0; i$1 < len; ++i$1) {
				var item = this[i$1];
				if (item instanceof Promise$1) item.cancel();
			}
		};
		Promise$1.using = function() {
			var len = arguments.length;
			if (len < 2) return apiRejection("you must pass at least 2 arguments to Promise.using");
			var fn = arguments[len - 1];
			if (typeof fn !== "function") return apiRejection("expecting a function but got " + util$4.classString(fn));
			var input;
			var spreadArgs = true;
			if (len === 2 && Array.isArray(arguments[0])) {
				input = arguments[0];
				len = input.length;
				spreadArgs = false;
			} else {
				input = arguments;
				len--;
			}
			var resources = new ResourceList(len);
			for (var i$1 = 0; i$1 < len; ++i$1) {
				var resource = input[i$1];
				if (Disposer.isDisposer(resource)) {
					var disposer = resource;
					resource = resource.promise();
					resource._setDisposable(disposer);
				} else {
					var maybePromise = tryConvertToPromise(resource);
					if (maybePromise instanceof Promise$1) resource = maybePromise._then(maybeUnwrapDisposer, null, null, {
						resources,
						index: i$1
					}, void 0);
				}
				resources[i$1] = resource;
			}
			var reflectedResources = new Array(resources.length);
			for (var i$1 = 0; i$1 < reflectedResources.length; ++i$1) reflectedResources[i$1] = Promise$1.resolve(resources[i$1]).reflect();
			var resultPromise = Promise$1.all(reflectedResources).then(function(inspections) {
				for (var i$2 = 0; i$2 < inspections.length; ++i$2) {
					var inspection = inspections[i$2];
					if (inspection.isRejected()) {
						errorObj$1.e = inspection.error();
						return errorObj$1;
					} else if (!inspection.isFulfilled()) {
						resultPromise.cancel();
						return;
					}
					inspections[i$2] = inspection.value();
				}
				promise._pushContext();
				fn = tryCatch$1(fn);
				var ret$1 = spreadArgs ? fn.apply(void 0, inspections) : fn(inspections);
				var promiseCreated = promise._popContext();
				debug.checkForgottenReturns(ret$1, promiseCreated, "Promise.using", promise);
				return ret$1;
			});
			var promise = resultPromise.lastly(function() {
				return dispose(resources, new Promise$1.PromiseInspection(resultPromise));
			});
			resources.promise = promise;
			promise._setOnCancel(resources);
			return promise;
		};
		Promise$1.prototype._setDisposable = function(disposer) {
			this._bitField = this._bitField | 131072;
			this._disposer = disposer;
		};
		Promise$1.prototype._isDisposable = function() {
			return (this._bitField & 131072) > 0;
		};
		Promise$1.prototype._getDisposer = function() {
			return this._disposer;
		};
		Promise$1.prototype._unsetDisposable = function() {
			this._bitField = this._bitField & -131073;
			this._disposer = void 0;
		};
		Promise$1.prototype.disposer = function(fn) {
			if (typeof fn === "function") return new FunctionDisposer(fn, this, createContext());
			throw new TypeError$1();
		};
	};
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/timers.js
var require_timers = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/timers.js": ((exports, module) => {
	module.exports = function(Promise$1, INTERNAL, debug) {
		var util$4 = require_util();
		var TimeoutError$1 = Promise$1.TimeoutError;
		function HandleWrapper(handle) {
			this.handle = handle;
		}
		HandleWrapper.prototype._resultCancelled = function() {
			clearTimeout(this.handle);
		};
		var afterValue = function(value) {
			return delay(+this).thenReturn(value);
		};
		var delay = Promise$1.delay = function(ms, value) {
			var ret$1;
			var handle;
			if (value !== void 0) {
				ret$1 = Promise$1.resolve(value)._then(afterValue, null, null, ms, void 0);
				if (debug.cancellation() && value instanceof Promise$1) ret$1._setOnCancel(value);
			} else {
				ret$1 = new Promise$1(INTERNAL);
				handle = setTimeout(function() {
					ret$1._fulfill();
				}, +ms);
				if (debug.cancellation()) ret$1._setOnCancel(new HandleWrapper(handle));
				ret$1._captureStackTrace();
			}
			ret$1._setAsyncGuaranteed();
			return ret$1;
		};
		Promise$1.prototype.delay = function(ms) {
			return delay(ms, this);
		};
		var afterTimeout = function(promise, message, parent) {
			var err;
			if (typeof message !== "string") if (message instanceof Error) err = message;
			else err = new TimeoutError$1("operation timed out");
			else err = new TimeoutError$1(message);
			util$4.markAsOriginatingFromRejection(err);
			promise._attachExtraTrace(err);
			promise._reject(err);
			if (parent != null) parent.cancel();
		};
		function successClear(value) {
			clearTimeout(this.handle);
			return value;
		}
		function failureClear(reason) {
			clearTimeout(this.handle);
			throw reason;
		}
		Promise$1.prototype.timeout = function(ms, message) {
			ms = +ms;
			var ret$1, parent;
			var handleWrapper = new HandleWrapper(setTimeout(function timeoutTimeout() {
				if (ret$1.isPending()) afterTimeout(ret$1, message, parent);
			}, ms));
			if (debug.cancellation()) {
				parent = this.then();
				ret$1 = parent._then(successClear, failureClear, void 0, handleWrapper, void 0);
				ret$1._setOnCancel(handleWrapper);
			} else ret$1 = this._then(successClear, failureClear, void 0, handleWrapper, void 0);
			return ret$1;
		};
	};
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/generators.js
var require_generators = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/generators.js": ((exports, module) => {
	module.exports = function(Promise$1, apiRejection, INTERNAL, tryConvertToPromise, Proxyable, debug) {
		var TypeError$1 = require_errors().TypeError;
		var util$4 = require_util();
		var errorObj$1 = util$4.errorObj;
		var tryCatch$1 = util$4.tryCatch;
		var yieldHandlers = [];
		function promiseFromYieldHandler(value, yieldHandlers$1, traceParent) {
			for (var i$1 = 0; i$1 < yieldHandlers$1.length; ++i$1) {
				traceParent._pushContext();
				var result = tryCatch$1(yieldHandlers$1[i$1])(value);
				traceParent._popContext();
				if (result === errorObj$1) {
					traceParent._pushContext();
					var ret$1 = Promise$1.reject(errorObj$1.e);
					traceParent._popContext();
					return ret$1;
				}
				var maybePromise = tryConvertToPromise(result, traceParent);
				if (maybePromise instanceof Promise$1) return maybePromise;
			}
			return null;
		}
		function PromiseSpawn(generatorFunction, receiver, yieldHandler, stack) {
			if (debug.cancellation()) {
				var internal = new Promise$1(INTERNAL);
				var _finallyPromise = this._finallyPromise = new Promise$1(INTERNAL);
				this._promise = internal.lastly(function() {
					return _finallyPromise;
				});
				internal._captureStackTrace();
				internal._setOnCancel(this);
			} else (this._promise = new Promise$1(INTERNAL))._captureStackTrace();
			this._stack = stack;
			this._generatorFunction = generatorFunction;
			this._receiver = receiver;
			this._generator = void 0;
			this._yieldHandlers = typeof yieldHandler === "function" ? [yieldHandler].concat(yieldHandlers) : yieldHandlers;
			this._yieldedPromise = null;
			this._cancellationPhase = false;
		}
		util$4.inherits(PromiseSpawn, Proxyable);
		PromiseSpawn.prototype._isResolved = function() {
			return this._promise === null;
		};
		PromiseSpawn.prototype._cleanup = function() {
			this._promise = this._generator = null;
			if (debug.cancellation() && this._finallyPromise !== null) {
				this._finallyPromise._fulfill();
				this._finallyPromise = null;
			}
		};
		PromiseSpawn.prototype._promiseCancelled = function() {
			if (this._isResolved()) return;
			var implementsReturn = typeof this._generator["return"] !== "undefined";
			var result;
			if (!implementsReturn) {
				var reason = new Promise$1.CancellationError("generator .return() sentinel");
				Promise$1.coroutine.returnSentinel = reason;
				this._promise._attachExtraTrace(reason);
				this._promise._pushContext();
				result = tryCatch$1(this._generator["throw"]).call(this._generator, reason);
				this._promise._popContext();
			} else {
				this._promise._pushContext();
				result = tryCatch$1(this._generator["return"]).call(this._generator, void 0);
				this._promise._popContext();
			}
			this._cancellationPhase = true;
			this._yieldedPromise = null;
			this._continue(result);
		};
		PromiseSpawn.prototype._promiseFulfilled = function(value) {
			this._yieldedPromise = null;
			this._promise._pushContext();
			var result = tryCatch$1(this._generator.next).call(this._generator, value);
			this._promise._popContext();
			this._continue(result);
		};
		PromiseSpawn.prototype._promiseRejected = function(reason) {
			this._yieldedPromise = null;
			this._promise._attachExtraTrace(reason);
			this._promise._pushContext();
			var result = tryCatch$1(this._generator["throw"]).call(this._generator, reason);
			this._promise._popContext();
			this._continue(result);
		};
		PromiseSpawn.prototype._resultCancelled = function() {
			if (this._yieldedPromise instanceof Promise$1) {
				var promise = this._yieldedPromise;
				this._yieldedPromise = null;
				promise.cancel();
			}
		};
		PromiseSpawn.prototype.promise = function() {
			return this._promise;
		};
		PromiseSpawn.prototype._run = function() {
			this._generator = this._generatorFunction.call(this._receiver);
			this._receiver = this._generatorFunction = void 0;
			this._promiseFulfilled(void 0);
		};
		PromiseSpawn.prototype._continue = function(result) {
			var promise = this._promise;
			if (result === errorObj$1) {
				this._cleanup();
				if (this._cancellationPhase) return promise.cancel();
				else return promise._rejectCallback(result.e, false);
			}
			var value = result.value;
			if (result.done === true) {
				this._cleanup();
				if (this._cancellationPhase) return promise.cancel();
				else return promise._resolveCallback(value);
			} else {
				var maybePromise = tryConvertToPromise(value, this._promise);
				if (!(maybePromise instanceof Promise$1)) {
					maybePromise = promiseFromYieldHandler(maybePromise, this._yieldHandlers, this._promise);
					if (maybePromise === null) {
						this._promiseRejected(new TypeError$1("A value %s was yielded that could not be treated as a promise\n\n    See http://goo.gl/MqrFmX\n\n".replace("%s", value) + "From coroutine:\n" + this._stack.split("\n").slice(1, -7).join("\n")));
						return;
					}
				}
				maybePromise = maybePromise._target();
				var bitField = maybePromise._bitField;
				if ((bitField & 50397184) === 0) {
					this._yieldedPromise = maybePromise;
					maybePromise._proxy(this, null);
				} else if ((bitField & 33554432) !== 0) Promise$1._async.invoke(this._promiseFulfilled, this, maybePromise._value());
				else if ((bitField & 16777216) !== 0) Promise$1._async.invoke(this._promiseRejected, this, maybePromise._reason());
				else this._promiseCancelled();
			}
		};
		Promise$1.coroutine = function(generatorFunction, options) {
			if (typeof generatorFunction !== "function") throw new TypeError$1("generatorFunction must be a function\n\n    See http://goo.gl/MqrFmX\n");
			var yieldHandler = Object(options).yieldHandler;
			var PromiseSpawn$ = PromiseSpawn;
			var stack = (/* @__PURE__ */ new Error()).stack;
			return function() {
				var generator = generatorFunction.apply(this, arguments);
				var spawn = new PromiseSpawn$(void 0, void 0, yieldHandler, stack);
				var ret$1 = spawn.promise();
				spawn._generator = generator;
				spawn._promiseFulfilled(void 0);
				return ret$1;
			};
		};
		Promise$1.coroutine.addYieldHandler = function(fn) {
			if (typeof fn !== "function") throw new TypeError$1("expecting a function but got " + util$4.classString(fn));
			yieldHandlers.push(fn);
		};
		Promise$1.spawn = function(generatorFunction) {
			debug.deprecated("Promise.spawn()", "Promise.coroutine()");
			if (typeof generatorFunction !== "function") return apiRejection("generatorFunction must be a function\n\n    See http://goo.gl/MqrFmX\n");
			var spawn = new PromiseSpawn(generatorFunction, this);
			var ret$1 = spawn.promise();
			spawn._run(Promise$1.spawn);
			return ret$1;
		};
	};
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/nodeify.js
var require_nodeify = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/nodeify.js": ((exports, module) => {
	module.exports = function(Promise$1) {
		var util$4 = require_util();
		var async = Promise$1._async;
		var tryCatch$1 = util$4.tryCatch;
		var errorObj$1 = util$4.errorObj;
		function spreadAdapter(val, nodeback) {
			var promise = this;
			if (!util$4.isArray(val)) return successAdapter.call(promise, val, nodeback);
			var ret$1 = tryCatch$1(nodeback).apply(promise._boundValue(), [null].concat(val));
			if (ret$1 === errorObj$1) async.throwLater(ret$1.e);
		}
		function successAdapter(val, nodeback) {
			var receiver = this._boundValue();
			var ret$1 = val === void 0 ? tryCatch$1(nodeback).call(receiver, null) : tryCatch$1(nodeback).call(receiver, null, val);
			if (ret$1 === errorObj$1) async.throwLater(ret$1.e);
		}
		function errorAdapter(reason, nodeback) {
			var promise = this;
			if (!reason) {
				var newReason = /* @__PURE__ */ new Error(reason + "");
				newReason.cause = reason;
				reason = newReason;
			}
			var ret$1 = tryCatch$1(nodeback).call(promise._boundValue(), reason);
			if (ret$1 === errorObj$1) async.throwLater(ret$1.e);
		}
		Promise$1.prototype.asCallback = Promise$1.prototype.nodeify = function(nodeback, options) {
			if (typeof nodeback == "function") {
				var adapter = successAdapter;
				if (options !== void 0 && Object(options).spread) adapter = spreadAdapter;
				this._then(adapter, errorAdapter, void 0, this, nodeback);
			}
			return this;
		};
	};
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/promisify.js
var require_promisify = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/promisify.js": ((exports, module) => {
	module.exports = function(Promise$1, INTERNAL) {
		var THIS = {};
		var util$4 = require_util();
		var nodebackForPromise$1 = require_nodeback();
		var withAppended$1 = util$4.withAppended;
		var maybeWrapAsError$2 = util$4.maybeWrapAsError;
		var canEvaluate$1 = util$4.canEvaluate;
		var TypeError$1 = require_errors().TypeError;
		var defaultSuffix = "Async";
		var defaultPromisified = { __isPromisified__: true };
		var noCopyPropsPattern = /* @__PURE__ */ new RegExp("^(?:" + [
			"arity",
			"length",
			"name",
			"arguments",
			"caller",
			"callee",
			"prototype",
			"__isPromisified__"
		].join("|") + ")$");
		var defaultFilter = function(name) {
			return util$4.isIdentifier(name) && name.charAt(0) !== "_" && name !== "constructor";
		};
		function propsFilter(key) {
			return !noCopyPropsPattern.test(key);
		}
		function isPromisified(fn) {
			try {
				return fn.__isPromisified__ === true;
			} catch (e) {
				return false;
			}
		}
		function hasPromisified(obj, key, suffix) {
			var val = util$4.getDataPropertyOrDefault(obj, key + suffix, defaultPromisified);
			return val ? isPromisified(val) : false;
		}
		function checkValid(ret$1, suffix, suffixRegexp) {
			for (var i$1 = 0; i$1 < ret$1.length; i$1 += 2) {
				var key = ret$1[i$1];
				if (suffixRegexp.test(key)) {
					var keyWithoutAsyncSuffix = key.replace(suffixRegexp, "");
					for (var j = 0; j < ret$1.length; j += 2) if (ret$1[j] === keyWithoutAsyncSuffix) throw new TypeError$1("Cannot promisify an API that has normal methods with '%s'-suffix\n\n    See http://goo.gl/MqrFmX\n".replace("%s", suffix));
				}
			}
		}
		function promisifiableMethods(obj, suffix, suffixRegexp, filter) {
			var keys = util$4.inheritedDataKeys(obj);
			var ret$1 = [];
			for (var i$1 = 0; i$1 < keys.length; ++i$1) {
				var key = keys[i$1];
				var value = obj[key];
				var passesDefaultFilter = filter === defaultFilter ? true : defaultFilter(key, value, obj);
				if (typeof value === "function" && !isPromisified(value) && !hasPromisified(obj, key, suffix) && filter(key, value, obj, passesDefaultFilter)) ret$1.push(key, value);
			}
			checkValid(ret$1, suffix, suffixRegexp);
			return ret$1;
		}
		var escapeIdentRegex = function(str$1) {
			return str$1.replace(/([$])/, "\\$");
		};
		var makeNodePromisifiedEval;
		var switchCaseArgumentOrder = function(likelyArgumentCount) {
			var ret$1 = [likelyArgumentCount];
			var min = Math.max(0, likelyArgumentCount - 1 - 3);
			for (var i$1 = likelyArgumentCount - 1; i$1 >= min; --i$1) ret$1.push(i$1);
			for (var i$1 = likelyArgumentCount + 1; i$1 <= 3; ++i$1) ret$1.push(i$1);
			return ret$1;
		};
		var argumentSequence = function(argumentCount) {
			return util$4.filledRange(argumentCount, "_arg", "");
		};
		var parameterDeclaration = function(parameterCount$1) {
			return util$4.filledRange(Math.max(parameterCount$1, 3), "_arg", "");
		};
		var parameterCount = function(fn) {
			if (typeof fn.length === "number") return Math.max(Math.min(fn.length, 1024), 0);
			return 0;
		};
		makeNodePromisifiedEval = function(callback, receiver, originalName, fn, _, multiArgs) {
			var newParameterCount = Math.max(0, parameterCount(fn) - 1);
			var argumentOrder = switchCaseArgumentOrder(newParameterCount);
			var shouldProxyThis = typeof callback === "string" || receiver === THIS;
			function generateCallForArgumentCount(count) {
				var args = argumentSequence(count).join(", ");
				var comma = count > 0 ? ", " : "";
				var ret$1;
				if (shouldProxyThis) ret$1 = "ret = callback.call(this, {{args}}, nodeback); break;\n";
				else ret$1 = receiver === void 0 ? "ret = callback({{args}}, nodeback); break;\n" : "ret = callback.call(receiver, {{args}}, nodeback); break;\n";
				return ret$1.replace("{{args}}", args).replace(", ", comma);
			}
			function generateArgumentSwitchCase() {
				var ret$1 = "";
				for (var i$1 = 0; i$1 < argumentOrder.length; ++i$1) ret$1 += "case " + argumentOrder[i$1] + ":" + generateCallForArgumentCount(argumentOrder[i$1]);
				ret$1 += "                                                             \n        default:                                                             \n            var args = new Array(len + 1);                                   \n            var i = 0;                                                       \n            for (var i = 0; i < len; ++i) {                                  \n               args[i] = arguments[i];                                       \n            }                                                                \n            args[i] = nodeback;                                              \n            [CodeForCall]                                                    \n            break;                                                           \n        ".replace("[CodeForCall]", shouldProxyThis ? "ret = callback.apply(this, args);\n" : "ret = callback.apply(receiver, args);\n");
				return ret$1;
			}
			var getFunctionCode = typeof callback === "string" ? "this != null ? this['" + callback + "'] : fn" : "fn";
			var body = "'use strict';                                                \n        var ret = function (Parameters) {                                    \n            'use strict';                                                    \n            var len = arguments.length;                                      \n            var promise = new Promise(INTERNAL);                             \n            promise._captureStackTrace();                                    \n            var nodeback = nodebackForPromise(promise, " + multiArgs + ");   \n            var ret;                                                         \n            var callback = tryCatch([GetFunctionCode]);                      \n            switch(len) {                                                    \n                [CodeForSwitchCase]                                          \n            }                                                                \n            if (ret === errorObj) {                                          \n                promise._rejectCallback(maybeWrapAsError(ret.e), true, true);\n            }                                                                \n            if (!promise._isFateSealed()) promise._setAsyncGuaranteed();     \n            return promise;                                                  \n        };                                                                   \n        notEnumerableProp(ret, '__isPromisified__', true);                   \n        return ret;                                                          \n    ".replace("[CodeForSwitchCase]", generateArgumentSwitchCase()).replace("[GetFunctionCode]", getFunctionCode);
			body = body.replace("Parameters", parameterDeclaration(newParameterCount));
			return new Function("Promise", "fn", "receiver", "withAppended", "maybeWrapAsError", "nodebackForPromise", "tryCatch", "errorObj", "notEnumerableProp", "INTERNAL", body)(Promise$1, fn, receiver, withAppended$1, maybeWrapAsError$2, nodebackForPromise$1, util$4.tryCatch, util$4.errorObj, util$4.notEnumerableProp, INTERNAL);
		};
		function makeNodePromisifiedClosure(callback, receiver, _, fn, __, multiArgs) {
			var defaultThis = (function() {
				return this;
			})();
			var method = callback;
			if (typeof method === "string") callback = fn;
			function promisified() {
				var _receiver = receiver;
				if (receiver === THIS) _receiver = this;
				var promise = new Promise$1(INTERNAL);
				promise._captureStackTrace();
				var cb = typeof method === "string" && this !== defaultThis ? this[method] : callback;
				var fn$1 = nodebackForPromise$1(promise, multiArgs);
				try {
					cb.apply(_receiver, withAppended$1(arguments, fn$1));
				} catch (e) {
					promise._rejectCallback(maybeWrapAsError$2(e), true, true);
				}
				if (!promise._isFateSealed()) promise._setAsyncGuaranteed();
				return promise;
			}
			util$4.notEnumerableProp(promisified, "__isPromisified__", true);
			return promisified;
		}
		var makeNodePromisified = canEvaluate$1 ? makeNodePromisifiedEval : makeNodePromisifiedClosure;
		function promisifyAll(obj, suffix, filter, promisifier, multiArgs) {
			var methods$1 = promisifiableMethods(obj, suffix, /* @__PURE__ */ new RegExp(escapeIdentRegex(suffix) + "$"), filter);
			for (var i$1 = 0, len = methods$1.length; i$1 < len; i$1 += 2) {
				var key = methods$1[i$1];
				var fn = methods$1[i$1 + 1];
				var promisifiedKey = key + suffix;
				if (promisifier === makeNodePromisified) obj[promisifiedKey] = makeNodePromisified(key, THIS, key, fn, suffix, multiArgs);
				else {
					var promisified = promisifier(fn, function() {
						return makeNodePromisified(key, THIS, key, fn, suffix, multiArgs);
					});
					util$4.notEnumerableProp(promisified, "__isPromisified__", true);
					obj[promisifiedKey] = promisified;
				}
			}
			util$4.toFastProperties(obj);
			return obj;
		}
		function promisify(callback, receiver, multiArgs) {
			return makeNodePromisified(callback, receiver, void 0, callback, null, multiArgs);
		}
		Promise$1.promisify = function(fn, options) {
			if (typeof fn !== "function") throw new TypeError$1("expecting a function but got " + util$4.classString(fn));
			if (isPromisified(fn)) return fn;
			options = Object(options);
			var ret$1 = promisify(fn, options.context === void 0 ? THIS : options.context, !!options.multiArgs);
			util$4.copyDescriptors(fn, ret$1, propsFilter);
			return ret$1;
		};
		Promise$1.promisifyAll = function(target, options) {
			if (typeof target !== "function" && typeof target !== "object") throw new TypeError$1("the target of promisifyAll must be an object or a function\n\n    See http://goo.gl/MqrFmX\n");
			options = Object(options);
			var multiArgs = !!options.multiArgs;
			var suffix = options.suffix;
			if (typeof suffix !== "string") suffix = defaultSuffix;
			var filter = options.filter;
			if (typeof filter !== "function") filter = defaultFilter;
			var promisifier = options.promisifier;
			if (typeof promisifier !== "function") promisifier = makeNodePromisified;
			if (!util$4.isIdentifier(suffix)) throw new RangeError("suffix must be a valid identifier\n\n    See http://goo.gl/MqrFmX\n");
			var keys = util$4.inheritedDataKeys(target);
			for (var i$1 = 0; i$1 < keys.length; ++i$1) {
				var value = target[keys[i$1]];
				if (keys[i$1] !== "constructor" && util$4.isClass(value)) {
					promisifyAll(value.prototype, suffix, filter, promisifier, multiArgs);
					promisifyAll(value, suffix, filter, promisifier, multiArgs);
				}
			}
			return promisifyAll(target, suffix, filter, promisifier, multiArgs);
		};
	};
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/props.js
var require_props = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/props.js": ((exports, module) => {
	module.exports = function(Promise$1, PromiseArray, tryConvertToPromise, apiRejection) {
		var util$4 = require_util();
		var isObject$1 = util$4.isObject;
		var es5$3 = require_es5();
		var Es6Map;
		if (typeof Map === "function") Es6Map = Map;
		var mapToEntries = (function() {
			var index = 0;
			var size = 0;
			function extractEntry(value, key) {
				this[index] = value;
				this[index + size] = key;
				index++;
			}
			return function mapToEntries$1(map) {
				size = map.size;
				index = 0;
				var ret$1 = new Array(map.size * 2);
				map.forEach(extractEntry, ret$1);
				return ret$1;
			};
		})();
		var entriesToMap = function(entries) {
			var ret$1 = new Es6Map();
			var length = entries.length / 2 | 0;
			for (var i$1 = 0; i$1 < length; ++i$1) {
				var key = entries[length + i$1];
				var value = entries[i$1];
				ret$1.set(key, value);
			}
			return ret$1;
		};
		function PropertiesPromiseArray(obj) {
			var isMap = false;
			var entries;
			if (Es6Map !== void 0 && obj instanceof Es6Map) {
				entries = mapToEntries(obj);
				isMap = true;
			} else {
				var keys = es5$3.keys(obj);
				var len = keys.length;
				entries = new Array(len * 2);
				for (var i$1 = 0; i$1 < len; ++i$1) {
					var key = keys[i$1];
					entries[i$1] = obj[key];
					entries[i$1 + len] = key;
				}
			}
			this.constructor$(entries);
			this._isMap = isMap;
			this._init$(void 0, -3);
		}
		util$4.inherits(PropertiesPromiseArray, PromiseArray);
		PropertiesPromiseArray.prototype._init = function() {};
		PropertiesPromiseArray.prototype._promiseFulfilled = function(value, index) {
			this._values[index] = value;
			if (++this._totalResolved >= this._length) {
				var val;
				if (this._isMap) val = entriesToMap(this._values);
				else {
					val = {};
					var keyOffset = this.length();
					for (var i$1 = 0, len = this.length(); i$1 < len; ++i$1) val[this._values[i$1 + keyOffset]] = this._values[i$1];
				}
				this._resolve(val);
				return true;
			}
			return false;
		};
		PropertiesPromiseArray.prototype.shouldCopyValues = function() {
			return false;
		};
		PropertiesPromiseArray.prototype.getActualLength = function(len) {
			return len >> 1;
		};
		function props(promises) {
			var ret$1;
			var castValue = tryConvertToPromise(promises);
			if (!isObject$1(castValue)) return apiRejection("cannot await properties of a non-object\n\n    See http://goo.gl/MqrFmX\n");
			else if (castValue instanceof Promise$1) ret$1 = castValue._then(Promise$1.props, void 0, void 0, void 0, void 0);
			else ret$1 = new PropertiesPromiseArray(castValue).promise();
			if (castValue instanceof Promise$1) ret$1._propagateFrom(castValue, 2);
			return ret$1;
		}
		Promise$1.prototype.props = function() {
			return props(this);
		};
		Promise$1.props = function(promises) {
			return props(promises);
		};
	};
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/race.js
var require_race = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/race.js": ((exports, module) => {
	module.exports = function(Promise$1, INTERNAL, tryConvertToPromise, apiRejection) {
		var util$4 = require_util();
		var raceLater = function(promise) {
			return promise.then(function(array) {
				return race(array, promise);
			});
		};
		function race(promises, parent) {
			var maybePromise = tryConvertToPromise(promises);
			if (maybePromise instanceof Promise$1) return raceLater(maybePromise);
			else {
				promises = util$4.asArray(promises);
				if (promises === null) return apiRejection("expecting an array or an iterable object but got " + util$4.classString(promises));
			}
			var ret$1 = new Promise$1(INTERNAL);
			if (parent !== void 0) ret$1._propagateFrom(parent, 3);
			var fulfill = ret$1._fulfill;
			var reject = ret$1._reject;
			for (var i$1 = 0, len = promises.length; i$1 < len; ++i$1) {
				var val = promises[i$1];
				if (val === void 0 && !(i$1 in promises)) continue;
				Promise$1.cast(val)._then(fulfill, reject, void 0, ret$1, null);
			}
			return ret$1;
		}
		Promise$1.race = function(promises) {
			return race(promises, void 0);
		};
		Promise$1.prototype.race = function() {
			return race(this, void 0);
		};
	};
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/reduce.js
var require_reduce = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/reduce.js": ((exports, module) => {
	module.exports = function(Promise$1, PromiseArray, apiRejection, tryConvertToPromise, INTERNAL, debug) {
		var getDomain = Promise$1._getDomain;
		var util$4 = require_util();
		var tryCatch$1 = util$4.tryCatch;
		function ReductionPromiseArray(promises, fn, initialValue, _each) {
			this.constructor$(promises);
			var domain = getDomain();
			this._fn = domain === null ? fn : util$4.domainBind(domain, fn);
			if (initialValue !== void 0) {
				initialValue = Promise$1.resolve(initialValue);
				initialValue._attachCancellationCallback(this);
			}
			this._initialValue = initialValue;
			this._currentCancellable = null;
			if (_each === INTERNAL) this._eachValues = Array(this._length);
			else if (_each === 0) this._eachValues = null;
			else this._eachValues = void 0;
			this._promise._captureStackTrace();
			this._init$(void 0, -5);
		}
		util$4.inherits(ReductionPromiseArray, PromiseArray);
		ReductionPromiseArray.prototype._gotAccum = function(accum) {
			if (this._eachValues !== void 0 && this._eachValues !== null && accum !== INTERNAL) this._eachValues.push(accum);
		};
		ReductionPromiseArray.prototype._eachComplete = function(value) {
			if (this._eachValues !== null) this._eachValues.push(value);
			return this._eachValues;
		};
		ReductionPromiseArray.prototype._init = function() {};
		ReductionPromiseArray.prototype._resolveEmptyArray = function() {
			this._resolve(this._eachValues !== void 0 ? this._eachValues : this._initialValue);
		};
		ReductionPromiseArray.prototype.shouldCopyValues = function() {
			return false;
		};
		ReductionPromiseArray.prototype._resolve = function(value) {
			this._promise._resolveCallback(value);
			this._values = null;
		};
		ReductionPromiseArray.prototype._resultCancelled = function(sender) {
			if (sender === this._initialValue) return this._cancel();
			if (this._isResolved()) return;
			this._resultCancelled$();
			if (this._currentCancellable instanceof Promise$1) this._currentCancellable.cancel();
			if (this._initialValue instanceof Promise$1) this._initialValue.cancel();
		};
		ReductionPromiseArray.prototype._iterate = function(values) {
			this._values = values;
			var value;
			var i$1;
			var length = values.length;
			if (this._initialValue !== void 0) {
				value = this._initialValue;
				i$1 = 0;
			} else {
				value = Promise$1.resolve(values[0]);
				i$1 = 1;
			}
			this._currentCancellable = value;
			if (!value.isRejected()) for (; i$1 < length; ++i$1) {
				var ctx = {
					accum: null,
					value: values[i$1],
					index: i$1,
					length,
					array: this
				};
				value = value._then(gotAccum, void 0, void 0, ctx, void 0);
			}
			if (this._eachValues !== void 0) value = value._then(this._eachComplete, void 0, void 0, this, void 0);
			value._then(completed, completed, void 0, value, this);
		};
		Promise$1.prototype.reduce = function(fn, initialValue) {
			return reduce(this, fn, initialValue, null);
		};
		Promise$1.reduce = function(promises, fn, initialValue, _each) {
			return reduce(promises, fn, initialValue, _each);
		};
		function completed(valueOrReason, array) {
			if (this.isFulfilled()) array._resolve(valueOrReason);
			else array._reject(valueOrReason);
		}
		function reduce(promises, fn, initialValue, _each) {
			if (typeof fn !== "function") return apiRejection("expecting a function but got " + util$4.classString(fn));
			return new ReductionPromiseArray(promises, fn, initialValue, _each).promise();
		}
		function gotAccum(accum) {
			this.accum = accum;
			this.array._gotAccum(accum);
			var value = tryConvertToPromise(this.value, this.array._promise);
			if (value instanceof Promise$1) {
				this.array._currentCancellable = value;
				return value._then(gotValue, void 0, void 0, this, void 0);
			} else return gotValue.call(this, value);
		}
		function gotValue(value) {
			var array = this.array;
			var promise = array._promise;
			var fn = tryCatch$1(array._fn);
			promise._pushContext();
			var ret$1;
			if (array._eachValues !== void 0) ret$1 = fn.call(promise._boundValue(), value, this.index, this.length);
			else ret$1 = fn.call(promise._boundValue(), this.accum, value, this.index, this.length);
			if (ret$1 instanceof Promise$1) array._currentCancellable = ret$1;
			var promiseCreated = promise._popContext();
			debug.checkForgottenReturns(ret$1, promiseCreated, array._eachValues !== void 0 ? "Promise.each" : "Promise.reduce", promise);
			return ret$1;
		}
	};
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/settle.js
var require_settle = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/settle.js": ((exports, module) => {
	module.exports = function(Promise$1, PromiseArray, debug) {
		var PromiseInspection = Promise$1.PromiseInspection;
		var util$4 = require_util();
		function SettledPromiseArray(values) {
			this.constructor$(values);
		}
		util$4.inherits(SettledPromiseArray, PromiseArray);
		SettledPromiseArray.prototype._promiseResolved = function(index, inspection) {
			this._values[index] = inspection;
			if (++this._totalResolved >= this._length) {
				this._resolve(this._values);
				return true;
			}
			return false;
		};
		SettledPromiseArray.prototype._promiseFulfilled = function(value, index) {
			var ret$1 = new PromiseInspection();
			ret$1._bitField = 33554432;
			ret$1._settledValueField = value;
			return this._promiseResolved(index, ret$1);
		};
		SettledPromiseArray.prototype._promiseRejected = function(reason, index) {
			var ret$1 = new PromiseInspection();
			ret$1._bitField = 16777216;
			ret$1._settledValueField = reason;
			return this._promiseResolved(index, ret$1);
		};
		Promise$1.settle = function(promises) {
			debug.deprecated(".settle()", ".reflect()");
			return new SettledPromiseArray(promises).promise();
		};
		Promise$1.prototype.settle = function() {
			return Promise$1.settle(this);
		};
	};
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/some.js
var require_some = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/some.js": ((exports, module) => {
	module.exports = function(Promise$1, PromiseArray, apiRejection) {
		var util$4 = require_util();
		var RangeError$1 = require_errors().RangeError;
		var AggregateError$1 = require_errors().AggregateError;
		var isArray = util$4.isArray;
		var CANCELLATION = {};
		function SomePromiseArray(values) {
			this.constructor$(values);
			this._howMany = 0;
			this._unwrap = false;
			this._initialized = false;
		}
		util$4.inherits(SomePromiseArray, PromiseArray);
		SomePromiseArray.prototype._init = function() {
			if (!this._initialized) return;
			if (this._howMany === 0) {
				this._resolve([]);
				return;
			}
			this._init$(void 0, -5);
			var isArrayResolved = isArray(this._values);
			if (!this._isResolved() && isArrayResolved && this._howMany > this._canPossiblyFulfill()) this._reject(this._getRangeError(this.length()));
		};
		SomePromiseArray.prototype.init = function() {
			this._initialized = true;
			this._init();
		};
		SomePromiseArray.prototype.setUnwrap = function() {
			this._unwrap = true;
		};
		SomePromiseArray.prototype.howMany = function() {
			return this._howMany;
		};
		SomePromiseArray.prototype.setHowMany = function(count) {
			this._howMany = count;
		};
		SomePromiseArray.prototype._promiseFulfilled = function(value) {
			this._addFulfilled(value);
			if (this._fulfilled() === this.howMany()) {
				this._values.length = this.howMany();
				if (this.howMany() === 1 && this._unwrap) this._resolve(this._values[0]);
				else this._resolve(this._values);
				return true;
			}
			return false;
		};
		SomePromiseArray.prototype._promiseRejected = function(reason) {
			this._addRejected(reason);
			return this._checkOutcome();
		};
		SomePromiseArray.prototype._promiseCancelled = function() {
			if (this._values instanceof Promise$1 || this._values == null) return this._cancel();
			this._addRejected(CANCELLATION);
			return this._checkOutcome();
		};
		SomePromiseArray.prototype._checkOutcome = function() {
			if (this.howMany() > this._canPossiblyFulfill()) {
				var e = new AggregateError$1();
				for (var i$1 = this.length(); i$1 < this._values.length; ++i$1) if (this._values[i$1] !== CANCELLATION) e.push(this._values[i$1]);
				if (e.length > 0) this._reject(e);
				else this._cancel();
				return true;
			}
			return false;
		};
		SomePromiseArray.prototype._fulfilled = function() {
			return this._totalResolved;
		};
		SomePromiseArray.prototype._rejected = function() {
			return this._values.length - this.length();
		};
		SomePromiseArray.prototype._addRejected = function(reason) {
			this._values.push(reason);
		};
		SomePromiseArray.prototype._addFulfilled = function(value) {
			this._values[this._totalResolved++] = value;
		};
		SomePromiseArray.prototype._canPossiblyFulfill = function() {
			return this.length() - this._rejected();
		};
		SomePromiseArray.prototype._getRangeError = function(count) {
			return new RangeError$1("Input array must contain at least " + this._howMany + " items but contains only " + count + " items");
		};
		SomePromiseArray.prototype._resolveEmptyArray = function() {
			this._reject(this._getRangeError(0));
		};
		function some(promises, howMany) {
			if ((howMany | 0) !== howMany || howMany < 0) return apiRejection("expecting a positive integer\n\n    See http://goo.gl/MqrFmX\n");
			var ret$1 = new SomePromiseArray(promises);
			var promise = ret$1.promise();
			ret$1.setHowMany(howMany);
			ret$1.init();
			return promise;
		}
		Promise$1.some = function(promises, howMany) {
			return some(promises, howMany);
		};
		Promise$1.prototype.some = function(howMany) {
			return some(this, howMany);
		};
		Promise$1._SomePromiseArray = SomePromiseArray;
	};
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/filter.js
var require_filter = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/filter.js": ((exports, module) => {
	module.exports = function(Promise$1, INTERNAL) {
		var PromiseMap = Promise$1.map;
		Promise$1.prototype.filter = function(fn, options) {
			return PromiseMap(this, fn, options, INTERNAL);
		};
		Promise$1.filter = function(promises, fn, options) {
			return PromiseMap(promises, fn, options, INTERNAL);
		};
	};
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/each.js
var require_each = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/each.js": ((exports, module) => {
	module.exports = function(Promise$1, INTERNAL) {
		var PromiseReduce = Promise$1.reduce;
		var PromiseAll = Promise$1.all;
		function promiseAllThis() {
			return PromiseAll(this);
		}
		function PromiseMapSeries(promises, fn) {
			return PromiseReduce(promises, fn, INTERNAL, INTERNAL);
		}
		Promise$1.prototype.each = function(fn) {
			return PromiseReduce(this, fn, INTERNAL, 0)._then(promiseAllThis, void 0, void 0, this, void 0);
		};
		Promise$1.prototype.mapSeries = function(fn) {
			return PromiseReduce(this, fn, INTERNAL, INTERNAL);
		};
		Promise$1.each = function(promises, fn) {
			return PromiseReduce(promises, fn, INTERNAL, 0)._then(promiseAllThis, void 0, void 0, promises, void 0);
		};
		Promise$1.mapSeries = PromiseMapSeries;
	};
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/any.js
var require_any = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/any.js": ((exports, module) => {
	module.exports = function(Promise$1) {
		var SomePromiseArray = Promise$1._SomePromiseArray;
		function any(promises) {
			var ret$1 = new SomePromiseArray(promises);
			var promise = ret$1.promise();
			ret$1.setHowMany(1);
			ret$1.setUnwrap();
			ret$1.init();
			return promise;
		}
		Promise$1.any = function(promises) {
			return any(promises);
		};
		Promise$1.prototype.any = function() {
			return any(this);
		};
	};
}) });

//#endregion
//#region node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/promise.js
var require_promise = /* @__PURE__ */ __commonJS({ "node_modules/.pnpm/bluebird@3.4.7/node_modules/bluebird/js/release/promise.js": ((exports, module) => {
	module.exports = function() {
		var makeSelfResolutionError = function() {
			return new TypeError$1("circular promise resolution chain\n\n    See http://goo.gl/MqrFmX\n");
		};
		var reflectHandler = function() {
			return new Promise$1.PromiseInspection(this._target());
		};
		var apiRejection = function(msg) {
			return Promise$1.reject(new TypeError$1(msg));
		};
		function Proxyable() {}
		var UNDEFINED_BINDING = {};
		var util$4 = require_util();
		var getDomain;
		if (util$4.isNode) getDomain = function() {
			var ret$1 = process.domain;
			if (ret$1 === void 0) ret$1 = null;
			return ret$1;
		};
		else getDomain = function() {
			return null;
		};
		util$4.notEnumerableProp(Promise$1, "_getDomain", getDomain);
		var es5$3 = require_es5();
		var Async$1 = require_async();
		var async = new Async$1();
		es5$3.defineProperty(Promise$1, "_async", { value: async });
		var errors = require_errors();
		var TypeError$1 = Promise$1.TypeError = errors.TypeError;
		Promise$1.RangeError = errors.RangeError;
		var CancellationError$1 = Promise$1.CancellationError = errors.CancellationError;
		Promise$1.TimeoutError = errors.TimeoutError;
		Promise$1.OperationalError = errors.OperationalError;
		Promise$1.RejectionError = errors.OperationalError;
		Promise$1.AggregateError = errors.AggregateError;
		var INTERNAL = function() {};
		var APPLY = {};
		var NEXT_FILTER = {};
		var tryConvertToPromise = require_thenables()(Promise$1, INTERNAL);
		var PromiseArray = require_promise_array()(Promise$1, INTERNAL, tryConvertToPromise, apiRejection, Proxyable);
		var Context = require_context()(Promise$1);
		var createContext = Context.create;
		var debug = require_debuggability()(Promise$1, Context);
		debug.CapturedTrace;
		var PassThroughHandlerContext = require_finally()(Promise$1, tryConvertToPromise);
		var catchFilter = require_catch_filter()(NEXT_FILTER);
		var nodebackForPromise$1 = require_nodeback();
		var errorObj$1 = util$4.errorObj;
		var tryCatch$1 = util$4.tryCatch;
		function check(self$1, executor) {
			if (typeof executor !== "function") throw new TypeError$1("expecting a function but got " + util$4.classString(executor));
			if (self$1.constructor !== Promise$1) throw new TypeError$1("the promise constructor cannot be invoked directly\n\n    See http://goo.gl/MqrFmX\n");
		}
		function Promise$1(executor) {
			this._bitField = 0;
			this._fulfillmentHandler0 = void 0;
			this._rejectionHandler0 = void 0;
			this._promise0 = void 0;
			this._receiver0 = void 0;
			if (executor !== INTERNAL) {
				check(this, executor);
				this._resolveFromExecutor(executor);
			}
			this._promiseCreated();
			this._fireEvent("promiseCreated", this);
		}
		Promise$1.prototype.toString = function() {
			return "[object Promise]";
		};
		Promise$1.prototype.caught = Promise$1.prototype["catch"] = function(fn) {
			var len = arguments.length;
			if (len > 1) {
				var catchInstances = new Array(len - 1), j = 0, i$1;
				for (i$1 = 0; i$1 < len - 1; ++i$1) {
					var item = arguments[i$1];
					if (util$4.isObject(item)) catchInstances[j++] = item;
					else return apiRejection("expecting an object but got A catch statement predicate " + util$4.classString(item));
				}
				catchInstances.length = j;
				fn = arguments[i$1];
				return this.then(void 0, catchFilter(catchInstances, fn, this));
			}
			return this.then(void 0, fn);
		};
		Promise$1.prototype.reflect = function() {
			return this._then(reflectHandler, reflectHandler, void 0, this, void 0);
		};
		Promise$1.prototype.then = function(didFulfill, didReject) {
			if (debug.warnings() && arguments.length > 0 && typeof didFulfill !== "function" && typeof didReject !== "function") {
				var msg = ".then() only accepts functions but was passed: " + util$4.classString(didFulfill);
				if (arguments.length > 1) msg += ", " + util$4.classString(didReject);
				this._warn(msg);
			}
			return this._then(didFulfill, didReject, void 0, void 0, void 0);
		};
		Promise$1.prototype.done = function(didFulfill, didReject) {
			this._then(didFulfill, didReject, void 0, void 0, void 0)._setIsFinal();
		};
		Promise$1.prototype.spread = function(fn) {
			if (typeof fn !== "function") return apiRejection("expecting a function but got " + util$4.classString(fn));
			return this.all()._then(fn, void 0, void 0, APPLY, void 0);
		};
		Promise$1.prototype.toJSON = function() {
			var ret$1 = {
				isFulfilled: false,
				isRejected: false,
				fulfillmentValue: void 0,
				rejectionReason: void 0
			};
			if (this.isFulfilled()) {
				ret$1.fulfillmentValue = this.value();
				ret$1.isFulfilled = true;
			} else if (this.isRejected()) {
				ret$1.rejectionReason = this.reason();
				ret$1.isRejected = true;
			}
			return ret$1;
		};
		Promise$1.prototype.all = function() {
			if (arguments.length > 0) this._warn(".all() was passed arguments but it does not take any");
			return new PromiseArray(this).promise();
		};
		Promise$1.prototype.error = function(fn) {
			return this.caught(util$4.originatesFromRejection, fn);
		};
		Promise$1.getNewLibraryCopy = module.exports;
		Promise$1.is = function(val) {
			return val instanceof Promise$1;
		};
		Promise$1.fromNode = Promise$1.fromCallback = function(fn) {
			var ret$1 = new Promise$1(INTERNAL);
			ret$1._captureStackTrace();
			var multiArgs = arguments.length > 1 ? !!Object(arguments[1]).multiArgs : false;
			var result = tryCatch$1(fn)(nodebackForPromise$1(ret$1, multiArgs));
			if (result === errorObj$1) ret$1._rejectCallback(result.e, true);
			if (!ret$1._isFateSealed()) ret$1._setAsyncGuaranteed();
			return ret$1;
		};
		Promise$1.all = function(promises) {
			return new PromiseArray(promises).promise();
		};
		Promise$1.cast = function(obj) {
			var ret$1 = tryConvertToPromise(obj);
			if (!(ret$1 instanceof Promise$1)) {
				ret$1 = new Promise$1(INTERNAL);
				ret$1._captureStackTrace();
				ret$1._setFulfilled();
				ret$1._rejectionHandler0 = obj;
			}
			return ret$1;
		};
		Promise$1.resolve = Promise$1.fulfilled = Promise$1.cast;
		Promise$1.reject = Promise$1.rejected = function(reason) {
			var ret$1 = new Promise$1(INTERNAL);
			ret$1._captureStackTrace();
			ret$1._rejectCallback(reason, true);
			return ret$1;
		};
		Promise$1.setScheduler = function(fn) {
			if (typeof fn !== "function") throw new TypeError$1("expecting a function but got " + util$4.classString(fn));
			return async.setScheduler(fn);
		};
		Promise$1.prototype._then = function(didFulfill, didReject, _, receiver, internalData) {
			var haveInternalData = internalData !== void 0;
			var promise = haveInternalData ? internalData : new Promise$1(INTERNAL);
			var target = this._target();
			var bitField = target._bitField;
			if (!haveInternalData) {
				promise._propagateFrom(this, 3);
				promise._captureStackTrace();
				if (receiver === void 0 && (this._bitField & 2097152) !== 0) if (!((bitField & 50397184) === 0)) receiver = this._boundValue();
				else receiver = target === this ? void 0 : this._boundTo;
				this._fireEvent("promiseChained", this, promise);
			}
			var domain = getDomain();
			if (!((bitField & 50397184) === 0)) {
				var handler, value, settler = target._settlePromiseCtx;
				if ((bitField & 33554432) !== 0) {
					value = target._rejectionHandler0;
					handler = didFulfill;
				} else if ((bitField & 16777216) !== 0) {
					value = target._fulfillmentHandler0;
					handler = didReject;
					target._unsetRejectionIsUnhandled();
				} else {
					settler = target._settlePromiseLateCancellationObserver;
					value = new CancellationError$1("late cancellation observer");
					target._attachExtraTrace(value);
					handler = didReject;
				}
				async.invoke(settler, target, {
					handler: domain === null ? handler : typeof handler === "function" && util$4.domainBind(domain, handler),
					promise,
					receiver,
					value
				});
			} else target._addCallbacks(didFulfill, didReject, promise, receiver, domain);
			return promise;
		};
		Promise$1.prototype._length = function() {
			return this._bitField & 65535;
		};
		Promise$1.prototype._isFateSealed = function() {
			return (this._bitField & 117506048) !== 0;
		};
		Promise$1.prototype._isFollowing = function() {
			return (this._bitField & 67108864) === 67108864;
		};
		Promise$1.prototype._setLength = function(len) {
			this._bitField = this._bitField & -65536 | len & 65535;
		};
		Promise$1.prototype._setFulfilled = function() {
			this._bitField = this._bitField | 33554432;
			this._fireEvent("promiseFulfilled", this);
		};
		Promise$1.prototype._setRejected = function() {
			this._bitField = this._bitField | 16777216;
			this._fireEvent("promiseRejected", this);
		};
		Promise$1.prototype._setFollowing = function() {
			this._bitField = this._bitField | 67108864;
			this._fireEvent("promiseResolved", this);
		};
		Promise$1.prototype._setIsFinal = function() {
			this._bitField = this._bitField | 4194304;
		};
		Promise$1.prototype._isFinal = function() {
			return (this._bitField & 4194304) > 0;
		};
		Promise$1.prototype._unsetCancelled = function() {
			this._bitField = this._bitField & -65537;
		};
		Promise$1.prototype._setCancelled = function() {
			this._bitField = this._bitField | 65536;
			this._fireEvent("promiseCancelled", this);
		};
		Promise$1.prototype._setWillBeCancelled = function() {
			this._bitField = this._bitField | 8388608;
		};
		Promise$1.prototype._setAsyncGuaranteed = function() {
			if (async.hasCustomScheduler()) return;
			this._bitField = this._bitField | 134217728;
		};
		Promise$1.prototype._receiverAt = function(index) {
			var ret$1 = index === 0 ? this._receiver0 : this[index * 4 - 4 + 3];
			if (ret$1 === UNDEFINED_BINDING) return;
			else if (ret$1 === void 0 && this._isBound()) return this._boundValue();
			return ret$1;
		};
		Promise$1.prototype._promiseAt = function(index) {
			return this[index * 4 - 4 + 2];
		};
		Promise$1.prototype._fulfillmentHandlerAt = function(index) {
			return this[index * 4 - 4 + 0];
		};
		Promise$1.prototype._rejectionHandlerAt = function(index) {
			return this[index * 4 - 4 + 1];
		};
		Promise$1.prototype._boundValue = function() {};
		Promise$1.prototype._migrateCallback0 = function(follower) {
			follower._bitField;
			var fulfill = follower._fulfillmentHandler0;
			var reject = follower._rejectionHandler0;
			var promise = follower._promise0;
			var receiver = follower._receiverAt(0);
			if (receiver === void 0) receiver = UNDEFINED_BINDING;
			this._addCallbacks(fulfill, reject, promise, receiver, null);
		};
		Promise$1.prototype._migrateCallbackAt = function(follower, index) {
			var fulfill = follower._fulfillmentHandlerAt(index);
			var reject = follower._rejectionHandlerAt(index);
			var promise = follower._promiseAt(index);
			var receiver = follower._receiverAt(index);
			if (receiver === void 0) receiver = UNDEFINED_BINDING;
			this._addCallbacks(fulfill, reject, promise, receiver, null);
		};
		Promise$1.prototype._addCallbacks = function(fulfill, reject, promise, receiver, domain) {
			var index = this._length();
			if (index >= 65531) {
				index = 0;
				this._setLength(0);
			}
			if (index === 0) {
				this._promise0 = promise;
				this._receiver0 = receiver;
				if (typeof fulfill === "function") this._fulfillmentHandler0 = domain === null ? fulfill : util$4.domainBind(domain, fulfill);
				if (typeof reject === "function") this._rejectionHandler0 = domain === null ? reject : util$4.domainBind(domain, reject);
			} else {
				var base = index * 4 - 4;
				this[base + 2] = promise;
				this[base + 3] = receiver;
				if (typeof fulfill === "function") this[base + 0] = domain === null ? fulfill : util$4.domainBind(domain, fulfill);
				if (typeof reject === "function") this[base + 1] = domain === null ? reject : util$4.domainBind(domain, reject);
			}
			this._setLength(index + 1);
			return index;
		};
		Promise$1.prototype._proxy = function(proxyable, arg) {
			this._addCallbacks(void 0, void 0, arg, proxyable, null);
		};
		Promise$1.prototype._resolveCallback = function(value, shouldBind) {
			if ((this._bitField & 117506048) !== 0) return;
			if (value === this) return this._rejectCallback(makeSelfResolutionError(), false);
			var maybePromise = tryConvertToPromise(value, this);
			if (!(maybePromise instanceof Promise$1)) return this._fulfill(value);
			if (shouldBind) this._propagateFrom(maybePromise, 2);
			var promise = maybePromise._target();
			if (promise === this) {
				this._reject(makeSelfResolutionError());
				return;
			}
			var bitField = promise._bitField;
			if ((bitField & 50397184) === 0) {
				var len = this._length();
				if (len > 0) promise._migrateCallback0(this);
				for (var i$1 = 1; i$1 < len; ++i$1) promise._migrateCallbackAt(this, i$1);
				this._setFollowing();
				this._setLength(0);
				this._setFollowee(promise);
			} else if ((bitField & 33554432) !== 0) this._fulfill(promise._value());
			else if ((bitField & 16777216) !== 0) this._reject(promise._reason());
			else {
				var reason = new CancellationError$1("late cancellation observer");
				promise._attachExtraTrace(reason);
				this._reject(reason);
			}
		};
		Promise$1.prototype._rejectCallback = function(reason, synchronous, ignoreNonErrorWarnings) {
			var trace = util$4.ensureErrorObject(reason);
			var hasStack = trace === reason;
			if (!hasStack && !ignoreNonErrorWarnings && debug.warnings()) {
				var message = "a promise was rejected with a non-error: " + util$4.classString(reason);
				this._warn(message, true);
			}
			this._attachExtraTrace(trace, synchronous ? hasStack : false);
			this._reject(reason);
		};
		Promise$1.prototype._resolveFromExecutor = function(executor) {
			var promise = this;
			this._captureStackTrace();
			this._pushContext();
			var synchronous = true;
			var r = this._execute(executor, function(value) {
				promise._resolveCallback(value);
			}, function(reason) {
				promise._rejectCallback(reason, synchronous);
			});
			synchronous = false;
			this._popContext();
			if (r !== void 0) promise._rejectCallback(r, true);
		};
		Promise$1.prototype._settlePromiseFromHandler = function(handler, receiver, value, promise) {
			var bitField = promise._bitField;
			if ((bitField & 65536) !== 0) return;
			promise._pushContext();
			var x;
			if (receiver === APPLY) if (!value || typeof value.length !== "number") {
				x = errorObj$1;
				x.e = new TypeError$1("cannot .spread() a non-array: " + util$4.classString(value));
			} else x = tryCatch$1(handler).apply(this._boundValue(), value);
			else x = tryCatch$1(handler).call(receiver, value);
			var promiseCreated = promise._popContext();
			bitField = promise._bitField;
			if ((bitField & 65536) !== 0) return;
			if (x === NEXT_FILTER) promise._reject(value);
			else if (x === errorObj$1) promise._rejectCallback(x.e, false);
			else {
				debug.checkForgottenReturns(x, promiseCreated, "", promise, this);
				promise._resolveCallback(x);
			}
		};
		Promise$1.prototype._target = function() {
			var ret$1 = this;
			while (ret$1._isFollowing()) ret$1 = ret$1._followee();
			return ret$1;
		};
		Promise$1.prototype._followee = function() {
			return this._rejectionHandler0;
		};
		Promise$1.prototype._setFollowee = function(promise) {
			this._rejectionHandler0 = promise;
		};
		Promise$1.prototype._settlePromise = function(promise, handler, receiver, value) {
			var isPromise = promise instanceof Promise$1;
			var bitField = this._bitField;
			var asyncGuaranteed = (bitField & 134217728) !== 0;
			if ((bitField & 65536) !== 0) {
				if (isPromise) promise._invokeInternalOnCancel();
				if (receiver instanceof PassThroughHandlerContext && receiver.isFinallyHandler()) {
					receiver.cancelPromise = promise;
					if (tryCatch$1(handler).call(receiver, value) === errorObj$1) promise._reject(errorObj$1.e);
				} else if (handler === reflectHandler) promise._fulfill(reflectHandler.call(receiver));
				else if (receiver instanceof Proxyable) receiver._promiseCancelled(promise);
				else if (isPromise || promise instanceof PromiseArray) promise._cancel();
				else receiver.cancel();
			} else if (typeof handler === "function") if (!isPromise) handler.call(receiver, value, promise);
			else {
				if (asyncGuaranteed) promise._setAsyncGuaranteed();
				this._settlePromiseFromHandler(handler, receiver, value, promise);
			}
			else if (receiver instanceof Proxyable) {
				if (!receiver._isResolved()) if ((bitField & 33554432) !== 0) receiver._promiseFulfilled(value, promise);
				else receiver._promiseRejected(value, promise);
			} else if (isPromise) {
				if (asyncGuaranteed) promise._setAsyncGuaranteed();
				if ((bitField & 33554432) !== 0) promise._fulfill(value);
				else promise._reject(value);
			}
		};
		Promise$1.prototype._settlePromiseLateCancellationObserver = function(ctx) {
			var handler = ctx.handler;
			var promise = ctx.promise;
			var receiver = ctx.receiver;
			var value = ctx.value;
			if (typeof handler === "function") if (!(promise instanceof Promise$1)) handler.call(receiver, value, promise);
			else this._settlePromiseFromHandler(handler, receiver, value, promise);
			else if (promise instanceof Promise$1) promise._reject(value);
		};
		Promise$1.prototype._settlePromiseCtx = function(ctx) {
			this._settlePromise(ctx.promise, ctx.handler, ctx.receiver, ctx.value);
		};
		Promise$1.prototype._settlePromise0 = function(handler, value, bitField) {
			var promise = this._promise0;
			var receiver = this._receiverAt(0);
			this._promise0 = void 0;
			this._receiver0 = void 0;
			this._settlePromise(promise, handler, receiver, value);
		};
		Promise$1.prototype._clearCallbackDataAtIndex = function(index) {
			var base = index * 4 - 4;
			this[base + 2] = this[base + 3] = this[base + 0] = this[base + 1] = void 0;
		};
		Promise$1.prototype._fulfill = function(value) {
			var bitField = this._bitField;
			if ((bitField & 117506048) >>> 16) return;
			if (value === this) {
				var err = makeSelfResolutionError();
				this._attachExtraTrace(err);
				return this._reject(err);
			}
			this._setFulfilled();
			this._rejectionHandler0 = value;
			if ((bitField & 65535) > 0) if ((bitField & 134217728) !== 0) this._settlePromises();
			else async.settlePromises(this);
		};
		Promise$1.prototype._reject = function(reason) {
			var bitField = this._bitField;
			if ((bitField & 117506048) >>> 16) return;
			this._setRejected();
			this._fulfillmentHandler0 = reason;
			if (this._isFinal()) return async.fatalError(reason, util$4.isNode);
			if ((bitField & 65535) > 0) async.settlePromises(this);
			else this._ensurePossibleRejectionHandled();
		};
		Promise$1.prototype._fulfillPromises = function(len, value) {
			for (var i$1 = 1; i$1 < len; i$1++) {
				var handler = this._fulfillmentHandlerAt(i$1);
				var promise = this._promiseAt(i$1);
				var receiver = this._receiverAt(i$1);
				this._clearCallbackDataAtIndex(i$1);
				this._settlePromise(promise, handler, receiver, value);
			}
		};
		Promise$1.prototype._rejectPromises = function(len, reason) {
			for (var i$1 = 1; i$1 < len; i$1++) {
				var handler = this._rejectionHandlerAt(i$1);
				var promise = this._promiseAt(i$1);
				var receiver = this._receiverAt(i$1);
				this._clearCallbackDataAtIndex(i$1);
				this._settlePromise(promise, handler, receiver, reason);
			}
		};
		Promise$1.prototype._settlePromises = function() {
			var bitField = this._bitField;
			var len = bitField & 65535;
			if (len > 0) {
				if ((bitField & 16842752) !== 0) {
					var reason = this._fulfillmentHandler0;
					this._settlePromise0(this._rejectionHandler0, reason, bitField);
					this._rejectPromises(len, reason);
				} else {
					var value = this._rejectionHandler0;
					this._settlePromise0(this._fulfillmentHandler0, value, bitField);
					this._fulfillPromises(len, value);
				}
				this._setLength(0);
			}
			this._clearCancellationData();
		};
		Promise$1.prototype._settledValue = function() {
			var bitField = this._bitField;
			if ((bitField & 33554432) !== 0) return this._rejectionHandler0;
			else if ((bitField & 16777216) !== 0) return this._fulfillmentHandler0;
		};
		function deferResolve(v) {
			this.promise._resolveCallback(v);
		}
		function deferReject(v) {
			this.promise._rejectCallback(v, false);
		}
		Promise$1.defer = Promise$1.pending = function() {
			debug.deprecated("Promise.defer", "new Promise");
			return {
				promise: new Promise$1(INTERNAL),
				resolve: deferResolve,
				reject: deferReject
			};
		};
		util$4.notEnumerableProp(Promise$1, "_makeSelfResolutionError", makeSelfResolutionError);
		require_method()(Promise$1, INTERNAL, tryConvertToPromise, apiRejection, debug);
		require_bind()(Promise$1, INTERNAL, tryConvertToPromise, debug);
		require_cancel()(Promise$1, PromiseArray, apiRejection, debug);
		require_direct_resolve()(Promise$1);
		require_synchronous_inspection()(Promise$1);
		require_join()(Promise$1, PromiseArray, tryConvertToPromise, INTERNAL, async, getDomain);
		Promise$1.Promise = Promise$1;
		Promise$1.version = "3.4.7";
		require_map()(Promise$1, PromiseArray, apiRejection, tryConvertToPromise, INTERNAL, debug);
		require_call_get()(Promise$1);
		require_using()(Promise$1, apiRejection, tryConvertToPromise, createContext, INTERNAL, debug);
		require_timers()(Promise$1, INTERNAL, debug);
		require_generators()(Promise$1, apiRejection, INTERNAL, tryConvertToPromise, Proxyable, debug);
		require_nodeify()(Promise$1);
		require_promisify()(Promise$1, INTERNAL);
		require_props()(Promise$1, PromiseArray, tryConvertToPromise, apiRejection);
		require_race()(Promise$1, INTERNAL, tryConvertToPromise, apiRejection);
		require_reduce()(Promise$1, PromiseArray, apiRejection, tryConvertToPromise, INTERNAL, debug);
		require_settle()(Promise$1, PromiseArray, debug);
		require_some()(Promise$1, PromiseArray, apiRejection);
		require_filter()(Promise$1, INTERNAL);
		require_each()(Promise$1, INTERNAL);
		require_any()(Promise$1);
		util$4.toFastProperties(Promise$1);
		util$4.toFastProperties(Promise$1.prototype);
		function fillTypes(value) {
			var p = new Promise$1(INTERNAL);
			p._fulfillmentHandler0 = value;
			p._rejectionHandler0 = value;
			p._promise0 = value;
			p._receiver0 = value;
		}
		fillTypes({ a: 1 });
		fillTypes({ b: 2 });
		fillTypes({ c: 3 });
		fillTypes(1);
		fillTypes(function() {});
		fillTypes(void 0);
		fillTypes(false);
		fillTypes(new Promise$1(INTERNAL));
		debug.setBounds(Async$1.firstLineError, util$4.lastLineError);
		return Promise$1;
	};
}) });

//#endregion
export { require_promise as t };