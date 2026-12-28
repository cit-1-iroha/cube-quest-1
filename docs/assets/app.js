(function() {
  "use strict";
  // @__NO_SIDE_EFFECTS__
  function makeMap(str) {
    const map = /* @__PURE__ */ Object.create(null);
    for (const key of str.split(",")) map[key] = 1;
    return (val) => val in map;
  }
  const EMPTY_OBJ = {};
  const EMPTY_ARR = [];
  const NOOP = () => {
  };
  const NO = () => false;
  const isOn = (key) => key.charCodeAt(0) === 111 && key.charCodeAt(1) === 110 && // uppercase letter
  (key.charCodeAt(2) > 122 || key.charCodeAt(2) < 97);
  const isModelListener = (key) => key.startsWith("onUpdate:");
  const extend = Object.assign;
  const remove = (arr, el) => {
    const i = arr.indexOf(el);
    if (i > -1) {
      arr.splice(i, 1);
    }
  };
  const hasOwnProperty$1 = Object.prototype.hasOwnProperty;
  const hasOwn = (val, key) => hasOwnProperty$1.call(val, key);
  const isArray = Array.isArray;
  const isMap = (val) => toTypeString(val) === "[object Map]";
  const isSet = (val) => toTypeString(val) === "[object Set]";
  const isDate = (val) => toTypeString(val) === "[object Date]";
  const isFunction = (val) => typeof val === "function";
  const isString = (val) => typeof val === "string";
  const isSymbol = (val) => typeof val === "symbol";
  const isObject = (val) => val !== null && typeof val === "object";
  const isPromise = (val) => {
    return (isObject(val) || isFunction(val)) && isFunction(val.then) && isFunction(val.catch);
  };
  const objectToString = Object.prototype.toString;
  const toTypeString = (value2) => objectToString.call(value2);
  const toRawType = (value2) => {
    return toTypeString(value2).slice(8, -1);
  };
  const isPlainObject = (val) => toTypeString(val) === "[object Object]";
  const isIntegerKey = (key) => isString(key) && key !== "NaN" && key[0] !== "-" && "" + parseInt(key, 10) === key;
  const isReservedProp = /* @__PURE__ */ makeMap(
    // the leading comma is intentional so empty string "" is also included
    ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
  );
  const STRING_CACHE_MAX_SIZE = 1e4;
  const cacheStringFunction = (fn) => {
    let cache = /* @__PURE__ */ Object.create(null);
    let size = 0;
    return ((str) => {
      const hit = cache[str];
      if (hit !== void 0) return hit;
      if (++size > STRING_CACHE_MAX_SIZE) {
        cache = /* @__PURE__ */ Object.create(null);
        size = 1;
      }
      return cache[str] = fn(str);
    });
  };
  const camelizeRE = /-\w/g;
  const camelize = /* @__PURE__ */ cacheStringFunction((str) => {
    return str.replace(camelizeRE, (c) => c.slice(1).toUpperCase());
  });
  const hyphenateRE = /\B([A-Z])/g;
  const hyphenate = /* @__PURE__ */ cacheStringFunction(
    (str) => str.replace(hyphenateRE, "-$1").toLowerCase()
  );
  const capitalize = /* @__PURE__ */ cacheStringFunction((str) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  });
  const toHandlerKey = /* @__PURE__ */ cacheStringFunction((str) => {
    const s = str ? `on${capitalize(str)}` : ``;
    return s;
  });
  const hasChanged = (value2, oldValue) => !Object.is(value2, oldValue);
  const invokeArrayFns = (fns, ...arg) => {
    for (let i = 0; i < fns.length; i++) {
      fns[i](...arg);
    }
  };
  const def = (obj, key, value2, writable = false) => {
    Object.defineProperty(obj, key, {
      configurable: true,
      enumerable: false,
      writable,
      value: value2
    });
  };
  const looseToNumber = (val) => {
    const n = parseFloat(val);
    return isNaN(n) ? val : n;
  };
  let _globalThis;
  const getGlobalThis = () => {
    return _globalThis || (_globalThis = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : {});
  };
  function normalizeStyle(value2) {
    if (isArray(value2)) {
      const res = {};
      for (let i = 0; i < value2.length; i++) {
        const item = value2[i];
        const normalized = isString(item) ? parseStringStyle(item) : normalizeStyle(item);
        if (normalized) {
          for (const key in normalized) {
            res[key] = normalized[key];
          }
        }
      }
      return res;
    } else if (isString(value2) || isObject(value2)) {
      return value2;
    }
  }
  const listDelimiterRE = /;(?![^(]*\))/g;
  const propertyDelimiterRE = /:([^]+)/;
  const styleCommentRE = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
  function parseStringStyle(cssText) {
    const ret = {};
    cssText.replace(styleCommentRE, (match) => match.startsWith("/*") ? "" : match).split(listDelimiterRE).forEach((item) => {
      if (item) {
        const tmp = item.split(propertyDelimiterRE);
        tmp.length > 1 && (ret[tmp[0].trim()] = tmp[1].trim());
      }
    });
    return ret;
  }
  function normalizeClass(value2) {
    let res = "";
    if (isString(value2)) {
      res = value2;
    } else if (isArray(value2)) {
      for (let i = 0; i < value2.length; i++) {
        const normalized = normalizeClass(value2[i]);
        if (normalized) {
          res += normalized + " ";
        }
      }
    } else if (isObject(value2)) {
      for (const name in value2) {
        if (value2[name]) {
          res += name + " ";
        }
      }
    }
    return res.trim();
  }
  const specialBooleanAttrs = `itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly`;
  const isSpecialBooleanAttr = /* @__PURE__ */ makeMap(specialBooleanAttrs);
  function includeBooleanAttr(value2) {
    return !!value2 || value2 === "";
  }
  function looseCompareArrays(a, b, seen) {
    if (a.length !== b.length) return false;
    let equal = true;
    for (let i = 0; equal && i < a.length; i++) {
      equal = looseEqual(a[i], b[i], seen);
    }
    return equal;
  }
  function looseCompareCollections(a, b, seen) {
    if (a.size !== b.size) return false;
    const candidates = Array.from(b);
    const matched = new Uint8Array(candidates.length);
    for (const item of a) {
      let index = -1;
      for (let i = 0; i < candidates.length; i++) {
        if (!matched[i] && looseEqual(item, candidates[i], seen)) {
          index = i;
          break;
        }
      }
      if (index < 0) return false;
      matched[index] = 1;
    }
    return true;
  }
  function looseCompareObjects(a, b, seen) {
    let aValidType = isMap(a);
    let bValidType = isMap(b);
    if (aValidType || bValidType) {
      return aValidType && bValidType ? looseCompareCollections(a, b, seen) : false;
    }
    aValidType = isSet(a);
    bValidType = isSet(b);
    if (aValidType || bValidType) {
      return aValidType && bValidType ? looseCompareCollections(a, b, seen) : false;
    }
    const aKeysCount = Object.keys(a).length;
    const bKeysCount = Object.keys(b).length;
    if (aKeysCount !== bKeysCount) {
      return false;
    }
    for (const key in a) {
      const aHasKey = hasOwn(a, key);
      const bHasKey = hasOwn(b, key);
      if (aHasKey && !bHasKey || !aHasKey && bHasKey || !looseEqual(a[key], b[key], seen)) {
        return false;
      }
    }
    return toComparableString(a) === toComparableString(b);
  }
  function looseCompareNested(a, b, seen, compare) {
    if (!seen) {
      seen = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
    }
    const [seenA, seenB] = seen;
    if (seenA.has(a) || seenB.has(b)) {
      return seenA.get(a) === b && seenB.get(b) === a;
    }
    seenA.set(a, b);
    seenB.set(b, a);
    const equal = compare(a, b, seen);
    seenA.delete(a);
    seenB.delete(b);
    return equal;
  }
  function looseEqual(a, b, seen) {
    if (a === b) return true;
    let aValidType = isDate(a);
    let bValidType = isDate(b);
    if (aValidType || bValidType) {
      return aValidType && bValidType ? a.getTime() === b.getTime() : false;
    }
    aValidType = isSymbol(a);
    bValidType = isSymbol(b);
    if (aValidType || bValidType) {
      return a === b;
    }
    aValidType = isArray(a);
    bValidType = isArray(b);
    if (aValidType || bValidType) {
      return aValidType && bValidType ? looseCompareNested(a, b, seen, looseCompareArrays) : false;
    }
    aValidType = isObject(a);
    bValidType = isObject(b);
    if (aValidType || bValidType) {
      if (!aValidType || !bValidType) {
        return false;
      }
      return looseCompareNested(a, b, seen, looseCompareObjects);
    }
    return String(a) === String(b);
  }
  function toComparableString(value2) {
    return Object.getPrototypeOf(value2) === null && value2[Symbol.toPrimitive] == null && typeof value2.toString !== "function" && typeof value2.valueOf !== "function" ? toTypeString(value2) : String(value2);
  }
  const isRef$1 = (val) => {
    return !!(val && val["__v_isRef"] === true);
  };
  const toDisplayString = (val) => {
    return isString(val) ? val : val == null ? "" : isArray(val) || isObject(val) && (val.toString === objectToString || !isFunction(val.toString)) ? isRef$1(val) ? toDisplayString(val.value) : JSON.stringify(val, replacer, 2) : String(val);
  };
  const replacer = (_key, val) => {
    if (isRef$1(val)) {
      return replacer(_key, val.value);
    } else if (isMap(val)) {
      return {
        [`Map(${val.size})`]: [...val.entries()].reduce(
          (entries, [key, val2], i) => {
            entries[stringifySymbol(key, i) + " =>"] = val2;
            return entries;
          },
          {}
        )
      };
    } else if (isSet(val)) {
      return {
        [`Set(${val.size})`]: [...val.values()].map((v) => stringifySymbol(v))
      };
    } else if (isSymbol(val)) {
      return stringifySymbol(val);
    } else if (isObject(val) && !isArray(val) && !isPlainObject(val)) {
      return String(val);
    }
    return val;
  };
  const stringifySymbol = (v, i = "") => {
    var _a;
    return (
      // Symbol.description in es2019+ so we need to cast here to pass
      // the lib: es2016 check
      isSymbol(v) ? `Symbol(${(_a = v.description) != null ? _a : i})` : v
    );
  };
  let activeEffectScope;
  class EffectScope {
    // TODO isolatedDeclarations "__v_skip"
    constructor(detached = false) {
      this.detached = detached;
      this._active = true;
      this._on = 0;
      this.effects = [];
      this.cleanups = [];
      this._isPaused = false;
      this._warnOnRun = true;
      this.__v_skip = true;
      if (!detached && activeEffectScope) {
        if (activeEffectScope.active) {
          this.parent = activeEffectScope;
          this.index = (activeEffectScope.scopes || (activeEffectScope.scopes = [])).push(
            this
          ) - 1;
        } else {
          this._active = false;
          this._warnOnRun = false;
        }
      }
    }
    get active() {
      return this._active;
    }
    pause() {
      if (this._active) {
        this._isPaused = true;
        let i, l;
        if (this.scopes) {
          const scopes = this.scopes.slice();
          for (i = 0, l = scopes.length; i < l; i++) {
            scopes[i].pause();
          }
        }
        for (i = 0, l = this.effects.length; i < l; i++) {
          this.effects[i].pause();
        }
      }
    }
    /**
     * Resumes the effect scope, including all child scopes and effects.
     */
    resume() {
      if (this._active) {
        if (this._isPaused) {
          this._isPaused = false;
          let i, l;
          if (this.scopes) {
            const scopes = this.scopes.slice();
            for (i = 0, l = scopes.length; i < l; i++) {
              scopes[i].resume();
            }
          }
          const effects = this.effects.slice();
          for (i = 0, l = effects.length; i < l; i++) {
            effects[i].resume();
          }
        }
      }
    }
    run(fn) {
      if (this._active) {
        const currentEffectScope = activeEffectScope;
        try {
          activeEffectScope = this;
          return fn();
        } finally {
          activeEffectScope = currentEffectScope;
        }
      }
    }
    /**
     * This should only be called on non-detached scopes
     * @internal
     */
    on() {
      if (++this._on === 1) {
        this.prevScope = activeEffectScope;
        activeEffectScope = this;
      }
    }
    /**
     * This should only be called on non-detached scopes
     * @internal
     */
    off() {
      if (this._on > 0 && --this._on === 0) {
        if (activeEffectScope === this) {
          activeEffectScope = this.prevScope;
        } else {
          let current = activeEffectScope;
          while (current) {
            if (current.prevScope === this) {
              current.prevScope = this.prevScope;
              break;
            }
            current = current.prevScope;
          }
        }
        this.prevScope = void 0;
      }
    }
    stop(fromParent) {
      if (this._active) {
        this._active = false;
        let i, l;
        for (i = 0, l = this.effects.length; i < l; i++) {
          this.effects[i].stop();
        }
        this.effects.length = 0;
        for (i = 0, l = this.cleanups.length; i < l; i++) {
          this.cleanups[i]();
        }
        this.cleanups.length = 0;
        if (this.scopes) {
          const scopes = this.scopes.slice();
          for (i = 0, l = scopes.length; i < l; i++) {
            scopes[i].stop(true);
          }
          this.scopes.length = 0;
        }
        if (!this.detached && this.parent && !fromParent) {
          const last = this.parent.scopes.pop();
          if (last && last !== this) {
            this.parent.scopes[this.index] = last;
            last.index = this.index;
          }
        }
        this.parent = void 0;
      }
    }
  }
  function getCurrentScope() {
    return activeEffectScope;
  }
  function onScopeDispose(fn, failSilently = false) {
    if (activeEffectScope) {
      if (activeEffectScope.active) {
        activeEffectScope.cleanups.push(fn);
      } else {
        fn();
      }
    }
  }
  let activeSub;
  const pausedQueueEffects = /* @__PURE__ */ new WeakSet();
  class ReactiveEffect {
    constructor(fn) {
      this.fn = fn;
      this.deps = void 0;
      this.depsTail = void 0;
      this.flags = 1 | 4;
      this.next = void 0;
      this.cleanup = void 0;
      this.scheduler = void 0;
      if (activeEffectScope) {
        if (activeEffectScope.active) {
          activeEffectScope.effects.push(this);
        } else {
          this.flags &= -2;
        }
      }
    }
    pause() {
      this.flags |= 64;
    }
    resume() {
      if (this.flags & 64) {
        this.flags &= -65;
        if (pausedQueueEffects.has(this)) {
          pausedQueueEffects.delete(this);
          this.trigger();
        }
      }
    }
    /**
     * @internal
     */
    notify() {
      if (this.flags & 2 && !(this.flags & 32)) {
        return;
      }
      if (!(this.flags & 8)) {
        batch(this);
      }
    }
    run() {
      if (!(this.flags & 1)) {
        return this.fn();
      }
      this.flags |= 2;
      cleanupEffect(this);
      prepareDeps(this);
      const prevEffect = activeSub;
      const prevShouldTrack = shouldTrack;
      activeSub = this;
      shouldTrack = true;
      try {
        return this.fn();
      } finally {
        cleanupDeps(this);
        activeSub = prevEffect;
        shouldTrack = prevShouldTrack;
        this.flags &= -3;
      }
    }
    stop() {
      if (this.flags & 1) {
        for (let link = this.deps; link; link = link.nextDep) {
          removeSub(link);
        }
        this.deps = this.depsTail = void 0;
        cleanupEffect(this);
        this.onStop && this.onStop();
        this.flags &= -2;
      }
    }
    trigger() {
      if (this.flags & 64) {
        pausedQueueEffects.add(this);
      } else if (this.scheduler) {
        this.scheduler();
      } else {
        this.runIfDirty();
      }
    }
    /**
     * @internal
     */
    runIfDirty() {
      if (isDirty(this)) {
        this.run();
      }
    }
    get dirty() {
      return isDirty(this);
    }
  }
  let batchDepth = 0;
  let batchedSub;
  let batchedComputed;
  function batch(sub, isComputed = false) {
    sub.flags |= 8;
    if (isComputed) {
      sub.next = batchedComputed;
      batchedComputed = sub;
      return;
    }
    sub.next = batchedSub;
    batchedSub = sub;
  }
  function startBatch() {
    batchDepth++;
  }
  function endBatch() {
    if (--batchDepth > 0) {
      return;
    }
    if (batchedComputed) {
      let e = batchedComputed;
      batchedComputed = void 0;
      while (e) {
        const next = e.next;
        e.next = void 0;
        e.flags &= -9;
        e = next;
      }
    }
    let error;
    while (batchedSub) {
      let e = batchedSub;
      batchedSub = void 0;
      while (e) {
        const next = e.next;
        e.next = void 0;
        e.flags &= -9;
        if (e.flags & 1) {
          try {
            ;
            e.trigger();
          } catch (err) {
            if (!error) error = err;
          }
        }
        e = next;
      }
    }
    if (error) throw error;
  }
  function prepareDeps(sub) {
    for (let link = sub.deps; link; link = link.nextDep) {
      link.version = -1;
      link.prevActiveLink = link.dep.activeLink;
      link.dep.activeLink = link;
    }
  }
  function cleanupDeps(sub) {
    let head;
    let tail = sub.depsTail;
    let link = tail;
    while (link) {
      const prev = link.prevDep;
      if (link.version === -1) {
        if (link === tail) tail = prev;
        removeSub(link);
        removeDep(link);
      } else {
        head = link;
      }
      link.dep.activeLink = link.prevActiveLink;
      link.prevActiveLink = void 0;
      link = prev;
    }
    sub.deps = head;
    sub.depsTail = tail;
  }
  function isDirty(sub) {
    for (let link = sub.deps; link; link = link.nextDep) {
      if (link.dep.version !== link.version || link.dep.computed && (refreshComputed(link.dep.computed) || link.dep.version !== link.version)) {
        return true;
      }
    }
    if (sub._dirty) {
      return true;
    }
    return false;
  }
  function refreshComputed(computed2) {
    if (computed2.flags & 4 && !(computed2.flags & 16)) {
      return;
    }
    computed2.flags &= -17;
    if (computed2.globalVersion === globalVersion) {
      return;
    }
    computed2.globalVersion = globalVersion;
    if (!computed2.isSSR && computed2.flags & 128 && (!computed2.deps && !computed2._dirty || !isDirty(computed2))) {
      return;
    }
    computed2.flags |= 2;
    const dep = computed2.dep;
    const prevSub = activeSub;
    const prevShouldTrack = shouldTrack;
    activeSub = computed2;
    shouldTrack = true;
    try {
      prepareDeps(computed2);
      const value2 = computed2.fn(computed2._value);
      if (dep.version === 0 || hasChanged(value2, computed2._value)) {
        computed2.flags |= 128;
        computed2._value = value2;
        dep.version++;
      }
    } catch (err) {
      dep.version++;
      throw err;
    } finally {
      activeSub = prevSub;
      shouldTrack = prevShouldTrack;
      cleanupDeps(computed2);
      computed2.flags &= -3;
    }
  }
  function removeSub(link, soft = false) {
    const { dep, prevSub, nextSub } = link;
    if (prevSub) {
      prevSub.nextSub = nextSub;
      link.prevSub = void 0;
    }
    if (nextSub) {
      nextSub.prevSub = prevSub;
      link.nextSub = void 0;
    }
    if (dep.subs === link) {
      dep.subs = prevSub;
      if (!prevSub && dep.computed) {
        dep.computed.flags &= -5;
        for (let l = dep.computed.deps; l; l = l.nextDep) {
          removeSub(l, true);
        }
      }
    }
    if (!soft && !--dep.sc && dep.map) {
      dep.map.delete(dep.key);
    }
  }
  function removeDep(link) {
    const { prevDep, nextDep } = link;
    if (prevDep) {
      prevDep.nextDep = nextDep;
      link.prevDep = void 0;
    }
    if (nextDep) {
      nextDep.prevDep = prevDep;
      link.nextDep = void 0;
    }
  }
  let shouldTrack = true;
  const trackStack = [];
  function pauseTracking() {
    trackStack.push(shouldTrack);
    shouldTrack = false;
  }
  function resetTracking() {
    const last = trackStack.pop();
    shouldTrack = last === void 0 ? true : last;
  }
  function cleanupEffect(e) {
    const { cleanup } = e;
    e.cleanup = void 0;
    if (cleanup) {
      const prevSub = activeSub;
      activeSub = void 0;
      try {
        cleanup();
      } finally {
        activeSub = prevSub;
      }
    }
  }
  let globalVersion = 0;
  class Link {
    constructor(sub, dep) {
      this.sub = sub;
      this.dep = dep;
      this.version = dep.version;
      this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
    }
  }
  class Dep {
    // TODO isolatedDeclarations "__v_skip"
    constructor(computed2) {
      this.computed = computed2;
      this.version = 0;
      this.activeLink = void 0;
      this.subs = void 0;
      this.map = void 0;
      this.key = void 0;
      this.sc = 0;
      this.__v_skip = true;
    }
    track(debugInfo) {
      if (!activeSub || !shouldTrack || activeSub === this.computed) {
        return;
      }
      let link = this.activeLink;
      if (link === void 0 || link.sub !== activeSub) {
        link = this.activeLink = new Link(activeSub, this);
        if (!activeSub.deps) {
          activeSub.deps = activeSub.depsTail = link;
        } else {
          link.prevDep = activeSub.depsTail;
          activeSub.depsTail.nextDep = link;
          activeSub.depsTail = link;
        }
        addSub(link);
      } else if (link.version === -1) {
        link.version = this.version;
        if (link.nextDep) {
          const next = link.nextDep;
          next.prevDep = link.prevDep;
          if (link.prevDep) {
            link.prevDep.nextDep = next;
          }
          link.prevDep = activeSub.depsTail;
          link.nextDep = void 0;
          activeSub.depsTail.nextDep = link;
          activeSub.depsTail = link;
          if (activeSub.deps === link) {
            activeSub.deps = next;
          }
        }
      }
      return link;
    }
    trigger(debugInfo) {
      this.version++;
      globalVersion++;
      this.notify(debugInfo);
    }
    notify(debugInfo) {
      startBatch();
      try {
        if (false) ;
        for (let link = this.subs; link; link = link.prevSub) {
          if (link.sub.notify()) {
            ;
            link.sub.dep.notify();
          }
        }
      } finally {
        endBatch();
      }
    }
  }
  function addSub(link) {
    link.dep.sc++;
    if (link.sub.flags & 4) {
      const computed2 = link.dep.computed;
      if (computed2 && !link.dep.subs) {
        computed2.flags |= 4 | 16;
        for (let l = computed2.deps; l; l = l.nextDep) {
          addSub(l);
        }
      }
      const currentTail = link.dep.subs;
      if (currentTail !== link) {
        link.prevSub = currentTail;
        if (currentTail) currentTail.nextSub = link;
      }
      link.dep.subs = link;
    }
  }
  const targetMap = /* @__PURE__ */ new WeakMap();
  const ITERATE_KEY = /* @__PURE__ */ Symbol(
    ""
  );
  const MAP_KEY_ITERATE_KEY = /* @__PURE__ */ Symbol(
    ""
  );
  const ARRAY_ITERATE_KEY = /* @__PURE__ */ Symbol(
    ""
  );
  function track(target, type, key) {
    if (shouldTrack && activeSub) {
      let depsMap = targetMap.get(target);
      if (!depsMap) {
        targetMap.set(target, depsMap = /* @__PURE__ */ new Map());
      }
      let dep = depsMap.get(key);
      if (!dep) {
        depsMap.set(key, dep = new Dep());
        dep.map = depsMap;
        dep.key = key;
      }
      {
        dep.track();
      }
    }
  }
  function trigger(target, type, key, newValue, oldValue, oldTarget) {
    const depsMap = targetMap.get(target);
    if (!depsMap) {
      globalVersion++;
      return;
    }
    const run = (dep) => {
      if (dep) {
        {
          dep.trigger();
        }
      }
    };
    startBatch();
    if (type === "clear") {
      depsMap.forEach(run);
    } else {
      const targetIsArray = isArray(target);
      const isArrayIndex = targetIsArray && isIntegerKey(key);
      if (targetIsArray && key === "length") {
        const newLength = Number(newValue);
        depsMap.forEach((dep, key2) => {
          if (key2 === "length" || key2 === ARRAY_ITERATE_KEY || !isSymbol(key2) && key2 >= newLength) {
            run(dep);
          }
        });
      } else {
        if (key !== void 0 || depsMap.has(void 0)) {
          run(depsMap.get(key));
        }
        if (isArrayIndex) {
          run(depsMap.get(ARRAY_ITERATE_KEY));
        }
        switch (type) {
          case "add":
            if (!targetIsArray) {
              run(depsMap.get(ITERATE_KEY));
              if (isMap(target)) {
                run(depsMap.get(MAP_KEY_ITERATE_KEY));
              }
            } else if (isArrayIndex) {
              run(depsMap.get("length"));
            }
            break;
          case "delete":
            if (!targetIsArray) {
              run(depsMap.get(ITERATE_KEY));
              if (isMap(target)) {
                run(depsMap.get(MAP_KEY_ITERATE_KEY));
              }
            }
            break;
          case "set":
            if (isMap(target)) {
              run(depsMap.get(ITERATE_KEY));
            }
            break;
        }
      }
    }
    endBatch();
  }
  function reactiveReadArray(array) {
    const raw = /* @__PURE__ */ toRaw(array);
    if (raw === array) return raw;
    track(raw, "iterate", ARRAY_ITERATE_KEY);
    if (/* @__PURE__ */ isShallow(array)) return raw;
    if (!/* @__PURE__ */ isReadonly(array)) return raw.map(toReactive);
    return /* @__PURE__ */ isReactive(array) ? raw.map((item) => toReadonly(toReactive(item))) : raw.map(toReadonly);
  }
  function shallowReadArray(arr) {
    track(arr = /* @__PURE__ */ toRaw(arr), "iterate", ARRAY_ITERATE_KEY);
    return arr;
  }
  const toReadonlyReactive = (item) => toReadonly(toReactive(item));
  function getWrapper(target) {
    if (/* @__PURE__ */ isReadonly(target)) {
      return /* @__PURE__ */ isReactive(target) ? toReadonlyReactive : toReadonly;
    }
    return toReactive;
  }
  const arrayInstrumentations = {
    __proto__: null,
    [Symbol.iterator]() {
      return iterator(this, Symbol.iterator, getWrapper(this));
    },
    concat(...args) {
      return reactiveReadArray(this).concat(
        ...args.map((x) => isArray(x) ? reactiveReadArray(x) : x)
      );
    },
    entries() {
      const wrap = getWrapper(this);
      return iterator(this, "entries", (value2) => {
        value2[1] = wrap(value2[1]);
        return value2;
      });
    },
    every(fn, thisArg) {
      return apply(this, "every", fn, thisArg, void 0, arguments);
    },
    filter(fn, thisArg) {
      return apply(
        this,
        "filter",
        fn,
        thisArg,
        (v) => v.map(getWrapper(this)),
        arguments
      );
    },
    find(fn, thisArg) {
      return apply(
        this,
        "find",
        fn,
        thisArg,
        // only the found item is wrapped, so read the flags only then
        (item) => getWrapper(this)(item),
        arguments
      );
    },
    findIndex(fn, thisArg) {
      return apply(this, "findIndex", fn, thisArg, void 0, arguments);
    },
    findLast(fn, thisArg) {
      return apply(
        this,
        "findLast",
        fn,
        thisArg,
        // only the found item is wrapped, so read the flags only then
        (item) => getWrapper(this)(item),
        arguments
      );
    },
    findLastIndex(fn, thisArg) {
      return apply(this, "findLastIndex", fn, thisArg, void 0, arguments);
    },
    // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
    forEach(fn, thisArg) {
      return apply(this, "forEach", fn, thisArg, void 0, arguments);
    },
    includes(...args) {
      return searchProxy(this, "includes", args);
    },
    indexOf(...args) {
      return searchProxy(this, "indexOf", args);
    },
    join(separator) {
      return reactiveReadArray(this).join(separator);
    },
    // keys() iterator only reads `length`, no optimization required
    lastIndexOf(...args) {
      return searchProxy(this, "lastIndexOf", args);
    },
    map(fn, thisArg) {
      return apply(this, "map", fn, thisArg, void 0, arguments);
    },
    pop() {
      return noTracking(this, "pop");
    },
    push(...args) {
      return noTracking(this, "push", args);
    },
    reduce(fn, ...args) {
      return reduce(this, "reduce", fn, args);
    },
    reduceRight(fn, ...args) {
      return reduce(this, "reduceRight", fn, args);
    },
    shift() {
      return noTracking(this, "shift");
    },
    // slice could use ARRAY_ITERATE but also seems to beg for range tracking
    some(fn, thisArg) {
      return apply(this, "some", fn, thisArg, void 0, arguments);
    },
    splice(...args) {
      return noTracking(this, "splice", args);
    },
    toReversed() {
      return reactiveReadArray(this).toReversed();
    },
    toSorted(comparer) {
      return reactiveReadArray(this).toSorted(comparer);
    },
    toSpliced(...args) {
      return reactiveReadArray(this).toSpliced(...args);
    },
    unshift(...args) {
      return noTracking(this, "unshift", args);
    },
    values() {
      return iterator(this, "values", getWrapper(this));
    }
  };
  function iterator(self2, method, wrapValue) {
    const arr = shallowReadArray(self2);
    const methodFn = arr[method];
    const iter = methodFn.call(arr);
    if (arr !== self2 && !/* @__PURE__ */ isShallow(self2)) {
      if (iter[Symbol.toStringTag] === "Array Iterator") {
        const wrapped = Object.create(Object.getPrototypeOf(iter));
        wrapped.next = () => wrapResult(iter.next(), wrapValue);
        if (methodFn !== arrayProto[method]) {
          Object.defineProperties(wrapped, {
            return: {
              get() {
                const fn = iter.return;
                return typeof fn === "function" ? fn.bind(iter) : fn;
              }
            },
            throw: {
              get() {
                const fn = iter.throw;
                return typeof fn === "function" ? fn.bind(iter) : fn;
              }
            }
          });
        }
        return wrapped;
      }
      iter._next = iter.next;
      iter.next = () => wrapResult(iter._next(), wrapValue);
    }
    return iter;
  }
  function wrapResult(result, wrapValue) {
    if (!result.done) {
      result.value = wrapValue(result.value);
    }
    return result;
  }
  const arrayProto = Array.prototype;
  function apply(self2, method, fn, thisArg, wrappedRetFn, args) {
    const arr = shallowReadArray(self2);
    const needsWrap = arr !== self2 && !/* @__PURE__ */ isShallow(self2);
    const methodFn = arr[method];
    if (methodFn !== arrayProto[method]) {
      const result2 = methodFn.apply(self2, args);
      return needsWrap ? toReactive(result2) : result2;
    }
    let wrappedFn = fn;
    if (arr !== self2) {
      if (needsWrap) {
        const wrap = getWrapper(self2);
        wrappedFn = function(item, index) {
          return fn.call(this, wrap(item), index, self2);
        };
      } else if (fn.length > 2) {
        wrappedFn = function(item, index) {
          return fn.call(this, item, index, self2);
        };
      }
    }
    const result = methodFn.call(arr, wrappedFn, thisArg);
    return needsWrap && wrappedRetFn ? wrappedRetFn(result) : result;
  }
  function reduce(self2, method, fn, args) {
    const arr = shallowReadArray(self2);
    const needsWrap = arr !== self2 && !/* @__PURE__ */ isShallow(self2);
    let wrappedFn = fn;
    let wrapInitialAccumulator = false;
    if (arr !== self2) {
      if (needsWrap) {
        const wrap = getWrapper(self2);
        wrapInitialAccumulator = args.length === 0;
        wrappedFn = function(acc, item, index) {
          if (wrapInitialAccumulator) {
            wrapInitialAccumulator = false;
            acc = wrap(acc);
          }
          return fn.call(this, acc, wrap(item), index, self2);
        };
      } else if (fn.length > 3) {
        wrappedFn = function(acc, item, index) {
          return fn.call(this, acc, item, index, self2);
        };
      }
    }
    const result = arr[method](wrappedFn, ...args);
    return wrapInitialAccumulator ? getWrapper(self2)(result) : result;
  }
  function searchProxy(self2, method, args) {
    const arr = /* @__PURE__ */ toRaw(self2);
    track(arr, "iterate", ARRAY_ITERATE_KEY);
    const res = arr[method](...args);
    if ((res === -1 || res === false) && /* @__PURE__ */ isProxy(args[0])) {
      args[0] = /* @__PURE__ */ toRaw(args[0]);
      return arr[method](...args);
    }
    return res;
  }
  function noTracking(self2, method, args = []) {
    pauseTracking();
    startBatch();
    const res = (/* @__PURE__ */ toRaw(self2))[method].apply(self2, args);
    endBatch();
    resetTracking();
    return res;
  }
  const isNonTrackableKeys = /* @__PURE__ */ makeMap(`__proto__,__v_isRef,__isVue`);
  const builtInSymbols = /* @__PURE__ */ new Set(
    /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((key) => key !== "arguments" && key !== "caller").map((key) => Symbol[key]).filter(isSymbol)
  );
  function hasOwnProperty(key) {
    if (!isSymbol(key)) key = String(key);
    const obj = /* @__PURE__ */ toRaw(this);
    track(obj, "has", key);
    return obj.hasOwnProperty(key);
  }
  class BaseReactiveHandler {
    constructor(_isReadonly = false, _isShallow = false) {
      this._isReadonly = _isReadonly;
      this._isShallow = _isShallow;
    }
    get(target, key, receiver) {
      if (key === "__v_skip") return target["__v_skip"];
      const isReadonly2 = this._isReadonly, isShallow2 = this._isShallow;
      if (key === "__v_isReactive") {
        return !isReadonly2;
      } else if (key === "__v_isReadonly") {
        return isReadonly2;
      } else if (key === "__v_isShallow") {
        return isShallow2;
      } else if (key === "__v_raw") {
        if (receiver === (isReadonly2 ? isShallow2 ? shallowReadonlyMap : readonlyMap : isShallow2 ? shallowReactiveMap : reactiveMap).get(target) || // receiver is not the reactive proxy, but has the same prototype
        // this means the receiver is a user proxy of the reactive proxy
        Object.getPrototypeOf(target) === Object.getPrototypeOf(receiver)) {
          return target;
        }
        return;
      }
      const targetIsArray = isArray(target);
      if (!isReadonly2) {
        let fn;
        if (targetIsArray && (fn = arrayInstrumentations[key])) {
          return fn;
        }
        if (key === "hasOwnProperty") {
          return hasOwnProperty;
        }
      }
      const res = Reflect.get(
        target,
        key,
        // if this is a proxy wrapping a ref, return methods using the raw ref
        // as receiver so that we don't have to call `toRaw` on the ref in all
        // its class methods
        /* @__PURE__ */ isRef(target) ? target : receiver
      );
      if (isSymbol(key) ? builtInSymbols.has(key) : isNonTrackableKeys(key)) {
        return res;
      }
      if (!isReadonly2) {
        track(target, "get", key);
      }
      if (isShallow2) {
        return res;
      }
      if (/* @__PURE__ */ isRef(res)) {
        const value2 = targetIsArray && isIntegerKey(key) ? res : res.value;
        return isReadonly2 && isObject(value2) ? /* @__PURE__ */ readonly(value2) : value2;
      }
      if (isObject(res)) {
        return isReadonly2 ? /* @__PURE__ */ readonly(res) : /* @__PURE__ */ reactive(res);
      }
      return res;
    }
  }
  class MutableReactiveHandler extends BaseReactiveHandler {
    constructor(isShallow2 = false) {
      super(false, isShallow2);
    }
    set(target, key, value2, receiver) {
      let oldValue = target[key];
      const isArrayWithIntegerKey = isArray(target) && isIntegerKey(key);
      if (!this._isShallow) {
        const isOldValueReadonly = /* @__PURE__ */ isReadonly(oldValue);
        if (!/* @__PURE__ */ isShallow(value2) && !/* @__PURE__ */ isReadonly(value2)) {
          oldValue = /* @__PURE__ */ toRaw(oldValue);
          value2 = /* @__PURE__ */ toRaw(value2);
        }
        if (!isArrayWithIntegerKey && /* @__PURE__ */ isRef(oldValue) && !/* @__PURE__ */ isRef(value2)) {
          if (isOldValueReadonly) {
            return true;
          } else {
            oldValue.value = value2;
            return true;
          }
        }
      }
      const hadKey = isArrayWithIntegerKey ? Number(key) < target.length : hasOwn(target, key);
      const result = Reflect.set(
        target,
        key,
        value2,
        /* @__PURE__ */ isRef(target) ? target : receiver
      );
      if (target === /* @__PURE__ */ toRaw(receiver) && result) {
        if (!hadKey) {
          trigger(target, "add", key, value2);
        } else if (hasChanged(value2, oldValue)) {
          trigger(target, "set", key, value2);
        }
      }
      return result;
    }
    deleteProperty(target, key) {
      const hadKey = hasOwn(target, key);
      target[key];
      const result = Reflect.deleteProperty(target, key);
      if (result && hadKey) {
        trigger(target, "delete", key, void 0);
      }
      return result;
    }
    has(target, key) {
      const result = Reflect.has(target, key);
      if (!isSymbol(key) || !builtInSymbols.has(key)) {
        track(target, "has", key);
      }
      return result;
    }
    ownKeys(target) {
      track(
        target,
        "iterate",
        isArray(target) ? "length" : ITERATE_KEY
      );
      return Reflect.ownKeys(target);
    }
  }
  class ReadonlyReactiveHandler extends BaseReactiveHandler {
    constructor(isShallow2 = false) {
      super(true, isShallow2);
    }
    set(target, key) {
      return true;
    }
    deleteProperty(target, key) {
      return true;
    }
  }
  const mutableHandlers = /* @__PURE__ */ new MutableReactiveHandler();
  const readonlyHandlers = /* @__PURE__ */ new ReadonlyReactiveHandler();
  const shallowReactiveHandlers = /* @__PURE__ */ new MutableReactiveHandler(true);
  const shallowReadonlyHandlers = /* @__PURE__ */ new ReadonlyReactiveHandler(true);
  const toShallow = (value2) => value2;
  const getProto = (v) => Reflect.getPrototypeOf(v);
  function createIterableMethod(method, isReadonly2, isShallow2) {
    return function(...args) {
      const target = this["__v_raw"];
      const rawTarget = /* @__PURE__ */ toRaw(target);
      const targetIsMap = isMap(rawTarget);
      const isPair = method === "entries" || method === Symbol.iterator && targetIsMap;
      const isKeyOnly = method === "keys" && targetIsMap;
      const innerIterator = target[method](...args);
      const wrap = isShallow2 ? toShallow : isReadonly2 ? toReadonly : toReactive;
      !isReadonly2 && track(
        rawTarget,
        "iterate",
        isKeyOnly ? MAP_KEY_ITERATE_KEY : ITERATE_KEY
      );
      return extend(
        // inheriting all iterator properties
        Object.create(innerIterator),
        {
          // iterator protocol
          next() {
            const { value: value2, done } = innerIterator.next();
            return done ? { value: value2, done } : {
              value: isPair ? [wrap(value2[0]), wrap(value2[1])] : wrap(value2),
              done
            };
          }
        }
      );
    };
  }
  function createReadonlyMethod(type) {
    return function(...args) {
      return type === "delete" ? false : type === "clear" ? void 0 : this;
    };
  }
  function createInstrumentations(readonly2, shallow) {
    const instrumentations = {
      get(key) {
        const target = this["__v_raw"];
        const rawTarget = /* @__PURE__ */ toRaw(target);
        const rawKey = /* @__PURE__ */ toRaw(key);
        if (!readonly2) {
          if (hasChanged(key, rawKey)) {
            track(rawTarget, "get", key);
          }
          track(rawTarget, "get", rawKey);
        }
        const { has } = getProto(rawTarget);
        const wrap = shallow ? toShallow : readonly2 ? toReadonly : toReactive;
        if (has.call(rawTarget, key)) {
          return wrap(target.get(key));
        } else if (has.call(rawTarget, rawKey)) {
          return wrap(target.get(rawKey));
        } else if (target !== rawTarget) {
          target.get(key);
        }
      },
      get size() {
        const target = this["__v_raw"];
        !readonly2 && track(/* @__PURE__ */ toRaw(target), "iterate", ITERATE_KEY);
        return target.size;
      },
      has(key) {
        const target = this["__v_raw"];
        const rawTarget = /* @__PURE__ */ toRaw(target);
        const rawKey = /* @__PURE__ */ toRaw(key);
        if (!readonly2) {
          if (hasChanged(key, rawKey)) {
            track(rawTarget, "has", key);
          }
          track(rawTarget, "has", rawKey);
        }
        return key === rawKey ? target.has(key) : target.has(key) || target.has(rawKey);
      },
      forEach(callback, thisArg) {
        const observed = this;
        const target = observed["__v_raw"];
        const rawTarget = /* @__PURE__ */ toRaw(target);
        const wrap = shallow ? toShallow : readonly2 ? toReadonly : toReactive;
        !readonly2 && track(rawTarget, "iterate", ITERATE_KEY);
        return target.forEach((value2, key) => {
          return callback.call(thisArg, wrap(value2), wrap(key), observed);
        });
      }
    };
    extend(
      instrumentations,
      readonly2 ? {
        add: createReadonlyMethod("add"),
        set: createReadonlyMethod("set"),
        delete: createReadonlyMethod("delete"),
        clear: createReadonlyMethod("clear")
      } : {
        add(value2) {
          const target = /* @__PURE__ */ toRaw(this);
          const proto = getProto(target);
          const rawValue = /* @__PURE__ */ toRaw(value2);
          const valueToAdd = !shallow && !/* @__PURE__ */ isShallow(value2) && !/* @__PURE__ */ isReadonly(value2) ? rawValue : value2;
          const hadKey = proto.has.call(target, valueToAdd) || hasChanged(value2, valueToAdd) && proto.has.call(target, value2) || hasChanged(rawValue, valueToAdd) && proto.has.call(target, rawValue);
          if (!hadKey) {
            target.add(valueToAdd);
            trigger(target, "add", valueToAdd, valueToAdd);
          }
          return this;
        },
        set(key, value2) {
          if (!shallow && !/* @__PURE__ */ isShallow(value2) && !/* @__PURE__ */ isReadonly(value2)) {
            value2 = /* @__PURE__ */ toRaw(value2);
          }
          const target = /* @__PURE__ */ toRaw(this);
          const { has, get } = getProto(target);
          let hadKey = has.call(target, key);
          if (!hadKey) {
            key = /* @__PURE__ */ toRaw(key);
            hadKey = has.call(target, key);
          }
          const oldValue = get.call(target, key);
          target.set(key, value2);
          if (!hadKey) {
            trigger(target, "add", key, value2);
          } else if (hasChanged(value2, oldValue)) {
            trigger(target, "set", key, value2);
          }
          return this;
        },
        delete(key) {
          const target = /* @__PURE__ */ toRaw(this);
          const { has, get } = getProto(target);
          let hadKey = has.call(target, key);
          if (!hadKey) {
            key = /* @__PURE__ */ toRaw(key);
            hadKey = has.call(target, key);
          }
          get ? get.call(target, key) : void 0;
          const result = target.delete(key);
          if (hadKey) {
            trigger(target, "delete", key, void 0);
          }
          return result;
        },
        clear() {
          const target = /* @__PURE__ */ toRaw(this);
          const hadItems = target.size !== 0;
          const result = target.clear();
          if (hadItems) {
            trigger(
              target,
              "clear",
              void 0,
              void 0
            );
          }
          return result;
        }
      }
    );
    const iteratorMethods = [
      "keys",
      "values",
      "entries",
      Symbol.iterator
    ];
    iteratorMethods.forEach((method) => {
      instrumentations[method] = createIterableMethod(method, readonly2, shallow);
    });
    return instrumentations;
  }
  function createInstrumentationGetter(isReadonly2, shallow) {
    const instrumentations = createInstrumentations(isReadonly2, shallow);
    return (target, key, receiver) => {
      if (key === "__v_isReactive") {
        return !isReadonly2;
      } else if (key === "__v_isReadonly") {
        return isReadonly2;
      } else if (key === "__v_isShallow") {
        return shallow;
      } else if (key === "__v_raw") {
        return target;
      }
      return Reflect.get(
        hasOwn(instrumentations, key) && key in target ? instrumentations : target,
        key,
        receiver
      );
    };
  }
  const mutableCollectionHandlers = {
    get: /* @__PURE__ */ createInstrumentationGetter(false, false)
  };
  const shallowCollectionHandlers = {
    get: /* @__PURE__ */ createInstrumentationGetter(false, true)
  };
  const readonlyCollectionHandlers = {
    get: /* @__PURE__ */ createInstrumentationGetter(true, false)
  };
  const shallowReadonlyCollectionHandlers = {
    get: /* @__PURE__ */ createInstrumentationGetter(true, true)
  };
  const reactiveMap = /* @__PURE__ */ new WeakMap();
  const shallowReactiveMap = /* @__PURE__ */ new WeakMap();
  const readonlyMap = /* @__PURE__ */ new WeakMap();
  const shallowReadonlyMap = /* @__PURE__ */ new WeakMap();
  function targetTypeMap(rawType) {
    switch (rawType) {
      case "Object":
      case "Array":
        return 1;
      case "Map":
      case "Set":
      case "WeakMap":
      case "WeakSet":
        return 2;
      default:
        return 0;
    }
  }
  // @__NO_SIDE_EFFECTS__
  function reactive(target) {
    if (/* @__PURE__ */ isReadonly(target)) {
      return target;
    }
    return createReactiveObject(
      target,
      false,
      mutableHandlers,
      mutableCollectionHandlers,
      reactiveMap
    );
  }
  // @__NO_SIDE_EFFECTS__
  function shallowReactive(target) {
    return createReactiveObject(
      target,
      false,
      shallowReactiveHandlers,
      shallowCollectionHandlers,
      shallowReactiveMap
    );
  }
  // @__NO_SIDE_EFFECTS__
  function readonly(target) {
    return createReactiveObject(
      target,
      true,
      readonlyHandlers,
      readonlyCollectionHandlers,
      readonlyMap
    );
  }
  // @__NO_SIDE_EFFECTS__
  function shallowReadonly(target) {
    return createReactiveObject(
      target,
      true,
      shallowReadonlyHandlers,
      shallowReadonlyCollectionHandlers,
      shallowReadonlyMap
    );
  }
  function createReactiveObject(target, isReadonly2, baseHandlers, collectionHandlers, proxyMap) {
    if (!isObject(target)) {
      return target;
    }
    if (target["__v_raw"] && !(isReadonly2 && target["__v_isReactive"])) {
      return target;
    }
    if (target["__v_skip"] || !Object.isExtensible(target)) {
      return target;
    }
    const existingProxy = proxyMap.get(target);
    if (existingProxy) {
      return existingProxy;
    }
    const targetType = targetTypeMap(toRawType(target));
    if (targetType === 0) {
      return target;
    }
    const proxy = new Proxy(
      target,
      targetType === 2 ? collectionHandlers : baseHandlers
    );
    proxyMap.set(target, proxy);
    return proxy;
  }
  // @__NO_SIDE_EFFECTS__
  function isReactive(value2) {
    if (/* @__PURE__ */ isReadonly(value2)) {
      return /* @__PURE__ */ isReactive(value2["__v_raw"]);
    }
    return !!(value2 && value2["__v_isReactive"]);
  }
  // @__NO_SIDE_EFFECTS__
  function isReadonly(value2) {
    return !!(value2 && value2["__v_isReadonly"]);
  }
  // @__NO_SIDE_EFFECTS__
  function isShallow(value2) {
    return !!(value2 && value2["__v_isShallow"]);
  }
  // @__NO_SIDE_EFFECTS__
  function isProxy(value2) {
    return value2 ? !!value2["__v_raw"] : false;
  }
  // @__NO_SIDE_EFFECTS__
  function toRaw(observed) {
    const raw = observed && observed["__v_raw"];
    return raw ? /* @__PURE__ */ toRaw(raw) : observed;
  }
  function markRaw(value2) {
    if (!hasOwn(value2, "__v_skip") && Object.isExtensible(value2)) {
      def(value2, "__v_skip", true);
    }
    return value2;
  }
  const toReactive = (value2) => isObject(value2) ? /* @__PURE__ */ reactive(value2) : value2;
  const toReadonly = (value2) => isObject(value2) ? /* @__PURE__ */ readonly(value2) : value2;
  // @__NO_SIDE_EFFECTS__
  function isRef(r) {
    return r ? r["__v_isRef"] === true : false;
  }
  // @__NO_SIDE_EFFECTS__
  function ref(value2) {
    return createRef(value2, false);
  }
  function createRef(rawValue, shallow) {
    if (/* @__PURE__ */ isRef(rawValue)) {
      return rawValue;
    }
    return new RefImpl(rawValue, shallow);
  }
  class RefImpl {
    constructor(value2, isShallow2) {
      this.dep = new Dep();
      this["__v_isRef"] = true;
      this["__v_isShallow"] = false;
      this._rawValue = isShallow2 ? value2 : /* @__PURE__ */ toRaw(value2);
      this._value = isShallow2 ? value2 : toReactive(value2);
      this["__v_isShallow"] = isShallow2;
    }
    get value() {
      {
        this.dep.track();
      }
      return this._value;
    }
    set value(newValue) {
      const oldValue = this._rawValue;
      const useDirectValue = this["__v_isShallow"] || /* @__PURE__ */ isShallow(newValue) || /* @__PURE__ */ isReadonly(newValue);
      newValue = useDirectValue ? newValue : /* @__PURE__ */ toRaw(newValue);
      if (hasChanged(newValue, oldValue)) {
        this._rawValue = newValue;
        this._value = useDirectValue ? newValue : toReactive(newValue);
        {
          this.dep.trigger();
        }
      }
    }
  }
  function unref(ref2) {
    return /* @__PURE__ */ isRef(ref2) ? ref2.value : ref2;
  }
  const shallowUnwrapHandlers = {
    get: (target, key, receiver) => key === "__v_raw" ? target : unref(Reflect.get(target, key, receiver)),
    set: (target, key, value2, receiver) => {
      const oldValue = target[key];
      if (/* @__PURE__ */ isRef(oldValue) && !/* @__PURE__ */ isRef(value2)) {
        oldValue.value = value2;
        return true;
      } else {
        return Reflect.set(target, key, value2, receiver);
      }
    }
  };
  function proxyRefs(objectWithRefs) {
    return /* @__PURE__ */ isReactive(objectWithRefs) ? objectWithRefs : new Proxy(objectWithRefs, shallowUnwrapHandlers);
  }
  class ComputedRefImpl {
    constructor(fn, setter, isSSR) {
      this.fn = fn;
      this.setter = setter;
      this._value = void 0;
      this.dep = new Dep(this);
      this.__v_isRef = true;
      this.deps = void 0;
      this.depsTail = void 0;
      this.flags = 16;
      this.globalVersion = globalVersion - 1;
      this.next = void 0;
      this.effect = this;
      this["__v_isReadonly"] = !setter;
      this.isSSR = isSSR;
    }
    /**
     * @internal
     */
    notify() {
      this.flags |= 16;
      if (!(this.flags & 8) && // avoid infinite self recursion
      activeSub !== this) {
        batch(this, true);
        return true;
      }
    }
    get value() {
      const link = this.dep.track();
      refreshComputed(this);
      if (link) {
        link.version = this.dep.version;
      }
      return this._value;
    }
    set value(newValue) {
      if (this.setter) {
        this.setter(newValue);
      }
    }
  }
  // @__NO_SIDE_EFFECTS__
  function computed$1(getterOrOptions, debugOptions, isSSR = false) {
    let getter;
    let setter;
    if (isFunction(getterOrOptions)) {
      getter = getterOrOptions;
    } else {
      getter = getterOrOptions.get;
      setter = getterOrOptions.set;
    }
    const cRef = new ComputedRefImpl(getter, setter, isSSR);
    return cRef;
  }
  const INITIAL_WATCHER_VALUE = {};
  const cleanupMap = /* @__PURE__ */ new WeakMap();
  let activeWatcher = void 0;
  function onWatcherCleanup(cleanupFn, failSilently = false, owner = activeWatcher) {
    if (owner) {
      let cleanups = cleanupMap.get(owner);
      if (!cleanups) cleanupMap.set(owner, cleanups = []);
      cleanups.push(cleanupFn);
    }
  }
  function watch$1(source, cb, options = EMPTY_OBJ) {
    const { immediate, deep, once, scheduler, augmentJob, call, onStop } = options;
    const reactiveGetter = (source2) => {
      if (deep) return source2;
      if (/* @__PURE__ */ isShallow(source2) || deep === false || deep === 0)
        return traverse(source2, 1);
      return traverse(source2);
    };
    let effect2;
    let getter;
    let cleanup;
    let boundCleanup;
    let forceTrigger = false;
    let isMultiSource = false;
    if (/* @__PURE__ */ isRef(source)) {
      getter = () => source.value;
      forceTrigger = /* @__PURE__ */ isShallow(source);
    } else if (/* @__PURE__ */ isReactive(source)) {
      getter = () => reactiveGetter(source);
      forceTrigger = true;
    } else if (isArray(source)) {
      isMultiSource = true;
      forceTrigger = source.some((s) => /* @__PURE__ */ isReactive(s) || /* @__PURE__ */ isShallow(s));
      getter = () => source.map((s) => {
        if (/* @__PURE__ */ isRef(s)) {
          return s.value;
        } else if (/* @__PURE__ */ isReactive(s)) {
          return reactiveGetter(s);
        } else if (isFunction(s)) {
          return call ? call(s, 2) : s();
        } else ;
      });
    } else if (isFunction(source)) {
      if (cb) {
        getter = call ? () => call(source, 2) : source;
      } else {
        getter = () => {
          if (cleanup) {
            pauseTracking();
            try {
              cleanup();
            } finally {
              resetTracking();
            }
          }
          const currentEffect = activeWatcher;
          activeWatcher = effect2;
          try {
            return call ? call(source, 3, [boundCleanup]) : source(boundCleanup);
          } finally {
            activeWatcher = currentEffect;
          }
        };
      }
    } else {
      getter = NOOP;
    }
    if (cb && deep) {
      const baseGetter = getter;
      const depth = deep === true ? Infinity : deep;
      getter = () => traverse(baseGetter(), isMultiSource ? depth + 1 : depth);
    }
    const scope = getCurrentScope();
    const watchHandle = () => {
      effect2.stop();
      if (scope && scope.active) {
        remove(scope.effects, effect2);
      }
    };
    let onceCallbackInvoked = false;
    if (once && cb) {
      const _cb = cb;
      cb = (...args) => {
        onceCallbackInvoked = true;
        try {
          return _cb(...args);
        } finally {
          watchHandle();
        }
      };
    }
    let oldValue = isMultiSource ? new Array(source.length).fill(INITIAL_WATCHER_VALUE) : INITIAL_WATCHER_VALUE;
    const job = (immediateFirstRun) => {
      if (onceCallbackInvoked || !(effect2.flags & 1) || !effect2.dirty && !immediateFirstRun) {
        return;
      }
      if (cb) {
        const newValue = effect2.run();
        if (immediateFirstRun || deep || forceTrigger || (isMultiSource ? newValue.some((v, i) => hasChanged(v, oldValue[i])) : hasChanged(newValue, oldValue))) {
          const currentWatcher = activeWatcher;
          pauseTracking();
          try {
            if (cleanup) {
              cleanup();
            }
            activeWatcher = effect2;
            const args = [
              newValue,
              // pass undefined as the old value when it's changed for the first time
              oldValue === INITIAL_WATCHER_VALUE ? void 0 : isMultiSource && oldValue[0] === INITIAL_WATCHER_VALUE ? [] : oldValue,
              boundCleanup
            ];
            oldValue = newValue;
            call ? call(cb, 3, args) : (
              // @ts-expect-error
              cb(...args)
            );
          } finally {
            activeWatcher = currentWatcher;
            resetTracking();
          }
        }
      } else {
        effect2.run();
      }
    };
    if (augmentJob) {
      augmentJob(job);
    }
    effect2 = new ReactiveEffect(getter);
    effect2.scheduler = scheduler ? () => scheduler(job, false) : job;
    boundCleanup = (fn) => onWatcherCleanup(fn, false, effect2);
    cleanup = effect2.onStop = () => {
      const cleanups = cleanupMap.get(effect2);
      if (cleanups) {
        if (call) {
          call(cleanups, 4);
        } else {
          for (const cleanup2 of cleanups) cleanup2();
        }
        cleanupMap.delete(effect2);
      }
    };
    if (onStop) {
      effect2.onStop = () => {
        cleanup();
        onStop();
      };
    }
    if (cb) {
      if (immediate) {
        job(true);
      } else {
        oldValue = effect2.run();
      }
    } else if (scheduler) {
      scheduler(job.bind(null, true), true);
    } else {
      effect2.run();
    }
    watchHandle.pause = effect2.pause.bind(effect2);
    watchHandle.resume = effect2.resume.bind(effect2);
    watchHandle.stop = watchHandle;
    return watchHandle;
  }
  function traverse(value2, depth = Infinity, seen) {
    if (depth <= 0 || !isObject(value2) || value2["__v_skip"]) {
      return value2;
    }
    seen = seen || /* @__PURE__ */ new Map();
    if ((seen.get(value2) || 0) >= depth) {
      return value2;
    }
    seen.set(value2, depth);
    depth--;
    if (/* @__PURE__ */ isRef(value2)) {
      traverse(value2.value, depth, seen);
    } else if (isArray(value2)) {
      if (/* @__PURE__ */ isReactive(value2) && !/* @__PURE__ */ isReadonly(value2) && !/* @__PURE__ */ isShallow(value2)) {
        const raw = /* @__PURE__ */ toRaw(value2);
        track(raw, "iterate", ARRAY_ITERATE_KEY);
        for (let i = 0; i < raw.length; i++) {
          const item = raw[i];
          traverse(/* @__PURE__ */ isRef(item) ? item : toReactive(item), depth, seen);
        }
      } else {
        for (let i = 0; i < value2.length; i++) {
          traverse(value2[i], depth, seen);
        }
      }
    } else if (isSet(value2) || isMap(value2)) {
      value2.forEach((v) => {
        traverse(v, depth, seen);
      });
    } else if (isPlainObject(value2)) {
      for (const key in value2) {
        traverse(value2[key], depth, seen);
      }
      const raw = /* @__PURE__ */ toRaw(value2);
      for (const key of Object.getOwnPropertySymbols(raw)) {
        if (Object.prototype.propertyIsEnumerable.call(raw, key)) {
          traverse(value2[key], depth, seen);
        }
      }
    }
    return value2;
  }
  const stack = [];
  let isWarning = false;
  function warn$1(msg, ...args) {
    if (isWarning) return;
    isWarning = true;
    pauseTracking();
    const instance = stack.length ? stack[stack.length - 1].component : null;
    const appWarnHandler = instance && instance.appContext.config.warnHandler;
    const trace = getComponentTrace();
    if (appWarnHandler) {
      callWithErrorHandling(
        appWarnHandler,
        instance,
        11,
        [
          // eslint-disable-next-line no-restricted-syntax
          msg + args.map((a) => {
            var _a, _b;
            return (_b = (_a = a.toString) == null ? void 0 : _a.call(a)) != null ? _b : JSON.stringify(a);
          }).join(""),
          instance && instance.proxy,
          trace.map(
            ({ vnode }) => `at <${formatComponentName(instance, vnode.type)}>`
          ).join("\n"),
          trace
        ]
      );
    } else {
      const warnArgs = [`[Vue warn]: ${msg}`, ...args];
      if (trace.length && // avoid spamming console during tests
      true) {
        warnArgs.push(`
`, ...formatTrace(trace));
      }
      console.warn(...warnArgs);
    }
    resetTracking();
    isWarning = false;
  }
  function getComponentTrace() {
    let currentVNode = stack[stack.length - 1];
    if (!currentVNode) {
      return [];
    }
    const normalizedStack = [];
    while (currentVNode) {
      const last = normalizedStack[0];
      if (last && last.vnode === currentVNode) {
        last.recurseCount++;
      } else {
        normalizedStack.push({
          vnode: currentVNode,
          recurseCount: 0
        });
      }
      const parentInstance = currentVNode.component && currentVNode.component.parent;
      currentVNode = parentInstance && parentInstance.vnode;
    }
    return normalizedStack;
  }
  function formatTrace(trace) {
    const logs = [];
    trace.forEach((entry, i) => {
      logs.push(...i === 0 ? [] : [`
`], ...formatTraceEntry(entry));
    });
    return logs;
  }
  function formatTraceEntry({ vnode, recurseCount }) {
    const postfix = recurseCount > 0 ? `... (${recurseCount} recursive calls)` : ``;
    const isRoot = vnode.component ? vnode.component.parent == null : false;
    const open = ` at <${formatComponentName(
      vnode.component,
      vnode.type,
      isRoot
    )}`;
    const close = `>` + postfix;
    return vnode.props ? [open, ...formatProps(vnode.props), close] : [open + close];
  }
  function formatProps(props) {
    const res = [];
    const keys = Object.keys(props);
    keys.slice(0, 3).forEach((key) => {
      res.push(...formatProp(key, props[key]));
    });
    if (keys.length > 3) {
      res.push(` ...`);
    }
    return res;
  }
  function formatProp(key, value2, raw) {
    if (isString(value2)) {
      value2 = JSON.stringify(value2);
      return raw ? value2 : [`${key}=${value2}`];
    } else if (typeof value2 === "number" || typeof value2 === "boolean" || value2 == null) {
      return raw ? value2 : [`${key}=${value2}`];
    } else if (/* @__PURE__ */ isRef(value2)) {
      value2 = formatProp(key, /* @__PURE__ */ toRaw(value2.value), true);
      return raw ? value2 : [`${key}=Ref<`, value2, `>`];
    } else if (isFunction(value2)) {
      return [`${key}=fn${value2.name ? `<${value2.name}>` : ``}`];
    } else {
      value2 = /* @__PURE__ */ toRaw(value2);
      return raw ? value2 : [`${key}=`, value2];
    }
  }
  function callWithErrorHandling(fn, instance, type, args) {
    try {
      return args ? fn(...args) : fn();
    } catch (err) {
      handleError(err, instance, type);
    }
  }
  function callWithAsyncErrorHandling(fn, instance, type, args) {
    if (isFunction(fn)) {
      const res = callWithErrorHandling(fn, instance, type, args);
      if (res && isPromise(res)) {
        res.catch((err) => {
          handleError(err, instance, type, void 0, true);
        });
      }
      return res;
    }
    if (isArray(fn)) {
      const values = [];
      for (let i = 0; i < fn.length; i++) {
        values.push(callWithAsyncErrorHandling(fn[i], instance, type, args));
      }
      return values;
    }
  }
  function handleError(err, instance, type, throwInDev = true, isAsyncError = false) {
    const contextVNode = instance ? instance.vnode : null;
    const { errorHandler, throwUnhandledErrorInProduction } = instance && instance.appContext.config || EMPTY_OBJ;
    if (instance) {
      let cur = instance.parent;
      const exposedInstance = instance.proxy;
      const errorInfo = `https://vuejs.org/error-reference/#runtime-${type}`;
      while (cur) {
        const errorCapturedHooks = cur.ec;
        if (errorCapturedHooks && !cur.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
        // are deferred or discarded by Suspense.
        (!isAsyncError || cur.scope.active)) {
          for (let i = 0; i < errorCapturedHooks.length; i++) {
            if (errorCapturedHooks[i](err, exposedInstance, errorInfo) === false) {
              return;
            }
          }
        }
        cur = cur.parent;
      }
      if (errorHandler) {
        pauseTracking();
        callWithErrorHandling(errorHandler, null, 10, [
          err,
          exposedInstance,
          errorInfo
        ]);
        resetTracking();
        return;
      }
    }
    logError(err, type, contextVNode, throwInDev, throwUnhandledErrorInProduction);
  }
  function logError(err, type, contextVNode, throwInDev = true, throwInProd = false) {
    if (throwInProd) {
      throw err;
    } else {
      console.error(err);
    }
  }
  const queue = [];
  let flushIndex = -1;
  const pendingPostFlushCbs = [];
  let activePostFlushCbs = null;
  let postFlushIndex = 0;
  const resolvedPromise = /* @__PURE__ */ Promise.resolve();
  let currentFlushPromise = null;
  function nextTick(fn) {
    const p2 = currentFlushPromise || resolvedPromise;
    return fn ? p2.then(this ? fn.bind(this) : fn) : p2;
  }
  function findInsertionIndex(id) {
    let start = flushIndex + 1;
    let end = queue.length;
    while (start < end) {
      const middle = start + end >>> 1;
      const middleJob = queue[middle];
      const middleJobId = getId(middleJob);
      if (middleJobId < id || middleJobId === id && middleJob.flags & 2) {
        start = middle + 1;
      } else {
        end = middle;
      }
    }
    return start;
  }
  function queueJob(job) {
    if (!(job.flags & 1)) {
      const jobId = getId(job);
      const lastJob = queue[queue.length - 1];
      if (!lastJob || // fast path when the job id is larger than the tail
      !(job.flags & 2) && jobId >= getId(lastJob)) {
        queue.push(job);
      } else {
        queue.splice(findInsertionIndex(jobId), 0, job);
      }
      job.flags |= 1;
      queueFlush();
    }
  }
  function queueFlush() {
    if (!currentFlushPromise) {
      currentFlushPromise = resolvedPromise.then(flushJobs);
    }
  }
  function queuePostFlushCb(cb) {
    if (!isArray(cb)) {
      if (activePostFlushCbs && cb.id === -1) {
        activePostFlushCbs.splice(postFlushIndex + 1, 0, cb);
      } else if (!(cb.flags & 1)) {
        pendingPostFlushCbs.push(cb);
        cb.flags |= 1;
      }
    } else {
      for (let i = 0; i < cb.length; i++) {
        pendingPostFlushCbs.push(cb[i]);
      }
    }
    queueFlush();
  }
  function flushPreFlushCbs(instance, minUid, seen, i = flushIndex + 1) {
    for (; i < queue.length; i++) {
      const cb = queue[i];
      if (cb && cb.flags & 2) {
        if (instance && cb.id !== instance.uid || minUid !== void 0 && !(cb.id >= minUid)) {
          continue;
        }
        queue.splice(i, 1);
        i = instance ? i - 1 : flushIndex;
        if (cb.flags & 4) {
          cb.flags &= -2;
        }
        cb();
        if (!(cb.flags & 4)) {
          cb.flags &= -2;
        }
      }
    }
  }
  function flushPostFlushCbs(seen, skip, minUid = 0) {
    if (pendingPostFlushCbs.length) {
      let cbs = pendingPostFlushCbs;
      let kept = 0;
      if (skip) {
        cbs = [];
        for (let i = 0; i < pendingPostFlushCbs.length; i++) {
          const cb = pendingPostFlushCbs[i];
          if (cb.i !== void 0 ? !cb.i || cb.i.uid < minUid : skip.has(cb)) {
            pendingPostFlushCbs[kept++] = cb;
          } else {
            cbs.push(cb);
          }
        }
      }
      const deduped = [...new Set(cbs)].sort((a, b) => getId(a) - getId(b));
      pendingPostFlushCbs.length = kept;
      if (activePostFlushCbs) {
        for (let i = 0; i < deduped.length; i++) {
          activePostFlushCbs.push(deduped[i]);
        }
        return;
      }
      activePostFlushCbs = deduped;
      for (postFlushIndex = 0; postFlushIndex < activePostFlushCbs.length; postFlushIndex++) {
        const cb = activePostFlushCbs[postFlushIndex];
        if (cb.flags & 4) {
          cb.flags &= -2;
        }
        if (!(cb.flags & 8)) cb();
        cb.flags &= -2;
      }
      activePostFlushCbs = null;
      postFlushIndex = 0;
    }
  }
  let isFlushing = false;
  function flushOnAppMount(fn, minUid) {
    if (isFlushing) {
      fn();
      return;
    }
    const queued = minUid === void 0 ? void 0 : new Set(pendingPostFlushCbs);
    fn();
    isFlushing = true;
    try {
      flushPreFlushCbs(void 0, minUid);
      flushPostFlushCbs(void 0, queued, minUid);
    } finally {
      isFlushing = false;
    }
  }
  const getId = (job) => job.id == null ? job.flags & 2 ? -1 : Infinity : job.id;
  function flushJobs(seen) {
    try {
      for (flushIndex = 0; flushIndex < queue.length; flushIndex++) {
        const job = queue[flushIndex];
        if (job && !(job.flags & 8)) {
          if (false) ;
          if (job.flags & 4) {
            job.flags &= ~1;
          }
          callWithErrorHandling(
            job,
            job.i,
            job.i ? 15 : 14
          );
          if (!(job.flags & 4)) {
            job.flags &= ~1;
          }
        }
      }
    } finally {
      for (; flushIndex < queue.length; flushIndex++) {
        const job = queue[flushIndex];
        if (job) {
          job.flags &= -2;
        }
      }
      flushIndex = -1;
      queue.length = 0;
      flushPostFlushCbs();
      currentFlushPromise = null;
      if (queue.length || pendingPostFlushCbs.length) {
        flushJobs();
      }
    }
  }
  let currentRenderingInstance = null;
  let currentScopeId = null;
  function setCurrentRenderingInstance(instance) {
    const prev = currentRenderingInstance;
    currentRenderingInstance = instance;
    currentScopeId = instance && instance.type.__scopeId || null;
    return prev;
  }
  function withCtx(fn, ctx = currentRenderingInstance, isNonScopedSlot) {
    if (!ctx) return fn;
    if (fn._n) {
      return fn;
    }
    const renderFnWithContext = (...args) => {
      if (renderFnWithContext._d) {
        setBlockTracking(-1);
      }
      const prevInstance = setCurrentRenderingInstance(ctx);
      const prevStackSize = blockStack.length;
      let res;
      try {
        res = fn(...args);
      } finally {
        for (let i = blockStack.length; i > prevStackSize; i--) closeBlock();
        setCurrentRenderingInstance(prevInstance);
        if (renderFnWithContext._d) {
          setBlockTracking(1);
        }
      }
      return res;
    };
    renderFnWithContext._n = true;
    renderFnWithContext._c = true;
    renderFnWithContext._d = true;
    return renderFnWithContext;
  }
  function invokeDirectiveHook(vnode, prevVNode, instance, name) {
    let hookVNode = vnode;
    if (name === "beforeMount") {
      vnode._mount = vnode;
    } else if (name === "beforeUpdate") {
      const mount = prevVNode && prevVNode._mount;
      if (mount) {
        mount._latest = vnode;
        vnode._mount = mount;
      }
    } else if (name === "mounted") {
      const latest = vnode._latest;
      vnode._mount = vnode._latest = void 0;
      if (latest) {
        hookVNode = latest;
        latest._mount = void 0;
      }
    }
    const bindings = hookVNode.dirs;
    const oldBindings = prevVNode && prevVNode.dirs;
    for (let i = 0; i < bindings.length; i++) {
      let binding = bindings[i];
      if (oldBindings) {
        binding.oldValue = oldBindings[i].value;
      } else if (name === "mounted" && binding.oldValue !== void 0) {
        binding = extend({}, binding, { oldValue: void 0 });
      }
      let hook = binding.dir[name];
      if (hook) {
        pauseTracking();
        callWithAsyncErrorHandling(hook, instance, 8, [
          vnode.el,
          binding,
          hookVNode,
          prevVNode
        ]);
        resetTracking();
      }
    }
  }
  function provide(key, value2) {
    if (currentInstance) {
      let provides = currentInstance.provides;
      const parentProvides = currentInstance.parent && currentInstance.parent.provides;
      if (parentProvides === provides) {
        provides = currentInstance.provides = Object.create(parentProvides);
      }
      provides[key] = value2;
    }
  }
  function inject(key, defaultValue, treatDefaultAsFactory = false) {
    const instance = getCurrentInstance();
    if (instance || currentApp) {
      let provides = currentApp ? currentApp._context.provides : instance ? instance.parent == null || instance.ce ? instance.vnode.appContext && instance.vnode.appContext.provides : instance.parent.provides : void 0;
      if (provides && key in provides) {
        return provides[key];
      } else if (arguments.length > 1) {
        return treatDefaultAsFactory && isFunction(defaultValue) ? defaultValue.call(instance && instance.proxy) : defaultValue;
      } else ;
    }
  }
  const ssrContextKey = /* @__PURE__ */ Symbol.for("v-scx");
  const useSSRContext = () => {
    {
      const ctx = inject(ssrContextKey);
      return ctx;
    }
  };
  function watch(source, cb, options) {
    return doWatch(source, cb, options);
  }
  function doWatch(source, cb, options = EMPTY_OBJ) {
    const { immediate, deep, flush, once } = options;
    const baseWatchOptions = extend({}, options);
    const runsImmediately = cb && immediate || !cb && flush !== "post";
    let ssrCleanup;
    if (isInSSRComponentSetup) {
      if (flush === "sync") {
        const ctx = useSSRContext();
        ssrCleanup = ctx.__watcherHandles || (ctx.__watcherHandles = []);
      } else if (!runsImmediately) {
        const watchStopHandle = () => {
        };
        watchStopHandle.stop = NOOP;
        watchStopHandle.resume = NOOP;
        watchStopHandle.pause = NOOP;
        return watchStopHandle;
      }
    }
    let instance = currentInstance;
    let watcherJob;
    if (instance && getCurrentScope() !== instance.scope) {
      if (instance.scope.active) {
        const ownerScope = instance.scope.run(() => new EffectScope());
        ownerScope.run(
          () => onScopeDispose(
            () => (
              // deferred: the watchers this unmount stops still report to the owner
              Promise.resolve().then(() => {
                instance = null;
                if (watcherJob) watcherJob.i = null;
              })
            )
          )
        );
        baseWatchOptions.onStop = () => ownerScope.stop();
      } else {
        instance = null;
      }
    }
    baseWatchOptions.call = (fn, type, args) => callWithAsyncErrorHandling(fn, instance, type, args);
    let isPre = false;
    if (flush === "post") {
      baseWatchOptions.scheduler = (job) => {
        job.i = instance;
        queuePostRenderEffect(job, instance && instance.suspense);
      };
    } else if (flush !== "sync") {
      isPre = true;
      baseWatchOptions.scheduler = (job, isFirstRun) => {
        if (isFirstRun) {
          job();
        } else {
          queueJob(job);
        }
      };
    }
    baseWatchOptions.augmentJob = (job) => {
      watcherJob = job;
      if (cb) {
        job.flags |= 4;
      }
      if (isPre) {
        job.flags |= 2;
        if (instance) {
          job.id = instance.uid;
          job.i = instance;
        }
      }
    };
    const watchHandle = watch$1(source, cb, baseWatchOptions);
    if (isInSSRComponentSetup) {
      if (ssrCleanup) {
        ssrCleanup.push(watchHandle);
      } else if (runsImmediately) {
        watchHandle();
      }
    }
    return watchHandle;
  }
  function instanceWatch(source, value2, options) {
    const publicThis = this.proxy;
    const getter = isString(source) ? source.includes(".") ? createPathGetter(publicThis, source) : () => publicThis[source] : source.bind(publicThis, publicThis);
    let cb;
    if (isFunction(value2)) {
      cb = value2;
    } else {
      cb = value2.handler;
      options = value2;
    }
    const reset = setCurrentInstance(this);
    const res = doWatch(getter, cb.bind(publicThis), options);
    reset();
    return res;
  }
  function createPathGetter(ctx, path) {
    const segments = path.split(".");
    return () => {
      let cur = ctx;
      for (let i = 0; i < segments.length && cur; i++) {
        cur = cur[segments[i]];
      }
      return cur;
    };
  }
  const TeleportEndKey = /* @__PURE__ */ Symbol("_vte");
  const isTeleport = (type) => type.__isTeleport;
  const leaveCbKey = /* @__PURE__ */ Symbol("_leaveCb");
  function findNonCommentChild(children) {
    let child = children[0];
    if (children.length > 1) {
      for (const c of children) {
        if (c.type !== Comment) {
          child = c;
          break;
        }
      }
    }
    return child;
  }
  function getInnerChild$1(vnode) {
    if (!isKeepAlive(vnode)) {
      if (isTeleport(vnode.type) && vnode.children) {
        return findNonCommentChild(vnode.children);
      }
      return vnode;
    }
    if (vnode.component) {
      return vnode.component.subTree;
    }
    const { shapeFlag, children } = vnode;
    if (children) {
      if (shapeFlag & 16) {
        return children[0];
      }
      if (shapeFlag & 32 && isFunction(children.default)) {
        return children.default();
      }
    }
  }
  function setTransitionHooks(vnode, hooks) {
    if (vnode.shapeFlag & 6 && vnode.component) {
      vnode.transition = hooks;
      const subTree = vnode.component.subTree;
      setTransitionHooks(
        isTeleport(subTree.type) ? getInnerChild$1(subTree) || subTree : subTree,
        hooks
      );
    } else if (vnode.shapeFlag & 128) {
      const suspense = vnode.suspense;
      if (suspense) {
        const branch = suspense.isHydrating ? suspense.pendingBranch : suspense.activeBranch;
        if (branch) {
          setTransitionHooks(branch, hooks.clone(branch));
        }
      } else {
        vnode.ssContent.transition = hooks.clone(vnode.ssContent);
        vnode.ssFallback.transition = hooks.clone(vnode.ssFallback);
      }
    } else {
      vnode.transition = hooks;
      if (vnode.type === Fragment && isArray(vnode.children)) {
        const child = filterSingleRoot(vnode.children, false);
        if (child) {
          setTransitionHooks(child, hooks);
        }
      }
    }
  }
  function getTransitionRoot(vnode) {
    if (vnode.component) {
      return getTransitionRoot(vnode.component.subTree);
    }
    if (vnode.type === Fragment) {
      const child = isArray(vnode.children) && filterSingleRoot(vnode.children, false);
      return child ? getTransitionRoot(child) : void 0;
    }
    if (vnode.type !== Comment) {
      return vnode;
    }
  }
  function markAsyncBoundary(instance) {
    instance.ids = [instance.ids[0] + instance.ids[2]++ + "-", 0, 0];
  }
  function isTemplateRefKey(refs, key) {
    let desc;
    return !!((desc = Object.getOwnPropertyDescriptor(refs, key)) && !desc.configurable);
  }
  const pendingSetRefMap = /* @__PURE__ */ new WeakMap();
  function setRef(rawRef, oldRawRef, parentSuspense, vnode, isUnmount = false) {
    if (isArray(rawRef)) {
      rawRef.forEach(
        (r, i) => setRef(
          r,
          oldRawRef && (isArray(oldRawRef) ? oldRawRef[i] : oldRawRef),
          parentSuspense,
          vnode,
          isUnmount
        )
      );
      return;
    }
    if (isAsyncWrapper(vnode) && !isUnmount) {
      if (vnode.shapeFlag & 512 && vnode.type.__asyncResolved && vnode.component.subTree.component) {
        setRef(rawRef, oldRawRef, parentSuspense, vnode.component.subTree);
      }
      return;
    }
    const refValue = vnode.shapeFlag & 4 ? getComponentPublicInstance(vnode.component) : vnode.el;
    const value2 = isUnmount ? null : refValue;
    const { i: owner, r: ref3 } = rawRef;
    const oldRef = oldRawRef && oldRawRef.r;
    const refs = owner.refs === EMPTY_OBJ ? owner.refs = {} : owner.refs;
    const setupState = owner.setupState;
    const rawSetupState = /* @__PURE__ */ toRaw(setupState);
    const canSetSetupRef = setupState === EMPTY_OBJ ? NO : (key) => {
      if (isTemplateRefKey(refs, key)) {
        return false;
      }
      return hasOwn(rawSetupState, key);
    };
    const canSetRef = (ref22, key) => {
      if (key && isTemplateRefKey(refs, key)) {
        return false;
      }
      return true;
    };
    if (oldRef != null && oldRef !== ref3) {
      invalidatePendingSetRef(oldRawRef);
      if (isString(oldRef)) {
        refs[oldRef] = null;
        if (canSetSetupRef(oldRef)) {
          setupState[oldRef] = null;
        }
      } else if (/* @__PURE__ */ isRef(oldRef)) {
        const oldRawRefAtom = oldRawRef;
        if (canSetRef(oldRef, oldRawRefAtom.k)) {
          oldRef.value = null;
        }
        if (oldRawRefAtom.k) refs[oldRawRefAtom.k] = null;
      }
    }
    if (isFunction(ref3)) {
      callWithErrorHandling(ref3, owner, 12, [value2, refs]);
    } else {
      const _isString = isString(ref3);
      const _isRef = /* @__PURE__ */ isRef(ref3);
      if (_isString || _isRef) {
        const doSet = () => {
          if (rawRef.f) {
            const existing = _isString ? canSetSetupRef(ref3) ? setupState[ref3] : refs[ref3] : canSetRef() || !rawRef.k ? ref3.value : refs[rawRef.k];
            if (isUnmount) {
              isArray(existing) && remove(existing, refValue);
            } else {
              if (!isArray(existing)) {
                if (_isString) {
                  refs[ref3] = [refValue];
                  if (canSetSetupRef(ref3)) {
                    setupState[ref3] = refs[ref3];
                  }
                } else {
                  const newVal = [refValue];
                  if (canSetRef(ref3, rawRef.k)) {
                    ref3.value = newVal;
                  }
                  if (rawRef.k) refs[rawRef.k] = newVal;
                }
              } else if (!existing.includes(refValue)) {
                existing.push(refValue);
              }
            }
          } else if (_isString) {
            refs[ref3] = value2;
            if (canSetSetupRef(ref3)) {
              setupState[ref3] = value2;
            }
          } else if (_isRef) {
            if (canSetRef(ref3, rawRef.k)) {
              ref3.value = value2;
            }
            if (rawRef.k) refs[rawRef.k] = value2;
          } else ;
        };
        if (value2) {
          const job = () => {
            doSet();
            pendingSetRefMap.delete(rawRef);
          };
          job.id = -1;
          pendingSetRefMap.set(rawRef, job);
          queuePostRenderEffect(job, parentSuspense);
        } else {
          invalidatePendingSetRef(rawRef);
          doSet();
        }
      }
    }
  }
  function invalidatePendingSetRef(rawRef) {
    const pendingSetRef = pendingSetRefMap.get(rawRef);
    if (pendingSetRef) {
      pendingSetRef.flags |= 8;
      pendingSetRefMap.delete(rawRef);
    }
  }
  getGlobalThis().requestIdleCallback || ((cb) => setTimeout(cb, 1));
  getGlobalThis().cancelIdleCallback || ((id) => clearTimeout(id));
  const isAsyncWrapper = (i) => !!i.type.__asyncLoader;
  const isKeepAlive = (vnode) => vnode.type.__isKeepAlive;
  function onActivated(hook, target) {
    registerKeepAliveHook(hook, "a", target);
  }
  function onDeactivated(hook, target) {
    registerKeepAliveHook(hook, "da", target);
  }
  function registerKeepAliveHook(hook, type, target = currentInstance) {
    const wrappedHook = hook.__wdc || (hook.__wdc = () => {
      let current = target;
      while (current) {
        if (current.isDeactivated) {
          return;
        }
        current = current.parent;
      }
      return hook();
    });
    injectHook(type, wrappedHook, target);
    if (target) {
      let current = target.parent;
      while (current && current.parent) {
        if (isKeepAlive(current.parent.vnode)) {
          injectToKeepAliveRoot(wrappedHook, type, target, current);
        }
        current = current.parent;
      }
    }
  }
  function injectToKeepAliveRoot(hook, type, target, keepAliveRoot) {
    const injected = injectHook(
      type,
      hook,
      keepAliveRoot,
      true
      /* prepend */
    );
    const removal = injectHook(
      "um",
      () => remove(keepAliveRoot[type], injected),
      target
    );
    removal.flags = 16;
  }
  function injectHook(type, hook, target = currentInstance, prepend = false) {
    if (target) {
      const hooks = target[type] || (target[type] = []);
      const wrappedHook = hook.__weh || (hook.__weh = (...args) => {
        pauseTracking();
        const reset = setCurrentInstance(target);
        const res = callWithAsyncErrorHandling(hook, target, type, args);
        reset();
        resetTracking();
        return res;
      });
      if (prepend) {
        hooks.unshift(wrappedHook);
      } else {
        hooks.push(wrappedHook);
      }
      return wrappedHook;
    }
  }
  const createHook = (lifecycle) => (hook, target = currentInstance) => {
    if (!isInSSRComponentSetup || lifecycle === "sp") {
      injectHook(lifecycle, (...args) => hook(...args), target);
    }
  };
  const onBeforeMount = createHook("bm");
  const onMounted = createHook("m");
  const onBeforeUpdate = createHook(
    "bu"
  );
  const onUpdated = createHook("u");
  const onBeforeUnmount = createHook(
    "bum"
  );
  const onUnmounted = createHook("um");
  const onServerPrefetch = createHook(
    "sp"
  );
  const onRenderTriggered = createHook("rtg");
  const onRenderTracked = createHook("rtc");
  function onErrorCaptured(hook, target = currentInstance) {
    injectHook("ec", hook, target);
  }
  const NULL_DYNAMIC_COMPONENT = /* @__PURE__ */ Symbol.for("v-ndc");
  function renderList(source, renderItem, cache, index) {
    let ret;
    const cached = cache;
    const sourceIsArray = isArray(source);
    if (sourceIsArray || isString(source)) {
      const sourceIsReactiveArray = sourceIsArray && /* @__PURE__ */ isReactive(source);
      let needsWrap = false;
      let isReadonlySource = false;
      if (sourceIsReactiveArray) {
        needsWrap = !/* @__PURE__ */ isShallow(source);
        isReadonlySource = /* @__PURE__ */ isReadonly(source);
        source = shallowReadArray(source);
      }
      ret = new Array(source.length);
      for (let i = 0, l = source.length; i < l; i++) {
        ret[i] = renderItem(
          needsWrap ? isReadonlySource ? toReadonly(toReactive(source[i])) : toReactive(source[i]) : source[i],
          i,
          void 0,
          cached
        );
      }
    } else if (typeof source === "number") {
      if (!Number.isInteger(source) || source < 0) {
        ret = [];
      } else {
        ret = new Array(source);
        for (let i = 0; i < source; i++) {
          ret[i] = renderItem(i + 1, i, void 0, cached);
        }
      }
    } else if (isObject(source)) {
      if (source[Symbol.iterator]) {
        ret = Array.from(
          source,
          (item, i) => renderItem(item, i, void 0, cached)
        );
      } else {
        const keys = Object.keys(source);
        ret = new Array(keys.length);
        for (let i = 0, l = keys.length; i < l; i++) {
          const key = keys[i];
          ret[i] = renderItem(source[key], key, i, cached);
        }
      }
    } else {
      ret = [];
    }
    return ret;
  }
  const getPublicInstance = (i) => {
    if (!i) return null;
    if (isStatefulComponent(i)) return getComponentPublicInstance(i);
    return getPublicInstance(i.parent);
  };
  const publicPropertiesMap = (
    // Move PURE marker to new line to workaround compiler discarding it
    // due to type annotation
    /* @__PURE__ */ extend(/* @__PURE__ */ Object.create(null), {
      $: (i) => i,
      $el: (i) => i.vnode.el,
      $data: (i) => i.data,
      $props: (i) => i.props,
      $attrs: (i) => i.attrs,
      $slots: (i) => i.slots,
      $refs: (i) => i.refs,
      $parent: (i) => getPublicInstance(i.parent),
      $root: (i) => getPublicInstance(i.root),
      $host: (i) => i.ce,
      $emit: (i) => i.emit,
      $options: (i) => resolveMergedOptions(i),
      $forceUpdate: (i) => i.f || (i.f = () => {
        queueJob(i.update);
      }),
      $nextTick: (i) => i.n || (i.n = nextTick.bind(i.proxy)),
      $watch: (i) => instanceWatch.bind(i)
    })
  );
  const hasSetupBinding = (state, key) => state !== EMPTY_OBJ && !state.__isScriptSetup && hasOwn(state, key);
  const PublicInstanceProxyHandlers = {
    get({ _: instance }, key) {
      if (key === "__v_skip") {
        return true;
      }
      const { ctx, setupState, data, props, accessCache, type, appContext } = instance;
      if (key[0] !== "$") {
        const n = accessCache[key];
        if (n !== void 0) {
          switch (n) {
            case 1:
              return setupState[key];
            case 2:
              return data[key];
            case 4:
              return ctx[key];
            case 3:
              return props[key];
          }
        } else if (hasSetupBinding(setupState, key)) {
          accessCache[key] = 1;
          return setupState[key];
        } else if (data !== EMPTY_OBJ && hasOwn(data, key)) {
          accessCache[key] = 2;
          return data[key];
        } else if (hasOwn(props, key)) {
          accessCache[key] = 3;
          return props[key];
        } else if (ctx !== EMPTY_OBJ && hasOwn(ctx, key)) {
          accessCache[key] = 4;
          return ctx[key];
        } else if (shouldCacheAccess) {
          accessCache[key] = 0;
        }
      }
      const publicGetter = publicPropertiesMap[key];
      let cssModule, globalProperties;
      if (publicGetter) {
        if (key === "$attrs") {
          track(instance.attrs, "get", "");
        }
        return publicGetter(instance);
      } else if (
        // css module (injected by vue-loader)
        (cssModule = type.__cssModules) && (cssModule = cssModule[key])
      ) {
        return cssModule;
      } else if (ctx !== EMPTY_OBJ && hasOwn(ctx, key)) {
        accessCache[key] = 4;
        return ctx[key];
      } else if (
        // global properties
        globalProperties = appContext.config.globalProperties, hasOwn(globalProperties, key)
      ) {
        {
          return globalProperties[key];
        }
      } else ;
    },
    set({ _: instance }, key, value2) {
      const { data, setupState, ctx } = instance;
      if (hasSetupBinding(setupState, key)) {
        setupState[key] = value2;
        return true;
      } else if (data !== EMPTY_OBJ && hasOwn(data, key)) {
        data[key] = value2;
        return true;
      } else if (hasOwn(instance.props, key)) {
        return false;
      }
      if (key[0] === "$" && key.slice(1) in instance) {
        return false;
      } else {
        {
          ctx[key] = value2;
        }
      }
      return true;
    },
    has({
      _: { data, setupState, accessCache, ctx, appContext, props, type }
    }, key) {
      let cssModules;
      return !!(accessCache[key] || data !== EMPTY_OBJ && key[0] !== "$" && hasOwn(data, key) || hasSetupBinding(setupState, key) || hasOwn(props, key) || hasOwn(ctx, key) || hasOwn(publicPropertiesMap, key) || hasOwn(appContext.config.globalProperties, key) || (cssModules = type.__cssModules) && cssModules[key]);
    },
    defineProperty(target, key, descriptor) {
      if (descriptor.get != null) {
        target._.accessCache[key] = 0;
      } else if (hasOwn(descriptor, "value")) {
        this.set(target, key, descriptor.value, null);
      }
      return Reflect.defineProperty(target, key, descriptor);
    }
  };
  function normalizePropsOrEmits(props) {
    return isArray(props) ? props.reduce(
      (normalized, p2) => (normalized[p2] = null, normalized),
      {}
    ) : props;
  }
  let shouldCacheAccess = true;
  function applyOptions(instance) {
    const options = resolveMergedOptions(instance);
    const publicThis = instance.proxy;
    const ctx = instance.ctx;
    shouldCacheAccess = false;
    if (options.beforeCreate) {
      callHook(options.beforeCreate, instance, "bc");
    }
    const {
      // state
      data: dataOptions,
      computed: computedOptions,
      methods,
      watch: watchOptions,
      provide: provideOptions,
      inject: injectOptions,
      // lifecycle
      created,
      beforeMount,
      mounted,
      beforeUpdate,
      updated,
      activated,
      deactivated,
      beforeDestroy,
      beforeUnmount,
      destroyed,
      unmounted,
      render,
      renderTracked,
      renderTriggered,
      errorCaptured,
      serverPrefetch,
      // public API
      expose,
      inheritAttrs,
      // assets
      components,
      directives,
      filters
    } = options;
    const checkDuplicateProperties = null;
    if (injectOptions) {
      resolveInjections(injectOptions, ctx, checkDuplicateProperties);
    }
    if (methods) {
      for (const key in methods) {
        const methodHandler = methods[key];
        if (isFunction(methodHandler)) {
          {
            ctx[key] = methodHandler.bind(publicThis);
          }
        }
      }
    }
    if (dataOptions) {
      const data = dataOptions.call(publicThis, publicThis);
      if (!isObject(data)) ;
      else {
        instance.data = /* @__PURE__ */ reactive(data);
      }
    }
    shouldCacheAccess = true;
    if (computedOptions) {
      for (const key in computedOptions) {
        const opt = computedOptions[key];
        const get = isFunction(opt) ? opt.bind(publicThis, publicThis) : isFunction(opt.get) ? opt.get.bind(publicThis, publicThis) : NOOP;
        const set = !isFunction(opt) && isFunction(opt.set) ? opt.set.bind(publicThis) : NOOP;
        const c = computed({
          get,
          set
        });
        Object.defineProperty(ctx, key, {
          enumerable: true,
          configurable: true,
          get: () => c.value,
          set: (v) => c.value = v
        });
      }
    }
    if (watchOptions) {
      for (const key in watchOptions) {
        createWatcher(watchOptions[key], ctx, publicThis, key);
      }
    }
    if (provideOptions) {
      const provides = isFunction(provideOptions) ? provideOptions.call(publicThis) : provideOptions;
      Reflect.ownKeys(provides).forEach((key) => {
        provide(key, provides[key]);
      });
    }
    if (created) {
      callHook(created, instance, "c");
    }
    function registerLifecycleHook(register, hook) {
      if (isArray(hook)) {
        hook.forEach((_hook) => register(_hook.bind(publicThis)));
      } else if (hook) {
        register(hook.bind(publicThis));
      }
    }
    registerLifecycleHook(onBeforeMount, beforeMount);
    registerLifecycleHook(onMounted, mounted);
    registerLifecycleHook(onBeforeUpdate, beforeUpdate);
    registerLifecycleHook(onUpdated, updated);
    registerLifecycleHook(onActivated, activated);
    registerLifecycleHook(onDeactivated, deactivated);
    registerLifecycleHook(onErrorCaptured, errorCaptured);
    registerLifecycleHook(onRenderTracked, renderTracked);
    registerLifecycleHook(onRenderTriggered, renderTriggered);
    registerLifecycleHook(onBeforeUnmount, beforeUnmount);
    registerLifecycleHook(onUnmounted, unmounted);
    registerLifecycleHook(onServerPrefetch, serverPrefetch);
    if (isArray(expose)) {
      if (expose.length) {
        const exposed = instance.exposed || (instance.exposed = {});
        expose.forEach((key) => {
          Object.defineProperty(exposed, key, {
            get: () => publicThis[key],
            set: (val) => publicThis[key] = val,
            enumerable: true
          });
        });
      } else if (!instance.exposed) {
        instance.exposed = {};
      }
    }
    if (render && instance.render === NOOP) {
      instance.render = render;
    }
    if (inheritAttrs != null) {
      instance.inheritAttrs = inheritAttrs;
    }
    if (components) instance.components = components;
    if (directives) instance.directives = directives;
    if (serverPrefetch) {
      markAsyncBoundary(instance);
    }
  }
  function resolveInjections(injectOptions, ctx, checkDuplicateProperties = NOOP) {
    if (isArray(injectOptions)) {
      injectOptions = normalizeInject(injectOptions);
    }
    for (const key in injectOptions) {
      const opt = injectOptions[key];
      let injected;
      if (isObject(opt)) {
        if ("default" in opt) {
          injected = inject(
            opt.from || key,
            opt.default,
            true
          );
        } else {
          injected = inject(opt.from || key);
        }
      } else {
        injected = inject(opt);
      }
      if (/* @__PURE__ */ isRef(injected)) {
        Object.defineProperty(ctx, key, {
          enumerable: true,
          configurable: true,
          get: () => injected.value,
          set: (v) => injected.value = v
        });
      } else {
        ctx[key] = injected;
      }
    }
  }
  function callHook(hook, instance, type) {
    callWithAsyncErrorHandling(
      isArray(hook) ? hook.map((h2) => h2.bind(instance.proxy)) : hook.bind(instance.proxy),
      instance,
      type
    );
  }
  function createWatcher(raw, ctx, publicThis, key) {
    let getter = key.includes(".") ? createPathGetter(publicThis, key) : () => publicThis[key];
    if (isString(raw)) {
      const handler = ctx[raw];
      if (isFunction(handler)) {
        {
          watch(getter, handler);
        }
      }
    } else if (isFunction(raw)) {
      {
        watch(getter, raw.bind(publicThis));
      }
    } else if (isObject(raw)) {
      if (isArray(raw)) {
        raw.forEach((r) => createWatcher(r, ctx, publicThis, key));
      } else {
        const handler = isFunction(raw.handler) ? raw.handler.bind(publicThis) : ctx[raw.handler];
        if (isFunction(handler)) {
          watch(getter, handler, raw);
        }
      }
    } else ;
  }
  function resolveMergedOptions(instance) {
    const base = instance.type;
    const { mixins, extends: extendsOptions } = base;
    const {
      mixins: globalMixins,
      optionsCache: cache,
      config: { optionMergeStrategies }
    } = instance.appContext;
    const cached = cache.get(base);
    let resolved;
    if (cached) {
      resolved = cached;
    } else if (!globalMixins.length && !mixins && !extendsOptions) {
      resolved = base;
    } else {
      resolved = {};
      if (globalMixins.length) {
        globalMixins.forEach(
          (m) => mergeOptions(resolved, m, optionMergeStrategies, true)
        );
      }
      mergeOptions(resolved, base, optionMergeStrategies);
    }
    if (isObject(base)) {
      cache.set(base, resolved);
    }
    return resolved;
  }
  function mergeOptions(to, from, strats, asMixin = false) {
    const { mixins, extends: extendsOptions } = from;
    if (extendsOptions) {
      mergeOptions(to, extendsOptions, strats, true);
    }
    if (mixins) {
      mixins.forEach(
        (m) => mergeOptions(to, m, strats, true)
      );
    }
    for (const key in from) {
      if (asMixin && key === "expose") ;
      else {
        const strat = internalOptionMergeStrats[key] || strats && strats[key];
        to[key] = strat ? strat(to[key], from[key]) : from[key];
      }
    }
    return to;
  }
  const internalOptionMergeStrats = {
    data: mergeDataFn,
    props: mergeEmitsOrPropsOptions,
    emits: mergeEmitsOrPropsOptions,
    // objects
    methods: mergeObjectOptions,
    computed: mergeObjectOptions,
    // lifecycle
    beforeCreate: mergeAsArray,
    created: mergeAsArray,
    beforeMount: mergeAsArray,
    mounted: mergeAsArray,
    beforeUpdate: mergeAsArray,
    updated: mergeAsArray,
    beforeDestroy: mergeAsArray,
    beforeUnmount: mergeAsArray,
    destroyed: mergeAsArray,
    unmounted: mergeAsArray,
    activated: mergeAsArray,
    deactivated: mergeAsArray,
    errorCaptured: mergeAsArray,
    serverPrefetch: mergeAsArray,
    // assets
    components: mergeObjectOptions,
    directives: mergeObjectOptions,
    // watch
    watch: mergeWatchOptions,
    // provide / inject
    provide: mergeDataFn,
    inject: mergeInject
  };
  function mergeDataFn(to, from) {
    if (!from) {
      return to;
    }
    if (!to) {
      return from;
    }
    return function mergedDataFn() {
      return extend(
        isFunction(to) ? to.call(this, this) : to,
        isFunction(from) ? from.call(this, this) : from
      );
    };
  }
  function mergeInject(to, from) {
    return mergeObjectOptions(normalizeInject(to), normalizeInject(from));
  }
  function normalizeInject(raw) {
    if (isArray(raw)) {
      const res = {};
      for (let i = 0; i < raw.length; i++) {
        res[raw[i]] = raw[i];
      }
      return res;
    }
    return raw;
  }
  function mergeAsArray(to, from) {
    return to ? [...new Set([].concat(to, from))] : from;
  }
  function mergeObjectOptions(to, from) {
    return to ? extend(/* @__PURE__ */ Object.create(null), to, from) : from;
  }
  function mergeEmitsOrPropsOptions(to, from) {
    if (to) {
      if (isArray(to) && isArray(from)) {
        return [.../* @__PURE__ */ new Set([...to, ...from])];
      }
      return extend(
        /* @__PURE__ */ Object.create(null),
        normalizePropsOrEmits(to),
        normalizePropsOrEmits(from != null ? from : {})
      );
    } else {
      return from;
    }
  }
  function mergeWatchOptions(to, from) {
    if (!to) return from;
    if (!from) return to;
    const merged = extend(/* @__PURE__ */ Object.create(null), to);
    for (const key in from) {
      merged[key] = mergeAsArray(to[key], from[key]);
    }
    return merged;
  }
  function createAppContext() {
    return {
      app: null,
      config: {
        isNativeTag: NO,
        performance: false,
        globalProperties: {},
        optionMergeStrategies: {},
        errorHandler: void 0,
        warnHandler: void 0,
        compilerOptions: {}
      },
      mixins: [],
      components: {},
      directives: {},
      provides: /* @__PURE__ */ Object.create(null),
      optionsCache: /* @__PURE__ */ new WeakMap(),
      propsCache: /* @__PURE__ */ new WeakMap(),
      emitsCache: /* @__PURE__ */ new WeakMap()
    };
  }
  let uid$1 = 0;
  function createAppAPI(render, hydrate) {
    return function createApp2(rootComponent, rootProps = null) {
      if (!isFunction(rootComponent)) {
        rootComponent = extend({}, rootComponent);
      }
      if (rootProps != null && !isObject(rootProps)) {
        rootProps = null;
      }
      const context = createAppContext();
      const installedPlugins = /* @__PURE__ */ new WeakSet();
      const pluginCleanupFns = [];
      let isMounted = false;
      const app = context.app = {
        _uid: uid$1++,
        _component: rootComponent,
        _props: rootProps,
        _container: null,
        _context: context,
        _instance: null,
        version,
        get config() {
          return context.config;
        },
        set config(v) {
        },
        use(plugin, ...options) {
          if (installedPlugins.has(plugin)) ;
          else if (plugin && isFunction(plugin.install)) {
            installedPlugins.add(plugin);
            plugin.install(app, ...options);
          } else if (isFunction(plugin)) {
            installedPlugins.add(plugin);
            plugin(app, ...options);
          } else ;
          return app;
        },
        mixin(mixin) {
          {
            if (!context.mixins.includes(mixin)) {
              context.mixins.push(mixin);
            }
          }
          return app;
        },
        component(name, component) {
          if (!component) {
            return context.components[name];
          }
          context.components[name] = component;
          return app;
        },
        directive(name, directive) {
          if (!directive) {
            return context.directives[name];
          }
          context.directives[name] = directive;
          return app;
        },
        mount(rootContainer, isHydrate, namespace) {
          if (!isMounted) {
            const vnode = app._ceVNode || createVNode(rootComponent, rootProps);
            vnode.appContext = context;
            if (namespace === true) {
              namespace = "svg";
            } else if (namespace === false) {
              namespace = void 0;
            }
            {
              render(vnode, rootContainer, namespace);
            }
            isMounted = true;
            app._container = rootContainer;
            rootContainer.__vue_app__ = app;
            return getComponentPublicInstance(vnode.component);
          }
        },
        onUnmount(cleanupFn) {
          pluginCleanupFns.push(cleanupFn);
        },
        unmount() {
          if (isMounted) {
            callWithAsyncErrorHandling(
              pluginCleanupFns,
              app._instance,
              16
            );
            render(null, app._container);
            delete app._container.__vue_app__;
          }
        },
        provide(key, value2) {
          context.provides[key] = value2;
          return app;
        },
        runWithContext(fn) {
          const lastApp = currentApp;
          currentApp = app;
          try {
            return fn();
          } finally {
            currentApp = lastApp;
          }
        }
      };
      return app;
    };
  }
  let currentApp = null;
  const getModelModifiers = (props, modelName) => {
    return modelName === "modelValue" || modelName === "model-value" ? props.modelModifiers : props[`${modelName}Modifiers`] || props[`${camelize(modelName)}Modifiers`] || props[`${hyphenate(modelName)}Modifiers`];
  };
  function emit(instance, event2, ...rawArgs) {
    if (instance.isUnmounted) return;
    const props = instance.vnode.props || EMPTY_OBJ;
    let args = rawArgs;
    const isModelListener2 = event2.startsWith("update:");
    const modifiers = isModelListener2 && getModelModifiers(props, event2.slice(7));
    if (modifiers) {
      if (modifiers.trim) {
        args = rawArgs.map((a) => isString(a) ? a.trim() : a);
      }
      if (modifiers.number) {
        args = args.map(looseToNumber);
      }
    }
    let handlerName;
    let handler = props[handlerName = toHandlerKey(event2)] || // also try camelCase event handler (#2249)
    props[handlerName = toHandlerKey(camelize(event2))];
    if (!handler && isModelListener2) {
      handler = props[handlerName = toHandlerKey(hyphenate(event2))];
    }
    if (handler) {
      callWithAsyncErrorHandling(
        handler,
        instance,
        6,
        args
      );
    }
    const onceHandler = props[handlerName + `Once`];
    if (onceHandler) {
      if (!instance.emitted) {
        instance.emitted = {};
      } else if (instance.emitted[handlerName]) {
        return;
      }
      instance.emitted[handlerName] = true;
      callWithAsyncErrorHandling(
        onceHandler,
        instance,
        6,
        args
      );
    }
  }
  const mixinEmitsCache = /* @__PURE__ */ new WeakMap();
  function normalizeEmitsOptions(comp, appContext, asMixin = false) {
    const cache = asMixin ? mixinEmitsCache : appContext.emitsCache;
    const cached = cache.get(comp);
    if (cached !== void 0) {
      return cached;
    }
    const raw = comp.emits;
    let normalized = {};
    let hasExtends = false;
    if (!isFunction(comp)) {
      const extendEmits = (raw2) => {
        const normalizedFromExtend = normalizeEmitsOptions(raw2, appContext, true);
        if (normalizedFromExtend) {
          hasExtends = true;
          extend(normalized, normalizedFromExtend);
        }
      };
      if (!asMixin && appContext.mixins.length) {
        appContext.mixins.forEach(extendEmits);
      }
      if (comp.extends) {
        extendEmits(comp.extends);
      }
      if (comp.mixins) {
        comp.mixins.forEach(extendEmits);
      }
    }
    if (!raw && !hasExtends) {
      if (isObject(comp)) {
        cache.set(comp, null);
      }
      return null;
    }
    if (isArray(raw)) {
      raw.forEach((key) => normalized[key] = null);
    } else {
      extend(normalized, raw);
    }
    if (isObject(comp)) {
      cache.set(comp, normalized);
    }
    return normalized;
  }
  function isEmitListener(options, key) {
    if (!options || !isOn(key)) {
      return false;
    }
    key = key.slice(2);
    key = key === "Once" ? key : key.replace(/Once$/, "");
    return hasOwn(options, key[0].toLowerCase() + key.slice(1)) || hasOwn(options, hyphenate(key)) || hasOwn(options, key);
  }
  function markAttrsAccessed() {
  }
  function renderComponentRoot(instance) {
    const {
      type: Component,
      vnode,
      proxy,
      withProxy,
      propsOptions: [propsOptions],
      slots,
      attrs,
      emit: emit2,
      render,
      renderCache,
      props,
      data,
      setupState,
      ctx,
      inheritAttrs
    } = instance;
    const prev = setCurrentRenderingInstance(instance);
    let result;
    let fallthroughAttrs;
    try {
      if (vnode.shapeFlag & 4) {
        const proxyToUse = withProxy || proxy;
        const thisProxy = false ? new Proxy(proxyToUse, {
          get(target, key, receiver) {
            warn$1(
              `Property '${String(
                key
              )}' was accessed via 'this'. Avoid using 'this' in templates.`
            );
            return Reflect.get(target, key, receiver);
          }
        }) : proxyToUse;
        result = normalizeVNode(
          render.call(
            thisProxy,
            proxyToUse,
            renderCache,
            false ? /* @__PURE__ */ shallowReadonly(props) : props,
            setupState,
            data,
            ctx
          )
        );
        fallthroughAttrs = attrs;
      } else {
        const render2 = Component;
        if (false) ;
        result = normalizeVNode(
          render2.length > 1 ? render2(
            false ? /* @__PURE__ */ shallowReadonly(props) : props,
            false ? {
              get attrs() {
                markAttrsAccessed();
                return /* @__PURE__ */ shallowReadonly(attrs);
              },
              slots,
              emit: emit2
            } : { attrs, slots, emit: emit2 }
          ) : render2(
            false ? /* @__PURE__ */ shallowReadonly(props) : props,
            null
          )
        );
        fallthroughAttrs = Component.props ? attrs : getFunctionalFallthrough(attrs);
      }
    } catch (err) {
      blockStack.length = 0;
      handleError(err, instance, 1);
      result = createVNode(Comment);
    }
    let root = result;
    if (fallthroughAttrs && inheritAttrs !== false) {
      const keys = Object.keys(fallthroughAttrs);
      const { shapeFlag } = root;
      if (keys.length) {
        if (shapeFlag & (1 | 6)) {
          if (propsOptions && keys.some(isModelListener)) {
            fallthroughAttrs = filterModelListeners(
              fallthroughAttrs,
              propsOptions
            );
          }
          root = cloneVNode(root, fallthroughAttrs, false, true);
        }
      }
    }
    if (vnode.dirs) {
      root = cloneVNode(root, null, false, true);
      root.dirs = root.dirs ? root.dirs.concat(vnode.dirs) : vnode.dirs;
    }
    if (vnode.transition) {
      const child = isTeleport(root.type) ? getInnerChild$1(root) || root : root;
      setTransitionHooks(child, vnode.transition);
    }
    {
      result = root;
    }
    setCurrentRenderingInstance(prev);
    return result;
  }
  function filterSingleRoot(children, recurse = true) {
    let singleRoot;
    for (let i = 0; i < children.length; i++) {
      const child = children[i];
      if (isVNode(child)) {
        if (child.type !== Comment || child.children === "v-if") {
          if (singleRoot) {
            return;
          } else {
            singleRoot = child;
          }
        }
      } else {
        return;
      }
    }
    return singleRoot;
  }
  const getFunctionalFallthrough = (attrs) => {
    let res;
    for (const key in attrs) {
      if (key === "class" || key === "style" || isOn(key)) {
        (res || (res = {}))[key] = attrs[key];
      }
    }
    return res;
  };
  const filterModelListeners = (attrs, props) => {
    const res = {};
    for (const key in attrs) {
      if (!isModelListener(key) || !(key.slice(9) in props)) {
        res[key] = attrs[key];
      }
    }
    return res;
  };
  function shouldUpdateComponent(prevVNode, nextVNode, optimized) {
    const { props: prevProps, children: prevChildren, component } = prevVNode;
    const { props: nextProps, children: nextChildren, patchFlag } = nextVNode;
    const emits = component.emitsOptions;
    if (nextVNode.dirs || nextVNode.transition) {
      return true;
    }
    if (optimized && patchFlag >= 0) {
      if (patchFlag & 1024) {
        return true;
      }
      if (patchFlag & 16) {
        if (!prevProps) {
          return !!nextProps;
        }
        return hasPropsChanged(prevProps, nextProps, emits);
      } else if (patchFlag & 8) {
        const dynamicProps = nextVNode.dynamicProps;
        for (let i = 0; i < dynamicProps.length; i++) {
          const key = dynamicProps[i];
          if (hasPropValueChanged(nextProps, prevProps, key) && !isEmitListener(emits, key)) {
            return true;
          }
        }
      }
    } else {
      if (prevChildren || nextChildren) {
        if (!nextChildren || !nextChildren.$stable) {
          return true;
        }
      }
      if (prevProps === nextProps) {
        return false;
      }
      if (!prevProps) {
        return !!nextProps;
      }
      if (!nextProps) {
        return true;
      }
      return hasPropsChanged(prevProps, nextProps, emits);
    }
    return false;
  }
  function hasPropsChanged(prevProps, nextProps, emitsOptions) {
    const nextKeys = Object.keys(nextProps);
    if (nextKeys.length !== Object.keys(prevProps).length) {
      return true;
    }
    for (let i = 0; i < nextKeys.length; i++) {
      const key = nextKeys[i];
      if (!hasOwn(prevProps, key) || hasPropValueChanged(nextProps, prevProps, key) && !isEmitListener(emitsOptions, key)) {
        return true;
      }
    }
    return false;
  }
  function hasPropValueChanged(nextProps, prevProps, key) {
    const nextProp = nextProps[key];
    const prevProp = prevProps[key];
    if (key === "style" && isObject(nextProp) && isObject(prevProp)) {
      return !looseEqual(nextProp, prevProp);
    }
    return nextProp !== prevProp;
  }
  function updateHOCHostEl({ vnode, parent, suspense }, el) {
    while (parent) {
      const root = parent.subTree;
      if (root.suspense && root.suspense.activeBranch === vnode) {
        root.suspense.vnode.el = root.el = el;
        vnode = root;
      }
      if (root === vnode) {
        (vnode = parent.vnode).el = el;
        parent = parent.parent;
      } else {
        break;
      }
    }
    if (suspense && suspense.activeBranch === vnode) {
      suspense.vnode.el = el;
    }
  }
  const internalObjectProto = {};
  const createInternalObject = () => Object.create(internalObjectProto);
  const isInternalObject = (obj) => Object.getPrototypeOf(obj) === internalObjectProto;
  function initProps(instance, rawProps, isStateful, isSSR = false) {
    const props = {};
    const attrs = createInternalObject();
    instance.propsDefaults = /* @__PURE__ */ Object.create(null);
    setFullProps(instance, rawProps, props, attrs);
    for (const key in instance.propsOptions[0]) {
      if (!(key in props)) {
        props[key] = void 0;
      }
    }
    if (isStateful) {
      instance.props = isSSR ? props : /* @__PURE__ */ shallowReactive(props);
    } else {
      if (!instance.type.props) {
        instance.props = attrs;
      } else {
        instance.props = props;
      }
    }
    instance.attrs = attrs;
  }
  function updateProps(instance, rawProps, rawPrevProps, optimized) {
    const {
      props,
      attrs,
      vnode: { patchFlag }
    } = instance;
    const rawCurrentProps = /* @__PURE__ */ toRaw(props);
    const [options] = instance.propsOptions;
    let hasAttrsChanged = false;
    if (
      // always force full diff in dev
      // - #1942 if hmr is enabled with sfc component
      // - vite#872 non-sfc component used by sfc component
      (optimized || patchFlag > 0) && !(patchFlag & 16) && // In compat mode, native and ordinary listeners can share an attr key.
      // Use raw prop order when either listener is dynamic.
      true
    ) {
      if (patchFlag & 8) {
        const propsToUpdate = instance.vnode.dynamicProps;
        for (let i = 0; i < propsToUpdate.length; i++) {
          let key = propsToUpdate[i];
          if (isEmitListener(instance.emitsOptions, key)) {
            continue;
          }
          const value2 = rawProps[key];
          if (options) {
            if (hasOwn(attrs, key)) {
              if (value2 !== attrs[key]) {
                attrs[key] = value2;
                hasAttrsChanged = true;
              }
            } else {
              const camelizedKey = camelize(key);
              props[camelizedKey] = resolvePropValue(
                options,
                rawCurrentProps,
                camelizedKey,
                value2,
                instance,
                false
              );
            }
          } else {
            if (value2 !== attrs[key]) {
              attrs[key] = value2;
              hasAttrsChanged = true;
            }
          }
        }
      }
    } else {
      if (setFullProps(instance, rawProps, props, attrs)) {
        hasAttrsChanged = true;
      }
      let kebabKey;
      for (const key in rawCurrentProps) {
        if (!rawProps || // for camelCase
        !hasOwn(rawProps, key) && // it's possible the original props was passed in as kebab-case
        // and converted to camelCase (#955)
        ((kebabKey = hyphenate(key)) === key || !hasOwn(rawProps, kebabKey))) {
          if (options) {
            if (rawPrevProps && // for camelCase
            (rawPrevProps[key] !== void 0 || // for kebab-case
            rawPrevProps[kebabKey] !== void 0)) {
              props[key] = resolvePropValue(
                options,
                rawCurrentProps,
                key,
                void 0,
                instance,
                true
              );
            }
          } else {
            delete props[key];
          }
        }
      }
      if (attrs !== rawCurrentProps) {
        for (const key in attrs) {
          if (!rawProps || !hasOwn(rawProps, key) && true) {
            delete attrs[key];
            hasAttrsChanged = true;
          }
        }
      }
    }
    if (hasAttrsChanged) {
      trigger(instance.attrs, "set", "");
    }
  }
  function setFullProps(instance, rawProps, props, attrs) {
    const [options, needCastKeys] = instance.propsOptions;
    let hasAttrsChanged = false;
    let rawCastValues;
    if (rawProps) {
      for (let key in rawProps) {
        if (isReservedProp(key)) {
          continue;
        }
        const value2 = rawProps[key];
        let camelKey;
        if (options && hasOwn(options, camelKey = camelize(key))) {
          if (!needCastKeys || !needCastKeys.includes(camelKey)) {
            props[camelKey] = value2;
          } else {
            (rawCastValues || (rawCastValues = {}))[camelKey] = value2;
          }
        } else if (!isEmitListener(instance.emitsOptions, key)) {
          if (!(key in attrs) || value2 !== attrs[key]) {
            attrs[key] = value2;
            hasAttrsChanged = true;
          }
        }
      }
    }
    if (needCastKeys) {
      const rawCurrentProps = /* @__PURE__ */ toRaw(props);
      const castValues = rawCastValues || EMPTY_OBJ;
      for (let i = 0; i < needCastKeys.length; i++) {
        const key = needCastKeys[i];
        props[key] = resolvePropValue(
          options,
          rawCurrentProps,
          key,
          castValues[key],
          instance,
          !hasOwn(castValues, key)
        );
      }
    }
    return hasAttrsChanged;
  }
  function resolvePropValue(options, props, key, value2, instance, isAbsent) {
    const opt = options[key];
    if (opt != null) {
      const hasDefault = hasOwn(opt, "default");
      if (hasDefault && value2 === void 0) {
        const defaultValue = opt.default;
        if (opt.type !== Function && !opt.skipFactory && isFunction(defaultValue)) {
          const { propsDefaults } = instance;
          if (key in propsDefaults) {
            value2 = propsDefaults[key];
          } else {
            const reset = setCurrentInstance(instance);
            value2 = propsDefaults[key] = defaultValue.call(
              null,
              props
            );
            reset();
          }
        } else {
          value2 = defaultValue;
        }
        if (instance.ce) {
          instance.ce._setProp(key, value2);
        }
      }
      if (opt[
        0
        /* shouldCast */
      ]) {
        if (isAbsent && !hasDefault) {
          value2 = false;
        } else if (opt[
          1
          /* shouldCastTrue */
        ] && (value2 === "" || value2 === hyphenate(key))) {
          value2 = true;
        }
      }
    }
    return value2;
  }
  const mixinPropsCache = /* @__PURE__ */ new WeakMap();
  function normalizePropsOptions(comp, appContext, asMixin = false) {
    const cache = asMixin ? mixinPropsCache : appContext.propsCache;
    const cached = cache.get(comp);
    if (cached) {
      return cached;
    }
    const raw = comp.props;
    const normalized = {};
    const needCastKeys = [];
    let hasExtends = false;
    if (!isFunction(comp)) {
      const extendProps = (raw2) => {
        hasExtends = true;
        const [props, keys] = normalizePropsOptions(raw2, appContext, true);
        extend(normalized, props);
        if (keys) needCastKeys.push(...keys);
      };
      if (!asMixin && appContext.mixins.length) {
        appContext.mixins.forEach(extendProps);
      }
      if (comp.extends) {
        extendProps(comp.extends);
      }
      if (comp.mixins) {
        comp.mixins.forEach(extendProps);
      }
    }
    if (!raw && !hasExtends) {
      if (isObject(comp)) {
        cache.set(comp, EMPTY_ARR);
      }
      return EMPTY_ARR;
    }
    if (isArray(raw)) {
      for (let i = 0; i < raw.length; i++) {
        const normalizedKey = camelize(raw[i]);
        if (validatePropName(normalizedKey)) {
          normalized[normalizedKey] = EMPTY_OBJ;
        }
      }
    } else if (raw) {
      for (const key in raw) {
        const normalizedKey = camelize(key);
        if (validatePropName(normalizedKey)) {
          const opt = raw[key];
          const prop = normalized[normalizedKey] = isArray(opt) || isFunction(opt) ? { type: opt } : extend({}, opt);
          const propType = prop.type;
          let shouldCast = false;
          let shouldCastTrue = true;
          if (isArray(propType)) {
            for (let index = 0; index < propType.length; ++index) {
              const type = propType[index];
              const typeName = isFunction(type) && type.name;
              if (typeName === "Boolean") {
                shouldCast = true;
                break;
              } else if (typeName === "String") {
                shouldCastTrue = false;
              }
            }
          } else {
            shouldCast = isFunction(propType) && propType.name === "Boolean";
          }
          prop[
            0
            /* shouldCast */
          ] = shouldCast;
          prop[
            1
            /* shouldCastTrue */
          ] = shouldCastTrue;
          if (shouldCast || hasOwn(prop, "default")) {
            needCastKeys.push(normalizedKey);
          }
        }
      }
    }
    const res = [normalized, needCastKeys];
    if (isObject(comp)) {
      cache.set(comp, res);
    }
    return res;
  }
  function validatePropName(key) {
    if (key[0] !== "$" && !isReservedProp(key)) {
      return true;
    }
    return false;
  }
  const isInternalKey = (key) => key === "_" || key === "_ctx" || key === "$stable";
  const normalizeSlotValue = (value2) => isArray(value2) ? value2.map(normalizeVNode) : [normalizeVNode(value2)];
  const normalizeSlot = (key, rawSlot, ctx) => {
    if (rawSlot._n) {
      return rawSlot;
    }
    const normalized = withCtx((...args) => {
      if (false) ;
      return normalizeSlotValue(rawSlot(...args));
    }, ctx);
    normalized._c = false;
    return normalized;
  };
  const normalizeObjectSlots = (rawSlots, slots, instance) => {
    const ctx = rawSlots._ctx;
    for (const key in rawSlots) {
      if (isInternalKey(key)) continue;
      const value2 = rawSlots[key];
      if (isFunction(value2)) {
        slots[key] = normalizeSlot(key, value2, ctx);
      } else if (value2 != null) {
        const normalized = normalizeSlotValue(value2);
        slots[key] = () => normalized;
      }
    }
  };
  const normalizeVNodeSlots = (instance, children) => {
    const normalized = normalizeSlotValue(children);
    instance.slots.default = () => normalized;
  };
  const assignSlots = (slots, children, optimized) => {
    for (const key in children) {
      if (optimized || !isInternalKey(key)) {
        slots[key] = children[key];
      }
    }
  };
  const initSlots = (instance, children, optimized) => {
    const slots = instance.slots = createInternalObject();
    if (instance.vnode.shapeFlag & 32) {
      const type = children._;
      if (type) {
        assignSlots(slots, children, optimized);
        if (optimized) {
          def(slots, "_", type, true);
        }
      } else {
        normalizeObjectSlots(children, slots);
      }
    } else if (children) {
      normalizeVNodeSlots(instance, children);
    }
  };
  const updateSlots = (instance, children, optimized) => {
    const { vnode, slots } = instance;
    let needDeletionCheck = true;
    let deletionComparisonTarget = EMPTY_OBJ;
    if (vnode.shapeFlag & 32) {
      const type = children._;
      if (type) {
        if (optimized && type === 1) {
          needDeletionCheck = false;
        } else {
          assignSlots(slots, children, optimized);
        }
      } else {
        needDeletionCheck = !children.$stable;
        normalizeObjectSlots(children, slots);
      }
      deletionComparisonTarget = children;
    } else if (children) {
      normalizeVNodeSlots(instance, children);
      deletionComparisonTarget = { default: 1 };
    }
    if (needDeletionCheck) {
      for (const key in slots) {
        if (!isInternalKey(key) && deletionComparisonTarget[key] == null) {
          delete slots[key];
        }
      }
    }
  };
  const queuePostRenderEffect = queueEffectWithSuspense;
  function createRenderer(options) {
    return baseCreateRenderer(options);
  }
  function baseCreateRenderer(options, createHydrationFns) {
    const target = getGlobalThis();
    target.__VUE__ = true;
    const {
      insert: hostInsert,
      remove: hostRemove,
      patchProp: hostPatchProp,
      createElement: hostCreateElement,
      createText: hostCreateText,
      createComment: hostCreateComment,
      setText: hostSetText,
      setElementText: hostSetElementText,
      parentNode: hostParentNode,
      nextSibling: hostNextSibling,
      setScopeId: hostSetScopeId = NOOP,
      insertStaticContent: hostInsertStaticContent
    } = options;
    const patch = (n1, n2, container, anchor = null, parentComponent = null, parentSuspense = null, namespace = void 0, slotScopeIds = null, optimized = !!n2.dynamicChildren) => {
      if (n1 === n2) {
        return;
      }
      if (n1 && !isSameVNodeType(n1, n2)) {
        anchor = getNextHostNode(n1);
        unmount(n1, parentComponent, parentSuspense, true);
        n1 = null;
      }
      if (n2.patchFlag === -2) {
        optimized = false;
        n2.dynamicChildren = null;
      }
      if (n2.dynamicChildren && n1 && n1.dynamicChildren && n1.dynamicChildren.hasOnce) {
        if (n2.dynamicChildren === EMPTY_ARR) {
          n2.dynamicChildren = [];
        }
        n2.dynamicChildren.hasOnce = true;
      }
      const { type, ref: ref3, shapeFlag } = n2;
      switch (type) {
        case Text:
          processText(n1, n2, container, anchor);
          break;
        case Comment:
          processCommentNode(n1, n2, container, anchor);
          break;
        case Static:
          if (n1 == null) {
            mountStaticNode(n2, container, anchor, namespace);
          }
          break;
        case Fragment:
          processFragment(
            n1,
            n2,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
          break;
        default:
          if (shapeFlag & 1) {
            processElement(
              n1,
              n2,
              container,
              anchor,
              parentComponent,
              parentSuspense,
              namespace,
              slotScopeIds,
              optimized
            );
          } else if (shapeFlag & 6) {
            processComponent(
              n1,
              n2,
              container,
              anchor,
              parentComponent,
              parentSuspense,
              namespace,
              slotScopeIds,
              optimized
            );
          } else if (shapeFlag & 64) {
            type.process(
              n1,
              n2,
              container,
              anchor,
              parentComponent,
              parentSuspense,
              namespace,
              slotScopeIds,
              optimized,
              internals
            );
          } else if (shapeFlag & 128) {
            type.process(
              n1,
              n2,
              container,
              anchor,
              parentComponent,
              parentSuspense,
              namespace,
              slotScopeIds,
              optimized,
              internals
            );
          } else ;
      }
      if (ref3 != null && parentComponent) {
        setRef(ref3, n1 && n1.ref, parentSuspense, n2 || n1, !n2);
      } else if (ref3 == null && n1 && n1.ref != null) {
        setRef(n1.ref, null, parentSuspense, n1, true);
      }
    };
    const processText = (n1, n2, container, anchor) => {
      if (n1 == null) {
        hostInsert(
          n2.el = hostCreateText(n2.children),
          container,
          anchor
        );
      } else {
        const el = n2.el = n1.el;
        if (n2.children !== n1.children) {
          hostSetText(el, n2.children);
        }
      }
    };
    const processCommentNode = (n1, n2, container, anchor) => {
      if (n1 == null) {
        hostInsert(
          n2.el = hostCreateComment(n2.children || ""),
          container,
          anchor
        );
      } else {
        n2.el = n1.el;
      }
    };
    const mountStaticNode = (n2, container, anchor, namespace) => {
      [n2.el, n2.anchor] = hostInsertStaticContent(
        n2.children,
        container,
        anchor,
        namespace,
        n2.el,
        n2.anchor
      );
    };
    const moveStaticNode = ({ el, anchor }, container, nextSibling) => {
      let next;
      while (el && el !== anchor) {
        next = hostNextSibling(el);
        hostInsert(el, container, nextSibling);
        el = next;
      }
      hostInsert(anchor, container, nextSibling);
    };
    const removeStaticNode = ({ el, anchor }) => {
      let next;
      while (el && el !== anchor) {
        next = hostNextSibling(el);
        hostRemove(el);
        el = next;
      }
      hostRemove(anchor);
    };
    const processElement = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
      if (n2.type === "svg") {
        namespace = "svg";
      } else if (n2.type === "math") {
        namespace = "mathml";
      }
      if (n1 == null) {
        mountElement(
          n2,
          container,
          anchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      } else {
        const customElement = n1.el && n1.el._isVueCE ? n1.el : null;
        try {
          if (customElement) {
            customElement._beginPatch();
          }
          patchElement(
            n1,
            n2,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        } finally {
          if (customElement) {
            customElement._endPatch();
          }
        }
      }
    };
    const mountElement = (vnode, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
      let el;
      let vnodeHook;
      const { props, shapeFlag, transition, dirs } = vnode;
      el = vnode.el = hostCreateElement(
        vnode.type,
        namespace,
        props && props.is,
        props
      );
      if (shapeFlag & 8) {
        hostSetElementText(el, vnode.children);
      } else if (shapeFlag & 16) {
        mountChildren(
          vnode.children,
          el,
          null,
          parentComponent,
          parentSuspense,
          resolveChildrenNamespace(vnode, namespace),
          slotScopeIds,
          optimized
        );
      }
      if (dirs) {
        invokeDirectiveHook(vnode, null, parentComponent, "created");
      }
      setScopeId(el, vnode, vnode.scopeId, slotScopeIds, parentComponent);
      if (props) {
        for (const key in props) {
          if (key !== "value" && !isReservedProp(key)) {
            hostPatchProp(el, key, null, props[key], namespace, parentComponent);
          }
        }
        if ("value" in props) {
          hostPatchProp(el, "value", null, props.value, namespace);
        }
        if (vnodeHook = props.onVnodeBeforeMount) {
          invokeVNodeHook(vnodeHook, parentComponent, vnode);
        }
      }
      if (dirs) {
        invokeDirectiveHook(vnode, null, parentComponent, "beforeMount");
      }
      const needCallTransitionHooks = needTransition(parentSuspense, transition);
      if (needCallTransitionHooks) {
        transition.beforeEnter(el);
      } else if (transition && !transition.persisted) {
        el[deferredEnterKey] = true;
      }
      hostInsert(el, container, anchor);
      if ((vnodeHook = props && props.onVnodeMounted) || needCallTransitionHooks || dirs) {
        queuePostRenderEffect(() => {
          try {
            vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
            needCallTransitionHooks && transition.enter(el);
            dirs && invokeDirectiveHook(vnode, null, parentComponent, "mounted");
          } finally {
          }
        }, parentSuspense);
      }
    };
    const setScopeId = (el, vnode, scopeId, slotScopeIds, parentComponent) => {
      if (scopeId) {
        hostSetScopeId(el, scopeId);
      }
      if (slotScopeIds) {
        for (let i = 0; i < slotScopeIds.length; i++) {
          hostSetScopeId(el, slotScopeIds[i]);
        }
      }
      if (parentComponent) {
        let subTree = parentComponent.subTree;
        if (vnode === subTree || isSuspense(subTree.type) && (subTree.ssContent === vnode || subTree.ssFallback === vnode)) {
          const parentVNode = parentComponent.vnode;
          setScopeId(
            el,
            parentVNode,
            parentVNode.scopeId,
            parentVNode.slotScopeIds,
            parentComponent.parent
          );
        }
      }
    };
    const mountChildren = (children, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, start = 0) => {
      for (let i = start; i < children.length; i++) {
        const child = children[i] = optimized ? cloneIfMounted(children[i]) : normalizeVNode(children[i]);
        patch(
          null,
          child,
          container,
          anchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      }
    };
    const patchElement = (n1, n2, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
      const el = n2.el = n1.el;
      let { patchFlag, dynamicChildren, dirs } = n2;
      patchFlag |= n1.patchFlag & 16;
      const oldProps = n1.props || EMPTY_OBJ;
      const newProps = n2.props || EMPTY_OBJ;
      let vnodeHook;
      parentComponent && toggleRecurse(parentComponent, false);
      if (vnodeHook = newProps.onVnodeBeforeUpdate) {
        invokeVNodeHook(vnodeHook, parentComponent, n2, n1);
      }
      if (dirs) {
        invokeDirectiveHook(n2, n1, parentComponent, "beforeUpdate");
      }
      parentComponent && toggleRecurse(parentComponent, true);
      if (
        // #6385 the old vnode may be a user-wrapped non-isomorphic block
        // Force full diff when block metadata is unstable.
        dynamicChildren && (!n1.dynamicChildren || n1.dynamicChildren.length !== dynamicChildren.length)
      ) {
        patchFlag = 0;
        optimized = false;
        dynamicChildren = null;
      }
      if (oldProps.innerHTML && newProps.innerHTML == null || oldProps.textContent && newProps.textContent == null) {
        hostSetElementText(el, "");
      }
      if (dynamicChildren) {
        patchBlockChildren(
          n1.dynamicChildren,
          dynamicChildren,
          el,
          parentComponent,
          parentSuspense,
          resolveChildrenNamespace(n2, namespace),
          slotScopeIds
        );
      } else if (!optimized) {
        patchChildren(
          n1,
          n2,
          el,
          null,
          parentComponent,
          parentSuspense,
          resolveChildrenNamespace(n2, namespace),
          slotScopeIds,
          false
        );
      }
      if (patchFlag > 0) {
        if (patchFlag & 16) {
          patchProps(el, oldProps, newProps, parentComponent, namespace);
        } else {
          if (patchFlag & 2) {
            if (oldProps.class !== newProps.class) {
              hostPatchProp(el, "class", null, newProps.class, namespace);
            }
          }
          if (patchFlag & 4) {
            hostPatchProp(el, "style", oldProps.style, newProps.style, namespace);
          }
          if (patchFlag & 8) {
            const propsToUpdate = n2.dynamicProps;
            for (let i = 0; i < propsToUpdate.length; i++) {
              const key = propsToUpdate[i];
              const prev = oldProps[key];
              const next = newProps[key];
              if (next !== prev || key === "value") {
                hostPatchProp(el, key, prev, next, namespace, parentComponent);
              }
            }
          }
        }
        if (patchFlag & 1) {
          if (n1.children !== n2.children) {
            hostSetElementText(el, n2.children);
          }
        }
      } else if (!optimized && dynamicChildren == null) {
        patchProps(el, oldProps, newProps, parentComponent, namespace);
      }
      if ((vnodeHook = newProps.onVnodeUpdated) || dirs) {
        queuePostRenderEffect(() => {
          vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, n2, n1);
          dirs && invokeDirectiveHook(n2, n1, parentComponent, "updated");
        }, parentSuspense);
      }
    };
    const patchBlockChildren = (oldChildren, newChildren, fallbackContainer, parentComponent, parentSuspense, namespace, slotScopeIds) => {
      for (let i = 0; i < newChildren.length; i++) {
        const oldVNode = oldChildren[i];
        const newVNode = newChildren[i];
        const oldEl = oldVNode.el || resolveAsyncComponentPlaceholder(oldVNode);
        const container = (
          // oldVNode may be an errored async setup() component inside Suspense
          // which will not have a mounted element
          oldEl && // - In the case of a Fragment, we need to provide the actual parent
          // of the Fragment itself so it can move its children.
          (oldVNode.type === Fragment || // - In the case of different nodes, there is going to be a replacement
          // which also requires the correct parent container
          !isSameVNodeType(oldVNode, newVNode) || // - In the case of a component, it could contain anything.
          oldVNode.shapeFlag & (6 | 64 | 128)) ? hostParentNode(oldEl) : (
            // In other cases, the parent container is not actually used so we
            // just pass the block element here to avoid a DOM parentNode call.
            fallbackContainer
          )
        );
        patch(
          oldVNode,
          newVNode,
          container,
          null,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          true
        );
      }
    };
    const patchProps = (el, oldProps, newProps, parentComponent, namespace) => {
      if (oldProps !== newProps) {
        if (oldProps !== EMPTY_OBJ) {
          for (const key in oldProps) {
            if (!isReservedProp(key) && !(key in newProps)) {
              hostPatchProp(
                el,
                key,
                oldProps[key],
                null,
                namespace,
                parentComponent
              );
            }
          }
        }
        for (const key in newProps) {
          if (isReservedProp(key)) continue;
          const next = newProps[key];
          const prev = oldProps[key];
          if (next !== prev && key !== "value") {
            hostPatchProp(el, key, prev, next, namespace, parentComponent);
          }
        }
        if ("value" in newProps) {
          hostPatchProp(el, "value", oldProps.value, newProps.value, namespace);
        }
      }
    };
    const processFragment = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
      const fragmentStartAnchor = n2.el = n1 ? n1.el : hostCreateText("");
      const fragmentEndAnchor = n2.anchor = n1 ? n1.anchor : hostCreateText("");
      let { patchFlag, dynamicChildren, slotScopeIds: fragmentSlotScopeIds } = n2;
      if (fragmentSlotScopeIds) {
        slotScopeIds = slotScopeIds ? slotScopeIds.concat(fragmentSlotScopeIds) : fragmentSlotScopeIds;
      }
      if (n1 == null) {
        hostInsert(fragmentStartAnchor, container, anchor);
        hostInsert(fragmentEndAnchor, container, anchor);
        mountChildren(
          // #10007
          // such fragment like `<></>` will be compiled into
          // a fragment which doesn't have a children.
          // In this case fallback to an empty array
          n2.children || [],
          container,
          fragmentEndAnchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      } else {
        if (patchFlag > 0 && patchFlag & 64 && dynamicChildren && // #2715 the previous fragment could've been a BAILed one as a result
        // of renderSlot() with no valid children
        n1.dynamicChildren && n1.dynamicChildren.length === dynamicChildren.length) {
          patchBlockChildren(
            n1.dynamicChildren,
            dynamicChildren,
            container,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds
          );
          if (
            // #2080 if the stable fragment has a key, it's a <template v-for> that may
            //  get moved around. Make sure all root level vnodes inherit el.
            // #2134 or if it's a component root, it may also get moved around
            // as the component is being moved.
            n2.key != null || parentComponent && n2 === parentComponent.subTree
          ) {
            traverseStaticChildren(
              n1,
              n2,
              true
              /* shallow */
            );
          }
        } else {
          patchChildren(
            n1,
            n2,
            container,
            fragmentEndAnchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        }
      }
    };
    const processComponent = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
      n2.slotScopeIds = slotScopeIds;
      if (n1 == null) {
        if (n2.shapeFlag & 512) {
          parentComponent.ctx.activate(
            n2,
            container,
            anchor,
            namespace,
            optimized
          );
        } else {
          mountComponent(
            n2,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            optimized
          );
        }
      } else {
        updateComponent(n1, n2, optimized);
      }
    };
    const mountComponent = (initialVNode, container, anchor, parentComponent, parentSuspense, namespace, optimized) => {
      const instance = initialVNode.component = createComponentInstance(
        initialVNode,
        parentComponent,
        parentSuspense
      );
      if (isKeepAlive(initialVNode)) {
        instance.ctx.renderer = internals;
      }
      {
        setupComponent(instance, false, optimized);
      }
      if (instance.asyncDep) {
        parentSuspense && parentSuspense.registerDep(
          instance,
          setupRenderEffect,
          optimized,
          namespace
        );
        if (!initialVNode.el) {
          const placeholder = instance.subTree = createVNode(Comment);
          processCommentNode(null, placeholder, container, anchor);
          initialVNode.placeholder = placeholder.el;
        }
      } else {
        setupRenderEffect(
          instance,
          initialVNode,
          container,
          anchor,
          parentSuspense,
          namespace,
          optimized
        );
      }
    };
    const updateComponent = (n1, n2, optimized) => {
      const instance = n2.component = n1.component;
      if (shouldUpdateComponent(n1, n2, optimized)) {
        if (instance.asyncDep && !instance.asyncResolved) {
          n2.el = n1.el;
          n2.placeholder = n1.placeholder;
          updateComponentPreRender(instance, n2, optimized);
          return;
        } else {
          instance.next = n2;
          instance.update();
        }
      } else {
        n2.el = n1.el;
        n2.placeholder = n1.placeholder;
        instance.vnode = n2;
      }
    };
    const setupRenderEffect = (instance, initialVNode, container, anchor, parentSuspense, namespace, optimized) => {
      const componentUpdateFn = () => {
        if (!instance.isMounted) {
          let vnodeHook;
          const { el, props } = initialVNode;
          const { bm, m, parent, root, type } = instance;
          const isAsyncWrapperVNode = isAsyncWrapper(initialVNode);
          toggleRecurse(instance, false);
          if (bm) {
            invokeArrayFns(bm);
          }
          if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeBeforeMount)) {
            invokeVNodeHook(vnodeHook, parent, initialVNode);
          }
          toggleRecurse(instance, true);
          {
            if (root.ce && root.ce._hasShadowRoot()) {
              root.ce._injectChildStyle(
                type,
                instance.parent ? instance.parent.type : void 0
              );
            }
            const subTree = instance.subTree = renderComponentRoot(instance);
            patch(
              null,
              subTree,
              container,
              anchor,
              instance,
              parentSuspense,
              namespace
            );
            initialVNode.el = subTree.el;
          }
          if (m) {
            queuePostRenderEffect(m, parentSuspense);
          }
          if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeMounted)) {
            const scopedInitialVNode = initialVNode;
            queuePostRenderEffect(
              () => invokeVNodeHook(vnodeHook, parent, scopedInitialVNode),
              parentSuspense
            );
          }
          if (initialVNode.shapeFlag & 256 || parent && isAsyncWrapper(parent.vnode) && parent.vnode.shapeFlag & 256) {
            instance.a && queuePostRenderEffect(instance.a, parentSuspense);
          }
          instance.isMounted = true;
          initialVNode = container = anchor = null;
        } else {
          let { next, bu, u, parent, vnode } = instance;
          {
            const unresolvedAsyncRoot = locateUnresolvedAsyncRoot(instance);
            if (unresolvedAsyncRoot) {
              if (next) {
                next.el = vnode.el;
                updateComponentPreRender(instance, next, optimized);
              }
              unresolvedAsyncRoot.asyncDep.then(() => {
                const retry = () => {
                  if (instance.job.flags & 8) return;
                  if (parentSuspense && parentSuspense.pendingBranch) {
                    queuePostRenderEffect(retry, parentSuspense);
                  } else {
                    update();
                  }
                };
                retry.flags = 16 | 32;
                queuePostRenderEffect(retry, parentSuspense);
              });
              return;
            }
          }
          let originNext = next;
          let vnodeHook;
          toggleRecurse(instance, false);
          if (next) {
            next.el = vnode.el;
            updateComponentPreRender(instance, next, optimized);
          } else {
            next = vnode;
          }
          if (bu) {
            invokeArrayFns(bu);
          }
          if (vnodeHook = next.props && next.props.onVnodeBeforeUpdate) {
            invokeVNodeHook(vnodeHook, parent, next, vnode);
          }
          toggleRecurse(instance, true);
          const nextTree = renderComponentRoot(instance);
          const prevTree = instance.subTree;
          instance.subTree = nextTree;
          patch(
            prevTree,
            nextTree,
            // parent may have changed if it's in a teleport. a root that is a
            // pending async component only has its placeholder comment
            hostParentNode(
              prevTree.el || resolveAsyncComponentPlaceholder(prevTree)
            ),
            // anchor may have changed if it's in a fragment
            getNextHostNode(prevTree),
            instance,
            parentSuspense,
            namespace
          );
          next.el = nextTree.el;
          if (originNext === null) {
            updateHOCHostEl(instance, nextTree.el);
          }
          if (u) {
            queuePostRenderEffect(u, parentSuspense);
          }
          if (vnodeHook = next.props && next.props.onVnodeUpdated) {
            queuePostRenderEffect(
              () => invokeVNodeHook(vnodeHook, parent, next, vnode),
              parentSuspense
            );
          }
        }
      };
      instance.scope.on();
      const effect2 = instance.effect = new ReactiveEffect(componentUpdateFn);
      instance.scope.off();
      const update = instance.update = effect2.run.bind(effect2);
      const job = instance.job = effect2.runIfDirty.bind(effect2);
      job.i = instance;
      job.id = instance.uid;
      effect2.scheduler = () => queueJob(job);
      toggleRecurse(instance, true);
      update();
    };
    const updateComponentPreRender = (instance, nextVNode, optimized) => {
      nextVNode.component = instance;
      const prevProps = instance.vnode.props;
      instance.vnode = nextVNode;
      instance.next = null;
      updateProps(instance, nextVNode.props, prevProps, optimized);
      updateSlots(instance, nextVNode.children, optimized);
      pauseTracking();
      flushPreFlushCbs(instance);
      resetTracking();
    };
    const patchChildren = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized = false) => {
      const c1 = n1 && n1.children;
      const prevShapeFlag = n1 ? n1.shapeFlag : 0;
      const c2 = n2.children;
      const { patchFlag, shapeFlag } = n2;
      if (patchFlag > 0) {
        if (patchFlag & 128) {
          patchKeyedChildren(
            c1,
            c2,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
          return;
        } else if (patchFlag & 256) {
          patchUnkeyedChildren(
            c1,
            c2,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
          return;
        }
      }
      if (shapeFlag & 8) {
        if (prevShapeFlag & 16) {
          unmountChildren(c1, parentComponent, parentSuspense);
        }
        if (c2 !== c1) {
          hostSetElementText(container, c2);
        }
      } else {
        if (prevShapeFlag & 16) {
          if (shapeFlag & 16) {
            patchKeyedChildren(
              c1,
              c2,
              container,
              anchor,
              parentComponent,
              parentSuspense,
              namespace,
              slotScopeIds,
              optimized
            );
          } else {
            unmountChildren(c1, parentComponent, parentSuspense, true);
          }
        } else {
          if (prevShapeFlag & 8) {
            hostSetElementText(container, "");
          }
          if (shapeFlag & 16) {
            mountChildren(
              c2,
              container,
              anchor,
              parentComponent,
              parentSuspense,
              namespace,
              slotScopeIds,
              optimized
            );
          }
        }
      }
    };
    const patchUnkeyedChildren = (c1, c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
      c1 = c1 || EMPTY_ARR;
      c2 = c2 || EMPTY_ARR;
      const oldLength = c1.length;
      const newLength = c2.length;
      const commonLength = Math.min(oldLength, newLength);
      let i;
      for (i = 0; i < commonLength; i++) {
        const nextChild = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
        patch(
          c1[i],
          nextChild,
          container,
          null,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      }
      if (oldLength > newLength) {
        unmountChildren(
          c1,
          parentComponent,
          parentSuspense,
          true,
          false,
          commonLength
        );
      } else {
        mountChildren(
          c2,
          container,
          anchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized,
          commonLength
        );
      }
    };
    const patchKeyedChildren = (c1, c2, container, parentAnchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
      let i = 0;
      const l2 = c2.length;
      let e1 = c1.length - 1;
      let e2 = l2 - 1;
      while (i <= e1 && i <= e2) {
        const n1 = c1[i];
        const n2 = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
        if (isSameVNodeType(n1, n2)) {
          patch(
            n1,
            n2,
            container,
            null,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        } else {
          break;
        }
        i++;
      }
      while (i <= e1 && i <= e2) {
        const n1 = c1[e1];
        const n2 = c2[e2] = optimized ? cloneIfMounted(c2[e2]) : normalizeVNode(c2[e2]);
        if (isSameVNodeType(n1, n2)) {
          patch(
            n1,
            n2,
            container,
            null,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        } else {
          break;
        }
        e1--;
        e2--;
      }
      if (i > e1) {
        if (i <= e2) {
          const nextPos = e2 + 1;
          const anchor = nextPos < l2 ? c2[nextPos].el : parentAnchor;
          while (i <= e2) {
            patch(
              null,
              c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]),
              container,
              anchor,
              parentComponent,
              parentSuspense,
              namespace,
              slotScopeIds,
              optimized
            );
            i++;
          }
        }
      } else if (i > e2) {
        while (i <= e1) {
          unmount(c1[i], parentComponent, parentSuspense, true);
          i++;
        }
      } else {
        const s1 = i;
        const s2 = i;
        const keyToNewIndexMap = /* @__PURE__ */ new Map();
        for (i = s2; i <= e2; i++) {
          const nextChild = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
          if (nextChild.key != null) {
            keyToNewIndexMap.set(nextChild.key, i);
          }
        }
        let j;
        let patched = 0;
        const toBePatched = e2 - s2 + 1;
        let moved = false;
        let maxNewIndexSoFar = 0;
        const newIndexToOldIndexMap = new Array(toBePatched);
        for (i = 0; i < toBePatched; i++) newIndexToOldIndexMap[i] = 0;
        for (i = s1; i <= e1; i++) {
          const prevChild = c1[i];
          if (patched >= toBePatched) {
            unmount(prevChild, parentComponent, parentSuspense, true);
            continue;
          }
          let newIndex;
          if (prevChild.key != null) {
            newIndex = keyToNewIndexMap.get(prevChild.key);
          } else {
            for (j = s2; j <= e2; j++) {
              if (newIndexToOldIndexMap[j - s2] === 0 && isSameVNodeType(prevChild, c2[j])) {
                newIndex = j;
                break;
              }
            }
          }
          if (newIndex === void 0) {
            unmount(prevChild, parentComponent, parentSuspense, true);
          } else {
            newIndexToOldIndexMap[newIndex - s2] = i + 1;
            if (newIndex >= maxNewIndexSoFar) {
              maxNewIndexSoFar = newIndex;
            } else {
              moved = true;
            }
            patch(
              prevChild,
              c2[newIndex],
              container,
              null,
              parentComponent,
              parentSuspense,
              namespace,
              slotScopeIds,
              optimized
            );
            patched++;
          }
        }
        const increasingNewIndexSequence = moved ? getSequence(newIndexToOldIndexMap) : EMPTY_ARR;
        j = increasingNewIndexSequence.length - 1;
        for (i = toBePatched - 1; i >= 0; i--) {
          const nextIndex = s2 + i;
          const nextChild = c2[nextIndex];
          const anchorVNode = c2[nextIndex + 1];
          const anchor = nextIndex + 1 < l2 ? (
            // #13559, #14173 fallback to el placeholder for unresolved async component
            anchorVNode.el || resolveAsyncComponentPlaceholder(anchorVNode)
          ) : parentAnchor;
          if (newIndexToOldIndexMap[i] === 0) {
            patch(
              null,
              nextChild,
              container,
              anchor,
              parentComponent,
              parentSuspense,
              namespace,
              slotScopeIds,
              optimized
            );
          } else if (moved) {
            if (j < 0 || i !== increasingNewIndexSequence[j]) {
              move(nextChild, container, anchor, 2);
            } else {
              j--;
            }
          }
        }
      }
    };
    const move = (vnode, container, anchor, moveType, parentSuspense = null) => {
      const { el, type, transition, children, shapeFlag } = vnode;
      if (shapeFlag & 6) {
        move(vnode.component.subTree, container, anchor, moveType);
        return;
      }
      if (shapeFlag & 128) {
        vnode.suspense.move(container, anchor, moveType);
        return;
      }
      if (shapeFlag & 64) {
        type.move(vnode, container, anchor, internals);
        return;
      }
      if (type === Fragment) {
        hostInsert(el, container, anchor);
        for (let i = 0; i < children.length; i++) {
          move(children[i], container, anchor, moveType);
        }
        hostInsert(vnode.anchor, container, anchor);
        return;
      }
      if (type === Static) {
        moveStaticNode(vnode, container, anchor);
        return;
      }
      const needTransition2 = moveType !== 2 && shapeFlag & 1 && transition;
      if (needTransition2) {
        if (moveType === 0) {
          if (transition.persisted && !el[leaveCbKey]) {
            hostInsert(el, container, anchor);
          } else {
            transition.beforeEnter(el);
            hostInsert(el, container, anchor);
            queuePostRenderEffect(() => transition.enter(el), parentSuspense);
          }
        } else {
          const { leave, delayLeave, afterLeave } = transition;
          const remove22 = () => {
            if (vnode.ctx.isUnmounted) {
              hostRemove(el);
            } else {
              hostInsert(el, container, anchor);
            }
          };
          const performLeave = () => {
            const wasLeaving = el._isLeaving || !!el[leaveCbKey];
            if (el._isLeaving) {
              el[leaveCbKey](
                true
                /* cancelled */
              );
            }
            if (transition.persisted && !wasLeaving) {
              remove22();
            } else {
              leave(el, () => {
                remove22();
                afterLeave && afterLeave();
              });
            }
          };
          if (delayLeave) {
            delayLeave(el, remove22, performLeave);
          } else {
            performLeave();
          }
        }
      } else {
        hostInsert(el, container, anchor);
      }
    };
    const unmount = (vnode, parentComponent, parentSuspense, doRemove = false, optimized = false) => {
      const {
        type,
        props,
        ref: ref3,
        children,
        dynamicChildren,
        shapeFlag,
        patchFlag,
        dirs,
        cacheIndex,
        memo
      } = vnode;
      if (patchFlag === -2 || dynamicChildren && dynamicChildren.hasOnce) {
        optimized = false;
      }
      if (ref3 != null) {
        pauseTracking();
        setRef(ref3, null, parentSuspense, vnode, true);
        resetTracking();
      }
      if (cacheIndex != null && (!vnode.ctx || vnode.ctx === parentComponent)) {
        parentComponent.renderCache[cacheIndex] = void 0;
      }
      if (shapeFlag & 256 && parentComponent.ctx.deactivate(vnode)) {
        return;
      }
      const shouldInvokeDirs = shapeFlag & 1 && dirs;
      const shouldInvokeVnodeHook = !isAsyncWrapper(vnode);
      let vnodeHook;
      if (shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeBeforeUnmount)) {
        invokeVNodeHook(vnodeHook, parentComponent, vnode);
      }
      if (shapeFlag & 6) {
        unmountComponent(vnode.component, parentSuspense, doRemove);
      } else {
        if (shapeFlag & 128) {
          vnode.suspense.unmount(parentSuspense, doRemove);
          return;
        }
        if (shouldInvokeDirs) {
          invokeDirectiveHook(vnode, null, parentComponent, "beforeUnmount");
        }
        if (shapeFlag & 64) {
          vnode.type.remove(
            vnode,
            parentComponent,
            parentSuspense,
            internals,
            doRemove
          );
        } else if (dynamicChildren && // #5154
        // when v-once is used inside a block, setBlockTracking(-1) marks the
        // parent block with hasOnce: true
        // so that it doesn't take the fast path during unmount - otherwise
        // components nested in v-once are never unmounted.
        !dynamicChildren.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
        (type !== Fragment || patchFlag > 0 && patchFlag & 64)) {
          unmountChildren(
            dynamicChildren,
            parentComponent,
            parentSuspense,
            false,
            true
          );
        } else if (type === Fragment && patchFlag & (128 | 256) || !optimized && shapeFlag & 16) {
          unmountChildren(children, parentComponent, parentSuspense);
        }
        if (doRemove) {
          remove2(vnode);
        }
      }
      const shouldInvalidateMemo = memo != null && cacheIndex == null;
      if (shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeUnmounted) || shouldInvokeDirs || shouldInvalidateMemo) {
        queuePostRenderEffect(() => {
          vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
          shouldInvokeDirs && invokeDirectiveHook(vnode, null, parentComponent, "unmounted");
          if (shouldInvalidateMemo) {
            vnode.el = null;
          }
        }, parentSuspense);
      }
    };
    const remove2 = (vnode) => {
      const { type, el, anchor, transition } = vnode;
      const isFragment = type === Fragment;
      if (isFragment && !transition) {
        removeFragment(el, anchor);
        return;
      }
      if (type === Static) {
        removeStaticNode(vnode);
        if (transition && !transition.persisted && transition.afterLeave) {
          transition.afterLeave();
        }
        return;
      }
      const leavingNode = isFragment ? getTransitionRoot(vnode) : vnode;
      const performRemove = () => {
        if (isFragment) {
          if (hostParentNode(el)) {
            removeFragment(el, anchor);
          }
        } else {
          hostRemove(el);
        }
        if (transition && !transition.persisted && transition.afterLeave) {
          transition.afterLeave();
        }
      };
      if (leavingNode && leavingNode.shapeFlag & 1 && transition && !transition.persisted) {
        const { leave, delayLeave } = transition;
        const leavingEl = leavingNode.el;
        const performLeave = () => leave(leavingEl, performRemove);
        if (delayLeave) {
          delayLeave(leavingEl, performRemove, performLeave);
        } else {
          performLeave();
        }
      } else {
        performRemove();
      }
    };
    const removeFragment = (cur, end) => {
      let next;
      while (cur !== end) {
        next = hostNextSibling(cur);
        hostRemove(cur);
        cur = next;
      }
      hostRemove(end);
    };
    const unmountComponent = (instance, parentSuspense, doRemove) => {
      const { bum, scope, job, subTree, um, m, a } = instance;
      invalidateMount(m);
      invalidateMount(a);
      if (bum) {
        invokeArrayFns(bum);
      }
      scope.stop();
      if (job) {
        job.flags |= 8;
        unmount(subTree, instance, parentSuspense, doRemove);
      } else if (subTree) {
        subTree.transition = instance.vnode.transition;
        unmount(subTree, instance, parentSuspense, doRemove);
      }
      if (um) {
        queuePostRenderEffect(um, parentSuspense);
      }
      const markUnmounted = () => {
        instance.isUnmounted = true;
      };
      markUnmounted.flags = 16;
      queuePostRenderEffect(markUnmounted, parentSuspense);
    };
    const unmountChildren = (children, parentComponent, parentSuspense, doRemove = false, optimized = false, start = 0) => {
      for (let i = start; i < children.length; i++) {
        unmount(children[i], parentComponent, parentSuspense, doRemove, optimized);
      }
    };
    const getNextHostNode = (vnode) => {
      if (vnode.shapeFlag & 6) {
        return getNextHostNode(vnode.component.subTree);
      }
      if (vnode.shapeFlag & 128) {
        return vnode.suspense.next();
      }
      const el = hostNextSibling(vnode.anchor || vnode.el);
      const teleportEnd = el && el[TeleportEndKey];
      return teleportEnd ? hostNextSibling(teleportEnd) : el;
    };
    const render = (vnode, container, namespace) => {
      const minUid = vnode && container._vnode ? void 0 : vnode && vnode.component ? vnode.component.uid : getNextUid();
      flushOnAppMount(() => {
        if (vnode == null) {
          if (container._vnode) {
            unmount(container._vnode, null, null, true);
          }
        } else {
          patch(
            container._vnode || null,
            vnode,
            container,
            null,
            null,
            null,
            namespace
          );
        }
        container._vnode = vnode;
      }, minUid);
    };
    const internals = {
      p: patch,
      um: unmount,
      m: move,
      r: remove2,
      mt: mountComponent,
      mc: mountChildren,
      pc: patchChildren,
      pbc: patchBlockChildren,
      n: getNextHostNode,
      o: options
    };
    let hydrate;
    return {
      render,
      hydrate,
      createApp: createAppAPI(render)
    };
  }
  function resolveChildrenNamespace({ type, props }, currentNamespace) {
    return currentNamespace === "svg" && type === "foreignObject" || currentNamespace === "mathml" && type === "annotation-xml" && props && props.encoding && props.encoding.includes("html") ? void 0 : currentNamespace;
  }
  function toggleRecurse({ effect: effect2, job }, allowed) {
    if (allowed) {
      effect2.flags |= 32;
      job.flags |= 4;
    } else {
      effect2.flags &= -33;
      job.flags &= -5;
    }
  }
  function needTransition(parentSuspense, transition) {
    return (!parentSuspense || parentSuspense && !parentSuspense.pendingBranch) && transition && !transition.persisted;
  }
  function traverseStaticChildren(n1, n2, shallow = false) {
    const ch1 = n1.children;
    const ch2 = n2.children;
    if (isArray(ch1) && isArray(ch2)) {
      for (let i = 0; i < ch1.length; i++) {
        const c1 = ch1[i];
        let c2 = ch2[i];
        if (c2.shapeFlag & 1 && !c2.dynamicChildren) {
          if (c2.patchFlag <= 0 || c2.patchFlag === 32) {
            c2 = ch2[i] = cloneIfMounted(ch2[i]);
            c2.el = c1.el;
          }
          if (!shallow && c2.patchFlag !== -2)
            traverseStaticChildren(c1, c2);
        }
        if (c2.type === Text) {
          if (c2.patchFlag === -1) {
            c2 = ch2[i] = cloneIfMounted(c2);
          }
          c2.el = c1.el;
        }
        if (c2.type === Static) {
          c2 = ch2[i] = cloneIfMounted(c2);
          c2.el = c1.el;
          c2.anchor = c1.anchor;
        }
        if (c2.type === Comment && !c2.el) {
          c2.el = c1.el;
        }
      }
    }
  }
  function getSequence(arr) {
    const p2 = arr.slice();
    const result = [0];
    let i, j, u, v, c;
    const len = arr.length;
    for (i = 0; i < len; i++) {
      const arrI = arr[i];
      if (arrI !== 0) {
        j = result[result.length - 1];
        if (arr[j] < arrI) {
          p2[i] = j;
          result.push(i);
          continue;
        }
        u = 0;
        v = result.length - 1;
        while (u < v) {
          c = u + v >> 1;
          if (arr[result[c]] < arrI) {
            u = c + 1;
          } else {
            v = c;
          }
        }
        if (arrI < arr[result[u]]) {
          if (u > 0) {
            p2[i] = result[u - 1];
          }
          result[u] = i;
        }
      }
    }
    u = result.length;
    v = result[u - 1];
    while (u-- > 0) {
      result[u] = v;
      v = p2[v];
    }
    return result;
  }
  function locateUnresolvedAsyncRoot(instance) {
    const subComponent = instance.subTree.component;
    if (subComponent) {
      if (subComponent.asyncDep && !subComponent.asyncResolved) {
        return subComponent;
      } else {
        return locateUnresolvedAsyncRoot(subComponent);
      }
    }
  }
  function invalidateMount(hooks) {
    if (hooks) {
      for (let i = 0; i < hooks.length; i++)
        hooks[i].flags |= 8;
    }
  }
  function resolveAsyncComponentPlaceholder(anchorVnode) {
    if (anchorVnode.placeholder) {
      return anchorVnode.placeholder;
    }
    const instance = anchorVnode.component;
    if (instance) {
      return resolveAsyncComponentPlaceholder(instance.subTree);
    }
    const suspense = anchorVnode.suspense;
    if (suspense && suspense.activeBranch) {
      return resolveAsyncComponentPlaceholder(suspense.activeBranch);
    }
    return null;
  }
  const isSuspense = (type) => type.__isSuspense;
  const deferredEnterKey = /* @__PURE__ */ Symbol("_deferredEnter");
  function queueEffectWithSuspense(fn, suspense) {
    if (suspense && suspense.pendingBranch) {
      if (isArray(fn)) {
        suspense.effects.push(...fn);
      } else {
        suspense.effects.push(fn);
      }
    } else {
      queuePostFlushCb(fn);
    }
  }
  const Fragment = /* @__PURE__ */ Symbol.for("v-fgt");
  const Text = /* @__PURE__ */ Symbol.for("v-txt");
  const Comment = /* @__PURE__ */ Symbol.for("v-cmt");
  const Static = /* @__PURE__ */ Symbol.for("v-stc");
  const blockStack = [];
  let currentBlock = null;
  function openBlock(disableTracking = false) {
    blockStack.push(currentBlock = disableTracking ? null : []);
  }
  function closeBlock() {
    blockStack.pop();
    currentBlock = blockStack[blockStack.length - 1] || null;
  }
  let isBlockTreeEnabled = 1;
  function setBlockTracking(value2, inVOnce = false) {
    isBlockTreeEnabled += value2;
    if (value2 < 0 && currentBlock && inVOnce) {
      currentBlock.hasOnce = true;
    }
  }
  function setupBlock(vnode) {
    vnode.dynamicChildren = isBlockTreeEnabled > 0 ? currentBlock || EMPTY_ARR : null;
    closeBlock();
    if (isBlockTreeEnabled > 0 && currentBlock) {
      currentBlock.push(vnode);
    }
    return vnode;
  }
  function createElementBlock(type, props, children, patchFlag, dynamicProps, shapeFlag) {
    return setupBlock(
      createBaseVNode(
        type,
        props,
        children,
        patchFlag,
        dynamicProps,
        shapeFlag,
        true
      )
    );
  }
  function createBlock(type, props, children, patchFlag, dynamicProps) {
    return setupBlock(
      createVNode(
        type,
        props,
        children,
        patchFlag,
        dynamicProps,
        true
      )
    );
  }
  function isVNode(value2) {
    return value2 ? value2.__v_isVNode === true : false;
  }
  function isSameVNodeType(n1, n2) {
    return n1.type === n2.type && n1.key === n2.key;
  }
  const normalizeKey = ({ key }) => key != null ? key : null;
  const normalizeRef = ({
    ref: ref3,
    ref_key,
    ref_for
  }) => {
    if (typeof ref3 === "number") {
      ref3 = "" + ref3;
    }
    return ref3 != null ? isString(ref3) || /* @__PURE__ */ isRef(ref3) || isFunction(ref3) ? { i: currentRenderingInstance, r: ref3, k: ref_key, f: !!ref_for } : ref3 : null;
  };
  function createBaseVNode(type, props = null, children = null, patchFlag = 0, dynamicProps = null, shapeFlag = type === Fragment ? 0 : 1, isBlockNode = false, needFullChildrenNormalization = false) {
    const vnode = {
      __v_isVNode: true,
      __v_skip: true,
      type,
      props,
      key: props && normalizeKey(props),
      ref: props && normalizeRef(props),
      scopeId: currentScopeId,
      slotScopeIds: null,
      children,
      component: null,
      suspense: null,
      ssContent: null,
      ssFallback: null,
      dirs: null,
      transition: null,
      el: null,
      anchor: null,
      target: null,
      targetStart: null,
      targetAnchor: null,
      staticCount: 0,
      shapeFlag,
      patchFlag,
      dynamicProps,
      dynamicChildren: null,
      appContext: null,
      ctx: currentRenderingInstance
    };
    if (needFullChildrenNormalization) {
      normalizeChildren(vnode, children);
      if (shapeFlag & 128) {
        type.normalize(vnode);
      }
    } else if (children) {
      vnode.shapeFlag |= isString(children) ? 8 : 16;
    }
    if (isBlockTreeEnabled > 0 && // avoid a block node from tracking itself
    !isBlockNode && // has current parent block
    currentBlock && // presence of a patch flag indicates this node needs patching on updates.
    // component nodes also should always be patched, because even if the
    // component doesn't need to update, it needs to persist the instance on to
    // the next vnode so that it can be properly unmounted later.
    (vnode.patchFlag > 0 || shapeFlag & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
    // vnode should not be considered dynamic due to handler caching.
    vnode.patchFlag !== 32) {
      currentBlock.push(vnode);
    }
    return vnode;
  }
  const createVNode = _createVNode;
  function _createVNode(type, props = null, children = null, patchFlag = 0, dynamicProps = null, isBlockNode = false) {
    if (!type || type === NULL_DYNAMIC_COMPONENT) {
      type = Comment;
    }
    if (isVNode(type)) {
      const cloned = cloneVNode(
        type,
        props,
        true
        /* mergeRef: true */
      );
      if (children) {
        normalizeChildren(cloned, children);
      }
      if (isBlockTreeEnabled > 0 && !isBlockNode && currentBlock) {
        const index = cloned.shapeFlag & 6 ? currentBlock.indexOf(type) : -1;
        if (index > -1) {
          currentBlock[index] = cloned;
        } else {
          currentBlock.push(cloned);
        }
      }
      cloned.patchFlag = -2;
      return cloned;
    }
    if (isClassComponent(type)) {
      type = type.__vccOpts;
    }
    if (props) {
      props = guardReactiveProps(props);
      let { class: klass, style } = props;
      if (klass && !isString(klass)) {
        props.class = normalizeClass(klass);
      }
      if (isObject(style)) {
        if (/* @__PURE__ */ isProxy(style) && !isArray(style)) {
          style = extend({}, style);
        }
        props.style = normalizeStyle(style);
      }
    }
    const shapeFlag = isString(type) ? 1 : isSuspense(type) ? 128 : isTeleport(type) ? 64 : isObject(type) ? 4 : isFunction(type) ? 2 : 0;
    return createBaseVNode(
      type,
      props,
      children,
      patchFlag,
      dynamicProps,
      shapeFlag,
      isBlockNode,
      true
    );
  }
  function guardReactiveProps(props) {
    if (!props) return null;
    if (/* @__PURE__ */ isProxy(props)) return extend({}, props);
    return isInternalObject(props) ? extend({}, props[rawAttrsKey] || props) : props;
  }
  function cloneVNode(vnode, extraProps, mergeRef = false, cloneTransition = false) {
    const { props, ref: ref3, patchFlag, children, transition } = vnode;
    const mergedProps = extraProps ? mergeProps(props || {}, extraProps) : props;
    const cloned = {
      __v_isVNode: true,
      __v_skip: true,
      type: vnode.type,
      props: mergedProps,
      key: mergedProps && normalizeKey(mergedProps),
      ref: extraProps && extraProps.ref ? (
        // #2078 in the case of <component :is="vnode" ref="extra"/>
        // if the vnode itself already has a ref, cloneVNode will need to merge
        // the refs so the single vnode can be set on multiple refs
        mergeRef && ref3 ? isArray(ref3) ? ref3.concat(normalizeRef(extraProps)) : [ref3, normalizeRef(extraProps)] : normalizeRef(extraProps)
      ) : ref3,
      scopeId: vnode.scopeId,
      slotScopeIds: vnode.slotScopeIds,
      children,
      target: vnode.target,
      targetStart: vnode.targetStart,
      targetAnchor: vnode.targetAnchor,
      staticCount: vnode.staticCount,
      shapeFlag: vnode.shapeFlag,
      // if the vnode is cloned with extra props, we can no longer assume its
      // existing patch flag to be reliable and need to add the FULL_PROPS flag.
      // note: preserve flag for fragments since they use the flag for children
      // fast paths only.
      patchFlag: extraProps && vnode.type !== Fragment ? patchFlag === -1 ? 16 : patchFlag | 16 : patchFlag,
      dynamicProps: vnode.dynamicProps,
      dynamicChildren: vnode.dynamicChildren,
      appContext: vnode.appContext,
      dirs: vnode.dirs,
      transition,
      // These should technically only be non-null on mounted VNodes. However,
      // they *should* be copied for kept-alive vnodes. So we just always copy
      // them since them being non-null during a mount doesn't affect the logic as
      // they will simply be overwritten.
      component: vnode.component,
      suspense: vnode.suspense,
      ssContent: vnode.ssContent && cloneVNode(vnode.ssContent),
      ssFallback: vnode.ssFallback && cloneVNode(vnode.ssFallback),
      placeholder: vnode.placeholder,
      el: vnode.el,
      anchor: vnode.anchor,
      ctx: vnode.ctx,
      ce: vnode.ce,
      cacheIndex: vnode.cacheIndex
    };
    if (transition && cloneTransition) {
      setTransitionHooks(
        cloned,
        transition.clone(cloned)
      );
    }
    return cloned;
  }
  function createTextVNode(text = " ", flag = 0) {
    return createVNode(Text, null, text, flag);
  }
  function createStaticVNode(content, numberOfNodes) {
    const vnode = createVNode(Static, null, content);
    vnode.staticCount = numberOfNodes;
    return vnode;
  }
  function createCommentVNode(text = "", asBlock = false) {
    return asBlock ? (openBlock(), createBlock(Comment, null, text)) : createVNode(Comment, null, text);
  }
  function normalizeVNode(child) {
    if (child == null || typeof child === "boolean") {
      return createVNode(Comment);
    } else if (isArray(child)) {
      return createVNode(
        Fragment,
        null,
        // #3666, avoid reference pollution when reusing vnode
        child.slice()
      );
    } else if (isVNode(child)) {
      return cloneIfMounted(child);
    } else {
      return createVNode(Text, null, String(child));
    }
  }
  function cloneIfMounted(child) {
    return child.el === null && child.patchFlag !== -1 || child.memo ? child : cloneVNode(child);
  }
  function normalizeChildren(vnode, children) {
    let type = 0;
    const { shapeFlag } = vnode;
    if (children == null) {
      children = null;
    } else if (isArray(children)) {
      type = 16;
    } else if (typeof children === "object") {
      if (shapeFlag & (1 | 64)) {
        const slot = children.default;
        if (slot) {
          slot._c && (slot._d = false);
          normalizeChildren(vnode, slot());
          slot._c && (slot._d = true);
        }
        return;
      } else {
        type = 32;
        const slotFlag = children._;
        if (!slotFlag && !isInternalObject(children)) {
          children._ctx = currentRenderingInstance;
        } else if (slotFlag === 3 && currentRenderingInstance) {
          if (currentRenderingInstance.slots._ === 1) {
            children._ = 1;
          } else {
            children._ = 2;
            vnode.patchFlag |= 1024;
          }
        }
      }
    } else if (isFunction(children)) {
      if (shapeFlag & (1 | 64)) {
        normalizeChildren(vnode, { default: children });
        return;
      }
      children = { default: children, _ctx: currentRenderingInstance };
      type = 32;
    } else {
      children = String(children);
      if (shapeFlag & 64) {
        type = 16;
        children = [createTextVNode(children)];
      } else {
        type = 8;
      }
    }
    vnode.children = children;
    vnode.shapeFlag |= type;
  }
  function mergeProps(...args) {
    const ret = {};
    for (let i = 0; i < args.length; i++) {
      const toMerge = args[i];
      for (const key in toMerge) {
        if (key === "class") {
          if (ret.class !== toMerge.class) {
            ret.class = normalizeClass([ret.class, toMerge.class]);
          }
        } else if (key === "style") {
          ret.style = normalizeStyle([ret.style, toMerge.style]);
        } else if (isOn(key)) {
          const existing = ret[key];
          const incoming = toMerge[key];
          if (incoming && existing !== incoming && !(isArray(existing) && existing.includes(incoming))) {
            ret[key] = existing ? [].concat(existing, incoming) : incoming;
          } else if (incoming == null && existing == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
          // the model listener.
          !isModelListener(key)) {
            ret[key] = incoming;
          }
        } else if (key !== "") {
          ret[key] = toMerge[key];
        }
      }
    }
    return ret;
  }
  function invokeVNodeHook(hook, instance, vnode, prevVNode = null) {
    callWithAsyncErrorHandling(hook, instance, 7, [
      vnode,
      prevVNode
    ]);
  }
  const emptyAppContext = /* @__PURE__ */ createAppContext();
  let uid = 0;
  function getNextUid() {
    return uid;
  }
  function createComponentInstance(vnode, parent, suspense) {
    const type = vnode.type;
    const appContext = (parent ? parent.appContext : vnode.appContext) || emptyAppContext;
    const instance = {
      uid: uid++,
      vnode,
      type,
      parent,
      appContext,
      root: null,
      // to be immediately set
      next: null,
      subTree: null,
      // will be set synchronously right after creation
      effect: null,
      update: null,
      // will be set synchronously right after creation
      job: null,
      scope: new EffectScope(
        true
        /* detached */
      ),
      render: null,
      proxy: null,
      exposed: null,
      exposeProxy: null,
      withProxy: null,
      provides: parent ? parent.provides : Object.create(appContext.provides),
      ids: parent ? parent.ids : ["", 0, 0],
      accessCache: null,
      renderCache: [],
      // local resolved assets
      components: null,
      directives: null,
      // resolved props and emits options
      propsOptions: normalizePropsOptions(type, appContext),
      emitsOptions: normalizeEmitsOptions(type, appContext),
      // emit
      emit: null,
      // to be set immediately
      emitted: null,
      // props default value
      propsDefaults: EMPTY_OBJ,
      // inheritAttrs
      inheritAttrs: type.inheritAttrs,
      // state
      ctx: EMPTY_OBJ,
      data: EMPTY_OBJ,
      props: EMPTY_OBJ,
      attrs: EMPTY_OBJ,
      slots: EMPTY_OBJ,
      refs: EMPTY_OBJ,
      setupState: EMPTY_OBJ,
      setupContext: null,
      // suspense related
      suspense,
      suspenseId: suspense ? suspense.pendingId : 0,
      asyncDep: null,
      asyncResolved: false,
      // lifecycle hooks
      // not using enums here because it results in computed properties
      isMounted: false,
      isUnmounted: false,
      isDeactivated: false,
      bc: null,
      c: null,
      bm: null,
      m: null,
      bu: null,
      u: null,
      um: null,
      bum: null,
      da: null,
      a: null,
      rtg: null,
      rtc: null,
      ec: null,
      sp: null
    };
    {
      instance.ctx = { _: instance };
    }
    instance.root = parent ? parent.root : instance;
    instance.emit = emit.bind(null, instance);
    if (vnode.ce) {
      vnode.ce(instance);
    }
    return instance;
  }
  let currentInstance = null;
  const getCurrentInstance = () => currentInstance || currentRenderingInstance;
  let internalSetCurrentInstance;
  let setInSSRSetupState;
  {
    const g = getGlobalThis();
    const registerGlobalSetter = (key, setter) => {
      let setters;
      if (!(setters = g[key])) setters = g[key] = [];
      setters.push(setter);
      return (v) => {
        if (setters.length > 1) setters.forEach((set) => set(v));
        else setters[0](v);
      };
    };
    internalSetCurrentInstance = registerGlobalSetter(
      `__VUE_INSTANCE_SETTERS__`,
      (v) => currentInstance = v
    );
    setInSSRSetupState = registerGlobalSetter(
      `__VUE_SSR_SETTERS__`,
      (v) => isInSSRComponentSetup = v
    );
  }
  const setCurrentInstance = (instance) => {
    const prev = currentInstance;
    internalSetCurrentInstance(instance);
    instance.scope.on();
    return () => {
      instance.scope.off();
      internalSetCurrentInstance(prev);
    };
  };
  const unsetCurrentInstance = () => {
    currentInstance && currentInstance.scope.off();
    internalSetCurrentInstance(null);
  };
  function isStatefulComponent(instance) {
    return instance.vnode.shapeFlag & 4;
  }
  let isInSSRComponentSetup = false;
  function setupComponent(instance, isSSR = false, optimized = false) {
    isSSR && setInSSRSetupState(isSSR);
    const { props, children } = instance.vnode;
    const isStateful = isStatefulComponent(instance);
    initProps(instance, props, isStateful, isSSR);
    initSlots(instance, children, optimized || isSSR);
    const setupResult = isStateful ? setupStatefulComponent(instance, isSSR) : void 0;
    isSSR && setInSSRSetupState(false);
    return setupResult;
  }
  function setupStatefulComponent(instance, isSSR) {
    const Component = instance.type;
    instance.accessCache = /* @__PURE__ */ Object.create(null);
    instance.proxy = new Proxy(instance.ctx, PublicInstanceProxyHandlers);
    const { setup } = Component;
    if (setup) {
      pauseTracking();
      const setupContext = instance.setupContext = setup.length > 1 ? createSetupContext(instance) : null;
      const reset = setCurrentInstance(instance);
      const setupResult = callWithErrorHandling(
        setup,
        instance,
        0,
        [
          instance.props,
          setupContext
        ]
      );
      const isAsyncSetup = isPromise(setupResult);
      resetTracking();
      reset();
      if ((isAsyncSetup || instance.sp) && !isAsyncWrapper(instance)) {
        markAsyncBoundary(instance);
      }
      if (isAsyncSetup) {
        setupResult.then(unsetCurrentInstance, unsetCurrentInstance);
        if (isSSR) {
          return setupResult.then((resolvedResult) => {
            setInSSRSetupState(true);
            try {
              handleSetupResult(instance, resolvedResult, isSSR);
            } finally {
              setInSSRSetupState(false);
            }
          }).catch((e) => {
            handleError(e, instance, 0, void 0, true);
            instance.ssrRender = (_, push) => push("<!---->");
          });
        } else {
          instance.asyncDep = setupResult;
        }
      } else {
        handleSetupResult(instance, setupResult);
      }
    } else {
      finishComponentSetup(instance);
    }
  }
  function handleSetupResult(instance, setupResult, isSSR) {
    if (isFunction(setupResult)) {
      if (instance.type.__ssrInlineRender) {
        instance.ssrRender = setupResult;
      } else {
        instance.render = setupResult;
      }
    } else if (isObject(setupResult)) {
      instance.setupState = proxyRefs(setupResult);
    } else ;
    finishComponentSetup(instance);
  }
  function finishComponentSetup(instance, isSSR, skipOptions) {
    const Component = instance.type;
    if (!instance.render) {
      instance.render = Component.render || NOOP;
    }
    {
      const reset = setCurrentInstance(instance);
      pauseTracking();
      try {
        applyOptions(instance);
      } finally {
        resetTracking();
        reset();
      }
    }
  }
  const rawAttrsKey = /* @__PURE__ */ Symbol();
  const attrsProxyHandlers = {
    get(target, key) {
      track(target, "get", "");
      return key === rawAttrsKey ? target : target[key];
    }
  };
  function createSetupContext(instance) {
    const expose = (exposed) => {
      instance.exposed = exposed || {};
    };
    {
      return {
        attrs: new Proxy(instance.attrs, attrsProxyHandlers),
        slots: instance.slots,
        emit: instance.emit,
        expose
      };
    }
  }
  function getComponentPublicInstance(instance) {
    if (instance.exposed) {
      return instance.exposeProxy || (instance.exposeProxy = new Proxy(proxyRefs(markRaw(instance.exposed)), {
        get(target, key) {
          if (key in target) {
            return target[key];
          } else if (key in publicPropertiesMap) {
            return publicPropertiesMap[key](instance);
          }
        },
        has(target, key) {
          return key in target || key in publicPropertiesMap;
        }
      }));
    } else {
      return instance.proxy;
    }
  }
  const classifyRE = /(?:^|[-_])\w/g;
  const classify = (str) => str.replace(classifyRE, (c) => c.toUpperCase()).replace(/[-_]/g, "");
  function getComponentName(Component, includeInferred = true) {
    return isFunction(Component) ? Component.displayName || Component.name : Component.name || includeInferred && Component.__name;
  }
  function formatComponentName(instance, Component, isRoot = false) {
    let name = getComponentName(Component);
    if (!name && Component.__file) {
      const match = Component.__file.match(/([^/\\]+)\.\w+$/);
      if (match) {
        name = match[1];
      }
    }
    if (!name && instance) {
      const inferFromRegistry = (registry) => {
        for (const key in registry) {
          if (registry[key] === Component) {
            return key;
          }
        }
      };
      name = inferFromRegistry(instance.components) || instance.parent && inferFromRegistry(
        instance.parent.type.components
      ) || inferFromRegistry(instance.appContext.components);
    }
    return name ? classify(name) : isRoot ? `App` : `Anonymous`;
  }
  function isClassComponent(value2) {
    return isFunction(value2) && "__vccOpts" in value2;
  }
  const computed = (getterOrOptions, debugOptions) => {
    const c = /* @__PURE__ */ computed$1(getterOrOptions, debugOptions, isInSSRComponentSetup);
    return c;
  };
  function h(type, propsOrChildren, children) {
    try {
      setBlockTracking(-1);
      const l = arguments.length;
      if (l === 2) {
        if (isObject(propsOrChildren) && !isArray(propsOrChildren)) {
          if (isVNode(propsOrChildren)) {
            return createVNode(type, null, [propsOrChildren]);
          }
          return createVNode(type, propsOrChildren);
        } else {
          return createVNode(type, null, propsOrChildren);
        }
      } else {
        if (l > 3) {
          children = Array.prototype.slice.call(arguments, 2);
        } else if (l === 3 && isVNode(children)) {
          children = [children];
        }
        return createVNode(type, propsOrChildren, children);
      }
    } finally {
      setBlockTracking(1);
    }
  }
  const version = "3.5.48";
  let policy = void 0;
  const tt = typeof window !== "undefined" && window.trustedTypes;
  if (tt) {
    try {
      policy = /* @__PURE__ */ tt.createPolicy("vue", {
        createHTML: (val) => val
      });
    } catch (e) {
    }
  }
  const unsafeToTrustedHTML = policy ? (val) => policy.createHTML(val) : (val) => val;
  const svgNS = "http://www.w3.org/2000/svg";
  const mathmlNS = "http://www.w3.org/1998/Math/MathML";
  const doc = typeof document !== "undefined" ? document : null;
  const templateContainer = doc && /* @__PURE__ */ doc.createElement("template");
  const nodeOps = {
    insert: (child, parent, anchor) => {
      parent.insertBefore(child, anchor || null);
    },
    remove: (child) => {
      const parent = child.parentNode;
      if (parent) {
        parent.removeChild(child);
      }
    },
    createElement: (tag, namespace, is, props) => {
      const el = namespace === "svg" ? doc.createElementNS(svgNS, tag) : namespace === "mathml" ? doc.createElementNS(mathmlNS, tag) : is ? doc.createElement(tag, { is }) : doc.createElement(tag);
      if (tag === "select" && props && props.multiple != null) {
        el.setAttribute("multiple", props.multiple);
      }
      return el;
    },
    createText: (text) => doc.createTextNode(text),
    createComment: (text) => doc.createComment(text),
    setText: (node2, text) => {
      node2.nodeValue = text;
    },
    setElementText: (el, text) => {
      el.textContent = text;
    },
    parentNode: (node2) => node2.parentNode,
    nextSibling: (node2) => node2.nextSibling,
    querySelector: (selector) => doc.querySelector(selector),
    setScopeId(el, id) {
      el.setAttribute(id, "");
    },
    // __UNSAFE__
    // Reason: innerHTML.
    // Static content here can only come from compiled templates.
    // As long as the user only uses trusted templates, this is safe.
    insertStaticContent(content, parent, anchor, namespace, start, end) {
      const before = anchor ? anchor.previousSibling : parent.lastChild;
      if (start && (start === end || start.nextSibling)) {
        while (true) {
          parent.insertBefore(start.cloneNode(true), anchor);
          if (start === end || !(start = start.nextSibling)) break;
        }
      } else {
        templateContainer.innerHTML = unsafeToTrustedHTML(
          namespace === "svg" ? `<svg>${content}</svg>` : namespace === "mathml" ? `<math>${content}</math>` : content
        );
        const template = templateContainer.content;
        if (namespace === "svg" || namespace === "mathml") {
          const wrapper = template.firstChild;
          while (wrapper.firstChild) {
            template.appendChild(wrapper.firstChild);
          }
          template.removeChild(wrapper);
        }
        parent.insertBefore(template, anchor);
      }
      return [
        // first
        before ? before.nextSibling : parent.firstChild,
        // last
        anchor ? anchor.previousSibling : parent.lastChild
      ];
    }
  };
  const vtcKey = /* @__PURE__ */ Symbol("_vtc");
  function patchClass(el, value2, isSVG) {
    const transitionClasses = el[vtcKey];
    if (transitionClasses) {
      value2 = (value2 ? [value2, ...transitionClasses] : [...transitionClasses]).join(" ");
    }
    if (value2 == null) {
      el.removeAttribute("class");
    } else if (isSVG) {
      el.setAttribute("class", value2);
    } else {
      el.className = value2;
    }
  }
  const vShowOriginalDisplay = /* @__PURE__ */ Symbol("_vod");
  const vShowHidden = /* @__PURE__ */ Symbol("_vsh");
  const CSS_VAR_TEXT = /* @__PURE__ */ Symbol("");
  const displayRE = /(?:^|;)\s*display\s*:/;
  function patchStyle(el, prev, next) {
    const style = el.style;
    const isCssString = isString(next);
    let hasControlledDisplay = false;
    if (next && !isCssString) {
      if (prev) {
        if (!isString(prev)) {
          for (const key in prev) {
            if (next[key] == null) {
              setStyle(style, key, "");
            }
          }
        } else {
          for (const prevStyle of prev.split(";")) {
            const key = prevStyle.slice(0, prevStyle.indexOf(":")).trim();
            if (next[key] == null) {
              setStyle(style, key, "");
            }
          }
        }
      }
      for (const key in next) {
        if (key === "display") {
          hasControlledDisplay = true;
        }
        const value2 = next[key];
        if (value2 != null) {
          if (!shouldPreserveTextareaResizeStyle(
            el,
            key,
            !isString(prev) && prev ? prev[key] : void 0,
            value2
          )) {
            setStyle(style, key, value2);
          }
        } else {
          setStyle(style, key, "");
        }
      }
    } else {
      if (isCssString) {
        if (prev !== next) {
          const cssVarText = style[CSS_VAR_TEXT];
          if (cssVarText) {
            next += ";" + cssVarText;
          }
          style.cssText = next;
          hasControlledDisplay = displayRE.test(next);
        }
      } else if (prev) {
        el.removeAttribute("style");
      }
    }
    if (vShowOriginalDisplay in el) {
      if (!isCssString || prev !== next) {
        el[vShowOriginalDisplay] = hasControlledDisplay ? style.display : "";
      }
      if (el[vShowHidden]) {
        style.display = "none";
      }
    }
  }
  const importantRE = /\s*!important$/;
  function setStyle(style, name, val) {
    if (isArray(val)) {
      val.forEach((v) => setStyle(style, name, v));
    } else {
      if (val == null) val = "";
      if (name.startsWith("--")) {
        if (importantRE.test(val)) {
          style.setProperty(name, val.replace(importantRE, ""), "important");
        } else {
          style.setProperty(name, val);
        }
      } else {
        const prefixed = autoPrefix(style, name);
        if (importantRE.test(val)) {
          style.setProperty(
            hyphenate(prefixed),
            val.replace(importantRE, ""),
            "important"
          );
        } else {
          style[prefixed] = val;
        }
      }
    }
  }
  const prefixes = ["Webkit", "Moz", "ms"];
  const prefixCache = {};
  function autoPrefix(style, rawName) {
    const cached = prefixCache[rawName];
    if (cached) {
      return cached;
    }
    let name = camelize(rawName);
    if (name !== "filter" && name in style) {
      return prefixCache[rawName] = name;
    }
    name = capitalize(name);
    for (let i = 0; i < prefixes.length; i++) {
      const prefixed = prefixes[i] + name;
      if (prefixed in style) {
        return prefixCache[rawName] = prefixed;
      }
    }
    return rawName;
  }
  function shouldPreserveTextareaResizeStyle(el, key, prev, next) {
    return el.tagName === "TEXTAREA" && (key === "width" || key === "height") && isString(next) && prev === next;
  }
  const xlinkNS = "http://www.w3.org/1999/xlink";
  function patchAttr(el, key, value2, isSVG, instance, isBoolean = isSpecialBooleanAttr(key)) {
    if (isSVG && key.startsWith("xlink:")) {
      if (value2 == null) {
        el.removeAttributeNS(xlinkNS, key.slice(6, key.length));
      } else {
        el.setAttributeNS(xlinkNS, key, value2);
      }
    } else {
      if (value2 == null || isBoolean && !includeBooleanAttr(value2)) {
        el.removeAttribute(key);
      } else {
        el.setAttribute(
          key,
          isBoolean ? "" : isSymbol(value2) ? String(value2) : value2
        );
      }
    }
  }
  function patchDOMProp(el, key, value2, parentComponent, attrName) {
    if (key === "innerHTML" || key === "textContent") {
      if (value2 != null) {
        el[key] = key === "innerHTML" ? unsafeToTrustedHTML(value2) : value2;
      }
      return;
    }
    const tag = el.tagName;
    if (key === "value" && tag !== "PROGRESS" && // custom elements may use _value internally
    !tag.includes("-")) {
      const oldValue = tag === "OPTION" ? el.getAttribute("value") || "" : el.value;
      const newValue = value2 == null ? (
        // #11647: value should be set as empty string for null and undefined,
        // but <input type="checkbox"> should be set as 'on'.
        el.type === "checkbox" ? "on" : ""
      ) : String(value2);
      if (oldValue !== newValue || !("_value" in el)) {
        el.value = newValue;
      }
      if (value2 == null) {
        el.removeAttribute(key);
      }
      el._value = value2;
      return;
    }
    let needRemove = false;
    if (value2 === "" || value2 == null) {
      const type = typeof el[key];
      if (type === "boolean") {
        value2 = includeBooleanAttr(value2);
      } else if (value2 == null && type === "string") {
        value2 = "";
        needRemove = true;
      } else if (type === "number") {
        value2 = 0;
        needRemove = true;
      }
    }
    try {
      el[key] = value2;
    } catch (e) {
    }
    needRemove && el.removeAttribute(attrName || key);
  }
  function addEventListener(el, event2, handler, options) {
    el.addEventListener(event2, handler, options);
  }
  function removeEventListener(el, event2, handler, options) {
    el.removeEventListener(event2, handler, options);
  }
  const veiKey = /* @__PURE__ */ Symbol("_vei");
  function patchEvent(el, rawName, prevValue, nextValue, instance = null) {
    const invokers = el[veiKey] || (el[veiKey] = {});
    const existingInvoker = invokers[rawName];
    if (nextValue && existingInvoker) {
      existingInvoker.value = nextValue;
    } else {
      const [name, options] = parseName(rawName);
      if (nextValue) {
        const invoker = invokers[rawName] = createInvoker(
          nextValue,
          instance
        );
        addEventListener(el, name, invoker, options);
      } else if (existingInvoker) {
        removeEventListener(el, name, existingInvoker, options);
        invokers[rawName] = void 0;
      }
    }
  }
  const optionsModifierRE = /(Once|Passive|Capture)$/;
  const optionsModifierEventRE = /^on:?(?:Once|Passive|Capture)$/;
  function parseName(name) {
    let options;
    let m;
    while ((m = name.match(optionsModifierRE)) && !optionsModifierEventRE.test(name)) {
      if (!options) options = {};
      name = name.slice(0, name.length - m[1].length);
      options[m[1].toLowerCase()] = true;
    }
    const event2 = name[2] === ":" ? name.slice(3) : hyphenate(name.slice(2));
    return [event2, options];
  }
  let cachedNow = 0;
  const p = /* @__PURE__ */ Promise.resolve();
  const getNow = () => cachedNow || (p.then(() => cachedNow = 0), cachedNow = Date.now());
  function createInvoker(initialValue, instance) {
    const invoker = (e) => {
      if (!e._vts) {
        e._vts = Date.now();
      } else if (e._vts <= invoker.attached) {
        return;
      }
      const value2 = invoker.value;
      if (isArray(value2)) {
        const originalStop = e.stopImmediatePropagation;
        e.stopImmediatePropagation = () => {
          originalStop.call(e);
          e._stopped = true;
        };
        const handlers = value2.slice();
        const args = [e];
        for (let i = 0; i < handlers.length; i++) {
          if (e._stopped) {
            break;
          }
          const handler = handlers[i];
          if (handler) {
            callWithAsyncErrorHandling(
              handler,
              instance,
              5,
              args
            );
          }
        }
      } else {
        callWithAsyncErrorHandling(
          value2,
          instance,
          5,
          [e]
        );
      }
    };
    invoker.value = initialValue;
    invoker.attached = getNow();
    return invoker;
  }
  const isNativeOn = (key) => key.charCodeAt(0) === 111 && key.charCodeAt(1) === 110 && // lowercase letter
  key.charCodeAt(2) > 96 && key.charCodeAt(2) < 123;
  const patchProp = (el, key, prevValue, nextValue, namespace, parentComponent) => {
    const isSVG = namespace === "svg";
    if (key === "class") {
      patchClass(el, nextValue, isSVG);
    } else if (key === "style") {
      patchStyle(el, prevValue, nextValue);
    } else if (isOn(key)) {
      if (!isModelListener(key)) {
        patchEvent(el, key, prevValue, nextValue, parentComponent);
      }
    } else if (key[0] === "." ? (key = key.slice(1), true) : key[0] === "^" ? (key = key.slice(1), false) : shouldSetAsProp(el, key, nextValue, isSVG)) {
      patchDOMProp(el, key, nextValue);
      if (!el.tagName.includes("-") && (key === "value" || key === "checked" || key === "selected")) {
        patchAttr(el, key, nextValue, isSVG, parentComponent, key !== "value");
      }
    } else if (
      // #11081 force set props for possible async custom element
      el._isVueCE && // #12408 check if it's declared prop or it's async custom element
      (shouldSetAsPropForVueCE(el, key) || // @ts-expect-error _def is private
      el._def.__asyncLoader && (/[A-Z]/.test(key) || !isString(nextValue)))
    ) {
      patchDOMProp(el, camelize(key), nextValue, parentComponent, key);
    } else {
      if (key === "true-value") {
        el._trueValue = nextValue;
      } else if (key === "false-value") {
        el._falseValue = nextValue;
      }
      patchAttr(el, key, nextValue, isSVG);
    }
  };
  function shouldSetAsProp(el, key, value2, isSVG) {
    if (isSVG) {
      if (key === "innerHTML" || key === "textContent") {
        return true;
      }
      if (key in el && isNativeOn(key) && isFunction(value2)) {
        return true;
      }
      return false;
    }
    if (key === "spellcheck" || key === "draggable" || key === "translate" || key === "autocorrect") {
      return false;
    }
    if (key === "sandbox" && el.tagName === "IFRAME") {
      return false;
    }
    if (key === "form") {
      return false;
    }
    if (key === "list" && el.tagName === "INPUT") {
      return false;
    }
    if (key === "type" && el.tagName === "TEXTAREA") {
      return false;
    }
    if (key === "width" || key === "height") {
      const tag = el.tagName;
      if (tag === "IMG" || tag === "VIDEO" || tag === "CANVAS" || tag === "SOURCE") {
        return false;
      }
    }
    if (isNativeOn(key) && isString(value2)) {
      return false;
    }
    return key in el;
  }
  function shouldSetAsPropForVueCE(el, key) {
    const props = (
      // @ts-expect-error _def is private
      el._def.props
    );
    if (!props) {
      return false;
    }
    const camelKey = camelize(key);
    return Array.isArray(props) ? props.some((prop) => camelize(prop) === camelKey) : Object.keys(props).some((prop) => camelize(prop) === camelKey);
  }
  const systemModifiers = ["ctrl", "shift", "alt", "meta"];
  const modifierGuards = {
    stop: (e) => e.stopPropagation(),
    prevent: (e) => e.preventDefault(),
    self: (e) => e.target !== e.currentTarget,
    ctrl: (e) => !e.ctrlKey,
    shift: (e) => !e.shiftKey,
    alt: (e) => !e.altKey,
    meta: (e) => !e.metaKey,
    left: (e) => "button" in e && e.button !== 0,
    middle: (e) => "button" in e && e.button !== 1,
    right: (e) => "button" in e && e.button !== 2,
    exact: (e, modifiers) => systemModifiers.some((m) => e[`${m}Key`] && !modifiers.includes(m))
  };
  const withModifiers = (fn, modifiers) => {
    if (!fn) return fn;
    const cache = fn._withMods || (fn._withMods = {});
    const cacheKey = modifiers.join(".");
    return cache[cacheKey] || (cache[cacheKey] = ((event2, ...args) => {
      for (let i = 0; i < modifiers.length; i++) {
        const guard = modifierGuards[modifiers[i]];
        if (guard && guard(event2, modifiers)) return;
      }
      return fn(event2, ...args);
    }));
  };
  const rendererOptions = /* @__PURE__ */ extend({ patchProp }, nodeOps);
  let renderer;
  function ensureRenderer() {
    return renderer || (renderer = createRenderer(rendererOptions));
  }
  const createApp = ((...args) => {
    const app = ensureRenderer().createApp(...args);
    const { mount } = app;
    app.mount = (containerOrSelector) => {
      const container = normalizeContainer(containerOrSelector);
      if (!container) return;
      const component = app._component;
      if (!isFunction(component) && !component.render && !component.template) {
        component.template = container.innerHTML;
      }
      if (container.nodeType === 1) {
        container.textContent = "";
      }
      const proxy = mount(container, false, resolveRootNamespace(container));
      if (container instanceof Element) {
        container.removeAttribute("v-cloak");
        container.setAttribute("data-v-app", "");
      }
      return proxy;
    };
    return app;
  });
  function resolveRootNamespace(container) {
    if (container instanceof SVGElement) {
      return "svg";
    }
    if (typeof MathMLElement === "function" && container instanceof MathMLElement) {
      return "mathml";
    }
  }
  function normalizeContainer(container) {
    if (isString(container)) {
      const res = document.querySelector(container);
      return res;
    }
    return container;
  }
  const toKebabCase = (value2) => {
    if (/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value2)) return value2;
    return (value2.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();
  };
  function toLucideIconData(iconName, iconNode, aliases = []) {
    if (iconNode == null) {
      throw new Error("[lucide]: iconNode is required when icon name is used");
    }
    return {
      name: toKebabCase(iconName),
      size: 24,
      node: iconNode,
      ...aliases.length > 0 ? { aliases } : {}
    };
  }
  const defaultAttributes = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": 2,
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
  };
  const mergeClasses = (...classes) => {
    const tokens = /* @__PURE__ */ new Set();
    for (const cls of classes) {
      if (typeof cls !== "string") continue;
      for (const token of cls.split(/\s+/)) {
        if (token) tokens.add(token);
      }
    }
    return [...tokens].join(" ");
  };
  function isDefined(value2) {
    return value2 !== null && value2 !== void 0;
  }
  function buildLucideIconNode(icon, params = {}) {
    const attributeNames = params.attributeNames ?? {};
    const getAttributeName = (attributeName) => attributeNames[attributeName] ?? attributeName;
    const viewBoxWidth = icon.size ?? icon.width ?? defaultAttributes["width"];
    const viewBoxHeight = icon.size ?? icon.height ?? defaultAttributes["height"];
    const aliasClassNames = icon.aliases?.filter((alias) => typeof alias === "string" && alias.trim() !== "").map((alias) => `lucide-${alias}`) ?? [];
    const iconClassNames = [...icon.name ? [`lucide-${icon.name}`] : [], ...aliasClassNames];
    const classNamesFromClassName = params.className?.split(" ").filter(Boolean) ?? [];
    const className = params.includeDefaultClasses === false ? mergeClasses(...classNamesFromClassName) : mergeClasses("lucide", ...iconClassNames, ...classNamesFromClassName);
    let calculatedStrokeWidth = params.strokeWidth ?? defaultAttributes["stroke-width"];
    if (params.absoluteStrokeWidth) {
      const scaled = Number(calculatedStrokeWidth) * Number(icon.size ?? icon.width ?? defaultAttributes["width"]) / Number(params.size ?? params.width ?? defaultAttributes["width"]);
      if (Number.isFinite(scaled)) calculatedStrokeWidth = scaled;
    }
    const attributes = {
      ...Object.entries(defaultAttributes).reduce((attrs, [attrName, value2]) => {
        attrs[getAttributeName(attrName)] = value2;
        return attrs;
      }, {}),
      ..."color" in params && params.color && {
        [getAttributeName("stroke")]: params.color
      },
      ..."size" in params && isDefined(params.size) && {
        [getAttributeName("width")]: params.size,
        [getAttributeName("height")]: params.size
      },
      ..."width" in params && isDefined(params.width) && {
        [getAttributeName("width")]: params.width
      },
      ..."height" in params && isDefined(params.height) && {
        [getAttributeName("height")]: params.height
      },
      [getAttributeName("stroke-width")]: calculatedStrokeWidth,
      ...className && {
        [getAttributeName("class")]: className
      },
      [getAttributeName("viewBox")]: `0 0 ${viewBoxWidth} ${viewBoxHeight}`,
      ...params.hasA11yProp === false ? {
        [getAttributeName("aria-hidden")]: "true"
      } : {},
      ..."attributes" in params && params.attributes
    };
    return [
      "svg",
      attributes,
      icon.node.map((child) => {
        const [name, attrs, children] = child;
        const nextAttrs = params.nonScalingStroke ? { [getAttributeName("vector-effect")]: "non-scaling-stroke", ...attrs } : attrs;
        return children ? [name, nextAttrs, children] : [name, nextAttrs];
      })
    ];
  }
  const hasA11yProp = (props) => {
    if (props == null || typeof props !== "object") {
      return false;
    }
    for (const prop in props) {
      if (Object.prototype.hasOwnProperty.call(props, prop) && (prop.startsWith("aria-") || prop === "role" || prop === "title") && props[prop] != null) {
        return true;
      }
    }
    return false;
  };
  const isEmptyString = (value2) => value2 === "";
  const LUCIDE_CONTEXT = /* @__PURE__ */ Symbol("lucide-icons");
  function useLucideProps() {
    return inject(LUCIDE_CONTEXT, {});
  }
  const resolveBooleanProp = (...values) => {
    const value2 = values.find((candidate) => candidate != null);
    return isEmptyString(value2) || value2 === true;
  };
  const Icon = ({
    name,
    iconNode,
    "icon-node": iconNodeKebabCase,
    icon = {
      name: name && toKebabCase(name),
      node: iconNode ?? iconNodeKebabCase ?? [],
      size: 24,
      aliases: []
    },
    absoluteStrokeWidth,
    "absolute-stroke-width": absoluteStrokeWidthKebabCase,
    nonScalingStroke,
    "non-scaling-stroke": nonScalingStrokeKebabCase,
    strokeWidth,
    "stroke-width": strokeWidthKebabCase,
    size,
    width = size,
    height = size,
    color,
    ...props
  }, { slots }) => {
    const {
      size: contextSize,
      color: contextColor,
      strokeWidth: contextStrokeWidth = 2,
      absoluteStrokeWidth: contextAbsoluteStrokeWidth = false,
      nonScalingStroke: contextNonScalingStroke = false,
      class: contextClass = ""
    } = useLucideProps();
    const isAbsoluteStrokeWidth = resolveBooleanProp(
      absoluteStrokeWidth,
      absoluteStrokeWidthKebabCase,
      contextAbsoluteStrokeWidth
    );
    const isNonScalingStroke = resolveBooleanProp(
      nonScalingStroke,
      nonScalingStrokeKebabCase,
      contextNonScalingStroke
    );
    delete props.class;
    const defaultSlot = slots.default?.();
    const [, svgAttributes, builtIconNode = []] = buildLucideIconNode(icon, {
      color: color ?? contextColor,
      width: width ?? size ?? contextSize,
      height: height ?? size ?? contextSize,
      strokeWidth: strokeWidth ?? strokeWidthKebabCase ?? contextStrokeWidth,
      absoluteStrokeWidth: isAbsoluteStrokeWidth,
      nonScalingStroke: isNonScalingStroke,
      className: contextClass,
      hasA11yProp: hasA11yProp(props),
      attributes: props
    });
    return h("svg", svgAttributes, [
      ...builtIconNode.map(([tag, attrs]) => h(tag, attrs)),
      ...defaultSlot ?? []
    ]);
  };
  function createLucideIcon(iconDataOrName, iconNode = []) {
    const icon = typeof iconDataOrName === "string" ? toLucideIconData(iconDataOrName, iconNode) : iconDataOrName;
    return (props, { slots }) => h(
      Icon,
      {
        ...props,
        icon
      },
      slots.default ? { default: slots.default } : void 0
    );
  }
  const __iconData$e = {
    name: "arrow-left",
    size: 24,
    node: [
      ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
      ["path", { d: "M19 12H5", key: "x3x0zl" }]
    ]
  };
  const ArrowLeft = createLucideIcon(__iconData$e);
  const __iconData$d = {
    name: "arrow-right",
    size: 24,
    node: [
      ["path", { d: "M5 12h14", key: "1ays0h" }],
      ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
    ]
  };
  const ArrowRight = createLucideIcon(__iconData$d);
  const __iconData$c = {
    name: "book-open",
    size: 24,
    node: [
      ["path", { d: "M12 5v16", key: "1f6ucr" }],
      [
        "path",
        {
          d: "M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z",
          key: "1hjely"
        }
      ]
    ]
  };
  const BookOpen = createLucideIcon(__iconData$c);
  const __iconData$b = {
    name: "box",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",
          key: "hh9hay"
        }
      ],
      ["path", { d: "m3.3 7 8.7 5 8.7-5", key: "g66t2b" }],
      ["path", { d: "M12 22V12", key: "d0xqtd" }]
    ]
  };
  const Box = createLucideIcon(__iconData$b);
  const __iconData$a = {
    name: "chevron-down",
    size: 24,
    node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
  };
  const ChevronDown = createLucideIcon(__iconData$a);
  const __iconData$9 = {
    name: "circle-check",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
    ],
    aliases: ["check-circle-2"]
  };
  const CircleCheck = createLucideIcon(__iconData$9);
  const __iconData$8 = {
    name: "expand",
    size: 24,
    node: [
      ["path", { d: "m15 15 6 6", key: "1s409w" }],
      ["path", { d: "m15 9 6-6", key: "ko1vev" }],
      ["path", { d: "M21 16v5h-5", key: "1ck2sf" }],
      ["path", { d: "M21 8V3h-5", key: "1qoq8a" }],
      ["path", { d: "M3 16v5h5", key: "1t08am" }],
      ["path", { d: "m3 21 6-6", key: "wwnumi" }],
      ["path", { d: "M3 8V3h5", key: "1ln10m" }],
      ["path", { d: "M9 9 3 3", key: "v551iv" }]
    ]
  };
  const Expand = createLucideIcon(__iconData$8);
  const __iconData$7 = {
    name: "keyboard",
    size: 24,
    node: [
      ["path", { d: "M10 8h.01", key: "1r9ogq" }],
      ["path", { d: "M12 12h.01", key: "1mp3jc" }],
      ["path", { d: "M14 8h.01", key: "1primd" }],
      ["path", { d: "M16 12h.01", key: "1l6xoz" }],
      ["path", { d: "M18 8h.01", key: "emo2bl" }],
      ["path", { d: "M6 8h.01", key: "x9i8wu" }],
      ["path", { d: "M7 16h10", key: "wp8him" }],
      ["path", { d: "M8 12h.01", key: "czm47f" }],
      ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" }]
    ]
  };
  const Keyboard = createLucideIcon(__iconData$7);
  const __iconData$6 = {
    name: "link-horizontal",
    size: 24,
    node: [
      ["path", { d: "M9 17H7A5 5 0 0 1 7 7h2", key: "8i5ue5" }],
      ["path", { d: "M15 7h2a5 5 0 1 1 0 10h-2", key: "1b9ql8" }],
      ["line", { x1: "8", x2: "16", y1: "12", y2: "12", key: "1jonct" }]
    ],
    aliases: ["link-2"]
  };
  const LinkHorizontal = createLucideIcon(__iconData$6);
  const __iconData$5 = {
    name: "list",
    size: 24,
    node: [
      ["path", { d: "M3 5h.01", key: "18ugdj" }],
      ["path", { d: "M3 12h.01", key: "nlz23k" }],
      ["path", { d: "M3 19h.01", key: "noohij" }],
      ["path", { d: "M8 5h13", key: "1pao27" }],
      ["path", { d: "M8 12h13", key: "1za7za" }],
      ["path", { d: "M8 19h13", key: "m83p4d" }]
    ]
  };
  const List = createLucideIcon(__iconData$5);
  const __iconData$4 = {
    name: "maximize",
    size: 24,
    node: [
      ["path", { d: "M8 3H5a2 2 0 0 0-2 2v3", key: "1dcmit" }],
      ["path", { d: "M21 8V5a2 2 0 0 0-2-2h-3", key: "1e4gt3" }],
      ["path", { d: "M3 16v3a2 2 0 0 0 2 2h3", key: "wsl5sc" }],
      ["path", { d: "M16 21h3a2 2 0 0 0 2-2v-3", key: "18trek" }]
    ]
  };
  const Maximize = createLucideIcon(__iconData$4);
  const __iconData$3 = {
    name: "minimize",
    size: 24,
    node: [
      ["path", { d: "M8 3v3a2 2 0 0 1-2 2H3", key: "hohbtr" }],
      ["path", { d: "M21 8h-3a2 2 0 0 1-2-2V3", key: "5jw1f3" }],
      ["path", { d: "M3 16h3a2 2 0 0 1 2 2v3", key: "198tvr" }],
      ["path", { d: "M16 21v-3a2 2 0 0 1 2-2h3", key: "ph8mxp" }]
    ]
  };
  const Minimize = createLucideIcon(__iconData$3);
  const __iconData$2 = {
    name: "pause",
    size: 24,
    node: [
      ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" }],
      ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" }]
    ]
  };
  const Pause = createLucideIcon(__iconData$2);
  const __iconData$1 = {
    name: "play",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
          key: "10ikf1"
        }
      ]
    ]
  };
  const Play = createLucideIcon(__iconData$1);
  const __iconData = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
    ]
  };
  const X = createLucideIcon(__iconData);
  const _export_sfc = (sfc, props) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props) {
      target[key] = val;
    }
    return target;
  };
  const _hoisted_1$3 = {
    key: 0,
    class: "notice"
  };
  const _sfc_main$3 = {
    __name: "MotionPlate",
    props: { kind: String },
    setup(__props) {
      return (_ctx, _cache) => {
        return openBlock(), createElementBlock("div", {
          class: normalizeClass(["diagram", __props.kind]),
          "aria-hidden": "true"
        }, [
          __props.kind === "world" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
            _cache[0] || (_cache[0] = createStaticVNode('<div class="floor" data-v-d2e06140></div><div class="rock" data-v-d2e06140>岩</div><div class="tree" data-v-d2e06140></div><b class="trunk" data-v-d2e06140>木の幹</b><div class="house" data-v-d2e06140><b data-v-d2e06140>建物</b></div><b class="door" data-v-d2e06140>入口</b><div class="pawn" data-v-d2e06140></div>', 7))
          ], 64)) : __props.kind === "chase" ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
            _cache[1] || (_cache[1] = createBaseVNode("div", { class: "floor" }, null, -1)),
            _cache[2] || (_cache[2] = createBaseVNode("div", { class: "rock" }, "岩", -1)),
            _cache[3] || (_cache[3] = createBaseVNode("div", { class: "pawn" }, null, -1)),
            _cache[4] || (_cache[4] = createBaseVNode("div", { class: "box" }, null, -1)),
            _cache[5] || (_cache[5] = createBaseVNode("span", null, "敵", -1)),
            _cache[6] || (_cache[6] = createBaseVNode("span", null, "プレイヤー", -1))
          ], 64)) : __props.kind === "range" ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [
            _cache[7] || (_cache[7] = createBaseVNode("div", { class: "lane" }, [
              createBaseVNode("span", null, "毎秒 10 m"),
              createBaseVNode("b", null, "20 m"),
              createBaseVNode("i")
            ], -1)),
            _cache[8] || (_cache[8] = createBaseVNode("div", { class: "lane slow" }, [
              createBaseVNode("span", null, "毎秒 5 m"),
              createBaseVNode("b", null, "10 m"),
              createBaseVNode("i")
            ], -1)),
            _cache[9] || (_cache[9] = createBaseVNode("div", { class: "mark" }, "15 m", -1))
          ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
            createBaseVNode("span", null, toDisplayString(__props.kind === "sound" ? "発射音" : "発射口"), 1),
            createBaseVNode("span", null, toDisplayString(__props.kind === "sound" ? "命中音" : __props.kind === "defeat" ? "敵" : "標的"), 1),
            _cache[12] || (_cache[12] = createBaseVNode("div", { class: "path" }, null, -1)),
            _cache[13] || (_cache[13] = createBaseVNode("div", { class: "pawn" }, null, -1)),
            _cache[14] || (_cache[14] = createBaseVNode("div", { class: "box" }, null, -1)),
            _cache[15] || (_cache[15] = createBaseVNode("i", { class: "shot" }, null, -1)),
            __props.kind === "hit" ? (openBlock(), createElementBlock("b", _hoisted_1$3, "命中")) : createCommentVNode("", true),
            __props.kind === "sound" ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              _cache[10] || (_cache[10] = createBaseVNode("div", { class: "wave" }, null, -1)),
              _cache[11] || (_cache[11] = createBaseVNode("div", { class: "wave impact" }, null, -1))
            ], 64)) : createCommentVNode("", true)
          ], 64))
        ], 2);
      };
    }
  };
  const MotionPlate = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-d2e06140"]]);
  const pin = (label, type, wire) => ({ label, type, wire });
  const exec = (wire, label = "") => pin(label, "exec", wire);
  const actor = (label, wire) => pin(label, "object", wire);
  const value = (label) => pin(label, "number");
  const node = (title2, x, y, width, rows, kind = "action") => ({
    title: title2,
    x,
    y,
    width,
    rows,
    kind
  });
  const event = (title2, rows) => node(title2, 20, 20, 184, rows, "event");
  const receive = event("Event AnyDamage", [
    [null, exec("hit")],
    [null, value("Damage")]
  ]);
  const destroy = (x, y, wire) => node("Destroy Actor", x, y, 150, [
    [exec(wire), exec()],
    [actor("Target   Self")]
  ]);
  const self$1 = (x, y, wire) => node("Self", x, y, 130, [[null, actor("Self", wire)]], "pure");
  const play = (x, wire, fire) => node("Play Sound at Location", x, 20, 224, [
    [exec(wire), exec(fire ? void 0 : "remove")],
    [actor(fire ? "Sound   発射用の音" : "Sound   命中用の音")],
    [pin("Location", "vector", "position")],
    ...fire ? [[value("Volume Multiplier   0.6")]] : []
  ]);
  const location$1 = (x, y, fire) => node(
    fire ? "Get World Location" : "Get Actor Location",
    x,
    y,
    185,
    [
      [fire ? actor("Target", "muzzle") : actor("Target   Self")],
      [null, pin("Return Value", "vector", "position")]
    ],
    "pure"
  );
  const valid = (x, y, connected) => node(
    "Is Valid",
    x,
    y,
    162,
    [
      [
        exec(connected ? "start" : void 0),
        exec(connected === "stop" ? void 0 : "ok", "Is Valid")
      ],
      [actor("Input Object", connected ? "object" : void 0)],
      [
        null,
        exec(connected === "stop" ? "invalid" : void 0, "Is Not Valid")
      ]
    ],
    "branch"
  );
  const graphs = {
    receive: {
      owner: "BP_Target",
      caption: "白い実行線を一本つなぎます。通知が届くたびに、In String に入力した文字が表示されます。",
      nodes: [
        receive,
        node("Print String", 294, 20, 184, [
          [exec("hit"), exec()],
          [pin("In String   命中", "string")]
        ])
      ]
    },
    trial: {
      owner: "BP_Target",
      caption: "青い線で通知の送り先に箱自身を指定します。テスト後は Apply Damage と Self を削除し、Event AnyDamage から Print String への配線を残します。",
      nodes: [
        event("Event BeginPlay", [[null, exec("test")]]),
        self$1(74, 114, "box"),
        node("Apply Damage", 298, 20, 184, [
          [exec("test"), exec()],
          [actor("Damaged Actor", "box")],
          [value("Base Damage   1.0")]
        ])
      ]
    },
    stop: {
      owner: "BP_Ember",
      caption: "Hit Actor を Is Valid で確認します。相手が見つからなければ、Is Not Valid から弾を消します。相手が見つかったときの処理は次の図に続きます。",
      nodes: [
        event("On Projectile Stop", [
          [null, exec("start")],
          [null, pin("Hit Result", "hit", "result")]
        ]),
        node(
          "Break Hit Result",
          260,
          140,
          172,
          [[pin("Hit", "hit", "result")], [null, actor("Hit Actor", "object")]],
          "pure"
        ),
        valid(492, 20, "stop"),
        destroy(706, 70, "invalid")
      ]
    },
    send: {
      owner: "BP_Ember",
      caption: "前の図で Is Valid につないだ Hit Actor を、Damaged Actor にもつなぎます。通知を送った後、右端の Destroy Actor で弾を消します。",
      nodes: [
        valid(20, 20, false),
        node(
          "Break Hit Result",
          20,
          155,
          186,
          [[null, actor("Hit Actor", "target")]],
          "pure"
        ),
        node(
          "Get Instigator Controller",
          20,
          244,
          208,
          [[null, actor("Return Value", "instigator")]],
          "pure"
        ),
        self$1(98, 333, "cause"),
        node("Apply Damage", 322, 20, 181, [
          [exec("ok"), exec("done")],
          [actor("Damaged Actor", "target")],
          [value("Base Damage   1.0")],
          [actor("Event Instigator", "instigator")],
          [actor("Damage Causer", "cause")]
        ]),
        destroy(568, 20, "done")
      ]
    },
    defeat: {
      owner: "BP_Chaser",
      caption: "敵側の配線です。通知が届いたら、Target に指定した敵自身を消します。",
      nodes: [receive, destroy(302, 20, "hit")]
    },
    cast: {
      owner: "BP_ThirdPersonCharacter",
      caption: "弾の生成に成功したときだけ発射音を鳴らします。黄色い線で発射口の座標を渡します。Is Not Valid 側には「生成失敗」の表示を残します。",
      nodes: [
        node("Spawn Actor BP_Ember", 20, 20, 195, [
          [null, exec("start")],
          [null, actor("Return Value", "object")]
        ]),
        valid(276, 20, "spawn"),
        play(511, "ok", true),
        node("Muzzle", 50, 178, 165, [[null, actor("Muzzle", "muzzle")]], "pure"),
        location$1(260, 178, true)
      ]
    },
    impact: {
      owner: "BP_Chaser",
      caption: "命中用の Sound Wave を Sound 欄で選びます。敵の位置で再生を始めてから、右端のノードで敵を消します。",
      nodes: [
        receive,
        location$1(20, 145, false),
        play(282, "hit", false),
        destroy(568, 20, "remove")
      ]
    }
  };
  function layout({ nodes }) {
    const wires = /* @__PURE__ */ new Map();
    const blocks = nodes.map(({ rows, ...block }) => {
      const pins = [];
      rows.forEach(
        (row, i) => row.forEach((p2, side) => {
          if (!p2) return;
          const x = side ? block.width - 14 : 14, y = 50 + i * 25;
          pins.push({ ...p2, x, y, side });
          if (!p2.wire) return;
          if (!wires.has(p2.wire)) wires.set(p2.wire, { type: p2.type });
          wires.get(p2.wire)[side ? "from" : "to"] = {
            x: block.x + x,
            y: block.y + y
          };
        })
      );
      return { ...block, pins, height: 42 + rows.length * 25 };
    });
    const paths = [];
    for (const { type, from, to } of wires.values()) {
      const mid = (from.x + to.x) / 2;
      paths.push({
        type,
        d: `M ${from.x} ${from.y} C ${mid} ${from.y} ${mid} ${to.y} ${to.x} ${to.y}`
      });
    }
    const width = Math.max(...blocks.map((b) => b.x + b.width)) + 20;
    const height = Math.max(...blocks.map((b) => b.y + b.height)) + 20;
    return { blocks, paths, width, height };
  }
  const _hoisted_1$2 = ["viewBox", "aria-label"];
  const _hoisted_2$2 = ["transform"];
  const _hoisted_3$1 = ["width", "height"];
  const _hoisted_4$1 = ["width"];
  const _hoisted_5$1 = {
    x: "11",
    y: "20",
    "font-weight": "600"
  };
  const _hoisted_6$1 = ["transform"];
  const _hoisted_7$1 = {
    key: 0,
    d: "M-5 -6 H0 L6 0 L0 6 H-5 Z",
    fill: "white"
  };
  const _hoisted_8$1 = ["x", "text-anchor"];
  const _hoisted_9$1 = ["d"];
  const _sfc_main$2 = {
    __name: "Blueprint",
    props: { name: { type: String, required: true } },
    setup(__props) {
      const props = __props;
      const drawing = computed(() => layout(graphs[props.name]));
      return (_ctx, _cache) => {
        return openBlock(), createElementBlock("svg", {
          class: "blueprint",
          viewBox: "0 0 " + drawing.value.width + " " + drawing.value.height,
          role: "img",
          "aria-label": unref(graphs)[__props.name].owner + " の配線図"
        }, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(drawing.value.blocks, (block) => {
            return openBlock(), createElementBlock("g", {
              key: block.title,
              transform: "translate(" + block.x + " " + block.y + ")"
            }, [
              createBaseVNode("rect", {
                width: block.width,
                height: block.height,
                fill: "#202833",
                stroke: "#5c6b7e"
              }, null, 8, _hoisted_3$1),
              createBaseVNode("rect", {
                width: block.width,
                height: "30",
                class: normalizeClass(block.kind)
              }, null, 10, _hoisted_4$1),
              createBaseVNode("text", _hoisted_5$1, toDisplayString(block.title), 1),
              (openBlock(true), createElementBlock(Fragment, null, renderList(block.pins, (p2, index) => {
                return openBlock(), createElementBlock("g", {
                  key: index,
                  transform: "translate(" + p2.x + " " + p2.y + ")"
                }, [
                  p2.type === "exec" ? (openBlock(), createElementBlock("path", _hoisted_7$1)) : (openBlock(), createElementBlock("circle", {
                    key: 1,
                    r: "5",
                    class: normalizeClass(p2.type),
                    fill: "currentColor"
                  }, null, 2)),
                  createBaseVNode("text", {
                    x: p2.side ? -13 : 13,
                    y: "5",
                    "text-anchor": p2.side ? "end" : "start"
                  }, toDisplayString(p2.label), 9, _hoisted_8$1)
                ], 8, _hoisted_6$1);
              }), 128))
            ], 8, _hoisted_2$2);
          }), 128)),
          (openBlock(true), createElementBlock(Fragment, null, renderList(drawing.value.paths, (line, i) => {
            return openBlock(), createElementBlock("path", {
              key: i,
              d: line.d,
              class: normalizeClass(line.type),
              stroke: "currentColor",
              "stroke-width": "2.6",
              fill: "none"
            }, null, 10, _hoisted_9$1);
          }), 128))
        ], 8, _hoisted_1$2);
      };
    }
  };
  const Blueprint = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-aa287832"]]);
  const _hoisted_1$1 = ["aria-label"];
  const _hoisted_2$1 = ["src", "alt", "width", "height"];
  const _sfc_main$1 = {
    __name: "ScreenShot",
    props: { shot: { type: Object, required: true } },
    emits: ["expand"],
    setup(__props) {
      return (_ctx, _cache) => {
        return openBlock(), createElementBlock("figure", null, [
          createBaseVNode("button", {
            class: "photo",
            "aria-label": "画面例を拡大　" + __props.shot.legend,
            onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("expand", __props.shot))
          }, [
            createBaseVNode("img", {
              src: __props.shot.image,
              alt: __props.shot.legend,
              width: __props.shot.width,
              height: __props.shot.height
            }, null, 8, _hoisted_2$1)
          ], 8, _hoisted_1$1),
          createBaseVNode("figcaption", null, [
            createVNode(unref(Expand), { size: 15 }),
            createTextVNode(toDisplayString(__props.shot.legend), 1)
          ])
        ]);
      };
    }
  };
  const lessons = [
    {
      id: 1,
      name: "ワールドと当たり判定",
      title: "岩・建物・木を配置してワールドを作る",
      cover: "./images/chapters/1.webp",
      coverAlt: "岩の横を通って、木のそばにある建物の入口へ進みます。岩の表面に沿った緑の線が当たり判定です。",
      kind: "world",
      intro: "Fab から岩・建物・木を取り込み、キャラクターが歩き回れるワールドを作ります。岩は表面で足が止まるように、建物は入口を通れるように、木は枝の下を歩けるようにします。素材を配置し、形に合わせて当たり判定を設定してから、実際に歩いて通れる範囲を確かめます。",
      caption: "広場を上から見た図です。緑の線は当たり判定の境界です。青い矢印は岩の縁で止まり、木の幹を避けて建物の入口を通ります。",
      sections: [
        {
          heading: "三人称のプロジェクトを作る",
          body: "Unreal Engine では、ゲームの舞台をレベルと呼びます。三人称のテンプレートには、床と操作できるキャラクターがあらかじめ用意されています。このレベルを別名で保存して、ワールドを作り始めます。",
          steps: [
            {
              text: "Unreal Engine 5 のプロジェクトブラウザで「ゲーム」から Third Person を選びます。Blueprint を選択し、バリアントを「なし」にして、EmberLab という名前で作成します。",
              image: "./images/steps/1-1-1.webp",
              legend: "「ゲーム」で三人称を選び、右下でブループリントとバリアントを確認します。",
              width: 1198,
              height: 698
            },
            {
              text: "「ファイル」メニューからレベルを L_Courtyard という名前で別名保存します。プレイを始める位置を示す Player Start の正面に、障害物のない平らな床を確保します。",
              image: "./images/steps/1-1-2.webp",
              legend: "旗とコントローラーの印が Player Start です。矢印が開始時の正面です。",
              width: 980,
              height: 526
            },
            {
              text: "▶ でプレイを開始し、画面内をクリックします。W・A・S・D で移動し、マウスで視点を変えます。カメラを動かさずに横へ歩き、キャラクターが進行方向に向く様子を確認します。Esc で終了します。",
              image: "./images/steps/1-1-3.webp",
              legend: "キャラクターの背後から床を見渡せる状態で移動を試します。",
              width: 970,
              height: 552
            },
            {
              text: "Ctrl ＋ Space でコンテンツドロワーを開き、Content 直下に Ember フォルダーを作ります。以降、自作する Blueprint はここに保存します。",
              image: "./images/steps/1-1-4.webp",
              legend: "左上の「追加」からフォルダーを作ります。Fab から追加した素材と自作の Blueprint を分けて管理します。",
              width: 796,
              height: 244
            }
          ]
        },
        {
          heading: "Fab で岩・建物・木をそろえる",
          body: "Fab は、Unreal Engine のエディターで素材を探してプロジェクトに追加できるサービスです。今回は、岩や建物のように形が変わらない物体に使う立体モデル「スタティックメッシュ（Static Mesh）」を選びます。画面例と違う素材を使う場合も、岩の凹凸、建物の入口、木の幹に注目して選んでください。",
          steps: [
            {
              text: "「ウィンドウ」から Fab を開いてサインインします。検索欄に rock と入力し、側面に凹凸がある岩を探します。無料で利用条件が合い、使っている Unreal Engine のバージョンに対応した素材を選びます。",
              image: "./images/steps/1-2-1.webp",
              legend: "横から見た形が分かる岩を選ぶと、後で当たり判定を調整しやすくなります。",
              width: 1046,
              height: 588
            },
            {
              text: "素材の詳細で対応形式を確認し、ライブラリに追加してから「プロジェクトに追加」を押します。同じ手順で building や house を検索し、入口が開いた建物を追加します。",
              image: "./images/steps/1-2-2.webp",
              legend: "建物の例です。扉が壁に描かれているだけのモデルでは通り抜けられません。入口の奥に空間があるものを選びます。",
              width: 982,
              height: 402
            },
            {
              text: "tree で検索し、一本ずつ配置できる木を追加します。幹がまっすぐで、枝の下に人が立てるものを選びます。",
              image: "./images/steps/1-2-3.webp",
              legend: "素材の詳細で、木の立体モデルが含まれることを確認します。",
              width: 896,
              height: 436
            },
            {
              text: "Ctrl ＋ Space でコンテンツドロワーを開きます。追加した各フォルダーで種類を Static Mesh に絞り、岩、建物、木のサムネイルを確認します。",
              image: "./images/steps/1-2-4.webp",
              legend: "岩の例では、左がレベルに直接置けるスタティックメッシュです。サムネイルの下に種類が表示されます。",
              width: 726,
              height: 276
            }
          ]
        },
        {
          heading: "建物を基準に岩と木を配置する",
          body: "床の奥に建物を置き、入口の前に広場を作ります。後の章で弾の飛距離を試すため、Player Start の正面には20 m以上の直線を空けておきます。Unreal Engine の標準の長さの単位は cm なので、20 mはエディター上で2000に相当します。",
          steps: [
            {
              text: "建物の Static Mesh をコンテンツドロワーから床の上へドラッグします。E キーで回転に切り替え、青い輪をドラッグして入口を広場に向けます。",
              image: "./images/steps/1-3-1.webp",
              legend: "建物の正面にある縦長の開口部が入口です。地面と入口の間に大きな段差ができない高さに合わせます。",
              width: 984,
              height: 560
            },
            {
              text: "岩を広場の片側にドラッグします。岩を選んで W キーを押し、赤と緑の矢印で位置を、青い矢印で高さを調整します。岩の両側には人が歩ける幅を残します。",
              image: "./images/steps/1-3-2.webp",
              legend: "黄色い輪郭が選択中の岩です。斜めから見て、岩の底が床から浮いていないことを確認します。",
              width: 970,
              height: 552
            },
            {
              text: "広場を挟んで岩と向かい合う位置に木を置きます。根元を床に合わせ、建物の入口が枝で隠れない位置まで動かします。",
              image: "./images/steps/1-3-3.webp",
              legend: "建物の横に木を配置した例です。上から見ると、幹と壁の間に残った通路の幅を確認できます。",
              width: 976,
              height: 542
            },
            {
              text: "▶ でプレイし、キャラクターの身長と入口や岩の高さを比べます。Esc で戻り、大きさが合わない物を選んで R キーで拡大・縮小します。",
              image: "./images/steps/1-3-4.webp",
              legend: "詳細パネルの「トランスフォーム」でも調整できます。縦横の比率を保つときは鍵を閉じてから倍率を変えます。",
              width: 482,
              height: 282
            }
          ],
          image: "./images/steps/1-3-0.webp",
          legend: "斜め上から見た配置例です。手前の広場には、移動と射撃を試せる広さを残しています。",
          width: 970,
          height: 552
        },
        {
          heading: "岩の凹凸に沿って当たり判定を作る",
          body: "メッシュは物体の見た目を表し、コリジョンは物体にぶつかる範囲を決めます。岩には、複数の小さな立体を組み合わせて凹凸に近づける「自動凸型コリジョン」を使います。同じメッシュを使う岩には、すべて同じ設定が反映されます。元の設定を残したい場合は、先にメッシュを複製して複製した方を配置します。",
          steps: [
            {
              text: "コンテンツドロワーで岩の Static Mesh をダブルクリックします。スタティックメッシュエディタの表示メニューで Simple Collision（単純コリジョン）をオンにします。",
              image: "./images/steps/1-4-1.webp",
              legend: "中央に岩だけを表示して確認します。すでに緑の線が形に沿っていて、歩いたときも自然に止まる場合は、その判定を使えます。",
              width: 1134,
              height: 802
            },
            {
              text: "古い判定を作り直す場合は、上部の「コリジョン」から「コリジョンを除去」を選びます。緑の線が消えたら、同じメニューで「自動凸型コリジョン」を開きます。最初から判定がない場合は、除去の操作を省きます。",
              image: "./images/steps/1-4-2.webp",
              legend: "メニュー下部にある Auto Convex Collision が自動生成の項目です。古い形が残っていると、追加した判定と重なります。",
              width: 356,
              height: 472
            },
            {
              text: "「凸型分解」で、まずはハルカウントを8、最大頂点数を16、ハル精度を100000にします。「適用」を押し、計算が終わるのを待ちます。",
              image: "./images/steps/1-4-3.webp",
              legend: "岩の一部分を包む立体をハルと呼びます。ハルカウントは立体の数の上限、最大頂点数は一つの立体に使える頂点の数、ハル精度は岩の形をどこまで細かく解析するかを決めます。",
              width: 406,
              height: 208
            },
            {
              text: "視点を回して、地面に近い部分と張り出した部分を見ます。歩けるはずのくぼみを判定が塞いでいたら、ハルカウントを少し増やして再度適用します。",
              image: "./images/steps/1-4-4.webp",
              legend: "緑の線は岩の衝突判定です。線が岩の外側に大きく張り出すと、キャラクターは岩に触れる前に止まります。",
              width: 998,
              height: 536
            },
            {
              text: "横からも確認し、足元の輪郭に緑の線が沿ったら Ctrl ＋ S で保存します。レベルに戻って岩を選び、詳細パネルの Collision Presets を BlockAll にします。これで岩がキャラクターや弾の移動を遮ります。",
              image: "./images/steps/1-4-5.webp",
              legend: "小さな凹凸をすべて再現する必要はありません。近づいたときに自然な位置で止まる範囲で、形をシンプルに保ちます。",
              width: 960,
              height: 516
            }
          ]
        },
        {
          heading: "建物の壁で止まり、入口を通れるようにする",
          body: "建物全体を一つの箱で囲むと、入口にも見えない壁ができます。ここでは床に固定した建物に、メッシュの三角形を使った判定を設定します。入口に面がなければ、壁を残したまま開口部を通れます。",
          steps: [
            {
              text: "建物の Static Mesh を開き、右側の詳細パネルで Collision Complexity を探します。開口部の幅や高さに、キャラクターが通れる余裕があることも確認します。",
              image: "./images/steps/1-5-1.webp",
              legend: "右側の「コリジョン」に判定方法の設定があります。建物が壁ごとの部品に分かれている場合は、入口のある部品を開きます。",
              width: 1218,
              height: 434
            },
            {
              text: "Collision Complexity を Use Complex Collision As Simple に変更し、保存します。レベル上の建物の Collision Presets は BlockAll にします。",
              image: "./images/steps/1-5-2.webp",
              legend: "一覧の一番下を選びます。通常の移動判定にもメッシュの三角形を使う設定です。この設定にした建物自体は物理シミュレーションで動かせません。",
              width: 402,
              height: 148
            },
            {
              text: "プレイを開始し、入口の横の壁に向かって歩きます。そこで止まることを確かめてから、入口の中央に移動して建物の中へ進みます。",
              image: "./images/steps/1-5-3.webp",
              legend: "入口で止まる場合は、足元の段差、入口の幅、別の壁や扉が重なっていないかを確認します。",
              width: 970,
              height: 552
            }
          ]
        },
        {
          heading: "木は幹に合わせて判定を絞る",
          body: "枝葉まで大きな判定で包むと、木陰に入る前に足が止まります。地面を歩くキャラクターに合わせて、幹の太さに近い細長いカプセルを使います。",
          steps: [
            {
              text: "木の Static Mesh を開いて Simple Collision を表示します。幹に判定があればそのまま使えます。枝葉まで広がった判定は除去します。新しく作るときは「コリジョン」から「カプセル単純化コリジョンを追加」を選びます。",
              image: "./images/steps/1-6-1.webp",
              legend: "岩と木で共通のメニューです。画面例ではカプセルを追加する項目が青く表示されています。",
              width: 356,
              height: 218
            },
            {
              text: "調整するカプセルを選び、W で幹の中心に移します。R で幅を幹の太さに合わせ、下端を地面まで伸ばします。保存後、配置した木の Collision Presets を BlockAll にします。",
              image: "./images/steps/1-6-2.webp",
              legend: "プレイ中に幹のそばまで歩いた例です。葉の下を通れて、幹に触れた位置で止まる大きさに合わせます。",
              width: 970,
              height: 552
            },
            {
              text: "同じ木をもう一本置くには、レベルで木を選び、Alt キーを押しながら移動の矢印をドラッグします。木と建物の間を歩けるように位置を調整します。",
              image: "./images/steps/1-6-3.webp",
              legend: "同じ Static Mesh を使う木には、調整済みの幹の判定が適用されます。",
              width: 970,
              height: 552
            }
          ]
        },
        {
          heading: "プレイヤーの視点でワールドを確認する",
          body: "編集画面で輪郭を合わせた後は、実際にキャラクターを歩かせます。見た目と足が止まる位置を比べ、通りたい場所を通れるように調整していきます。",
          steps: [
            {
              text: "岩の正面まで歩き、側面に沿って回り込みます。手前で止まる場合は緑の線の張り出しを、通り抜ける場合は当たり判定と Collision Presets を確認します。",
              image: "./images/steps/1-7-1.webp",
              legend: "岩を横から見て、キャラクターの足元と岩との距離を確かめます。",
              width: 970,
              height: 552
            },
            {
              text: "木の下を抜けて建物の中まで歩き、入口からもう一度外へ出ます。向きを変えたときも壁や幹に引っかからないことを確認します。",
              image: "./images/steps/1-7-2.webp",
              legend: "建物の内側からも壁にぶつかる位置と入口の幅を確認します。",
              width: 970,
              height: 552
            },
            {
              text: "Esc で編集に戻り、「すべて保存」を実行します。L_Courtyard を開き直し、Player Start から広場へ移動できることを確認します。",
              image: "./images/steps/1-7-3.webp",
              legend: "キャラクターの目線に近い高さから見たワールドです。別の場所に岩や木を増やすときも、配置した後に歩いて通路の幅と当たり判定を確かめます。",
              width: 970,
              height: 552
            }
          ]
        }
      ],
      check: "岩の表面と木の幹では足が止まり、枝の下と建物の入口は通り抜けられます。広場には弾をまっすぐ飛ばせる空間があり、岩の両側に通路が残っています。",
      help: "緑の線があるのに通り抜ける場合は、レベル上の物体で Collision Enabled がクエリを含む設定か、Pawn への応答が Block かを確認します。岩や木で単純な形を使う場合は、Collision Complexity を Simple And Complex に戻します。"
    },
    {
      id: 2,
      name: "弾が飛ぶ仕組み",
      title: "炎の弾が飛ぶ仕組み",
      cover: "./images/chapters/2.webp",
      coverAlt: "プレイヤーの手を離れた炎の弾が、白い箱に向かって進みます。",
      kind: "flight",
      intro: "第1章で作ったワールドに、炎の弾を撃つアクションを加えます。左クリックした瞬間に発射方向が決まり、その後は弾自身が直進します。キャラクターが振り向いても、すでに撃った弾の向きは変わりません。",
      caption: "青い矢印はキャラクターの向きです。発射後に矢印が回転しても、弾は点線に沿って直進します。",
      sections: [
        {
          heading: "発射から着弾までの流れ",
          body: "レベルに配置する物体を Actor と呼びます。キャラクターと弾は別々の Actor です。キャラクターの処理で発射口の位置と向きを決め、そこに弾を作ります。飛行と衝突の処理は、弾の設計図にあたる Blueprint クラスにまとめます。",
          steps: [
            {
              text: "左クリックを受け取ると、キャラクターの Blueprint が Spawn Actor from Class を実行します。この処理に弾のクラス、発射口の位置と向きを指定すると、その位置に新しい弾が現れます。",
              image: "./images/steps/2-1-1.webp",
              legend: "白い線は処理の順番を示します。左のクリック入力から右の弾を作る処理へと続きます。",
              width: 408,
              height: 184
            },
            {
              text: "弾の移動を担当する部品が Projectile Movement です。経過時間と速度から弾の次の位置を計算します。例えば毎秒10 mで直進する弾は、発射から0.5秒で5 m進みます。",
              image: "./images/steps/2-1-2.webp",
              legend: "続けて撃つと、先に撃った弾が進んでいる間に、次の弾が発射口から飛び出します。",
              width: 968,
              height: 552
            },
            {
              text: "弾は物体にぶつかると、その相手にダメージを通知して消えます。何にも当たらなかった弾も、発射から2秒たつと消えるように設定します。",
              image: "./images/steps/2-1-3.webp",
              legend: "ここでは完成時の炎を示しています。第4章では動きを確認しやすい白い球を使い、第8章で炎を重ねます。",
              width: 970,
              height: 552
            }
          ]
        },
        {
          heading: "炎と効果音を Fab から追加する",
          body: "弾と標的には Unreal Engine の基本形状を使います。炎と効果音は第1章と同じ手順で Fab から追加します。素材の候補は、炎が Free Magic Niagara、効果音が Free Modular Magic SFX です。",
          steps: [
            {
              text: "「ウィンドウ」から Fab を開き、下表の検索語で炎と効果音を探します。使っている Unreal Engine に対応する無料素材の利用条件を確認し、ライブラリに登録して「プロジェクトに追加」を押します。",
              image: "./images/steps/2-2-1.webp",
              legend: "炎の素材の詳細です。右側の「プロジェクトに追加」を使います。",
              width: 990,
              height: 454
            },
            {
              text: "コンテンツドロワーで追加されたフォルダーを開きます。種類のフィルターを使って、下表の素材がそろっていることを確認します。後の章で使うので、各フォルダーの名前を控えておきます。",
              image: "./images/steps/2-2-2.webp",
              legend: "追加が終わると、素材をサムネイルから確認できます。",
              width: 1180,
              height: 364
            }
          ],
          rows: [
            [
              "用途と検索語",
              "プロジェクト内で確認する内容"
            ],
            [
              "炎　fire projectile",
              "発生位置が動かず、繰り返し再生できる Niagara System を選びます。"
            ],
            [
              "発射　magic cast",
              "Sound Wave を試聴し、短い風切り音を一つ選びます。"
            ],
            [
              "命中　impact",
              "発射音と区別できる、短い衝突音の Sound Wave を選びます。"
            ]
          ]
        }
      ],
      check: "発射位置と向きはキャラクターが決め、発射後の移動は弾が担当します。コンテンツドロワーで、炎の Niagara System と発射用・命中用の Sound Wave を確認できます。",
      help: "素材が見つからない場合は、コンテンツドロワーで Content 直下を選び、検索欄と種類のフィルターを一度解除します。追加したフォルダーを開き、Niagara System と Sound Wave を一種類ずつ検索します。"
    },
    {
      id: 3,
      name: "命中を知らせる標的",
      title: "弾が当たると「命中」と表示する箱を作る",
      cover: "./images/chapters/3.webp",
      coverAlt: "白い弾が箱に当たると、箱の上に星の合図が出ます。",
      kind: "hit",
      intro: "箱に弾が当たったことを、画面左上の「命中」という表示で確認できるようにします。体力を減らすときに使うダメージ通知を、ここでは文字を表示する合図にします。箱は当たっても消えないので、繰り返し試せます。",
      caption: "弾が箱に届いた瞬間に「命中」と表示されます。次の弾が当たると、もう一度表示されます。",
      sections: [
        {
          heading: "弾を受け止める箱を置く",
          body: "箱の表面で弾を止めるのは、衝突の設定です。画面に「命中」と出すのは、箱がダメージ通知を受け取ったときの処理です。まず、弾を止める箱を作ります。",
          steps: [
            {
              text: "Ember フォルダーの空白を右クリックし、「ブループリントクラス」から Actor を選び、BP_Target と名付けます。ダブルクリックで開きます。",
              image: "./images/steps/3-1-1.webp",
              legend: "親クラスの選択画面です。静止する箱は Actor を選びます。",
              width: 652,
              height: 378
            },
            {
              text: "「コンポーネント」の「追加」で Static Mesh を選び、詳細の Static Mesh 欄に基本形状の Cube を指定します。追加した部品を DefaultSceneRoot の上にドラッグして、箱の位置の基準となるルートにします。",
              image: "./images/steps/3-1-2.webp",
              legend: "左の部品一覧と、右のメッシュ選択欄を見比べます。",
              width: 1240,
              height: 554
            },
            {
              text: "Cube を選び、詳細の Collision Presets を BlockAllDynamic にします。コンパイルして保存します。",
              image: "./images/steps/3-1-3.webp",
              legend: "一覧から BlockAllDynamic を選びます。第4章で作る弾の移動を箱の表面で止めるための設定です。",
              width: 336,
              height: 210
            },
            {
              text: "BP_Target をレベルへドラッグし、開始位置の正面約10 mに置きます。標準の箱は一辺が100 cmなので、中心を床から50 cmの高さにすると底面が床にそろいます。",
              image: "./images/steps/3-1-4.webp",
              legend: "配置した箱の上下の矢印で高さを合わせます。",
              width: 976,
              height: 558
            }
          ],
          image: "./images/target.webp",
          legend: "基本形状のキューブを選択した画面です。中心が位置の基準になるので、床に半分埋まるときは高さを見直します。",
          width: 686,
          height: 570
        },
        {
          heading: "ダメージ通知を受け取って文字を表示する",
          body: "ダメージを送る処理が Apply Damage、受け取ったときに実行されるイベントが Event AnyDamage です。このゲームで箱にダメージを送るのは弾だけなので、箱はイベントが発生した時点で命中を判定できます。",
          steps: [
            {
              text: "BP_Target を開き、「マイブループリント」の EventGraph をダブルクリックします。",
              image: "./images/steps/3-2-1.webp",
              legend: "この画面では、処理を表す部品を「ノード」、線をつなぐ端子を「ピン」と呼びます。",
              width: 342,
              height: 206
            },
            {
              text: "空白を右クリックし、Event AnyDamage を検索して追加します。右上にある白い三角形が、通知を受けたときに次の処理を呼ぶ実行ピンです。",
              image: "./images/steps/3-2-2.webp",
              legend: "緑の Damage ピンからは数値を取り出せます。今回は白い実行ピンだけを使います。",
              width: 278,
              height: 230
            },
            {
              text: "白いピンから空白まで線を引いて Print String を検索します。In String に「命中」と入力します。",
              image: "./images/steps/3-2-3.webp",
              legend: "ピンから線を引いて検索すると、選んだノードに白い実行線がつながります。",
              width: 464,
              height: 464
            },
            {
              text: "クラスのデフォルトで Can Be Damaged がオンになっていることを確認し、コンパイルして保存します。",
              image: "./images/steps/3-2-4.webp",
              legend: "箱がダメージを受け取れる状態です。チェックを外すと次のテストで通知が届きません。",
              width: 418,
              height: 74
            }
          ],
          graph: "receive"
        },
        {
          heading: "箱だけで表示をテストする",
          body: "プレイ開始時に箱が自分自身へ通知を送る配線を一時的に追加します。これで、弾を作る前に、通知を受け取って「命中」と表示する処理だけをテストできます。",
          steps: [
            {
              text: "プレイ開始時に実行される Event BeginPlay の白いピンから Apply Damage を追加します。Get a Reference to Self を検索して Damaged Actor につなぎ、Base Damage に1.0を入力します。",
              image: "./images/steps/3-3-1.webp",
              legend: "Self はこの処理を実行している箱自身を指します。テストでは青い入力ピンに Self をつなぎます。",
              width: 330,
              height: 270
            },
            {
              text: "コンパイルしてプレイし、開始直後に「命中」と一度出ることを確認します。Esc で終了します。",
              image: "./images/steps/3-3-2.webp",
              legend: "箱はそのまま残ります。画面左上の短い表示を確認します。",
              width: 970,
              height: 552
            },
            {
              text: "テスト用の Apply Damage と Self を削除します。Event AnyDamage から Print String への配線を残し、コンパイルして保存します。もう一度プレイし、開始時に文字が出ないことを確認します。",
              image: "./images/steps/3-3-3.webp",
              legend: "上部のコンパイルと保存の位置です。作業中のタブが BP_Target か確認してから押します。",
              width: 360,
              height: 92
            }
          ],
          graph: "trial"
        }
      ],
      check: "テスト用の配線をつないだときだけ、開始直後に「命中」が一度表示されます。外した後は、箱が何も表示せずに残ります。",
      help: "反応がなければ、Apply Damage の Damaged Actor が Self、Base Damage が1.0になっているか確認します。表示が出続ける場合は、開始時に呼ぶ処理を残していないか調べます。"
    },
    {
      id: 4,
      name: "弾の構造と初速",
      title: "白い球を一定の速さで飛ばす",
      cover: "./images/chapters/4.webp",
      coverAlt: "飛んでいる白い球が、砂時計のそばで小さな紙片になって消えます。",
      kind: "range",
      intro: "毎秒10 mで直進し、2秒後に消える弾を作ります。画面に表示する白い球に、同じ大きさの球形の当たり判定を重ねます。この二つを一緒に動かすと、弾が見える位置と実際に当たる位置が一致します。",
      caption: "寿命が同じ2秒でも、毎秒10 mの弾は20 m、毎秒5 mの弾は10 m進みます。",
      sections: [
        {
          heading: "衝突を調べる球に、表示用の球を取り付ける",
          body: "移動を担当する Projectile Movement は、標準ではルートに設定した部品を動かします。そこで、球形の当たり判定を持つ Sphere Collision をルートにします。表示用の球をその子にすると、親が移動するたびに子も一緒に移動します。",
          steps: [
            {
              text: "Ember フォルダーに Actor を親とする Blueprint クラスを作り、BP_Ember と名付けます。Sphere Collision を追加して DefaultSceneRoot の上にドラッグします。Sphere Radius を10、Mobility を Movable にします。",
              image: "./images/steps/4-1-1.webp",
              legend: "中央の線が半径10 cmの当たり判定を示します。この段階ではまだ白い球は表示されません。",
              width: 1240,
              height: 444
            },
            {
              text: "Sphere Collision の Collision Presets を BlockAllDynamic にし、Simulate Physics をオフにします。壁や標的でも、弾の種類を表す WorldDynamic に対する応答を Block にします。",
              image: "./images/steps/4-1-2.webp",
              legend: "球の衝突プリセットを開き、BlockAllDynamic を選びます。",
              width: 440,
              height: 276
            },
            {
              text: "Sphere Collision を選んで Static Mesh を追加し、基本形状の Sphere を指定します。相対位置はすべて0、各軸のスケールは0.2にします。衝突は親だけで調べるので、表示用の球は NoCollision にします。",
              image: "./images/steps/4-1-3.webp",
              legend: "球の子に表示用メッシュを足すと、中央に白い球が現れます。",
              width: 1240,
              height: 498
            },
            {
              text: "「追加」から Projectile Movement を検索して追加します。この部品を選択すると、次の表にある初速や重力の設定を編集できます。",
              image: "./images/steps/4-1-4.webp",
              legend: "左の一覧で ProjectileMovement を選び、右の詳細パネルで値を入力します。",
              width: 378,
              height: 212
            }
          ],
          image: "./images/projectile.webp",
          legend: "左に球と子のメッシュ、右に初速の設定があります。録画では検索欄に「ini」を入れて初期値の項目を絞り込んでいます。",
          width: 1536,
          height: 654
        },
        {
          heading: "弾の前方を決め、初速を設定する",
          body: "弾を基準にした座標をローカル座標と呼びます。X 軸の正方向が弾の正面です。Initial Speed に正の値を入れると、Velocity で向き、Initial Speed で速さを指定できます。弾を右へ90度回して置けば、飛び出す向きも右へ90度変わります。",
          rows: [
            [
              "設定する項目",
              "値と理由"
            ],
            [
              "Velocity",
              "X を1、Y と Z を0にして前方を指定します。"
            ],
            [
              "Initial Velocity in Local Space",
              "オンにして、生成時の回転を方向に反映します。"
            ],
            [
              "Initial Speed ／ Max Speed",
              "初速と速度の上限を両方とも1000にします。単位は cm/秒なので、毎秒10 mに相当します。"
            ],
            [
              "Projectile Gravity Scale",
              "0にして高さを一定に保ちます。"
            ],
            [
              "Should Bounce",
              "オフにして、最初の衝突で停止させます。"
            ]
          ],
          image: "./images/steps/4-2-0.webp",
          legend: "「ini」で絞り込むと、初速1000とローカル座標のチェック欄が並びます。",
          width: 498,
          height: 184
        },
        {
          heading: "寿命を2秒に設定し、直進する向きを確かめる",
          body: "「クラスのデフォルト」で Initial Life Span を2.0にします。これで弾が生成されてから2秒後に消えます。障害物に当たらず一定の速さで進む場合、飛べる距離は毎秒10 m × 2秒で20 mです。",
          steps: [
            {
              text: "コンパイルして保存し、BP_Ember をレベルに一つだけ置きます。床から約1 m浮かせ、前方に十分な空間を確保します。",
              image: "./images/steps/4-3-1.webp",
              legend: "飛行中の球の高さの目安です。仮置きする球は一つで、地面から離しておきます。",
              width: 398,
              height: 268
            },
            {
              text: "プレイして、球の進む向きと消えるタイミングを確認します。Esc で停止し、レベル上の弾を選んで E を押します。青い Z 軸の周りに90度回し、もう一度プレイします。",
              image: "./images/steps/4-3-2.webp",
              legend: "回転ツールの操作例です。画面例では箱を選んでいますが、この実験では BP_Ember を回転させます。",
              width: 690,
              height: 466
            },
            {
              text: "停止してレベル上のテスト用の球を削除します。以後は発射するたびに同じクラスから弾を作ります。",
              image: "./images/steps/4-3-3.webp",
              legend: "仮置きの球を削除したら、プレイ前の空間に球が残っていないか確認します。",
              width: 968,
              height: 552
            }
          ],
          image: "./images/steps/4-3-0.webp",
          legend: "クラスのデフォルトで Initial Life Span を2.0にした状態です。",
          width: 434,
          height: 130
        }
      ],
      check: "レベルに仮置きした球が赤い軸の向きへ進み、障害物がなければ約2秒で消えます。",
      help: "動かない場合は Velocity がゼロでないか、ルートが Movable か確認します。球だけ残る場合は、見た目の部品が Sphere Collision の子になっているか見直します。"
    },
    {
      id: 5,
      name: "左クリックで発射",
      title: "キャラクターの正面から弾を撃つ",
      cover: "./images/chapters/5.webp",
      coverAlt: "左クリックで、キャラクターが指を向けた正面へ白い球を撃ち出します。",
      kind: "flight",
      intro: "キャラクターの正面に、発射口の位置と向きを示す矢印を取り付けます。左クリックした瞬間の矢印の位置に弾を作り、矢印の向きに飛ばします。歩いたり振り向いたりすると、次の弾の発射位置と方向も変わります。",
      caption: "キャラクターが向きを変えると、次に撃つ弾の向きが変わります。すでに飛んでいる弾はそのまま直進します。",
      sections: [
        {
          heading: "左ボタンを押した瞬間に一度だけ実行する",
          body: "左ボタンを押した瞬間に、Pressed から次の処理が始まります。まず入力だけをテストします。コンテンツドロワーで BP_ThirdPersonCharacter を開き、イベントグラフの空いている場所に処理を追加します。",
          steps: [
            {
              text: "イベントグラフの空白を右クリックし、Left Mouse Button のキーイベントを追加します。Pressed の白いピンから Print String を作り、「発射入力」と表示します。",
              image: "./images/steps/5-1-1.webp",
              legend: "イベントグラフでキー名を検索しています。左ボタンのイベントを選びます。",
              width: 538,
              height: 428
            },
            {
              text: "コンパイルしてプレイし、長押しと短いクリックを比較します。Pressed は押し始めた瞬間に一度だけ実行されます。",
              image: "./images/steps/5-1-2.webp",
              legend: "イベントを選択したときの Input Key で「マウスの左ボタン」を確認します。",
              width: 378,
              height: 208
            },
            {
              text: "確認したら停止し、テスト用の Print String を削除します。作ったキーイベントを次の発射処理に使います。",
              image: "./images/steps/5-1-3.webp",
              legend: "残すキーイベントです。上側の Pressed が押し始めの出力です。",
              width: 264,
              height: 152
            }
          ]
        },
        {
          heading: "矢印で発射口の位置と向きを決める",
          body: "Arrow は位置と向きを矢印で示す部品です。キャラクターの体を囲む Capsule Component に取り付けると、歩いて腕が揺れても発射口は体の正面に保たれます。",
          steps: [
            {
              text: "「コンポーネント」で Capsule Component を選び、Arrow を追加して Muzzle と名付けます。",
              image: "./images/steps/5-2-1.webp",
              legend: "Capsule Component と既存の Arrow の位置です。Muzzle はカプセルの下に新しく追加します。",
              width: 374,
              height: 260
            },
            {
              text: "相対位置を X 80、Y 0、Z 10、回転をすべて0、スケールをすべて1にします。矢印の根元がプレイヤーのカプセルの外に出て、前を向いているか確認します。",
              image: "./images/steps/5-2-2.webp",
              legend: "真横から見たカプセルと前方を指す矢印の例です。発射口の根元はカプセルの外へ出します。",
              width: 402,
              height: 348
            },
            {
              text: "Muzzle をイベントグラフにドラッグし、出力から Get World Transform を作ります。相対位置の X 80 は体の中心から前方へ80 cmという意味です。Get World Transform で、レベル全体を基準にした発射口の位置と向きを取得します。",
              image: "./images/steps/5-2-3.webp",
              legend: "生成ノードのオレンジ色の入力が Spawn Transform です。ここに Get World Transform の戻り値をつなぎます。",
              width: 256,
              height: 166
            }
          ]
        },
        {
          heading: "発射口に弾を作り、生成結果を確認する",
          body: "Pressed から Spawn Actor from Class を作り、Class に BP_Ember を選びます。Get World Transform の戻り値を Spawn Transform につなぎます。ノード下部の矢印を押して追加のピンを表示し、次の表に沿って設定します。",
          rows: [
            [
              "入力・出力",
              "接続する内容"
            ],
            [
              "Owner",
              "Self をつなぎ、弾の所有者をプレイヤーにします。"
            ],
            [
              "Instigator",
              "Self をつなぎ、弾を発射したキャラクターを記録します。第6章で攻撃の発生元を調べるときに使います。"
            ],
            [
              "Collision Handling Override",
              "Do Not Spawn を選び、衝突する位置での生成を防ぎます。バージョンによっては Do Not Spawn If Colliding と表示されます。"
            ],
            [
              "Return Value",
              "白い実行ピンのある Is Valid を追加します。生成した弾を示す Return Value を Input Object に、生成ノードの白い出力を Is Valid の白い入力につなぎます。"
            ]
          ],
          image: "./images/spawn.webp",
          legend: "録画の左クリックと生成ノードの接続例です。Class は今回作った BP_Ember を選び、追加のピンは表に合わせます。",
          width: 612,
          height: 258
        },
        {
          heading: "体の向きとカメラの向きを比べる",
          body: "Is Valid の二つの出力に Print String を一つずつつなぎます。Is Valid 側には「生成成功」、Is Not Valid 側には「生成失敗」と入力します。コンパイルして保存し、正面の箱へ少し歩いてから、立ち止まって撃ちます。",
          steps: [
            {
              text: "体の向きを保ったままカメラだけを横に回して撃ちます。弾は体の正面へ進みます。次に箱を画面の中央に入れ、W で一歩踏み出して体を箱に向けてから撃ちます。",
              image: "./images/steps/5-4-1.webp",
              legend: "カメラを地面近くまで下げた例です。カメラの上下と球が進む高さを見比べます。",
              width: 968,
              height: 552
            },
            {
              text: "開けた場所で撃つと「生成成功」と出ます。次に厚い壁に近づき、Muzzle が壁に埋まる位置で撃ちます。「生成失敗」と出た場合、弾は作られていません。",
              image: "./images/steps/5-4-2.webp",
              legend: "箱のすぐ手前に立った状態です。厚い壁にも近づき、発射口の位置を比較します。",
              width: 970,
              height: 552
            }
          ]
        }
      ],
      check: "左ボタンを押し続けても、弾は一発だけ出ます。キャラクターを反対に向けて再度クリックすると、次の弾は逆方向に飛びます。",
      help: "文字が出ない場合はプレイ画面をクリックし、操作中のキャラクターが BP_ThirdPersonCharacter であることを確認します。「生成失敗」と出たら、壁から離れて Muzzle がカプセルの外にあることを確認します。"
    },
    {
      id: 6,
      name: "命中とダメージ",
      title: "弾が当たった相手にダメージを通知する",
      cover: "./images/chapters/6.webp",
      coverAlt: "白い弾が当たった箱から信号が出て、隣の壁は反応しません。",
      kind: "hit",
      intro: "弾が止まったときの記録には、ぶつかった相手と接触した場所が含まれます。この記録から相手を取り出し、Apply Damage で通知を送ります。第3章で作った箱に当たると、画面に「命中」と表示されます。",
      caption: "弾は通知を送って消えます。箱はその場に残るので、続けて撃つことができます。",
      sections: [
        {
          heading: "衝突の記録から相手を取り出す",
          body: "BP_Ember の Projectile Movement を選び、詳細パネルの「イベント」で On Projectile Stop の「＋」を押します。このイベントは弾が停止したときに実行されます。衝突以外の理由で停止する場合もあるため、通知を送る前に相手が有効か確認します。",
          steps: [
            {
              text: "On Projectile Stop の Hit Result から Break Hit Result を作り、下の矢印でピンを展開します。Hit Actor はぶつかった相手、Impact Point は相手の表面に触れた位置です。",
              image: "./images/steps/6-1-1.webp",
              legend: "録画の On Component Hit では、衝突の記録が Hit から出ます。ここでは配線図の On Projectile Stop を使います。",
              width: 234,
              height: 218
            },
            {
              text: "Hit Actor から白い実行ピンのある Is Valid を追加し、On Projectile Stop の白線を実行入力につなぎます。相手がある場合にだけ次の処理へ進みます。",
              image: "./images/steps/6-1-2.webp",
              legend: "青い Other Actor は衝突相手です。今回は Break Hit Result の Hit Actor から相手を取り出し、Is Valid を経由します。",
              width: 384,
              height: 132
            }
          ],
          graph: "stop"
        },
        {
          heading: "相手に通知を送ってから弾を消す",
          body: "弾は、相手が箱でも壁でも同じ手順でダメージを送ります。命中時の反応は相手の Blueprint に書きます。こうしておくと、第9章で新しい敵を追加しても弾の配線をそのまま使えます。",
          steps: [
            {
              text: "Is Valid の成功側から Apply Damage を追加します。ピンは下表のとおりに設定します。",
              image: "./images/steps/6-2-1.webp",
              legend: "青い線は相手、白い線は実行順です。今回は相手が有効なことを確認してから実行します。",
              width: 390,
              height: 232
            },
            {
              text: "Apply Damage の後に Destroy Actor を置き、Target は Self にします。相手が見つからなかった場合も弾を消すため、Is Not Valid にも別の Destroy Actor をつなぎます。BP_Ember をコンパイルして保存します。",
              image: "./images/steps/6-2-2.webp",
              legend: "Destroy Actor の Target が Self なら、消えるのはこの処理を持つ弾です。",
              width: 212,
              height: 158
            }
          ],
          rows: [
            [
              "Apply Damage の入力",
              "渡す情報"
            ],
            [
              "Damaged Actor",
              "Break Hit Result の Hit Actor です。"
            ],
            [
              "Base Damage",
              "1.0にします。0では Event AnyDamage が起きないため、命中の合図として0以外の値を渡します。"
            ],
            [
              "Event Instigator",
              "Get Instigator Controller の戻り値です。第5章で記録した発射者を操作する Controller を取得します。"
            ],
            [
              "Damage Causer",
              "Self です。ここは弾のグラフなので、実際に衝突した弾を指します。"
            ]
          ],
          graph: "send"
        },
        {
          heading: "箱と壁を撃って反応を比べる",
          body: "同じ場所から箱とその横の壁を順に撃ちます。どちらに当たっても弾は消えます。第3章で Event AnyDamage と Print String をつないだ箱に当たったときだけ「命中」と表示されます。",
          steps: [
            {
              text: "同じ箱にもう一度撃ちます。押すたびに一発だけ出て、当たるたびに「命中」が一度だけ表示されることを確認します。",
              image: "./images/steps/6-3-1.webp",
              legend: "白い箱と背後の壁を交互に狙い、同じ場所から結果を比較します。",
              width: 970,
              height: 552
            },
            {
              text: "最後に、正面に20 m以上の空間がある場所で撃ちます。何にも当たらずに飛んだ弾は、第4章で設定した寿命の2秒が過ぎると消えます。",
              image: "./images/steps/6-3-2.webp",
              legend: "壁や床に当たらない高さと向きで撃ち、弾が消えるまでの時間を確かめます。",
              width: 968,
              height: 552
            }
          ]
        }
      ],
      check: "箱を撃つたびに「命中」が一度出ます。壁では弾だけが消え、何にも当たらなければ約2秒後に弾が消えます。",
      help: "弾が止まっても「命中」が出ないときは、Hit Actor を Get Display Name 経由で表示します。箱の手前にある別の物体が表示されたら、その物体の衝突設定を調べます。"
    },
    {
      id: 7,
      name: "弾道と射程の実験",
      title: "弾の速さと寿命で射程を調整する",
      cover: "./images/chapters/7.webp",
      coverAlt: "まっすぐ飛ぶ球は箱に届き、下へ曲がった球は手前の床に落ちます。",
      kind: "range",
      intro: "一定の速さで直進する弾の射程は、速さと寿命の積で決まります。寿命が2秒なら、毎秒10 mの弾は20 m、毎秒5 mの弾は10 m進みます。15 m先に箱を置くと、速さを変えた結果が命中の有無に表れます。",
      caption: "縦線は15 m先の標的の位置です。上の弾は縦線を越え、下の弾は手前で寿命を迎えます。",
      sections: [
        {
          heading: "15 m先の箱に届く条件を比べる",
          body: "発射口の高さと箱までの距離を固定し、最初に速さ、次に寿命を変えます。第5章の「生成成功」は弾が作られた合図です。箱まで届いたときは、続いて「命中」と表示されます。",
          steps: [
            {
              text: "発射口から約1,500 cm先に箱を置きます。初速1000、寿命2秒で撃ち、「生成成功」から約1.5秒後に「命中」と出ることを確認します。",
              image: "./images/steps/7-1-1.webp",
              legend: "標的とプレイヤーの間に岩が入らない位置から撃ちます。",
              width: 970,
              height: 552
            },
            {
              text: "BP_Ember の Initial Speed だけを500に下げ、コンパイルしてもう一度撃ちます。弾は10 m進んで消えるため、「生成成功」と出ても「命中」は出ません。",
              image: "./images/steps/7-1-2.webp",
              legend: "この Initial Speed を1000から500へ変更して試します。",
              width: 444,
              height: 124
            },
            {
              text: "初速を500に保ち、Initial Life Span を4秒に延ばして撃ちます。弾は毎秒5 mで進むので、3秒後には15 m先の箱に届きます。",
              image: "./images/steps/7-1-3.webp",
              legend: "「ini」で寿命を検索した画面です。録画は3秒です。実験では4秒に延ばします。",
              width: 388,
              height: 176
            }
          ]
        },
        {
          heading: "重力と跳ね返りで弾道を変える",
          body: "初速を1000、寿命を2秒に戻します。次の二つの実験では、重力と跳ね返りを一つずつ試します。設定を変えるたびにコンパイルし、実験が終わるたびに表の最下段の設定へ戻します。",
          rows: [
            [
              "変更する項目",
              "観察する違い"
            ],
            [
              "Projectile Gravity Scale を1",
              "進む間に下向きの速度が増えます。低い位置から水平に撃つと、箱に届く前に床へ当たります。"
            ],
            [
              "Should Bounce をオン、Bounciness を0.6",
              "壁へ斜めに撃ちます。跳ね返りでは On Projectile Bounce が起こり、最初の接触で停止するとは限りません。"
            ],
            [
              "直進の基準値",
              "Projectile Gravity Scale は0、Should Bounce はオフ、Initial Speed と Max Speed は1000、Initial Life Span は2.0にします。"
            ]
          ],
          image: "./images/steps/7-2-0.webp",
          legend: "「grav」で重力の倍率を探せます。図は直進する基準値の0です。",
          width: 504,
          height: 180
        },
        {
          heading: "移動する敵の少し先を狙う",
          body: "Line Trace は、撃った瞬間に始点と終点を結ぶ線上の物体を調べます。今回の弾には飛行時間があるため、発射時に狙いが合っていても、着弾までに敵が移動すると外れます。",
          steps: [
            {
              text: "毎秒10 mの弾が10 m先まで進むには約1秒かかります。その間、毎秒2 mで真横に進む敵は約2 m移動します。敵が同じ速さで進み続ける場合は、今いる位置から進行方向に約2 m先を狙います。",
              image: "./images/steps/7-3-1.webp",
              legend: "白い球が敵です。敵が横に動く場合は、弾が届く頃の位置を予測します。",
              width: 970,
              height: 552
            },
            {
              text: "敵が正面から近づくと、弾と敵の両方が距離を縮めます。同じ距離から撃っても、静止した箱を撃ったときより早く当たります。第12章でこの時間差を確かめます。",
              image: "./images/steps/7-3-2.webp",
              legend: "箱と球を横に並べて、停止している標的と接近する敵を比較します。",
              width: 970,
              height: 552
            }
          ]
        }
      ],
      check: "毎秒5 mの弾は、寿命が2秒だと15 m先の箱に届きません。寿命を4秒に延ばすと届きます。重力を加えた場合は、寿命が残っていても途中で床に当たることがあります。",
      help: "射程を比べるときは、毎回同じ Player Start からプレイを開始します。「生成失敗」と出たら発射口を壁から離します。「生成成功」と出てもすぐ消える場合は、発射口と箱の間に障害物がないか確認します。"
    },
    {
      id: 8,
      name: "炎のエフェクト",
      title: "弾の当たり判定に炎を重ねる",
      cover: "./images/chapters/8.webp",
      coverAlt: "白い球の当たり判定を囲むように炎が広がり、後ろへ長い尾を引きます。",
      kind: "flight",
      intro: "白い球に炎のエフェクトを取り付けます。弾が当たったかどうかは、引き続き半径10 cmの Sphere Collision で調べます。炎を大きくしたり、尾を長くしたりしても、弾が通り抜けられる隙間の幅は変わりません。",
      caption: "橙色の尾が伸びても、衝突を調べるのは先頭の球です。発射直後と着弾直前で半径は変わりません。",
      sections: [
        {
          heading: "白い球を目印に炎の中心を合わせる",
          body: "第2章で追加した Niagara System を開き、炎の発生位置をプレビューで確認します。弾の移動は Projectile Movement が担当するので、炎の根元がその場にとどまる素材を選ぶと、飛行中も球と炎の中心がそろいます。",
          steps: [
            {
              text: "BP_Ember の Sphere Collision を選択し、「追加」から Niagara Particle System Component を加えます。名前を Flame にして、System Asset に炎を指定します。",
              image: "./images/steps/8-1-1.webp",
              legend: "Sphere の下に Niagara と表示用の球が並びます。教材では Niagara に Flame と名前を付けます。",
              width: 366,
              height: 204
            },
            {
              text: "相対位置と回転をすべて0にして、Auto Activate をオンにします。球の中心と炎の明るい部分が重なるように、Flame のスケールだけを変えます。",
              image: "./images/steps/8-1-2.webp",
              legend: "「アクティベーション」の Auto Activate にチェックが入っていれば、生成と同時に炎が出ます。",
              width: 386,
              height: 194
            },
            {
              text: "炎の尾が進行方向に伸びる場合は、Flame の相対回転だけを調整し、尾を後ろに向けます。Muzzle の向きや弾の移動設定はそのままにします。",
              image: "./images/steps/8-1-3.webp",
              legend: "設定した炎のサムネイルです。回転を調整するには詳細の検索欄を空にします。",
              width: 394,
              height: 212
            }
          ],
          image: "./images/fire.webp",
          legend: "中庭で炎を発射した画面です。発射した直後の火花と、すでに標的へ向かっている弾の位置を見比べます。",
          width: 978,
          height: 550
        },
        {
          heading: "炎の大きさと当たり判定を比べる",
          body: "白い球が見える状態で箱の右端を狙い、「命中」が出る位置を確認します。次に、表示用の Static Mesh だけを選んで Visible をオフにし、コンパイルして保存します。白い球が隠れても、親の Sphere Collision は引き続き衝突を調べます。",
          steps: [
            {
              text: "同じ位置から撃って「命中」が出ることを確認します。次に、弾が箱の右脇を通るまで狙いを少しずつ右にずらします。初めて外れたときの立ち位置と体の向きを覚えておきます。",
              image: "./images/steps/8-2-1.webp",
              legend: "右端を狙うときは、手前の岩と箱の縁の両方が見える位置に立ちます。",
              width: 970,
              height: 552
            },
            {
              text: "Flame のスケールだけを2倍にし、先ほど外れた位置と向きで撃ちます。炎の端が箱に重なっても、球が触れていなければ「命中」は出ません。",
              image: "./images/steps/8-2-2.webp",
              legend: "Niagara を選んだときの拡大・縮小です。鍵を閉じると縦横比を保てます。",
              width: 384,
              height: 140
            },
            {
              text: "Flame のスケールを元に戻します。炎の明るい部分が球より大きすぎる場合は、球の中心を狙いやすい大きさに調整します。",
              image: "./images/steps/8-2-3.webp",
              legend: "火花の外側と明るい中心を見比べ、弾の位置を判別しやすい大きさに戻します。",
              width: 970,
              height: 552
            }
          ]
        }
      ],
      check: "白い球を隠した後も、同じ位置から撃つと箱に当たります。炎だけを大きくしても「命中」が出る範囲は変わりません。",
      help: "炎が発射地点に残ったら、Flame が Sphere Collision の子になっていることを確認します。炎が飛行中に消える場合は、繰り返し再生できる素材を選びます。最初から炎が出ない場合は Auto Activate を確認します。"
    },
    {
      id: 9,
      name: "動く敵の設計",
      title: "一発で倒せる球形の敵を作る",
      cover: "./images/chapters/9.webp",
      coverAlt: "静止した白い箱と、動く球形の敵が並んでいます。水色の輪は敵の当たり判定を表します。",
      kind: "defeat",
      intro: "歩行機能を備えた Character を使って、球形の敵を作ります。この章では敵の大きさと移動速度を設定し、静止した状態で炎を一発当てると消えるようにします。プレイヤーを追いかける処理は次の章で追加します。",
      caption: "箱と敵は同じダメージ通知を受け取ります。箱は「命中」と表示し、敵はその場で消えます。",
      sections: [
        {
          heading: "敵の当たり判定と歩行速度を設定する",
          body: "Ember フォルダーに Character を親とする Blueprint クラスを作り、BP_Chaser と名付けます。Character には、床や壁との衝突を調べる Capsule Component と、歩行を制御する Character Movement が最初から付いています。",
          steps: [
            {
              text: "Capsule Component の Capsule Radius を45、Capsule Half Height を50にします。衝突プリセットは Pawn を基準にし、WorldDynamic を Block にします。",
              image: "./images/steps/9-1-1.webp",
              legend: "Character を開いた直後です。中央の矢印は正面、周囲の薄い線はカプセルの輪郭です。",
              width: 314,
              height: 318
            },
            {
              text: "カプセルの子に Static Mesh を追加し、基本形状の Sphere を指定します。相対位置をすべて0、各軸のスケールを0.9にすると、半径45 cmの球がカプセルの幅に収まります。球の Collision Presets は NoCollision にします。",
              image: "./images/steps/9-1-2.webp",
              legend: "球とカプセルの中心を重ねます。録画の例よりカプセルを短くし、球の高さに合わせます。",
              width: 666,
              height: 514
            },
            {
              text: "Character Movement の Max Walk Speed を200にします。これで敵の歩行速度の上限は毎秒200 cm、つまり毎秒2 mになります。",
              image: "./images/steps/9-1-3.webp",
              legend: "一覧下部の Character Movement を選んでから、詳細で Max Walk Speed を検索します。",
              width: 378,
              height: 260
            }
          ],
          image: "./images/play.webp",
          legend: "手前の白い球が移動する敵、奥の箱が静止した標的です。形で区別すると、同じ弾で両方を検証できます。",
          width: 978,
          height: 550
        },
        {
          heading: "命中したときに敵を消す",
          body: "箱の Blueprint では、Event AnyDamage の実行ピンを Print String につなぎました。敵の Blueprint では同じピンを Destroy Actor につなぎます。弾の処理を変更せずに、命中した相手ごとに反応を変えられます。",
          steps: [
            {
              text: "BP_Chaser を開き、クラスのデフォルトで Can Be Damaged がオンになっているか確認します。",
              image: "./images/steps/9-2-1.webp",
              legend: "Can Be Damaged は「アクタ」の中にあります。敵のクラスでもオンにします。",
              width: 424,
              height: 96
            },
            {
              text: "イベントグラフに Event AnyDamage を追加します。白い実行ピンから Destroy Actor を作り、Target は Self のままにします。",
              image: "./images/steps/9-2-2.webp",
              legend: "Self はこのグラフを実行している敵です。第6章の弾を消す処理と、ここで敵を消す処理は別々に動きます。",
              width: 516,
              height: 224
            },
            {
              text: "コンパイルしてレベルに置き、カプセルの底を床に合わせます。箱と球に一発ずつ撃って比べます。確認後は箱を退け、敵を岩の奥に置いて保存します。",
              image: "./images/steps/9-2-3.webp",
              legend: "右側の白い球が敵です。追跡を加える前に、静止した敵で命中を確かめます。",
              width: 970,
              height: 552
            }
          ],
          graph: "defeat"
        }
      ],
      check: "箱を撃つと「命中」が出て箱は残ります。敵を撃つと一発で消えます。どちらにも同じ弾を使えます。",
      help: "球が床に埋まる場合は、カプセルの底が床に接し、球の中心がカプセルの中心に合っていることを確認します。弾が通り抜ける場合は、カプセルの WorldDynamic に対する応答を Block にします。"
    },
    {
      id: 10,
      name: "経路探索と追跡",
      title: "岩を避けながらプレイヤーを追う敵を作る",
      cover: "./images/chapters/10.webp",
      coverAlt: "球の敵が、岩を回り込む経路をたどってプレイヤーを追いかけます。",
      kind: "chase",
      intro: "敵がプレイヤーを追うには、歩ける範囲と移動先の両方が必要です。Nav Mesh で岩の両側に通れる経路を用意し、AI MoveTo でプレイヤーを移動先に指定します。プレイヤーが動くと、敵はその位置に向かって進みます。",
      caption: "緑は敵が歩ける床です。青い敵は岩を迂回し、右端のプレイヤーに接近します。",
      sections: [
        {
          heading: "敵が歩ける範囲を緑色で表示する",
          body: "Nav Mesh は、キャラクターの大きさや床の段差を考慮して、歩ける範囲を示したものです。緑の領域がつながっていれば、その範囲で経路を探せます。通路が狭くて緑が途切れている場所は、床が続いていても敵の経路に使えません。",
          steps: [
            {
              text: "「アクタを配置」で Nav Mesh Bounds Volume を検索してレベルに置きます。中庭の床と岩の左右、敵とプレイヤーの開始位置をまとめて囲むように拡大します。",
              image: "./images/steps/10-1-1.webp",
              legend: "右上で NavMeshBoundsVolume が選択されています。中庭を囲むように各軸を広げます。",
              width: 1240,
              height: 492
            },
            {
              text: "ビューポートをクリックして P を押します。敵の足元からプレイヤーの位置まで、岩の左右それぞれに緑の領域が続いていることを確認します。途中で切れていたら、岩を動かして通路を広げます。",
              image: "./images/steps/10-1-2.webp",
              legend: "上空から緑の範囲を表示した状態です。岩の両側の通路をたどります。",
              width: 970,
              height: 552
            },
            {
              text: "敵の真下だけ緑の表示が抜ける場合は、BP_Chaser の表示用の Static Mesh を選び、Can Ever Affect Navigation をオフにします。第1章で配置した岩と木の幹には当たり判定を残し、敵がその周囲を通るようにします。",
              image: "./images/steps/10-1-3.webp",
              legend: "第1章で岩の輪郭に沿って表示した緑の線は当たり判定です。ここで床を覆う緑の面は、敵が歩ける範囲を示します。",
              width: 496,
              height: 256
            }
          ],
          image: "./images/nav.webp",
          legend: "緑の部分が経路の候補です。壁と建物の周囲には緑がない帯ができ、壁の向こうへは開口部を通って移動します。",
          width: 838,
          height: 526
        },
        {
          heading: "敵の移動先にプレイヤーを指定する",
          body: "敵に移動を指示するのが AI Controller です。BP_Chaser の「クラスのデフォルト」で AI Controller Class を AIController、Auto Possess AI を Placed in World or Spawned にします。これで、レベルに置いた敵にコントローラーが自動で割り当てられます。",
          steps: [
            {
              text: "イベントグラフで Event BeginPlay から AI MoveTo を追加します。Pawn に Self、Target Actor に Get Player Character の戻り値をつなぎ、Player Index は0にします。",
              image: "./images/steps/10-2-1.webp",
              legend: "Pawn に Self を渡した段階です。次に空いている Target Actor をつなぎます。",
              width: 612,
              height: 292
            },
            {
              text: "Acceptance Radius を5にしてプレイします。岩の向こう側で横に移動し、敵がこちらへ進路を変える様子を確認します。Target Actor にプレイヤーを指定しているので、追跡中に目標の位置も更新されます。",
              image: "./images/steps/10-2-2.webp",
              legend: "下部の Acceptance Radius を5にした例です。上の二本の青い線も確認します。",
              width: 370,
              height: 278
            }
          ],
          image: "./images/move.webp",
          legend: "白い線は移動を開始するタイミングを示します。青い線のうち、Pawn は移動する敵、Target Actor は追跡するプレイヤーです。",
          width: 688,
          height: 300
        },
        {
          heading: "敵が到着した後も追跡を続ける",
          body: "AI MoveTo は、敵が目標に到着すると一度の移動を終えます。Event BeginPlay から一度だけ実行した場合、プレイヤーがその後に離れても敵は立ち止まったままです。そこで、移動が終わるたびに短い間隔を置いて次の移動を指示します。",
          steps: [
            {
              text: "カスタムイベントを追加して Chase と名付け、AI MoveTo の実行入力をこのイベントからつなぎ直します。BeginPlay からは Chase を呼びます。",
              image: "./images/steps/10-3-1.webp",
              legend: "赤いカスタムイベントから移動を開始します。録画の chaseplayer が教材の Chase です。",
              width: 720,
              height: 416
            },
            {
              text: "On Success と On Fail にそれぞれ Delay をつなぎます。成功時は0.3秒後、失敗時は1秒後に Chase を呼びます。経路が見つからないときは再試行の間隔を長くし、同じ移動命令の連続実行を抑えます。",
              image: "./images/steps/10-3-2.webp",
              legend: "On Success の先にある Delay です。録画の0.2秒を成功時0.3秒、失敗時1秒に変えます。",
              width: 432,
              height: 194
            },
            {
              text: "岩の片側の通路を塞ぎ、敵がもう一方から回り込むことを確認します。敵が止まったままなら、On Fail と Delay の間に Print String を入れ、「移動失敗」と表示して原因を調べます。",
              image: "./images/steps/10-3-3.webp",
              legend: "上から見た分岐です。一方の通路を塞ぐ前に、緑の床が別の通路へ続くか調べます。",
              width: 970,
              height: 552
            }
          ]
        }
      ],
      check: "敵は岩を回り込んでプレイヤーに近づきます。敵が立ち止まった後に離れると、再び追ってきます。移動中の敵も一発で倒せます。",
      help: "P で床が緑にならなければ、ボリュームの底が床より下にあるか確認します。緑が途切れていないのに動かないときは、配置済みの敵にも AI Controller が割り当てられているかを確認します。"
    },
    {
      id: 11,
      name: "発射音と命中音",
      title: "発射音と命中音を別々に鳴らす",
      cover: "./images/chapters/11.webp",
      coverAlt: "手元で鳴る発射音と敵の位置で鳴る命中音を、色の違う波で示しています。",
      kind: "sound",
      intro: "弾が発射口に現れた瞬間に発射音を鳴らし、敵がダメージ通知を受け取った瞬間に命中音を鳴らします。例えば、毎秒10 mの弾が15 m先で静止している敵に当たると、発射音の約1.5秒後に命中音が聞こえます。",
      caption: "左の波は発射音、右の波は命中音が鳴るタイミングを示します。図は無音です。音は Unreal Engine でプレイして確認します。",
      sections: [
        {
          heading: "聞き分けやすい効果音を選ぶ",
          body: "第2章で Fab から追加した音素材のフォルダーを開き、種類を Sound Wave に絞ります。波形のサムネイルにある再生ボタンで、発射用と命中用の候補を交互に試聴します。",
          steps: [
            {
              text: "発射には短い風切り音、命中には立ち上がりが鋭い衝突音を割り当てます。どちらもループがオフで、一度の再生で終わることを確認します。",
              image: "./images/steps/11-1-1.webp",
              legend: "検索欄には現在のフォルダー名が出ます。画面例の VFX_Niagara から音素材のフォルダーに切り替え、Sound Wave に絞ります。",
              width: 526,
              height: 102
            },
            {
              text: "この後、発射用と命中用に Play Sound at Location を一つずつ置きます。各ノードの Sound 欄に選んだ Sound Wave を直接指定します。Location には、音を鳴らす場所をワールド座標で渡します。",
              image: "./images/steps/11-1-2.webp",
              legend: "手元を離れる瞬間と、標的に届く瞬間に、それぞれ異なる音を割り当てます。",
              width: 970,
              height: 552
            }
          ]
        },
        {
          heading: "弾を生成できたときに発射音を鳴らす",
          body: "左クリックに直接音をつなぐと、発射口が壁に埋まって弾が出なかったときにも音が鳴ります。そこで、第5章で弾の生成結果を調べた Is Valid の成功側に再生処理をつなぎます。",
          steps: [
            {
              text: "BP_ThirdPersonCharacter で「生成成功」の Print String を Play Sound at Location に置き換えます。Is Valid の成功側だけに接続し、Sound に発射用の Sound Wave を選びます。",
              image: "./images/steps/11-2-1.webp",
              legend: "生成した弾を Return Value から Is Valid に渡し、成功時に発射音を鳴らします。",
              width: 368,
              height: 228
            },
            {
              text: "Muzzle から Get World Location を作り、Return Value を再生ノードの Location につなぎます。Volume Multiplier はまず0.6にします。Is Not Valid 側には「生成失敗」の表示を残します。",
              image: "./images/steps/11-2-2.webp",
              legend: "発射音を鳴らす位置は、炎が飛び始める瞬間の Muzzle の位置です。",
              width: 414,
              height: 334
            }
          ],
          graph: "cast"
        },
        {
          heading: "敵を消す直前に命中音を鳴らす",
          body: "弾が停止したときに音を鳴らすと、岩や壁に当たっても同じ音が鳴ります。敵への命中だけを音で知らせるため、BP_Chaser の Event AnyDamage から再生を始めます。",
          steps: [
            {
              text: "BP_Chaser で Alt キーを押しながら Event AnyDamage の白い実行ピンをクリックし、Destroy Actor への接続を外します。同じピンから Play Sound at Location を追加し、Sound に命中用の Sound Wave を指定します。",
              image: "./images/steps/11-3-1.webp",
              legend: "左の白い実行ピンから再生ノードを検索します。右の Destroy Actor は残しておきます。",
              width: 634,
              height: 214
            },
            {
              text: "Get Actor Location（Self）の Return Value を Location へつなぎます。再生ノードの白い出力から Destroy Actor へつなぎ直します。敵が消えても、音は再生を始めた地点で最後まで鳴ります。",
              image: "./images/steps/11-3-2.webp",
              legend: "Get Actor Location の黄色い出力を使います。敵のグラフで Self を指定すれば敵の位置になります。",
              width: 272,
              height: 114
            },
            {
              text: "コンパイルして保存し、近距離と遠距離で撃ちます。着弾までの間隔を聞き比べ、発射音が長く残って命中音を隠す場合は発射側の音量を下げます。",
              image: "./images/steps/11-3-3.webp",
              legend: "標的から離れて撃ち、炎の飛行時間と二つの音の間隔を比べます。",
              width: 970,
              height: 552
            }
          ],
          graph: "impact"
        }
      ],
      check: "弾が出ると、発射音が一度鳴ります。敵に当たると続いて命中音が鳴り、壁に当たった場合や何にも当たらなかった場合は発射音だけが聞こえます。",
      help: "最初にコンテンツドロワーで Sound Wave を試聴します。試聴できるのにプレイ中に音が出ない場合は、再生ノードの直前に Print String を入れて実行を確認し、Sound 欄に目的の音が指定されているか調べます。"
    },
    {
      id: 12,
      name: "戦闘の調整",
      title: "照準のずれと命中までの時間を確かめる",
      cover: "./images/chapters/12.webp",
      coverAlt: "照準を敵に合わせ、発射から命中までの時間を確かめます。",
      kind: "sound",
      intro: "画面中央に照準を置き、狙った位置と実際に弾が飛ぶ方向を比べます。次に、発射音から命中音までの間隔を手がかりに、敵の速さや岩の幅を変えたときの当てやすさを調べます。",
      caption: "発射音から命中音までの間隔が、弾の飛行時間の目安です。発射音だけが聞こえたときは、弾が岩に当たった位置や敵の移動先を確認します。",
      sections: [
        {
          heading: "画面の中央に照準を置く",
          body: "照準はカメラが向いている方向を示す目印です。第5章で作った弾は、キャラクターの体に付けた Muzzle の向きに飛びます。カメラだけを回したときに生じるずれを、小さな黄色い点で確認します。",
          steps: [
            {
              text: "コンテンツドロワーの「ユーザーインターフェース」からウィジェットブループリントを作成し、User Widget を親に WBP_Aim と名付けます。デザイナーで Canvas Panel を追加し、その中に Image を一つ置きます。",
              image: "./images/steps/12-1-1.webp",
              legend: "デザイナーの左側から部品を選びます。階層で Canvas Panel の下に Image を置きます。",
              width: 1240,
              height: 554
            },
            {
              text: "Image のアンカーを中央、位置を X 0、Y 0、Alignment を両方0.5、サイズを6 × 6にします。色は背景と区別できる黄色にし、Visibility を Hit Test Invisible 相当の「ヒットテスト不可」にします。",
              image: "./images/steps/12-1-2.webp",
              legend: "中央アンカーと Alignment の 0.5 を確認します。照準用の Image では位置を両軸とも0、サイズを6にします。",
              width: 388,
              height: 304
            },
            {
              text: "プレイヤーの Event BeginPlay から Create Widget で WBP_Aim を作り、Return Value を Add to Viewport の Target に接続します。既存の開始処理があれば Sequence で実行先を分けます。",
              image: "./images/steps/12-1-3.webp",
              legend: "中央の生成ノードから右へ延びる青い線が、表示するウィジェットを渡します。",
              width: 654,
              height: 214
            },
            {
              text: "カメラだけを回して敵に黄色い点を重ね、体が横を向いたまま一発撃ちます。次に、敵を画面の中央に捉えたまま W で一歩進み、体を敵に向けて撃ちます。二発の進む方向を比べます。",
              image: "./images/steps/12-1-4.webp",
              legend: "カメラの中心を固定し、キャラクターが横を向いたときの弾道を観察します。",
              width: 968,
              height: 552
            }
          ]
        },
        {
          heading: "発射、遮蔽、命中、追跡を順に確認する",
          body: "毎回同じ開始位置からプレイし、下の表の四つの状況を順に試します。敵を倒したら Esc でプレイを終了し、再びプレイを開始すると、敵が元の位置に戻ります。",
          rows: [
            [
              "試す状況",
              "成功の目印"
            ],
            [
              "発射口を厚い壁に埋める",
              "生成失敗の表示が出て、発射音も命中音も鳴りません。"
            ],
            [
              "岩の正面から撃つ",
              "発射音が一回鳴り、炎は岩で消えます。敵は残り、命中音は鳴りません。"
            ],
            [
              "横に移動して敵を撃つ",
              "発射音に続いて命中音が鳴り、敵が消えても音が最後まで聞こえます。"
            ],
            [
              "敵を引き離して岩の陰に回る",
              "敵が歩ける側を選び直します。到着後に離れても再び追跡します。"
            ]
          ],
          image: "./images/steps/12-2-0.webp",
          legend: "同じ立ち位置から撃ち始めるために、床の継ぎ目を目印にします。",
          width: 970,
          height: 552
        },
        {
          heading: "敵の速さと岩の幅を一つずつ調整する",
          body: "12 m先の静止した敵に毎秒10 mの弾を撃つと、届くまでに約1.2秒かかります。敵が毎秒2 mで正面から近づいていると、弾と敵の距離は毎秒12 m縮まるので、命中までの時間は約1秒になります。",
          steps: [
            {
              text: "敵の Max Walk Speed を200から400に上げます。敵が毎秒4 mで近づくと、弾との距離は毎秒14 m縮まります。12 m先の敵に当たるまでの時間は、計算上は約0.86秒です。実際の時間は敵の加速や発射口の位置、当たり判定の大きさによって変わります。",
              image: "./images/steps/12-3-1.webp",
              legend: "敵の開始位置を毎回そろえます。岩を回り込むと直進時より移動距離が長くなるので、まず障害物のない場所で試します。",
              width: 626,
              height: 350
            },
            {
              text: "Max Walk Speed を200に戻し、今度は岩の幅だけを変えます。敵が岩の陰から現れてから撃つまでの時間と、撃ってから当たるまでの時間を分けて比べます。",
              image: "./images/steps/12-3-2.webp",
              legend: "緑の床が岩の縁まで広がっています。岩を広げた後も敵が通れるか確認します。",
              width: 970,
              height: 552
            },
            {
              text: "遊びやすかった配置と速度に調整し、「すべて保存」を実行します。もう一度プレイして、岩の脇から敵を狙える範囲と、発射から命中までの時間を確かめます。",
              image: "./images/steps/12-3-3.webp",
              legend: "コンテンツドロワーの「すべて保存」でレベルと変更したアセットを保存します。",
              width: 352,
              height: 70
            }
          ]
        }
      ],
      check: "狙った場所に炎を通し、回り込んでくる敵を一発で倒せます。変更した条件と結果を、距離または時間を使って説明できます。",
      help: "原因を絞れないときは、敵を第3章の静止した箱に戻し、発射、飛行、被弾の順に確かめます。最後に敵を戻して同じ位置から再試行します。"
    }
  ];
  function parseRoute(hash, lessons2) {
    if (hash === "#clear") return lessons2.length;
    const match = /^#mission-(\d+)(?:-part-\d+)?$/.exec(hash);
    const id = Number(match?.[1]);
    return lessons2.some((lesson) => lesson.id === id) ? id : null;
  }
  const _hoisted_1 = { id: "top" };
  const _hoisted_2 = { class: "bar" };
  const _hoisted_3 = {
    href: "#top",
    class: "brand"
  };
  const _hoisted_4 = { "aria-label": "表示と操作" };
  const _hoisted_5 = {
    key: 0,
    href: "#top"
  };
  const _hoisted_6 = ["aria-label"];
  const _hoisted_7 = { class: "welcome" };
  const _hoisted_8 = {
    class: "next",
    href: "#mission-1"
  };
  const _hoisted_9 = {
    class: "chapters",
    "aria-label": "章一覧",
    role: "navigation"
  };
  const _hoisted_10 = ["href"];
  const _hoisted_11 = ["src"];
  const _hoisted_12 = ["id"];
  const _hoisted_13 = { class: "byline" };
  const _hoisted_14 = ["src", "alt"];
  const _hoisted_15 = { class: "intro" };
  const _hoisted_16 = ["id"];
  const _hoisted_17 = ["href", "aria-label"];
  const _hoisted_18 = { key: 0 };
  const _hoisted_19 = { class: "step" };
  const _hoisted_20 = {
    key: 1,
    class: "wiring"
  };
  const _hoisted_21 = ["onClick"];
  const _hoisted_22 = { key: 2 };
  const _hoisted_23 = { scope: "row" };
  const _hoisted_24 = { key: 0 };
  const _hoisted_25 = { class: "check" };
  const _hoisted_26 = ["href"];
  const _hoisted_27 = {
    key: 1,
    href: "#top"
  };
  const _hoisted_28 = ["href"];
  const _hoisted_29 = {
    key: 3,
    class: "next",
    href: "#top"
  };
  const _hoisted_30 = { class: "panel catalog" };
  const _hoisted_31 = { key: 0 };
  const _hoisted_32 = ["href", "aria-current"];
  const _hoisted_33 = ["src"];
  const _hoisted_34 = { class: "panel local" };
  const _hoisted_35 = ["href"];
  const _hoisted_36 = { class: "guide" };
  const _hoisted_37 = { key: 0 };
  const _hoisted_38 = {
    class: "enlarged",
    tabindex: "0"
  };
  const _hoisted_39 = ["src", "alt"];
  const title = "Unreal Engine 5 で作る魔法アクション";
  const _sfc_main = {
    __name: "App",
    setup(__props) {
      const chapter = /* @__PURE__ */ ref(parseRoute(location.hash, lessons));
      const lesson = computed(() => lessons[chapter.value - 1]);
      const groups = {
        1: "ワールドと射撃の準備",
        4: "弾の移動と命中",
        8: "炎と敵の追跡",
        11: "効果音と調整"
      };
      const reduced = matchMedia("(prefers-reduced-motion: reduce)");
      const paused = /* @__PURE__ */ ref(reduced.matches);
      const guide = /* @__PURE__ */ ref();
      const preview = /* @__PURE__ */ ref();
      const expanded = /* @__PURE__ */ ref();
      const content = /* @__PURE__ */ ref();
      const full = /* @__PURE__ */ ref(false);
      const canFull = document.fullscreenEnabled;
      function changeMotion(event2) {
        paused.value = event2.matches;
      }
      function showImage(shot) {
        expanded.value = shot;
        preview.value.showModal();
      }
      function syncFullscreen() {
        full.value = Boolean(document.fullscreenElement);
      }
      async function toggleFullscreen() {
        try {
          if (full.value) await document.exitFullscreen();
          else await document.documentElement.requestFullscreen();
        } catch {
          alert(
            "全画面に切り替えられませんでした。ブラウザの全画面機能をお試しください。"
          );
        }
      }
      async function route() {
        chapter.value = parseRoute(location.hash, lessons);
        guide.value.close();
        preview.value.close();
        await nextTick();
        document.title = (lesson.value?.title ?? title) + "｜ゲーム制作ノート";
        const section = chapter.value && document.getElementById(location.hash.slice(1));
        if (section) section.scrollIntoView();
        else window.scrollTo(0, 0);
        (section || content.value).focus({ preventScroll: true });
      }
      onMounted(() => {
        window.addEventListener("hashchange", route);
        document.addEventListener("fullscreenchange", syncFullscreen);
        reduced.addEventListener("change", changeMotion);
        route();
      });
      onBeforeUnmount(() => {
        window.removeEventListener("hashchange", route);
        document.removeEventListener("fullscreenchange", syncFullscreen);
        reduced.removeEventListener("change", changeMotion);
      });
      return (_ctx, _cache) => {
        return openBlock(), createElementBlock("div", _hoisted_1, [
          createBaseVNode("header", null, [
            createBaseVNode("div", _hoisted_2, [
              createBaseVNode("a", _hoisted_3, [
                createVNode(unref(Box), { size: 30 }),
                _cache[7] || (_cache[7] = createTextVNode("ゲーム制作ノート", -1))
              ]),
              createBaseVNode("nav", _hoisted_4, [
                lesson.value ? (openBlock(), createElementBlock("a", _hoisted_5, [
                  createVNode(unref(List)),
                  _cache[8] || (_cache[8] = createTextVNode("章一覧", -1))
                ])) : createCommentVNode("", true),
                createBaseVNode("button", {
                  onClick: _cache[0] || (_cache[0] = ($event) => guide.value.showModal()),
                  "aria-label": "操作ガイド"
                }, [
                  createVNode(unref(Keyboard)),
                  _cache[9] || (_cache[9] = createBaseVNode("span", null, "操作ガイド", -1))
                ]),
                unref(canFull) ? (openBlock(), createElementBlock("button", {
                  key: 1,
                  class: "full",
                  onClick: toggleFullscreen,
                  "aria-label": full.value ? "全画面を終了" : "全画面表示"
                }, [
                  full.value ? (openBlock(), createBlock(unref(Minimize), { key: 0 })) : (openBlock(), createBlock(unref(Maximize), { key: 1 }))
                ], 8, _hoisted_6)) : createCommentVNode("", true)
              ])
            ])
          ]),
          !lesson.value ? (openBlock(), createElementBlock("main", {
            key: 0,
            ref_key: "content",
            ref: content,
            class: "opening",
            tabindex: "-1"
          }, [
            createBaseVNode("div", _hoisted_7, [
              createBaseVNode("div", null, [
                createBaseVNode("h1", null, toDisplayString(title)),
                _cache[10] || (_cache[10] = createBaseVNode("p", null, " 岩や木を配置したワールドで、追いかけてくる敵を炎の弾で倒すゲームを作ります。 ", -1))
              ]),
              createBaseVNode("a", _hoisted_8, [
                _cache[11] || (_cache[11] = createTextVNode("第1章から始める", -1)),
                createVNode(unref(ArrowRight))
              ])
            ]),
            createBaseVNode("div", _hoisted_9, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(lessons), (item) => {
                return openBlock(), createElementBlock("a", {
                  key: item.id,
                  href: "#mission-" + item.id
                }, [
                  createBaseVNode("img", {
                    src: item.cover,
                    alt: "",
                    width: "1440",
                    height: "600"
                  }, null, 8, _hoisted_11),
                  createBaseVNode("span", null, [
                    createTextVNode("第" + toDisplayString(item.id) + "章", 1),
                    createVNode(unref(ArrowRight), { size: 16 })
                  ]),
                  createBaseVNode("h2", null, toDisplayString(item.title), 1)
                ], 8, _hoisted_10);
              }), 128))
            ])
          ], 512)) : (openBlock(), createElementBlock("main", {
            key: 1,
            id: "mission-" + chapter.value,
            ref_key: "content",
            ref: content,
            tabindex: "-1"
          }, [
            (openBlock(), createElementBlock("article", { key: chapter.value }, [
              createBaseVNode("div", _hoisted_13, [
                createBaseVNode("a", { href: "#top" }, toDisplayString(title)),
                createBaseVNode("span", null, "第" + toDisplayString(chapter.value) + "章", 1)
              ]),
              createBaseVNode("h1", null, toDisplayString(lesson.value.title), 1),
              createBaseVNode("img", {
                class: "cover",
                src: lesson.value.cover,
                alt: lesson.value.coverAlt,
                width: "1440",
                height: "600"
              }, null, 8, _hoisted_14),
              createBaseVNode("p", _hoisted_15, toDisplayString(lesson.value.intro), 1),
              (openBlock(true), createElementBlock(Fragment, null, renderList(lesson.value.sections, (section, i) => {
                return openBlock(), createElementBlock(Fragment, {
                  key: section.heading
                }, [
                  createBaseVNode("section", {
                    id: "mission-" + chapter.value + "-part-" + (i + 1),
                    tabindex: "-1"
                  }, [
                    createBaseVNode("h2", null, [
                      createTextVNode(toDisplayString(section.heading), 1),
                      createBaseVNode("a", {
                        href: "#mission-" + chapter.value + "-part-" + (i + 1),
                        "aria-label": section.heading + "へのリンク"
                      }, [
                        createVNode(unref(LinkHorizontal), { size: 18 })
                      ], 8, _hoisted_17)
                    ]),
                    createBaseVNode("p", null, toDisplayString(section.body), 1),
                    section.steps ? (openBlock(), createElementBlock("ol", _hoisted_18, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(section.steps, (step) => {
                        return openBlock(), createElementBlock("li", {
                          key: step.image
                        }, [
                          createBaseVNode("div", _hoisted_19, [
                            createBaseVNode("p", null, toDisplayString(step.text), 1),
                            createVNode(_sfc_main$1, {
                              shot: step,
                              onExpand: showImage
                            }, null, 8, ["shot"])
                          ])
                        ]);
                      }), 128))
                    ])) : createCommentVNode("", true),
                    section.graph ? (openBlock(), createElementBlock("figure", _hoisted_20, [
                      createBaseVNode("button", {
                        onClick: ($event) => showImage(section)
                      }, [
                        createBaseVNode("span", null, toDisplayString(unref(graphs)[section.graph].owner) + " の配線", 1),
                        createVNode(unref(Expand), { size: 15 }),
                        _cache[12] || (_cache[12] = createTextVNode("拡大 ", -1)),
                        createVNode(Blueprint, {
                          name: section.graph
                        }, null, 8, ["name"])
                      ], 8, _hoisted_21),
                      createBaseVNode("figcaption", null, toDisplayString(unref(graphs)[section.graph].caption), 1)
                    ])) : createCommentVNode("", true),
                    section.rows ? (openBlock(), createElementBlock("table", _hoisted_22, [
                      createBaseVNode("thead", null, [
                        createBaseVNode("tr", null, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(section.rows[0], (head) => {
                            return openBlock(), createElementBlock("th", { key: head }, toDisplayString(head), 1);
                          }), 128))
                        ])
                      ]),
                      createBaseVNode("tbody", null, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(section.rows.slice(1), (row) => {
                          return openBlock(), createElementBlock("tr", {
                            key: row[0]
                          }, [
                            createBaseVNode("th", _hoisted_23, toDisplayString(row[0]), 1),
                            createBaseVNode("td", null, toDisplayString(row[1]), 1)
                          ]);
                        }), 128))
                      ])
                    ])) : createCommentVNode("", true),
                    section.image ? (openBlock(), createBlock(_sfc_main$1, {
                      key: 3,
                      shot: section,
                      onExpand: showImage
                    }, null, 8, ["shot"])) : createCommentVNode("", true)
                  ], 8, _hoisted_16),
                  i === (lesson.value.kind === "world" ? 2 : 0) ? (openBlock(), createElementBlock("figure", _hoisted_24, [
                    createBaseVNode("div", {
                      class: normalizeClass(["animated", { paused: paused.value }])
                    }, [
                      createVNode(MotionPlate, {
                        kind: lesson.value.kind
                      }, null, 8, ["kind"]),
                      createBaseVNode("button", {
                        onClick: _cache[1] || (_cache[1] = ($event) => paused.value = !paused.value),
                        class: "motion"
                      }, [
                        paused.value ? (openBlock(), createBlock(unref(Play), { key: 0 })) : (openBlock(), createBlock(unref(Pause), { key: 1 })),
                        createTextVNode(" " + toDisplayString(paused.value ? "図を再生" : "図を停止"), 1)
                      ])
                    ], 2),
                    createBaseVNode("figcaption", null, toDisplayString(lesson.value.caption), 1)
                  ])) : createCommentVNode("", true)
                ], 64);
              }), 128)),
              createBaseVNode("div", _hoisted_25, [
                createVNode(unref(CircleCheck)),
                createBaseVNode("div", null, [
                  _cache[13] || (_cache[13] = createBaseVNode("strong", null, "動作の確認", -1)),
                  createBaseVNode("p", null, toDisplayString(lesson.value.check), 1)
                ])
              ]),
              createBaseVNode("details", null, [
                createBaseVNode("summary", null, [
                  _cache[14] || (_cache[14] = createTextVNode("想定どおりに動かないときは", -1)),
                  createVNode(unref(ChevronDown))
                ]),
                createBaseVNode("p", null, toDisplayString(lesson.value.help), 1)
              ]),
              createBaseVNode("footer", null, [
                chapter.value > 1 ? (openBlock(), createElementBlock("a", {
                  key: 0,
                  href: "#mission-" + (chapter.value - 1)
                }, [
                  createVNode(unref(ArrowLeft)),
                  _cache[15] || (_cache[15] = createTextVNode("前の章", -1))
                ], 8, _hoisted_26)) : (openBlock(), createElementBlock("a", _hoisted_27, [
                  createVNode(unref(ArrowLeft)),
                  _cache[16] || (_cache[16] = createTextVNode("章一覧", -1))
                ])),
                chapter.value < unref(lessons).length ? (openBlock(), createElementBlock("a", {
                  key: 2,
                  class: "next",
                  href: "#mission-" + (chapter.value + 1)
                }, [
                  createTextVNode("次の章　" + toDisplayString(unref(lessons)[chapter.value].name), 1),
                  createVNode(unref(ArrowRight))
                ], 8, _hoisted_28)) : (openBlock(), createElementBlock("a", _hoisted_29, [
                  _cache[17] || (_cache[17] = createTextVNode("章一覧へ戻る", -1)),
                  createVNode(unref(ArrowRight))
                ]))
              ])
            ])),
            createBaseVNode("aside", null, [
              createBaseVNode("div", _hoisted_30, [
                createBaseVNode("h2", null, [
                  createVNode(unref(BookOpen)),
                  _cache[18] || (_cache[18] = createTextVNode("章一覧", -1))
                ]),
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(lessons), (lessonLink) => {
                  return openBlock(), createElementBlock(Fragment, {
                    key: lessonLink.id
                  }, [
                    groups[lessonLink.id] ? (openBlock(), createElementBlock("h3", _hoisted_31, toDisplayString(groups[lessonLink.id]), 1)) : createCommentVNode("", true),
                    createBaseVNode("a", {
                      href: "#mission-" + lessonLink.id,
                      "aria-current": chapter.value === lessonLink.id ? "page" : void 0
                    }, [
                      createBaseVNode("span", null, toDisplayString(lessonLink.id), 1),
                      createTextVNode(" " + toDisplayString(lessonLink.name) + " ", 1),
                      createBaseVNode("img", {
                        src: lessonLink.cover,
                        alt: "",
                        width: "1440",
                        height: "600"
                      }, null, 8, _hoisted_33)
                    ], 8, _hoisted_32)
                  ], 64);
                }), 128))
              ]),
              createBaseVNode("div", _hoisted_34, [
                createBaseVNode("h2", null, [
                  createVNode(unref(List)),
                  _cache[19] || (_cache[19] = createTextVNode("この記事の目次", -1))
                ]),
                (openBlock(true), createElementBlock(Fragment, null, renderList(lesson.value.sections, (s, i) => {
                  return openBlock(), createElementBlock("a", {
                    key: s.heading,
                    href: "#mission-" + chapter.value + "-part-" + (i + 1)
                  }, toDisplayString(s.heading), 9, _hoisted_35);
                }), 128))
              ])
            ])
          ], 8, _hoisted_12)),
          createBaseVNode("dialog", {
            ref_key: "guide",
            ref: guide,
            onClick: _cache[3] || (_cache[3] = withModifiers(($event) => guide.value.close(), ["self"])),
            "aria-label": "操作ガイド"
          }, [
            createBaseVNode("div", _hoisted_36, [
              createBaseVNode("button", {
                class: "close",
                onClick: _cache[2] || (_cache[2] = ($event) => guide.value.close()),
                "aria-label": "閉じる"
              }, [
                createVNode(unref(X))
              ]),
              _cache[20] || (_cache[20] = createBaseVNode("h2", null, "操作ガイド", -1)),
              _cache[21] || (_cache[21] = createBaseVNode("h3", null, "プレイ中", -1)),
              _cache[22] || (_cache[22] = createBaseVNode("p", null, " ▶ で開始し、画面をクリックします。W・A・S・D で移動し、マウスで視点を変えます。第5章から左クリックで発射します。Esc で編集に戻ります。 ", -1)),
              _cache[23] || (_cache[23] = createBaseVNode("h3", null, "レベルの編集", -1)),
              _cache[24] || (_cache[24] = createBaseVNode("p", null, " W で移動、E で回転、R で拡大縮小に切り替えます。Alt を押しながら矢印をドラッグすると複製できます。Ctrl ＋ Z で取り消し、Ctrl ＋ S で保存します。 ", -1)),
              _cache[25] || (_cache[25] = createBaseVNode("h3", null, "Blueprint の編集", -1)),
              _cache[26] || (_cache[26] = createBaseVNode("p", null, " Ctrl ＋ Space でコンテンツドロワーを開きます。グラフではピンから空白へドラッグしてノード名を検索します。変更後はコンパイルして保存します。 ", -1))
            ])
          ], 512),
          createBaseVNode("dialog", {
            ref_key: "preview",
            ref: preview,
            class: "preview",
            "aria-label": "画面例",
            onClick: _cache[6] || (_cache[6] = withModifiers(($event) => preview.value.close(), ["self"]))
          }, [
            createBaseVNode("button", {
              class: "close",
              "aria-label": "拡大を終了",
              onClick: _cache[4] || (_cache[4] = ($event) => preview.value.close())
            }, [
              createVNode(unref(X))
            ]),
            expanded.value?.graph ? (openBlock(), createElementBlock("figure", _hoisted_37, [
              createBaseVNode("div", _hoisted_38, [
                createVNode(Blueprint, {
                  name: expanded.value.graph
                }, null, 8, ["name"])
              ]),
              createBaseVNode("figcaption", null, toDisplayString(unref(graphs)[expanded.value.graph].caption), 1)
            ])) : expanded.value ? (openBlock(), createElementBlock("figure", {
              key: 1,
              onClick: _cache[5] || (_cache[5] = ($event) => preview.value.close())
            }, [
              createBaseVNode("img", {
                src: expanded.value.image,
                alt: expanded.value.legend
              }, null, 8, _hoisted_39),
              createBaseVNode("figcaption", null, toDisplayString(expanded.value.legend), 1)
            ])) : createCommentVNode("", true)
          ], 512)
        ]);
      };
    }
  };
  createApp(_sfc_main).mount("#app");
})();
