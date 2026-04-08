function pg(e, t) {
    for (var n = 0; n < t.length; n++) {
        const r = t[n];
        if (typeof r != "string" && !Array.isArray(r)) {
            for (const i in r)
                if (i !== "default" && !(i in e)) {
                    const s = Object.getOwnPropertyDescriptor(r, i);
                    s && Object.defineProperty(e, i, s.get ? s : {
                        enumerable: !0,
                        get: () => r[i]
                    })
                }
        }
    }
    return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, {
        value: "Module"
    }))
}
(function() {
    const t = document.createElement("link").relList;
    if (t && t.supports && t.supports("modulepreload"))
        return;
    for (const i of document.querySelectorAll('link[rel="modulepreload"]'))
        r(i);
    new MutationObserver(i => {
        for (const s of i)
            if (s.type === "childList")
                for (const o of s.addedNodes)
                    o.tagName === "LINK" && o.rel === "modulepreload" && r(o)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function n(i) {
        const s = {};
        return i.integrity && (s.integrity = i.integrity),
        i.referrerPolicy && (s.referrerPolicy = i.referrerPolicy),
        i.crossOrigin === "use-credentials" ? s.credentials = "include" : i.crossOrigin === "anonymous" ? s.credentials = "omit" : s.credentials = "same-origin",
        s
    }
    function r(i) {
        if (i.ep)
            return;
        i.ep = !0;
        const s = n(i);
        fetch(i.href, s)
    }
}
)();
function mg(e) {
    return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e
}
var hd = {
    exports: {}
}
  , Ls = {}
  , pd = {
    exports: {}
}
  , V = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var oi = Symbol.for("react.element")
  , gg = Symbol.for("react.portal")
  , vg = Symbol.for("react.fragment")
  , yg = Symbol.for("react.strict_mode")
  , xg = Symbol.for("react.profiler")
  , wg = Symbol.for("react.provider")
  , Sg = Symbol.for("react.context")
  , kg = Symbol.for("react.forward_ref")
  , Pg = Symbol.for("react.suspense")
  , Cg = Symbol.for("react.memo")
  , Tg = Symbol.for("react.lazy")
  , Vu = Symbol.iterator;
function Eg(e) {
    return e === null || typeof e != "object" ? null : (e = Vu && e[Vu] || e["@@iterator"],
    typeof e == "function" ? e : null)
}
var md = {
    isMounted: function() {
        return !1
    },
    enqueueForceUpdate: function() {},
    enqueueReplaceState: function() {},
    enqueueSetState: function() {}
}
  , gd = Object.assign
  , vd = {};
function qn(e, t, n) {
    this.props = e,
    this.context = t,
    this.refs = vd,
    this.updater = n || md
}
qn.prototype.isReactComponent = {};
qn.prototype.setState = function(e, t) {
    if (typeof e != "object" && typeof e != "function" && e != null)
        throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, e, t, "setState")
}
;
qn.prototype.forceUpdate = function(e) {
    this.updater.enqueueForceUpdate(this, e, "forceUpdate")
}
;
function yd() {}
yd.prototype = qn.prototype;
function na(e, t, n) {
    this.props = e,
    this.context = t,
    this.refs = vd,
    this.updater = n || md
}
var ra = na.prototype = new yd;
ra.constructor = na;
gd(ra, qn.prototype);
ra.isPureReactComponent = !0;
var _u = Array.isArray
  , xd = Object.prototype.hasOwnProperty
  , ia = {
    current: null
}
  , wd = {
    key: !0,
    ref: !0,
    __self: !0,
    __source: !0
};
function Sd(e, t, n) {
    var r, i = {}, s = null, o = null;
    if (t != null)
        for (r in t.ref !== void 0 && (o = t.ref),
        t.key !== void 0 && (s = "" + t.key),
        t)
            xd.call(t, r) && !wd.hasOwnProperty(r) && (i[r] = t[r]);
    var l = arguments.length - 2;
    if (l === 1)
        i.children = n;
    else if (1 < l) {
        for (var a = Array(l), u = 0; u < l; u++)
            a[u] = arguments[u + 2];
        i.children = a
    }
    if (e && e.defaultProps)
        for (r in l = e.defaultProps,
        l)
            i[r] === void 0 && (i[r] = l[r]);
    return {
        $$typeof: oi,
        type: e,
        key: s,
        ref: o,
        props: i,
        _owner: ia.current
    }
}
function jg(e, t) {
    return {
        $$typeof: oi,
        type: e.type,
        key: t,
        ref: e.ref,
        props: e.props,
        _owner: e._owner
    }
}
function sa(e) {
    return typeof e == "object" && e !== null && e.$$typeof === oi
}
function Ng(e) {
    var t = {
        "=": "=0",
        ":": "=2"
    };
    return "$" + e.replace(/[=:]/g, function(n) {
        return t[n]
    })
}
var zu = /\/+/g;
function ro(e, t) {
    return typeof e == "object" && e !== null && e.key != null ? Ng("" + e.key) : t.toString(36)
}
function Bi(e, t, n, r, i) {
    var s = typeof e;
    (s === "undefined" || s === "boolean") && (e = null);
    var o = !1;
    if (e === null)
        o = !0;
    else
        switch (s) {
        case "string":
        case "number":
            o = !0;
            break;
        case "object":
            switch (e.$$typeof) {
            case oi:
            case gg:
                o = !0
            }
        }
    if (o)
        return o = e,
        i = i(o),
        e = r === "" ? "." + ro(o, 0) : r,
        _u(i) ? (n = "",
        e != null && (n = e.replace(zu, "$&/") + "/"),
        Bi(i, t, n, "", function(u) {
            return u
        })) : i != null && (sa(i) && (i = jg(i, n + (!i.key || o && o.key === i.key ? "" : ("" + i.key).replace(zu, "$&/") + "/") + e)),
        t.push(i)),
        1;
    if (o = 0,
    r = r === "" ? "." : r + ":",
    _u(e))
        for (var l = 0; l < e.length; l++) {
            s = e[l];
            var a = r + ro(s, l);
            o += Bi(s, t, n, a, i)
        }
    else if (a = Eg(e),
    typeof a == "function")
        for (e = a.call(e),
        l = 0; !(s = e.next()).done; )
            s = s.value,
            a = r + ro(s, l++),
            o += Bi(s, t, n, a, i);
    else if (s === "object")
        throw t = String(e),
        Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
    return o
}
function wi(e, t, n) {
    if (e == null)
        return e;
    var r = []
      , i = 0;
    return Bi(e, r, "", "", function(s) {
        return t.call(n, s, i++)
    }),
    r
}
function Dg(e) {
    if (e._status === -1) {
        var t = e._result;
        t = t(),
        t.then(function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 1,
            e._result = n)
        }, function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 2,
            e._result = n)
        }),
        e._status === -1 && (e._status = 0,
        e._result = t)
    }
    if (e._status === 1)
        return e._result.default;
    throw e._result
}
var we = {
    current: null
}
  , Ui = {
    transition: null
}
  , Ag = {
    ReactCurrentDispatcher: we,
    ReactCurrentBatchConfig: Ui,
    ReactCurrentOwner: ia
};
function kd() {
    throw Error("act(...) is not supported in production builds of React.")
}
V.Children = {
    map: wi,
    forEach: function(e, t, n) {
        wi(e, function() {
            t.apply(this, arguments)
        }, n)
    },
    count: function(e) {
        var t = 0;
        return wi(e, function() {
            t++
        }),
        t
    },
    toArray: function(e) {
        return wi(e, function(t) {
            return t
        }) || []
    },
    only: function(e) {
        if (!sa(e))
            throw Error("React.Children.only expected to receive a single React element child.");
        return e
    }
};
V.Component = qn;
V.Fragment = vg;
V.Profiler = xg;
V.PureComponent = na;
V.StrictMode = yg;
V.Suspense = Pg;
V.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Ag;
V.act = kd;
V.cloneElement = function(e, t, n) {
    if (e == null)
        throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
    var r = gd({}, e.props)
      , i = e.key
      , s = e.ref
      , o = e._owner;
    if (t != null) {
        if (t.ref !== void 0 && (s = t.ref,
        o = ia.current),
        t.key !== void 0 && (i = "" + t.key),
        e.type && e.type.defaultProps)
            var l = e.type.defaultProps;
        for (a in t)
            xd.call(t, a) && !wd.hasOwnProperty(a) && (r[a] = t[a] === void 0 && l !== void 0 ? l[a] : t[a])
    }
    var a = arguments.length - 2;
    if (a === 1)
        r.children = n;
    else if (1 < a) {
        l = Array(a);
        for (var u = 0; u < a; u++)
            l[u] = arguments[u + 2];
        r.children = l
    }
    return {
        $$typeof: oi,
        type: e.type,
        key: i,
        ref: s,
        props: r,
        _owner: o
    }
}
;
V.createContext = function(e) {
    return e = {
        $$typeof: Sg,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null,
        _defaultValue: null,
        _globalName: null
    },
    e.Provider = {
        $$typeof: wg,
        _context: e
    },
    e.Consumer = e
}
;
V.createElement = Sd;
V.createFactory = function(e) {
    var t = Sd.bind(null, e);
    return t.type = e,
    t
}
;
V.createRef = function() {
    return {
        current: null
    }
}
;
V.forwardRef = function(e) {
    return {
        $$typeof: kg,
        render: e
    }
}
;
V.isValidElement = sa;
V.lazy = function(e) {
    return {
        $$typeof: Tg,
        _payload: {
            _status: -1,
            _result: e
        },
        _init: Dg
    }
}
;
V.memo = function(e, t) {
    return {
        $$typeof: Cg,
        type: e,
        compare: t === void 0 ? null : t
    }
}
;
V.startTransition = function(e) {
    var t = Ui.transition;
    Ui.transition = {};
    try {
        e()
    } finally {
        Ui.transition = t
    }
}
;
V.unstable_act = kd;
V.useCallback = function(e, t) {
    return we.current.useCallback(e, t)
}
;
V.useContext = function(e) {
    return we.current.useContext(e)
}
;
V.useDebugValue = function() {}
;
V.useDeferredValue = function(e) {
    return we.current.useDeferredValue(e)
}
;
V.useEffect = function(e, t) {
    return we.current.useEffect(e, t)
}
;
V.useId = function() {
    return we.current.useId()
}
;
V.useImperativeHandle = function(e, t, n) {
    return we.current.useImperativeHandle(e, t, n)
}
;
V.useInsertionEffect = function(e, t) {
    return we.current.useInsertionEffect(e, t)
}
;
V.useLayoutEffect = function(e, t) {
    return we.current.useLayoutEffect(e, t)
}
;
V.useMemo = function(e, t) {
    return we.current.useMemo(e, t)
}
;
V.useReducer = function(e, t, n) {
    return we.current.useReducer(e, t, n)
}
;
V.useRef = function(e) {
    return we.current.useRef(e)
}
;
V.useState = function(e) {
    return we.current.useState(e)
}
;
V.useSyncExternalStore = function(e, t, n) {
    return we.current.useSyncExternalStore(e, t, n)
}
;
V.useTransition = function() {
    return we.current.useTransition()
}
;
V.version = "18.3.1";
pd.exports = V;
var P = pd.exports;
const Pd = mg(P)
  , Rg = pg({
    __proto__: null,
    default: Pd
}, [P]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Mg = P
  , Lg = Symbol.for("react.element")
  , Vg = Symbol.for("react.fragment")
  , _g = Object.prototype.hasOwnProperty
  , zg = Mg.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner
  , Ig = {
    key: !0,
    ref: !0,
    __self: !0,
    __source: !0
};
function Cd(e, t, n) {
    var r, i = {}, s = null, o = null;
    n !== void 0 && (s = "" + n),
    t.key !== void 0 && (s = "" + t.key),
    t.ref !== void 0 && (o = t.ref);
    for (r in t)
        _g.call(t, r) && !Ig.hasOwnProperty(r) && (i[r] = t[r]);
    if (e && e.defaultProps)
        for (r in t = e.defaultProps,
        t)
            i[r] === void 0 && (i[r] = t[r]);
    return {
        $$typeof: Lg,
        type: e,
        key: s,
        ref: o,
        props: i,
        _owner: zg.current
    }
}
Ls.Fragment = Vg;
Ls.jsx = Cd;
Ls.jsxs = Cd;
hd.exports = Ls;
var m = hd.exports
  , Wo = {}
  , Td = {
    exports: {}
}
  , Ve = {}
  , Ed = {
    exports: {}
}
  , jd = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(e) {
    function t(N, M) {
        var L = N.length;
        N.push(M);
        e: for (; 0 < L; ) {
            var X = L - 1 >>> 1
              , se = N[X];
            if (0 < i(se, M))
                N[X] = M,
                N[L] = se,
                L = X;
            else
                break e
        }
    }
    function n(N) {
        return N.length === 0 ? null : N[0]
    }
    function r(N) {
        if (N.length === 0)
            return null;
        var M = N[0]
          , L = N.pop();
        if (L !== M) {
            N[0] = L;
            e: for (var X = 0, se = N.length, yi = se >>> 1; X < yi; ) {
                var Qt = 2 * (X + 1) - 1
                  , no = N[Qt]
                  , Yt = Qt + 1
                  , xi = N[Yt];
                if (0 > i(no, L))
                    Yt < se && 0 > i(xi, no) ? (N[X] = xi,
                    N[Yt] = L,
                    X = Yt) : (N[X] = no,
                    N[Qt] = L,
                    X = Qt);
                else if (Yt < se && 0 > i(xi, L))
                    N[X] = xi,
                    N[Yt] = L,
                    X = Yt;
                else
                    break e
            }
        }
        return M
    }
    function i(N, M) {
        var L = N.sortIndex - M.sortIndex;
        return L !== 0 ? L : N.id - M.id
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
        var s = performance;
        e.unstable_now = function() {
            return s.now()
        }
    } else {
        var o = Date
          , l = o.now();
        e.unstable_now = function() {
            return o.now() - l
        }
    }
    var a = []
      , u = []
      , c = 1
      , f = null
      , d = 3
      , v = !1
      , y = !1
      , x = !1
      , S = typeof setTimeout == "function" ? setTimeout : null
      , p = typeof clearTimeout == "function" ? clearTimeout : null
      , h = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function g(N) {
        for (var M = n(u); M !== null; ) {
            if (M.callback === null)
                r(u);
            else if (M.startTime <= N)
                r(u),
                M.sortIndex = M.expirationTime,
                t(a, M);
            else
                break;
            M = n(u)
        }
    }
    function w(N) {
        if (x = !1,
        g(N),
        !y)
            if (n(a) !== null)
                y = !0,
                vi(k);
            else {
                var M = n(u);
                M !== null && te(w, M.startTime - N)
            }
    }
    function k(N, M) {
        y = !1,
        x && (x = !1,
        p(T),
        T = -1),
        v = !0;
        var L = d;
        try {
            for (g(M),
            f = n(a); f !== null && (!(f.expirationTime > M) || N && !ie()); ) {
                var X = f.callback;
                if (typeof X == "function") {
                    f.callback = null,
                    d = f.priorityLevel;
                    var se = X(f.expirationTime <= M);
                    M = e.unstable_now(),
                    typeof se == "function" ? f.callback = se : f === n(a) && r(a),
                    g(M)
                } else
                    r(a);
                f = n(a)
            }
            if (f !== null)
                var yi = !0;
            else {
                var Qt = n(u);
                Qt !== null && te(w, Qt.startTime - M),
                yi = !1
            }
            return yi
        } finally {
            f = null,
            d = L,
            v = !1
        }
    }
    var E = !1
      , j = null
      , T = -1
      , _ = 5
      , R = -1;
    function ie() {
        return !(e.unstable_now() - R < _)
    }
    function yt() {
        if (j !== null) {
            var N = e.unstable_now();
            R = N;
            var M = !0;
            try {
                M = j(!0, N)
            } finally {
                M ? Gt() : (E = !1,
                j = null)
            }
        } else
            E = !1
    }
    var Gt;
    if (typeof h == "function")
        Gt = function() {
            h(yt)
        }
        ;
    else if (typeof MessageChannel < "u") {
        var ir = new MessageChannel
          , Lu = ir.port2;
        ir.port1.onmessage = yt,
        Gt = function() {
            Lu.postMessage(null)
        }
    } else
        Gt = function() {
            S(yt, 0)
        }
        ;
    function vi(N) {
        j = N,
        E || (E = !0,
        Gt())
    }
    function te(N, M) {
        T = S(function() {
            N(e.unstable_now())
        }, M)
    }
    e.unstable_IdlePriority = 5,
    e.unstable_ImmediatePriority = 1,
    e.unstable_LowPriority = 4,
    e.unstable_NormalPriority = 3,
    e.unstable_Profiling = null,
    e.unstable_UserBlockingPriority = 2,
    e.unstable_cancelCallback = function(N) {
        N.callback = null
    }
    ,
    e.unstable_continueExecution = function() {
        y || v || (y = !0,
        vi(k))
    }
    ,
    e.unstable_forceFrameRate = function(N) {
        0 > N || 125 < N ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : _ = 0 < N ? Math.floor(1e3 / N) : 5
    }
    ,
    e.unstable_getCurrentPriorityLevel = function() {
        return d
    }
    ,
    e.unstable_getFirstCallbackNode = function() {
        return n(a)
    }
    ,
    e.unstable_next = function(N) {
        switch (d) {
        case 1:
        case 2:
        case 3:
            var M = 3;
            break;
        default:
            M = d
        }
        var L = d;
        d = M;
        try {
            return N()
        } finally {
            d = L
        }
    }
    ,
    e.unstable_pauseExecution = function() {}
    ,
    e.unstable_requestPaint = function() {}
    ,
    e.unstable_runWithPriority = function(N, M) {
        switch (N) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
            break;
        default:
            N = 3
        }
        var L = d;
        d = N;
        try {
            return M()
        } finally {
            d = L
        }
    }
    ,
    e.unstable_scheduleCallback = function(N, M, L) {
        var X = e.unstable_now();
        switch (typeof L == "object" && L !== null ? (L = L.delay,
        L = typeof L == "number" && 0 < L ? X + L : X) : L = X,
        N) {
        case 1:
            var se = -1;
            break;
        case 2:
            se = 250;
            break;
        case 5:
            se = 1073741823;
            break;
        case 4:
            se = 1e4;
            break;
        default:
            se = 5e3
        }
        return se = L + se,
        N = {
            id: c++,
            callback: M,
            priorityLevel: N,
            startTime: L,
            expirationTime: se,
            sortIndex: -1
        },
        L > X ? (N.sortIndex = L,
        t(u, N),
        n(a) === null && N === n(u) && (x ? (p(T),
        T = -1) : x = !0,
        te(w, L - X))) : (N.sortIndex = se,
        t(a, N),
        y || v || (y = !0,
        vi(k))),
        N
    }
    ,
    e.unstable_shouldYield = ie,
    e.unstable_wrapCallback = function(N) {
        var M = d;
        return function() {
            var L = d;
            d = M;
            try {
                return N.apply(this, arguments)
            } finally {
                d = L
            }
        }
    }
}
)(jd);
Ed.exports = jd;
var Og = Ed.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Fg = P
  , Me = Og;
function C(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
}
var Nd = new Set
  , _r = {};
function pn(e, t) {
    bn(e, t),
    bn(e + "Capture", t)
}
function bn(e, t) {
    for (_r[e] = t,
    e = 0; e < t.length; e++)
        Nd.add(t[e])
}
var dt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")
  , Ho = Object.prototype.hasOwnProperty
  , Bg = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/
  , Iu = {}
  , Ou = {};
function Ug(e) {
    return Ho.call(Ou, e) ? !0 : Ho.call(Iu, e) ? !1 : Bg.test(e) ? Ou[e] = !0 : (Iu[e] = !0,
    !1)
}
function bg(e, t, n, r) {
    if (n !== null && n.type === 0)
        return !1;
    switch (typeof t) {
    case "function":
    case "symbol":
        return !0;
    case "boolean":
        return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5),
        e !== "data-" && e !== "aria-");
    default:
        return !1
    }
}
function $g(e, t, n, r) {
    if (t === null || typeof t > "u" || bg(e, t, n, r))
        return !0;
    if (r)
        return !1;
    if (n !== null)
        switch (n.type) {
        case 3:
            return !t;
        case 4:
            return t === !1;
        case 5:
            return isNaN(t);
        case 6:
            return isNaN(t) || 1 > t
        }
    return !1
}
function Se(e, t, n, r, i, s, o) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4,
    this.attributeName = r,
    this.attributeNamespace = i,
    this.mustUseProperty = n,
    this.propertyName = e,
    this.type = t,
    this.sanitizeURL = s,
    this.removeEmptyString = o
}
var fe = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    fe[e] = new Se(e,0,!1,e,null,!1,!1)
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    fe[t] = new Se(t,1,!1,e[1],null,!1,!1)
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    fe[e] = new Se(e,2,!1,e.toLowerCase(),null,!1,!1)
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    fe[e] = new Se(e,2,!1,e,null,!1,!1)
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    fe[e] = new Se(e,3,!1,e.toLowerCase(),null,!1,!1)
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
    fe[e] = new Se(e,3,!0,e,null,!1,!1)
});
["capture", "download"].forEach(function(e) {
    fe[e] = new Se(e,4,!1,e,null,!1,!1)
});
["cols", "rows", "size", "span"].forEach(function(e) {
    fe[e] = new Se(e,6,!1,e,null,!1,!1)
});
["rowSpan", "start"].forEach(function(e) {
    fe[e] = new Se(e,5,!1,e.toLowerCase(),null,!1,!1)
});
var oa = /[\-:]([a-z])/g;
function la(e) {
    return e[1].toUpperCase()
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(oa, la);
    fe[t] = new Se(t,1,!1,e,null,!1,!1)
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(oa, la);
    fe[t] = new Se(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(oa, la);
    fe[t] = new Se(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)
});
["tabIndex", "crossOrigin"].forEach(function(e) {
    fe[e] = new Se(e,1,!1,e.toLowerCase(),null,!1,!1)
});
fe.xlinkHref = new Se("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);
["src", "href", "action", "formAction"].forEach(function(e) {
    fe[e] = new Se(e,1,!1,e.toLowerCase(),null,!0,!0)
});
function aa(e, t, n, r) {
    var i = fe.hasOwnProperty(t) ? fe[t] : null;
    (i !== null ? i.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && ($g(t, n, i, r) && (n = null),
    r || i === null ? Ug(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : i.mustUseProperty ? e[i.propertyName] = n === null ? i.type === 3 ? !1 : "" : n : (t = i.attributeName,
    r = i.attributeNamespace,
    n === null ? e.removeAttribute(t) : (i = i.type,
    n = i === 3 || i === 4 && n === !0 ? "" : "" + n,
    r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))))
}
var vt = Fg.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED
  , Si = Symbol.for("react.element")
  , xn = Symbol.for("react.portal")
  , wn = Symbol.for("react.fragment")
  , ua = Symbol.for("react.strict_mode")
  , Ko = Symbol.for("react.profiler")
  , Dd = Symbol.for("react.provider")
  , Ad = Symbol.for("react.context")
  , ca = Symbol.for("react.forward_ref")
  , Go = Symbol.for("react.suspense")
  , Qo = Symbol.for("react.suspense_list")
  , fa = Symbol.for("react.memo")
  , St = Symbol.for("react.lazy")
  , Rd = Symbol.for("react.offscreen")
  , Fu = Symbol.iterator;
function sr(e) {
    return e === null || typeof e != "object" ? null : (e = Fu && e[Fu] || e["@@iterator"],
    typeof e == "function" ? e : null)
}
var G = Object.assign, io;
function pr(e) {
    if (io === void 0)
        try {
            throw Error()
        } catch (n) {
            var t = n.stack.trim().match(/\n( *(at )?)/);
            io = t && t[1] || ""
        }
    return `
` + io + e
}
var so = !1;
function oo(e, t) {
    if (!e || so)
        return "";
    so = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
        if (t)
            if (t = function() {
                throw Error()
            }
            ,
            Object.defineProperty(t.prototype, "props", {
                set: function() {
                    throw Error()
                }
            }),
            typeof Reflect == "object" && Reflect.construct) {
                try {
                    Reflect.construct(t, [])
                } catch (u) {
                    var r = u
                }
                Reflect.construct(e, [], t)
            } else {
                try {
                    t.call()
                } catch (u) {
                    r = u
                }
                e.call(t.prototype)
            }
        else {
            try {
                throw Error()
            } catch (u) {
                r = u
            }
            e()
        }
    } catch (u) {
        if (u && r && typeof u.stack == "string") {
            for (var i = u.stack.split(`
`), s = r.stack.split(`
`), o = i.length - 1, l = s.length - 1; 1 <= o && 0 <= l && i[o] !== s[l]; )
                l--;
            for (; 1 <= o && 0 <= l; o--,
            l--)
                if (i[o] !== s[l]) {
                    if (o !== 1 || l !== 1)
                        do
                            if (o--,
                            l--,
                            0 > l || i[o] !== s[l]) {
                                var a = `
` + i[o].replace(" at new ", " at ");
                                return e.displayName && a.includes("<anonymous>") && (a = a.replace("<anonymous>", e.displayName)),
                                a
                            }
                        while (1 <= o && 0 <= l);
                    break
                }
        }
    } finally {
        so = !1,
        Error.prepareStackTrace = n
    }
    return (e = e ? e.displayName || e.name : "") ? pr(e) : ""
}
function Wg(e) {
    switch (e.tag) {
    case 5:
        return pr(e.type);
    case 16:
        return pr("Lazy");
    case 13:
        return pr("Suspense");
    case 19:
        return pr("SuspenseList");
    case 0:
    case 2:
    case 15:
        return e = oo(e.type, !1),
        e;
    case 11:
        return e = oo(e.type.render, !1),
        e;
    case 1:
        return e = oo(e.type, !0),
        e;
    default:
        return ""
    }
}
function Yo(e) {
    if (e == null)
        return null;
    if (typeof e == "function")
        return e.displayName || e.name || null;
    if (typeof e == "string")
        return e;
    switch (e) {
    case wn:
        return "Fragment";
    case xn:
        return "Portal";
    case Ko:
        return "Profiler";
    case ua:
        return "StrictMode";
    case Go:
        return "Suspense";
    case Qo:
        return "SuspenseList"
    }
    if (typeof e == "object")
        switch (e.$$typeof) {
        case Ad:
            return (e.displayName || "Context") + ".Consumer";
        case Dd:
            return (e._context.displayName || "Context") + ".Provider";
        case ca:
            var t = e.render;
            return e = e.displayName,
            e || (e = t.displayName || t.name || "",
            e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"),
            e;
        case fa:
            return t = e.displayName || null,
            t !== null ? t : Yo(e.type) || "Memo";
        case St:
            t = e._payload,
            e = e._init;
            try {
                return Yo(e(t))
            } catch {}
        }
    return null
}
function Hg(e) {
    var t = e.type;
    switch (e.tag) {
    case 24:
        return "Cache";
    case 9:
        return (t.displayName || "Context") + ".Consumer";
    case 10:
        return (t._context.displayName || "Context") + ".Provider";
    case 18:
        return "DehydratedFragment";
    case 11:
        return e = t.render,
        e = e.displayName || e.name || "",
        t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
    case 7:
        return "Fragment";
    case 5:
        return t;
    case 4:
        return "Portal";
    case 3:
        return "Root";
    case 6:
        return "Text";
    case 16:
        return Yo(t);
    case 8:
        return t === ua ? "StrictMode" : "Mode";
    case 22:
        return "Offscreen";
    case 12:
        return "Profiler";
    case 21:
        return "Scope";
    case 13:
        return "Suspense";
    case 19:
        return "SuspenseList";
    case 25:
        return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
        if (typeof t == "function")
            return t.displayName || t.name || null;
        if (typeof t == "string")
            return t
    }
    return null
}
function Ot(e) {
    switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
        return e;
    case "object":
        return e;
    default:
        return ""
    }
}
function Md(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
}
function Kg(e) {
    var t = Md(e) ? "checked" : "value"
      , n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t)
      , r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
        var i = n.get
          , s = n.set;
        return Object.defineProperty(e, t, {
            configurable: !0,
            get: function() {
                return i.call(this)
            },
            set: function(o) {
                r = "" + o,
                s.call(this, o)
            }
        }),
        Object.defineProperty(e, t, {
            enumerable: n.enumerable
        }),
        {
            getValue: function() {
                return r
            },
            setValue: function(o) {
                r = "" + o
            },
            stopTracking: function() {
                e._valueTracker = null,
                delete e[t]
            }
        }
    }
}
function ki(e) {
    e._valueTracker || (e._valueTracker = Kg(e))
}
function Ld(e) {
    if (!e)
        return !1;
    var t = e._valueTracker;
    if (!t)
        return !0;
    var n = t.getValue()
      , r = "";
    return e && (r = Md(e) ? e.checked ? "true" : "false" : e.value),
    e = r,
    e !== n ? (t.setValue(e),
    !0) : !1
}
function ts(e) {
    if (e = e || (typeof document < "u" ? document : void 0),
    typeof e > "u")
        return null;
    try {
        return e.activeElement || e.body
    } catch {
        return e.body
    }
}
function Xo(e, t) {
    var n = t.checked;
    return G({}, t, {
        defaultChecked: void 0,
        defaultValue: void 0,
        value: void 0,
        checked: n ?? e._wrapperState.initialChecked
    })
}
function Bu(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue
      , r = t.checked != null ? t.checked : t.defaultChecked;
    n = Ot(t.value != null ? t.value : n),
    e._wrapperState = {
        initialChecked: r,
        initialValue: n,
        controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null
    }
}
function Vd(e, t) {
    t = t.checked,
    t != null && aa(e, "checked", t, !1)
}
function Zo(e, t) {
    Vd(e, t);
    var n = Ot(t.value)
      , r = t.type;
    if (n != null)
        r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
        e.removeAttribute("value");
        return
    }
    t.hasOwnProperty("value") ? qo(e, t.type, n) : t.hasOwnProperty("defaultValue") && qo(e, t.type, Ot(t.defaultValue)),
    t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked)
}
function Uu(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
        var r = t.type;
        if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null))
            return;
        t = "" + e._wrapperState.initialValue,
        n || t === e.value || (e.value = t),
        e.defaultValue = t
    }
    n = e.name,
    n !== "" && (e.name = ""),
    e.defaultChecked = !!e._wrapperState.initialChecked,
    n !== "" && (e.name = n)
}
function qo(e, t, n) {
    (t !== "number" || ts(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n))
}
var mr = Array.isArray;
function zn(e, t, n, r) {
    if (e = e.options,
    t) {
        t = {};
        for (var i = 0; i < n.length; i++)
            t["$" + n[i]] = !0;
        for (n = 0; n < e.length; n++)
            i = t.hasOwnProperty("$" + e[n].value),
            e[n].selected !== i && (e[n].selected = i),
            i && r && (e[n].defaultSelected = !0)
    } else {
        for (n = "" + Ot(n),
        t = null,
        i = 0; i < e.length; i++) {
            if (e[i].value === n) {
                e[i].selected = !0,
                r && (e[i].defaultSelected = !0);
                return
            }
            t !== null || e[i].disabled || (t = e[i])
        }
        t !== null && (t.selected = !0)
    }
}
function Jo(e, t) {
    if (t.dangerouslySetInnerHTML != null)
        throw Error(C(91));
    return G({}, t, {
        value: void 0,
        defaultValue: void 0,
        children: "" + e._wrapperState.initialValue
    })
}
function bu(e, t) {
    var n = t.value;
    if (n == null) {
        if (n = t.children,
        t = t.defaultValue,
        n != null) {
            if (t != null)
                throw Error(C(92));
            if (mr(n)) {
                if (1 < n.length)
                    throw Error(C(93));
                n = n[0]
            }
            t = n
        }
        t == null && (t = ""),
        n = t
    }
    e._wrapperState = {
        initialValue: Ot(n)
    }
}
function _d(e, t) {
    var n = Ot(t.value)
      , r = Ot(t.defaultValue);
    n != null && (n = "" + n,
    n !== e.value && (e.value = n),
    t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
    r != null && (e.defaultValue = "" + r)
}
function $u(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t)
}
function zd(e) {
    switch (e) {
    case "svg":
        return "http://www.w3.org/2000/svg";
    case "math":
        return "http://www.w3.org/1998/Math/MathML";
    default:
        return "http://www.w3.org/1999/xhtml"
    }
}
function el(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? zd(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e
}
var Pi, Id = function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, i) {
        MSApp.execUnsafeLocalFunction(function() {
            return e(t, n, r, i)
        })
    }
    : e
}(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML"in e)
        e.innerHTML = t;
    else {
        for (Pi = Pi || document.createElement("div"),
        Pi.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
        t = Pi.firstChild; e.firstChild; )
            e.removeChild(e.firstChild);
        for (; t.firstChild; )
            e.appendChild(t.firstChild)
    }
});
function zr(e, t) {
    if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
            n.nodeValue = t;
            return
        }
    }
    e.textContent = t
}
var kr = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
}
  , Gg = ["Webkit", "ms", "Moz", "O"];
Object.keys(kr).forEach(function(e) {
    Gg.forEach(function(t) {
        t = t + e.charAt(0).toUpperCase() + e.substring(1),
        kr[t] = kr[e]
    })
});
function Od(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || kr.hasOwnProperty(e) && kr[e] ? ("" + t).trim() : t + "px"
}
function Fd(e, t) {
    e = e.style;
    for (var n in t)
        if (t.hasOwnProperty(n)) {
            var r = n.indexOf("--") === 0
              , i = Od(n, t[n], r);
            n === "float" && (n = "cssFloat"),
            r ? e.setProperty(n, i) : e[n] = i
        }
}
var Qg = G({
    menuitem: !0
}, {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0
});
function tl(e, t) {
    if (t) {
        if (Qg[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
            throw Error(C(137, e));
        if (t.dangerouslySetInnerHTML != null) {
            if (t.children != null)
                throw Error(C(60));
            if (typeof t.dangerouslySetInnerHTML != "object" || !("__html"in t.dangerouslySetInnerHTML))
                throw Error(C(61))
        }
        if (t.style != null && typeof t.style != "object")
            throw Error(C(62))
    }
}
function nl(e, t) {
    if (e.indexOf("-") === -1)
        return typeof t.is == "string";
    switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
        return !1;
    default:
        return !0
    }
}
var rl = null;
function da(e) {
    return e = e.target || e.srcElement || window,
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
}
var il = null
  , In = null
  , On = null;
function Wu(e) {
    if (e = ui(e)) {
        if (typeof il != "function")
            throw Error(C(280));
        var t = e.stateNode;
        t && (t = Os(t),
        il(e.stateNode, e.type, t))
    }
}
function Bd(e) {
    In ? On ? On.push(e) : On = [e] : In = e
}
function Ud() {
    if (In) {
        var e = In
          , t = On;
        if (On = In = null,
        Wu(e),
        t)
            for (e = 0; e < t.length; e++)
                Wu(t[e])
    }
}
function bd(e, t) {
    return e(t)
}
function $d() {}
var lo = !1;
function Wd(e, t, n) {
    if (lo)
        return e(t, n);
    lo = !0;
    try {
        return bd(e, t, n)
    } finally {
        lo = !1,
        (In !== null || On !== null) && ($d(),
        Ud())
    }
}
function Ir(e, t) {
    var n = e.stateNode;
    if (n === null)
        return null;
    var r = Os(n);
    if (r === null)
        return null;
    n = r[t];
    e: switch (t) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
        (r = !r.disabled) || (e = e.type,
        r = !(e === "button" || e === "input" || e === "select" || e === "textarea")),
        e = !r;
        break e;
    default:
        e = !1
    }
    if (e)
        return null;
    if (n && typeof n != "function")
        throw Error(C(231, t, typeof n));
    return n
}
var sl = !1;
if (dt)
    try {
        var or = {};
        Object.defineProperty(or, "passive", {
            get: function() {
                sl = !0
            }
        }),
        window.addEventListener("test", or, or),
        window.removeEventListener("test", or, or)
    } catch {
        sl = !1
    }
function Yg(e, t, n, r, i, s, o, l, a) {
    var u = Array.prototype.slice.call(arguments, 3);
    try {
        t.apply(n, u)
    } catch (c) {
        this.onError(c)
    }
}
var Pr = !1
  , ns = null
  , rs = !1
  , ol = null
  , Xg = {
    onError: function(e) {
        Pr = !0,
        ns = e
    }
};
function Zg(e, t, n, r, i, s, o, l, a) {
    Pr = !1,
    ns = null,
    Yg.apply(Xg, arguments)
}
function qg(e, t, n, r, i, s, o, l, a) {
    if (Zg.apply(this, arguments),
    Pr) {
        if (Pr) {
            var u = ns;
            Pr = !1,
            ns = null
        } else
            throw Error(C(198));
        rs || (rs = !0,
        ol = u)
    }
}
function mn(e) {
    var t = e
      , n = e;
    if (e.alternate)
        for (; t.return; )
            t = t.return;
    else {
        e = t;
        do
            t = e,
            t.flags & 4098 && (n = t.return),
            e = t.return;
        while (e)
    }
    return t.tag === 3 ? n : null
}
function Hd(e) {
    if (e.tag === 13) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate,
        e !== null && (t = e.memoizedState)),
        t !== null)
            return t.dehydrated
    }
    return null
}
function Hu(e) {
    if (mn(e) !== e)
        throw Error(C(188))
}
function Jg(e) {
    var t = e.alternate;
    if (!t) {
        if (t = mn(e),
        t === null)
            throw Error(C(188));
        return t !== e ? null : e
    }
    for (var n = e, r = t; ; ) {
        var i = n.return;
        if (i === null)
            break;
        var s = i.alternate;
        if (s === null) {
            if (r = i.return,
            r !== null) {
                n = r;
                continue
            }
            break
        }
        if (i.child === s.child) {
            for (s = i.child; s; ) {
                if (s === n)
                    return Hu(i),
                    e;
                if (s === r)
                    return Hu(i),
                    t;
                s = s.sibling
            }
            throw Error(C(188))
        }
        if (n.return !== r.return)
            n = i,
            r = s;
        else {
            for (var o = !1, l = i.child; l; ) {
                if (l === n) {
                    o = !0,
                    n = i,
                    r = s;
                    break
                }
                if (l === r) {
                    o = !0,
                    r = i,
                    n = s;
                    break
                }
                l = l.sibling
            }
            if (!o) {
                for (l = s.child; l; ) {
                    if (l === n) {
                        o = !0,
                        n = s,
                        r = i;
                        break
                    }
                    if (l === r) {
                        o = !0,
                        r = s,
                        n = i;
                        break
                    }
                    l = l.sibling
                }
                if (!o)
                    throw Error(C(189))
            }
        }
        if (n.alternate !== r)
            throw Error(C(190))
    }
    if (n.tag !== 3)
        throw Error(C(188));
    return n.stateNode.current === n ? e : t
}
function Kd(e) {
    return e = Jg(e),
    e !== null ? Gd(e) : null
}
function Gd(e) {
    if (e.tag === 5 || e.tag === 6)
        return e;
    for (e = e.child; e !== null; ) {
        var t = Gd(e);
        if (t !== null)
            return t;
        e = e.sibling
    }
    return null
}
var Qd = Me.unstable_scheduleCallback
  , Ku = Me.unstable_cancelCallback
  , ev = Me.unstable_shouldYield
  , tv = Me.unstable_requestPaint
  , q = Me.unstable_now
  , nv = Me.unstable_getCurrentPriorityLevel
  , ha = Me.unstable_ImmediatePriority
  , Yd = Me.unstable_UserBlockingPriority
  , is = Me.unstable_NormalPriority
  , rv = Me.unstable_LowPriority
  , Xd = Me.unstable_IdlePriority
  , Vs = null
  , tt = null;
function iv(e) {
    if (tt && typeof tt.onCommitFiberRoot == "function")
        try {
            tt.onCommitFiberRoot(Vs, e, void 0, (e.current.flags & 128) === 128)
        } catch {}
}
var Ye = Math.clz32 ? Math.clz32 : lv
  , sv = Math.log
  , ov = Math.LN2;
function lv(e) {
    return e >>>= 0,
    e === 0 ? 32 : 31 - (sv(e) / ov | 0) | 0
}
var Ci = 64
  , Ti = 4194304;
function gr(e) {
    switch (e & -e) {
    case 1:
        return 1;
    case 2:
        return 2;
    case 4:
        return 4;
    case 8:
        return 8;
    case 16:
        return 16;
    case 32:
        return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
        return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
        return e & 130023424;
    case 134217728:
        return 134217728;
    case 268435456:
        return 268435456;
    case 536870912:
        return 536870912;
    case 1073741824:
        return 1073741824;
    default:
        return e
    }
}
function ss(e, t) {
    var n = e.pendingLanes;
    if (n === 0)
        return 0;
    var r = 0
      , i = e.suspendedLanes
      , s = e.pingedLanes
      , o = n & 268435455;
    if (o !== 0) {
        var l = o & ~i;
        l !== 0 ? r = gr(l) : (s &= o,
        s !== 0 && (r = gr(s)))
    } else
        o = n & ~i,
        o !== 0 ? r = gr(o) : s !== 0 && (r = gr(s));
    if (r === 0)
        return 0;
    if (t !== 0 && t !== r && !(t & i) && (i = r & -r,
    s = t & -t,
    i >= s || i === 16 && (s & 4194240) !== 0))
        return t;
    if (r & 4 && (r |= n & 16),
    t = e.entangledLanes,
    t !== 0)
        for (e = e.entanglements,
        t &= r; 0 < t; )
            n = 31 - Ye(t),
            i = 1 << n,
            r |= e[n],
            t &= ~i;
    return r
}
function av(e, t) {
    switch (e) {
    case 1:
    case 2:
    case 4:
        return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
        return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
        return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
        return -1;
    default:
        return -1
    }
}
function uv(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, s = e.pendingLanes; 0 < s; ) {
        var o = 31 - Ye(s)
          , l = 1 << o
          , a = i[o];
        a === -1 ? (!(l & n) || l & r) && (i[o] = av(l, t)) : a <= t && (e.expiredLanes |= l),
        s &= ~l
    }
}
function ll(e) {
    return e = e.pendingLanes & -1073741825,
    e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
}
function Zd() {
    var e = Ci;
    return Ci <<= 1,
    !(Ci & 4194240) && (Ci = 64),
    e
}
function ao(e) {
    for (var t = [], n = 0; 31 > n; n++)
        t.push(e);
    return t
}
function li(e, t, n) {
    e.pendingLanes |= t,
    t !== 536870912 && (e.suspendedLanes = 0,
    e.pingedLanes = 0),
    e = e.eventTimes,
    t = 31 - Ye(t),
    e[t] = n
}
function cv(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t,
    e.suspendedLanes = 0,
    e.pingedLanes = 0,
    e.expiredLanes &= t,
    e.mutableReadLanes &= t,
    e.entangledLanes &= t,
    t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
        var i = 31 - Ye(n)
          , s = 1 << i;
        t[i] = 0,
        r[i] = -1,
        e[i] = -1,
        n &= ~s
    }
}
function pa(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
        var r = 31 - Ye(n)
          , i = 1 << r;
        i & t | e[r] & t && (e[r] |= t),
        n &= ~i
    }
}
var I = 0;
function qd(e) {
    return e &= -e,
    1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1
}
var Jd, ma, eh, th, nh, al = !1, Ei = [], Nt = null, Dt = null, At = null, Or = new Map, Fr = new Map, Pt = [], fv = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Gu(e, t) {
    switch (e) {
    case "focusin":
    case "focusout":
        Nt = null;
        break;
    case "dragenter":
    case "dragleave":
        Dt = null;
        break;
    case "mouseover":
    case "mouseout":
        At = null;
        break;
    case "pointerover":
    case "pointerout":
        Or.delete(t.pointerId);
        break;
    case "gotpointercapture":
    case "lostpointercapture":
        Fr.delete(t.pointerId)
    }
}
function lr(e, t, n, r, i, s) {
    return e === null || e.nativeEvent !== s ? (e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: s,
        targetContainers: [i]
    },
    t !== null && (t = ui(t),
    t !== null && ma(t)),
    e) : (e.eventSystemFlags |= r,
    t = e.targetContainers,
    i !== null && t.indexOf(i) === -1 && t.push(i),
    e)
}
function dv(e, t, n, r, i) {
    switch (t) {
    case "focusin":
        return Nt = lr(Nt, e, t, n, r, i),
        !0;
    case "dragenter":
        return Dt = lr(Dt, e, t, n, r, i),
        !0;
    case "mouseover":
        return At = lr(At, e, t, n, r, i),
        !0;
    case "pointerover":
        var s = i.pointerId;
        return Or.set(s, lr(Or.get(s) || null, e, t, n, r, i)),
        !0;
    case "gotpointercapture":
        return s = i.pointerId,
        Fr.set(s, lr(Fr.get(s) || null, e, t, n, r, i)),
        !0
    }
    return !1
}
function rh(e) {
    var t = tn(e.target);
    if (t !== null) {
        var n = mn(t);
        if (n !== null) {
            if (t = n.tag,
            t === 13) {
                if (t = Hd(n),
                t !== null) {
                    e.blockedOn = t,
                    nh(e.priority, function() {
                        eh(n)
                    });
                    return
                }
            } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                return
            }
        }
    }
    e.blockedOn = null
}
function bi(e) {
    if (e.blockedOn !== null)
        return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
        var n = ul(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
        if (n === null) {
            n = e.nativeEvent;
            var r = new n.constructor(n.type,n);
            rl = r,
            n.target.dispatchEvent(r),
            rl = null
        } else
            return t = ui(n),
            t !== null && ma(t),
            e.blockedOn = n,
            !1;
        t.shift()
    }
    return !0
}
function Qu(e, t, n) {
    bi(e) && n.delete(t)
}
function hv() {
    al = !1,
    Nt !== null && bi(Nt) && (Nt = null),
    Dt !== null && bi(Dt) && (Dt = null),
    At !== null && bi(At) && (At = null),
    Or.forEach(Qu),
    Fr.forEach(Qu)
}
function ar(e, t) {
    e.blockedOn === t && (e.blockedOn = null,
    al || (al = !0,
    Me.unstable_scheduleCallback(Me.unstable_NormalPriority, hv)))
}
function Br(e) {
    function t(i) {
        return ar(i, e)
    }
    if (0 < Ei.length) {
        ar(Ei[0], e);
        for (var n = 1; n < Ei.length; n++) {
            var r = Ei[n];
            r.blockedOn === e && (r.blockedOn = null)
        }
    }
    for (Nt !== null && ar(Nt, e),
    Dt !== null && ar(Dt, e),
    At !== null && ar(At, e),
    Or.forEach(t),
    Fr.forEach(t),
    n = 0; n < Pt.length; n++)
        r = Pt[n],
        r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Pt.length && (n = Pt[0],
    n.blockedOn === null); )
        rh(n),
        n.blockedOn === null && Pt.shift()
}
var Fn = vt.ReactCurrentBatchConfig
  , os = !0;
function pv(e, t, n, r) {
    var i = I
      , s = Fn.transition;
    Fn.transition = null;
    try {
        I = 1,
        ga(e, t, n, r)
    } finally {
        I = i,
        Fn.transition = s
    }
}
function mv(e, t, n, r) {
    var i = I
      , s = Fn.transition;
    Fn.transition = null;
    try {
        I = 4,
        ga(e, t, n, r)
    } finally {
        I = i,
        Fn.transition = s
    }
}
function ga(e, t, n, r) {
    if (os) {
        var i = ul(e, t, n, r);
        if (i === null)
            xo(e, t, r, ls, n),
            Gu(e, r);
        else if (dv(i, e, t, n, r))
            r.stopPropagation();
        else if (Gu(e, r),
        t & 4 && -1 < fv.indexOf(e)) {
            for (; i !== null; ) {
                var s = ui(i);
                if (s !== null && Jd(s),
                s = ul(e, t, n, r),
                s === null && xo(e, t, r, ls, n),
                s === i)
                    break;
                i = s
            }
            i !== null && r.stopPropagation()
        } else
            xo(e, t, r, null, n)
    }
}
var ls = null;
function ul(e, t, n, r) {
    if (ls = null,
    e = da(r),
    e = tn(e),
    e !== null)
        if (t = mn(e),
        t === null)
            e = null;
        else if (n = t.tag,
        n === 13) {
            if (e = Hd(t),
            e !== null)
                return e;
            e = null
        } else if (n === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated)
                return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null
        } else
            t !== e && (e = null);
    return ls = e,
    null
}
function ih(e) {
    switch (e) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
        return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
        return 4;
    case "message":
        switch (nv()) {
        case ha:
            return 1;
        case Yd:
            return 4;
        case is:
        case rv:
            return 16;
        case Xd:
            return 536870912;
        default:
            return 16
        }
    default:
        return 16
    }
}
var Tt = null
  , va = null
  , $i = null;
function sh() {
    if ($i)
        return $i;
    var e, t = va, n = t.length, r, i = "value"in Tt ? Tt.value : Tt.textContent, s = i.length;
    for (e = 0; e < n && t[e] === i[e]; e++)
        ;
    var o = n - e;
    for (r = 1; r <= o && t[n - r] === i[s - r]; r++)
        ;
    return $i = i.slice(e, 1 < r ? 1 - r : void 0)
}
function Wi(e) {
    var t = e.keyCode;
    return "charCode"in e ? (e = e.charCode,
    e === 0 && t === 13 && (e = 13)) : e = t,
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
}
function ji() {
    return !0
}
function Yu() {
    return !1
}
function _e(e) {
    function t(n, r, i, s, o) {
        this._reactName = n,
        this._targetInst = i,
        this.type = r,
        this.nativeEvent = s,
        this.target = o,
        this.currentTarget = null;
        for (var l in e)
            e.hasOwnProperty(l) && (n = e[l],
            this[l] = n ? n(s) : s[l]);
        return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? ji : Yu,
        this.isPropagationStopped = Yu,
        this
    }
    return G(t.prototype, {
        preventDefault: function() {
            this.defaultPrevented = !0;
            var n = this.nativeEvent;
            n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1),
            this.isDefaultPrevented = ji)
        },
        stopPropagation: function() {
            var n = this.nativeEvent;
            n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
            this.isPropagationStopped = ji)
        },
        persist: function() {},
        isPersistent: ji
    }),
    t
}
var Jn = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
        return e.timeStamp || Date.now()
    },
    defaultPrevented: 0,
    isTrusted: 0
}, ya = _e(Jn), ai = G({}, Jn, {
    view: 0,
    detail: 0
}), gv = _e(ai), uo, co, ur, _s = G({}, ai, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: xa,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
        return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
    },
    movementX: function(e) {
        return "movementX"in e ? e.movementX : (e !== ur && (ur && e.type === "mousemove" ? (uo = e.screenX - ur.screenX,
        co = e.screenY - ur.screenY) : co = uo = 0,
        ur = e),
        uo)
    },
    movementY: function(e) {
        return "movementY"in e ? e.movementY : co
    }
}), Xu = _e(_s), vv = G({}, _s, {
    dataTransfer: 0
}), yv = _e(vv), xv = G({}, ai, {
    relatedTarget: 0
}), fo = _e(xv), wv = G({}, Jn, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
}), Sv = _e(wv), kv = G({}, Jn, {
    clipboardData: function(e) {
        return "clipboardData"in e ? e.clipboardData : window.clipboardData
    }
}), Pv = _e(kv), Cv = G({}, Jn, {
    data: 0
}), Zu = _e(Cv), Tv = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
}, Ev = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
}, jv = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
};
function Nv(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = jv[e]) ? !!t[e] : !1
}
function xa() {
    return Nv
}
var Dv = G({}, ai, {
    key: function(e) {
        if (e.key) {
            var t = Tv[e.key] || e.key;
            if (t !== "Unidentified")
                return t
        }
        return e.type === "keypress" ? (e = Wi(e),
        e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Ev[e.keyCode] || "Unidentified" : ""
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: xa,
    charCode: function(e) {
        return e.type === "keypress" ? Wi(e) : 0
    },
    keyCode: function(e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
    },
    which: function(e) {
        return e.type === "keypress" ? Wi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
    }
})
  , Av = _e(Dv)
  , Rv = G({}, _s, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
})
  , qu = _e(Rv)
  , Mv = G({}, ai, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: xa
})
  , Lv = _e(Mv)
  , Vv = G({}, Jn, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
})
  , _v = _e(Vv)
  , zv = G({}, _s, {
    deltaX: function(e) {
        return "deltaX"in e ? e.deltaX : "wheelDeltaX"in e ? -e.wheelDeltaX : 0
    },
    deltaY: function(e) {
        return "deltaY"in e ? e.deltaY : "wheelDeltaY"in e ? -e.wheelDeltaY : "wheelDelta"in e ? -e.wheelDelta : 0
    },
    deltaZ: 0,
    deltaMode: 0
})
  , Iv = _e(zv)
  , Ov = [9, 13, 27, 32]
  , wa = dt && "CompositionEvent"in window
  , Cr = null;
dt && "documentMode"in document && (Cr = document.documentMode);
var Fv = dt && "TextEvent"in window && !Cr
  , oh = dt && (!wa || Cr && 8 < Cr && 11 >= Cr)
  , Ju = " "
  , ec = !1;
function lh(e, t) {
    switch (e) {
    case "keyup":
        return Ov.indexOf(t.keyCode) !== -1;
    case "keydown":
        return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
        return !0;
    default:
        return !1
    }
}
function ah(e) {
    return e = e.detail,
    typeof e == "object" && "data"in e ? e.data : null
}
var Sn = !1;
function Bv(e, t) {
    switch (e) {
    case "compositionend":
        return ah(t);
    case "keypress":
        return t.which !== 32 ? null : (ec = !0,
        Ju);
    case "textInput":
        return e = t.data,
        e === Ju && ec ? null : e;
    default:
        return null
    }
}
function Uv(e, t) {
    if (Sn)
        return e === "compositionend" || !wa && lh(e, t) ? (e = sh(),
        $i = va = Tt = null,
        Sn = !1,
        e) : null;
    switch (e) {
    case "paste":
        return null;
    case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
            if (t.char && 1 < t.char.length)
                return t.char;
            if (t.which)
                return String.fromCharCode(t.which)
        }
        return null;
    case "compositionend":
        return oh && t.locale !== "ko" ? null : t.data;
    default:
        return null
    }
}
var bv = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
};
function tc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!bv[e.type] : t === "textarea"
}
function uh(e, t, n, r) {
    Bd(r),
    t = as(t, "onChange"),
    0 < t.length && (n = new ya("onChange","change",null,n,r),
    e.push({
        event: n,
        listeners: t
    }))
}
var Tr = null
  , Ur = null;
function $v(e) {
    wh(e, 0)
}
function zs(e) {
    var t = Cn(e);
    if (Ld(t))
        return e
}
function Wv(e, t) {
    if (e === "change")
        return t
}
var ch = !1;
if (dt) {
    var ho;
    if (dt) {
        var po = "oninput"in document;
        if (!po) {
            var nc = document.createElement("div");
            nc.setAttribute("oninput", "return;"),
            po = typeof nc.oninput == "function"
        }
        ho = po
    } else
        ho = !1;
    ch = ho && (!document.documentMode || 9 < document.documentMode)
}
function rc() {
    Tr && (Tr.detachEvent("onpropertychange", fh),
    Ur = Tr = null)
}
function fh(e) {
    if (e.propertyName === "value" && zs(Ur)) {
        var t = [];
        uh(t, Ur, e, da(e)),
        Wd($v, t)
    }
}
function Hv(e, t, n) {
    e === "focusin" ? (rc(),
    Tr = t,
    Ur = n,
    Tr.attachEvent("onpropertychange", fh)) : e === "focusout" && rc()
}
function Kv(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return zs(Ur)
}
function Gv(e, t) {
    if (e === "click")
        return zs(t)
}
function Qv(e, t) {
    if (e === "input" || e === "change")
        return zs(t)
}
function Yv(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
}
var Ze = typeof Object.is == "function" ? Object.is : Yv;
function br(e, t) {
    if (Ze(e, t))
        return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
        return !1;
    var n = Object.keys(e)
      , r = Object.keys(t);
    if (n.length !== r.length)
        return !1;
    for (r = 0; r < n.length; r++) {
        var i = n[r];
        if (!Ho.call(t, i) || !Ze(e[i], t[i]))
            return !1
    }
    return !0
}
function ic(e) {
    for (; e && e.firstChild; )
        e = e.firstChild;
    return e
}
function sc(e, t) {
    var n = ic(e);
    e = 0;
    for (var r; n; ) {
        if (n.nodeType === 3) {
            if (r = e + n.textContent.length,
            e <= t && r >= t)
                return {
                    node: n,
                    offset: t - e
                };
            e = r
        }
        e: {
            for (; n; ) {
                if (n.nextSibling) {
                    n = n.nextSibling;
                    break e
                }
                n = n.parentNode
            }
            n = void 0
        }
        n = ic(n)
    }
}
function dh(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? dh(e, t.parentNode) : "contains"in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
}
function hh() {
    for (var e = window, t = ts(); t instanceof e.HTMLIFrameElement; ) {
        try {
            var n = typeof t.contentWindow.location.href == "string"
        } catch {
            n = !1
        }
        if (n)
            e = t.contentWindow;
        else
            break;
        t = ts(e.document)
    }
    return t
}
function Sa(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
}
function Xv(e) {
    var t = hh()
      , n = e.focusedElem
      , r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && dh(n.ownerDocument.documentElement, n)) {
        if (r !== null && Sa(n)) {
            if (t = r.start,
            e = r.end,
            e === void 0 && (e = t),
            "selectionStart"in n)
                n.selectionStart = t,
                n.selectionEnd = Math.min(e, n.value.length);
            else if (e = (t = n.ownerDocument || document) && t.defaultView || window,
            e.getSelection) {
                e = e.getSelection();
                var i = n.textContent.length
                  , s = Math.min(r.start, i);
                r = r.end === void 0 ? s : Math.min(r.end, i),
                !e.extend && s > r && (i = r,
                r = s,
                s = i),
                i = sc(n, s);
                var o = sc(n, r);
                i && o && (e.rangeCount !== 1 || e.anchorNode !== i.node || e.anchorOffset !== i.offset || e.focusNode !== o.node || e.focusOffset !== o.offset) && (t = t.createRange(),
                t.setStart(i.node, i.offset),
                e.removeAllRanges(),
                s > r ? (e.addRange(t),
                e.extend(o.node, o.offset)) : (t.setEnd(o.node, o.offset),
                e.addRange(t)))
            }
        }
        for (t = [],
        e = n; e = e.parentNode; )
            e.nodeType === 1 && t.push({
                element: e,
                left: e.scrollLeft,
                top: e.scrollTop
            });
        for (typeof n.focus == "function" && n.focus(),
        n = 0; n < t.length; n++)
            e = t[n],
            e.element.scrollLeft = e.left,
            e.element.scrollTop = e.top
    }
}
var Zv = dt && "documentMode"in document && 11 >= document.documentMode
  , kn = null
  , cl = null
  , Er = null
  , fl = !1;
function oc(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    fl || kn == null || kn !== ts(r) || (r = kn,
    "selectionStart"in r && Sa(r) ? r = {
        start: r.selectionStart,
        end: r.selectionEnd
    } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(),
    r = {
        anchorNode: r.anchorNode,
        anchorOffset: r.anchorOffset,
        focusNode: r.focusNode,
        focusOffset: r.focusOffset
    }),
    Er && br(Er, r) || (Er = r,
    r = as(cl, "onSelect"),
    0 < r.length && (t = new ya("onSelect","select",null,t,n),
    e.push({
        event: t,
        listeners: r
    }),
    t.target = kn)))
}
function Ni(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(),
    n["Webkit" + e] = "webkit" + t,
    n["Moz" + e] = "moz" + t,
    n
}
var Pn = {
    animationend: Ni("Animation", "AnimationEnd"),
    animationiteration: Ni("Animation", "AnimationIteration"),
    animationstart: Ni("Animation", "AnimationStart"),
    transitionend: Ni("Transition", "TransitionEnd")
}
  , mo = {}
  , ph = {};
dt && (ph = document.createElement("div").style,
"AnimationEvent"in window || (delete Pn.animationend.animation,
delete Pn.animationiteration.animation,
delete Pn.animationstart.animation),
"TransitionEvent"in window || delete Pn.transitionend.transition);
function Is(e) {
    if (mo[e])
        return mo[e];
    if (!Pn[e])
        return e;
    var t = Pn[e], n;
    for (n in t)
        if (t.hasOwnProperty(n) && n in ph)
            return mo[e] = t[n];
    return e
}
var mh = Is("animationend")
  , gh = Is("animationiteration")
  , vh = Is("animationstart")
  , yh = Is("transitionend")
  , xh = new Map
  , lc = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function bt(e, t) {
    xh.set(e, t),
    pn(t, [e])
}
for (var go = 0; go < lc.length; go++) {
    var vo = lc[go]
      , qv = vo.toLowerCase()
      , Jv = vo[0].toUpperCase() + vo.slice(1);
    bt(qv, "on" + Jv)
}
bt(mh, "onAnimationEnd");
bt(gh, "onAnimationIteration");
bt(vh, "onAnimationStart");
bt("dblclick", "onDoubleClick");
bt("focusin", "onFocus");
bt("focusout", "onBlur");
bt(yh, "onTransitionEnd");
bn("onMouseEnter", ["mouseout", "mouseover"]);
bn("onMouseLeave", ["mouseout", "mouseover"]);
bn("onPointerEnter", ["pointerout", "pointerover"]);
bn("onPointerLeave", ["pointerout", "pointerover"]);
pn("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
pn("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
pn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
pn("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
pn("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
pn("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var vr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")
  , ey = new Set("cancel close invalid load scroll toggle".split(" ").concat(vr));
function ac(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n,
    qg(r, t, void 0, e),
    e.currentTarget = null
}
function wh(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
        var r = e[n]
          , i = r.event;
        r = r.listeners;
        e: {
            var s = void 0;
            if (t)
                for (var o = r.length - 1; 0 <= o; o--) {
                    var l = r[o]
                      , a = l.instance
                      , u = l.currentTarget;
                    if (l = l.listener,
                    a !== s && i.isPropagationStopped())
                        break e;
                    ac(i, l, u),
                    s = a
                }
            else
                for (o = 0; o < r.length; o++) {
                    if (l = r[o],
                    a = l.instance,
                    u = l.currentTarget,
                    l = l.listener,
                    a !== s && i.isPropagationStopped())
                        break e;
                    ac(i, l, u),
                    s = a
                }
        }
    }
    if (rs)
        throw e = ol,
        rs = !1,
        ol = null,
        e
}
function F(e, t) {
    var n = t[gl];
    n === void 0 && (n = t[gl] = new Set);
    var r = e + "__bubble";
    n.has(r) || (Sh(t, e, 2, !1),
    n.add(r))
}
function yo(e, t, n) {
    var r = 0;
    t && (r |= 4),
    Sh(n, e, r, t)
}
var Di = "_reactListening" + Math.random().toString(36).slice(2);
function $r(e) {
    if (!e[Di]) {
        e[Di] = !0,
        Nd.forEach(function(n) {
            n !== "selectionchange" && (ey.has(n) || yo(n, !1, e),
            yo(n, !0, e))
        });
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[Di] || (t[Di] = !0,
        yo("selectionchange", !1, t))
    }
}
function Sh(e, t, n, r) {
    switch (ih(t)) {
    case 1:
        var i = pv;
        break;
    case 4:
        i = mv;
        break;
    default:
        i = ga
    }
    n = i.bind(null, t, n, e),
    i = void 0,
    !sl || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0),
    r ? i !== void 0 ? e.addEventListener(t, n, {
        capture: !0,
        passive: i
    }) : e.addEventListener(t, n, !0) : i !== void 0 ? e.addEventListener(t, n, {
        passive: i
    }) : e.addEventListener(t, n, !1)
}
function xo(e, t, n, r, i) {
    var s = r;
    if (!(t & 1) && !(t & 2) && r !== null)
        e: for (; ; ) {
            if (r === null)
                return;
            var o = r.tag;
            if (o === 3 || o === 4) {
                var l = r.stateNode.containerInfo;
                if (l === i || l.nodeType === 8 && l.parentNode === i)
                    break;
                if (o === 4)
                    for (o = r.return; o !== null; ) {
                        var a = o.tag;
                        if ((a === 3 || a === 4) && (a = o.stateNode.containerInfo,
                        a === i || a.nodeType === 8 && a.parentNode === i))
                            return;
                        o = o.return
                    }
                for (; l !== null; ) {
                    if (o = tn(l),
                    o === null)
                        return;
                    if (a = o.tag,
                    a === 5 || a === 6) {
                        r = s = o;
                        continue e
                    }
                    l = l.parentNode
                }
            }
            r = r.return
        }
    Wd(function() {
        var u = s
          , c = da(n)
          , f = [];
        e: {
            var d = xh.get(e);
            if (d !== void 0) {
                var v = ya
                  , y = e;
                switch (e) {
                case "keypress":
                    if (Wi(n) === 0)
                        break e;
                case "keydown":
                case "keyup":
                    v = Av;
                    break;
                case "focusin":
                    y = "focus",
                    v = fo;
                    break;
                case "focusout":
                    y = "blur",
                    v = fo;
                    break;
                case "beforeblur":
                case "afterblur":
                    v = fo;
                    break;
                case "click":
                    if (n.button === 2)
                        break e;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                    v = Xu;
                    break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                    v = yv;
                    break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                    v = Lv;
                    break;
                case mh:
                case gh:
                case vh:
                    v = Sv;
                    break;
                case yh:
                    v = _v;
                    break;
                case "scroll":
                    v = gv;
                    break;
                case "wheel":
                    v = Iv;
                    break;
                case "copy":
                case "cut":
                case "paste":
                    v = Pv;
                    break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                    v = qu
                }
                var x = (t & 4) !== 0
                  , S = !x && e === "scroll"
                  , p = x ? d !== null ? d + "Capture" : null : d;
                x = [];
                for (var h = u, g; h !== null; ) {
                    g = h;
                    var w = g.stateNode;
                    if (g.tag === 5 && w !== null && (g = w,
                    p !== null && (w = Ir(h, p),
                    w != null && x.push(Wr(h, w, g)))),
                    S)
                        break;
                    h = h.return
                }
                0 < x.length && (d = new v(d,y,null,n,c),
                f.push({
                    event: d,
                    listeners: x
                }))
            }
        }
        if (!(t & 7)) {
            e: {
                if (d = e === "mouseover" || e === "pointerover",
                v = e === "mouseout" || e === "pointerout",
                d && n !== rl && (y = n.relatedTarget || n.fromElement) && (tn(y) || y[ht]))
                    break e;
                if ((v || d) && (d = c.window === c ? c : (d = c.ownerDocument) ? d.defaultView || d.parentWindow : window,
                v ? (y = n.relatedTarget || n.toElement,
                v = u,
                y = y ? tn(y) : null,
                y !== null && (S = mn(y),
                y !== S || y.tag !== 5 && y.tag !== 6) && (y = null)) : (v = null,
                y = u),
                v !== y)) {
                    if (x = Xu,
                    w = "onMouseLeave",
                    p = "onMouseEnter",
                    h = "mouse",
                    (e === "pointerout" || e === "pointerover") && (x = qu,
                    w = "onPointerLeave",
                    p = "onPointerEnter",
                    h = "pointer"),
                    S = v == null ? d : Cn(v),
                    g = y == null ? d : Cn(y),
                    d = new x(w,h + "leave",v,n,c),
                    d.target = S,
                    d.relatedTarget = g,
                    w = null,
                    tn(c) === u && (x = new x(p,h + "enter",y,n,c),
                    x.target = g,
                    x.relatedTarget = S,
                    w = x),
                    S = w,
                    v && y)
                        t: {
                            for (x = v,
                            p = y,
                            h = 0,
                            g = x; g; g = yn(g))
                                h++;
                            for (g = 0,
                            w = p; w; w = yn(w))
                                g++;
                            for (; 0 < h - g; )
                                x = yn(x),
                                h--;
                            for (; 0 < g - h; )
                                p = yn(p),
                                g--;
                            for (; h--; ) {
                                if (x === p || p !== null && x === p.alternate)
                                    break t;
                                x = yn(x),
                                p = yn(p)
                            }
                            x = null
                        }
                    else
                        x = null;
                    v !== null && uc(f, d, v, x, !1),
                    y !== null && S !== null && uc(f, S, y, x, !0)
                }
            }
            e: {
                if (d = u ? Cn(u) : window,
                v = d.nodeName && d.nodeName.toLowerCase(),
                v === "select" || v === "input" && d.type === "file")
                    var k = Wv;
                else if (tc(d))
                    if (ch)
                        k = Qv;
                    else {
                        k = Kv;
                        var E = Hv
                    }
                else
                    (v = d.nodeName) && v.toLowerCase() === "input" && (d.type === "checkbox" || d.type === "radio") && (k = Gv);
                if (k && (k = k(e, u))) {
                    uh(f, k, n, c);
                    break e
                }
                E && E(e, d, u),
                e === "focusout" && (E = d._wrapperState) && E.controlled && d.type === "number" && qo(d, "number", d.value)
            }
            switch (E = u ? Cn(u) : window,
            e) {
            case "focusin":
                (tc(E) || E.contentEditable === "true") && (kn = E,
                cl = u,
                Er = null);
                break;
            case "focusout":
                Er = cl = kn = null;
                break;
            case "mousedown":
                fl = !0;
                break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
                fl = !1,
                oc(f, n, c);
                break;
            case "selectionchange":
                if (Zv)
                    break;
            case "keydown":
            case "keyup":
                oc(f, n, c)
            }
            var j;
            if (wa)
                e: {
                    switch (e) {
                    case "compositionstart":
                        var T = "onCompositionStart";
                        break e;
                    case "compositionend":
                        T = "onCompositionEnd";
                        break e;
                    case "compositionupdate":
                        T = "onCompositionUpdate";
                        break e
                    }
                    T = void 0
                }
            else
                Sn ? lh(e, n) && (T = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (T = "onCompositionStart");
            T && (oh && n.locale !== "ko" && (Sn || T !== "onCompositionStart" ? T === "onCompositionEnd" && Sn && (j = sh()) : (Tt = c,
            va = "value"in Tt ? Tt.value : Tt.textContent,
            Sn = !0)),
            E = as(u, T),
            0 < E.length && (T = new Zu(T,e,null,n,c),
            f.push({
                event: T,
                listeners: E
            }),
            j ? T.data = j : (j = ah(n),
            j !== null && (T.data = j)))),
            (j = Fv ? Bv(e, n) : Uv(e, n)) && (u = as(u, "onBeforeInput"),
            0 < u.length && (c = new Zu("onBeforeInput","beforeinput",null,n,c),
            f.push({
                event: c,
                listeners: u
            }),
            c.data = j))
        }
        wh(f, t)
    })
}
function Wr(e, t, n) {
    return {
        instance: e,
        listener: t,
        currentTarget: n
    }
}
function as(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
        var i = e
          , s = i.stateNode;
        i.tag === 5 && s !== null && (i = s,
        s = Ir(e, n),
        s != null && r.unshift(Wr(e, s, i)),
        s = Ir(e, t),
        s != null && r.push(Wr(e, s, i))),
        e = e.return
    }
    return r
}
function yn(e) {
    if (e === null)
        return null;
    do
        e = e.return;
    while (e && e.tag !== 5);
    return e || null
}
function uc(e, t, n, r, i) {
    for (var s = t._reactName, o = []; n !== null && n !== r; ) {
        var l = n
          , a = l.alternate
          , u = l.stateNode;
        if (a !== null && a === r)
            break;
        l.tag === 5 && u !== null && (l = u,
        i ? (a = Ir(n, s),
        a != null && o.unshift(Wr(n, a, l))) : i || (a = Ir(n, s),
        a != null && o.push(Wr(n, a, l)))),
        n = n.return
    }
    o.length !== 0 && e.push({
        event: t,
        listeners: o
    })
}
var ty = /\r\n?/g
  , ny = /\u0000|\uFFFD/g;
function cc(e) {
    return (typeof e == "string" ? e : "" + e).replace(ty, `
`).replace(ny, "")
}
function Ai(e, t, n) {
    if (t = cc(t),
    cc(e) !== t && n)
        throw Error(C(425))
}
function us() {}
var dl = null
  , hl = null;
function pl(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
}
var ml = typeof setTimeout == "function" ? setTimeout : void 0
  , ry = typeof clearTimeout == "function" ? clearTimeout : void 0
  , fc = typeof Promise == "function" ? Promise : void 0
  , iy = typeof queueMicrotask == "function" ? queueMicrotask : typeof fc < "u" ? function(e) {
    return fc.resolve(null).then(e).catch(sy)
}
: ml;
function sy(e) {
    setTimeout(function() {
        throw e
    })
}
function wo(e, t) {
    var n = t
      , r = 0;
    do {
        var i = n.nextSibling;
        if (e.removeChild(n),
        i && i.nodeType === 8)
            if (n = i.data,
            n === "/$") {
                if (r === 0) {
                    e.removeChild(i),
                    Br(t);
                    return
                }
                r--
            } else
                n !== "$" && n !== "$?" && n !== "$!" || r++;
        n = i
    } while (n);
    Br(t)
}
function Rt(e) {
    for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3)
            break;
        if (t === 8) {
            if (t = e.data,
            t === "$" || t === "$!" || t === "$?")
                break;
            if (t === "/$")
                return null
        }
    }
    return e
}
function dc(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
        if (e.nodeType === 8) {
            var n = e.data;
            if (n === "$" || n === "$!" || n === "$?") {
                if (t === 0)
                    return e;
                t--
            } else
                n === "/$" && t++
        }
        e = e.previousSibling
    }
    return null
}
var er = Math.random().toString(36).slice(2)
  , et = "__reactFiber$" + er
  , Hr = "__reactProps$" + er
  , ht = "__reactContainer$" + er
  , gl = "__reactEvents$" + er
  , oy = "__reactListeners$" + er
  , ly = "__reactHandles$" + er;
function tn(e) {
    var t = e[et];
    if (t)
        return t;
    for (var n = e.parentNode; n; ) {
        if (t = n[ht] || n[et]) {
            if (n = t.alternate,
            t.child !== null || n !== null && n.child !== null)
                for (e = dc(e); e !== null; ) {
                    if (n = e[et])
                        return n;
                    e = dc(e)
                }
            return t
        }
        e = n,
        n = e.parentNode
    }
    return null
}
function ui(e) {
    return e = e[et] || e[ht],
    !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e
}
function Cn(e) {
    if (e.tag === 5 || e.tag === 6)
        return e.stateNode;
    throw Error(C(33))
}
function Os(e) {
    return e[Hr] || null
}
var vl = []
  , Tn = -1;
function $t(e) {
    return {
        current: e
    }
}
function B(e) {
    0 > Tn || (e.current = vl[Tn],
    vl[Tn] = null,
    Tn--)
}
function O(e, t) {
    Tn++,
    vl[Tn] = e.current,
    e.current = t
}
var Ft = {}
  , ve = $t(Ft)
  , Te = $t(!1)
  , un = Ft;
function $n(e, t) {
    var n = e.type.contextTypes;
    if (!n)
        return Ft;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
        return r.__reactInternalMemoizedMaskedChildContext;
    var i = {}, s;
    for (s in n)
        i[s] = t[s];
    return r && (e = e.stateNode,
    e.__reactInternalMemoizedUnmaskedChildContext = t,
    e.__reactInternalMemoizedMaskedChildContext = i),
    i
}
function Ee(e) {
    return e = e.childContextTypes,
    e != null
}
function cs() {
    B(Te),
    B(ve)
}
function hc(e, t, n) {
    if (ve.current !== Ft)
        throw Error(C(168));
    O(ve, t),
    O(Te, n)
}
function kh(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes,
    typeof r.getChildContext != "function")
        return n;
    r = r.getChildContext();
    for (var i in r)
        if (!(i in t))
            throw Error(C(108, Hg(e) || "Unknown", i));
    return G({}, n, r)
}
function fs(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Ft,
    un = ve.current,
    O(ve, e),
    O(Te, Te.current),
    !0
}
function pc(e, t, n) {
    var r = e.stateNode;
    if (!r)
        throw Error(C(169));
    n ? (e = kh(e, t, un),
    r.__reactInternalMemoizedMergedChildContext = e,
    B(Te),
    B(ve),
    O(ve, e)) : B(Te),
    O(Te, n)
}
var ot = null
  , Fs = !1
  , So = !1;
function Ph(e) {
    ot === null ? ot = [e] : ot.push(e)
}
function ay(e) {
    Fs = !0,
    Ph(e)
}
function Wt() {
    if (!So && ot !== null) {
        So = !0;
        var e = 0
          , t = I;
        try {
            var n = ot;
            for (I = 1; e < n.length; e++) {
                var r = n[e];
                do
                    r = r(!0);
                while (r !== null)
            }
            ot = null,
            Fs = !1
        } catch (i) {
            throw ot !== null && (ot = ot.slice(e + 1)),
            Qd(ha, Wt),
            i
        } finally {
            I = t,
            So = !1
        }
    }
    return null
}
var En = []
  , jn = 0
  , ds = null
  , hs = 0
  , Oe = []
  , Fe = 0
  , cn = null
  , lt = 1
  , at = "";
function Zt(e, t) {
    En[jn++] = hs,
    En[jn++] = ds,
    ds = e,
    hs = t
}
function Ch(e, t, n) {
    Oe[Fe++] = lt,
    Oe[Fe++] = at,
    Oe[Fe++] = cn,
    cn = e;
    var r = lt;
    e = at;
    var i = 32 - Ye(r) - 1;
    r &= ~(1 << i),
    n += 1;
    var s = 32 - Ye(t) + i;
    if (30 < s) {
        var o = i - i % 5;
        s = (r & (1 << o) - 1).toString(32),
        r >>= o,
        i -= o,
        lt = 1 << 32 - Ye(t) + i | n << i | r,
        at = s + e
    } else
        lt = 1 << s | n << i | r,
        at = e
}
function ka(e) {
    e.return !== null && (Zt(e, 1),
    Ch(e, 1, 0))
}
function Pa(e) {
    for (; e === ds; )
        ds = En[--jn],
        En[jn] = null,
        hs = En[--jn],
        En[jn] = null;
    for (; e === cn; )
        cn = Oe[--Fe],
        Oe[Fe] = null,
        at = Oe[--Fe],
        Oe[Fe] = null,
        lt = Oe[--Fe],
        Oe[Fe] = null
}
var Ae = null
  , De = null
  , b = !1
  , Qe = null;
function Th(e, t) {
    var n = Be(5, null, null, 0);
    n.elementType = "DELETED",
    n.stateNode = t,
    n.return = e,
    t = e.deletions,
    t === null ? (e.deletions = [n],
    e.flags |= 16) : t.push(n)
}
function mc(e, t) {
    switch (e.tag) {
    case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t,
        t !== null ? (e.stateNode = t,
        Ae = e,
        De = Rt(t.firstChild),
        !0) : !1;
    case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t,
        t !== null ? (e.stateNode = t,
        Ae = e,
        De = null,
        !0) : !1;
    case 13:
        return t = t.nodeType !== 8 ? null : t,
        t !== null ? (n = cn !== null ? {
            id: lt,
            overflow: at
        } : null,
        e.memoizedState = {
            dehydrated: t,
            treeContext: n,
            retryLane: 1073741824
        },
        n = Be(18, null, null, 0),
        n.stateNode = t,
        n.return = e,
        e.child = n,
        Ae = e,
        De = null,
        !0) : !1;
    default:
        return !1
    }
}
function yl(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0
}
function xl(e) {
    if (b) {
        var t = De;
        if (t) {
            var n = t;
            if (!mc(e, t)) {
                if (yl(e))
                    throw Error(C(418));
                t = Rt(n.nextSibling);
                var r = Ae;
                t && mc(e, t) ? Th(r, n) : (e.flags = e.flags & -4097 | 2,
                b = !1,
                Ae = e)
            }
        } else {
            if (yl(e))
                throw Error(C(418));
            e.flags = e.flags & -4097 | 2,
            b = !1,
            Ae = e
        }
    }
}
function gc(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
        e = e.return;
    Ae = e
}
function Ri(e) {
    if (e !== Ae)
        return !1;
    if (!b)
        return gc(e),
        b = !0,
        !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type,
    t = t !== "head" && t !== "body" && !pl(e.type, e.memoizedProps)),
    t && (t = De)) {
        if (yl(e))
            throw Eh(),
            Error(C(418));
        for (; t; )
            Th(e, t),
            t = Rt(t.nextSibling)
    }
    if (gc(e),
    e.tag === 13) {
        if (e = e.memoizedState,
        e = e !== null ? e.dehydrated : null,
        !e)
            throw Error(C(317));
        e: {
            for (e = e.nextSibling,
            t = 0; e; ) {
                if (e.nodeType === 8) {
                    var n = e.data;
                    if (n === "/$") {
                        if (t === 0) {
                            De = Rt(e.nextSibling);
                            break e
                        }
                        t--
                    } else
                        n !== "$" && n !== "$!" && n !== "$?" || t++
                }
                e = e.nextSibling
            }
            De = null
        }
    } else
        De = Ae ? Rt(e.stateNode.nextSibling) : null;
    return !0
}
function Eh() {
    for (var e = De; e; )
        e = Rt(e.nextSibling)
}
function Wn() {
    De = Ae = null,
    b = !1
}
function Ca(e) {
    Qe === null ? Qe = [e] : Qe.push(e)
}
var uy = vt.ReactCurrentBatchConfig;
function cr(e, t, n) {
    if (e = n.ref,
    e !== null && typeof e != "function" && typeof e != "object") {
        if (n._owner) {
            if (n = n._owner,
            n) {
                if (n.tag !== 1)
                    throw Error(C(309));
                var r = n.stateNode
            }
            if (!r)
                throw Error(C(147, e));
            var i = r
              , s = "" + e;
            return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === s ? t.ref : (t = function(o) {
                var l = i.refs;
                o === null ? delete l[s] : l[s] = o
            }
            ,
            t._stringRef = s,
            t)
        }
        if (typeof e != "string")
            throw Error(C(284));
        if (!n._owner)
            throw Error(C(290, e))
    }
    return e
}
function Mi(e, t) {
    throw e = Object.prototype.toString.call(t),
    Error(C(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e))
}
function vc(e) {
    var t = e._init;
    return t(e._payload)
}
function jh(e) {
    function t(p, h) {
        if (e) {
            var g = p.deletions;
            g === null ? (p.deletions = [h],
            p.flags |= 16) : g.push(h)
        }
    }
    function n(p, h) {
        if (!e)
            return null;
        for (; h !== null; )
            t(p, h),
            h = h.sibling;
        return null
    }
    function r(p, h) {
        for (p = new Map; h !== null; )
            h.key !== null ? p.set(h.key, h) : p.set(h.index, h),
            h = h.sibling;
        return p
    }
    function i(p, h) {
        return p = _t(p, h),
        p.index = 0,
        p.sibling = null,
        p
    }
    function s(p, h, g) {
        return p.index = g,
        e ? (g = p.alternate,
        g !== null ? (g = g.index,
        g < h ? (p.flags |= 2,
        h) : g) : (p.flags |= 2,
        h)) : (p.flags |= 1048576,
        h)
    }
    function o(p) {
        return e && p.alternate === null && (p.flags |= 2),
        p
    }
    function l(p, h, g, w) {
        return h === null || h.tag !== 6 ? (h = No(g, p.mode, w),
        h.return = p,
        h) : (h = i(h, g),
        h.return = p,
        h)
    }
    function a(p, h, g, w) {
        var k = g.type;
        return k === wn ? c(p, h, g.props.children, w, g.key) : h !== null && (h.elementType === k || typeof k == "object" && k !== null && k.$$typeof === St && vc(k) === h.type) ? (w = i(h, g.props),
        w.ref = cr(p, h, g),
        w.return = p,
        w) : (w = Zi(g.type, g.key, g.props, null, p.mode, w),
        w.ref = cr(p, h, g),
        w.return = p,
        w)
    }
    function u(p, h, g, w) {
        return h === null || h.tag !== 4 || h.stateNode.containerInfo !== g.containerInfo || h.stateNode.implementation !== g.implementation ? (h = Do(g, p.mode, w),
        h.return = p,
        h) : (h = i(h, g.children || []),
        h.return = p,
        h)
    }
    function c(p, h, g, w, k) {
        return h === null || h.tag !== 7 ? (h = ln(g, p.mode, w, k),
        h.return = p,
        h) : (h = i(h, g),
        h.return = p,
        h)
    }
    function f(p, h, g) {
        if (typeof h == "string" && h !== "" || typeof h == "number")
            return h = No("" + h, p.mode, g),
            h.return = p,
            h;
        if (typeof h == "object" && h !== null) {
            switch (h.$$typeof) {
            case Si:
                return g = Zi(h.type, h.key, h.props, null, p.mode, g),
                g.ref = cr(p, null, h),
                g.return = p,
                g;
            case xn:
                return h = Do(h, p.mode, g),
                h.return = p,
                h;
            case St:
                var w = h._init;
                return f(p, w(h._payload), g)
            }
            if (mr(h) || sr(h))
                return h = ln(h, p.mode, g, null),
                h.return = p,
                h;
            Mi(p, h)
        }
        return null
    }
    function d(p, h, g, w) {
        var k = h !== null ? h.key : null;
        if (typeof g == "string" && g !== "" || typeof g == "number")
            return k !== null ? null : l(p, h, "" + g, w);
        if (typeof g == "object" && g !== null) {
            switch (g.$$typeof) {
            case Si:
                return g.key === k ? a(p, h, g, w) : null;
            case xn:
                return g.key === k ? u(p, h, g, w) : null;
            case St:
                return k = g._init,
                d(p, h, k(g._payload), w)
            }
            if (mr(g) || sr(g))
                return k !== null ? null : c(p, h, g, w, null);
            Mi(p, g)
        }
        return null
    }
    function v(p, h, g, w, k) {
        if (typeof w == "string" && w !== "" || typeof w == "number")
            return p = p.get(g) || null,
            l(h, p, "" + w, k);
        if (typeof w == "object" && w !== null) {
            switch (w.$$typeof) {
            case Si:
                return p = p.get(w.key === null ? g : w.key) || null,
                a(h, p, w, k);
            case xn:
                return p = p.get(w.key === null ? g : w.key) || null,
                u(h, p, w, k);
            case St:
                var E = w._init;
                return v(p, h, g, E(w._payload), k)
            }
            if (mr(w) || sr(w))
                return p = p.get(g) || null,
                c(h, p, w, k, null);
            Mi(h, w)
        }
        return null
    }
    function y(p, h, g, w) {
        for (var k = null, E = null, j = h, T = h = 0, _ = null; j !== null && T < g.length; T++) {
            j.index > T ? (_ = j,
            j = null) : _ = j.sibling;
            var R = d(p, j, g[T], w);
            if (R === null) {
                j === null && (j = _);
                break
            }
            e && j && R.alternate === null && t(p, j),
            h = s(R, h, T),
            E === null ? k = R : E.sibling = R,
            E = R,
            j = _
        }
        if (T === g.length)
            return n(p, j),
            b && Zt(p, T),
            k;
        if (j === null) {
            for (; T < g.length; T++)
                j = f(p, g[T], w),
                j !== null && (h = s(j, h, T),
                E === null ? k = j : E.sibling = j,
                E = j);
            return b && Zt(p, T),
            k
        }
        for (j = r(p, j); T < g.length; T++)
            _ = v(j, p, T, g[T], w),
            _ !== null && (e && _.alternate !== null && j.delete(_.key === null ? T : _.key),
            h = s(_, h, T),
            E === null ? k = _ : E.sibling = _,
            E = _);
        return e && j.forEach(function(ie) {
            return t(p, ie)
        }),
        b && Zt(p, T),
        k
    }
    function x(p, h, g, w) {
        var k = sr(g);
        if (typeof k != "function")
            throw Error(C(150));
        if (g = k.call(g),
        g == null)
            throw Error(C(151));
        for (var E = k = null, j = h, T = h = 0, _ = null, R = g.next(); j !== null && !R.done; T++,
        R = g.next()) {
            j.index > T ? (_ = j,
            j = null) : _ = j.sibling;
            var ie = d(p, j, R.value, w);
            if (ie === null) {
                j === null && (j = _);
                break
            }
            e && j && ie.alternate === null && t(p, j),
            h = s(ie, h, T),
            E === null ? k = ie : E.sibling = ie,
            E = ie,
            j = _
        }
        if (R.done)
            return n(p, j),
            b && Zt(p, T),
            k;
        if (j === null) {
            for (; !R.done; T++,
            R = g.next())
                R = f(p, R.value, w),
                R !== null && (h = s(R, h, T),
                E === null ? k = R : E.sibling = R,
                E = R);
            return b && Zt(p, T),
            k
        }
        for (j = r(p, j); !R.done; T++,
        R = g.next())
            R = v(j, p, T, R.value, w),
            R !== null && (e && R.alternate !== null && j.delete(R.key === null ? T : R.key),
            h = s(R, h, T),
            E === null ? k = R : E.sibling = R,
            E = R);
        return e && j.forEach(function(yt) {
            return t(p, yt)
        }),
        b && Zt(p, T),
        k
    }
    function S(p, h, g, w) {
        if (typeof g == "object" && g !== null && g.type === wn && g.key === null && (g = g.props.children),
        typeof g == "object" && g !== null) {
            switch (g.$$typeof) {
            case Si:
                e: {
                    for (var k = g.key, E = h; E !== null; ) {
                        if (E.key === k) {
                            if (k = g.type,
                            k === wn) {
                                if (E.tag === 7) {
                                    n(p, E.sibling),
                                    h = i(E, g.props.children),
                                    h.return = p,
                                    p = h;
                                    break e
                                }
                            } else if (E.elementType === k || typeof k == "object" && k !== null && k.$$typeof === St && vc(k) === E.type) {
                                n(p, E.sibling),
                                h = i(E, g.props),
                                h.ref = cr(p, E, g),
                                h.return = p,
                                p = h;
                                break e
                            }
                            n(p, E);
                            break
                        } else
                            t(p, E);
                        E = E.sibling
                    }
                    g.type === wn ? (h = ln(g.props.children, p.mode, w, g.key),
                    h.return = p,
                    p = h) : (w = Zi(g.type, g.key, g.props, null, p.mode, w),
                    w.ref = cr(p, h, g),
                    w.return = p,
                    p = w)
                }
                return o(p);
            case xn:
                e: {
                    for (E = g.key; h !== null; ) {
                        if (h.key === E)
                            if (h.tag === 4 && h.stateNode.containerInfo === g.containerInfo && h.stateNode.implementation === g.implementation) {
                                n(p, h.sibling),
                                h = i(h, g.children || []),
                                h.return = p,
                                p = h;
                                break e
                            } else {
                                n(p, h);
                                break
                            }
                        else
                            t(p, h);
                        h = h.sibling
                    }
                    h = Do(g, p.mode, w),
                    h.return = p,
                    p = h
                }
                return o(p);
            case St:
                return E = g._init,
                S(p, h, E(g._payload), w)
            }
            if (mr(g))
                return y(p, h, g, w);
            if (sr(g))
                return x(p, h, g, w);
            Mi(p, g)
        }
        return typeof g == "string" && g !== "" || typeof g == "number" ? (g = "" + g,
        h !== null && h.tag === 6 ? (n(p, h.sibling),
        h = i(h, g),
        h.return = p,
        p = h) : (n(p, h),
        h = No(g, p.mode, w),
        h.return = p,
        p = h),
        o(p)) : n(p, h)
    }
    return S
}
var Hn = jh(!0)
  , Nh = jh(!1)
  , ps = $t(null)
  , ms = null
  , Nn = null
  , Ta = null;
function Ea() {
    Ta = Nn = ms = null
}
function ja(e) {
    var t = ps.current;
    B(ps),
    e._currentValue = t
}
function wl(e, t, n) {
    for (; e !== null; ) {
        var r = e.alternate;
        if ((e.childLanes & t) !== t ? (e.childLanes |= t,
        r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
        e === n)
            break;
        e = e.return
    }
}
function Bn(e, t) {
    ms = e,
    Ta = Nn = null,
    e = e.dependencies,
    e !== null && e.firstContext !== null && (e.lanes & t && (Ce = !0),
    e.firstContext = null)
}
function be(e) {
    var t = e._currentValue;
    if (Ta !== e)
        if (e = {
            context: e,
            memoizedValue: t,
            next: null
        },
        Nn === null) {
            if (ms === null)
                throw Error(C(308));
            Nn = e,
            ms.dependencies = {
                lanes: 0,
                firstContext: e
            }
        } else
            Nn = Nn.next = e;
    return t
}
var nn = null;
function Na(e) {
    nn === null ? nn = [e] : nn.push(e)
}
function Dh(e, t, n, r) {
    var i = t.interleaved;
    return i === null ? (n.next = n,
    Na(t)) : (n.next = i.next,
    i.next = n),
    t.interleaved = n,
    pt(e, r)
}
function pt(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t),
    n = e,
    e = e.return; e !== null; )
        e.childLanes |= t,
        n = e.alternate,
        n !== null && (n.childLanes |= t),
        n = e,
        e = e.return;
    return n.tag === 3 ? n.stateNode : null
}
var kt = !1;
function Da(e) {
    e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: {
            pending: null,
            interleaved: null,
            lanes: 0
        },
        effects: null
    }
}
function Ah(e, t) {
    e = e.updateQueue,
    t.updateQueue === e && (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects
    })
}
function ut(e, t) {
    return {
        eventTime: e,
        lane: t,
        tag: 0,
        payload: null,
        callback: null,
        next: null
    }
}
function Mt(e, t, n) {
    var r = e.updateQueue;
    if (r === null)
        return null;
    if (r = r.shared,
    z & 2) {
        var i = r.pending;
        return i === null ? t.next = t : (t.next = i.next,
        i.next = t),
        r.pending = t,
        pt(e, n)
    }
    return i = r.interleaved,
    i === null ? (t.next = t,
    Na(r)) : (t.next = i.next,
    i.next = t),
    r.interleaved = t,
    pt(e, n)
}
function Hi(e, t, n) {
    if (t = t.updateQueue,
    t !== null && (t = t.shared,
    (n & 4194240) !== 0)) {
        var r = t.lanes;
        r &= e.pendingLanes,
        n |= r,
        t.lanes = n,
        pa(e, n)
    }
}
function yc(e, t) {
    var n = e.updateQueue
      , r = e.alternate;
    if (r !== null && (r = r.updateQueue,
    n === r)) {
        var i = null
          , s = null;
        if (n = n.firstBaseUpdate,
        n !== null) {
            do {
                var o = {
                    eventTime: n.eventTime,
                    lane: n.lane,
                    tag: n.tag,
                    payload: n.payload,
                    callback: n.callback,
                    next: null
                };
                s === null ? i = s = o : s = s.next = o,
                n = n.next
            } while (n !== null);
            s === null ? i = s = t : s = s.next = t
        } else
            i = s = t;
        n = {
            baseState: r.baseState,
            firstBaseUpdate: i,
            lastBaseUpdate: s,
            shared: r.shared,
            effects: r.effects
        },
        e.updateQueue = n;
        return
    }
    e = n.lastBaseUpdate,
    e === null ? n.firstBaseUpdate = t : e.next = t,
    n.lastBaseUpdate = t
}
function gs(e, t, n, r) {
    var i = e.updateQueue;
    kt = !1;
    var s = i.firstBaseUpdate
      , o = i.lastBaseUpdate
      , l = i.shared.pending;
    if (l !== null) {
        i.shared.pending = null;
        var a = l
          , u = a.next;
        a.next = null,
        o === null ? s = u : o.next = u,
        o = a;
        var c = e.alternate;
        c !== null && (c = c.updateQueue,
        l = c.lastBaseUpdate,
        l !== o && (l === null ? c.firstBaseUpdate = u : l.next = u,
        c.lastBaseUpdate = a))
    }
    if (s !== null) {
        var f = i.baseState;
        o = 0,
        c = u = a = null,
        l = s;
        do {
            var d = l.lane
              , v = l.eventTime;
            if ((r & d) === d) {
                c !== null && (c = c.next = {
                    eventTime: v,
                    lane: 0,
                    tag: l.tag,
                    payload: l.payload,
                    callback: l.callback,
                    next: null
                });
                e: {
                    var y = e
                      , x = l;
                    switch (d = t,
                    v = n,
                    x.tag) {
                    case 1:
                        if (y = x.payload,
                        typeof y == "function") {
                            f = y.call(v, f, d);
                            break e
                        }
                        f = y;
                        break e;
                    case 3:
                        y.flags = y.flags & -65537 | 128;
                    case 0:
                        if (y = x.payload,
                        d = typeof y == "function" ? y.call(v, f, d) : y,
                        d == null)
                            break e;
                        f = G({}, f, d);
                        break e;
                    case 2:
                        kt = !0
                    }
                }
                l.callback !== null && l.lane !== 0 && (e.flags |= 64,
                d = i.effects,
                d === null ? i.effects = [l] : d.push(l))
            } else
                v = {
                    eventTime: v,
                    lane: d,
                    tag: l.tag,
                    payload: l.payload,
                    callback: l.callback,
                    next: null
                },
                c === null ? (u = c = v,
                a = f) : c = c.next = v,
                o |= d;
            if (l = l.next,
            l === null) {
                if (l = i.shared.pending,
                l === null)
                    break;
                d = l,
                l = d.next,
                d.next = null,
                i.lastBaseUpdate = d,
                i.shared.pending = null
            }
        } while (!0);
        if (c === null && (a = f),
        i.baseState = a,
        i.firstBaseUpdate = u,
        i.lastBaseUpdate = c,
        t = i.shared.interleaved,
        t !== null) {
            i = t;
            do
                o |= i.lane,
                i = i.next;
            while (i !== t)
        } else
            s === null && (i.shared.lanes = 0);
        dn |= o,
        e.lanes = o,
        e.memoizedState = f
    }
}
function xc(e, t, n) {
    if (e = t.effects,
    t.effects = null,
    e !== null)
        for (t = 0; t < e.length; t++) {
            var r = e[t]
              , i = r.callback;
            if (i !== null) {
                if (r.callback = null,
                r = n,
                typeof i != "function")
                    throw Error(C(191, i));
                i.call(r)
            }
        }
}
var ci = {}
  , nt = $t(ci)
  , Kr = $t(ci)
  , Gr = $t(ci);
function rn(e) {
    if (e === ci)
        throw Error(C(174));
    return e
}
function Aa(e, t) {
    switch (O(Gr, t),
    O(Kr, e),
    O(nt, ci),
    e = t.nodeType,
    e) {
    case 9:
    case 11:
        t = (t = t.documentElement) ? t.namespaceURI : el(null, "");
        break;
    default:
        e = e === 8 ? t.parentNode : t,
        t = e.namespaceURI || null,
        e = e.tagName,
        t = el(t, e)
    }
    B(nt),
    O(nt, t)
}
function Kn() {
    B(nt),
    B(Kr),
    B(Gr)
}
function Rh(e) {
    rn(Gr.current);
    var t = rn(nt.current)
      , n = el(t, e.type);
    t !== n && (O(Kr, e),
    O(nt, n))
}
function Ra(e) {
    Kr.current === e && (B(nt),
    B(Kr))
}
var W = $t(0);
function vs(e) {
    for (var t = e; t !== null; ) {
        if (t.tag === 13) {
            var n = t.memoizedState;
            if (n !== null && (n = n.dehydrated,
            n === null || n.data === "$?" || n.data === "$!"))
                return t
        } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
            if (t.flags & 128)
                return t
        } else if (t.child !== null) {
            t.child.return = t,
            t = t.child;
            continue
        }
        if (t === e)
            break;
        for (; t.sibling === null; ) {
            if (t.return === null || t.return === e)
                return null;
            t = t.return
        }
        t.sibling.return = t.return,
        t = t.sibling
    }
    return null
}
var ko = [];
function Ma() {
    for (var e = 0; e < ko.length; e++)
        ko[e]._workInProgressVersionPrimary = null;
    ko.length = 0
}
var Ki = vt.ReactCurrentDispatcher
  , Po = vt.ReactCurrentBatchConfig
  , fn = 0
  , K = null
  , ne = null
  , oe = null
  , ys = !1
  , jr = !1
  , Qr = 0
  , cy = 0;
function de() {
    throw Error(C(321))
}
function La(e, t) {
    if (t === null)
        return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
        if (!Ze(e[n], t[n]))
            return !1;
    return !0
}
function Va(e, t, n, r, i, s) {
    if (fn = s,
    K = t,
    t.memoizedState = null,
    t.updateQueue = null,
    t.lanes = 0,
    Ki.current = e === null || e.memoizedState === null ? py : my,
    e = n(r, i),
    jr) {
        s = 0;
        do {
            if (jr = !1,
            Qr = 0,
            25 <= s)
                throw Error(C(301));
            s += 1,
            oe = ne = null,
            t.updateQueue = null,
            Ki.current = gy,
            e = n(r, i)
        } while (jr)
    }
    if (Ki.current = xs,
    t = ne !== null && ne.next !== null,
    fn = 0,
    oe = ne = K = null,
    ys = !1,
    t)
        throw Error(C(300));
    return e
}
function _a() {
    var e = Qr !== 0;
    return Qr = 0,
    e
}
function Je() {
    var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
    };
    return oe === null ? K.memoizedState = oe = e : oe = oe.next = e,
    oe
}
function $e() {
    if (ne === null) {
        var e = K.alternate;
        e = e !== null ? e.memoizedState : null
    } else
        e = ne.next;
    var t = oe === null ? K.memoizedState : oe.next;
    if (t !== null)
        oe = t,
        ne = e;
    else {
        if (e === null)
            throw Error(C(310));
        ne = e,
        e = {
            memoizedState: ne.memoizedState,
            baseState: ne.baseState,
            baseQueue: ne.baseQueue,
            queue: ne.queue,
            next: null
        },
        oe === null ? K.memoizedState = oe = e : oe = oe.next = e
    }
    return oe
}
function Yr(e, t) {
    return typeof t == "function" ? t(e) : t
}
function Co(e) {
    var t = $e()
      , n = t.queue;
    if (n === null)
        throw Error(C(311));
    n.lastRenderedReducer = e;
    var r = ne
      , i = r.baseQueue
      , s = n.pending;
    if (s !== null) {
        if (i !== null) {
            var o = i.next;
            i.next = s.next,
            s.next = o
        }
        r.baseQueue = i = s,
        n.pending = null
    }
    if (i !== null) {
        s = i.next,
        r = r.baseState;
        var l = o = null
          , a = null
          , u = s;
        do {
            var c = u.lane;
            if ((fn & c) === c)
                a !== null && (a = a.next = {
                    lane: 0,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null
                }),
                r = u.hasEagerState ? u.eagerState : e(r, u.action);
            else {
                var f = {
                    lane: c,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null
                };
                a === null ? (l = a = f,
                o = r) : a = a.next = f,
                K.lanes |= c,
                dn |= c
            }
            u = u.next
        } while (u !== null && u !== s);
        a === null ? o = r : a.next = l,
        Ze(r, t.memoizedState) || (Ce = !0),
        t.memoizedState = r,
        t.baseState = o,
        t.baseQueue = a,
        n.lastRenderedState = r
    }
    if (e = n.interleaved,
    e !== null) {
        i = e;
        do
            s = i.lane,
            K.lanes |= s,
            dn |= s,
            i = i.next;
        while (i !== e)
    } else
        i === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch]
}
function To(e) {
    var t = $e()
      , n = t.queue;
    if (n === null)
        throw Error(C(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch
      , i = n.pending
      , s = t.memoizedState;
    if (i !== null) {
        n.pending = null;
        var o = i = i.next;
        do
            s = e(s, o.action),
            o = o.next;
        while (o !== i);
        Ze(s, t.memoizedState) || (Ce = !0),
        t.memoizedState = s,
        t.baseQueue === null && (t.baseState = s),
        n.lastRenderedState = s
    }
    return [s, r]
}
function Mh() {}
function Lh(e, t) {
    var n = K
      , r = $e()
      , i = t()
      , s = !Ze(r.memoizedState, i);
    if (s && (r.memoizedState = i,
    Ce = !0),
    r = r.queue,
    za(zh.bind(null, n, r, e), [e]),
    r.getSnapshot !== t || s || oe !== null && oe.memoizedState.tag & 1) {
        if (n.flags |= 2048,
        Xr(9, _h.bind(null, n, r, i, t), void 0, null),
        le === null)
            throw Error(C(349));
        fn & 30 || Vh(n, t, i)
    }
    return i
}
function Vh(e, t, n) {
    e.flags |= 16384,
    e = {
        getSnapshot: t,
        value: n
    },
    t = K.updateQueue,
    t === null ? (t = {
        lastEffect: null,
        stores: null
    },
    K.updateQueue = t,
    t.stores = [e]) : (n = t.stores,
    n === null ? t.stores = [e] : n.push(e))
}
function _h(e, t, n, r) {
    t.value = n,
    t.getSnapshot = r,
    Ih(t) && Oh(e)
}
function zh(e, t, n) {
    return n(function() {
        Ih(t) && Oh(e)
    })
}
function Ih(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
        var n = t();
        return !Ze(e, n)
    } catch {
        return !0
    }
}
function Oh(e) {
    var t = pt(e, 1);
    t !== null && Xe(t, e, 1, -1)
}
function wc(e) {
    var t = Je();
    return typeof e == "function" && (e = e()),
    t.memoizedState = t.baseState = e,
    e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Yr,
        lastRenderedState: e
    },
    t.queue = e,
    e = e.dispatch = hy.bind(null, K, e),
    [t.memoizedState, e]
}
function Xr(e, t, n, r) {
    return e = {
        tag: e,
        create: t,
        destroy: n,
        deps: r,
        next: null
    },
    t = K.updateQueue,
    t === null ? (t = {
        lastEffect: null,
        stores: null
    },
    K.updateQueue = t,
    t.lastEffect = e.next = e) : (n = t.lastEffect,
    n === null ? t.lastEffect = e.next = e : (r = n.next,
    n.next = e,
    e.next = r,
    t.lastEffect = e)),
    e
}
function Fh() {
    return $e().memoizedState
}
function Gi(e, t, n, r) {
    var i = Je();
    K.flags |= e,
    i.memoizedState = Xr(1 | t, n, void 0, r === void 0 ? null : r)
}
function Bs(e, t, n, r) {
    var i = $e();
    r = r === void 0 ? null : r;
    var s = void 0;
    if (ne !== null) {
        var o = ne.memoizedState;
        if (s = o.destroy,
        r !== null && La(r, o.deps)) {
            i.memoizedState = Xr(t, n, s, r);
            return
        }
    }
    K.flags |= e,
    i.memoizedState = Xr(1 | t, n, s, r)
}
function Sc(e, t) {
    return Gi(8390656, 8, e, t)
}
function za(e, t) {
    return Bs(2048, 8, e, t)
}
function Bh(e, t) {
    return Bs(4, 2, e, t)
}
function Uh(e, t) {
    return Bs(4, 4, e, t)
}
function bh(e, t) {
    if (typeof t == "function")
        return e = e(),
        t(e),
        function() {
            t(null)
        }
        ;
    if (t != null)
        return e = e(),
        t.current = e,
        function() {
            t.current = null
        }
}
function $h(e, t, n) {
    return n = n != null ? n.concat([e]) : null,
    Bs(4, 4, bh.bind(null, t, e), n)
}
function Ia() {}
function Wh(e, t) {
    var n = $e();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && La(t, r[1]) ? r[0] : (n.memoizedState = [e, t],
    e)
}
function Hh(e, t) {
    var n = $e();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && La(t, r[1]) ? r[0] : (e = e(),
    n.memoizedState = [e, t],
    e)
}
function Kh(e, t, n) {
    return fn & 21 ? (Ze(n, t) || (n = Zd(),
    K.lanes |= n,
    dn |= n,
    e.baseState = !0),
    t) : (e.baseState && (e.baseState = !1,
    Ce = !0),
    e.memoizedState = n)
}
function fy(e, t) {
    var n = I;
    I = n !== 0 && 4 > n ? n : 4,
    e(!0);
    var r = Po.transition;
    Po.transition = {};
    try {
        e(!1),
        t()
    } finally {
        I = n,
        Po.transition = r
    }
}
function Gh() {
    return $e().memoizedState
}
function dy(e, t, n) {
    var r = Vt(e);
    if (n = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null
    },
    Qh(e))
        Yh(t, n);
    else if (n = Dh(e, t, n, r),
    n !== null) {
        var i = xe();
        Xe(n, e, r, i),
        Xh(n, t, r)
    }
}
function hy(e, t, n) {
    var r = Vt(e)
      , i = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null
    };
    if (Qh(e))
        Yh(t, i);
    else {
        var s = e.alternate;
        if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer,
        s !== null))
            try {
                var o = t.lastRenderedState
                  , l = s(o, n);
                if (i.hasEagerState = !0,
                i.eagerState = l,
                Ze(l, o)) {
                    var a = t.interleaved;
                    a === null ? (i.next = i,
                    Na(t)) : (i.next = a.next,
                    a.next = i),
                    t.interleaved = i;
                    return
                }
            } catch {} finally {}
        n = Dh(e, t, i, r),
        n !== null && (i = xe(),
        Xe(n, e, r, i),
        Xh(n, t, r))
    }
}
function Qh(e) {
    var t = e.alternate;
    return e === K || t !== null && t === K
}
function Yh(e, t) {
    jr = ys = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next,
    n.next = t),
    e.pending = t
}
function Xh(e, t, n) {
    if (n & 4194240) {
        var r = t.lanes;
        r &= e.pendingLanes,
        n |= r,
        t.lanes = n,
        pa(e, n)
    }
}
var xs = {
    readContext: be,
    useCallback: de,
    useContext: de,
    useEffect: de,
    useImperativeHandle: de,
    useInsertionEffect: de,
    useLayoutEffect: de,
    useMemo: de,
    useReducer: de,
    useRef: de,
    useState: de,
    useDebugValue: de,
    useDeferredValue: de,
    useTransition: de,
    useMutableSource: de,
    useSyncExternalStore: de,
    useId: de,
    unstable_isNewReconciler: !1
}
  , py = {
    readContext: be,
    useCallback: function(e, t) {
        return Je().memoizedState = [e, t === void 0 ? null : t],
        e
    },
    useContext: be,
    useEffect: Sc,
    useImperativeHandle: function(e, t, n) {
        return n = n != null ? n.concat([e]) : null,
        Gi(4194308, 4, bh.bind(null, t, e), n)
    },
    useLayoutEffect: function(e, t) {
        return Gi(4194308, 4, e, t)
    },
    useInsertionEffect: function(e, t) {
        return Gi(4, 2, e, t)
    },
    useMemo: function(e, t) {
        var n = Je();
        return t = t === void 0 ? null : t,
        e = e(),
        n.memoizedState = [e, t],
        e
    },
    useReducer: function(e, t, n) {
        var r = Je();
        return t = n !== void 0 ? n(t) : t,
        r.memoizedState = r.baseState = t,
        e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: t
        },
        r.queue = e,
        e = e.dispatch = dy.bind(null, K, e),
        [r.memoizedState, e]
    },
    useRef: function(e) {
        var t = Je();
        return e = {
            current: e
        },
        t.memoizedState = e
    },
    useState: wc,
    useDebugValue: Ia,
    useDeferredValue: function(e) {
        return Je().memoizedState = e
    },
    useTransition: function() {
        var e = wc(!1)
          , t = e[0];
        return e = fy.bind(null, e[1]),
        Je().memoizedState = e,
        [t, e]
    },
    useMutableSource: function() {},
    useSyncExternalStore: function(e, t, n) {
        var r = K
          , i = Je();
        if (b) {
            if (n === void 0)
                throw Error(C(407));
            n = n()
        } else {
            if (n = t(),
            le === null)
                throw Error(C(349));
            fn & 30 || Vh(r, t, n)
        }
        i.memoizedState = n;
        var s = {
            value: n,
            getSnapshot: t
        };
        return i.queue = s,
        Sc(zh.bind(null, r, s, e), [e]),
        r.flags |= 2048,
        Xr(9, _h.bind(null, r, s, n, t), void 0, null),
        n
    },
    useId: function() {
        var e = Je()
          , t = le.identifierPrefix;
        if (b) {
            var n = at
              , r = lt;
            n = (r & ~(1 << 32 - Ye(r) - 1)).toString(32) + n,
            t = ":" + t + "R" + n,
            n = Qr++,
            0 < n && (t += "H" + n.toString(32)),
            t += ":"
        } else
            n = cy++,
            t = ":" + t + "r" + n.toString(32) + ":";
        return e.memoizedState = t
    },
    unstable_isNewReconciler: !1
}
  , my = {
    readContext: be,
    useCallback: Wh,
    useContext: be,
    useEffect: za,
    useImperativeHandle: $h,
    useInsertionEffect: Bh,
    useLayoutEffect: Uh,
    useMemo: Hh,
    useReducer: Co,
    useRef: Fh,
    useState: function() {
        return Co(Yr)
    },
    useDebugValue: Ia,
    useDeferredValue: function(e) {
        var t = $e();
        return Kh(t, ne.memoizedState, e)
    },
    useTransition: function() {
        var e = Co(Yr)[0]
          , t = $e().memoizedState;
        return [e, t]
    },
    useMutableSource: Mh,
    useSyncExternalStore: Lh,
    useId: Gh,
    unstable_isNewReconciler: !1
}
  , gy = {
    readContext: be,
    useCallback: Wh,
    useContext: be,
    useEffect: za,
    useImperativeHandle: $h,
    useInsertionEffect: Bh,
    useLayoutEffect: Uh,
    useMemo: Hh,
    useReducer: To,
    useRef: Fh,
    useState: function() {
        return To(Yr)
    },
    useDebugValue: Ia,
    useDeferredValue: function(e) {
        var t = $e();
        return ne === null ? t.memoizedState = e : Kh(t, ne.memoizedState, e)
    },
    useTransition: function() {
        var e = To(Yr)[0]
          , t = $e().memoizedState;
        return [e, t]
    },
    useMutableSource: Mh,
    useSyncExternalStore: Lh,
    useId: Gh,
    unstable_isNewReconciler: !1
};
function Ke(e, t) {
    if (e && e.defaultProps) {
        t = G({}, t),
        e = e.defaultProps;
        for (var n in e)
            t[n] === void 0 && (t[n] = e[n]);
        return t
    }
    return t
}
function Sl(e, t, n, r) {
    t = e.memoizedState,
    n = n(r, t),
    n = n == null ? t : G({}, t, n),
    e.memoizedState = n,
    e.lanes === 0 && (e.updateQueue.baseState = n)
}
var Us = {
    isMounted: function(e) {
        return (e = e._reactInternals) ? mn(e) === e : !1
    },
    enqueueSetState: function(e, t, n) {
        e = e._reactInternals;
        var r = xe()
          , i = Vt(e)
          , s = ut(r, i);
        s.payload = t,
        n != null && (s.callback = n),
        t = Mt(e, s, i),
        t !== null && (Xe(t, e, i, r),
        Hi(t, e, i))
    },
    enqueueReplaceState: function(e, t, n) {
        e = e._reactInternals;
        var r = xe()
          , i = Vt(e)
          , s = ut(r, i);
        s.tag = 1,
        s.payload = t,
        n != null && (s.callback = n),
        t = Mt(e, s, i),
        t !== null && (Xe(t, e, i, r),
        Hi(t, e, i))
    },
    enqueueForceUpdate: function(e, t) {
        e = e._reactInternals;
        var n = xe()
          , r = Vt(e)
          , i = ut(n, r);
        i.tag = 2,
        t != null && (i.callback = t),
        t = Mt(e, i, r),
        t !== null && (Xe(t, e, r, n),
        Hi(t, e, r))
    }
};
function kc(e, t, n, r, i, s, o) {
    return e = e.stateNode,
    typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, s, o) : t.prototype && t.prototype.isPureReactComponent ? !br(n, r) || !br(i, s) : !0
}
function Zh(e, t, n) {
    var r = !1
      , i = Ft
      , s = t.contextType;
    return typeof s == "object" && s !== null ? s = be(s) : (i = Ee(t) ? un : ve.current,
    r = t.contextTypes,
    s = (r = r != null) ? $n(e, i) : Ft),
    t = new t(n,s),
    e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null,
    t.updater = Us,
    e.stateNode = t,
    t._reactInternals = e,
    r && (e = e.stateNode,
    e.__reactInternalMemoizedUnmaskedChildContext = i,
    e.__reactInternalMemoizedMaskedChildContext = s),
    t
}
function Pc(e, t, n, r) {
    e = t.state,
    typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r),
    typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r),
    t.state !== e && Us.enqueueReplaceState(t, t.state, null)
}
function kl(e, t, n, r) {
    var i = e.stateNode;
    i.props = n,
    i.state = e.memoizedState,
    i.refs = {},
    Da(e);
    var s = t.contextType;
    typeof s == "object" && s !== null ? i.context = be(s) : (s = Ee(t) ? un : ve.current,
    i.context = $n(e, s)),
    i.state = e.memoizedState,
    s = t.getDerivedStateFromProps,
    typeof s == "function" && (Sl(e, t, s, n),
    i.state = e.memoizedState),
    typeof t.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (t = i.state,
    typeof i.componentWillMount == "function" && i.componentWillMount(),
    typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(),
    t !== i.state && Us.enqueueReplaceState(i, i.state, null),
    gs(e, n, i, r),
    i.state = e.memoizedState),
    typeof i.componentDidMount == "function" && (e.flags |= 4194308)
}
function Gn(e, t) {
    try {
        var n = ""
          , r = t;
        do
            n += Wg(r),
            r = r.return;
        while (r);
        var i = n
    } catch (s) {
        i = `
Error generating stack: ` + s.message + `
` + s.stack
    }
    return {
        value: e,
        source: t,
        stack: i,
        digest: null
    }
}
function Eo(e, t, n) {
    return {
        value: e,
        source: null,
        stack: n ?? null,
        digest: t ?? null
    }
}
function Pl(e, t) {
    try {
        console.error(t.value)
    } catch (n) {
        setTimeout(function() {
            throw n
        })
    }
}
var vy = typeof WeakMap == "function" ? WeakMap : Map;
function qh(e, t, n) {
    n = ut(-1, n),
    n.tag = 3,
    n.payload = {
        element: null
    };
    var r = t.value;
    return n.callback = function() {
        Ss || (Ss = !0,
        Ll = r),
        Pl(e, t)
    }
    ,
    n
}
function Jh(e, t, n) {
    n = ut(-1, n),
    n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
        var i = t.value;
        n.payload = function() {
            return r(i)
        }
        ,
        n.callback = function() {
            Pl(e, t)
        }
    }
    var s = e.stateNode;
    return s !== null && typeof s.componentDidCatch == "function" && (n.callback = function() {
        Pl(e, t),
        typeof r != "function" && (Lt === null ? Lt = new Set([this]) : Lt.add(this));
        var o = t.stack;
        this.componentDidCatch(t.value, {
            componentStack: o !== null ? o : ""
        })
    }
    ),
    n
}
function Cc(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
        r = e.pingCache = new vy;
        var i = new Set;
        r.set(t, i)
    } else
        i = r.get(t),
        i === void 0 && (i = new Set,
        r.set(t, i));
    i.has(n) || (i.add(n),
    e = Ry.bind(null, e, t, n),
    t.then(e, e))
}
function Tc(e) {
    do {
        var t;
        if ((t = e.tag === 13) && (t = e.memoizedState,
        t = t !== null ? t.dehydrated !== null : !0),
        t)
            return e;
        e = e.return
    } while (e !== null);
    return null
}
function Ec(e, t, n, r, i) {
    return e.mode & 1 ? (e.flags |= 65536,
    e.lanes = i,
    e) : (e === t ? e.flags |= 65536 : (e.flags |= 128,
    n.flags |= 131072,
    n.flags &= -52805,
    n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = ut(-1, 1),
    t.tag = 2,
    Mt(n, t, 1))),
    n.lanes |= 1),
    e)
}
var yy = vt.ReactCurrentOwner
  , Ce = !1;
function ye(e, t, n, r) {
    t.child = e === null ? Nh(t, null, n, r) : Hn(t, e.child, n, r)
}
function jc(e, t, n, r, i) {
    n = n.render;
    var s = t.ref;
    return Bn(t, i),
    r = Va(e, t, n, r, s, i),
    n = _a(),
    e !== null && !Ce ? (t.updateQueue = e.updateQueue,
    t.flags &= -2053,
    e.lanes &= ~i,
    mt(e, t, i)) : (b && n && ka(t),
    t.flags |= 1,
    ye(e, t, r, i),
    t.child)
}
function Nc(e, t, n, r, i) {
    if (e === null) {
        var s = n.type;
        return typeof s == "function" && !Ha(s) && s.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15,
        t.type = s,
        ep(e, t, s, r, i)) : (e = Zi(n.type, null, r, t, t.mode, i),
        e.ref = t.ref,
        e.return = t,
        t.child = e)
    }
    if (s = e.child,
    !(e.lanes & i)) {
        var o = s.memoizedProps;
        if (n = n.compare,
        n = n !== null ? n : br,
        n(o, r) && e.ref === t.ref)
            return mt(e, t, i)
    }
    return t.flags |= 1,
    e = _t(s, r),
    e.ref = t.ref,
    e.return = t,
    t.child = e
}
function ep(e, t, n, r, i) {
    if (e !== null) {
        var s = e.memoizedProps;
        if (br(s, r) && e.ref === t.ref)
            if (Ce = !1,
            t.pendingProps = r = s,
            (e.lanes & i) !== 0)
                e.flags & 131072 && (Ce = !0);
            else
                return t.lanes = e.lanes,
                mt(e, t, i)
    }
    return Cl(e, t, n, r, i)
}
function tp(e, t, n) {
    var r = t.pendingProps
      , i = r.children
      , s = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden")
        if (!(t.mode & 1))
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            },
            O(An, Ne),
            Ne |= n;
        else {
            if (!(n & 1073741824))
                return e = s !== null ? s.baseLanes | n : n,
                t.lanes = t.childLanes = 1073741824,
                t.memoizedState = {
                    baseLanes: e,
                    cachePool: null,
                    transitions: null
                },
                t.updateQueue = null,
                O(An, Ne),
                Ne |= e,
                null;
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            },
            r = s !== null ? s.baseLanes : n,
            O(An, Ne),
            Ne |= r
        }
    else
        s !== null ? (r = s.baseLanes | n,
        t.memoizedState = null) : r = n,
        O(An, Ne),
        Ne |= r;
    return ye(e, t, i, n),
    t.child
}
function np(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512,
    t.flags |= 2097152)
}
function Cl(e, t, n, r, i) {
    var s = Ee(n) ? un : ve.current;
    return s = $n(t, s),
    Bn(t, i),
    n = Va(e, t, n, r, s, i),
    r = _a(),
    e !== null && !Ce ? (t.updateQueue = e.updateQueue,
    t.flags &= -2053,
    e.lanes &= ~i,
    mt(e, t, i)) : (b && r && ka(t),
    t.flags |= 1,
    ye(e, t, n, i),
    t.child)
}
function Dc(e, t, n, r, i) {
    if (Ee(n)) {
        var s = !0;
        fs(t)
    } else
        s = !1;
    if (Bn(t, i),
    t.stateNode === null)
        Qi(e, t),
        Zh(t, n, r),
        kl(t, n, r, i),
        r = !0;
    else if (e === null) {
        var o = t.stateNode
          , l = t.memoizedProps;
        o.props = l;
        var a = o.context
          , u = n.contextType;
        typeof u == "object" && u !== null ? u = be(u) : (u = Ee(n) ? un : ve.current,
        u = $n(t, u));
        var c = n.getDerivedStateFromProps
          , f = typeof c == "function" || typeof o.getSnapshotBeforeUpdate == "function";
        f || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (l !== r || a !== u) && Pc(t, o, r, u),
        kt = !1;
        var d = t.memoizedState;
        o.state = d,
        gs(t, r, o, i),
        a = t.memoizedState,
        l !== r || d !== a || Te.current || kt ? (typeof c == "function" && (Sl(t, n, c, r),
        a = t.memoizedState),
        (l = kt || kc(t, n, l, r, d, a, u)) ? (f || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(),
        typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()),
        typeof o.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308),
        t.memoizedProps = r,
        t.memoizedState = a),
        o.props = r,
        o.state = a,
        o.context = u,
        r = l) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308),
        r = !1)
    } else {
        o = t.stateNode,
        Ah(e, t),
        l = t.memoizedProps,
        u = t.type === t.elementType ? l : Ke(t.type, l),
        o.props = u,
        f = t.pendingProps,
        d = o.context,
        a = n.contextType,
        typeof a == "object" && a !== null ? a = be(a) : (a = Ee(n) ? un : ve.current,
        a = $n(t, a));
        var v = n.getDerivedStateFromProps;
        (c = typeof v == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (l !== f || d !== a) && Pc(t, o, r, a),
        kt = !1,
        d = t.memoizedState,
        o.state = d,
        gs(t, r, o, i);
        var y = t.memoizedState;
        l !== f || d !== y || Te.current || kt ? (typeof v == "function" && (Sl(t, n, v, r),
        y = t.memoizedState),
        (u = kt || kc(t, n, u, r, d, y, a) || !1) ? (c || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(r, y, a),
        typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(r, y, a)),
        typeof o.componentDidUpdate == "function" && (t.flags |= 4),
        typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || l === e.memoizedProps && d === e.memoizedState || (t.flags |= 4),
        typeof o.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && d === e.memoizedState || (t.flags |= 1024),
        t.memoizedProps = r,
        t.memoizedState = y),
        o.props = r,
        o.state = y,
        o.context = a,
        r = u) : (typeof o.componentDidUpdate != "function" || l === e.memoizedProps && d === e.memoizedState || (t.flags |= 4),
        typeof o.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && d === e.memoizedState || (t.flags |= 1024),
        r = !1)
    }
    return Tl(e, t, n, r, s, i)
}
function Tl(e, t, n, r, i, s) {
    np(e, t);
    var o = (t.flags & 128) !== 0;
    if (!r && !o)
        return i && pc(t, n, !1),
        mt(e, t, s);
    r = t.stateNode,
    yy.current = t;
    var l = o && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1,
    e !== null && o ? (t.child = Hn(t, e.child, null, s),
    t.child = Hn(t, null, l, s)) : ye(e, t, l, s),
    t.memoizedState = r.state,
    i && pc(t, n, !0),
    t.child
}
function rp(e) {
    var t = e.stateNode;
    t.pendingContext ? hc(e, t.pendingContext, t.pendingContext !== t.context) : t.context && hc(e, t.context, !1),
    Aa(e, t.containerInfo)
}
function Ac(e, t, n, r, i) {
    return Wn(),
    Ca(i),
    t.flags |= 256,
    ye(e, t, n, r),
    t.child
}
var El = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0
};
function jl(e) {
    return {
        baseLanes: e,
        cachePool: null,
        transitions: null
    }
}
function ip(e, t, n) {
    var r = t.pendingProps, i = W.current, s = !1, o = (t.flags & 128) !== 0, l;
    if ((l = o) || (l = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0),
    l ? (s = !0,
    t.flags &= -129) : (e === null || e.memoizedState !== null) && (i |= 1),
    O(W, i & 1),
    e === null)
        return xl(t),
        e = t.memoizedState,
        e !== null && (e = e.dehydrated,
        e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1,
        null) : (o = r.children,
        e = r.fallback,
        s ? (r = t.mode,
        s = t.child,
        o = {
            mode: "hidden",
            children: o
        },
        !(r & 1) && s !== null ? (s.childLanes = 0,
        s.pendingProps = o) : s = Ws(o, r, 0, null),
        e = ln(e, r, n, null),
        s.return = t,
        e.return = t,
        s.sibling = e,
        t.child = s,
        t.child.memoizedState = jl(n),
        t.memoizedState = El,
        e) : Oa(t, o));
    if (i = e.memoizedState,
    i !== null && (l = i.dehydrated,
    l !== null))
        return xy(e, t, o, r, l, i, n);
    if (s) {
        s = r.fallback,
        o = t.mode,
        i = e.child,
        l = i.sibling;
        var a = {
            mode: "hidden",
            children: r.children
        };
        return !(o & 1) && t.child !== i ? (r = t.child,
        r.childLanes = 0,
        r.pendingProps = a,
        t.deletions = null) : (r = _t(i, a),
        r.subtreeFlags = i.subtreeFlags & 14680064),
        l !== null ? s = _t(l, s) : (s = ln(s, o, n, null),
        s.flags |= 2),
        s.return = t,
        r.return = t,
        r.sibling = s,
        t.child = r,
        r = s,
        s = t.child,
        o = e.child.memoizedState,
        o = o === null ? jl(n) : {
            baseLanes: o.baseLanes | n,
            cachePool: null,
            transitions: o.transitions
        },
        s.memoizedState = o,
        s.childLanes = e.childLanes & ~n,
        t.memoizedState = El,
        r
    }
    return s = e.child,
    e = s.sibling,
    r = _t(s, {
        mode: "visible",
        children: r.children
    }),
    !(t.mode & 1) && (r.lanes = n),
    r.return = t,
    r.sibling = null,
    e !== null && (n = t.deletions,
    n === null ? (t.deletions = [e],
    t.flags |= 16) : n.push(e)),
    t.child = r,
    t.memoizedState = null,
    r
}
function Oa(e, t) {
    return t = Ws({
        mode: "visible",
        children: t
    }, e.mode, 0, null),
    t.return = e,
    e.child = t
}
function Li(e, t, n, r) {
    return r !== null && Ca(r),
    Hn(t, e.child, null, n),
    e = Oa(t, t.pendingProps.children),
    e.flags |= 2,
    t.memoizedState = null,
    e
}
function xy(e, t, n, r, i, s, o) {
    if (n)
        return t.flags & 256 ? (t.flags &= -257,
        r = Eo(Error(C(422))),
        Li(e, t, o, r)) : t.memoizedState !== null ? (t.child = e.child,
        t.flags |= 128,
        null) : (s = r.fallback,
        i = t.mode,
        r = Ws({
            mode: "visible",
            children: r.children
        }, i, 0, null),
        s = ln(s, i, o, null),
        s.flags |= 2,
        r.return = t,
        s.return = t,
        r.sibling = s,
        t.child = r,
        t.mode & 1 && Hn(t, e.child, null, o),
        t.child.memoizedState = jl(o),
        t.memoizedState = El,
        s);
    if (!(t.mode & 1))
        return Li(e, t, o, null);
    if (i.data === "$!") {
        if (r = i.nextSibling && i.nextSibling.dataset,
        r)
            var l = r.dgst;
        return r = l,
        s = Error(C(419)),
        r = Eo(s, r, void 0),
        Li(e, t, o, r)
    }
    if (l = (o & e.childLanes) !== 0,
    Ce || l) {
        if (r = le,
        r !== null) {
            switch (o & -o) {
            case 4:
                i = 2;
                break;
            case 16:
                i = 8;
                break;
            case 64:
            case 128:
            case 256:
            case 512:
            case 1024:
            case 2048:
            case 4096:
            case 8192:
            case 16384:
            case 32768:
            case 65536:
            case 131072:
            case 262144:
            case 524288:
            case 1048576:
            case 2097152:
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
            case 67108864:
                i = 32;
                break;
            case 536870912:
                i = 268435456;
                break;
            default:
                i = 0
            }
            i = i & (r.suspendedLanes | o) ? 0 : i,
            i !== 0 && i !== s.retryLane && (s.retryLane = i,
            pt(e, i),
            Xe(r, e, i, -1))
        }
        return Wa(),
        r = Eo(Error(C(421))),
        Li(e, t, o, r)
    }
    return i.data === "$?" ? (t.flags |= 128,
    t.child = e.child,
    t = My.bind(null, e),
    i._reactRetry = t,
    null) : (e = s.treeContext,
    De = Rt(i.nextSibling),
    Ae = t,
    b = !0,
    Qe = null,
    e !== null && (Oe[Fe++] = lt,
    Oe[Fe++] = at,
    Oe[Fe++] = cn,
    lt = e.id,
    at = e.overflow,
    cn = t),
    t = Oa(t, r.children),
    t.flags |= 4096,
    t)
}
function Rc(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t),
    wl(e.return, t, n)
}
function jo(e, t, n, r, i) {
    var s = e.memoizedState;
    s === null ? e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: i
    } : (s.isBackwards = t,
    s.rendering = null,
    s.renderingStartTime = 0,
    s.last = r,
    s.tail = n,
    s.tailMode = i)
}
function sp(e, t, n) {
    var r = t.pendingProps
      , i = r.revealOrder
      , s = r.tail;
    if (ye(e, t, r.children, n),
    r = W.current,
    r & 2)
        r = r & 1 | 2,
        t.flags |= 128;
    else {
        if (e !== null && e.flags & 128)
            e: for (e = t.child; e !== null; ) {
                if (e.tag === 13)
                    e.memoizedState !== null && Rc(e, n, t);
                else if (e.tag === 19)
                    Rc(e, n, t);
                else if (e.child !== null) {
                    e.child.return = e,
                    e = e.child;
                    continue
                }
                if (e === t)
                    break e;
                for (; e.sibling === null; ) {
                    if (e.return === null || e.return === t)
                        break e;
                    e = e.return
                }
                e.sibling.return = e.return,
                e = e.sibling
            }
        r &= 1
    }
    if (O(W, r),
    !(t.mode & 1))
        t.memoizedState = null;
    else
        switch (i) {
        case "forwards":
            for (n = t.child,
            i = null; n !== null; )
                e = n.alternate,
                e !== null && vs(e) === null && (i = n),
                n = n.sibling;
            n = i,
            n === null ? (i = t.child,
            t.child = null) : (i = n.sibling,
            n.sibling = null),
            jo(t, !1, i, n, s);
            break;
        case "backwards":
            for (n = null,
            i = t.child,
            t.child = null; i !== null; ) {
                if (e = i.alternate,
                e !== null && vs(e) === null) {
                    t.child = i;
                    break
                }
                e = i.sibling,
                i.sibling = n,
                n = i,
                i = e
            }
            jo(t, !0, n, null, s);
            break;
        case "together":
            jo(t, !1, null, null, void 0);
            break;
        default:
            t.memoizedState = null
        }
    return t.child
}
function Qi(e, t) {
    !(t.mode & 1) && e !== null && (e.alternate = null,
    t.alternate = null,
    t.flags |= 2)
}
function mt(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies),
    dn |= t.lanes,
    !(n & t.childLanes))
        return null;
    if (e !== null && t.child !== e.child)
        throw Error(C(153));
    if (t.child !== null) {
        for (e = t.child,
        n = _t(e, e.pendingProps),
        t.child = n,
        n.return = t; e.sibling !== null; )
            e = e.sibling,
            n = n.sibling = _t(e, e.pendingProps),
            n.return = t;
        n.sibling = null
    }
    return t.child
}
function wy(e, t, n) {
    switch (t.tag) {
    case 3:
        rp(t),
        Wn();
        break;
    case 5:
        Rh(t);
        break;
    case 1:
        Ee(t.type) && fs(t);
        break;
    case 4:
        Aa(t, t.stateNode.containerInfo);
        break;
    case 10:
        var r = t.type._context
          , i = t.memoizedProps.value;
        O(ps, r._currentValue),
        r._currentValue = i;
        break;
    case 13:
        if (r = t.memoizedState,
        r !== null)
            return r.dehydrated !== null ? (O(W, W.current & 1),
            t.flags |= 128,
            null) : n & t.child.childLanes ? ip(e, t, n) : (O(W, W.current & 1),
            e = mt(e, t, n),
            e !== null ? e.sibling : null);
        O(W, W.current & 1);
        break;
    case 19:
        if (r = (n & t.childLanes) !== 0,
        e.flags & 128) {
            if (r)
                return sp(e, t, n);
            t.flags |= 128
        }
        if (i = t.memoizedState,
        i !== null && (i.rendering = null,
        i.tail = null,
        i.lastEffect = null),
        O(W, W.current),
        r)
            break;
        return null;
    case 22:
    case 23:
        return t.lanes = 0,
        tp(e, t, n)
    }
    return mt(e, t, n)
}
var op, Nl, lp, ap;
op = function(e, t) {
    for (var n = t.child; n !== null; ) {
        if (n.tag === 5 || n.tag === 6)
            e.appendChild(n.stateNode);
        else if (n.tag !== 4 && n.child !== null) {
            n.child.return = n,
            n = n.child;
            continue
        }
        if (n === t)
            break;
        for (; n.sibling === null; ) {
            if (n.return === null || n.return === t)
                return;
            n = n.return
        }
        n.sibling.return = n.return,
        n = n.sibling
    }
}
;
Nl = function() {}
;
lp = function(e, t, n, r) {
    var i = e.memoizedProps;
    if (i !== r) {
        e = t.stateNode,
        rn(nt.current);
        var s = null;
        switch (n) {
        case "input":
            i = Xo(e, i),
            r = Xo(e, r),
            s = [];
            break;
        case "select":
            i = G({}, i, {
                value: void 0
            }),
            r = G({}, r, {
                value: void 0
            }),
            s = [];
            break;
        case "textarea":
            i = Jo(e, i),
            r = Jo(e, r),
            s = [];
            break;
        default:
            typeof i.onClick != "function" && typeof r.onClick == "function" && (e.onclick = us)
        }
        tl(n, r);
        var o;
        n = null;
        for (u in i)
            if (!r.hasOwnProperty(u) && i.hasOwnProperty(u) && i[u] != null)
                if (u === "style") {
                    var l = i[u];
                    for (o in l)
                        l.hasOwnProperty(o) && (n || (n = {}),
                        n[o] = "")
                } else
                    u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (_r.hasOwnProperty(u) ? s || (s = []) : (s = s || []).push(u, null));
        for (u in r) {
            var a = r[u];
            if (l = i != null ? i[u] : void 0,
            r.hasOwnProperty(u) && a !== l && (a != null || l != null))
                if (u === "style")
                    if (l) {
                        for (o in l)
                            !l.hasOwnProperty(o) || a && a.hasOwnProperty(o) || (n || (n = {}),
                            n[o] = "");
                        for (o in a)
                            a.hasOwnProperty(o) && l[o] !== a[o] && (n || (n = {}),
                            n[o] = a[o])
                    } else
                        n || (s || (s = []),
                        s.push(u, n)),
                        n = a;
                else
                    u === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0,
                    l = l ? l.__html : void 0,
                    a != null && l !== a && (s = s || []).push(u, a)) : u === "children" ? typeof a != "string" && typeof a != "number" || (s = s || []).push(u, "" + a) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (_r.hasOwnProperty(u) ? (a != null && u === "onScroll" && F("scroll", e),
                    s || l === a || (s = [])) : (s = s || []).push(u, a))
        }
        n && (s = s || []).push("style", n);
        var u = s;
        (t.updateQueue = u) && (t.flags |= 4)
    }
}
;
ap = function(e, t, n, r) {
    n !== r && (t.flags |= 4)
}
;
function fr(e, t) {
    if (!b)
        switch (e.tailMode) {
        case "hidden":
            t = e.tail;
            for (var n = null; t !== null; )
                t.alternate !== null && (n = t),
                t = t.sibling;
            n === null ? e.tail = null : n.sibling = null;
            break;
        case "collapsed":
            n = e.tail;
            for (var r = null; n !== null; )
                n.alternate !== null && (r = n),
                n = n.sibling;
            r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null
        }
}
function he(e) {
    var t = e.alternate !== null && e.alternate.child === e.child
      , n = 0
      , r = 0;
    if (t)
        for (var i = e.child; i !== null; )
            n |= i.lanes | i.childLanes,
            r |= i.subtreeFlags & 14680064,
            r |= i.flags & 14680064,
            i.return = e,
            i = i.sibling;
    else
        for (i = e.child; i !== null; )
            n |= i.lanes | i.childLanes,
            r |= i.subtreeFlags,
            r |= i.flags,
            i.return = e,
            i = i.sibling;
    return e.subtreeFlags |= r,
    e.childLanes = n,
    t
}
function Sy(e, t, n) {
    var r = t.pendingProps;
    switch (Pa(t),
    t.tag) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
        return he(t),
        null;
    case 1:
        return Ee(t.type) && cs(),
        he(t),
        null;
    case 3:
        return r = t.stateNode,
        Kn(),
        B(Te),
        B(ve),
        Ma(),
        r.pendingContext && (r.context = r.pendingContext,
        r.pendingContext = null),
        (e === null || e.child === null) && (Ri(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024,
        Qe !== null && (zl(Qe),
        Qe = null))),
        Nl(e, t),
        he(t),
        null;
    case 5:
        Ra(t);
        var i = rn(Gr.current);
        if (n = t.type,
        e !== null && t.stateNode != null)
            lp(e, t, n, r, i),
            e.ref !== t.ref && (t.flags |= 512,
            t.flags |= 2097152);
        else {
            if (!r) {
                if (t.stateNode === null)
                    throw Error(C(166));
                return he(t),
                null
            }
            if (e = rn(nt.current),
            Ri(t)) {
                r = t.stateNode,
                n = t.type;
                var s = t.memoizedProps;
                switch (r[et] = t,
                r[Hr] = s,
                e = (t.mode & 1) !== 0,
                n) {
                case "dialog":
                    F("cancel", r),
                    F("close", r);
                    break;
                case "iframe":
                case "object":
                case "embed":
                    F("load", r);
                    break;
                case "video":
                case "audio":
                    for (i = 0; i < vr.length; i++)
                        F(vr[i], r);
                    break;
                case "source":
                    F("error", r);
                    break;
                case "img":
                case "image":
                case "link":
                    F("error", r),
                    F("load", r);
                    break;
                case "details":
                    F("toggle", r);
                    break;
                case "input":
                    Bu(r, s),
                    F("invalid", r);
                    break;
                case "select":
                    r._wrapperState = {
                        wasMultiple: !!s.multiple
                    },
                    F("invalid", r);
                    break;
                case "textarea":
                    bu(r, s),
                    F("invalid", r)
                }
                tl(n, s),
                i = null;
                for (var o in s)
                    if (s.hasOwnProperty(o)) {
                        var l = s[o];
                        o === "children" ? typeof l == "string" ? r.textContent !== l && (s.suppressHydrationWarning !== !0 && Ai(r.textContent, l, e),
                        i = ["children", l]) : typeof l == "number" && r.textContent !== "" + l && (s.suppressHydrationWarning !== !0 && Ai(r.textContent, l, e),
                        i = ["children", "" + l]) : _r.hasOwnProperty(o) && l != null && o === "onScroll" && F("scroll", r)
                    }
                switch (n) {
                case "input":
                    ki(r),
                    Uu(r, s, !0);
                    break;
                case "textarea":
                    ki(r),
                    $u(r);
                    break;
                case "select":
                case "option":
                    break;
                default:
                    typeof s.onClick == "function" && (r.onclick = us)
                }
                r = i,
                t.updateQueue = r,
                r !== null && (t.flags |= 4)
            } else {
                o = i.nodeType === 9 ? i : i.ownerDocument,
                e === "http://www.w3.org/1999/xhtml" && (e = zd(n)),
                e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = o.createElement("div"),
                e.innerHTML = "<script><\/script>",
                e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = o.createElement(n, {
                    is: r.is
                }) : (e = o.createElement(n),
                n === "select" && (o = e,
                r.multiple ? o.multiple = !0 : r.size && (o.size = r.size))) : e = o.createElementNS(e, n),
                e[et] = t,
                e[Hr] = r,
                op(e, t, !1, !1),
                t.stateNode = e;
                e: {
                    switch (o = nl(n, r),
                    n) {
                    case "dialog":
                        F("cancel", e),
                        F("close", e),
                        i = r;
                        break;
                    case "iframe":
                    case "object":
                    case "embed":
                        F("load", e),
                        i = r;
                        break;
                    case "video":
                    case "audio":
                        for (i = 0; i < vr.length; i++)
                            F(vr[i], e);
                        i = r;
                        break;
                    case "source":
                        F("error", e),
                        i = r;
                        break;
                    case "img":
                    case "image":
                    case "link":
                        F("error", e),
                        F("load", e),
                        i = r;
                        break;
                    case "details":
                        F("toggle", e),
                        i = r;
                        break;
                    case "input":
                        Bu(e, r),
                        i = Xo(e, r),
                        F("invalid", e);
                        break;
                    case "option":
                        i = r;
                        break;
                    case "select":
                        e._wrapperState = {
                            wasMultiple: !!r.multiple
                        },
                        i = G({}, r, {
                            value: void 0
                        }),
                        F("invalid", e);
                        break;
                    case "textarea":
                        bu(e, r),
                        i = Jo(e, r),
                        F("invalid", e);
                        break;
                    default:
                        i = r
                    }
                    tl(n, i),
                    l = i;
                    for (s in l)
                        if (l.hasOwnProperty(s)) {
                            var a = l[s];
                            s === "style" ? Fd(e, a) : s === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0,
                            a != null && Id(e, a)) : s === "children" ? typeof a == "string" ? (n !== "textarea" || a !== "") && zr(e, a) : typeof a == "number" && zr(e, "" + a) : s !== "suppressContentEditableWarning" && s !== "suppressHydrationWarning" && s !== "autoFocus" && (_r.hasOwnProperty(s) ? a != null && s === "onScroll" && F("scroll", e) : a != null && aa(e, s, a, o))
                        }
                    switch (n) {
                    case "input":
                        ki(e),
                        Uu(e, r, !1);
                        break;
                    case "textarea":
                        ki(e),
                        $u(e);
                        break;
                    case "option":
                        r.value != null && e.setAttribute("value", "" + Ot(r.value));
                        break;
                    case "select":
                        e.multiple = !!r.multiple,
                        s = r.value,
                        s != null ? zn(e, !!r.multiple, s, !1) : r.defaultValue != null && zn(e, !!r.multiple, r.defaultValue, !0);
                        break;
                    default:
                        typeof i.onClick == "function" && (e.onclick = us)
                    }
                    switch (n) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                        r = !!r.autoFocus;
                        break e;
                    case "img":
                        r = !0;
                        break e;
                    default:
                        r = !1
                    }
                }
                r && (t.flags |= 4)
            }
            t.ref !== null && (t.flags |= 512,
            t.flags |= 2097152)
        }
        return he(t),
        null;
    case 6:
        if (e && t.stateNode != null)
            ap(e, t, e.memoizedProps, r);
        else {
            if (typeof r != "string" && t.stateNode === null)
                throw Error(C(166));
            if (n = rn(Gr.current),
            rn(nt.current),
            Ri(t)) {
                if (r = t.stateNode,
                n = t.memoizedProps,
                r[et] = t,
                (s = r.nodeValue !== n) && (e = Ae,
                e !== null))
                    switch (e.tag) {
                    case 3:
                        Ai(r.nodeValue, n, (e.mode & 1) !== 0);
                        break;
                    case 5:
                        e.memoizedProps.suppressHydrationWarning !== !0 && Ai(r.nodeValue, n, (e.mode & 1) !== 0)
                    }
                s && (t.flags |= 4)
            } else
                r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r),
                r[et] = t,
                t.stateNode = r
        }
        return he(t),
        null;
    case 13:
        if (B(W),
        r = t.memoizedState,
        e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            if (b && De !== null && t.mode & 1 && !(t.flags & 128))
                Eh(),
                Wn(),
                t.flags |= 98560,
                s = !1;
            else if (s = Ri(t),
            r !== null && r.dehydrated !== null) {
                if (e === null) {
                    if (!s)
                        throw Error(C(318));
                    if (s = t.memoizedState,
                    s = s !== null ? s.dehydrated : null,
                    !s)
                        throw Error(C(317));
                    s[et] = t
                } else
                    Wn(),
                    !(t.flags & 128) && (t.memoizedState = null),
                    t.flags |= 4;
                he(t),
                s = !1
            } else
                Qe !== null && (zl(Qe),
                Qe = null),
                s = !0;
            if (!s)
                return t.flags & 65536 ? t : null
        }
        return t.flags & 128 ? (t.lanes = n,
        t) : (r = r !== null,
        r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192,
        t.mode & 1 && (e === null || W.current & 1 ? re === 0 && (re = 3) : Wa())),
        t.updateQueue !== null && (t.flags |= 4),
        he(t),
        null);
    case 4:
        return Kn(),
        Nl(e, t),
        e === null && $r(t.stateNode.containerInfo),
        he(t),
        null;
    case 10:
        return ja(t.type._context),
        he(t),
        null;
    case 17:
        return Ee(t.type) && cs(),
        he(t),
        null;
    case 19:
        if (B(W),
        s = t.memoizedState,
        s === null)
            return he(t),
            null;
        if (r = (t.flags & 128) !== 0,
        o = s.rendering,
        o === null)
            if (r)
                fr(s, !1);
            else {
                if (re !== 0 || e !== null && e.flags & 128)
                    for (e = t.child; e !== null; ) {
                        if (o = vs(e),
                        o !== null) {
                            for (t.flags |= 128,
                            fr(s, !1),
                            r = o.updateQueue,
                            r !== null && (t.updateQueue = r,
                            t.flags |= 4),
                            t.subtreeFlags = 0,
                            r = n,
                            n = t.child; n !== null; )
                                s = n,
                                e = r,
                                s.flags &= 14680066,
                                o = s.alternate,
                                o === null ? (s.childLanes = 0,
                                s.lanes = e,
                                s.child = null,
                                s.subtreeFlags = 0,
                                s.memoizedProps = null,
                                s.memoizedState = null,
                                s.updateQueue = null,
                                s.dependencies = null,
                                s.stateNode = null) : (s.childLanes = o.childLanes,
                                s.lanes = o.lanes,
                                s.child = o.child,
                                s.subtreeFlags = 0,
                                s.deletions = null,
                                s.memoizedProps = o.memoizedProps,
                                s.memoizedState = o.memoizedState,
                                s.updateQueue = o.updateQueue,
                                s.type = o.type,
                                e = o.dependencies,
                                s.dependencies = e === null ? null : {
                                    lanes: e.lanes,
                                    firstContext: e.firstContext
                                }),
                                n = n.sibling;
                            return O(W, W.current & 1 | 2),
                            t.child
                        }
                        e = e.sibling
                    }
                s.tail !== null && q() > Qn && (t.flags |= 128,
                r = !0,
                fr(s, !1),
                t.lanes = 4194304)
            }
        else {
            if (!r)
                if (e = vs(o),
                e !== null) {
                    if (t.flags |= 128,
                    r = !0,
                    n = e.updateQueue,
                    n !== null && (t.updateQueue = n,
                    t.flags |= 4),
                    fr(s, !0),
                    s.tail === null && s.tailMode === "hidden" && !o.alternate && !b)
                        return he(t),
                        null
                } else
                    2 * q() - s.renderingStartTime > Qn && n !== 1073741824 && (t.flags |= 128,
                    r = !0,
                    fr(s, !1),
                    t.lanes = 4194304);
            s.isBackwards ? (o.sibling = t.child,
            t.child = o) : (n = s.last,
            n !== null ? n.sibling = o : t.child = o,
            s.last = o)
        }
        return s.tail !== null ? (t = s.tail,
        s.rendering = t,
        s.tail = t.sibling,
        s.renderingStartTime = q(),
        t.sibling = null,
        n = W.current,
        O(W, r ? n & 1 | 2 : n & 1),
        t) : (he(t),
        null);
    case 22:
    case 23:
        return $a(),
        r = t.memoizedState !== null,
        e !== null && e.memoizedState !== null !== r && (t.flags |= 8192),
        r && t.mode & 1 ? Ne & 1073741824 && (he(t),
        t.subtreeFlags & 6 && (t.flags |= 8192)) : he(t),
        null;
    case 24:
        return null;
    case 25:
        return null
    }
    throw Error(C(156, t.tag))
}
function ky(e, t) {
    switch (Pa(t),
    t.tag) {
    case 1:
        return Ee(t.type) && cs(),
        e = t.flags,
        e & 65536 ? (t.flags = e & -65537 | 128,
        t) : null;
    case 3:
        return Kn(),
        B(Te),
        B(ve),
        Ma(),
        e = t.flags,
        e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128,
        t) : null;
    case 5:
        return Ra(t),
        null;
    case 13:
        if (B(W),
        e = t.memoizedState,
        e !== null && e.dehydrated !== null) {
            if (t.alternate === null)
                throw Error(C(340));
            Wn()
        }
        return e = t.flags,
        e & 65536 ? (t.flags = e & -65537 | 128,
        t) : null;
    case 19:
        return B(W),
        null;
    case 4:
        return Kn(),
        null;
    case 10:
        return ja(t.type._context),
        null;
    case 22:
    case 23:
        return $a(),
        null;
    case 24:
        return null;
    default:
        return null
    }
}
var Vi = !1
  , me = !1
  , Py = typeof WeakSet == "function" ? WeakSet : Set
  , D = null;
function Dn(e, t) {
    var n = e.ref;
    if (n !== null)
        if (typeof n == "function")
            try {
                n(null)
            } catch (r) {
                Y(e, t, r)
            }
        else
            n.current = null
}
function Dl(e, t, n) {
    try {
        n()
    } catch (r) {
        Y(e, t, r)
    }
}
var Mc = !1;
function Cy(e, t) {
    if (dl = os,
    e = hh(),
    Sa(e)) {
        if ("selectionStart"in e)
            var n = {
                start: e.selectionStart,
                end: e.selectionEnd
            };
        else
            e: {
                n = (n = e.ownerDocument) && n.defaultView || window;
                var r = n.getSelection && n.getSelection();
                if (r && r.rangeCount !== 0) {
                    n = r.anchorNode;
                    var i = r.anchorOffset
                      , s = r.focusNode;
                    r = r.focusOffset;
                    try {
                        n.nodeType,
                        s.nodeType
                    } catch {
                        n = null;
                        break e
                    }
                    var o = 0
                      , l = -1
                      , a = -1
                      , u = 0
                      , c = 0
                      , f = e
                      , d = null;
                    t: for (; ; ) {
                        for (var v; f !== n || i !== 0 && f.nodeType !== 3 || (l = o + i),
                        f !== s || r !== 0 && f.nodeType !== 3 || (a = o + r),
                        f.nodeType === 3 && (o += f.nodeValue.length),
                        (v = f.firstChild) !== null; )
                            d = f,
                            f = v;
                        for (; ; ) {
                            if (f === e)
                                break t;
                            if (d === n && ++u === i && (l = o),
                            d === s && ++c === r && (a = o),
                            (v = f.nextSibling) !== null)
                                break;
                            f = d,
                            d = f.parentNode
                        }
                        f = v
                    }
                    n = l === -1 || a === -1 ? null : {
                        start: l,
                        end: a
                    }
                } else
                    n = null
            }
        n = n || {
            start: 0,
            end: 0
        }
    } else
        n = null;
    for (hl = {
        focusedElem: e,
        selectionRange: n
    },
    os = !1,
    D = t; D !== null; )
        if (t = D,
        e = t.child,
        (t.subtreeFlags & 1028) !== 0 && e !== null)
            e.return = t,
            D = e;
        else
            for (; D !== null; ) {
                t = D;
                try {
                    var y = t.alternate;
                    if (t.flags & 1024)
                        switch (t.tag) {
                        case 0:
                        case 11:
                        case 15:
                            break;
                        case 1:
                            if (y !== null) {
                                var x = y.memoizedProps
                                  , S = y.memoizedState
                                  , p = t.stateNode
                                  , h = p.getSnapshotBeforeUpdate(t.elementType === t.type ? x : Ke(t.type, x), S);
                                p.__reactInternalSnapshotBeforeUpdate = h
                            }
                            break;
                        case 3:
                            var g = t.stateNode.containerInfo;
                            g.nodeType === 1 ? g.textContent = "" : g.nodeType === 9 && g.documentElement && g.removeChild(g.documentElement);
                            break;
                        case 5:
                        case 6:
                        case 4:
                        case 17:
                            break;
                        default:
                            throw Error(C(163))
                        }
                } catch (w) {
                    Y(t, t.return, w)
                }
                if (e = t.sibling,
                e !== null) {
                    e.return = t.return,
                    D = e;
                    break
                }
                D = t.return
            }
    return y = Mc,
    Mc = !1,
    y
}
function Nr(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null,
    r !== null) {
        var i = r = r.next;
        do {
            if ((i.tag & e) === e) {
                var s = i.destroy;
                i.destroy = void 0,
                s !== void 0 && Dl(t, n, s)
            }
            i = i.next
        } while (i !== r)
    }
}
function bs(e, t) {
    if (t = t.updateQueue,
    t = t !== null ? t.lastEffect : null,
    t !== null) {
        var n = t = t.next;
        do {
            if ((n.tag & e) === e) {
                var r = n.create;
                n.destroy = r()
            }
            n = n.next
        } while (n !== t)
    }
}
function Al(e) {
    var t = e.ref;
    if (t !== null) {
        var n = e.stateNode;
        switch (e.tag) {
        case 5:
            e = n;
            break;
        default:
            e = n
        }
        typeof t == "function" ? t(e) : t.current = e
    }
}
function up(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null,
    up(t)),
    e.child = null,
    e.deletions = null,
    e.sibling = null,
    e.tag === 5 && (t = e.stateNode,
    t !== null && (delete t[et],
    delete t[Hr],
    delete t[gl],
    delete t[oy],
    delete t[ly])),
    e.stateNode = null,
    e.return = null,
    e.dependencies = null,
    e.memoizedProps = null,
    e.memoizedState = null,
    e.pendingProps = null,
    e.stateNode = null,
    e.updateQueue = null
}
function cp(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4
}
function Lc(e) {
    e: for (; ; ) {
        for (; e.sibling === null; ) {
            if (e.return === null || cp(e.return))
                return null;
            e = e.return
        }
        for (e.sibling.return = e.return,
        e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
            if (e.flags & 2 || e.child === null || e.tag === 4)
                continue e;
            e.child.return = e,
            e = e.child
        }
        if (!(e.flags & 2))
            return e.stateNode
    }
}
function Rl(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
        e = e.stateNode,
        t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode,
        t.insertBefore(e, n)) : (t = n,
        t.appendChild(e)),
        n = n._reactRootContainer,
        n != null || t.onclick !== null || (t.onclick = us));
    else if (r !== 4 && (e = e.child,
    e !== null))
        for (Rl(e, t, n),
        e = e.sibling; e !== null; )
            Rl(e, t, n),
            e = e.sibling
}
function Ml(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
        e = e.stateNode,
        t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child,
    e !== null))
        for (Ml(e, t, n),
        e = e.sibling; e !== null; )
            Ml(e, t, n),
            e = e.sibling
}
var ae = null
  , Ge = !1;
function xt(e, t, n) {
    for (n = n.child; n !== null; )
        fp(e, t, n),
        n = n.sibling
}
function fp(e, t, n) {
    if (tt && typeof tt.onCommitFiberUnmount == "function")
        try {
            tt.onCommitFiberUnmount(Vs, n)
        } catch {}
    switch (n.tag) {
    case 5:
        me || Dn(n, t);
    case 6:
        var r = ae
          , i = Ge;
        ae = null,
        xt(e, t, n),
        ae = r,
        Ge = i,
        ae !== null && (Ge ? (e = ae,
        n = n.stateNode,
        e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : ae.removeChild(n.stateNode));
        break;
    case 18:
        ae !== null && (Ge ? (e = ae,
        n = n.stateNode,
        e.nodeType === 8 ? wo(e.parentNode, n) : e.nodeType === 1 && wo(e, n),
        Br(e)) : wo(ae, n.stateNode));
        break;
    case 4:
        r = ae,
        i = Ge,
        ae = n.stateNode.containerInfo,
        Ge = !0,
        xt(e, t, n),
        ae = r,
        Ge = i;
        break;
    case 0:
    case 11:
    case 14:
    case 15:
        if (!me && (r = n.updateQueue,
        r !== null && (r = r.lastEffect,
        r !== null))) {
            i = r = r.next;
            do {
                var s = i
                  , o = s.destroy;
                s = s.tag,
                o !== void 0 && (s & 2 || s & 4) && Dl(n, t, o),
                i = i.next
            } while (i !== r)
        }
        xt(e, t, n);
        break;
    case 1:
        if (!me && (Dn(n, t),
        r = n.stateNode,
        typeof r.componentWillUnmount == "function"))
            try {
                r.props = n.memoizedProps,
                r.state = n.memoizedState,
                r.componentWillUnmount()
            } catch (l) {
                Y(n, t, l)
            }
        xt(e, t, n);
        break;
    case 21:
        xt(e, t, n);
        break;
    case 22:
        n.mode & 1 ? (me = (r = me) || n.memoizedState !== null,
        xt(e, t, n),
        me = r) : xt(e, t, n);
        break;
    default:
        xt(e, t, n)
    }
}
function Vc(e) {
    var t = e.updateQueue;
    if (t !== null) {
        e.updateQueue = null;
        var n = e.stateNode;
        n === null && (n = e.stateNode = new Py),
        t.forEach(function(r) {
            var i = Ly.bind(null, e, r);
            n.has(r) || (n.add(r),
            r.then(i, i))
        })
    }
}
function We(e, t) {
    var n = t.deletions;
    if (n !== null)
        for (var r = 0; r < n.length; r++) {
            var i = n[r];
            try {
                var s = e
                  , o = t
                  , l = o;
                e: for (; l !== null; ) {
                    switch (l.tag) {
                    case 5:
                        ae = l.stateNode,
                        Ge = !1;
                        break e;
                    case 3:
                        ae = l.stateNode.containerInfo,
                        Ge = !0;
                        break e;
                    case 4:
                        ae = l.stateNode.containerInfo,
                        Ge = !0;
                        break e
                    }
                    l = l.return
                }
                if (ae === null)
                    throw Error(C(160));
                fp(s, o, i),
                ae = null,
                Ge = !1;
                var a = i.alternate;
                a !== null && (a.return = null),
                i.return = null
            } catch (u) {
                Y(i, t, u)
            }
        }
    if (t.subtreeFlags & 12854)
        for (t = t.child; t !== null; )
            dp(t, e),
            t = t.sibling
}
function dp(e, t) {
    var n = e.alternate
      , r = e.flags;
    switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
        if (We(t, e),
        qe(e),
        r & 4) {
            try {
                Nr(3, e, e.return),
                bs(3, e)
            } catch (x) {
                Y(e, e.return, x)
            }
            try {
                Nr(5, e, e.return)
            } catch (x) {
                Y(e, e.return, x)
            }
        }
        break;
    case 1:
        We(t, e),
        qe(e),
        r & 512 && n !== null && Dn(n, n.return);
        break;
    case 5:
        if (We(t, e),
        qe(e),
        r & 512 && n !== null && Dn(n, n.return),
        e.flags & 32) {
            var i = e.stateNode;
            try {
                zr(i, "")
            } catch (x) {
                Y(e, e.return, x)
            }
        }
        if (r & 4 && (i = e.stateNode,
        i != null)) {
            var s = e.memoizedProps
              , o = n !== null ? n.memoizedProps : s
              , l = e.type
              , a = e.updateQueue;
            if (e.updateQueue = null,
            a !== null)
                try {
                    l === "input" && s.type === "radio" && s.name != null && Vd(i, s),
                    nl(l, o);
                    var u = nl(l, s);
                    for (o = 0; o < a.length; o += 2) {
                        var c = a[o]
                          , f = a[o + 1];
                        c === "style" ? Fd(i, f) : c === "dangerouslySetInnerHTML" ? Id(i, f) : c === "children" ? zr(i, f) : aa(i, c, f, u)
                    }
                    switch (l) {
                    case "input":
                        Zo(i, s);
                        break;
                    case "textarea":
                        _d(i, s);
                        break;
                    case "select":
                        var d = i._wrapperState.wasMultiple;
                        i._wrapperState.wasMultiple = !!s.multiple;
                        var v = s.value;
                        v != null ? zn(i, !!s.multiple, v, !1) : d !== !!s.multiple && (s.defaultValue != null ? zn(i, !!s.multiple, s.defaultValue, !0) : zn(i, !!s.multiple, s.multiple ? [] : "", !1))
                    }
                    i[Hr] = s
                } catch (x) {
                    Y(e, e.return, x)
                }
        }
        break;
    case 6:
        if (We(t, e),
        qe(e),
        r & 4) {
            if (e.stateNode === null)
                throw Error(C(162));
            i = e.stateNode,
            s = e.memoizedProps;
            try {
                i.nodeValue = s
            } catch (x) {
                Y(e, e.return, x)
            }
        }
        break;
    case 3:
        if (We(t, e),
        qe(e),
        r & 4 && n !== null && n.memoizedState.isDehydrated)
            try {
                Br(t.containerInfo)
            } catch (x) {
                Y(e, e.return, x)
            }
        break;
    case 4:
        We(t, e),
        qe(e);
        break;
    case 13:
        We(t, e),
        qe(e),
        i = e.child,
        i.flags & 8192 && (s = i.memoizedState !== null,
        i.stateNode.isHidden = s,
        !s || i.alternate !== null && i.alternate.memoizedState !== null || (Ua = q())),
        r & 4 && Vc(e);
        break;
    case 22:
        if (c = n !== null && n.memoizedState !== null,
        e.mode & 1 ? (me = (u = me) || c,
        We(t, e),
        me = u) : We(t, e),
        qe(e),
        r & 8192) {
            if (u = e.memoizedState !== null,
            (e.stateNode.isHidden = u) && !c && e.mode & 1)
                for (D = e,
                c = e.child; c !== null; ) {
                    for (f = D = c; D !== null; ) {
                        switch (d = D,
                        v = d.child,
                        d.tag) {
                        case 0:
                        case 11:
                        case 14:
                        case 15:
                            Nr(4, d, d.return);
                            break;
                        case 1:
                            Dn(d, d.return);
                            var y = d.stateNode;
                            if (typeof y.componentWillUnmount == "function") {
                                r = d,
                                n = d.return;
                                try {
                                    t = r,
                                    y.props = t.memoizedProps,
                                    y.state = t.memoizedState,
                                    y.componentWillUnmount()
                                } catch (x) {
                                    Y(r, n, x)
                                }
                            }
                            break;
                        case 5:
                            Dn(d, d.return);
                            break;
                        case 22:
                            if (d.memoizedState !== null) {
                                zc(f);
                                continue
                            }
                        }
                        v !== null ? (v.return = d,
                        D = v) : zc(f)
                    }
                    c = c.sibling
                }
            e: for (c = null,
            f = e; ; ) {
                if (f.tag === 5) {
                    if (c === null) {
                        c = f;
                        try {
                            i = f.stateNode,
                            u ? (s = i.style,
                            typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none") : (l = f.stateNode,
                            a = f.memoizedProps.style,
                            o = a != null && a.hasOwnProperty("display") ? a.display : null,
                            l.style.display = Od("display", o))
                        } catch (x) {
                            Y(e, e.return, x)
                        }
                    }
                } else if (f.tag === 6) {
                    if (c === null)
                        try {
                            f.stateNode.nodeValue = u ? "" : f.memoizedProps
                        } catch (x) {
                            Y(e, e.return, x)
                        }
                } else if ((f.tag !== 22 && f.tag !== 23 || f.memoizedState === null || f === e) && f.child !== null) {
                    f.child.return = f,
                    f = f.child;
                    continue
                }
                if (f === e)
                    break e;
                for (; f.sibling === null; ) {
                    if (f.return === null || f.return === e)
                        break e;
                    c === f && (c = null),
                    f = f.return
                }
                c === f && (c = null),
                f.sibling.return = f.return,
                f = f.sibling
            }
        }
        break;
    case 19:
        We(t, e),
        qe(e),
        r & 4 && Vc(e);
        break;
    case 21:
        break;
    default:
        We(t, e),
        qe(e)
    }
}
function qe(e) {
    var t = e.flags;
    if (t & 2) {
        try {
            e: {
                for (var n = e.return; n !== null; ) {
                    if (cp(n)) {
                        var r = n;
                        break e
                    }
                    n = n.return
                }
                throw Error(C(160))
            }
            switch (r.tag) {
            case 5:
                var i = r.stateNode;
                r.flags & 32 && (zr(i, ""),
                r.flags &= -33);
                var s = Lc(e);
                Ml(e, s, i);
                break;
            case 3:
            case 4:
                var o = r.stateNode.containerInfo
                  , l = Lc(e);
                Rl(e, l, o);
                break;
            default:
                throw Error(C(161))
            }
        } catch (a) {
            Y(e, e.return, a)
        }
        e.flags &= -3
    }
    t & 4096 && (e.flags &= -4097)
}
function Ty(e, t, n) {
    D = e,
    hp(e)
}
function hp(e, t, n) {
    for (var r = (e.mode & 1) !== 0; D !== null; ) {
        var i = D
          , s = i.child;
        if (i.tag === 22 && r) {
            var o = i.memoizedState !== null || Vi;
            if (!o) {
                var l = i.alternate
                  , a = l !== null && l.memoizedState !== null || me;
                l = Vi;
                var u = me;
                if (Vi = o,
                (me = a) && !u)
                    for (D = i; D !== null; )
                        o = D,
                        a = o.child,
                        o.tag === 22 && o.memoizedState !== null ? Ic(i) : a !== null ? (a.return = o,
                        D = a) : Ic(i);
                for (; s !== null; )
                    D = s,
                    hp(s),
                    s = s.sibling;
                D = i,
                Vi = l,
                me = u
            }
            _c(e)
        } else
            i.subtreeFlags & 8772 && s !== null ? (s.return = i,
            D = s) : _c(e)
    }
}
function _c(e) {
    for (; D !== null; ) {
        var t = D;
        if (t.flags & 8772) {
            var n = t.alternate;
            try {
                if (t.flags & 8772)
                    switch (t.tag) {
                    case 0:
                    case 11:
                    case 15:
                        me || bs(5, t);
                        break;
                    case 1:
                        var r = t.stateNode;
                        if (t.flags & 4 && !me)
                            if (n === null)
                                r.componentDidMount();
                            else {
                                var i = t.elementType === t.type ? n.memoizedProps : Ke(t.type, n.memoizedProps);
                                r.componentDidUpdate(i, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate)
                            }
                        var s = t.updateQueue;
                        s !== null && xc(t, s, r);
                        break;
                    case 3:
                        var o = t.updateQueue;
                        if (o !== null) {
                            if (n = null,
                            t.child !== null)
                                switch (t.child.tag) {
                                case 5:
                                    n = t.child.stateNode;
                                    break;
                                case 1:
                                    n = t.child.stateNode
                                }
                            xc(t, o, n)
                        }
                        break;
                    case 5:
                        var l = t.stateNode;
                        if (n === null && t.flags & 4) {
                            n = l;
                            var a = t.memoizedProps;
                            switch (t.type) {
                            case "button":
                            case "input":
                            case "select":
                            case "textarea":
                                a.autoFocus && n.focus();
                                break;
                            case "img":
                                a.src && (n.src = a.src)
                            }
                        }
                        break;
                    case 6:
                        break;
                    case 4:
                        break;
                    case 12:
                        break;
                    case 13:
                        if (t.memoizedState === null) {
                            var u = t.alternate;
                            if (u !== null) {
                                var c = u.memoizedState;
                                if (c !== null) {
                                    var f = c.dehydrated;
                                    f !== null && Br(f)
                                }
                            }
                        }
                        break;
                    case 19:
                    case 17:
                    case 21:
                    case 22:
                    case 23:
                    case 25:
                        break;
                    default:
                        throw Error(C(163))
                    }
                me || t.flags & 512 && Al(t)
            } catch (d) {
                Y(t, t.return, d)
            }
        }
        if (t === e) {
            D = null;
            break
        }
        if (n = t.sibling,
        n !== null) {
            n.return = t.return,
            D = n;
            break
        }
        D = t.return
    }
}
function zc(e) {
    for (; D !== null; ) {
        var t = D;
        if (t === e) {
            D = null;
            break
        }
        var n = t.sibling;
        if (n !== null) {
            n.return = t.return,
            D = n;
            break
        }
        D = t.return
    }
}
function Ic(e) {
    for (; D !== null; ) {
        var t = D;
        try {
            switch (t.tag) {
            case 0:
            case 11:
            case 15:
                var n = t.return;
                try {
                    bs(4, t)
                } catch (a) {
                    Y(t, n, a)
                }
                break;
            case 1:
                var r = t.stateNode;
                if (typeof r.componentDidMount == "function") {
                    var i = t.return;
                    try {
                        r.componentDidMount()
                    } catch (a) {
                        Y(t, i, a)
                    }
                }
                var s = t.return;
                try {
                    Al(t)
                } catch (a) {
                    Y(t, s, a)
                }
                break;
            case 5:
                var o = t.return;
                try {
                    Al(t)
                } catch (a) {
                    Y(t, o, a)
                }
            }
        } catch (a) {
            Y(t, t.return, a)
        }
        if (t === e) {
            D = null;
            break
        }
        var l = t.sibling;
        if (l !== null) {
            l.return = t.return,
            D = l;
            break
        }
        D = t.return
    }
}
var Ey = Math.ceil
  , ws = vt.ReactCurrentDispatcher
  , Fa = vt.ReactCurrentOwner
  , Ue = vt.ReactCurrentBatchConfig
  , z = 0
  , le = null
  , J = null
  , ce = 0
  , Ne = 0
  , An = $t(0)
  , re = 0
  , Zr = null
  , dn = 0
  , $s = 0
  , Ba = 0
  , Dr = null
  , Pe = null
  , Ua = 0
  , Qn = 1 / 0
  , st = null
  , Ss = !1
  , Ll = null
  , Lt = null
  , _i = !1
  , Et = null
  , ks = 0
  , Ar = 0
  , Vl = null
  , Yi = -1
  , Xi = 0;
function xe() {
    return z & 6 ? q() : Yi !== -1 ? Yi : Yi = q()
}
function Vt(e) {
    return e.mode & 1 ? z & 2 && ce !== 0 ? ce & -ce : uy.transition !== null ? (Xi === 0 && (Xi = Zd()),
    Xi) : (e = I,
    e !== 0 || (e = window.event,
    e = e === void 0 ? 16 : ih(e.type)),
    e) : 1
}
function Xe(e, t, n, r) {
    if (50 < Ar)
        throw Ar = 0,
        Vl = null,
        Error(C(185));
    li(e, n, r),
    (!(z & 2) || e !== le) && (e === le && (!(z & 2) && ($s |= n),
    re === 4 && Ct(e, ce)),
    je(e, r),
    n === 1 && z === 0 && !(t.mode & 1) && (Qn = q() + 500,
    Fs && Wt()))
}
function je(e, t) {
    var n = e.callbackNode;
    uv(e, t);
    var r = ss(e, e === le ? ce : 0);
    if (r === 0)
        n !== null && Ku(n),
        e.callbackNode = null,
        e.callbackPriority = 0;
    else if (t = r & -r,
    e.callbackPriority !== t) {
        if (n != null && Ku(n),
        t === 1)
            e.tag === 0 ? ay(Oc.bind(null, e)) : Ph(Oc.bind(null, e)),
            iy(function() {
                !(z & 6) && Wt()
            }),
            n = null;
        else {
            switch (qd(r)) {
            case 1:
                n = ha;
                break;
            case 4:
                n = Yd;
                break;
            case 16:
                n = is;
                break;
            case 536870912:
                n = Xd;
                break;
            default:
                n = is
            }
            n = Sp(n, pp.bind(null, e))
        }
        e.callbackPriority = t,
        e.callbackNode = n
    }
}
function pp(e, t) {
    if (Yi = -1,
    Xi = 0,
    z & 6)
        throw Error(C(327));
    var n = e.callbackNode;
    if (Un() && e.callbackNode !== n)
        return null;
    var r = ss(e, e === le ? ce : 0);
    if (r === 0)
        return null;
    if (r & 30 || r & e.expiredLanes || t)
        t = Ps(e, r);
    else {
        t = r;
        var i = z;
        z |= 2;
        var s = gp();
        (le !== e || ce !== t) && (st = null,
        Qn = q() + 500,
        on(e, t));
        do
            try {
                Dy();
                break
            } catch (l) {
                mp(e, l)
            }
        while (!0);
        Ea(),
        ws.current = s,
        z = i,
        J !== null ? t = 0 : (le = null,
        ce = 0,
        t = re)
    }
    if (t !== 0) {
        if (t === 2 && (i = ll(e),
        i !== 0 && (r = i,
        t = _l(e, i))),
        t === 1)
            throw n = Zr,
            on(e, 0),
            Ct(e, r),
            je(e, q()),
            n;
        if (t === 6)
            Ct(e, r);
        else {
            if (i = e.current.alternate,
            !(r & 30) && !jy(i) && (t = Ps(e, r),
            t === 2 && (s = ll(e),
            s !== 0 && (r = s,
            t = _l(e, s))),
            t === 1))
                throw n = Zr,
                on(e, 0),
                Ct(e, r),
                je(e, q()),
                n;
            switch (e.finishedWork = i,
            e.finishedLanes = r,
            t) {
            case 0:
            case 1:
                throw Error(C(345));
            case 2:
                qt(e, Pe, st);
                break;
            case 3:
                if (Ct(e, r),
                (r & 130023424) === r && (t = Ua + 500 - q(),
                10 < t)) {
                    if (ss(e, 0) !== 0)
                        break;
                    if (i = e.suspendedLanes,
                    (i & r) !== r) {
                        xe(),
                        e.pingedLanes |= e.suspendedLanes & i;
                        break
                    }
                    e.timeoutHandle = ml(qt.bind(null, e, Pe, st), t);
                    break
                }
                qt(e, Pe, st);
                break;
            case 4:
                if (Ct(e, r),
                (r & 4194240) === r)
                    break;
                for (t = e.eventTimes,
                i = -1; 0 < r; ) {
                    var o = 31 - Ye(r);
                    s = 1 << o,
                    o = t[o],
                    o > i && (i = o),
                    r &= ~s
                }
                if (r = i,
                r = q() - r,
                r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Ey(r / 1960)) - r,
                10 < r) {
                    e.timeoutHandle = ml(qt.bind(null, e, Pe, st), r);
                    break
                }
                qt(e, Pe, st);
                break;
            case 5:
                qt(e, Pe, st);
                break;
            default:
                throw Error(C(329))
            }
        }
    }
    return je(e, q()),
    e.callbackNode === n ? pp.bind(null, e) : null
}
function _l(e, t) {
    var n = Dr;
    return e.current.memoizedState.isDehydrated && (on(e, t).flags |= 256),
    e = Ps(e, t),
    e !== 2 && (t = Pe,
    Pe = n,
    t !== null && zl(t)),
    e
}
function zl(e) {
    Pe === null ? Pe = e : Pe.push.apply(Pe, e)
}
function jy(e) {
    for (var t = e; ; ) {
        if (t.flags & 16384) {
            var n = t.updateQueue;
            if (n !== null && (n = n.stores,
            n !== null))
                for (var r = 0; r < n.length; r++) {
                    var i = n[r]
                      , s = i.getSnapshot;
                    i = i.value;
                    try {
                        if (!Ze(s(), i))
                            return !1
                    } catch {
                        return !1
                    }
                }
        }
        if (n = t.child,
        t.subtreeFlags & 16384 && n !== null)
            n.return = t,
            t = n;
        else {
            if (t === e)
                break;
            for (; t.sibling === null; ) {
                if (t.return === null || t.return === e)
                    return !0;
                t = t.return
            }
            t.sibling.return = t.return,
            t = t.sibling
        }
    }
    return !0
}
function Ct(e, t) {
    for (t &= ~Ba,
    t &= ~$s,
    e.suspendedLanes |= t,
    e.pingedLanes &= ~t,
    e = e.expirationTimes; 0 < t; ) {
        var n = 31 - Ye(t)
          , r = 1 << n;
        e[n] = -1,
        t &= ~r
    }
}
function Oc(e) {
    if (z & 6)
        throw Error(C(327));
    Un();
    var t = ss(e, 0);
    if (!(t & 1))
        return je(e, q()),
        null;
    var n = Ps(e, t);
    if (e.tag !== 0 && n === 2) {
        var r = ll(e);
        r !== 0 && (t = r,
        n = _l(e, r))
    }
    if (n === 1)
        throw n = Zr,
        on(e, 0),
        Ct(e, t),
        je(e, q()),
        n;
    if (n === 6)
        throw Error(C(345));
    return e.finishedWork = e.current.alternate,
    e.finishedLanes = t,
    qt(e, Pe, st),
    je(e, q()),
    null
}
function ba(e, t) {
    var n = z;
    z |= 1;
    try {
        return e(t)
    } finally {
        z = n,
        z === 0 && (Qn = q() + 500,
        Fs && Wt())
    }
}
function hn(e) {
    Et !== null && Et.tag === 0 && !(z & 6) && Un();
    var t = z;
    z |= 1;
    var n = Ue.transition
      , r = I;
    try {
        if (Ue.transition = null,
        I = 1,
        e)
            return e()
    } finally {
        I = r,
        Ue.transition = n,
        z = t,
        !(z & 6) && Wt()
    }
}
function $a() {
    Ne = An.current,
    B(An)
}
function on(e, t) {
    e.finishedWork = null,
    e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1,
    ry(n)),
    J !== null)
        for (n = J.return; n !== null; ) {
            var r = n;
            switch (Pa(r),
            r.tag) {
            case 1:
                r = r.type.childContextTypes,
                r != null && cs();
                break;
            case 3:
                Kn(),
                B(Te),
                B(ve),
                Ma();
                break;
            case 5:
                Ra(r);
                break;
            case 4:
                Kn();
                break;
            case 13:
                B(W);
                break;
            case 19:
                B(W);
                break;
            case 10:
                ja(r.type._context);
                break;
            case 22:
            case 23:
                $a()
            }
            n = n.return
        }
    if (le = e,
    J = e = _t(e.current, null),
    ce = Ne = t,
    re = 0,
    Zr = null,
    Ba = $s = dn = 0,
    Pe = Dr = null,
    nn !== null) {
        for (t = 0; t < nn.length; t++)
            if (n = nn[t],
            r = n.interleaved,
            r !== null) {
                n.interleaved = null;
                var i = r.next
                  , s = n.pending;
                if (s !== null) {
                    var o = s.next;
                    s.next = i,
                    r.next = o
                }
                n.pending = r
            }
        nn = null
    }
    return e
}
function mp(e, t) {
    do {
        var n = J;
        try {
            if (Ea(),
            Ki.current = xs,
            ys) {
                for (var r = K.memoizedState; r !== null; ) {
                    var i = r.queue;
                    i !== null && (i.pending = null),
                    r = r.next
                }
                ys = !1
            }
            if (fn = 0,
            oe = ne = K = null,
            jr = !1,
            Qr = 0,
            Fa.current = null,
            n === null || n.return === null) {
                re = 1,
                Zr = t,
                J = null;
                break
            }
            e: {
                var s = e
                  , o = n.return
                  , l = n
                  , a = t;
                if (t = ce,
                l.flags |= 32768,
                a !== null && typeof a == "object" && typeof a.then == "function") {
                    var u = a
                      , c = l
                      , f = c.tag;
                    if (!(c.mode & 1) && (f === 0 || f === 11 || f === 15)) {
                        var d = c.alternate;
                        d ? (c.updateQueue = d.updateQueue,
                        c.memoizedState = d.memoizedState,
                        c.lanes = d.lanes) : (c.updateQueue = null,
                        c.memoizedState = null)
                    }
                    var v = Tc(o);
                    if (v !== null) {
                        v.flags &= -257,
                        Ec(v, o, l, s, t),
                        v.mode & 1 && Cc(s, u, t),
                        t = v,
                        a = u;
                        var y = t.updateQueue;
                        if (y === null) {
                            var x = new Set;
                            x.add(a),
                            t.updateQueue = x
                        } else
                            y.add(a);
                        break e
                    } else {
                        if (!(t & 1)) {
                            Cc(s, u, t),
                            Wa();
                            break e
                        }
                        a = Error(C(426))
                    }
                } else if (b && l.mode & 1) {
                    var S = Tc(o);
                    if (S !== null) {
                        !(S.flags & 65536) && (S.flags |= 256),
                        Ec(S, o, l, s, t),
                        Ca(Gn(a, l));
                        break e
                    }
                }
                s = a = Gn(a, l),
                re !== 4 && (re = 2),
                Dr === null ? Dr = [s] : Dr.push(s),
                s = o;
                do {
                    switch (s.tag) {
                    case 3:
                        s.flags |= 65536,
                        t &= -t,
                        s.lanes |= t;
                        var p = qh(s, a, t);
                        yc(s, p);
                        break e;
                    case 1:
                        l = a;
                        var h = s.type
                          , g = s.stateNode;
                        if (!(s.flags & 128) && (typeof h.getDerivedStateFromError == "function" || g !== null && typeof g.componentDidCatch == "function" && (Lt === null || !Lt.has(g)))) {
                            s.flags |= 65536,
                            t &= -t,
                            s.lanes |= t;
                            var w = Jh(s, l, t);
                            yc(s, w);
                            break e
                        }
                    }
                    s = s.return
                } while (s !== null)
            }
            yp(n)
        } catch (k) {
            t = k,
            J === n && n !== null && (J = n = n.return);
            continue
        }
        break
    } while (!0)
}
function gp() {
    var e = ws.current;
    return ws.current = xs,
    e === null ? xs : e
}
function Wa() {
    (re === 0 || re === 3 || re === 2) && (re = 4),
    le === null || !(dn & 268435455) && !($s & 268435455) || Ct(le, ce)
}
function Ps(e, t) {
    var n = z;
    z |= 2;
    var r = gp();
    (le !== e || ce !== t) && (st = null,
    on(e, t));
    do
        try {
            Ny();
            break
        } catch (i) {
            mp(e, i)
        }
    while (!0);
    if (Ea(),
    z = n,
    ws.current = r,
    J !== null)
        throw Error(C(261));
    return le = null,
    ce = 0,
    re
}
function Ny() {
    for (; J !== null; )
        vp(J)
}
function Dy() {
    for (; J !== null && !ev(); )
        vp(J)
}
function vp(e) {
    var t = wp(e.alternate, e, Ne);
    e.memoizedProps = e.pendingProps,
    t === null ? yp(e) : J = t,
    Fa.current = null
}
function yp(e) {
    var t = e;
    do {
        var n = t.alternate;
        if (e = t.return,
        t.flags & 32768) {
            if (n = ky(n, t),
            n !== null) {
                n.flags &= 32767,
                J = n;
                return
            }
            if (e !== null)
                e.flags |= 32768,
                e.subtreeFlags = 0,
                e.deletions = null;
            else {
                re = 6,
                J = null;
                return
            }
        } else if (n = Sy(n, t, Ne),
        n !== null) {
            J = n;
            return
        }
        if (t = t.sibling,
        t !== null) {
            J = t;
            return
        }
        J = t = e
    } while (t !== null);
    re === 0 && (re = 5)
}
function qt(e, t, n) {
    var r = I
      , i = Ue.transition;
    try {
        Ue.transition = null,
        I = 1,
        Ay(e, t, n, r)
    } finally {
        Ue.transition = i,
        I = r
    }
    return null
}
function Ay(e, t, n, r) {
    do
        Un();
    while (Et !== null);
    if (z & 6)
        throw Error(C(327));
    n = e.finishedWork;
    var i = e.finishedLanes;
    if (n === null)
        return null;
    if (e.finishedWork = null,
    e.finishedLanes = 0,
    n === e.current)
        throw Error(C(177));
    e.callbackNode = null,
    e.callbackPriority = 0;
    var s = n.lanes | n.childLanes;
    if (cv(e, s),
    e === le && (J = le = null,
    ce = 0),
    !(n.subtreeFlags & 2064) && !(n.flags & 2064) || _i || (_i = !0,
    Sp(is, function() {
        return Un(),
        null
    })),
    s = (n.flags & 15990) !== 0,
    n.subtreeFlags & 15990 || s) {
        s = Ue.transition,
        Ue.transition = null;
        var o = I;
        I = 1;
        var l = z;
        z |= 4,
        Fa.current = null,
        Cy(e, n),
        dp(n, e),
        Xv(hl),
        os = !!dl,
        hl = dl = null,
        e.current = n,
        Ty(n),
        tv(),
        z = l,
        I = o,
        Ue.transition = s
    } else
        e.current = n;
    if (_i && (_i = !1,
    Et = e,
    ks = i),
    s = e.pendingLanes,
    s === 0 && (Lt = null),
    iv(n.stateNode),
    je(e, q()),
    t !== null)
        for (r = e.onRecoverableError,
        n = 0; n < t.length; n++)
            i = t[n],
            r(i.value, {
                componentStack: i.stack,
                digest: i.digest
            });
    if (Ss)
        throw Ss = !1,
        e = Ll,
        Ll = null,
        e;
    return ks & 1 && e.tag !== 0 && Un(),
    s = e.pendingLanes,
    s & 1 ? e === Vl ? Ar++ : (Ar = 0,
    Vl = e) : Ar = 0,
    Wt(),
    null
}
function Un() {
    if (Et !== null) {
        var e = qd(ks)
          , t = Ue.transition
          , n = I;
        try {
            if (Ue.transition = null,
            I = 16 > e ? 16 : e,
            Et === null)
                var r = !1;
            else {
                if (e = Et,
                Et = null,
                ks = 0,
                z & 6)
                    throw Error(C(331));
                var i = z;
                for (z |= 4,
                D = e.current; D !== null; ) {
                    var s = D
                      , o = s.child;
                    if (D.flags & 16) {
                        var l = s.deletions;
                        if (l !== null) {
                            for (var a = 0; a < l.length; a++) {
                                var u = l[a];
                                for (D = u; D !== null; ) {
                                    var c = D;
                                    switch (c.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        Nr(8, c, s)
                                    }
                                    var f = c.child;
                                    if (f !== null)
                                        f.return = c,
                                        D = f;
                                    else
                                        for (; D !== null; ) {
                                            c = D;
                                            var d = c.sibling
                                              , v = c.return;
                                            if (up(c),
                                            c === u) {
                                                D = null;
                                                break
                                            }
                                            if (d !== null) {
                                                d.return = v,
                                                D = d;
                                                break
                                            }
                                            D = v
                                        }
                                }
                            }
                            var y = s.alternate;
                            if (y !== null) {
                                var x = y.child;
                                if (x !== null) {
                                    y.child = null;
                                    do {
                                        var S = x.sibling;
                                        x.sibling = null,
                                        x = S
                                    } while (x !== null)
                                }
                            }
                            D = s
                        }
                    }
                    if (s.subtreeFlags & 2064 && o !== null)
                        o.return = s,
                        D = o;
                    else
                        e: for (; D !== null; ) {
                            if (s = D,
                            s.flags & 2048)
                                switch (s.tag) {
                                case 0:
                                case 11:
                                case 15:
                                    Nr(9, s, s.return)
                                }
                            var p = s.sibling;
                            if (p !== null) {
                                p.return = s.return,
                                D = p;
                                break e
                            }
                            D = s.return
                        }
                }
                var h = e.current;
                for (D = h; D !== null; ) {
                    o = D;
                    var g = o.child;
                    if (o.subtreeFlags & 2064 && g !== null)
                        g.return = o,
                        D = g;
                    else
                        e: for (o = h; D !== null; ) {
                            if (l = D,
                            l.flags & 2048)
                                try {
                                    switch (l.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        bs(9, l)
                                    }
                                } catch (k) {
                                    Y(l, l.return, k)
                                }
                            if (l === o) {
                                D = null;
                                break e
                            }
                            var w = l.sibling;
                            if (w !== null) {
                                w.return = l.return,
                                D = w;
                                break e
                            }
                            D = l.return
                        }
                }
                if (z = i,
                Wt(),
                tt && typeof tt.onPostCommitFiberRoot == "function")
                    try {
                        tt.onPostCommitFiberRoot(Vs, e)
                    } catch {}
                r = !0
            }
            return r
        } finally {
            I = n,
            Ue.transition = t
        }
    }
    return !1
}
function Fc(e, t, n) {
    t = Gn(n, t),
    t = qh(e, t, 1),
    e = Mt(e, t, 1),
    t = xe(),
    e !== null && (li(e, 1, t),
    je(e, t))
}
function Y(e, t, n) {
    if (e.tag === 3)
        Fc(e, e, n);
    else
        for (; t !== null; ) {
            if (t.tag === 3) {
                Fc(t, e, n);
                break
            } else if (t.tag === 1) {
                var r = t.stateNode;
                if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Lt === null || !Lt.has(r))) {
                    e = Gn(n, e),
                    e = Jh(t, e, 1),
                    t = Mt(t, e, 1),
                    e = xe(),
                    t !== null && (li(t, 1, e),
                    je(t, e));
                    break
                }
            }
            t = t.return
        }
}
function Ry(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t),
    t = xe(),
    e.pingedLanes |= e.suspendedLanes & n,
    le === e && (ce & n) === n && (re === 4 || re === 3 && (ce & 130023424) === ce && 500 > q() - Ua ? on(e, 0) : Ba |= n),
    je(e, t)
}
function xp(e, t) {
    t === 0 && (e.mode & 1 ? (t = Ti,
    Ti <<= 1,
    !(Ti & 130023424) && (Ti = 4194304)) : t = 1);
    var n = xe();
    e = pt(e, t),
    e !== null && (li(e, t, n),
    je(e, n))
}
function My(e) {
    var t = e.memoizedState
      , n = 0;
    t !== null && (n = t.retryLane),
    xp(e, n)
}
function Ly(e, t) {
    var n = 0;
    switch (e.tag) {
    case 13:
        var r = e.stateNode
          , i = e.memoizedState;
        i !== null && (n = i.retryLane);
        break;
    case 19:
        r = e.stateNode;
        break;
    default:
        throw Error(C(314))
    }
    r !== null && r.delete(t),
    xp(e, n)
}
var wp;
wp = function(e, t, n) {
    if (e !== null)
        if (e.memoizedProps !== t.pendingProps || Te.current)
            Ce = !0;
        else {
            if (!(e.lanes & n) && !(t.flags & 128))
                return Ce = !1,
                wy(e, t, n);
            Ce = !!(e.flags & 131072)
        }
    else
        Ce = !1,
        b && t.flags & 1048576 && Ch(t, hs, t.index);
    switch (t.lanes = 0,
    t.tag) {
    case 2:
        var r = t.type;
        Qi(e, t),
        e = t.pendingProps;
        var i = $n(t, ve.current);
        Bn(t, n),
        i = Va(null, t, r, e, i, n);
        var s = _a();
        return t.flags |= 1,
        typeof i == "object" && i !== null && typeof i.render == "function" && i.$$typeof === void 0 ? (t.tag = 1,
        t.memoizedState = null,
        t.updateQueue = null,
        Ee(r) ? (s = !0,
        fs(t)) : s = !1,
        t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null,
        Da(t),
        i.updater = Us,
        t.stateNode = i,
        i._reactInternals = t,
        kl(t, r, e, n),
        t = Tl(null, t, r, !0, s, n)) : (t.tag = 0,
        b && s && ka(t),
        ye(null, t, i, n),
        t = t.child),
        t;
    case 16:
        r = t.elementType;
        e: {
            switch (Qi(e, t),
            e = t.pendingProps,
            i = r._init,
            r = i(r._payload),
            t.type = r,
            i = t.tag = _y(r),
            e = Ke(r, e),
            i) {
            case 0:
                t = Cl(null, t, r, e, n);
                break e;
            case 1:
                t = Dc(null, t, r, e, n);
                break e;
            case 11:
                t = jc(null, t, r, e, n);
                break e;
            case 14:
                t = Nc(null, t, r, Ke(r.type, e), n);
                break e
            }
            throw Error(C(306, r, ""))
        }
        return t;
    case 0:
        return r = t.type,
        i = t.pendingProps,
        i = t.elementType === r ? i : Ke(r, i),
        Cl(e, t, r, i, n);
    case 1:
        return r = t.type,
        i = t.pendingProps,
        i = t.elementType === r ? i : Ke(r, i),
        Dc(e, t, r, i, n);
    case 3:
        e: {
            if (rp(t),
            e === null)
                throw Error(C(387));
            r = t.pendingProps,
            s = t.memoizedState,
            i = s.element,
            Ah(e, t),
            gs(t, r, null, n);
            var o = t.memoizedState;
            if (r = o.element,
            s.isDehydrated)
                if (s = {
                    element: r,
                    isDehydrated: !1,
                    cache: o.cache,
                    pendingSuspenseBoundaries: o.pendingSuspenseBoundaries,
                    transitions: o.transitions
                },
                t.updateQueue.baseState = s,
                t.memoizedState = s,
                t.flags & 256) {
                    i = Gn(Error(C(423)), t),
                    t = Ac(e, t, r, n, i);
                    break e
                } else if (r !== i) {
                    i = Gn(Error(C(424)), t),
                    t = Ac(e, t, r, n, i);
                    break e
                } else
                    for (De = Rt(t.stateNode.containerInfo.firstChild),
                    Ae = t,
                    b = !0,
                    Qe = null,
                    n = Nh(t, null, r, n),
                    t.child = n; n; )
                        n.flags = n.flags & -3 | 4096,
                        n = n.sibling;
            else {
                if (Wn(),
                r === i) {
                    t = mt(e, t, n);
                    break e
                }
                ye(e, t, r, n)
            }
            t = t.child
        }
        return t;
    case 5:
        return Rh(t),
        e === null && xl(t),
        r = t.type,
        i = t.pendingProps,
        s = e !== null ? e.memoizedProps : null,
        o = i.children,
        pl(r, i) ? o = null : s !== null && pl(r, s) && (t.flags |= 32),
        np(e, t),
        ye(e, t, o, n),
        t.child;
    case 6:
        return e === null && xl(t),
        null;
    case 13:
        return ip(e, t, n);
    case 4:
        return Aa(t, t.stateNode.containerInfo),
        r = t.pendingProps,
        e === null ? t.child = Hn(t, null, r, n) : ye(e, t, r, n),
        t.child;
    case 11:
        return r = t.type,
        i = t.pendingProps,
        i = t.elementType === r ? i : Ke(r, i),
        jc(e, t, r, i, n);
    case 7:
        return ye(e, t, t.pendingProps, n),
        t.child;
    case 8:
        return ye(e, t, t.pendingProps.children, n),
        t.child;
    case 12:
        return ye(e, t, t.pendingProps.children, n),
        t.child;
    case 10:
        e: {
            if (r = t.type._context,
            i = t.pendingProps,
            s = t.memoizedProps,
            o = i.value,
            O(ps, r._currentValue),
            r._currentValue = o,
            s !== null)
                if (Ze(s.value, o)) {
                    if (s.children === i.children && !Te.current) {
                        t = mt(e, t, n);
                        break e
                    }
                } else
                    for (s = t.child,
                    s !== null && (s.return = t); s !== null; ) {
                        var l = s.dependencies;
                        if (l !== null) {
                            o = s.child;
                            for (var a = l.firstContext; a !== null; ) {
                                if (a.context === r) {
                                    if (s.tag === 1) {
                                        a = ut(-1, n & -n),
                                        a.tag = 2;
                                        var u = s.updateQueue;
                                        if (u !== null) {
                                            u = u.shared;
                                            var c = u.pending;
                                            c === null ? a.next = a : (a.next = c.next,
                                            c.next = a),
                                            u.pending = a
                                        }
                                    }
                                    s.lanes |= n,
                                    a = s.alternate,
                                    a !== null && (a.lanes |= n),
                                    wl(s.return, n, t),
                                    l.lanes |= n;
                                    break
                                }
                                a = a.next
                            }
                        } else if (s.tag === 10)
                            o = s.type === t.type ? null : s.child;
                        else if (s.tag === 18) {
                            if (o = s.return,
                            o === null)
                                throw Error(C(341));
                            o.lanes |= n,
                            l = o.alternate,
                            l !== null && (l.lanes |= n),
                            wl(o, n, t),
                            o = s.sibling
                        } else
                            o = s.child;
                        if (o !== null)
                            o.return = s;
                        else
                            for (o = s; o !== null; ) {
                                if (o === t) {
                                    o = null;
                                    break
                                }
                                if (s = o.sibling,
                                s !== null) {
                                    s.return = o.return,
                                    o = s;
                                    break
                                }
                                o = o.return
                            }
                        s = o
                    }
            ye(e, t, i.children, n),
            t = t.child
        }
        return t;
    case 9:
        return i = t.type,
        r = t.pendingProps.children,
        Bn(t, n),
        i = be(i),
        r = r(i),
        t.flags |= 1,
        ye(e, t, r, n),
        t.child;
    case 14:
        return r = t.type,
        i = Ke(r, t.pendingProps),
        i = Ke(r.type, i),
        Nc(e, t, r, i, n);
    case 15:
        return ep(e, t, t.type, t.pendingProps, n);
    case 17:
        return r = t.type,
        i = t.pendingProps,
        i = t.elementType === r ? i : Ke(r, i),
        Qi(e, t),
        t.tag = 1,
        Ee(r) ? (e = !0,
        fs(t)) : e = !1,
        Bn(t, n),
        Zh(t, r, i),
        kl(t, r, i, n),
        Tl(null, t, r, !0, e, n);
    case 19:
        return sp(e, t, n);
    case 22:
        return tp(e, t, n)
    }
    throw Error(C(156, t.tag))
}
;
function Sp(e, t) {
    return Qd(e, t)
}
function Vy(e, t, n, r) {
    this.tag = e,
    this.key = n,
    this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
    this.index = 0,
    this.ref = null,
    this.pendingProps = t,
    this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
    this.mode = r,
    this.subtreeFlags = this.flags = 0,
    this.deletions = null,
    this.childLanes = this.lanes = 0,
    this.alternate = null
}
function Be(e, t, n, r) {
    return new Vy(e,t,n,r)
}
function Ha(e) {
    return e = e.prototype,
    !(!e || !e.isReactComponent)
}
function _y(e) {
    if (typeof e == "function")
        return Ha(e) ? 1 : 0;
    if (e != null) {
        if (e = e.$$typeof,
        e === ca)
            return 11;
        if (e === fa)
            return 14
    }
    return 2
}
function _t(e, t) {
    var n = e.alternate;
    return n === null ? (n = Be(e.tag, t, e.key, e.mode),
    n.elementType = e.elementType,
    n.type = e.type,
    n.stateNode = e.stateNode,
    n.alternate = e,
    e.alternate = n) : (n.pendingProps = t,
    n.type = e.type,
    n.flags = 0,
    n.subtreeFlags = 0,
    n.deletions = null),
    n.flags = e.flags & 14680064,
    n.childLanes = e.childLanes,
    n.lanes = e.lanes,
    n.child = e.child,
    n.memoizedProps = e.memoizedProps,
    n.memoizedState = e.memoizedState,
    n.updateQueue = e.updateQueue,
    t = e.dependencies,
    n.dependencies = t === null ? null : {
        lanes: t.lanes,
        firstContext: t.firstContext
    },
    n.sibling = e.sibling,
    n.index = e.index,
    n.ref = e.ref,
    n
}
function Zi(e, t, n, r, i, s) {
    var o = 2;
    if (r = e,
    typeof e == "function")
        Ha(e) && (o = 1);
    else if (typeof e == "string")
        o = 5;
    else
        e: switch (e) {
        case wn:
            return ln(n.children, i, s, t);
        case ua:
            o = 8,
            i |= 8;
            break;
        case Ko:
            return e = Be(12, n, t, i | 2),
            e.elementType = Ko,
            e.lanes = s,
            e;
        case Go:
            return e = Be(13, n, t, i),
            e.elementType = Go,
            e.lanes = s,
            e;
        case Qo:
            return e = Be(19, n, t, i),
            e.elementType = Qo,
            e.lanes = s,
            e;
        case Rd:
            return Ws(n, i, s, t);
        default:
            if (typeof e == "object" && e !== null)
                switch (e.$$typeof) {
                case Dd:
                    o = 10;
                    break e;
                case Ad:
                    o = 9;
                    break e;
                case ca:
                    o = 11;
                    break e;
                case fa:
                    o = 14;
                    break e;
                case St:
                    o = 16,
                    r = null;
                    break e
                }
            throw Error(C(130, e == null ? e : typeof e, ""))
        }
    return t = Be(o, n, t, i),
    t.elementType = e,
    t.type = r,
    t.lanes = s,
    t
}
function ln(e, t, n, r) {
    return e = Be(7, e, r, t),
    e.lanes = n,
    e
}
function Ws(e, t, n, r) {
    return e = Be(22, e, r, t),
    e.elementType = Rd,
    e.lanes = n,
    e.stateNode = {
        isHidden: !1
    },
    e
}
function No(e, t, n) {
    return e = Be(6, e, null, t),
    e.lanes = n,
    e
}
function Do(e, t, n) {
    return t = Be(4, e.children !== null ? e.children : [], e.key, t),
    t.lanes = n,
    t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation
    },
    t
}
function zy(e, t, n, r, i) {
    this.tag = t,
    this.containerInfo = e,
    this.finishedWork = this.pingCache = this.current = this.pendingChildren = null,
    this.timeoutHandle = -1,
    this.callbackNode = this.pendingContext = this.context = null,
    this.callbackPriority = 0,
    this.eventTimes = ao(0),
    this.expirationTimes = ao(-1),
    this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
    this.entanglements = ao(0),
    this.identifierPrefix = r,
    this.onRecoverableError = i,
    this.mutableSourceEagerHydrationData = null
}
function Ka(e, t, n, r, i, s, o, l, a) {
    return e = new zy(e,t,n,l,a),
    t === 1 ? (t = 1,
    s === !0 && (t |= 8)) : t = 0,
    s = Be(3, null, null, t),
    e.current = s,
    s.stateNode = e,
    s.memoizedState = {
        element: r,
        isDehydrated: n,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null
    },
    Da(s),
    e
}
function Iy(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
        $$typeof: xn,
        key: r == null ? null : "" + r,
        children: e,
        containerInfo: t,
        implementation: n
    }
}
function kp(e) {
    if (!e)
        return Ft;
    e = e._reactInternals;
    e: {
        if (mn(e) !== e || e.tag !== 1)
            throw Error(C(170));
        var t = e;
        do {
            switch (t.tag) {
            case 3:
                t = t.stateNode.context;
                break e;
            case 1:
                if (Ee(t.type)) {
                    t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                    break e
                }
            }
            t = t.return
        } while (t !== null);
        throw Error(C(171))
    }
    if (e.tag === 1) {
        var n = e.type;
        if (Ee(n))
            return kh(e, n, t)
    }
    return t
}
function Pp(e, t, n, r, i, s, o, l, a) {
    return e = Ka(n, r, !0, e, i, s, o, l, a),
    e.context = kp(null),
    n = e.current,
    r = xe(),
    i = Vt(n),
    s = ut(r, i),
    s.callback = t ?? null,
    Mt(n, s, i),
    e.current.lanes = i,
    li(e, i, r),
    je(e, r),
    e
}
function Hs(e, t, n, r) {
    var i = t.current
      , s = xe()
      , o = Vt(i);
    return n = kp(n),
    t.context === null ? t.context = n : t.pendingContext = n,
    t = ut(s, o),
    t.payload = {
        element: e
    },
    r = r === void 0 ? null : r,
    r !== null && (t.callback = r),
    e = Mt(i, t, o),
    e !== null && (Xe(e, i, o, s),
    Hi(e, i, o)),
    o
}
function Cs(e) {
    if (e = e.current,
    !e.child)
        return null;
    switch (e.child.tag) {
    case 5:
        return e.child.stateNode;
    default:
        return e.child.stateNode
    }
}
function Bc(e, t) {
    if (e = e.memoizedState,
    e !== null && e.dehydrated !== null) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t
    }
}
function Ga(e, t) {
    Bc(e, t),
    (e = e.alternate) && Bc(e, t)
}
function Oy() {
    return null
}
var Cp = typeof reportError == "function" ? reportError : function(e) {
    console.error(e)
}
;
function Qa(e) {
    this._internalRoot = e
}
Ks.prototype.render = Qa.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null)
        throw Error(C(409));
    Hs(e, t, null, null)
}
;
Ks.prototype.unmount = Qa.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        hn(function() {
            Hs(null, e, null, null)
        }),
        t[ht] = null
    }
}
;
function Ks(e) {
    this._internalRoot = e
}
Ks.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
        var t = th();
        e = {
            blockedOn: null,
            target: e,
            priority: t
        };
        for (var n = 0; n < Pt.length && t !== 0 && t < Pt[n].priority; n++)
            ;
        Pt.splice(n, 0, e),
        n === 0 && rh(e)
    }
}
;
function Ya(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
}
function Gs(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
}
function Uc() {}
function Fy(e, t, n, r, i) {
    if (i) {
        if (typeof r == "function") {
            var s = r;
            r = function() {
                var u = Cs(o);
                s.call(u)
            }
        }
        var o = Pp(t, r, e, 0, null, !1, !1, "", Uc);
        return e._reactRootContainer = o,
        e[ht] = o.current,
        $r(e.nodeType === 8 ? e.parentNode : e),
        hn(),
        o
    }
    for (; i = e.lastChild; )
        e.removeChild(i);
    if (typeof r == "function") {
        var l = r;
        r = function() {
            var u = Cs(a);
            l.call(u)
        }
    }
    var a = Ka(e, 0, !1, null, null, !1, !1, "", Uc);
    return e._reactRootContainer = a,
    e[ht] = a.current,
    $r(e.nodeType === 8 ? e.parentNode : e),
    hn(function() {
        Hs(t, a, n, r)
    }),
    a
}
function Qs(e, t, n, r, i) {
    var s = n._reactRootContainer;
    if (s) {
        var o = s;
        if (typeof i == "function") {
            var l = i;
            i = function() {
                var a = Cs(o);
                l.call(a)
            }
        }
        Hs(t, o, e, i)
    } else
        o = Fy(n, t, e, i, r);
    return Cs(o)
}
Jd = function(e) {
    switch (e.tag) {
    case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
            var n = gr(t.pendingLanes);
            n !== 0 && (pa(t, n | 1),
            je(t, q()),
            !(z & 6) && (Qn = q() + 500,
            Wt()))
        }
        break;
    case 13:
        hn(function() {
            var r = pt(e, 1);
            if (r !== null) {
                var i = xe();
                Xe(r, e, 1, i)
            }
        }),
        Ga(e, 1)
    }
}
;
ma = function(e) {
    if (e.tag === 13) {
        var t = pt(e, 134217728);
        if (t !== null) {
            var n = xe();
            Xe(t, e, 134217728, n)
        }
        Ga(e, 134217728)
    }
}
;
eh = function(e) {
    if (e.tag === 13) {
        var t = Vt(e)
          , n = pt(e, t);
        if (n !== null) {
            var r = xe();
            Xe(n, e, t, r)
        }
        Ga(e, t)
    }
}
;
th = function() {
    return I
}
;
nh = function(e, t) {
    var n = I;
    try {
        return I = e,
        t()
    } finally {
        I = n
    }
}
;
il = function(e, t, n) {
    switch (t) {
    case "input":
        if (Zo(e, n),
        t = n.name,
        n.type === "radio" && t != null) {
            for (n = e; n.parentNode; )
                n = n.parentNode;
            for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'),
            t = 0; t < n.length; t++) {
                var r = n[t];
                if (r !== e && r.form === e.form) {
                    var i = Os(r);
                    if (!i)
                        throw Error(C(90));
                    Ld(r),
                    Zo(r, i)
                }
            }
        }
        break;
    case "textarea":
        _d(e, n);
        break;
    case "select":
        t = n.value,
        t != null && zn(e, !!n.multiple, t, !1)
    }
}
;
bd = ba;
$d = hn;
var By = {
    usingClientEntryPoint: !1,
    Events: [ui, Cn, Os, Bd, Ud, ba]
}
  , dr = {
    findFiberByHostInstance: tn,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom"
}
  , Uy = {
    bundleType: dr.bundleType,
    version: dr.version,
    rendererPackageName: dr.rendererPackageName,
    rendererConfig: dr.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: vt.ReactCurrentDispatcher,
    findHostInstanceByFiber: function(e) {
        return e = Kd(e),
        e === null ? null : e.stateNode
    },
    findFiberByHostInstance: dr.findFiberByHostInstance || Oy,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
};
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var zi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!zi.isDisabled && zi.supportsFiber)
        try {
            Vs = zi.inject(Uy),
            tt = zi
        } catch {}
}
Ve.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = By;
Ve.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Ya(t))
        throw Error(C(200));
    return Iy(e, t, null, n)
}
;
Ve.createRoot = function(e, t) {
    if (!Ya(e))
        throw Error(C(299));
    var n = !1
      , r = ""
      , i = Cp;
    return t != null && (t.unstable_strictMode === !0 && (n = !0),
    t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
    t.onRecoverableError !== void 0 && (i = t.onRecoverableError)),
    t = Ka(e, 1, !1, null, null, n, !1, r, i),
    e[ht] = t.current,
    $r(e.nodeType === 8 ? e.parentNode : e),
    new Qa(t)
}
;
Ve.findDOMNode = function(e) {
    if (e == null)
        return null;
    if (e.nodeType === 1)
        return e;
    var t = e._reactInternals;
    if (t === void 0)
        throw typeof e.render == "function" ? Error(C(188)) : (e = Object.keys(e).join(","),
        Error(C(268, e)));
    return e = Kd(t),
    e = e === null ? null : e.stateNode,
    e
}
;
Ve.flushSync = function(e) {
    return hn(e)
}
;
Ve.hydrate = function(e, t, n) {
    if (!Gs(t))
        throw Error(C(200));
    return Qs(null, e, t, !0, n)
}
;
Ve.hydrateRoot = function(e, t, n) {
    if (!Ya(e))
        throw Error(C(405));
    var r = n != null && n.hydratedSources || null
      , i = !1
      , s = ""
      , o = Cp;
    if (n != null && (n.unstable_strictMode === !0 && (i = !0),
    n.identifierPrefix !== void 0 && (s = n.identifierPrefix),
    n.onRecoverableError !== void 0 && (o = n.onRecoverableError)),
    t = Pp(t, null, e, 1, n ?? null, i, !1, s, o),
    e[ht] = t.current,
    $r(e),
    r)
        for (e = 0; e < r.length; e++)
            n = r[e],
            i = n._getVersion,
            i = i(n._source),
            t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, i] : t.mutableSourceEagerHydrationData.push(n, i);
    return new Ks(t)
}
;
Ve.render = function(e, t, n) {
    if (!Gs(t))
        throw Error(C(200));
    return Qs(null, e, t, !1, n)
}
;
Ve.unmountComponentAtNode = function(e) {
    if (!Gs(e))
        throw Error(C(40));
    return e._reactRootContainer ? (hn(function() {
        Qs(null, null, e, !1, function() {
            e._reactRootContainer = null,
            e[ht] = null
        })
    }),
    !0) : !1
}
;
Ve.unstable_batchedUpdates = ba;
Ve.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!Gs(n))
        throw Error(C(200));
    if (e == null || e._reactInternals === void 0)
        throw Error(C(38));
    return Qs(e, t, n, !1, r)
}
;
Ve.version = "18.3.1-next-f1338f8080-20240426";
function Tp() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
            __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Tp)
        } catch (e) {
            console.error(e)
        }
}
Tp(),
Td.exports = Ve;
var by = Td.exports
  , bc = by;
Wo.createRoot = bc.createRoot,
Wo.hydrateRoot = bc.hydrateRoot;
/**
 * @remix-run/router v1.23.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function qr() {
    return qr = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    qr.apply(this, arguments)
}
var jt;
(function(e) {
    e.Pop = "POP",
    e.Push = "PUSH",
    e.Replace = "REPLACE"
}
)(jt || (jt = {}));
const $c = "popstate";
function $y(e) {
    e === void 0 && (e = {});
    function t(r, i) {
        let {pathname: s, search: o, hash: l} = r.location;
        return Il("", {
            pathname: s,
            search: o,
            hash: l
        }, i.state && i.state.usr || null, i.state && i.state.key || "default")
    }
    function n(r, i) {
        return typeof i == "string" ? i : Ts(i)
    }
    return Hy(t, n, null, e)
}
function ee(e, t) {
    if (e === !1 || e === null || typeof e > "u")
        throw new Error(t)
}
function Xa(e, t) {
    if (!e) {
        typeof console < "u" && console.warn(t);
        try {
            throw new Error(t)
        } catch {}
    }
}
function Wy() {
    return Math.random().toString(36).substr(2, 8)
}
function Wc(e, t) {
    return {
        usr: e.state,
        key: e.key,
        idx: t
    }
}
function Il(e, t, n, r) {
    return n === void 0 && (n = null),
    qr({
        pathname: typeof e == "string" ? e : e.pathname,
        search: "",
        hash: ""
    }, typeof t == "string" ? tr(t) : t, {
        state: n,
        key: t && t.key || r || Wy()
    })
}
function Ts(e) {
    let {pathname: t="/", search: n="", hash: r=""} = e;
    return n && n !== "?" && (t += n.charAt(0) === "?" ? n : "?" + n),
    r && r !== "#" && (t += r.charAt(0) === "#" ? r : "#" + r),
    t
}
function tr(e) {
    let t = {};
    if (e) {
        let n = e.indexOf("#");
        n >= 0 && (t.hash = e.substr(n),
        e = e.substr(0, n));
        let r = e.indexOf("?");
        r >= 0 && (t.search = e.substr(r),
        e = e.substr(0, r)),
        e && (t.pathname = e)
    }
    return t
}
function Hy(e, t, n, r) {
    r === void 0 && (r = {});
    let {window: i=document.defaultView, v5Compat: s=!1} = r
      , o = i.history
      , l = jt.Pop
      , a = null
      , u = c();
    u == null && (u = 0,
    o.replaceState(qr({}, o.state, {
        idx: u
    }), ""));
    function c() {
        return (o.state || {
            idx: null
        }).idx
    }
    function f() {
        l = jt.Pop;
        let S = c()
          , p = S == null ? null : S - u;
        u = S,
        a && a({
            action: l,
            location: x.location,
            delta: p
        })
    }
    function d(S, p) {
        l = jt.Push;
        let h = Il(x.location, S, p);
        u = c() + 1;
        let g = Wc(h, u)
          , w = x.createHref(h);
        try {
            o.pushState(g, "", w)
        } catch (k) {
            if (k instanceof DOMException && k.name === "DataCloneError")
                throw k;
            i.location.assign(w)
        }
        s && a && a({
            action: l,
            location: x.location,
            delta: 1
        })
    }
    function v(S, p) {
        l = jt.Replace;
        let h = Il(x.location, S, p);
        u = c();
        let g = Wc(h, u)
          , w = x.createHref(h);
        o.replaceState(g, "", w),
        s && a && a({
            action: l,
            location: x.location,
            delta: 0
        })
    }
    function y(S) {
        let p = i.location.origin !== "null" ? i.location.origin : i.location.href
          , h = typeof S == "string" ? S : Ts(S);
        return h = h.replace(/ $/, "%20"),
        ee(p, "No window.location.(origin|href) available to create URL for href: " + h),
        new URL(h,p)
    }
    let x = {
        get action() {
            return l
        },
        get location() {
            return e(i, o)
        },
        listen(S) {
            if (a)
                throw new Error("A history only accepts one active listener");
            return i.addEventListener($c, f),
            a = S,
            () => {
                i.removeEventListener($c, f),
                a = null
            }
        },
        createHref(S) {
            return t(i, S)
        },
        createURL: y,
        encodeLocation(S) {
            let p = y(S);
            return {
                pathname: p.pathname,
                search: p.search,
                hash: p.hash
            }
        },
        push: d,
        replace: v,
        go(S) {
            return o.go(S)
        }
    };
    return x
}
var Hc;
(function(e) {
    e.data = "data",
    e.deferred = "deferred",
    e.redirect = "redirect",
    e.error = "error"
}
)(Hc || (Hc = {}));
function Ky(e, t, n) {
    return n === void 0 && (n = "/"),
    Gy(e, t, n)
}
function Gy(e, t, n, r) {
    let i = typeof t == "string" ? tr(t) : t
      , s = Za(i.pathname || "/", n);
    if (s == null)
        return null;
    let o = Ep(e);
    Qy(o);
    let l = null;
    for (let a = 0; l == null && a < o.length; ++a) {
        let u = o0(s);
        l = r0(o[a], u)
    }
    return l
}
function Ep(e, t, n, r) {
    t === void 0 && (t = []),
    n === void 0 && (n = []),
    r === void 0 && (r = "");
    let i = (s, o, l) => {
        let a = {
            relativePath: l === void 0 ? s.path || "" : l,
            caseSensitive: s.caseSensitive === !0,
            childrenIndex: o,
            route: s
        };
        a.relativePath.startsWith("/") && (ee(a.relativePath.startsWith(r), 'Absolute route path "' + a.relativePath + '" nested under path ' + ('"' + r + '" is not valid. An absolute child route path ') + "must start with the combined path of all its parent routes."),
        a.relativePath = a.relativePath.slice(r.length));
        let u = zt([r, a.relativePath])
          , c = n.concat(a);
        s.children && s.children.length > 0 && (ee(s.index !== !0, "Index routes must not have child routes. Please remove " + ('all child routes from route path "' + u + '".')),
        Ep(s.children, t, c, u)),
        !(s.path == null && !s.index) && t.push({
            path: u,
            score: t0(u, s.index),
            routesMeta: c
        })
    }
    ;
    return e.forEach( (s, o) => {
        var l;
        if (s.path === "" || !((l = s.path) != null && l.includes("?")))
            i(s, o);
        else
            for (let a of jp(s.path))
                i(s, o, a)
    }
    ),
    t
}
function jp(e) {
    let t = e.split("/");
    if (t.length === 0)
        return [];
    let[n,...r] = t
      , i = n.endsWith("?")
      , s = n.replace(/\?$/, "");
    if (r.length === 0)
        return i ? [s, ""] : [s];
    let o = jp(r.join("/"))
      , l = [];
    return l.push(...o.map(a => a === "" ? s : [s, a].join("/"))),
    i && l.push(...o),
    l.map(a => e.startsWith("/") && a === "" ? "/" : a)
}
function Qy(e) {
    e.sort( (t, n) => t.score !== n.score ? n.score - t.score : n0(t.routesMeta.map(r => r.childrenIndex), n.routesMeta.map(r => r.childrenIndex)))
}
const Yy = /^:[\w-]+$/
  , Xy = 3
  , Zy = 2
  , qy = 1
  , Jy = 10
  , e0 = -2
  , Kc = e => e === "*";
function t0(e, t) {
    let n = e.split("/")
      , r = n.length;
    return n.some(Kc) && (r += e0),
    t && (r += Zy),
    n.filter(i => !Kc(i)).reduce( (i, s) => i + (Yy.test(s) ? Xy : s === "" ? qy : Jy), r)
}
function n0(e, t) {
    return e.length === t.length && e.slice(0, -1).every( (r, i) => r === t[i]) ? e[e.length - 1] - t[t.length - 1] : 0
}
function r0(e, t, n) {
    let {routesMeta: r} = e
      , i = {}
      , s = "/"
      , o = [];
    for (let l = 0; l < r.length; ++l) {
        let a = r[l]
          , u = l === r.length - 1
          , c = s === "/" ? t : t.slice(s.length) || "/"
          , f = i0({
            path: a.relativePath,
            caseSensitive: a.caseSensitive,
            end: u
        }, c)
          , d = a.route;
        if (!f)
            return null;
        Object.assign(i, f.params),
        o.push({
            params: i,
            pathname: zt([s, f.pathname]),
            pathnameBase: f0(zt([s, f.pathnameBase])),
            route: d
        }),
        f.pathnameBase !== "/" && (s = zt([s, f.pathnameBase]))
    }
    return o
}
function i0(e, t) {
    typeof e == "string" && (e = {
        path: e,
        caseSensitive: !1,
        end: !0
    });
    let[n,r] = s0(e.path, e.caseSensitive, e.end)
      , i = t.match(n);
    if (!i)
        return null;
    let s = i[0]
      , o = s.replace(/(.)\/+$/, "$1")
      , l = i.slice(1);
    return {
        params: r.reduce( (u, c, f) => {
            let {paramName: d, isOptional: v} = c;
            if (d === "*") {
                let x = l[f] || "";
                o = s.slice(0, s.length - x.length).replace(/(.)\/+$/, "$1")
            }
            const y = l[f];
            return v && !y ? u[d] = void 0 : u[d] = (y || "").replace(/%2F/g, "/"),
            u
        }
        , {}),
        pathname: s,
        pathnameBase: o,
        pattern: e
    }
}
function s0(e, t, n) {
    t === void 0 && (t = !1),
    n === void 0 && (n = !0),
    Xa(e === "*" || !e.endsWith("*") || e.endsWith("/*"), 'Route path "' + e + '" will be treated as if it were ' + ('"' + e.replace(/\*$/, "/*") + '" because the `*` character must ') + "always follow a `/` in the pattern. To get rid of this warning, " + ('please change the route path to "' + e.replace(/\*$/, "/*") + '".'));
    let r = []
      , i = "^" + e.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (o, l, a) => (r.push({
        paramName: l,
        isOptional: a != null
    }),
    a ? "/?([^\\/]+)?" : "/([^\\/]+)"));
    return e.endsWith("*") ? (r.push({
        paramName: "*"
    }),
    i += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : n ? i += "\\/*$" : e !== "" && e !== "/" && (i += "(?:(?=\\/|$))"),
    [new RegExp(i,t ? void 0 : "i"), r]
}
function o0(e) {
    try {
        return e.split("/").map(t => decodeURIComponent(t).replace(/\//g, "%2F")).join("/")
    } catch (t) {
        return Xa(!1, 'The URL path "' + e + '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' + ("encoding (" + t + ").")),
        e
    }
}
function Za(e, t) {
    if (t === "/")
        return e;
    if (!e.toLowerCase().startsWith(t.toLowerCase()))
        return null;
    let n = t.endsWith("/") ? t.length - 1 : t.length
      , r = e.charAt(n);
    return r && r !== "/" ? null : e.slice(n) || "/"
}
const l0 = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i
  , a0 = e => l0.test(e);
function u0(e, t) {
    t === void 0 && (t = "/");
    let {pathname: n, search: r="", hash: i=""} = typeof e == "string" ? tr(e) : e, s;
    if (n)
        if (a0(n))
            s = n;
        else {
            if (n.includes("//")) {
                let o = n;
                n = n.replace(/\/\/+/g, "/"),
                Xa(!1, "Pathnames cannot have embedded double slashes - normalizing " + (o + " -> " + n))
            }
            n.startsWith("/") ? s = Gc(n.substring(1), "/") : s = Gc(n, t)
        }
    else
        s = t;
    return {
        pathname: s,
        search: d0(r),
        hash: h0(i)
    }
}
function Gc(e, t) {
    let n = t.replace(/\/+$/, "").split("/");
    return e.split("/").forEach(i => {
        i === ".." ? n.length > 1 && n.pop() : i !== "." && n.push(i)
    }
    ),
    n.length > 1 ? n.join("/") : "/"
}
function Ao(e, t, n, r) {
    return "Cannot include a '" + e + "' character in a manually specified " + ("`to." + t + "` field [" + JSON.stringify(r) + "].  Please separate it out to the ") + ("`to." + n + "` field. Alternatively you may provide the full path as ") + 'a string in <Link to="..."> and the router will parse it for you.'
}
function c0(e) {
    return e.filter( (t, n) => n === 0 || t.route.path && t.route.path.length > 0)
}
function Np(e, t) {
    let n = c0(e);
    return t ? n.map( (r, i) => i === n.length - 1 ? r.pathname : r.pathnameBase) : n.map(r => r.pathnameBase)
}
function Dp(e, t, n, r) {
    r === void 0 && (r = !1);
    let i;
    typeof e == "string" ? i = tr(e) : (i = qr({}, e),
    ee(!i.pathname || !i.pathname.includes("?"), Ao("?", "pathname", "search", i)),
    ee(!i.pathname || !i.pathname.includes("#"), Ao("#", "pathname", "hash", i)),
    ee(!i.search || !i.search.includes("#"), Ao("#", "search", "hash", i)));
    let s = e === "" || i.pathname === "", o = s ? "/" : i.pathname, l;
    if (o == null)
        l = n;
    else {
        let f = t.length - 1;
        if (!r && o.startsWith("..")) {
            let d = o.split("/");
            for (; d[0] === ".."; )
                d.shift(),
                f -= 1;
            i.pathname = d.join("/")
        }
        l = f >= 0 ? t[f] : "/"
    }
    let a = u0(i, l)
      , u = o && o !== "/" && o.endsWith("/")
      , c = (s || o === ".") && n.endsWith("/");
    return !a.pathname.endsWith("/") && (u || c) && (a.pathname += "/"),
    a
}
const zt = e => e.join("/").replace(/\/\/+/g, "/")
  , f0 = e => e.replace(/\/+$/, "").replace(/^\/*/, "/")
  , d0 = e => !e || e === "?" ? "" : e.startsWith("?") ? e : "?" + e
  , h0 = e => !e || e === "#" ? "" : e.startsWith("#") ? e : "#" + e;
function p0(e) {
    return e != null && typeof e.status == "number" && typeof e.statusText == "string" && typeof e.internal == "boolean" && "data"in e
}
const Ap = ["post", "put", "patch", "delete"];
new Set(Ap);
const m0 = ["get", ...Ap];
new Set(m0);
/**
 * React Router v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function Jr() {
    return Jr = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    Jr.apply(this, arguments)
}
const qa = P.createContext(null)
  , g0 = P.createContext(null)
  , gn = P.createContext(null)
  , Ys = P.createContext(null)
  , Ht = P.createContext({
    outlet: null,
    matches: [],
    isDataRoute: !1
})
  , Rp = P.createContext(null);
function v0(e, t) {
    let {relative: n} = t === void 0 ? {} : t;
    fi() || ee(!1);
    let {basename: r, navigator: i} = P.useContext(gn)
      , {hash: s, pathname: o, search: l} = Lp(e, {
        relative: n
    })
      , a = o;
    return r !== "/" && (a = o === "/" ? r : zt([r, o])),
    i.createHref({
        pathname: a,
        search: l,
        hash: s
    })
}
function fi() {
    return P.useContext(Ys) != null
}
function di() {
    return fi() || ee(!1),
    P.useContext(Ys).location
}
function Mp(e) {
    P.useContext(gn).static || P.useLayoutEffect(e)
}
function y0() {
    let {isDataRoute: e} = P.useContext(Ht);
    return e ? M0() : x0()
}
function x0() {
    fi() || ee(!1);
    let e = P.useContext(qa)
      , {basename: t, future: n, navigator: r} = P.useContext(gn)
      , {matches: i} = P.useContext(Ht)
      , {pathname: s} = di()
      , o = JSON.stringify(Np(i, n.v7_relativeSplatPath))
      , l = P.useRef(!1);
    return Mp( () => {
        l.current = !0
    }
    ),
    P.useCallback(function(u, c) {
        if (c === void 0 && (c = {}),
        !l.current)
            return;
        if (typeof u == "number") {
            r.go(u);
            return
        }
        let f = Dp(u, JSON.parse(o), s, c.relative === "path");
        e == null && t !== "/" && (f.pathname = f.pathname === "/" ? t : zt([t, f.pathname])),
        (c.replace ? r.replace : r.push)(f, c.state, c)
    }, [t, r, o, s, e])
}
function w0() {
    let {matches: e} = P.useContext(Ht)
      , t = e[e.length - 1];
    return t ? t.params : {}
}
function Lp(e, t) {
    let {relative: n} = t === void 0 ? {} : t
      , {future: r} = P.useContext(gn)
      , {matches: i} = P.useContext(Ht)
      , {pathname: s} = di()
      , o = JSON.stringify(Np(i, r.v7_relativeSplatPath));
    return P.useMemo( () => Dp(e, JSON.parse(o), s, n === "path"), [e, o, s, n])
}
function S0(e, t) {
    return k0(e, t)
}
function k0(e, t, n, r) {
    fi() || ee(!1);
    let {navigator: i} = P.useContext(gn)
      , {matches: s} = P.useContext(Ht)
      , o = s[s.length - 1]
      , l = o ? o.params : {};
    o && o.pathname;
    let a = o ? o.pathnameBase : "/";
    o && o.route;
    let u = di(), c;
    if (t) {
        var f;
        let S = typeof t == "string" ? tr(t) : t;
        a === "/" || (f = S.pathname) != null && f.startsWith(a) || ee(!1),
        c = S
    } else
        c = u;
    let d = c.pathname || "/"
      , v = d;
    if (a !== "/") {
        let S = a.replace(/^\//, "").split("/");
        v = "/" + d.replace(/^\//, "").split("/").slice(S.length).join("/")
    }
    let y = Ky(e, {
        pathname: v
    })
      , x = j0(y && y.map(S => Object.assign({}, S, {
        params: Object.assign({}, l, S.params),
        pathname: zt([a, i.encodeLocation ? i.encodeLocation(S.pathname).pathname : S.pathname]),
        pathnameBase: S.pathnameBase === "/" ? a : zt([a, i.encodeLocation ? i.encodeLocation(S.pathnameBase).pathname : S.pathnameBase])
    })), s, n, r);
    return t && x ? P.createElement(Ys.Provider, {
        value: {
            location: Jr({
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default"
            }, c),
            navigationType: jt.Pop
        }
    }, x) : x
}
function P0() {
    let e = R0()
      , t = p0(e) ? e.status + " " + e.statusText : e instanceof Error ? e.message : JSON.stringify(e)
      , n = e instanceof Error ? e.stack : null
      , i = {
        padding: "0.5rem",
        backgroundColor: "rgba(200,200,200, 0.5)"
    };
    return P.createElement(P.Fragment, null, P.createElement("h2", null, "Unexpected Application Error!"), P.createElement("h3", {
        style: {
            fontStyle: "italic"
        }
    }, t), n ? P.createElement("pre", {
        style: i
    }, n) : null, null)
}
const C0 = P.createElement(P0, null);
class T0 extends P.Component {
    constructor(t) {
        super(t),
        this.state = {
            location: t.location,
            revalidation: t.revalidation,
            error: t.error
        }
    }
    static getDerivedStateFromError(t) {
        return {
            error: t
        }
    }
    static getDerivedStateFromProps(t, n) {
        return n.location !== t.location || n.revalidation !== "idle" && t.revalidation === "idle" ? {
            error: t.error,
            location: t.location,
            revalidation: t.revalidation
        } : {
            error: t.error !== void 0 ? t.error : n.error,
            location: n.location,
            revalidation: t.revalidation || n.revalidation
        }
    }
    componentDidCatch(t, n) {
        console.error("React Router caught the following error during render", t, n)
    }
    render() {
        return this.state.error !== void 0 ? P.createElement(Ht.Provider, {
            value: this.props.routeContext
        }, P.createElement(Rp.Provider, {
            value: this.state.error,
            children: this.props.component
        })) : this.props.children
    }
}
function E0(e) {
    let {routeContext: t, match: n, children: r} = e
      , i = P.useContext(qa);
    return i && i.static && i.staticContext && (n.route.errorElement || n.route.ErrorBoundary) && (i.staticContext._deepestRenderedBoundaryId = n.route.id),
    P.createElement(Ht.Provider, {
        value: t
    }, r)
}
function j0(e, t, n, r) {
    var i;
    if (t === void 0 && (t = []),
    n === void 0 && (n = null),
    r === void 0 && (r = null),
    e == null) {
        var s;
        if (!n)
            return null;
        if (n.errors)
            e = n.matches;
        else if ((s = r) != null && s.v7_partialHydration && t.length === 0 && !n.initialized && n.matches.length > 0)
            e = n.matches;
        else
            return null
    }
    let o = e
      , l = (i = n) == null ? void 0 : i.errors;
    if (l != null) {
        let c = o.findIndex(f => f.route.id && (l == null ? void 0 : l[f.route.id]) !== void 0);
        c >= 0 || ee(!1),
        o = o.slice(0, Math.min(o.length, c + 1))
    }
    let a = !1
      , u = -1;
    if (n && r && r.v7_partialHydration)
        for (let c = 0; c < o.length; c++) {
            let f = o[c];
            if ((f.route.HydrateFallback || f.route.hydrateFallbackElement) && (u = c),
            f.route.id) {
                let {loaderData: d, errors: v} = n
                  , y = f.route.loader && d[f.route.id] === void 0 && (!v || v[f.route.id] === void 0);
                if (f.route.lazy || y) {
                    a = !0,
                    u >= 0 ? o = o.slice(0, u + 1) : o = [o[0]];
                    break
                }
            }
        }
    return o.reduceRight( (c, f, d) => {
        let v, y = !1, x = null, S = null;
        n && (v = l && f.route.id ? l[f.route.id] : void 0,
        x = f.route.errorElement || C0,
        a && (u < 0 && d === 0 ? (L0("route-fallback"),
        y = !0,
        S = null) : u === d && (y = !0,
        S = f.route.hydrateFallbackElement || null)));
        let p = t.concat(o.slice(0, d + 1))
          , h = () => {
            let g;
            return v ? g = x : y ? g = S : f.route.Component ? g = P.createElement(f.route.Component, null) : f.route.element ? g = f.route.element : g = c,
            P.createElement(E0, {
                match: f,
                routeContext: {
                    outlet: c,
                    matches: p,
                    isDataRoute: n != null
                },
                children: g
            })
        }
        ;
        return n && (f.route.ErrorBoundary || f.route.errorElement || d === 0) ? P.createElement(T0, {
            location: n.location,
            revalidation: n.revalidation,
            component: x,
            error: v,
            children: h(),
            routeContext: {
                outlet: null,
                matches: p,
                isDataRoute: !0
            }
        }) : h()
    }
    , null)
}
var Vp = function(e) {
    return e.UseBlocker = "useBlocker",
    e.UseRevalidator = "useRevalidator",
    e.UseNavigateStable = "useNavigate",
    e
}(Vp || {})
  , _p = function(e) {
    return e.UseBlocker = "useBlocker",
    e.UseLoaderData = "useLoaderData",
    e.UseActionData = "useActionData",
    e.UseRouteError = "useRouteError",
    e.UseNavigation = "useNavigation",
    e.UseRouteLoaderData = "useRouteLoaderData",
    e.UseMatches = "useMatches",
    e.UseRevalidator = "useRevalidator",
    e.UseNavigateStable = "useNavigate",
    e.UseRouteId = "useRouteId",
    e
}(_p || {});
function N0(e) {
    let t = P.useContext(qa);
    return t || ee(!1),
    t
}
function D0(e) {
    let t = P.useContext(g0);
    return t || ee(!1),
    t
}
function A0(e) {
    let t = P.useContext(Ht);
    return t || ee(!1),
    t
}
function zp(e) {
    let t = A0()
      , n = t.matches[t.matches.length - 1];
    return n.route.id || ee(!1),
    n.route.id
}
function R0() {
    var e;
    let t = P.useContext(Rp)
      , n = D0()
      , r = zp();
    return t !== void 0 ? t : (e = n.errors) == null ? void 0 : e[r]
}
function M0() {
    let {router: e} = N0(Vp.UseNavigateStable)
      , t = zp(_p.UseNavigateStable)
      , n = P.useRef(!1);
    return Mp( () => {
        n.current = !0
    }
    ),
    P.useCallback(function(i, s) {
        s === void 0 && (s = {}),
        n.current && (typeof i == "number" ? e.navigate(i) : e.navigate(i, Jr({
            fromRouteId: t
        }, s)))
    }, [e, t])
}
const Qc = {};
function L0(e, t, n) {
    Qc[e] || (Qc[e] = !0)
}
function V0(e, t) {
    e == null || e.v7_startTransition,
    e == null || e.v7_relativeSplatPath
}
function yr(e) {
    ee(!1)
}
function _0(e) {
    let {basename: t="/", children: n=null, location: r, navigationType: i=jt.Pop, navigator: s, static: o=!1, future: l} = e;
    fi() && ee(!1);
    let a = t.replace(/^\/*/, "/")
      , u = P.useMemo( () => ({
        basename: a,
        navigator: s,
        static: o,
        future: Jr({
            v7_relativeSplatPath: !1
        }, l)
    }), [a, l, s, o]);
    typeof r == "string" && (r = tr(r));
    let {pathname: c="/", search: f="", hash: d="", state: v=null, key: y="default"} = r
      , x = P.useMemo( () => {
        let S = Za(c, a);
        return S == null ? null : {
            location: {
                pathname: S,
                search: f,
                hash: d,
                state: v,
                key: y
            },
            navigationType: i
        }
    }
    , [a, c, f, d, v, y, i]);
    return x == null ? null : P.createElement(gn.Provider, {
        value: u
    }, P.createElement(Ys.Provider, {
        children: n,
        value: x
    }))
}
function z0(e) {
    let {children: t, location: n} = e;
    return S0(Ol(t), n)
}
new Promise( () => {}
);
function Ol(e, t) {
    t === void 0 && (t = []);
    let n = [];
    return P.Children.forEach(e, (r, i) => {
        if (!P.isValidElement(r))
            return;
        let s = [...t, i];
        if (r.type === P.Fragment) {
            n.push.apply(n, Ol(r.props.children, s));
            return
        }
        r.type !== yr && ee(!1),
        !r.props.index || !r.props.children || ee(!1);
        let o = {
            id: r.props.id || s.join("-"),
            caseSensitive: r.props.caseSensitive,
            element: r.props.element,
            Component: r.props.Component,
            index: r.props.index,
            path: r.props.path,
            loader: r.props.loader,
            action: r.props.action,
            errorElement: r.props.errorElement,
            ErrorBoundary: r.props.ErrorBoundary,
            hasErrorBoundary: r.props.ErrorBoundary != null || r.props.errorElement != null,
            shouldRevalidate: r.props.shouldRevalidate,
            handle: r.props.handle,
            lazy: r.props.lazy
        };
        r.props.children && (o.children = Ol(r.props.children, s)),
        n.push(o)
    }
    ),
    n
}
/**
 * React Router DOM v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function Fl() {
    return Fl = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    Fl.apply(this, arguments)
}
function I0(e, t) {
    if (e == null)
        return {};
    var n = {}, r = Object.keys(e), i, s;
    for (s = 0; s < r.length; s++)
        i = r[s],
        !(t.indexOf(i) >= 0) && (n[i] = e[i]);
    return n
}
function O0(e) {
    return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey)
}
function F0(e, t) {
    return e.button === 0 && (!t || t === "_self") && !O0(e)
}
const B0 = ["onClick", "relative", "reloadDocument", "replace", "state", "target", "to", "preventScrollReset", "viewTransition"]
  , U0 = "6";
try {
    window.__reactRouterVersion = U0
} catch {}
const b0 = "startTransition"
  , Yc = Rg[b0];
function $0(e) {
    let {basename: t, children: n, future: r, window: i} = e
      , s = P.useRef();
    s.current == null && (s.current = $y({
        window: i,
        v5Compat: !0
    }));
    let o = s.current
      , [l,a] = P.useState({
        action: o.action,
        location: o.location
    })
      , {v7_startTransition: u} = r || {}
      , c = P.useCallback(f => {
        u && Yc ? Yc( () => a(f)) : a(f)
    }
    , [a, u]);
    return P.useLayoutEffect( () => o.listen(c), [o, c]),
    P.useEffect( () => V0(r), [r]),
    P.createElement(_0, {
        basename: t,
        children: n,
        location: l.location,
        navigationType: l.action,
        navigator: o,
        future: r
    })
}
const W0 = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u"
  , H0 = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i
  , It = P.forwardRef(function(t, n) {
    let {onClick: r, relative: i, reloadDocument: s, replace: o, state: l, target: a, to: u, preventScrollReset: c, viewTransition: f} = t, d = I0(t, B0), {basename: v} = P.useContext(gn), y, x = !1;
    if (typeof u == "string" && H0.test(u) && (y = u,
    W0))
        try {
            let g = new URL(window.location.href)
              , w = u.startsWith("//") ? new URL(g.protocol + u) : new URL(u)
              , k = Za(w.pathname, v);
            w.origin === g.origin && k != null ? u = k + w.search + w.hash : x = !0
        } catch {}
    let S = v0(u, {
        relative: i
    })
      , p = K0(u, {
        replace: o,
        state: l,
        target: a,
        preventScrollReset: c,
        relative: i,
        viewTransition: f
    });
    function h(g) {
        r && r(g),
        g.defaultPrevented || p(g)
    }
    return P.createElement("a", Fl({}, d, {
        href: y || S,
        onClick: x || s ? r : h,
        ref: n,
        target: a
    }))
});
var Xc;
(function(e) {
    e.UseScrollRestoration = "useScrollRestoration",
    e.UseSubmit = "useSubmit",
    e.UseSubmitFetcher = "useSubmitFetcher",
    e.UseFetcher = "useFetcher",
    e.useViewTransitionState = "useViewTransitionState"
}
)(Xc || (Xc = {}));
var Zc;
(function(e) {
    e.UseFetcher = "useFetcher",
    e.UseFetchers = "useFetchers",
    e.UseScrollRestoration = "useScrollRestoration"
}
)(Zc || (Zc = {}));
function K0(e, t) {
    let {target: n, replace: r, state: i, preventScrollReset: s, relative: o, viewTransition: l} = t === void 0 ? {} : t
      , a = y0()
      , u = di()
      , c = Lp(e, {
        relative: o
    });
    return P.useCallback(f => {
        if (F0(f, n)) {
            f.preventDefault();
            let d = r !== void 0 ? r : Ts(u) === Ts(c);
            a(e, {
                replace: d,
                state: i,
                preventScrollReset: s,
                relative: o,
                viewTransition: l
            })
        }
    }
    , [u, a, c, r, i, n, e, s, o, l])
}
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var G0 = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Q0 = e => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase().trim()
  , ke = (e, t) => {
    const n = P.forwardRef( ({color: r="currentColor", size: i=24, strokeWidth: s=2, absoluteStrokeWidth: o, className: l="", children: a, ...u}, c) => P.createElement("svg", {
        ref: c,
        ...G0,
        width: i,
        height: i,
        stroke: r,
        strokeWidth: o ? Number(s) * 24 / Number(i) : s,
        className: ["lucide", `lucide-${Q0(e)}`, l].join(" "),
        ...u
    }, [...t.map( ([f,d]) => P.createElement(f, d)), ...Array.isArray(a) ? a : [a]]));
    return n.displayName = `${e}`,
    n
}
;
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Y0 = ke("Activity", [["path", {
    d: "M22 12h-4l-3 9L9 3l-3 9H2",
    key: "d5dnw9"
}]]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const X0 = ke("ArrowRight", [["path", {
    d: "M5 12h14",
    key: "1ays0h"
}], ["path", {
    d: "m12 5 7 7-7 7",
    key: "xquz4c"
}]]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ip = ke("Award", [["circle", {
    cx: "12",
    cy: "8",
    r: "6",
    key: "1vp47v"
}], ["path", {
    d: "M15.477 12.89 17 22l-5-3-5 3 1.523-9.11",
    key: "em7aur"
}]]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ja = ke("CheckCircle2", [["circle", {
    cx: "12",
    cy: "12",
    r: "10",
    key: "1mglay"
}], ["path", {
    d: "m9 12 2 2 4-4",
    key: "dzmm74"
}]]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Z0 = ke("ChevronDown", [["path", {
    d: "m6 9 6 6 6-6",
    key: "qrunsl"
}]]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const q0 = ke("ChevronLeft", [["path", {
    d: "m15 18-6-6 6-6",
    key: "1wnfg3"
}]]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const J0 = ke("Menu", [["line", {
    x1: "4",
    x2: "20",
    y1: "12",
    y2: "12",
    key: "1e0a9i"
}], ["line", {
    x1: "4",
    x2: "20",
    y1: "6",
    y2: "6",
    key: "1owob3"
}], ["line", {
    x1: "4",
    x2: "20",
    y1: "18",
    y2: "18",
    key: "yk5zj1"
}]]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xs = ke("MessageCircle", [["path", {
    d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z",
    key: "vv11sd"
}]]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ex = ke("Play", [["polygon", {
    points: "5 3 19 12 5 21 5 3",
    key: "191637"
}]]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tx = ke("Settings", [["path", {
    d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
    key: "1qme2f"
}], ["circle", {
    cx: "12",
    cy: "12",
    r: "3",
    key: "1v7zrd"
}]]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const nx = ke("Shield", [["path", {
    d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
    key: "oel41y"
}]]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rx = ke("User", [["path", {
    d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",
    key: "975kel"
}], ["circle", {
    cx: "12",
    cy: "7",
    r: "4",
    key: "17ys0d"
}]]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ix = ke("Users", [["path", {
    d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
    key: "1yyitq"
}], ["circle", {
    cx: "9",
    cy: "7",
    r: "4",
    key: "nufk8"
}], ["path", {
    d: "M22 21v-2a4 4 0 0 0-3-3.87",
    key: "kshegd"
}], ["path", {
    d: "M16 3.13a4 4 0 0 1 0 7.75",
    key: "1da9ce"
}]]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const sx = ke("X", [["path", {
    d: "M18 6 6 18",
    key: "1bl5f8"
}], ["path", {
    d: "m6 6 12 12",
    key: "d8bk6v"
}]]);
/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ox = ke("Zap", [["polygon", {
    points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2",
    key: "45s27k"
}]])
  , lx = () => {
    const [e,t] = P.useState(!1)
      , i = [{
        name: "Ana Sayfa",
        href: di().pathname === "/" ? "#hero" : "/"
    }, {
        name: "Ürünler",
        href: "/urunler"
    }, {
        name: "Hakkımızda",
        href: "/hakkimizda"
    }];
    return m.jsxs("nav", {
        className: "fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-clinical-100 px-6 py-4 flex justify-between items-center",
        children: [m.jsxs(It, {
            to: "/",
            className: "flex items-center gap-2",
            children: [m.jsx("div", {
                className: "w-8 h-8 bg-clinical-600 rounded-lg flex items-center justify-center",
                children: m.jsx(Y0, {
                    className: "text-white w-5 h-5"
                })
            }), m.jsxs("span", {
                className: "text-xl font-bold text-clinical-900 tracking-tight",
                children: ["SHINING ", m.jsx("span", {
                    className: "text-clinical-600",
                    children: "3D"
                }), m.jsx("span", {
                    className: "text-clinical-400 font-light mx-2",
                    children: "|"
                }), m.jsx("span", {
                    className: "text-clinical-800",
                    children: "IDEALDENT"
                })]
            })]
        }), m.jsx("div", {
            className: "hidden md:flex gap-8 text-sm font-medium text-clinical-600",
            children: i.map(s => s.href.startsWith("#") ? m.jsx("a", {
                href: s.href,
                className: "hover:text-clinical-900 transition-colors",
                children: s.name
            }, s.name) : m.jsx(It, {
                to: s.href,
                className: "hover:text-clinical-900 transition-colors",
                children: s.name
            }, s.name))
        }), m.jsxs("div", {
            className: "flex items-center gap-4",
            children: [m.jsxs("a", {
                href: "https://wa.me/905309388788",
                target: "_blank",
                rel: "noopener noreferrer",
                className: "hidden sm:flex bg-clinical-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-clinical-700 transition-all shadow-lg shadow-clinical-200 items-center gap-2",
                children: [m.jsx(Xs, {
                    size: 16
                }), "İletişime Geç"]
            }), m.jsx("button", {
                className: "md:hidden text-clinical-900",
                onClick: () => t(!e),
                children: e ? m.jsx(sx, {
                    size: 24
                }) : m.jsx(J0, {
                    size: 24
                })
            })]
        }), e && m.jsxs("div", {
            className: "absolute top-full left-0 w-full bg-white border-b border-clinical-100 p-6 flex flex-col gap-4 md:hidden",
            children: [i.map(s => s.href.startsWith("#") ? m.jsx("a", {
                href: s.href,
                onClick: () => t(!1),
                className: "text-lg font-medium text-clinical-600",
                children: s.name
            }, s.name) : m.jsx(It, {
                to: s.href,
                onClick: () => t(!1),
                className: "text-lg font-medium text-clinical-600",
                children: s.name
            }, s.name)), m.jsx("a", {
                href: "https://wa.me/905309388788",
                className: "bg-clinical-600 text-white px-5 py-3 rounded-xl text-center font-semibold",
                children: "İletişime Geç"
            })]
        })]
    })
}
  , ax = () => m.jsx("footer", {
    className: "py-12 border-t border-slate-100 bg-white text-center",
    children: m.jsx("p", {
        className: "text-slate-400 text-sm",
        children: "© 2026 Idealdent & Shining 3D Dental. Tüm hakları saklıdır."
    })
})
  , Op = P.createContext({});
function ux(e) {
    const t = P.useRef(null);
    return t.current === null && (t.current = e()),
    t.current
}
const eu = P.createContext(null)
  , Fp = P.createContext({
    transformPagePoint: e => e,
    isStatic: !1,
    reducedMotion: "never"
});
function cx(e=!0) {
    const t = P.useContext(eu);
    if (t === null)
        return [!0, null];
    const {isPresent: n, onExitComplete: r, register: i} = t
      , s = P.useId();
    P.useEffect( () => {
        e && i(s)
    }
    , [e]);
    const o = P.useCallback( () => e && r && r(s), [s, r, e]);
    return !n && r ? [!1, o] : [!0]
}
const tu = typeof window < "u"
  , fx = tu ? P.useLayoutEffect : P.useEffect
  , Re = e => e;
let Bp = Re;
function nu(e) {
    let t;
    return () => (t === void 0 && (t = e()),
    t)
}
const Yn = (e, t, n) => {
    const r = t - e;
    return r === 0 ? 1 : (n - e) / r
}
  , ct = e => e * 1e3
  , ft = e => e / 1e3
  , dx = {
    useManualTiming: !1
};
function hx(e) {
    let t = new Set
      , n = new Set
      , r = !1
      , i = !1;
    const s = new WeakSet;
    let o = {
        delta: 0,
        timestamp: 0,
        isProcessing: !1
    };
    function l(u) {
        s.has(u) && (a.schedule(u),
        e()),
        u(o)
    }
    const a = {
        schedule: (u, c=!1, f=!1) => {
            const v = f && r ? t : n;
            return c && s.add(u),
            v.has(u) || v.add(u),
            u
        }
        ,
        cancel: u => {
            n.delete(u),
            s.delete(u)
        }
        ,
        process: u => {
            if (o = u,
            r) {
                i = !0;
                return
            }
            r = !0,
            [t,n] = [n, t],
            t.forEach(l),
            t.clear(),
            r = !1,
            i && (i = !1,
            a.process(u))
        }
    };
    return a
}
const Ii = ["read", "resolveKeyframes", "update", "preRender", "render", "postRender"]
  , px = 40;
function Up(e, t) {
    let n = !1
      , r = !0;
    const i = {
        delta: 0,
        timestamp: 0,
        isProcessing: !1
    }
      , s = () => n = !0
      , o = Ii.reduce( (p, h) => (p[h] = hx(s),
    p), {})
      , {read: l, resolveKeyframes: a, update: u, preRender: c, render: f, postRender: d} = o
      , v = () => {
        const p = performance.now();
        n = !1,
        i.delta = r ? 1e3 / 60 : Math.max(Math.min(p - i.timestamp, px), 1),
        i.timestamp = p,
        i.isProcessing = !0,
        l.process(i),
        a.process(i),
        u.process(i),
        c.process(i),
        f.process(i),
        d.process(i),
        i.isProcessing = !1,
        n && t && (r = !1,
        e(v))
    }
      , y = () => {
        n = !0,
        r = !0,
        i.isProcessing || e(v)
    }
    ;
    return {
        schedule: Ii.reduce( (p, h) => {
            const g = o[h];
            return p[h] = (w, k=!1, E=!1) => (n || y(),
            g.schedule(w, k, E)),
            p
        }
        , {}),
        cancel: p => {
            for (let h = 0; h < Ii.length; h++)
                o[Ii[h]].cancel(p)
        }
        ,
        state: i,
        steps: o
    }
}
const {schedule: U, cancel: Bt, state: ue, steps: Ro} = Up(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Re, !0)
  , bp = P.createContext({
    strict: !1
})
  , qc = {
    animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"],
    exit: ["exit"],
    drag: ["drag", "dragControls"],
    focus: ["whileFocus"],
    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
    layout: ["layout", "layoutId"]
}
  , Xn = {};
for (const e in qc)
    Xn[e] = {
        isEnabled: t => qc[e].some(n => !!t[n])
    };
function mx(e) {
    for (const t in e)
        Xn[t] = {
            ...Xn[t],
            ...e[t]
        }
}
const gx = new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "custom", "inherit", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "globalTapTarget", "ignoreStrict", "viewport"]);
function Es(e) {
    return e.startsWith("while") || e.startsWith("drag") && e !== "draggable" || e.startsWith("layout") || e.startsWith("onTap") || e.startsWith("onPan") || e.startsWith("onLayout") || gx.has(e)
}
let $p = e => !Es(e);
function vx(e) {
    e && ($p = t => t.startsWith("on") ? !Es(t) : e(t))
}
try {
    vx(require("@emotion/is-prop-valid").default)
} catch {}
function yx(e, t, n) {
    const r = {};
    for (const i in e)
        i === "values" && typeof e.values == "object" || ($p(i) || n === !0 && Es(i) || !t && !Es(i) || e.draggable && i.startsWith("onDrag")) && (r[i] = e[i]);
    return r
}
function xx(e) {
    if (typeof Proxy > "u")
        return e;
    const t = new Map
      , n = (...r) => e(...r);
    return new Proxy(n,{
        get: (r, i) => i === "create" ? e : (t.has(i) || t.set(i, e(i)),
        t.get(i))
    })
}
const Zs = P.createContext({});
function ei(e) {
    return typeof e == "string" || Array.isArray(e)
}
function qs(e) {
    return e !== null && typeof e == "object" && typeof e.start == "function"
}
const ru = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"]
  , iu = ["initial", ...ru];
function Js(e) {
    return qs(e.animate) || iu.some(t => ei(e[t]))
}
function Wp(e) {
    return !!(Js(e) || e.variants)
}
function wx(e, t) {
    if (Js(e)) {
        const {initial: n, animate: r} = e;
        return {
            initial: n === !1 || ei(n) ? n : void 0,
            animate: ei(r) ? r : void 0
        }
    }
    return e.inherit !== !1 ? t : {}
}
function Sx(e) {
    const {initial: t, animate: n} = wx(e, P.useContext(Zs));
    return P.useMemo( () => ({
        initial: t,
        animate: n
    }), [Jc(t), Jc(n)])
}
function Jc(e) {
    return Array.isArray(e) ? e.join(" ") : e
}
const kx = Symbol.for("motionComponentSymbol");
function Rn(e) {
    return e && typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current")
}
function Px(e, t, n) {
    return P.useCallback(r => {
        r && e.onMount && e.onMount(r),
        t && (r ? t.mount(r) : t.unmount()),
        n && (typeof n == "function" ? n(r) : Rn(n) && (n.current = r))
    }
    , [t])
}
const su = e => e.replace(/([a-z])([A-Z])/gu, "$1-$2").toLowerCase()
  , Cx = "framerAppearId"
  , Hp = "data-" + su(Cx)
  , {schedule: ou} = Up(queueMicrotask, !1)
  , Kp = P.createContext({});
function Tx(e, t, n, r, i) {
    var s, o;
    const {visualElement: l} = P.useContext(Zs)
      , a = P.useContext(bp)
      , u = P.useContext(eu)
      , c = P.useContext(Fp).reducedMotion
      , f = P.useRef(null);
    r = r || a.renderer,
    !f.current && r && (f.current = r(e, {
        visualState: t,
        parent: l,
        props: n,
        presenceContext: u,
        blockInitialAnimation: u ? u.initial === !1 : !1,
        reducedMotionConfig: c
    }));
    const d = f.current
      , v = P.useContext(Kp);
    d && !d.projection && i && (d.type === "html" || d.type === "svg") && Ex(f.current, n, i, v);
    const y = P.useRef(!1);
    P.useInsertionEffect( () => {
        d && y.current && d.update(n, u)
    }
    );
    const x = n[Hp]
      , S = P.useRef(!!x && !(!((s = window.MotionHandoffIsComplete) === null || s === void 0) && s.call(window, x)) && ((o = window.MotionHasOptimisedAnimation) === null || o === void 0 ? void 0 : o.call(window, x)));
    return fx( () => {
        d && (y.current = !0,
        window.MotionIsMounted = !0,
        d.updateFeatures(),
        ou.render(d.render),
        S.current && d.animationState && d.animationState.animateChanges())
    }
    ),
    P.useEffect( () => {
        d && (!S.current && d.animationState && d.animationState.animateChanges(),
        S.current && (queueMicrotask( () => {
            var p;
            (p = window.MotionHandoffMarkAsComplete) === null || p === void 0 || p.call(window, x)
        }
        ),
        S.current = !1))
    }
    ),
    d
}
function Ex(e, t, n, r) {
    const {layoutId: i, layout: s, drag: o, dragConstraints: l, layoutScroll: a, layoutRoot: u} = t;
    e.projection = new n(e.latestValues,t["data-framer-portal-id"] ? void 0 : Gp(e.parent)),
    e.projection.setOptions({
        layoutId: i,
        layout: s,
        alwaysMeasureLayout: !!o || l && Rn(l),
        visualElement: e,
        animationType: typeof s == "string" ? s : "both",
        initialPromotionConfig: r,
        layoutScroll: a,
        layoutRoot: u
    })
}
function Gp(e) {
    if (e)
        return e.options.allowProjection !== !1 ? e.projection : Gp(e.parent)
}
function jx({preloadedFeatures: e, createVisualElement: t, useRender: n, useVisualState: r, Component: i}) {
    var s, o;
    e && mx(e);
    function l(u, c) {
        let f;
        const d = {
            ...P.useContext(Fp),
            ...u,
            layoutId: Nx(u)
        }
          , {isStatic: v} = d
          , y = Sx(u)
          , x = r(u, v);
        if (!v && tu) {
            Dx();
            const S = Ax(d);
            f = S.MeasureLayout,
            y.visualElement = Tx(i, x, d, t, S.ProjectionNode)
        }
        return m.jsxs(Zs.Provider, {
            value: y,
            children: [f && y.visualElement ? m.jsx(f, {
                visualElement: y.visualElement,
                ...d
            }) : null, n(i, u, Px(x, y.visualElement, c), x, v, y.visualElement)]
        })
    }
    l.displayName = `motion.${typeof i == "string" ? i : `create(${(o = (s = i.displayName) !== null && s !== void 0 ? s : i.name) !== null && o !== void 0 ? o : ""})`}`;
    const a = P.forwardRef(l);
    return a[kx] = i,
    a
}
function Nx({layoutId: e}) {
    const t = P.useContext(Op).id;
    return t && e !== void 0 ? t + "-" + e : e
}
function Dx(e, t) {
    P.useContext(bp).strict
}
function Ax(e) {
    const {drag: t, layout: n} = Xn;
    if (!t && !n)
        return {};
    const r = {
        ...t,
        ...n
    };
    return {
        MeasureLayout: t != null && t.isEnabled(e) || n != null && n.isEnabled(e) ? r.MeasureLayout : void 0,
        ProjectionNode: r.ProjectionNode
    }
}
const Rx = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];
function lu(e) {
    return typeof e != "string" || e.includes("-") ? !1 : !!(Rx.indexOf(e) > -1 || /[A-Z]/u.test(e))
}
function ef(e) {
    const t = [{}, {}];
    return e == null || e.values.forEach( (n, r) => {
        t[0][r] = n.get(),
        t[1][r] = n.getVelocity()
    }
    ),
    t
}
function au(e, t, n, r) {
    if (typeof t == "function") {
        const [i,s] = ef(r);
        t = t(n !== void 0 ? n : e.custom, i, s)
    }
    if (typeof t == "string" && (t = e.variants && e.variants[t]),
    typeof t == "function") {
        const [i,s] = ef(r);
        t = t(n !== void 0 ? n : e.custom, i, s)
    }
    return t
}
const Bl = e => Array.isArray(e)
  , Mx = e => !!(e && typeof e == "object" && e.mix && e.toValue)
  , Lx = e => Bl(e) ? e[e.length - 1] || 0 : e
  , ge = e => !!(e && e.getVelocity);
function qi(e) {
    const t = ge(e) ? e.get() : e;
    return Mx(t) ? t.toValue() : t
}
function Vx({scrapeMotionValuesFromProps: e, createRenderState: t, onUpdate: n}, r, i, s) {
    const o = {
        latestValues: _x(r, i, s, e),
        renderState: t()
    };
    return n && (o.onMount = l => n({
        props: r,
        current: l,
        ...o
    }),
    o.onUpdate = l => n(l)),
    o
}
const Qp = e => (t, n) => {
    const r = P.useContext(Zs)
      , i = P.useContext(eu)
      , s = () => Vx(e, t, r, i);
    return n ? s() : ux(s)
}
;
function _x(e, t, n, r) {
    const i = {}
      , s = r(e, {});
    for (const d in s)
        i[d] = qi(s[d]);
    let {initial: o, animate: l} = e;
    const a = Js(e)
      , u = Wp(e);
    t && u && !a && e.inherit !== !1 && (o === void 0 && (o = t.initial),
    l === void 0 && (l = t.animate));
    let c = n ? n.initial === !1 : !1;
    c = c || o === !1;
    const f = c ? l : o;
    if (f && typeof f != "boolean" && !qs(f)) {
        const d = Array.isArray(f) ? f : [f];
        for (let v = 0; v < d.length; v++) {
            const y = au(e, d[v]);
            if (y) {
                const {transitionEnd: x, transition: S, ...p} = y;
                for (const h in p) {
                    let g = p[h];
                    if (Array.isArray(g)) {
                        const w = c ? g.length - 1 : 0;
                        g = g[w]
                    }
                    g !== null && (i[h] = g)
                }
                for (const h in x)
                    i[h] = x[h]
            }
        }
    }
    return i
}
const nr = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"]
  , vn = new Set(nr)
  , Yp = e => t => typeof t == "string" && t.startsWith(e)
  , Xp = Yp("--")
  , zx = Yp("var(--")
  , uu = e => zx(e) ? Ix.test(e.split("/*")[0].trim()) : !1
  , Ix = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu
  , Zp = (e, t) => t && typeof e == "number" ? t.transform(e) : e
  , gt = (e, t, n) => n > t ? t : n < e ? e : n
  , rr = {
    test: e => typeof e == "number",
    parse: parseFloat,
    transform: e => e
}
  , ti = {
    ...rr,
    transform: e => gt(0, 1, e)
}
  , Oi = {
    ...rr,
    default: 1
}
  , hi = e => ({
    test: t => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
    parse: parseFloat,
    transform: t => `${t}${e}`
})
  , wt = hi("deg")
  , rt = hi("%")
  , A = hi("px")
  , Ox = hi("vh")
  , Fx = hi("vw")
  , tf = {
    ...rt,
    parse: e => rt.parse(e) / 100,
    transform: e => rt.transform(e * 100)
}
  , Bx = {
    borderWidth: A,
    borderTopWidth: A,
    borderRightWidth: A,
    borderBottomWidth: A,
    borderLeftWidth: A,
    borderRadius: A,
    radius: A,
    borderTopLeftRadius: A,
    borderTopRightRadius: A,
    borderBottomRightRadius: A,
    borderBottomLeftRadius: A,
    width: A,
    maxWidth: A,
    height: A,
    maxHeight: A,
    top: A,
    right: A,
    bottom: A,
    left: A,
    padding: A,
    paddingTop: A,
    paddingRight: A,
    paddingBottom: A,
    paddingLeft: A,
    margin: A,
    marginTop: A,
    marginRight: A,
    marginBottom: A,
    marginLeft: A,
    backgroundPositionX: A,
    backgroundPositionY: A
}
  , Ux = {
    rotate: wt,
    rotateX: wt,
    rotateY: wt,
    rotateZ: wt,
    scale: Oi,
    scaleX: Oi,
    scaleY: Oi,
    scaleZ: Oi,
    skew: wt,
    skewX: wt,
    skewY: wt,
    distance: A,
    translateX: A,
    translateY: A,
    translateZ: A,
    x: A,
    y: A,
    z: A,
    perspective: A,
    transformPerspective: A,
    opacity: ti,
    originX: tf,
    originY: tf,
    originZ: A
}
  , nf = {
    ...rr,
    transform: Math.round
}
  , cu = {
    ...Bx,
    ...Ux,
    zIndex: nf,
    size: A,
    fillOpacity: ti,
    strokeOpacity: ti,
    numOctaves: nf
}
  , bx = {
    x: "translateX",
    y: "translateY",
    z: "translateZ",
    transformPerspective: "perspective"
}
  , $x = nr.length;
function Wx(e, t, n) {
    let r = ""
      , i = !0;
    for (let s = 0; s < $x; s++) {
        const o = nr[s]
          , l = e[o];
        if (l === void 0)
            continue;
        let a = !0;
        if (typeof l == "number" ? a = l === (o.startsWith("scale") ? 1 : 0) : a = parseFloat(l) === 0,
        !a || n) {
            const u = Zp(l, cu[o]);
            if (!a) {
                i = !1;
                const c = bx[o] || o;
                r += `${c}(${u}) `
            }
            n && (t[o] = u)
        }
    }
    return r = r.trim(),
    n ? r = n(t, i ? "" : r) : i && (r = "none"),
    r
}
function fu(e, t, n) {
    const {style: r, vars: i, transformOrigin: s} = e;
    let o = !1
      , l = !1;
    for (const a in t) {
        const u = t[a];
        if (vn.has(a)) {
            o = !0;
            continue
        } else if (Xp(a)) {
            i[a] = u;
            continue
        } else {
            const c = Zp(u, cu[a]);
            a.startsWith("origin") ? (l = !0,
            s[a] = c) : r[a] = c
        }
    }
    if (t.transform || (o || n ? r.transform = Wx(t, e.transform, n) : r.transform && (r.transform = "none")),
    l) {
        const {originX: a="50%", originY: u="50%", originZ: c=0} = s;
        r.transformOrigin = `${a} ${u} ${c}`
    }
}
const Hx = {
    offset: "stroke-dashoffset",
    array: "stroke-dasharray"
}
  , Kx = {
    offset: "strokeDashoffset",
    array: "strokeDasharray"
};
function Gx(e, t, n=1, r=0, i=!0) {
    e.pathLength = 1;
    const s = i ? Hx : Kx;
    e[s.offset] = A.transform(-r);
    const o = A.transform(t)
      , l = A.transform(n);
    e[s.array] = `${o} ${l}`
}
function rf(e, t, n) {
    return typeof e == "string" ? e : A.transform(t + n * e)
}
function Qx(e, t, n) {
    const r = rf(t, e.x, e.width)
      , i = rf(n, e.y, e.height);
    return `${r} ${i}`
}
function du(e, {attrX: t, attrY: n, attrScale: r, originX: i, originY: s, pathLength: o, pathSpacing: l=1, pathOffset: a=0, ...u}, c, f) {
    if (fu(e, u, f),
    c) {
        e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
        return
    }
    e.attrs = e.style,
    e.style = {};
    const {attrs: d, style: v, dimensions: y} = e;
    d.transform && (y && (v.transform = d.transform),
    delete d.transform),
    y && (i !== void 0 || s !== void 0 || v.transform) && (v.transformOrigin = Qx(y, i !== void 0 ? i : .5, s !== void 0 ? s : .5)),
    t !== void 0 && (d.x = t),
    n !== void 0 && (d.y = n),
    r !== void 0 && (d.scale = r),
    o !== void 0 && Gx(d, o, l, a, !1)
}
const hu = () => ({
    style: {},
    transform: {},
    transformOrigin: {},
    vars: {}
})
  , qp = () => ({
    ...hu(),
    attrs: {}
})
  , pu = e => typeof e == "string" && e.toLowerCase() === "svg";
function Jp(e, {style: t, vars: n}, r, i) {
    Object.assign(e.style, t, i && i.getProjectionStyles(r));
    for (const s in n)
        e.style.setProperty(s, n[s])
}
const em = new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"]);
function tm(e, t, n, r) {
    Jp(e, t, void 0, r);
    for (const i in t.attrs)
        e.setAttribute(em.has(i) ? i : su(i), t.attrs[i])
}
const js = {};
function Yx(e) {
    Object.assign(js, e)
}
function nm(e, {layout: t, layoutId: n}) {
    return vn.has(e) || e.startsWith("origin") || (t || n !== void 0) && (!!js[e] || e === "opacity")
}
function mu(e, t, n) {
    var r;
    const {style: i} = e
      , s = {};
    for (const o in i)
        (ge(i[o]) || t.style && ge(t.style[o]) || nm(o, e) || ((r = n == null ? void 0 : n.getValue(o)) === null || r === void 0 ? void 0 : r.liveStyle) !== void 0) && (s[o] = i[o]);
    return s
}
function rm(e, t, n) {
    const r = mu(e, t, n);
    for (const i in e)
        if (ge(e[i]) || ge(t[i])) {
            const s = nr.indexOf(i) !== -1 ? "attr" + i.charAt(0).toUpperCase() + i.substring(1) : i;
            r[s] = e[i]
        }
    return r
}
function Xx(e, t) {
    try {
        t.dimensions = typeof e.getBBox == "function" ? e.getBBox() : e.getBoundingClientRect()
    } catch {
        t.dimensions = {
            x: 0,
            y: 0,
            width: 0,
            height: 0
        }
    }
}
const sf = ["x", "y", "width", "height", "cx", "cy", "r"]
  , Zx = {
    useVisualState: Qp({
        scrapeMotionValuesFromProps: rm,
        createRenderState: qp,
        onUpdate: ({props: e, prevProps: t, current: n, renderState: r, latestValues: i}) => {
            if (!n)
                return;
            let s = !!e.drag;
            if (!s) {
                for (const l in i)
                    if (vn.has(l)) {
                        s = !0;
                        break
                    }
            }
            if (!s)
                return;
            let o = !t;
            if (t)
                for (let l = 0; l < sf.length; l++) {
                    const a = sf[l];
                    e[a] !== t[a] && (o = !0)
                }
            o && U.read( () => {
                Xx(n, r),
                U.render( () => {
                    du(r, i, pu(n.tagName), e.transformTemplate),
                    tm(n, r)
                }
                )
            }
            )
        }
    })
}
  , qx = {
    useVisualState: Qp({
        scrapeMotionValuesFromProps: mu,
        createRenderState: hu
    })
};
function im(e, t, n) {
    for (const r in t)
        !ge(t[r]) && !nm(r, n) && (e[r] = t[r])
}
function Jx({transformTemplate: e}, t) {
    return P.useMemo( () => {
        const n = hu();
        return fu(n, t, e),
        Object.assign({}, n.vars, n.style)
    }
    , [t])
}
function e1(e, t) {
    const n = e.style || {}
      , r = {};
    return im(r, n, e),
    Object.assign(r, Jx(e, t)),
    r
}
function t1(e, t) {
    const n = {}
      , r = e1(e, t);
    return e.drag && e.dragListener !== !1 && (n.draggable = !1,
    r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = "none",
    r.touchAction = e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`),
    e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (n.tabIndex = 0),
    n.style = r,
    n
}
function n1(e, t, n, r) {
    const i = P.useMemo( () => {
        const s = qp();
        return du(s, t, pu(r), e.transformTemplate),
        {
            ...s.attrs,
            style: {
                ...s.style
            }
        }
    }
    , [t]);
    if (e.style) {
        const s = {};
        im(s, e.style, e),
        i.style = {
            ...s,
            ...i.style
        }
    }
    return i
}
function r1(e=!1) {
    return (n, r, i, {latestValues: s}, o) => {
        const a = (lu(n) ? n1 : t1)(r, s, o, n)
          , u = yx(r, typeof n == "string", e)
          , c = n !== P.Fragment ? {
            ...u,
            ...a,
            ref: i
        } : {}
          , {children: f} = r
          , d = P.useMemo( () => ge(f) ? f.get() : f, [f]);
        return P.createElement(n, {
            ...c,
            children: d
        })
    }
}
function i1(e, t) {
    return function(r, {forwardMotionProps: i}={
        forwardMotionProps: !1
    }) {
        const o = {
            ...lu(r) ? Zx : qx,
            preloadedFeatures: e,
            useRender: r1(i),
            createVisualElement: t,
            Component: r
        };
        return jx(o)
    }
}
function sm(e, t) {
    if (!Array.isArray(t))
        return !1;
    const n = t.length;
    if (n !== e.length)
        return !1;
    for (let r = 0; r < n; r++)
        if (t[r] !== e[r])
            return !1;
    return !0
}
function eo(e, t, n) {
    const r = e.getProps();
    return au(r, t, n !== void 0 ? n : r.custom, e)
}
const s1 = nu( () => window.ScrollTimeline !== void 0);
class o1 {
    constructor(t) {
        this.stop = () => this.runAll("stop"),
        this.animations = t.filter(Boolean)
    }
    get finished() {
        return Promise.all(this.animations.map(t => "finished"in t ? t.finished : t))
    }
    getAll(t) {
        return this.animations[0][t]
    }
    setAll(t, n) {
        for (let r = 0; r < this.animations.length; r++)
            this.animations[r][t] = n
    }
    attachTimeline(t, n) {
        const r = this.animations.map(i => {
            if (s1() && i.attachTimeline)
                return i.attachTimeline(t);
            if (typeof n == "function")
                return n(i)
        }
        );
        return () => {
            r.forEach( (i, s) => {
                i && i(),
                this.animations[s].stop()
            }
            )
        }
    }
    get time() {
        return this.getAll("time")
    }
    set time(t) {
        this.setAll("time", t)
    }
    get speed() {
        return this.getAll("speed")
    }
    set speed(t) {
        this.setAll("speed", t)
    }
    get startTime() {
        return this.getAll("startTime")
    }
    get duration() {
        let t = 0;
        for (let n = 0; n < this.animations.length; n++)
            t = Math.max(t, this.animations[n].duration);
        return t
    }
    runAll(t) {
        this.animations.forEach(n => n[t]())
    }
    flatten() {
        this.runAll("flatten")
    }
    play() {
        this.runAll("play")
    }
    pause() {
        this.runAll("pause")
    }
    cancel() {
        this.runAll("cancel")
    }
    complete() {
        this.runAll("complete")
    }
}
class l1 extends o1 {
    then(t, n) {
        return Promise.all(this.animations).then(t).catch(n)
    }
}
function gu(e, t) {
    return e ? e[t] || e.default || e : void 0
}
const Ul = 2e4;
function om(e) {
    let t = 0;
    const n = 50;
    let r = e.next(t);
    for (; !r.done && t < Ul; )
        t += n,
        r = e.next(t);
    return t >= Ul ? 1 / 0 : t
}
function vu(e) {
    return typeof e == "function"
}
function of(e, t) {
    e.timeline = t,
    e.onfinish = null
}
const yu = e => Array.isArray(e) && typeof e[0] == "number"
  , a1 = {
    linearEasing: void 0
};
function u1(e, t) {
    const n = nu(e);
    return () => {
        var r;
        return (r = a1[t]) !== null && r !== void 0 ? r : n()
    }
}
const Ns = u1( () => {
    try {
        document.createElement("div").animate({
            opacity: 0
        }, {
            easing: "linear(0, 1)"
        })
    } catch {
        return !1
    }
    return !0
}
, "linearEasing")
  , lm = (e, t, n=10) => {
    let r = "";
    const i = Math.max(Math.round(t / n), 2);
    for (let s = 0; s < i; s++)
        r += e(Yn(0, i - 1, s)) + ", ";
    return `linear(${r.substring(0, r.length - 2)})`
}
;
function am(e) {
    return !!(typeof e == "function" && Ns() || !e || typeof e == "string" && (e in bl || Ns()) || yu(e) || Array.isArray(e) && e.every(am))
}
const xr = ([e,t,n,r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`
  , bl = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: xr([0, .65, .55, 1]),
    circOut: xr([.55, 0, 1, .45]),
    backIn: xr([.31, .01, .66, -.59]),
    backOut: xr([.33, 1.53, .69, .99])
};
function um(e, t) {
    if (e)
        return typeof e == "function" && Ns() ? lm(e, t) : yu(e) ? xr(e) : Array.isArray(e) ? e.map(n => um(n, t) || bl.easeOut) : bl[e]
}
const He = {
    x: !1,
    y: !1
};
function cm() {
    return He.x || He.y
}
function c1(e, t, n) {
    var r;
    if (e instanceof Element)
        return [e];
    if (typeof e == "string") {
        let i = document;
        const s = (r = void 0) !== null && r !== void 0 ? r : i.querySelectorAll(e);
        return s ? Array.from(s) : []
    }
    return Array.from(e)
}
function fm(e, t) {
    const n = c1(e)
      , r = new AbortController
      , i = {
        passive: !0,
        ...t,
        signal: r.signal
    };
    return [n, i, () => r.abort()]
}
function lf(e) {
    return t => {
        t.pointerType === "touch" || cm() || e(t)
    }
}
function f1(e, t, n={}) {
    const [r,i,s] = fm(e, n)
      , o = lf(l => {
        const {target: a} = l
          , u = t(l);
        if (typeof u != "function" || !a)
            return;
        const c = lf(f => {
            u(f),
            a.removeEventListener("pointerleave", c)
        }
        );
        a.addEventListener("pointerleave", c, i)
    }
    );
    return r.forEach(l => {
        l.addEventListener("pointerenter", o, i)
    }
    ),
    s
}
const dm = (e, t) => t ? e === t ? !0 : dm(e, t.parentElement) : !1
  , xu = e => e.pointerType === "mouse" ? typeof e.button != "number" || e.button <= 0 : e.isPrimary !== !1
  , d1 = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
function h1(e) {
    return d1.has(e.tagName) || e.tabIndex !== -1
}
const wr = new WeakSet;
function af(e) {
    return t => {
        t.key === "Enter" && e(t)
    }
}
function Mo(e, t) {
    e.dispatchEvent(new PointerEvent("pointer" + t,{
        isPrimary: !0,
        bubbles: !0
    }))
}
const p1 = (e, t) => {
    const n = e.currentTarget;
    if (!n)
        return;
    const r = af( () => {
        if (wr.has(n))
            return;
        Mo(n, "down");
        const i = af( () => {
            Mo(n, "up")
        }
        )
          , s = () => Mo(n, "cancel");
        n.addEventListener("keyup", i, t),
        n.addEventListener("blur", s, t)
    }
    );
    n.addEventListener("keydown", r, t),
    n.addEventListener("blur", () => n.removeEventListener("keydown", r), t)
}
;
function uf(e) {
    return xu(e) && !cm()
}
function m1(e, t, n={}) {
    const [r,i,s] = fm(e, n)
      , o = l => {
        const a = l.currentTarget;
        if (!uf(l) || wr.has(a))
            return;
        wr.add(a);
        const u = t(l)
          , c = (v, y) => {
            window.removeEventListener("pointerup", f),
            window.removeEventListener("pointercancel", d),
            !(!uf(v) || !wr.has(a)) && (wr.delete(a),
            typeof u == "function" && u(v, {
                success: y
            }))
        }
          , f = v => {
            c(v, n.useGlobalTarget || dm(a, v.target))
        }
          , d = v => {
            c(v, !1)
        }
        ;
        window.addEventListener("pointerup", f, i),
        window.addEventListener("pointercancel", d, i)
    }
    ;
    return r.forEach(l => {
        !h1(l) && l.getAttribute("tabindex") === null && (l.tabIndex = 0),
        (n.useGlobalTarget ? window : l).addEventListener("pointerdown", o, i),
        l.addEventListener("focus", u => p1(u, i), i)
    }
    ),
    s
}
function g1(e) {
    return e === "x" || e === "y" ? He[e] ? null : (He[e] = !0,
    () => {
        He[e] = !1
    }
    ) : He.x || He.y ? null : (He.x = He.y = !0,
    () => {
        He.x = He.y = !1
    }
    )
}
const hm = new Set(["width", "height", "top", "left", "right", "bottom", ...nr]);
let Ji;
function v1() {
    Ji = void 0
}
const it = {
    now: () => (Ji === void 0 && it.set(ue.isProcessing || dx.useManualTiming ? ue.timestamp : performance.now()),
    Ji),
    set: e => {
        Ji = e,
        queueMicrotask(v1)
    }
};
function wu(e, t) {
    e.indexOf(t) === -1 && e.push(t)
}
function Su(e, t) {
    const n = e.indexOf(t);
    n > -1 && e.splice(n, 1)
}
class ku {
    constructor() {
        this.subscriptions = []
    }
    add(t) {
        return wu(this.subscriptions, t),
        () => Su(this.subscriptions, t)
    }
    notify(t, n, r) {
        const i = this.subscriptions.length;
        if (i)
            if (i === 1)
                this.subscriptions[0](t, n, r);
            else
                for (let s = 0; s < i; s++) {
                    const o = this.subscriptions[s];
                    o && o(t, n, r)
                }
    }
    getSize() {
        return this.subscriptions.length
    }
    clear() {
        this.subscriptions.length = 0
    }
}
function pm(e, t) {
    return t ? e * (1e3 / t) : 0
}
const cf = 30
  , y1 = e => !isNaN(parseFloat(e));
class x1 {
    constructor(t, n={}) {
        this.version = "11.18.2",
        this.canTrackVelocity = null,
        this.events = {},
        this.updateAndNotify = (r, i=!0) => {
            const s = it.now();
            this.updatedAt !== s && this.setPrevFrameValue(),
            this.prev = this.current,
            this.setCurrent(r),
            this.current !== this.prev && this.events.change && this.events.change.notify(this.current),
            i && this.events.renderRequest && this.events.renderRequest.notify(this.current)
        }
        ,
        this.hasAnimated = !1,
        this.setCurrent(t),
        this.owner = n.owner
    }
    setCurrent(t) {
        this.current = t,
        this.updatedAt = it.now(),
        this.canTrackVelocity === null && t !== void 0 && (this.canTrackVelocity = y1(this.current))
    }
    setPrevFrameValue(t=this.current) {
        this.prevFrameValue = t,
        this.prevUpdatedAt = this.updatedAt
    }
    onChange(t) {
        return this.on("change", t)
    }
    on(t, n) {
        this.events[t] || (this.events[t] = new ku);
        const r = this.events[t].add(n);
        return t === "change" ? () => {
            r(),
            U.read( () => {
                this.events.change.getSize() || this.stop()
            }
            )
        }
        : r
    }
    clearListeners() {
        for (const t in this.events)
            this.events[t].clear()
    }
    attach(t, n) {
        this.passiveEffect = t,
        this.stopPassiveEffect = n
    }
    set(t, n=!0) {
        !n || !this.passiveEffect ? this.updateAndNotify(t, n) : this.passiveEffect(t, this.updateAndNotify)
    }
    setWithVelocity(t, n, r) {
        this.set(n),
        this.prev = void 0,
        this.prevFrameValue = t,
        this.prevUpdatedAt = this.updatedAt - r
    }
    jump(t, n=!0) {
        this.updateAndNotify(t),
        this.prev = t,
        this.prevUpdatedAt = this.prevFrameValue = void 0,
        n && this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect()
    }
    get() {
        return this.current
    }
    getPrevious() {
        return this.prev
    }
    getVelocity() {
        const t = it.now();
        if (!this.canTrackVelocity || this.prevFrameValue === void 0 || t - this.updatedAt > cf)
            return 0;
        const n = Math.min(this.updatedAt - this.prevUpdatedAt, cf);
        return pm(parseFloat(this.current) - parseFloat(this.prevFrameValue), n)
    }
    start(t) {
        return this.stop(),
        new Promise(n => {
            this.hasAnimated = !0,
            this.animation = t(n),
            this.events.animationStart && this.events.animationStart.notify()
        }
        ).then( () => {
            this.events.animationComplete && this.events.animationComplete.notify(),
            this.clearAnimation()
        }
        )
    }
    stop() {
        this.animation && (this.animation.stop(),
        this.events.animationCancel && this.events.animationCancel.notify()),
        this.clearAnimation()
    }
    isAnimating() {
        return !!this.animation
    }
    clearAnimation() {
        delete this.animation
    }
    destroy() {
        this.clearListeners(),
        this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect()
    }
}
function ni(e, t) {
    return new x1(e,t)
}
function w1(e, t, n) {
    e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, ni(n))
}
function S1(e, t) {
    const n = eo(e, t);
    let {transitionEnd: r={}, transition: i={}, ...s} = n || {};
    s = {
        ...s,
        ...r
    };
    for (const o in s) {
        const l = Lx(s[o]);
        w1(e, o, l)
    }
}
function k1(e) {
    return !!(ge(e) && e.add)
}
function $l(e, t) {
    const n = e.getValue("willChange");
    if (k1(n))
        return n.add(t)
}
function mm(e) {
    return e.props[Hp]
}
const gm = (e, t, n) => (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e
  , P1 = 1e-7
  , C1 = 12;
function T1(e, t, n, r, i) {
    let s, o, l = 0;
    do
        o = t + (n - t) / 2,
        s = gm(o, r, i) - e,
        s > 0 ? n = o : t = o;
    while (Math.abs(s) > P1 && ++l < C1);
    return o
}
function pi(e, t, n, r) {
    if (e === t && n === r)
        return Re;
    const i = s => T1(s, 0, 1, e, n);
    return s => s === 0 || s === 1 ? s : gm(i(s), t, r)
}
const vm = e => t => t <= .5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2
  , ym = e => t => 1 - e(1 - t)
  , xm = pi(.33, 1.53, .69, .99)
  , Pu = ym(xm)
  , wm = vm(Pu)
  , Sm = e => (e *= 2) < 1 ? .5 * Pu(e) : .5 * (2 - Math.pow(2, -10 * (e - 1)))
  , Cu = e => 1 - Math.sin(Math.acos(e))
  , km = ym(Cu)
  , Pm = vm(Cu)
  , Cm = e => /^0[^.\s]+$/u.test(e);
function E1(e) {
    return typeof e == "number" ? e === 0 : e !== null ? e === "none" || e === "0" || Cm(e) : !0
}
const Rr = e => Math.round(e * 1e5) / 1e5
  , Tu = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function j1(e) {
    return e == null
}
const N1 = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu
  , Eu = (e, t) => n => !!(typeof n == "string" && N1.test(n) && n.startsWith(e) || t && !j1(n) && Object.prototype.hasOwnProperty.call(n, t))
  , Tm = (e, t, n) => r => {
    if (typeof r != "string")
        return r;
    const [i,s,o,l] = r.match(Tu);
    return {
        [e]: parseFloat(i),
        [t]: parseFloat(s),
        [n]: parseFloat(o),
        alpha: l !== void 0 ? parseFloat(l) : 1
    }
}
  , D1 = e => gt(0, 255, e)
  , Lo = {
    ...rr,
    transform: e => Math.round(D1(e))
}
  , sn = {
    test: Eu("rgb", "red"),
    parse: Tm("red", "green", "blue"),
    transform: ({red: e, green: t, blue: n, alpha: r=1}) => "rgba(" + Lo.transform(e) + ", " + Lo.transform(t) + ", " + Lo.transform(n) + ", " + Rr(ti.transform(r)) + ")"
};
function A1(e) {
    let t = ""
      , n = ""
      , r = ""
      , i = "";
    return e.length > 5 ? (t = e.substring(1, 3),
    n = e.substring(3, 5),
    r = e.substring(5, 7),
    i = e.substring(7, 9)) : (t = e.substring(1, 2),
    n = e.substring(2, 3),
    r = e.substring(3, 4),
    i = e.substring(4, 5),
    t += t,
    n += n,
    r += r,
    i += i),
    {
        red: parseInt(t, 16),
        green: parseInt(n, 16),
        blue: parseInt(r, 16),
        alpha: i ? parseInt(i, 16) / 255 : 1
    }
}
const Wl = {
    test: Eu("#"),
    parse: A1,
    transform: sn.transform
}
  , Mn = {
    test: Eu("hsl", "hue"),
    parse: Tm("hue", "saturation", "lightness"),
    transform: ({hue: e, saturation: t, lightness: n, alpha: r=1}) => "hsla(" + Math.round(e) + ", " + rt.transform(Rr(t)) + ", " + rt.transform(Rr(n)) + ", " + Rr(ti.transform(r)) + ")"
}
  , pe = {
    test: e => sn.test(e) || Wl.test(e) || Mn.test(e),
    parse: e => sn.test(e) ? sn.parse(e) : Mn.test(e) ? Mn.parse(e) : Wl.parse(e),
    transform: e => typeof e == "string" ? e : e.hasOwnProperty("red") ? sn.transform(e) : Mn.transform(e)
}
  , R1 = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function M1(e) {
    var t, n;
    return isNaN(e) && typeof e == "string" && (((t = e.match(Tu)) === null || t === void 0 ? void 0 : t.length) || 0) + (((n = e.match(R1)) === null || n === void 0 ? void 0 : n.length) || 0) > 0
}
const Em = "number"
  , jm = "color"
  , L1 = "var"
  , V1 = "var("
  , ff = "${}"
  , _1 = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function ri(e) {
    const t = e.toString()
      , n = []
      , r = {
        color: [],
        number: [],
        var: []
    }
      , i = [];
    let s = 0;
    const l = t.replace(_1, a => (pe.test(a) ? (r.color.push(s),
    i.push(jm),
    n.push(pe.parse(a))) : a.startsWith(V1) ? (r.var.push(s),
    i.push(L1),
    n.push(a)) : (r.number.push(s),
    i.push(Em),
    n.push(parseFloat(a))),
    ++s,
    ff)).split(ff);
    return {
        values: n,
        split: l,
        indexes: r,
        types: i
    }
}
function Nm(e) {
    return ri(e).values
}
function Dm(e) {
    const {split: t, types: n} = ri(e)
      , r = t.length;
    return i => {
        let s = "";
        for (let o = 0; o < r; o++)
            if (s += t[o],
            i[o] !== void 0) {
                const l = n[o];
                l === Em ? s += Rr(i[o]) : l === jm ? s += pe.transform(i[o]) : s += i[o]
            }
        return s
    }
}
const z1 = e => typeof e == "number" ? 0 : e;
function I1(e) {
    const t = Nm(e);
    return Dm(e)(t.map(z1))
}
const Ut = {
    test: M1,
    parse: Nm,
    createTransformer: Dm,
    getAnimatableNone: I1
}
  , O1 = new Set(["brightness", "contrast", "saturate", "opacity"]);
function F1(e) {
    const [t,n] = e.slice(0, -1).split("(");
    if (t === "drop-shadow")
        return e;
    const [r] = n.match(Tu) || [];
    if (!r)
        return e;
    const i = n.replace(r, "");
    let s = O1.has(t) ? 1 : 0;
    return r !== n && (s *= 100),
    t + "(" + s + i + ")"
}
const B1 = /\b([a-z-]*)\(.*?\)/gu
  , Hl = {
    ...Ut,
    getAnimatableNone: e => {
        const t = e.match(B1);
        return t ? t.map(F1).join(" ") : e
    }
}
  , U1 = {
    ...cu,
    color: pe,
    backgroundColor: pe,
    outlineColor: pe,
    fill: pe,
    stroke: pe,
    borderColor: pe,
    borderTopColor: pe,
    borderRightColor: pe,
    borderBottomColor: pe,
    borderLeftColor: pe,
    filter: Hl,
    WebkitFilter: Hl
}
  , ju = e => U1[e];
function Am(e, t) {
    let n = ju(e);
    return n !== Hl && (n = Ut),
    n.getAnimatableNone ? n.getAnimatableNone(t) : void 0
}
const b1 = new Set(["auto", "none", "0"]);
function $1(e, t, n) {
    let r = 0, i;
    for (; r < e.length && !i; ) {
        const s = e[r];
        typeof s == "string" && !b1.has(s) && ri(s).values.length && (i = e[r]),
        r++
    }
    if (i && n)
        for (const s of t)
            e[s] = Am(n, i)
}
const df = e => e === rr || e === A
  , hf = (e, t) => parseFloat(e.split(", ")[t])
  , pf = (e, t) => (n, {transform: r}) => {
    if (r === "none" || !r)
        return 0;
    const i = r.match(/^matrix3d\((.+)\)$/u);
    if (i)
        return hf(i[1], t);
    {
        const s = r.match(/^matrix\((.+)\)$/u);
        return s ? hf(s[1], e) : 0
    }
}
  , W1 = new Set(["x", "y", "z"])
  , H1 = nr.filter(e => !W1.has(e));
function K1(e) {
    const t = [];
    return H1.forEach(n => {
        const r = e.getValue(n);
        r !== void 0 && (t.push([n, r.get()]),
        r.set(n.startsWith("scale") ? 1 : 0))
    }
    ),
    t
}
const Zn = {
    width: ({x: e}, {paddingLeft: t="0", paddingRight: n="0"}) => e.max - e.min - parseFloat(t) - parseFloat(n),
    height: ({y: e}, {paddingTop: t="0", paddingBottom: n="0"}) => e.max - e.min - parseFloat(t) - parseFloat(n),
    top: (e, {top: t}) => parseFloat(t),
    left: (e, {left: t}) => parseFloat(t),
    bottom: ({y: e}, {top: t}) => parseFloat(t) + (e.max - e.min),
    right: ({x: e}, {left: t}) => parseFloat(t) + (e.max - e.min),
    x: pf(4, 13),
    y: pf(5, 14)
};
Zn.translateX = Zn.x;
Zn.translateY = Zn.y;
const an = new Set;
let Kl = !1
  , Gl = !1;
function Rm() {
    if (Gl) {
        const e = Array.from(an).filter(r => r.needsMeasurement)
          , t = new Set(e.map(r => r.element))
          , n = new Map;
        t.forEach(r => {
            const i = K1(r);
            i.length && (n.set(r, i),
            r.render())
        }
        ),
        e.forEach(r => r.measureInitialState()),
        t.forEach(r => {
            r.render();
            const i = n.get(r);
            i && i.forEach( ([s,o]) => {
                var l;
                (l = r.getValue(s)) === null || l === void 0 || l.set(o)
            }
            )
        }
        ),
        e.forEach(r => r.measureEndState()),
        e.forEach(r => {
            r.suspendedScrollY !== void 0 && window.scrollTo(0, r.suspendedScrollY)
        }
        )
    }
    Gl = !1,
    Kl = !1,
    an.forEach(e => e.complete()),
    an.clear()
}
function Mm() {
    an.forEach(e => {
        e.readKeyframes(),
        e.needsMeasurement && (Gl = !0)
    }
    )
}
function G1() {
    Mm(),
    Rm()
}
class Nu {
    constructor(t, n, r, i, s, o=!1) {
        this.isComplete = !1,
        this.isAsync = !1,
        this.needsMeasurement = !1,
        this.isScheduled = !1,
        this.unresolvedKeyframes = [...t],
        this.onComplete = n,
        this.name = r,
        this.motionValue = i,
        this.element = s,
        this.isAsync = o
    }
    scheduleResolve() {
        this.isScheduled = !0,
        this.isAsync ? (an.add(this),
        Kl || (Kl = !0,
        U.read(Mm),
        U.resolveKeyframes(Rm))) : (this.readKeyframes(),
        this.complete())
    }
    readKeyframes() {
        const {unresolvedKeyframes: t, name: n, element: r, motionValue: i} = this;
        for (let s = 0; s < t.length; s++)
            if (t[s] === null)
                if (s === 0) {
                    const o = i == null ? void 0 : i.get()
                      , l = t[t.length - 1];
                    if (o !== void 0)
                        t[0] = o;
                    else if (r && n) {
                        const a = r.readValue(n, l);
                        a != null && (t[0] = a)
                    }
                    t[0] === void 0 && (t[0] = l),
                    i && o === void 0 && i.set(t[0])
                } else
                    t[s] = t[s - 1]
    }
    setFinalKeyframe() {}
    measureInitialState() {}
    renderEndStyles() {}
    measureEndState() {}
    complete() {
        this.isComplete = !0,
        this.onComplete(this.unresolvedKeyframes, this.finalKeyframe),
        an.delete(this)
    }
    cancel() {
        this.isComplete || (this.isScheduled = !1,
        an.delete(this))
    }
    resume() {
        this.isComplete || this.scheduleResolve()
    }
}
const Lm = e => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e)
  , Q1 = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function Y1(e) {
    const t = Q1.exec(e);
    if (!t)
        return [, ];
    const [,n,r,i] = t;
    return [`--${n ?? r}`, i]
}
function Vm(e, t, n=1) {
    const [r,i] = Y1(e);
    if (!r)
        return;
    const s = window.getComputedStyle(t).getPropertyValue(r);
    if (s) {
        const o = s.trim();
        return Lm(o) ? parseFloat(o) : o
    }
    return uu(i) ? Vm(i, t, n + 1) : i
}
const _m = e => t => t.test(e)
  , X1 = {
    test: e => e === "auto",
    parse: e => e
}
  , zm = [rr, A, rt, wt, Fx, Ox, X1]
  , mf = e => zm.find(_m(e));
class Im extends Nu {
    constructor(t, n, r, i, s) {
        super(t, n, r, i, s, !0)
    }
    readKeyframes() {
        const {unresolvedKeyframes: t, element: n, name: r} = this;
        if (!n || !n.current)
            return;
        super.readKeyframes();
        for (let a = 0; a < t.length; a++) {
            let u = t[a];
            if (typeof u == "string" && (u = u.trim(),
            uu(u))) {
                const c = Vm(u, n.current);
                c !== void 0 && (t[a] = c),
                a === t.length - 1 && (this.finalKeyframe = u)
            }
        }
        if (this.resolveNoneKeyframes(),
        !hm.has(r) || t.length !== 2)
            return;
        const [i,s] = t
          , o = mf(i)
          , l = mf(s);
        if (o !== l)
            if (df(o) && df(l))
                for (let a = 0; a < t.length; a++) {
                    const u = t[a];
                    typeof u == "string" && (t[a] = parseFloat(u))
                }
            else
                this.needsMeasurement = !0
    }
    resolveNoneKeyframes() {
        const {unresolvedKeyframes: t, name: n} = this
          , r = [];
        for (let i = 0; i < t.length; i++)
            E1(t[i]) && r.push(i);
        r.length && $1(t, r, n)
    }
    measureInitialState() {
        const {element: t, unresolvedKeyframes: n, name: r} = this;
        if (!t || !t.current)
            return;
        r === "height" && (this.suspendedScrollY = window.pageYOffset),
        this.measuredOrigin = Zn[r](t.measureViewportBox(), window.getComputedStyle(t.current)),
        n[0] = this.measuredOrigin;
        const i = n[n.length - 1];
        i !== void 0 && t.getValue(r, i).jump(i, !1)
    }
    measureEndState() {
        var t;
        const {element: n, name: r, unresolvedKeyframes: i} = this;
        if (!n || !n.current)
            return;
        const s = n.getValue(r);
        s && s.jump(this.measuredOrigin, !1);
        const o = i.length - 1
          , l = i[o];
        i[o] = Zn[r](n.measureViewportBox(), window.getComputedStyle(n.current)),
        l !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = l),
        !((t = this.removedTransforms) === null || t === void 0) && t.length && this.removedTransforms.forEach( ([a,u]) => {
            n.getValue(a).set(u)
        }
        ),
        this.resolveNoneKeyframes()
    }
}
const gf = (e, t) => t === "zIndex" ? !1 : !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && (Ut.test(e) || e === "0") && !e.startsWith("url("));
function Z1(e) {
    const t = e[0];
    if (e.length === 1)
        return !0;
    for (let n = 0; n < e.length; n++)
        if (e[n] !== t)
            return !0
}
function q1(e, t, n, r) {
    const i = e[0];
    if (i === null)
        return !1;
    if (t === "display" || t === "visibility")
        return !0;
    const s = e[e.length - 1]
      , o = gf(i, t)
      , l = gf(s, t);
    return !o || !l ? !1 : Z1(e) || (n === "spring" || vu(n)) && r
}
const J1 = e => e !== null;
function to(e, {repeat: t, repeatType: n="loop"}, r) {
    const i = e.filter(J1)
      , s = t && n !== "loop" && t % 2 === 1 ? 0 : i.length - 1;
    return !s || r === void 0 ? i[s] : r
}
const ew = 40;
class Om {
    constructor({autoplay: t=!0, delay: n=0, type: r="keyframes", repeat: i=0, repeatDelay: s=0, repeatType: o="loop", ...l}) {
        this.isStopped = !1,
        this.hasAttemptedResolve = !1,
        this.createdAt = it.now(),
        this.options = {
            autoplay: t,
            delay: n,
            type: r,
            repeat: i,
            repeatDelay: s,
            repeatType: o,
            ...l
        },
        this.updateFinishedPromise()
    }
    calcStartTime() {
        return this.resolvedAt ? this.resolvedAt - this.createdAt > ew ? this.resolvedAt : this.createdAt : this.createdAt
    }
    get resolved() {
        return !this._resolved && !this.hasAttemptedResolve && G1(),
        this._resolved
    }
    onKeyframesResolved(t, n) {
        this.resolvedAt = it.now(),
        this.hasAttemptedResolve = !0;
        const {name: r, type: i, velocity: s, delay: o, onComplete: l, onUpdate: a, isGenerator: u} = this.options;
        if (!u && !q1(t, r, i, s))
            if (o)
                this.options.duration = 0;
            else {
                a && a(to(t, this.options, n)),
                l && l(),
                this.resolveFinishedPromise();
                return
            }
        const c = this.initPlayback(t, n);
        c !== !1 && (this._resolved = {
            keyframes: t,
            finalKeyframe: n,
            ...c
        },
        this.onPostResolved())
    }
    onPostResolved() {}
    then(t, n) {
        return this.currentFinishedPromise.then(t, n)
    }
    flatten() {
        this.options.type = "keyframes",
        this.options.ease = "linear"
    }
    updateFinishedPromise() {
        this.currentFinishedPromise = new Promise(t => {
            this.resolveFinishedPromise = t
        }
        )
    }
}
const H = (e, t, n) => e + (t - e) * n;
function Vo(e, t, n) {
    return n < 0 && (n += 1),
    n > 1 && (n -= 1),
    n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
}
function tw({hue: e, saturation: t, lightness: n, alpha: r}) {
    e /= 360,
    t /= 100,
    n /= 100;
    let i = 0
      , s = 0
      , o = 0;
    if (!t)
        i = s = o = n;
    else {
        const l = n < .5 ? n * (1 + t) : n + t - n * t
          , a = 2 * n - l;
        i = Vo(a, l, e + 1 / 3),
        s = Vo(a, l, e),
        o = Vo(a, l, e - 1 / 3)
    }
    return {
        red: Math.round(i * 255),
        green: Math.round(s * 255),
        blue: Math.round(o * 255),
        alpha: r
    }
}
function Ds(e, t) {
    return n => n > 0 ? t : e
}
const _o = (e, t, n) => {
    const r = e * e
      , i = n * (t * t - r) + r;
    return i < 0 ? 0 : Math.sqrt(i)
}
  , nw = [Wl, sn, Mn]
  , rw = e => nw.find(t => t.test(e));
function vf(e) {
    const t = rw(e);
    if (!t)
        return !1;
    let n = t.parse(e);
    return t === Mn && (n = tw(n)),
    n
}
const yf = (e, t) => {
    const n = vf(e)
      , r = vf(t);
    if (!n || !r)
        return Ds(e, t);
    const i = {
        ...n
    };
    return s => (i.red = _o(n.red, r.red, s),
    i.green = _o(n.green, r.green, s),
    i.blue = _o(n.blue, r.blue, s),
    i.alpha = H(n.alpha, r.alpha, s),
    sn.transform(i))
}
  , iw = (e, t) => n => t(e(n))
  , mi = (...e) => e.reduce(iw)
  , Ql = new Set(["none", "hidden"]);
function sw(e, t) {
    return Ql.has(e) ? n => n <= 0 ? e : t : n => n >= 1 ? t : e
}
function ow(e, t) {
    return n => H(e, t, n)
}
function Du(e) {
    return typeof e == "number" ? ow : typeof e == "string" ? uu(e) ? Ds : pe.test(e) ? yf : uw : Array.isArray(e) ? Fm : typeof e == "object" ? pe.test(e) ? yf : lw : Ds
}
function Fm(e, t) {
    const n = [...e]
      , r = n.length
      , i = e.map( (s, o) => Du(s)(s, t[o]));
    return s => {
        for (let o = 0; o < r; o++)
            n[o] = i[o](s);
        return n
    }
}
function lw(e, t) {
    const n = {
        ...e,
        ...t
    }
      , r = {};
    for (const i in n)
        e[i] !== void 0 && t[i] !== void 0 && (r[i] = Du(e[i])(e[i], t[i]));
    return i => {
        for (const s in r)
            n[s] = r[s](i);
        return n
    }
}
function aw(e, t) {
    var n;
    const r = []
      , i = {
        color: 0,
        var: 0,
        number: 0
    };
    for (let s = 0; s < t.values.length; s++) {
        const o = t.types[s]
          , l = e.indexes[o][i[o]]
          , a = (n = e.values[l]) !== null && n !== void 0 ? n : 0;
        r[s] = a,
        i[o]++
    }
    return r
}
const uw = (e, t) => {
    const n = Ut.createTransformer(t)
      , r = ri(e)
      , i = ri(t);
    return r.indexes.var.length === i.indexes.var.length && r.indexes.color.length === i.indexes.color.length && r.indexes.number.length >= i.indexes.number.length ? Ql.has(e) && !i.values.length || Ql.has(t) && !r.values.length ? sw(e, t) : mi(Fm(aw(r, i), i.values), n) : Ds(e, t)
}
;
function Bm(e, t, n) {
    return typeof e == "number" && typeof t == "number" && typeof n == "number" ? H(e, t, n) : Du(e)(e, t)
}
const cw = 5;
function Um(e, t, n) {
    const r = Math.max(t - cw, 0);
    return pm(n - e(r), t - r)
}
const Q = {
    stiffness: 100,
    damping: 10,
    mass: 1,
    velocity: 0,
    duration: 800,
    bounce: .3,
    visualDuration: .3,
    restSpeed: {
        granular: .01,
        default: 2
    },
    restDelta: {
        granular: .005,
        default: .5
    },
    minDuration: .01,
    maxDuration: 10,
    minDamping: .05,
    maxDamping: 1
}
  , zo = .001;
function fw({duration: e=Q.duration, bounce: t=Q.bounce, velocity: n=Q.velocity, mass: r=Q.mass}) {
    let i, s, o = 1 - t;
    o = gt(Q.minDamping, Q.maxDamping, o),
    e = gt(Q.minDuration, Q.maxDuration, ft(e)),
    o < 1 ? (i = u => {
        const c = u * o
          , f = c * e
          , d = c - n
          , v = Yl(u, o)
          , y = Math.exp(-f);
        return zo - d / v * y
    }
    ,
    s = u => {
        const f = u * o * e
          , d = f * n + n
          , v = Math.pow(o, 2) * Math.pow(u, 2) * e
          , y = Math.exp(-f)
          , x = Yl(Math.pow(u, 2), o);
        return (-i(u) + zo > 0 ? -1 : 1) * ((d - v) * y) / x
    }
    ) : (i = u => {
        const c = Math.exp(-u * e)
          , f = (u - n) * e + 1;
        return -zo + c * f
    }
    ,
    s = u => {
        const c = Math.exp(-u * e)
          , f = (n - u) * (e * e);
        return c * f
    }
    );
    const l = 5 / e
      , a = hw(i, s, l);
    if (e = ct(e),
    isNaN(a))
        return {
            stiffness: Q.stiffness,
            damping: Q.damping,
            duration: e
        };
    {
        const u = Math.pow(a, 2) * r;
        return {
            stiffness: u,
            damping: o * 2 * Math.sqrt(r * u),
            duration: e
        }
    }
}
const dw = 12;
function hw(e, t, n) {
    let r = n;
    for (let i = 1; i < dw; i++)
        r = r - e(r) / t(r);
    return r
}
function Yl(e, t) {
    return e * Math.sqrt(1 - t * t)
}
const pw = ["duration", "bounce"]
  , mw = ["stiffness", "damping", "mass"];
function xf(e, t) {
    return t.some(n => e[n] !== void 0)
}
function gw(e) {
    let t = {
        velocity: Q.velocity,
        stiffness: Q.stiffness,
        damping: Q.damping,
        mass: Q.mass,
        isResolvedFromDuration: !1,
        ...e
    };
    if (!xf(e, mw) && xf(e, pw))
        if (e.visualDuration) {
            const n = e.visualDuration
              , r = 2 * Math.PI / (n * 1.2)
              , i = r * r
              , s = 2 * gt(.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(i);
            t = {
                ...t,
                mass: Q.mass,
                stiffness: i,
                damping: s
            }
        } else {
            const n = fw(e);
            t = {
                ...t,
                ...n,
                mass: Q.mass
            },
            t.isResolvedFromDuration = !0
        }
    return t
}
function bm(e=Q.visualDuration, t=Q.bounce) {
    const n = typeof e != "object" ? {
        visualDuration: e,
        keyframes: [0, 1],
        bounce: t
    } : e;
    let {restSpeed: r, restDelta: i} = n;
    const s = n.keyframes[0]
      , o = n.keyframes[n.keyframes.length - 1]
      , l = {
        done: !1,
        value: s
    }
      , {stiffness: a, damping: u, mass: c, duration: f, velocity: d, isResolvedFromDuration: v} = gw({
        ...n,
        velocity: -ft(n.velocity || 0)
    })
      , y = d || 0
      , x = u / (2 * Math.sqrt(a * c))
      , S = o - s
      , p = ft(Math.sqrt(a / c))
      , h = Math.abs(S) < 5;
    r || (r = h ? Q.restSpeed.granular : Q.restSpeed.default),
    i || (i = h ? Q.restDelta.granular : Q.restDelta.default);
    let g;
    if (x < 1) {
        const k = Yl(p, x);
        g = E => {
            const j = Math.exp(-x * p * E);
            return o - j * ((y + x * p * S) / k * Math.sin(k * E) + S * Math.cos(k * E))
        }
    } else if (x === 1)
        g = k => o - Math.exp(-p * k) * (S + (y + p * S) * k);
    else {
        const k = p * Math.sqrt(x * x - 1);
        g = E => {
            const j = Math.exp(-x * p * E)
              , T = Math.min(k * E, 300);
            return o - j * ((y + x * p * S) * Math.sinh(T) + k * S * Math.cosh(T)) / k
        }
    }
    const w = {
        calculatedDuration: v && f || null,
        next: k => {
            const E = g(k);
            if (v)
                l.done = k >= f;
            else {
                let j = 0;
                x < 1 && (j = k === 0 ? ct(y) : Um(g, k, E));
                const T = Math.abs(j) <= r
                  , _ = Math.abs(o - E) <= i;
                l.done = T && _
            }
            return l.value = l.done ? o : E,
            l
        }
        ,
        toString: () => {
            const k = Math.min(om(w), Ul)
              , E = lm(j => w.next(k * j).value, k, 30);
            return k + "ms " + E
        }
    };
    return w
}
function wf({keyframes: e, velocity: t=0, power: n=.8, timeConstant: r=325, bounceDamping: i=10, bounceStiffness: s=500, modifyTarget: o, min: l, max: a, restDelta: u=.5, restSpeed: c}) {
    const f = e[0]
      , d = {
        done: !1,
        value: f
    }
      , v = T => l !== void 0 && T < l || a !== void 0 && T > a
      , y = T => l === void 0 ? a : a === void 0 || Math.abs(l - T) < Math.abs(a - T) ? l : a;
    let x = n * t;
    const S = f + x
      , p = o === void 0 ? S : o(S);
    p !== S && (x = p - f);
    const h = T => -x * Math.exp(-T / r)
      , g = T => p + h(T)
      , w = T => {
        const _ = h(T)
          , R = g(T);
        d.done = Math.abs(_) <= u,
        d.value = d.done ? p : R
    }
    ;
    let k, E;
    const j = T => {
        v(d.value) && (k = T,
        E = bm({
            keyframes: [d.value, y(d.value)],
            velocity: Um(g, T, d.value),
            damping: i,
            stiffness: s,
            restDelta: u,
            restSpeed: c
        }))
    }
    ;
    return j(0),
    {
        calculatedDuration: null,
        next: T => {
            let _ = !1;
            return !E && k === void 0 && (_ = !0,
            w(T),
            j(T)),
            k !== void 0 && T >= k ? E.next(T - k) : (!_ && w(T),
            d)
        }
    }
}
const vw = pi(.42, 0, 1, 1)
  , yw = pi(0, 0, .58, 1)
  , $m = pi(.42, 0, .58, 1)
  , xw = e => Array.isArray(e) && typeof e[0] != "number"
  , ww = {
    linear: Re,
    easeIn: vw,
    easeInOut: $m,
    easeOut: yw,
    circIn: Cu,
    circInOut: Pm,
    circOut: km,
    backIn: Pu,
    backInOut: wm,
    backOut: xm,
    anticipate: Sm
}
  , Sf = e => {
    if (yu(e)) {
        Bp(e.length === 4);
        const [t,n,r,i] = e;
        return pi(t, n, r, i)
    } else if (typeof e == "string")
        return ww[e];
    return e
}
;
function Sw(e, t, n) {
    const r = []
      , i = n || Bm
      , s = e.length - 1;
    for (let o = 0; o < s; o++) {
        let l = i(e[o], e[o + 1]);
        if (t) {
            const a = Array.isArray(t) ? t[o] || Re : t;
            l = mi(a, l)
        }
        r.push(l)
    }
    return r
}
function kw(e, t, {clamp: n=!0, ease: r, mixer: i}={}) {
    const s = e.length;
    if (Bp(s === t.length),
    s === 1)
        return () => t[0];
    if (s === 2 && t[0] === t[1])
        return () => t[1];
    const o = e[0] === e[1];
    e[0] > e[s - 1] && (e = [...e].reverse(),
    t = [...t].reverse());
    const l = Sw(t, r, i)
      , a = l.length
      , u = c => {
        if (o && c < e[0])
            return t[0];
        let f = 0;
        if (a > 1)
            for (; f < e.length - 2 && !(c < e[f + 1]); f++)
                ;
        const d = Yn(e[f], e[f + 1], c);
        return l[f](d)
    }
    ;
    return n ? c => u(gt(e[0], e[s - 1], c)) : u
}
function Pw(e, t) {
    const n = e[e.length - 1];
    for (let r = 1; r <= t; r++) {
        const i = Yn(0, t, r);
        e.push(H(n, 1, i))
    }
}
function Cw(e) {
    const t = [0];
    return Pw(t, e.length - 1),
    t
}
function Tw(e, t) {
    return e.map(n => n * t)
}
function Ew(e, t) {
    return e.map( () => t || $m).splice(0, e.length - 1)
}
function As({duration: e=300, keyframes: t, times: n, ease: r="easeInOut"}) {
    const i = xw(r) ? r.map(Sf) : Sf(r)
      , s = {
        done: !1,
        value: t[0]
    }
      , o = Tw(n && n.length === t.length ? n : Cw(t), e)
      , l = kw(o, t, {
        ease: Array.isArray(i) ? i : Ew(t, i)
    });
    return {
        calculatedDuration: e,
        next: a => (s.value = l(a),
        s.done = a >= e,
        s)
    }
}
const jw = e => {
    const t = ({timestamp: n}) => e(n);
    return {
        start: () => U.update(t, !0),
        stop: () => Bt(t),
        now: () => ue.isProcessing ? ue.timestamp : it.now()
    }
}
  , Nw = {
    decay: wf,
    inertia: wf,
    tween: As,
    keyframes: As,
    spring: bm
}
  , Dw = e => e / 100;
class Au extends Om {
    constructor(t) {
        super(t),
        this.holdTime = null,
        this.cancelTime = null,
        this.currentTime = 0,
        this.playbackSpeed = 1,
        this.pendingPlayState = "running",
        this.startTime = null,
        this.state = "idle",
        this.stop = () => {
            if (this.resolver.cancel(),
            this.isStopped = !0,
            this.state === "idle")
                return;
            this.teardown();
            const {onStop: a} = this.options;
            a && a()
        }
        ;
        const {name: n, motionValue: r, element: i, keyframes: s} = this.options
          , o = (i == null ? void 0 : i.KeyframeResolver) || Nu
          , l = (a, u) => this.onKeyframesResolved(a, u);
        this.resolver = new o(s,l,n,r,i),
        this.resolver.scheduleResolve()
    }
    flatten() {
        super.flatten(),
        this._resolved && Object.assign(this._resolved, this.initPlayback(this._resolved.keyframes))
    }
    initPlayback(t) {
        const {type: n="keyframes", repeat: r=0, repeatDelay: i=0, repeatType: s, velocity: o=0} = this.options
          , l = vu(n) ? n : Nw[n] || As;
        let a, u;
        l !== As && typeof t[0] != "number" && (a = mi(Dw, Bm(t[0], t[1])),
        t = [0, 100]);
        const c = l({
            ...this.options,
            keyframes: t
        });
        s === "mirror" && (u = l({
            ...this.options,
            keyframes: [...t].reverse(),
            velocity: -o
        })),
        c.calculatedDuration === null && (c.calculatedDuration = om(c));
        const {calculatedDuration: f} = c
          , d = f + i
          , v = d * (r + 1) - i;
        return {
            generator: c,
            mirroredGenerator: u,
            mapPercentToKeyframes: a,
            calculatedDuration: f,
            resolvedDuration: d,
            totalDuration: v
        }
    }
    onPostResolved() {
        const {autoplay: t=!0} = this.options;
        this.play(),
        this.pendingPlayState === "paused" || !t ? this.pause() : this.state = this.pendingPlayState
    }
    tick(t, n=!1) {
        const {resolved: r} = this;
        if (!r) {
            const {keyframes: T} = this.options;
            return {
                done: !0,
                value: T[T.length - 1]
            }
        }
        const {finalKeyframe: i, generator: s, mirroredGenerator: o, mapPercentToKeyframes: l, keyframes: a, calculatedDuration: u, totalDuration: c, resolvedDuration: f} = r;
        if (this.startTime === null)
            return s.next(0);
        const {delay: d, repeat: v, repeatType: y, repeatDelay: x, onUpdate: S} = this.options;
        this.speed > 0 ? this.startTime = Math.min(this.startTime, t) : this.speed < 0 && (this.startTime = Math.min(t - c / this.speed, this.startTime)),
        n ? this.currentTime = t : this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = Math.round(t - this.startTime) * this.speed;
        const p = this.currentTime - d * (this.speed >= 0 ? 1 : -1)
          , h = this.speed >= 0 ? p < 0 : p > c;
        this.currentTime = Math.max(p, 0),
        this.state === "finished" && this.holdTime === null && (this.currentTime = c);
        let g = this.currentTime
          , w = s;
        if (v) {
            const T = Math.min(this.currentTime, c) / f;
            let _ = Math.floor(T)
              , R = T % 1;
            !R && T >= 1 && (R = 1),
            R === 1 && _--,
            _ = Math.min(_, v + 1),
            !!(_ % 2) && (y === "reverse" ? (R = 1 - R,
            x && (R -= x / f)) : y === "mirror" && (w = o)),
            g = gt(0, 1, R) * f
        }
        const k = h ? {
            done: !1,
            value: a[0]
        } : w.next(g);
        l && (k.value = l(k.value));
        let {done: E} = k;
        !h && u !== null && (E = this.speed >= 0 ? this.currentTime >= c : this.currentTime <= 0);
        const j = this.holdTime === null && (this.state === "finished" || this.state === "running" && E);
        return j && i !== void 0 && (k.value = to(a, this.options, i)),
        S && S(k.value),
        j && this.finish(),
        k
    }
    get duration() {
        const {resolved: t} = this;
        return t ? ft(t.calculatedDuration) : 0
    }
    get time() {
        return ft(this.currentTime)
    }
    set time(t) {
        t = ct(t),
        this.currentTime = t,
        this.holdTime !== null || this.speed === 0 ? this.holdTime = t : this.driver && (this.startTime = this.driver.now() - t / this.speed)
    }
    get speed() {
        return this.playbackSpeed
    }
    set speed(t) {
        const n = this.playbackSpeed !== t;
        this.playbackSpeed = t,
        n && (this.time = ft(this.currentTime))
    }
    play() {
        if (this.resolver.isScheduled || this.resolver.resume(),
        !this._resolved) {
            this.pendingPlayState = "running";
            return
        }
        if (this.isStopped)
            return;
        const {driver: t=jw, onPlay: n, startTime: r} = this.options;
        this.driver || (this.driver = t(s => this.tick(s))),
        n && n();
        const i = this.driver.now();
        this.holdTime !== null ? this.startTime = i - this.holdTime : this.startTime ? this.state === "finished" && (this.startTime = i) : this.startTime = r ?? this.calcStartTime(),
        this.state === "finished" && this.updateFinishedPromise(),
        this.cancelTime = this.startTime,
        this.holdTime = null,
        this.state = "running",
        this.driver.start()
    }
    pause() {
        var t;
        if (!this._resolved) {
            this.pendingPlayState = "paused";
            return
        }
        this.state = "paused",
        this.holdTime = (t = this.currentTime) !== null && t !== void 0 ? t : 0
    }
    complete() {
        this.state !== "running" && this.play(),
        this.pendingPlayState = this.state = "finished",
        this.holdTime = null
    }
    finish() {
        this.teardown(),
        this.state = "finished";
        const {onComplete: t} = this.options;
        t && t()
    }
    cancel() {
        this.cancelTime !== null && this.tick(this.cancelTime),
        this.teardown(),
        this.updateFinishedPromise()
    }
    teardown() {
        this.state = "idle",
        this.stopDriver(),
        this.resolveFinishedPromise(),
        this.updateFinishedPromise(),
        this.startTime = this.cancelTime = null,
        this.resolver.cancel()
    }
    stopDriver() {
        this.driver && (this.driver.stop(),
        this.driver = void 0)
    }
    sample(t) {
        return this.startTime = 0,
        this.tick(t, !0)
    }
}
const Aw = new Set(["opacity", "clipPath", "filter", "transform"]);
function Rw(e, t, n, {delay: r=0, duration: i=300, repeat: s=0, repeatType: o="loop", ease: l="easeInOut", times: a}={}) {
    const u = {
        [t]: n
    };
    a && (u.offset = a);
    const c = um(l, i);
    return Array.isArray(c) && (u.easing = c),
    e.animate(u, {
        delay: r,
        duration: i,
        easing: Array.isArray(c) ? "linear" : c,
        fill: "both",
        iterations: s + 1,
        direction: o === "reverse" ? "alternate" : "normal"
    })
}
const Mw = nu( () => Object.hasOwnProperty.call(Element.prototype, "animate"))
  , Rs = 10
  , Lw = 2e4;
function Vw(e) {
    return vu(e.type) || e.type === "spring" || !am(e.ease)
}
function _w(e, t) {
    const n = new Au({
        ...t,
        keyframes: e,
        repeat: 0,
        delay: 0,
        isGenerator: !0
    });
    let r = {
        done: !1,
        value: e[0]
    };
    const i = [];
    let s = 0;
    for (; !r.done && s < Lw; )
        r = n.sample(s),
        i.push(r.value),
        s += Rs;
    return {
        times: void 0,
        keyframes: i,
        duration: s - Rs,
        ease: "linear"
    }
}
const Wm = {
    anticipate: Sm,
    backInOut: wm,
    circInOut: Pm
};
function zw(e) {
    return e in Wm
}
class kf extends Om {
    constructor(t) {
        super(t);
        const {name: n, motionValue: r, element: i, keyframes: s} = this.options;
        this.resolver = new Im(s, (o, l) => this.onKeyframesResolved(o, l),n,r,i),
        this.resolver.scheduleResolve()
    }
    initPlayback(t, n) {
        let {duration: r=300, times: i, ease: s, type: o, motionValue: l, name: a, startTime: u} = this.options;
        if (!l.owner || !l.owner.current)
            return !1;
        if (typeof s == "string" && Ns() && zw(s) && (s = Wm[s]),
        Vw(this.options)) {
            const {onComplete: f, onUpdate: d, motionValue: v, element: y, ...x} = this.options
              , S = _w(t, x);
            t = S.keyframes,
            t.length === 1 && (t[1] = t[0]),
            r = S.duration,
            i = S.times,
            s = S.ease,
            o = "keyframes"
        }
        const c = Rw(l.owner.current, a, t, {
            ...this.options,
            duration: r,
            times: i,
            ease: s
        });
        return c.startTime = u ?? this.calcStartTime(),
        this.pendingTimeline ? (of(c, this.pendingTimeline),
        this.pendingTimeline = void 0) : c.onfinish = () => {
            const {onComplete: f} = this.options;
            l.set(to(t, this.options, n)),
            f && f(),
            this.cancel(),
            this.resolveFinishedPromise()
        }
        ,
        {
            animation: c,
            duration: r,
            times: i,
            type: o,
            ease: s,
            keyframes: t
        }
    }
    get duration() {
        const {resolved: t} = this;
        if (!t)
            return 0;
        const {duration: n} = t;
        return ft(n)
    }
    get time() {
        const {resolved: t} = this;
        if (!t)
            return 0;
        const {animation: n} = t;
        return ft(n.currentTime || 0)
    }
    set time(t) {
        const {resolved: n} = this;
        if (!n)
            return;
        const {animation: r} = n;
        r.currentTime = ct(t)
    }
    get speed() {
        const {resolved: t} = this;
        if (!t)
            return 1;
        const {animation: n} = t;
        return n.playbackRate
    }
    set speed(t) {
        const {resolved: n} = this;
        if (!n)
            return;
        const {animation: r} = n;
        r.playbackRate = t
    }
    get state() {
        const {resolved: t} = this;
        if (!t)
            return "idle";
        const {animation: n} = t;
        return n.playState
    }
    get startTime() {
        const {resolved: t} = this;
        if (!t)
            return null;
        const {animation: n} = t;
        return n.startTime
    }
    attachTimeline(t) {
        if (!this._resolved)
            this.pendingTimeline = t;
        else {
            const {resolved: n} = this;
            if (!n)
                return Re;
            const {animation: r} = n;
            of(r, t)
        }
        return Re
    }
    play() {
        if (this.isStopped)
            return;
        const {resolved: t} = this;
        if (!t)
            return;
        const {animation: n} = t;
        n.playState === "finished" && this.updateFinishedPromise(),
        n.play()
    }
    pause() {
        const {resolved: t} = this;
        if (!t)
            return;
        const {animation: n} = t;
        n.pause()
    }
    stop() {
        if (this.resolver.cancel(),
        this.isStopped = !0,
        this.state === "idle")
            return;
        this.resolveFinishedPromise(),
        this.updateFinishedPromise();
        const {resolved: t} = this;
        if (!t)
            return;
        const {animation: n, keyframes: r, duration: i, type: s, ease: o, times: l} = t;
        if (n.playState === "idle" || n.playState === "finished")
            return;
        if (this.time) {
            const {motionValue: u, onUpdate: c, onComplete: f, element: d, ...v} = this.options
              , y = new Au({
                ...v,
                keyframes: r,
                duration: i,
                type: s,
                ease: o,
                times: l,
                isGenerator: !0
            })
              , x = ct(this.time);
            u.setWithVelocity(y.sample(x - Rs).value, y.sample(x).value, Rs)
        }
        const {onStop: a} = this.options;
        a && a(),
        this.cancel()
    }
    complete() {
        const {resolved: t} = this;
        t && t.animation.finish()
    }
    cancel() {
        const {resolved: t} = this;
        t && t.animation.cancel()
    }
    static supports(t) {
        const {motionValue: n, name: r, repeatDelay: i, repeatType: s, damping: o, type: l} = t;
        if (!n || !n.owner || !(n.owner.current instanceof HTMLElement))
            return !1;
        const {onUpdate: a, transformTemplate: u} = n.owner.getProps();
        return Mw() && r && Aw.has(r) && !a && !u && !i && s !== "mirror" && o !== 0 && l !== "inertia"
    }
}
const Iw = {
    type: "spring",
    stiffness: 500,
    damping: 25,
    restSpeed: 10
}
  , Ow = e => ({
    type: "spring",
    stiffness: 550,
    damping: e === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10
})
  , Fw = {
    type: "keyframes",
    duration: .8
}
  , Bw = {
    type: "keyframes",
    ease: [.25, .1, .35, 1],
    duration: .3
}
  , Uw = (e, {keyframes: t}) => t.length > 2 ? Fw : vn.has(e) ? e.startsWith("scale") ? Ow(t[1]) : Iw : Bw;
function bw({when: e, delay: t, delayChildren: n, staggerChildren: r, staggerDirection: i, repeat: s, repeatType: o, repeatDelay: l, from: a, elapsed: u, ...c}) {
    return !!Object.keys(c).length
}
const Ru = (e, t, n, r={}, i, s) => o => {
    const l = gu(r, e) || {}
      , a = l.delay || r.delay || 0;
    let {elapsed: u=0} = r;
    u = u - ct(a);
    let c = {
        keyframes: Array.isArray(n) ? n : [null, n],
        ease: "easeOut",
        velocity: t.getVelocity(),
        ...l,
        delay: -u,
        onUpdate: d => {
            t.set(d),
            l.onUpdate && l.onUpdate(d)
        }
        ,
        onComplete: () => {
            o(),
            l.onComplete && l.onComplete()
        }
        ,
        name: e,
        motionValue: t,
        element: s ? void 0 : i
    };
    bw(l) || (c = {
        ...c,
        ...Uw(e, c)
    }),
    c.duration && (c.duration = ct(c.duration)),
    c.repeatDelay && (c.repeatDelay = ct(c.repeatDelay)),
    c.from !== void 0 && (c.keyframes[0] = c.from);
    let f = !1;
    if ((c.type === !1 || c.duration === 0 && !c.repeatDelay) && (c.duration = 0,
    c.delay === 0 && (f = !0)),
    f && !s && t.get() !== void 0) {
        const d = to(c.keyframes, l);
        if (d !== void 0)
            return U.update( () => {
                c.onUpdate(d),
                c.onComplete()
            }
            ),
            new l1([])
    }
    return !s && kf.supports(c) ? new kf(c) : new Au(c)
}
;
function $w({protectedKeys: e, needsAnimating: t}, n) {
    const r = e.hasOwnProperty(n) && t[n] !== !0;
    return t[n] = !1,
    r
}
function Hm(e, t, {delay: n=0, transitionOverride: r, type: i}={}) {
    var s;
    let {transition: o=e.getDefaultTransition(), transitionEnd: l, ...a} = t;
    r && (o = r);
    const u = []
      , c = i && e.animationState && e.animationState.getState()[i];
    for (const f in a) {
        const d = e.getValue(f, (s = e.latestValues[f]) !== null && s !== void 0 ? s : null)
          , v = a[f];
        if (v === void 0 || c && $w(c, f))
            continue;
        const y = {
            delay: n,
            ...gu(o || {}, f)
        };
        let x = !1;
        if (window.MotionHandoffAnimation) {
            const p = mm(e);
            if (p) {
                const h = window.MotionHandoffAnimation(p, f, U);
                h !== null && (y.startTime = h,
                x = !0)
            }
        }
        $l(e, f),
        d.start(Ru(f, d, v, e.shouldReduceMotion && hm.has(f) ? {
            type: !1
        } : y, e, x));
        const S = d.animation;
        S && u.push(S)
    }
    return l && Promise.all(u).then( () => {
        U.update( () => {
            l && S1(e, l)
        }
        )
    }
    ),
    u
}
function Xl(e, t, n={}) {
    var r;
    const i = eo(e, t, n.type === "exit" ? (r = e.presenceContext) === null || r === void 0 ? void 0 : r.custom : void 0);
    let {transition: s=e.getDefaultTransition() || {}} = i || {};
    n.transitionOverride && (s = n.transitionOverride);
    const o = i ? () => Promise.all(Hm(e, i, n)) : () => Promise.resolve()
      , l = e.variantChildren && e.variantChildren.size ? (u=0) => {
        const {delayChildren: c=0, staggerChildren: f, staggerDirection: d} = s;
        return Ww(e, t, c + u, f, d, n)
    }
    : () => Promise.resolve()
      , {when: a} = s;
    if (a) {
        const [u,c] = a === "beforeChildren" ? [o, l] : [l, o];
        return u().then( () => c())
    } else
        return Promise.all([o(), l(n.delay)])
}
function Ww(e, t, n=0, r=0, i=1, s) {
    const o = []
      , l = (e.variantChildren.size - 1) * r
      , a = i === 1 ? (u=0) => u * r : (u=0) => l - u * r;
    return Array.from(e.variantChildren).sort(Hw).forEach( (u, c) => {
        u.notify("AnimationStart", t),
        o.push(Xl(u, t, {
            ...s,
            delay: n + a(c)
        }).then( () => u.notify("AnimationComplete", t)))
    }
    ),
    Promise.all(o)
}
function Hw(e, t) {
    return e.sortNodePosition(t)
}
function Kw(e, t, n={}) {
    e.notify("AnimationStart", t);
    let r;
    if (Array.isArray(t)) {
        const i = t.map(s => Xl(e, s, n));
        r = Promise.all(i)
    } else if (typeof t == "string")
        r = Xl(e, t, n);
    else {
        const i = typeof t == "function" ? eo(e, t, n.custom) : t;
        r = Promise.all(Hm(e, i, n))
    }
    return r.then( () => {
        e.notify("AnimationComplete", t)
    }
    )
}
const Gw = iu.length;
function Km(e) {
    if (!e)
        return;
    if (!e.isControllingVariants) {
        const n = e.parent ? Km(e.parent) || {} : {};
        return e.props.initial !== void 0 && (n.initial = e.props.initial),
        n
    }
    const t = {};
    for (let n = 0; n < Gw; n++) {
        const r = iu[n]
          , i = e.props[r];
        (ei(i) || i === !1) && (t[r] = i)
    }
    return t
}
const Qw = [...ru].reverse()
  , Yw = ru.length;
function Xw(e) {
    return t => Promise.all(t.map( ({animation: n, options: r}) => Kw(e, n, r)))
}
function Zw(e) {
    let t = Xw(e)
      , n = Pf()
      , r = !0;
    const i = a => (u, c) => {
        var f;
        const d = eo(e, c, a === "exit" ? (f = e.presenceContext) === null || f === void 0 ? void 0 : f.custom : void 0);
        if (d) {
            const {transition: v, transitionEnd: y, ...x} = d;
            u = {
                ...u,
                ...x,
                ...y
            }
        }
        return u
    }
    ;
    function s(a) {
        t = a(e)
    }
    function o(a) {
        const {props: u} = e
          , c = Km(e.parent) || {}
          , f = []
          , d = new Set;
        let v = {}
          , y = 1 / 0;
        for (let S = 0; S < Yw; S++) {
            const p = Qw[S]
              , h = n[p]
              , g = u[p] !== void 0 ? u[p] : c[p]
              , w = ei(g)
              , k = p === a ? h.isActive : null;
            k === !1 && (y = S);
            let E = g === c[p] && g !== u[p] && w;
            if (E && r && e.manuallyAnimateOnMount && (E = !1),
            h.protectedKeys = {
                ...v
            },
            !h.isActive && k === null || !g && !h.prevProp || qs(g) || typeof g == "boolean")
                continue;
            const j = qw(h.prevProp, g);
            let T = j || p === a && h.isActive && !E && w || S > y && w
              , _ = !1;
            const R = Array.isArray(g) ? g : [g];
            let ie = R.reduce(i(p), {});
            k === !1 && (ie = {});
            const {prevResolvedValues: yt={}} = h
              , Gt = {
                ...yt,
                ...ie
            }
              , ir = te => {
                T = !0,
                d.has(te) && (_ = !0,
                d.delete(te)),
                h.needsAnimating[te] = !0;
                const N = e.getValue(te);
                N && (N.liveStyle = !1)
            }
            ;
            for (const te in Gt) {
                const N = ie[te]
                  , M = yt[te];
                if (v.hasOwnProperty(te))
                    continue;
                let L = !1;
                Bl(N) && Bl(M) ? L = !sm(N, M) : L = N !== M,
                L ? N != null ? ir(te) : d.add(te) : N !== void 0 && d.has(te) ? ir(te) : h.protectedKeys[te] = !0
            }
            h.prevProp = g,
            h.prevResolvedValues = ie,
            h.isActive && (v = {
                ...v,
                ...ie
            }),
            r && e.blockInitialAnimation && (T = !1),
            T && (!(E && j) || _) && f.push(...R.map(te => ({
                animation: te,
                options: {
                    type: p
                }
            })))
        }
        if (d.size) {
            const S = {};
            d.forEach(p => {
                const h = e.getBaseTarget(p)
                  , g = e.getValue(p);
                g && (g.liveStyle = !0),
                S[p] = h ?? null
            }
            ),
            f.push({
                animation: S
            })
        }
        let x = !!f.length;
        return r && (u.initial === !1 || u.initial === u.animate) && !e.manuallyAnimateOnMount && (x = !1),
        r = !1,
        x ? t(f) : Promise.resolve()
    }
    function l(a, u) {
        var c;
        if (n[a].isActive === u)
            return Promise.resolve();
        (c = e.variantChildren) === null || c === void 0 || c.forEach(d => {
            var v;
            return (v = d.animationState) === null || v === void 0 ? void 0 : v.setActive(a, u)
        }
        ),
        n[a].isActive = u;
        const f = o(a);
        for (const d in n)
            n[d].protectedKeys = {};
        return f
    }
    return {
        animateChanges: o,
        setActive: l,
        setAnimateFunction: s,
        getState: () => n,
        reset: () => {
            n = Pf(),
            r = !0
        }
    }
}
function qw(e, t) {
    return typeof t == "string" ? t !== e : Array.isArray(t) ? !sm(t, e) : !1
}
function Xt(e=!1) {
    return {
        isActive: e,
        protectedKeys: {},
        needsAnimating: {},
        prevResolvedValues: {}
    }
}
function Pf() {
    return {
        animate: Xt(!0),
        whileInView: Xt(),
        whileHover: Xt(),
        whileTap: Xt(),
        whileDrag: Xt(),
        whileFocus: Xt(),
        exit: Xt()
    }
}
class Kt {
    constructor(t) {
        this.isMounted = !1,
        this.node = t
    }
    update() {}
}
class Jw extends Kt {
    constructor(t) {
        super(t),
        t.animationState || (t.animationState = Zw(t))
    }
    updateAnimationControlsSubscription() {
        const {animate: t} = this.node.getProps();
        qs(t) && (this.unmountControls = t.subscribe(this.node))
    }
    mount() {
        this.updateAnimationControlsSubscription()
    }
    update() {
        const {animate: t} = this.node.getProps()
          , {animate: n} = this.node.prevProps || {};
        t !== n && this.updateAnimationControlsSubscription()
    }
    unmount() {
        var t;
        this.node.animationState.reset(),
        (t = this.unmountControls) === null || t === void 0 || t.call(this)
    }
}
let eS = 0;
class tS extends Kt {
    constructor() {
        super(...arguments),
        this.id = eS++
    }
    update() {
        if (!this.node.presenceContext)
            return;
        const {isPresent: t, onExitComplete: n} = this.node.presenceContext
          , {isPresent: r} = this.node.prevPresenceContext || {};
        if (!this.node.animationState || t === r)
            return;
        const i = this.node.animationState.setActive("exit", !t);
        n && !t && i.then( () => n(this.id))
    }
    mount() {
        const {register: t} = this.node.presenceContext || {};
        t && (this.unmount = t(this.id))
    }
    unmount() {}
}
const nS = {
    animation: {
        Feature: Jw
    },
    exit: {
        Feature: tS
    }
};
function ii(e, t, n, r={
    passive: !0
}) {
    return e.addEventListener(t, n, r),
    () => e.removeEventListener(t, n)
}
function gi(e) {
    return {
        point: {
            x: e.pageX,
            y: e.pageY
        }
    }
}
const rS = e => t => xu(t) && e(t, gi(t));
function Mr(e, t, n, r) {
    return ii(e, t, rS(n), r)
}
const Cf = (e, t) => Math.abs(e - t);
function iS(e, t) {
    const n = Cf(e.x, t.x)
      , r = Cf(e.y, t.y);
    return Math.sqrt(n ** 2 + r ** 2)
}
class Gm {
    constructor(t, n, {transformPagePoint: r, contextWindow: i, dragSnapToOrigin: s=!1}={}) {
        if (this.startEvent = null,
        this.lastMoveEvent = null,
        this.lastMoveEventInfo = null,
        this.handlers = {},
        this.contextWindow = window,
        this.updatePoint = () => {
            if (!(this.lastMoveEvent && this.lastMoveEventInfo))
                return;
            const f = Oo(this.lastMoveEventInfo, this.history)
              , d = this.startEvent !== null
              , v = iS(f.offset, {
                x: 0,
                y: 0
            }) >= 3;
            if (!d && !v)
                return;
            const {point: y} = f
              , {timestamp: x} = ue;
            this.history.push({
                ...y,
                timestamp: x
            });
            const {onStart: S, onMove: p} = this.handlers;
            d || (S && S(this.lastMoveEvent, f),
            this.startEvent = this.lastMoveEvent),
            p && p(this.lastMoveEvent, f)
        }
        ,
        this.handlePointerMove = (f, d) => {
            this.lastMoveEvent = f,
            this.lastMoveEventInfo = Io(d, this.transformPagePoint),
            U.update(this.updatePoint, !0)
        }
        ,
        this.handlePointerUp = (f, d) => {
            this.end();
            const {onEnd: v, onSessionEnd: y, resumeAnimation: x} = this.handlers;
            if (this.dragSnapToOrigin && x && x(),
            !(this.lastMoveEvent && this.lastMoveEventInfo))
                return;
            const S = Oo(f.type === "pointercancel" ? this.lastMoveEventInfo : Io(d, this.transformPagePoint), this.history);
            this.startEvent && v && v(f, S),
            y && y(f, S)
        }
        ,
        !xu(t))
            return;
        this.dragSnapToOrigin = s,
        this.handlers = n,
        this.transformPagePoint = r,
        this.contextWindow = i || window;
        const o = gi(t)
          , l = Io(o, this.transformPagePoint)
          , {point: a} = l
          , {timestamp: u} = ue;
        this.history = [{
            ...a,
            timestamp: u
        }];
        const {onSessionStart: c} = n;
        c && c(t, Oo(l, this.history)),
        this.removeListeners = mi(Mr(this.contextWindow, "pointermove", this.handlePointerMove), Mr(this.contextWindow, "pointerup", this.handlePointerUp), Mr(this.contextWindow, "pointercancel", this.handlePointerUp))
    }
    updateHandlers(t) {
        this.handlers = t
    }
    end() {
        this.removeListeners && this.removeListeners(),
        Bt(this.updatePoint)
    }
}
function Io(e, t) {
    return t ? {
        point: t(e.point)
    } : e
}
function Tf(e, t) {
    return {
        x: e.x - t.x,
        y: e.y - t.y
    }
}
function Oo({point: e}, t) {
    return {
        point: e,
        delta: Tf(e, Qm(t)),
        offset: Tf(e, sS(t)),
        velocity: oS(t, .1)
    }
}
function sS(e) {
    return e[0]
}
function Qm(e) {
    return e[e.length - 1]
}
function oS(e, t) {
    if (e.length < 2)
        return {
            x: 0,
            y: 0
        };
    let n = e.length - 1
      , r = null;
    const i = Qm(e);
    for (; n >= 0 && (r = e[n],
    !(i.timestamp - r.timestamp > ct(t))); )
        n--;
    if (!r)
        return {
            x: 0,
            y: 0
        };
    const s = ft(i.timestamp - r.timestamp);
    if (s === 0)
        return {
            x: 0,
            y: 0
        };
    const o = {
        x: (i.x - r.x) / s,
        y: (i.y - r.y) / s
    };
    return o.x === 1 / 0 && (o.x = 0),
    o.y === 1 / 0 && (o.y = 0),
    o
}
const Ym = 1e-4
  , lS = 1 - Ym
  , aS = 1 + Ym
  , Xm = .01
  , uS = 0 - Xm
  , cS = 0 + Xm;
function Le(e) {
    return e.max - e.min
}
function fS(e, t, n) {
    return Math.abs(e - t) <= n
}
function Ef(e, t, n, r=.5) {
    e.origin = r,
    e.originPoint = H(t.min, t.max, e.origin),
    e.scale = Le(n) / Le(t),
    e.translate = H(n.min, n.max, e.origin) - e.originPoint,
    (e.scale >= lS && e.scale <= aS || isNaN(e.scale)) && (e.scale = 1),
    (e.translate >= uS && e.translate <= cS || isNaN(e.translate)) && (e.translate = 0)
}
function Lr(e, t, n, r) {
    Ef(e.x, t.x, n.x, r ? r.originX : void 0),
    Ef(e.y, t.y, n.y, r ? r.originY : void 0)
}
function jf(e, t, n) {
    e.min = n.min + t.min,
    e.max = e.min + Le(t)
}
function dS(e, t, n) {
    jf(e.x, t.x, n.x),
    jf(e.y, t.y, n.y)
}
function Nf(e, t, n) {
    e.min = t.min - n.min,
    e.max = e.min + Le(t)
}
function Vr(e, t, n) {
    Nf(e.x, t.x, n.x),
    Nf(e.y, t.y, n.y)
}
function hS(e, {min: t, max: n}, r) {
    return t !== void 0 && e < t ? e = r ? H(t, e, r.min) : Math.max(e, t) : n !== void 0 && e > n && (e = r ? H(n, e, r.max) : Math.min(e, n)),
    e
}
function Df(e, t, n) {
    return {
        min: t !== void 0 ? e.min + t : void 0,
        max: n !== void 0 ? e.max + n - (e.max - e.min) : void 0
    }
}
function pS(e, {top: t, left: n, bottom: r, right: i}) {
    return {
        x: Df(e.x, n, i),
        y: Df(e.y, t, r)
    }
}
function Af(e, t) {
    let n = t.min - e.min
      , r = t.max - e.max;
    return t.max - t.min < e.max - e.min && ([n,r] = [r, n]),
    {
        min: n,
        max: r
    }
}
function mS(e, t) {
    return {
        x: Af(e.x, t.x),
        y: Af(e.y, t.y)
    }
}
function gS(e, t) {
    let n = .5;
    const r = Le(e)
      , i = Le(t);
    return i > r ? n = Yn(t.min, t.max - r, e.min) : r > i && (n = Yn(e.min, e.max - i, t.min)),
    gt(0, 1, n)
}
function vS(e, t) {
    const n = {};
    return t.min !== void 0 && (n.min = t.min - e.min),
    t.max !== void 0 && (n.max = t.max - e.min),
    n
}
const Zl = .35;
function yS(e=Zl) {
    return e === !1 ? e = 0 : e === !0 && (e = Zl),
    {
        x: Rf(e, "left", "right"),
        y: Rf(e, "top", "bottom")
    }
}
function Rf(e, t, n) {
    return {
        min: Mf(e, t),
        max: Mf(e, n)
    }
}
function Mf(e, t) {
    return typeof e == "number" ? e : e[t] || 0
}
const Lf = () => ({
    translate: 0,
    scale: 1,
    origin: 0,
    originPoint: 0
})
  , Ln = () => ({
    x: Lf(),
    y: Lf()
})
  , Vf = () => ({
    min: 0,
    max: 0
})
  , Z = () => ({
    x: Vf(),
    y: Vf()
});
function Ie(e) {
    return [e("x"), e("y")]
}
function Zm({top: e, left: t, right: n, bottom: r}) {
    return {
        x: {
            min: t,
            max: n
        },
        y: {
            min: e,
            max: r
        }
    }
}
function xS({x: e, y: t}) {
    return {
        top: t.min,
        right: e.max,
        bottom: t.max,
        left: e.min
    }
}
function wS(e, t) {
    if (!t)
        return e;
    const n = t({
        x: e.left,
        y: e.top
    })
      , r = t({
        x: e.right,
        y: e.bottom
    });
    return {
        top: n.y,
        left: n.x,
        bottom: r.y,
        right: r.x
    }
}
function Fo(e) {
    return e === void 0 || e === 1
}
function ql({scale: e, scaleX: t, scaleY: n}) {
    return !Fo(e) || !Fo(t) || !Fo(n)
}
function Jt(e) {
    return ql(e) || qm(e) || e.z || e.rotate || e.rotateX || e.rotateY || e.skewX || e.skewY
}
function qm(e) {
    return _f(e.x) || _f(e.y)
}
function _f(e) {
    return e && e !== "0%"
}
function Ms(e, t, n) {
    const r = e - n
      , i = t * r;
    return n + i
}
function zf(e, t, n, r, i) {
    return i !== void 0 && (e = Ms(e, i, r)),
    Ms(e, n, r) + t
}
function Jl(e, t=0, n=1, r, i) {
    e.min = zf(e.min, t, n, r, i),
    e.max = zf(e.max, t, n, r, i)
}
function Jm(e, {x: t, y: n}) {
    Jl(e.x, t.translate, t.scale, t.originPoint),
    Jl(e.y, n.translate, n.scale, n.originPoint)
}
const If = .999999999999
  , Of = 1.0000000000001;
function SS(e, t, n, r=!1) {
    const i = n.length;
    if (!i)
        return;
    t.x = t.y = 1;
    let s, o;
    for (let l = 0; l < i; l++) {
        s = n[l],
        o = s.projectionDelta;
        const {visualElement: a} = s.options;
        a && a.props.style && a.props.style.display === "contents" || (r && s.options.layoutScroll && s.scroll && s !== s.root && _n(e, {
            x: -s.scroll.offset.x,
            y: -s.scroll.offset.y
        }),
        o && (t.x *= o.x.scale,
        t.y *= o.y.scale,
        Jm(e, o)),
        r && Jt(s.latestValues) && _n(e, s.latestValues))
    }
    t.x < Of && t.x > If && (t.x = 1),
    t.y < Of && t.y > If && (t.y = 1)
}
function Vn(e, t) {
    e.min = e.min + t,
    e.max = e.max + t
}
function Ff(e, t, n, r, i=.5) {
    const s = H(e.min, e.max, i);
    Jl(e, t, n, s, r)
}
function _n(e, t) {
    Ff(e.x, t.x, t.scaleX, t.scale, t.originX),
    Ff(e.y, t.y, t.scaleY, t.scale, t.originY)
}
function eg(e, t) {
    return Zm(wS(e.getBoundingClientRect(), t))
}
function kS(e, t, n) {
    const r = eg(e, n)
      , {scroll: i} = t;
    return i && (Vn(r.x, i.offset.x),
    Vn(r.y, i.offset.y)),
    r
}
const tg = ({current: e}) => e ? e.ownerDocument.defaultView : null
  , PS = new WeakMap;
class CS {
    constructor(t) {
        this.openDragLock = null,
        this.isDragging = !1,
        this.currentDirection = null,
        this.originPoint = {
            x: 0,
            y: 0
        },
        this.constraints = !1,
        this.hasMutatedConstraints = !1,
        this.elastic = Z(),
        this.visualElement = t
    }
    start(t, {snapToCursor: n=!1}={}) {
        const {presenceContext: r} = this.visualElement;
        if (r && r.isPresent === !1)
            return;
        const i = c => {
            const {dragSnapToOrigin: f} = this.getProps();
            f ? this.pauseAnimation() : this.stopAnimation(),
            n && this.snapToCursor(gi(c).point)
        }
          , s = (c, f) => {
            const {drag: d, dragPropagation: v, onDragStart: y} = this.getProps();
            if (d && !v && (this.openDragLock && this.openDragLock(),
            this.openDragLock = g1(d),
            !this.openDragLock))
                return;
            this.isDragging = !0,
            this.currentDirection = null,
            this.resolveConstraints(),
            this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0,
            this.visualElement.projection.target = void 0),
            Ie(S => {
                let p = this.getAxisMotionValue(S).get() || 0;
                if (rt.test(p)) {
                    const {projection: h} = this.visualElement;
                    if (h && h.layout) {
                        const g = h.layout.layoutBox[S];
                        g && (p = Le(g) * (parseFloat(p) / 100))
                    }
                }
                this.originPoint[S] = p
            }
            ),
            y && U.postRender( () => y(c, f)),
            $l(this.visualElement, "transform");
            const {animationState: x} = this.visualElement;
            x && x.setActive("whileDrag", !0)
        }
          , o = (c, f) => {
            const {dragPropagation: d, dragDirectionLock: v, onDirectionLock: y, onDrag: x} = this.getProps();
            if (!d && !this.openDragLock)
                return;
            const {offset: S} = f;
            if (v && this.currentDirection === null) {
                this.currentDirection = TS(S),
                this.currentDirection !== null && y && y(this.currentDirection);
                return
            }
            this.updateAxis("x", f.point, S),
            this.updateAxis("y", f.point, S),
            this.visualElement.render(),
            x && x(c, f)
        }
          , l = (c, f) => this.stop(c, f)
          , a = () => Ie(c => {
            var f;
            return this.getAnimationState(c) === "paused" && ((f = this.getAxisMotionValue(c).animation) === null || f === void 0 ? void 0 : f.play())
        }
        )
          , {dragSnapToOrigin: u} = this.getProps();
        this.panSession = new Gm(t,{
            onSessionStart: i,
            onStart: s,
            onMove: o,
            onSessionEnd: l,
            resumeAnimation: a
        },{
            transformPagePoint: this.visualElement.getTransformPagePoint(),
            dragSnapToOrigin: u,
            contextWindow: tg(this.visualElement)
        })
    }
    stop(t, n) {
        const r = this.isDragging;
        if (this.cancel(),
        !r)
            return;
        const {velocity: i} = n;
        this.startAnimation(i);
        const {onDragEnd: s} = this.getProps();
        s && U.postRender( () => s(t, n))
    }
    cancel() {
        this.isDragging = !1;
        const {projection: t, animationState: n} = this.visualElement;
        t && (t.isAnimationBlocked = !1),
        this.panSession && this.panSession.end(),
        this.panSession = void 0;
        const {dragPropagation: r} = this.getProps();
        !r && this.openDragLock && (this.openDragLock(),
        this.openDragLock = null),
        n && n.setActive("whileDrag", !1)
    }
    updateAxis(t, n, r) {
        const {drag: i} = this.getProps();
        if (!r || !Fi(t, i, this.currentDirection))
            return;
        const s = this.getAxisMotionValue(t);
        let o = this.originPoint[t] + r[t];
        this.constraints && this.constraints[t] && (o = hS(o, this.constraints[t], this.elastic[t])),
        s.set(o)
    }
    resolveConstraints() {
        var t;
        const {dragConstraints: n, dragElastic: r} = this.getProps()
          , i = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : (t = this.visualElement.projection) === null || t === void 0 ? void 0 : t.layout
          , s = this.constraints;
        n && Rn(n) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : n && i ? this.constraints = pS(i.layoutBox, n) : this.constraints = !1,
        this.elastic = yS(r),
        s !== this.constraints && i && this.constraints && !this.hasMutatedConstraints && Ie(o => {
            this.constraints !== !1 && this.getAxisMotionValue(o) && (this.constraints[o] = vS(i.layoutBox[o], this.constraints[o]))
        }
        )
    }
    resolveRefConstraints() {
        const {dragConstraints: t, onMeasureDragConstraints: n} = this.getProps();
        if (!t || !Rn(t))
            return !1;
        const r = t.current
          , {projection: i} = this.visualElement;
        if (!i || !i.layout)
            return !1;
        const s = kS(r, i.root, this.visualElement.getTransformPagePoint());
        let o = mS(i.layout.layoutBox, s);
        if (n) {
            const l = n(xS(o));
            this.hasMutatedConstraints = !!l,
            l && (o = Zm(l))
        }
        return o
    }
    startAnimation(t) {
        const {drag: n, dragMomentum: r, dragElastic: i, dragTransition: s, dragSnapToOrigin: o, onDragTransitionEnd: l} = this.getProps()
          , a = this.constraints || {}
          , u = Ie(c => {
            if (!Fi(c, n, this.currentDirection))
                return;
            let f = a && a[c] || {};
            o && (f = {
                min: 0,
                max: 0
            });
            const d = i ? 200 : 1e6
              , v = i ? 40 : 1e7
              , y = {
                type: "inertia",
                velocity: r ? t[c] : 0,
                bounceStiffness: d,
                bounceDamping: v,
                timeConstant: 750,
                restDelta: 1,
                restSpeed: 10,
                ...s,
                ...f
            };
            return this.startAxisValueAnimation(c, y)
        }
        );
        return Promise.all(u).then(l)
    }
    startAxisValueAnimation(t, n) {
        const r = this.getAxisMotionValue(t);
        return $l(this.visualElement, t),
        r.start(Ru(t, r, 0, n, this.visualElement, !1))
    }
    stopAnimation() {
        Ie(t => this.getAxisMotionValue(t).stop())
    }
    pauseAnimation() {
        Ie(t => {
            var n;
            return (n = this.getAxisMotionValue(t).animation) === null || n === void 0 ? void 0 : n.pause()
        }
        )
    }
    getAnimationState(t) {
        var n;
        return (n = this.getAxisMotionValue(t).animation) === null || n === void 0 ? void 0 : n.state
    }
    getAxisMotionValue(t) {
        const n = `_drag${t.toUpperCase()}`
          , r = this.visualElement.getProps()
          , i = r[n];
        return i || this.visualElement.getValue(t, (r.initial ? r.initial[t] : void 0) || 0)
    }
    snapToCursor(t) {
        Ie(n => {
            const {drag: r} = this.getProps();
            if (!Fi(n, r, this.currentDirection))
                return;
            const {projection: i} = this.visualElement
              , s = this.getAxisMotionValue(n);
            if (i && i.layout) {
                const {min: o, max: l} = i.layout.layoutBox[n];
                s.set(t[n] - H(o, l, .5))
            }
        }
        )
    }
    scalePositionWithinConstraints() {
        if (!this.visualElement.current)
            return;
        const {drag: t, dragConstraints: n} = this.getProps()
          , {projection: r} = this.visualElement;
        if (!Rn(n) || !r || !this.constraints)
            return;
        this.stopAnimation();
        const i = {
            x: 0,
            y: 0
        };
        Ie(o => {
            const l = this.getAxisMotionValue(o);
            if (l && this.constraints !== !1) {
                const a = l.get();
                i[o] = gS({
                    min: a,
                    max: a
                }, this.constraints[o])
            }
        }
        );
        const {transformTemplate: s} = this.visualElement.getProps();
        this.visualElement.current.style.transform = s ? s({}, "") : "none",
        r.root && r.root.updateScroll(),
        r.updateLayout(),
        this.resolveConstraints(),
        Ie(o => {
            if (!Fi(o, t, null))
                return;
            const l = this.getAxisMotionValue(o)
              , {min: a, max: u} = this.constraints[o];
            l.set(H(a, u, i[o]))
        }
        )
    }
    addListeners() {
        if (!this.visualElement.current)
            return;
        PS.set(this.visualElement, this);
        const t = this.visualElement.current
          , n = Mr(t, "pointerdown", a => {
            const {drag: u, dragListener: c=!0} = this.getProps();
            u && c && this.start(a)
        }
        )
          , r = () => {
            const {dragConstraints: a} = this.getProps();
            Rn(a) && a.current && (this.constraints = this.resolveRefConstraints())
        }
          , {projection: i} = this.visualElement
          , s = i.addEventListener("measure", r);
        i && !i.layout && (i.root && i.root.updateScroll(),
        i.updateLayout()),
        U.read(r);
        const o = ii(window, "resize", () => this.scalePositionWithinConstraints())
          , l = i.addEventListener("didUpdate", ({delta: a, hasLayoutChanged: u}) => {
            this.isDragging && u && (Ie(c => {
                const f = this.getAxisMotionValue(c);
                f && (this.originPoint[c] += a[c].translate,
                f.set(f.get() + a[c].translate))
            }
            ),
            this.visualElement.render())
        }
        );
        return () => {
            o(),
            n(),
            s(),
            l && l()
        }
    }
    getProps() {
        const t = this.visualElement.getProps()
          , {drag: n=!1, dragDirectionLock: r=!1, dragPropagation: i=!1, dragConstraints: s=!1, dragElastic: o=Zl, dragMomentum: l=!0} = t;
        return {
            ...t,
            drag: n,
            dragDirectionLock: r,
            dragPropagation: i,
            dragConstraints: s,
            dragElastic: o,
            dragMomentum: l
        }
    }
}
function Fi(e, t, n) {
    return (t === !0 || t === e) && (n === null || n === e)
}
function TS(e, t=10) {
    let n = null;
    return Math.abs(e.y) > t ? n = "y" : Math.abs(e.x) > t && (n = "x"),
    n
}
class ES extends Kt {
    constructor(t) {
        super(t),
        this.removeGroupControls = Re,
        this.removeListeners = Re,
        this.controls = new CS(t)
    }
    mount() {
        const {dragControls: t} = this.node.getProps();
        t && (this.removeGroupControls = t.subscribe(this.controls)),
        this.removeListeners = this.controls.addListeners() || Re
    }
    unmount() {
        this.removeGroupControls(),
        this.removeListeners()
    }
}
const Bf = e => (t, n) => {
    e && U.postRender( () => e(t, n))
}
;
class jS extends Kt {
    constructor() {
        super(...arguments),
        this.removePointerDownListener = Re
    }
    onPointerDown(t) {
        this.session = new Gm(t,this.createPanHandlers(),{
            transformPagePoint: this.node.getTransformPagePoint(),
            contextWindow: tg(this.node)
        })
    }
    createPanHandlers() {
        const {onPanSessionStart: t, onPanStart: n, onPan: r, onPanEnd: i} = this.node.getProps();
        return {
            onSessionStart: Bf(t),
            onStart: Bf(n),
            onMove: r,
            onEnd: (s, o) => {
                delete this.session,
                i && U.postRender( () => i(s, o))
            }
        }
    }
    mount() {
        this.removePointerDownListener = Mr(this.node.current, "pointerdown", t => this.onPointerDown(t))
    }
    update() {
        this.session && this.session.updateHandlers(this.createPanHandlers())
    }
    unmount() {
        this.removePointerDownListener(),
        this.session && this.session.end()
    }
}
const es = {
    hasAnimatedSinceResize: !0,
    hasEverUpdated: !1
};
function Uf(e, t) {
    return t.max === t.min ? 0 : e / (t.max - t.min) * 100
}
const hr = {
    correct: (e, t) => {
        if (!t.target)
            return e;
        if (typeof e == "string")
            if (A.test(e))
                e = parseFloat(e);
            else
                return e;
        const n = Uf(e, t.target.x)
          , r = Uf(e, t.target.y);
        return `${n}% ${r}%`
    }
}
  , NS = {
    correct: (e, {treeScale: t, projectionDelta: n}) => {
        const r = e
          , i = Ut.parse(e);
        if (i.length > 5)
            return r;
        const s = Ut.createTransformer(e)
          , o = typeof i[0] != "number" ? 1 : 0
          , l = n.x.scale * t.x
          , a = n.y.scale * t.y;
        i[0 + o] /= l,
        i[1 + o] /= a;
        const u = H(l, a, .5);
        return typeof i[2 + o] == "number" && (i[2 + o] /= u),
        typeof i[3 + o] == "number" && (i[3 + o] /= u),
        s(i)
    }
};
class DS extends P.Component {
    componentDidMount() {
        const {visualElement: t, layoutGroup: n, switchLayoutGroup: r, layoutId: i} = this.props
          , {projection: s} = t;
        Yx(AS),
        s && (n.group && n.group.add(s),
        r && r.register && i && r.register(s),
        s.root.didUpdate(),
        s.addEventListener("animationComplete", () => {
            this.safeToRemove()
        }
        ),
        s.setOptions({
            ...s.options,
            onExitComplete: () => this.safeToRemove()
        })),
        es.hasEverUpdated = !0
    }
    getSnapshotBeforeUpdate(t) {
        const {layoutDependency: n, visualElement: r, drag: i, isPresent: s} = this.props
          , o = r.projection;
        return o && (o.isPresent = s,
        i || t.layoutDependency !== n || n === void 0 ? o.willUpdate() : this.safeToRemove(),
        t.isPresent !== s && (s ? o.promote() : o.relegate() || U.postRender( () => {
            const l = o.getStack();
            (!l || !l.members.length) && this.safeToRemove()
        }
        ))),
        null
    }
    componentDidUpdate() {
        const {projection: t} = this.props.visualElement;
        t && (t.root.didUpdate(),
        ou.postRender( () => {
            !t.currentAnimation && t.isLead() && this.safeToRemove()
        }
        ))
    }
    componentWillUnmount() {
        const {visualElement: t, layoutGroup: n, switchLayoutGroup: r} = this.props
          , {projection: i} = t;
        i && (i.scheduleCheckAfterUnmount(),
        n && n.group && n.group.remove(i),
        r && r.deregister && r.deregister(i))
    }
    safeToRemove() {
        const {safeToRemove: t} = this.props;
        t && t()
    }
    render() {
        return null
    }
}
function ng(e) {
    const [t,n] = cx()
      , r = P.useContext(Op);
    return m.jsx(DS, {
        ...e,
        layoutGroup: r,
        switchLayoutGroup: P.useContext(Kp),
        isPresent: t,
        safeToRemove: n
    })
}
const AS = {
    borderRadius: {
        ...hr,
        applyTo: ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"]
    },
    borderTopLeftRadius: hr,
    borderTopRightRadius: hr,
    borderBottomLeftRadius: hr,
    borderBottomRightRadius: hr,
    boxShadow: NS
};
function RS(e, t, n) {
    const r = ge(e) ? e : ni(e);
    return r.start(Ru("", r, t, n)),
    r.animation
}
function MS(e) {
    return e instanceof SVGElement && e.tagName !== "svg"
}
const LS = (e, t) => e.depth - t.depth;
class VS {
    constructor() {
        this.children = [],
        this.isDirty = !1
    }
    add(t) {
        wu(this.children, t),
        this.isDirty = !0
    }
    remove(t) {
        Su(this.children, t),
        this.isDirty = !0
    }
    forEach(t) {
        this.isDirty && this.children.sort(LS),
        this.isDirty = !1,
        this.children.forEach(t)
    }
}
function _S(e, t) {
    const n = it.now()
      , r = ({timestamp: i}) => {
        const s = i - n;
        s >= t && (Bt(r),
        e(s - t))
    }
    ;
    return U.read(r, !0),
    () => Bt(r)
}
const rg = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"]
  , zS = rg.length
  , bf = e => typeof e == "string" ? parseFloat(e) : e
  , $f = e => typeof e == "number" || A.test(e);
function IS(e, t, n, r, i, s) {
    i ? (e.opacity = H(0, n.opacity !== void 0 ? n.opacity : 1, OS(r)),
    e.opacityExit = H(t.opacity !== void 0 ? t.opacity : 1, 0, FS(r))) : s && (e.opacity = H(t.opacity !== void 0 ? t.opacity : 1, n.opacity !== void 0 ? n.opacity : 1, r));
    for (let o = 0; o < zS; o++) {
        const l = `border${rg[o]}Radius`;
        let a = Wf(t, l)
          , u = Wf(n, l);
        if (a === void 0 && u === void 0)
            continue;
        a || (a = 0),
        u || (u = 0),
        a === 0 || u === 0 || $f(a) === $f(u) ? (e[l] = Math.max(H(bf(a), bf(u), r), 0),
        (rt.test(u) || rt.test(a)) && (e[l] += "%")) : e[l] = u
    }
    (t.rotate || n.rotate) && (e.rotate = H(t.rotate || 0, n.rotate || 0, r))
}
function Wf(e, t) {
    return e[t] !== void 0 ? e[t] : e.borderRadius
}
const OS = ig(0, .5, km)
  , FS = ig(.5, .95, Re);
function ig(e, t, n) {
    return r => r < e ? 0 : r > t ? 1 : n(Yn(e, t, r))
}
function Hf(e, t) {
    e.min = t.min,
    e.max = t.max
}
function ze(e, t) {
    Hf(e.x, t.x),
    Hf(e.y, t.y)
}
function Kf(e, t) {
    e.translate = t.translate,
    e.scale = t.scale,
    e.originPoint = t.originPoint,
    e.origin = t.origin
}
function Gf(e, t, n, r, i) {
    return e -= t,
    e = Ms(e, 1 / n, r),
    i !== void 0 && (e = Ms(e, 1 / i, r)),
    e
}
function BS(e, t=0, n=1, r=.5, i, s=e, o=e) {
    if (rt.test(t) && (t = parseFloat(t),
    t = H(o.min, o.max, t / 100) - o.min),
    typeof t != "number")
        return;
    let l = H(s.min, s.max, r);
    e === s && (l -= t),
    e.min = Gf(e.min, t, n, l, i),
    e.max = Gf(e.max, t, n, l, i)
}
function Qf(e, t, [n,r,i], s, o) {
    BS(e, t[n], t[r], t[i], t.scale, s, o)
}
const US = ["x", "scaleX", "originX"]
  , bS = ["y", "scaleY", "originY"];
function Yf(e, t, n, r) {
    Qf(e.x, t, US, n ? n.x : void 0, r ? r.x : void 0),
    Qf(e.y, t, bS, n ? n.y : void 0, r ? r.y : void 0)
}
function Xf(e) {
    return e.translate === 0 && e.scale === 1
}
function sg(e) {
    return Xf(e.x) && Xf(e.y)
}
function Zf(e, t) {
    return e.min === t.min && e.max === t.max
}
function $S(e, t) {
    return Zf(e.x, t.x) && Zf(e.y, t.y)
}
function qf(e, t) {
    return Math.round(e.min) === Math.round(t.min) && Math.round(e.max) === Math.round(t.max)
}
function og(e, t) {
    return qf(e.x, t.x) && qf(e.y, t.y)
}
function Jf(e) {
    return Le(e.x) / Le(e.y)
}
function ed(e, t) {
    return e.translate === t.translate && e.scale === t.scale && e.originPoint === t.originPoint
}
class WS {
    constructor() {
        this.members = []
    }
    add(t) {
        wu(this.members, t),
        t.scheduleRender()
    }
    remove(t) {
        if (Su(this.members, t),
        t === this.prevLead && (this.prevLead = void 0),
        t === this.lead) {
            const n = this.members[this.members.length - 1];
            n && this.promote(n)
        }
    }
    relegate(t) {
        const n = this.members.findIndex(i => t === i);
        if (n === 0)
            return !1;
        let r;
        for (let i = n; i >= 0; i--) {
            const s = this.members[i];
            if (s.isPresent !== !1) {
                r = s;
                break
            }
        }
        return r ? (this.promote(r),
        !0) : !1
    }
    promote(t, n) {
        const r = this.lead;
        if (t !== r && (this.prevLead = r,
        this.lead = t,
        t.show(),
        r)) {
            r.instance && r.scheduleRender(),
            t.scheduleRender(),
            t.resumeFrom = r,
            n && (t.resumeFrom.preserveOpacity = !0),
            r.snapshot && (t.snapshot = r.snapshot,
            t.snapshot.latestValues = r.animationValues || r.latestValues),
            t.root && t.root.isUpdating && (t.isLayoutDirty = !0);
            const {crossfade: i} = t.options;
            i === !1 && r.hide()
        }
    }
    exitAnimationComplete() {
        this.members.forEach(t => {
            const {options: n, resumingFrom: r} = t;
            n.onExitComplete && n.onExitComplete(),
            r && r.options.onExitComplete && r.options.onExitComplete()
        }
        )
    }
    scheduleRender() {
        this.members.forEach(t => {
            t.instance && t.scheduleRender(!1)
        }
        )
    }
    removeLeadSnapshot() {
        this.lead && this.lead.snapshot && (this.lead.snapshot = void 0)
    }
}
function HS(e, t, n) {
    let r = "";
    const i = e.x.translate / t.x
      , s = e.y.translate / t.y
      , o = (n == null ? void 0 : n.z) || 0;
    if ((i || s || o) && (r = `translate3d(${i}px, ${s}px, ${o}px) `),
    (t.x !== 1 || t.y !== 1) && (r += `scale(${1 / t.x}, ${1 / t.y}) `),
    n) {
        const {transformPerspective: u, rotate: c, rotateX: f, rotateY: d, skewX: v, skewY: y} = n;
        u && (r = `perspective(${u}px) ${r}`),
        c && (r += `rotate(${c}deg) `),
        f && (r += `rotateX(${f}deg) `),
        d && (r += `rotateY(${d}deg) `),
        v && (r += `skewX(${v}deg) `),
        y && (r += `skewY(${y}deg) `)
    }
    const l = e.x.scale * t.x
      , a = e.y.scale * t.y;
    return (l !== 1 || a !== 1) && (r += `scale(${l}, ${a})`),
    r || "none"
}
const en = {
    type: "projectionFrame",
    totalNodes: 0,
    resolvedTargetDeltas: 0,
    recalculatedProjection: 0
}
  , Sr = typeof window < "u" && window.MotionDebug !== void 0
  , Bo = ["", "X", "Y", "Z"]
  , KS = {
    visibility: "hidden"
}
  , td = 1e3;
let GS = 0;
function Uo(e, t, n, r) {
    const {latestValues: i} = t;
    i[e] && (n[e] = i[e],
    t.setStaticValue(e, 0),
    r && (r[e] = 0))
}
function lg(e) {
    if (e.hasCheckedOptimisedAppear = !0,
    e.root === e)
        return;
    const {visualElement: t} = e.options;
    if (!t)
        return;
    const n = mm(t);
    if (window.MotionHasOptimisedAnimation(n, "transform")) {
        const {layout: i, layoutId: s} = e.options;
        window.MotionCancelOptimisedAnimation(n, "transform", U, !(i || s))
    }
    const {parent: r} = e;
    r && !r.hasCheckedOptimisedAppear && lg(r)
}
function ag({attachResizeListener: e, defaultParent: t, measureScroll: n, checkIsScrollRoot: r, resetTransform: i}) {
    return class {
        constructor(o={}, l=t == null ? void 0 : t()) {
            this.id = GS++,
            this.animationId = 0,
            this.children = new Set,
            this.options = {},
            this.isTreeAnimating = !1,
            this.isAnimationBlocked = !1,
            this.isLayoutDirty = !1,
            this.isProjectionDirty = !1,
            this.isSharedProjectionDirty = !1,
            this.isTransformDirty = !1,
            this.updateManuallyBlocked = !1,
            this.updateBlockedByResize = !1,
            this.isUpdating = !1,
            this.isSVG = !1,
            this.needsReset = !1,
            this.shouldResetTransform = !1,
            this.hasCheckedOptimisedAppear = !1,
            this.treeScale = {
                x: 1,
                y: 1
            },
            this.eventHandlers = new Map,
            this.hasTreeAnimated = !1,
            this.updateScheduled = !1,
            this.scheduleUpdate = () => this.update(),
            this.projectionUpdateScheduled = !1,
            this.checkUpdateFailed = () => {
                this.isUpdating && (this.isUpdating = !1,
                this.clearAllSnapshots())
            }
            ,
            this.updateProjection = () => {
                this.projectionUpdateScheduled = !1,
                Sr && (en.totalNodes = en.resolvedTargetDeltas = en.recalculatedProjection = 0),
                this.nodes.forEach(XS),
                this.nodes.forEach(tk),
                this.nodes.forEach(nk),
                this.nodes.forEach(ZS),
                Sr && window.MotionDebug.record(en)
            }
            ,
            this.resolvedRelativeTargetAt = 0,
            this.hasProjected = !1,
            this.isVisible = !0,
            this.animationProgress = 0,
            this.sharedNodes = new Map,
            this.latestValues = o,
            this.root = l ? l.root || l : this,
            this.path = l ? [...l.path, l] : [],
            this.parent = l,
            this.depth = l ? l.depth + 1 : 0;
            for (let a = 0; a < this.path.length; a++)
                this.path[a].shouldResetTransform = !0;
            this.root === this && (this.nodes = new VS)
        }
        addEventListener(o, l) {
            return this.eventHandlers.has(o) || this.eventHandlers.set(o, new ku),
            this.eventHandlers.get(o).add(l)
        }
        notifyListeners(o, ...l) {
            const a = this.eventHandlers.get(o);
            a && a.notify(...l)
        }
        hasListeners(o) {
            return this.eventHandlers.has(o)
        }
        mount(o, l=this.root.hasTreeAnimated) {
            if (this.instance)
                return;
            this.isSVG = MS(o),
            this.instance = o;
            const {layoutId: a, layout: u, visualElement: c} = this.options;
            if (c && !c.current && c.mount(o),
            this.root.nodes.add(this),
            this.parent && this.parent.children.add(this),
            l && (u || a) && (this.isLayoutDirty = !0),
            e) {
                let f;
                const d = () => this.root.updateBlockedByResize = !1;
                e(o, () => {
                    this.root.updateBlockedByResize = !0,
                    f && f(),
                    f = _S(d, 250),
                    es.hasAnimatedSinceResize && (es.hasAnimatedSinceResize = !1,
                    this.nodes.forEach(rd))
                }
                )
            }
            a && this.root.registerSharedNode(a, this),
            this.options.animate !== !1 && c && (a || u) && this.addEventListener("didUpdate", ({delta: f, hasLayoutChanged: d, hasRelativeTargetChanged: v, layout: y}) => {
                if (this.isTreeAnimationBlocked()) {
                    this.target = void 0,
                    this.relativeTarget = void 0;
                    return
                }
                const x = this.options.transition || c.getDefaultTransition() || lk
                  , {onLayoutAnimationStart: S, onLayoutAnimationComplete: p} = c.getProps()
                  , h = !this.targetLayout || !og(this.targetLayout, y) || v
                  , g = !d && v;
                if (this.options.layoutRoot || this.resumeFrom && this.resumeFrom.instance || g || d && (h || !this.currentAnimation)) {
                    this.resumeFrom && (this.resumingFrom = this.resumeFrom,
                    this.resumingFrom.resumingFrom = void 0),
                    this.setAnimationOrigin(f, g);
                    const w = {
                        ...gu(x, "layout"),
                        onPlay: S,
                        onComplete: p
                    };
                    (c.shouldReduceMotion || this.options.layoutRoot) && (w.delay = 0,
                    w.type = !1),
                    this.startAnimation(w)
                } else
                    d || rd(this),
                    this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
                this.targetLayout = y
            }
            )
        }
        unmount() {
            this.options.layoutId && this.willUpdate(),
            this.root.nodes.remove(this);
            const o = this.getStack();
            o && o.remove(this),
            this.parent && this.parent.children.delete(this),
            this.instance = void 0,
            Bt(this.updateProjection)
        }
        blockUpdate() {
            this.updateManuallyBlocked = !0
        }
        unblockUpdate() {
            this.updateManuallyBlocked = !1
        }
        isUpdateBlocked() {
            return this.updateManuallyBlocked || this.updateBlockedByResize
        }
        isTreeAnimationBlocked() {
            return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1
        }
        startUpdate() {
            this.isUpdateBlocked() || (this.isUpdating = !0,
            this.nodes && this.nodes.forEach(rk),
            this.animationId++)
        }
        getTransformTemplate() {
            const {visualElement: o} = this.options;
            return o && o.getProps().transformTemplate
        }
        willUpdate(o=!0) {
            if (this.root.hasTreeAnimated = !0,
            this.root.isUpdateBlocked()) {
                this.options.onExitComplete && this.options.onExitComplete();
                return
            }
            if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && lg(this),
            !this.root.isUpdating && this.root.startUpdate(),
            this.isLayoutDirty)
                return;
            this.isLayoutDirty = !0;
            for (let c = 0; c < this.path.length; c++) {
                const f = this.path[c];
                f.shouldResetTransform = !0,
                f.updateScroll("snapshot"),
                f.options.layoutRoot && f.willUpdate(!1)
            }
            const {layoutId: l, layout: a} = this.options;
            if (l === void 0 && !a)
                return;
            const u = this.getTransformTemplate();
            this.prevTransformTemplateValue = u ? u(this.latestValues, "") : void 0,
            this.updateSnapshot(),
            o && this.notifyListeners("willUpdate")
        }
        update() {
            if (this.updateScheduled = !1,
            this.isUpdateBlocked()) {
                this.unblockUpdate(),
                this.clearAllSnapshots(),
                this.nodes.forEach(nd);
                return
            }
            this.isUpdating || this.nodes.forEach(JS),
            this.isUpdating = !1,
            this.nodes.forEach(ek),
            this.nodes.forEach(QS),
            this.nodes.forEach(YS),
            this.clearAllSnapshots();
            const l = it.now();
            ue.delta = gt(0, 1e3 / 60, l - ue.timestamp),
            ue.timestamp = l,
            ue.isProcessing = !0,
            Ro.update.process(ue),
            Ro.preRender.process(ue),
            Ro.render.process(ue),
            ue.isProcessing = !1
        }
        didUpdate() {
            this.updateScheduled || (this.updateScheduled = !0,
            ou.read(this.scheduleUpdate))
        }
        clearAllSnapshots() {
            this.nodes.forEach(qS),
            this.sharedNodes.forEach(ik)
        }
        scheduleUpdateProjection() {
            this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0,
            U.preRender(this.updateProjection, !1, !0))
        }
        scheduleCheckAfterUnmount() {
            U.postRender( () => {
                this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed()
            }
            )
        }
        updateSnapshot() {
            this.snapshot || !this.instance || (this.snapshot = this.measure())
        }
        updateLayout() {
            if (!this.instance || (this.updateScroll(),
            !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
                return;
            if (this.resumeFrom && !this.resumeFrom.instance)
                for (let a = 0; a < this.path.length; a++)
                    this.path[a].updateScroll();
            const o = this.layout;
            this.layout = this.measure(!1),
            this.layoutCorrected = Z(),
            this.isLayoutDirty = !1,
            this.projectionDelta = void 0,
            this.notifyListeners("measure", this.layout.layoutBox);
            const {visualElement: l} = this.options;
            l && l.notify("LayoutMeasure", this.layout.layoutBox, o ? o.layoutBox : void 0)
        }
        updateScroll(o="measure") {
            let l = !!(this.options.layoutScroll && this.instance);
            if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === o && (l = !1),
            l) {
                const a = r(this.instance);
                this.scroll = {
                    animationId: this.root.animationId,
                    phase: o,
                    isRoot: a,
                    offset: n(this.instance),
                    wasRoot: this.scroll ? this.scroll.isRoot : a
                }
            }
        }
        resetTransform() {
            if (!i)
                return;
            const o = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout
              , l = this.projectionDelta && !sg(this.projectionDelta)
              , a = this.getTransformTemplate()
              , u = a ? a(this.latestValues, "") : void 0
              , c = u !== this.prevTransformTemplateValue;
            o && (l || Jt(this.latestValues) || c) && (i(this.instance, u),
            this.shouldResetTransform = !1,
            this.scheduleRender())
        }
        measure(o=!0) {
            const l = this.measurePageBox();
            let a = this.removeElementScroll(l);
            return o && (a = this.removeTransform(a)),
            ak(a),
            {
                animationId: this.root.animationId,
                measuredBox: l,
                layoutBox: a,
                latestValues: {},
                source: this.id
            }
        }
        measurePageBox() {
            var o;
            const {visualElement: l} = this.options;
            if (!l)
                return Z();
            const a = l.measureViewportBox();
            if (!(((o = this.scroll) === null || o === void 0 ? void 0 : o.wasRoot) || this.path.some(uk))) {
                const {scroll: c} = this.root;
                c && (Vn(a.x, c.offset.x),
                Vn(a.y, c.offset.y))
            }
            return a
        }
        removeElementScroll(o) {
            var l;
            const a = Z();
            if (ze(a, o),
            !((l = this.scroll) === null || l === void 0) && l.wasRoot)
                return a;
            for (let u = 0; u < this.path.length; u++) {
                const c = this.path[u]
                  , {scroll: f, options: d} = c;
                c !== this.root && f && d.layoutScroll && (f.wasRoot && ze(a, o),
                Vn(a.x, f.offset.x),
                Vn(a.y, f.offset.y))
            }
            return a
        }
        applyTransform(o, l=!1) {
            const a = Z();
            ze(a, o);
            for (let u = 0; u < this.path.length; u++) {
                const c = this.path[u];
                !l && c.options.layoutScroll && c.scroll && c !== c.root && _n(a, {
                    x: -c.scroll.offset.x,
                    y: -c.scroll.offset.y
                }),
                Jt(c.latestValues) && _n(a, c.latestValues)
            }
            return Jt(this.latestValues) && _n(a, this.latestValues),
            a
        }
        removeTransform(o) {
            const l = Z();
            ze(l, o);
            for (let a = 0; a < this.path.length; a++) {
                const u = this.path[a];
                if (!u.instance || !Jt(u.latestValues))
                    continue;
                ql(u.latestValues) && u.updateSnapshot();
                const c = Z()
                  , f = u.measurePageBox();
                ze(c, f),
                Yf(l, u.latestValues, u.snapshot ? u.snapshot.layoutBox : void 0, c)
            }
            return Jt(this.latestValues) && Yf(l, this.latestValues),
            l
        }
        setTargetDelta(o) {
            this.targetDelta = o,
            this.root.scheduleUpdateProjection(),
            this.isProjectionDirty = !0
        }
        setOptions(o) {
            this.options = {
                ...this.options,
                ...o,
                crossfade: o.crossfade !== void 0 ? o.crossfade : !0
            }
        }
        clearMeasurements() {
            this.scroll = void 0,
            this.layout = void 0,
            this.snapshot = void 0,
            this.prevTransformTemplateValue = void 0,
            this.targetDelta = void 0,
            this.target = void 0,
            this.isLayoutDirty = !1
        }
        forceRelativeParentToResolveTarget() {
            this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== ue.timestamp && this.relativeParent.resolveTargetDelta(!0)
        }
        resolveTargetDelta(o=!1) {
            var l;
            const a = this.getLead();
            this.isProjectionDirty || (this.isProjectionDirty = a.isProjectionDirty),
            this.isTransformDirty || (this.isTransformDirty = a.isTransformDirty),
            this.isSharedProjectionDirty || (this.isSharedProjectionDirty = a.isSharedProjectionDirty);
            const u = !!this.resumingFrom || this !== a;
            if (!(o || u && this.isSharedProjectionDirty || this.isProjectionDirty || !((l = this.parent) === null || l === void 0) && l.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
                return;
            const {layout: f, layoutId: d} = this.options;
            if (!(!this.layout || !(f || d))) {
                if (this.resolvedRelativeTargetAt = ue.timestamp,
                !this.targetDelta && !this.relativeTarget) {
                    const v = this.getClosestProjectingParent();
                    v && v.layout && this.animationProgress !== 1 ? (this.relativeParent = v,
                    this.forceRelativeParentToResolveTarget(),
                    this.relativeTarget = Z(),
                    this.relativeTargetOrigin = Z(),
                    Vr(this.relativeTargetOrigin, this.layout.layoutBox, v.layout.layoutBox),
                    ze(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0
                }
                if (!(!this.relativeTarget && !this.targetDelta)) {
                    if (this.target || (this.target = Z(),
                    this.targetWithTransforms = Z()),
                    this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(),
                    dS(this.target, this.relativeTarget, this.relativeParent.target)) : this.targetDelta ? (this.resumingFrom ? this.target = this.applyTransform(this.layout.layoutBox) : ze(this.target, this.layout.layoutBox),
                    Jm(this.target, this.targetDelta)) : ze(this.target, this.layout.layoutBox),
                    this.attemptToResolveRelativeTarget) {
                        this.attemptToResolveRelativeTarget = !1;
                        const v = this.getClosestProjectingParent();
                        v && !!v.resumingFrom == !!this.resumingFrom && !v.options.layoutScroll && v.target && this.animationProgress !== 1 ? (this.relativeParent = v,
                        this.forceRelativeParentToResolveTarget(),
                        this.relativeTarget = Z(),
                        this.relativeTargetOrigin = Z(),
                        Vr(this.relativeTargetOrigin, this.target, v.target),
                        ze(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0
                    }
                    Sr && en.resolvedTargetDeltas++
                }
            }
        }
        getClosestProjectingParent() {
            if (!(!this.parent || ql(this.parent.latestValues) || qm(this.parent.latestValues)))
                return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent()
        }
        isProjecting() {
            return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout)
        }
        calcProjection() {
            var o;
            const l = this.getLead()
              , a = !!this.resumingFrom || this !== l;
            let u = !0;
            if ((this.isProjectionDirty || !((o = this.parent) === null || o === void 0) && o.isProjectionDirty) && (u = !1),
            a && (this.isSharedProjectionDirty || this.isTransformDirty) && (u = !1),
            this.resolvedRelativeTargetAt === ue.timestamp && (u = !1),
            u)
                return;
            const {layout: c, layoutId: f} = this.options;
            if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation),
            this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0),
            !this.layout || !(c || f))
                return;
            ze(this.layoutCorrected, this.layout.layoutBox);
            const d = this.treeScale.x
              , v = this.treeScale.y;
            SS(this.layoutCorrected, this.treeScale, this.path, a),
            l.layout && !l.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (l.target = l.layout.layoutBox,
            l.targetWithTransforms = Z());
            const {target: y} = l;
            if (!y) {
                this.prevProjectionDelta && (this.createProjectionDeltas(),
                this.scheduleRender());
                return
            }
            !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (Kf(this.prevProjectionDelta.x, this.projectionDelta.x),
            Kf(this.prevProjectionDelta.y, this.projectionDelta.y)),
            Lr(this.projectionDelta, this.layoutCorrected, y, this.latestValues),
            (this.treeScale.x !== d || this.treeScale.y !== v || !ed(this.projectionDelta.x, this.prevProjectionDelta.x) || !ed(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0,
            this.scheduleRender(),
            this.notifyListeners("projectionUpdate", y)),
            Sr && en.recalculatedProjection++
        }
        hide() {
            this.isVisible = !1
        }
        show() {
            this.isVisible = !0
        }
        scheduleRender(o=!0) {
            var l;
            if ((l = this.options.visualElement) === null || l === void 0 || l.scheduleRender(),
            o) {
                const a = this.getStack();
                a && a.scheduleRender()
            }
            this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0)
        }
        createProjectionDeltas() {
            this.prevProjectionDelta = Ln(),
            this.projectionDelta = Ln(),
            this.projectionDeltaWithTransform = Ln()
        }
        setAnimationOrigin(o, l=!1) {
            const a = this.snapshot
              , u = a ? a.latestValues : {}
              , c = {
                ...this.latestValues
            }
              , f = Ln();
            (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0),
            this.attemptToResolveRelativeTarget = !l;
            const d = Z()
              , v = a ? a.source : void 0
              , y = this.layout ? this.layout.source : void 0
              , x = v !== y
              , S = this.getStack()
              , p = !S || S.members.length <= 1
              , h = !!(x && !p && this.options.crossfade === !0 && !this.path.some(ok));
            this.animationProgress = 0;
            let g;
            this.mixTargetDelta = w => {
                const k = w / 1e3;
                id(f.x, o.x, k),
                id(f.y, o.y, k),
                this.setTargetDelta(f),
                this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (Vr(d, this.layout.layoutBox, this.relativeParent.layout.layoutBox),
                sk(this.relativeTarget, this.relativeTargetOrigin, d, k),
                g && $S(this.relativeTarget, g) && (this.isProjectionDirty = !1),
                g || (g = Z()),
                ze(g, this.relativeTarget)),
                x && (this.animationValues = c,
                IS(c, u, this.latestValues, k, h, p)),
                this.root.scheduleUpdateProjection(),
                this.scheduleRender(),
                this.animationProgress = k
            }
            ,
            this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0)
        }
        startAnimation(o) {
            this.notifyListeners("animationStart"),
            this.currentAnimation && this.currentAnimation.stop(),
            this.resumingFrom && this.resumingFrom.currentAnimation && this.resumingFrom.currentAnimation.stop(),
            this.pendingAnimation && (Bt(this.pendingAnimation),
            this.pendingAnimation = void 0),
            this.pendingAnimation = U.update( () => {
                es.hasAnimatedSinceResize = !0,
                this.currentAnimation = RS(0, td, {
                    ...o,
                    onUpdate: l => {
                        this.mixTargetDelta(l),
                        o.onUpdate && o.onUpdate(l)
                    }
                    ,
                    onComplete: () => {
                        o.onComplete && o.onComplete(),
                        this.completeAnimation()
                    }
                }),
                this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation),
                this.pendingAnimation = void 0
            }
            )
        }
        completeAnimation() {
            this.resumingFrom && (this.resumingFrom.currentAnimation = void 0,
            this.resumingFrom.preserveOpacity = void 0);
            const o = this.getStack();
            o && o.exitAnimationComplete(),
            this.resumingFrom = this.currentAnimation = this.animationValues = void 0,
            this.notifyListeners("animationComplete")
        }
        finishAnimation() {
            this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(td),
            this.currentAnimation.stop()),
            this.completeAnimation()
        }
        applyTransformsToTarget() {
            const o = this.getLead();
            let {targetWithTransforms: l, target: a, layout: u, latestValues: c} = o;
            if (!(!l || !a || !u)) {
                if (this !== o && this.layout && u && ug(this.options.animationType, this.layout.layoutBox, u.layoutBox)) {
                    a = this.target || Z();
                    const f = Le(this.layout.layoutBox.x);
                    a.x.min = o.target.x.min,
                    a.x.max = a.x.min + f;
                    const d = Le(this.layout.layoutBox.y);
                    a.y.min = o.target.y.min,
                    a.y.max = a.y.min + d
                }
                ze(l, a),
                _n(l, c),
                Lr(this.projectionDeltaWithTransform, this.layoutCorrected, l, c)
            }
        }
        registerSharedNode(o, l) {
            this.sharedNodes.has(o) || this.sharedNodes.set(o, new WS),
            this.sharedNodes.get(o).add(l);
            const u = l.options.initialPromotionConfig;
            l.promote({
                transition: u ? u.transition : void 0,
                preserveFollowOpacity: u && u.shouldPreserveFollowOpacity ? u.shouldPreserveFollowOpacity(l) : void 0
            })
        }
        isLead() {
            const o = this.getStack();
            return o ? o.lead === this : !0
        }
        getLead() {
            var o;
            const {layoutId: l} = this.options;
            return l ? ((o = this.getStack()) === null || o === void 0 ? void 0 : o.lead) || this : this
        }
        getPrevLead() {
            var o;
            const {layoutId: l} = this.options;
            return l ? (o = this.getStack()) === null || o === void 0 ? void 0 : o.prevLead : void 0
        }
        getStack() {
            const {layoutId: o} = this.options;
            if (o)
                return this.root.sharedNodes.get(o)
        }
        promote({needsReset: o, transition: l, preserveFollowOpacity: a}={}) {
            const u = this.getStack();
            u && u.promote(this, a),
            o && (this.projectionDelta = void 0,
            this.needsReset = !0),
            l && this.setOptions({
                transition: l
            })
        }
        relegate() {
            const o = this.getStack();
            return o ? o.relegate(this) : !1
        }
        resetSkewAndRotation() {
            const {visualElement: o} = this.options;
            if (!o)
                return;
            let l = !1;
            const {latestValues: a} = o;
            if ((a.z || a.rotate || a.rotateX || a.rotateY || a.rotateZ || a.skewX || a.skewY) && (l = !0),
            !l)
                return;
            const u = {};
            a.z && Uo("z", o, u, this.animationValues);
            for (let c = 0; c < Bo.length; c++)
                Uo(`rotate${Bo[c]}`, o, u, this.animationValues),
                Uo(`skew${Bo[c]}`, o, u, this.animationValues);
            o.render();
            for (const c in u)
                o.setStaticValue(c, u[c]),
                this.animationValues && (this.animationValues[c] = u[c]);
            o.scheduleRender()
        }
        getProjectionStyles(o) {
            var l, a;
            if (!this.instance || this.isSVG)
                return;
            if (!this.isVisible)
                return KS;
            const u = {
                visibility: ""
            }
              , c = this.getTransformTemplate();
            if (this.needsReset)
                return this.needsReset = !1,
                u.opacity = "",
                u.pointerEvents = qi(o == null ? void 0 : o.pointerEvents) || "",
                u.transform = c ? c(this.latestValues, "") : "none",
                u;
            const f = this.getLead();
            if (!this.projectionDelta || !this.layout || !f.target) {
                const x = {};
                return this.options.layoutId && (x.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1,
                x.pointerEvents = qi(o == null ? void 0 : o.pointerEvents) || ""),
                this.hasProjected && !Jt(this.latestValues) && (x.transform = c ? c({}, "") : "none",
                this.hasProjected = !1),
                x
            }
            const d = f.animationValues || f.latestValues;
            this.applyTransformsToTarget(),
            u.transform = HS(this.projectionDeltaWithTransform, this.treeScale, d),
            c && (u.transform = c(d, u.transform));
            const {x: v, y} = this.projectionDelta;
            u.transformOrigin = `${v.origin * 100}% ${y.origin * 100}% 0`,
            f.animationValues ? u.opacity = f === this ? (a = (l = d.opacity) !== null && l !== void 0 ? l : this.latestValues.opacity) !== null && a !== void 0 ? a : 1 : this.preserveOpacity ? this.latestValues.opacity : d.opacityExit : u.opacity = f === this ? d.opacity !== void 0 ? d.opacity : "" : d.opacityExit !== void 0 ? d.opacityExit : 0;
            for (const x in js) {
                if (d[x] === void 0)
                    continue;
                const {correct: S, applyTo: p} = js[x]
                  , h = u.transform === "none" ? d[x] : S(d[x], f);
                if (p) {
                    const g = p.length;
                    for (let w = 0; w < g; w++)
                        u[p[w]] = h
                } else
                    u[x] = h
            }
            return this.options.layoutId && (u.pointerEvents = f === this ? qi(o == null ? void 0 : o.pointerEvents) || "" : "none"),
            u
        }
        clearSnapshot() {
            this.resumeFrom = this.snapshot = void 0
        }
        resetTree() {
            this.root.nodes.forEach(o => {
                var l;
                return (l = o.currentAnimation) === null || l === void 0 ? void 0 : l.stop()
            }
            ),
            this.root.nodes.forEach(nd),
            this.root.sharedNodes.clear()
        }
    }
}
function QS(e) {
    e.updateLayout()
}
function YS(e) {
    var t;
    const n = ((t = e.resumeFrom) === null || t === void 0 ? void 0 : t.snapshot) || e.snapshot;
    if (e.isLead() && e.layout && n && e.hasListeners("didUpdate")) {
        const {layoutBox: r, measuredBox: i} = e.layout
          , {animationType: s} = e.options
          , o = n.source !== e.layout.source;
        s === "size" ? Ie(f => {
            const d = o ? n.measuredBox[f] : n.layoutBox[f]
              , v = Le(d);
            d.min = r[f].min,
            d.max = d.min + v
        }
        ) : ug(s, n.layoutBox, r) && Ie(f => {
            const d = o ? n.measuredBox[f] : n.layoutBox[f]
              , v = Le(r[f]);
            d.max = d.min + v,
            e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = !0,
            e.relativeTarget[f].max = e.relativeTarget[f].min + v)
        }
        );
        const l = Ln();
        Lr(l, r, n.layoutBox);
        const a = Ln();
        o ? Lr(a, e.applyTransform(i, !0), n.measuredBox) : Lr(a, r, n.layoutBox);
        const u = !sg(l);
        let c = !1;
        if (!e.resumeFrom) {
            const f = e.getClosestProjectingParent();
            if (f && !f.resumeFrom) {
                const {snapshot: d, layout: v} = f;
                if (d && v) {
                    const y = Z();
                    Vr(y, n.layoutBox, d.layoutBox);
                    const x = Z();
                    Vr(x, r, v.layoutBox),
                    og(y, x) || (c = !0),
                    f.options.layoutRoot && (e.relativeTarget = x,
                    e.relativeTargetOrigin = y,
                    e.relativeParent = f)
                }
            }
        }
        e.notifyListeners("didUpdate", {
            layout: r,
            snapshot: n,
            delta: a,
            layoutDelta: l,
            hasLayoutChanged: u,
            hasRelativeTargetChanged: c
        })
    } else if (e.isLead()) {
        const {onExitComplete: r} = e.options;
        r && r()
    }
    e.options.transition = void 0
}
function XS(e) {
    Sr && en.totalNodes++,
    e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty),
    e.isSharedProjectionDirty || (e.isSharedProjectionDirty = !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty)),
    e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty))
}
function ZS(e) {
    e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1
}
function qS(e) {
    e.clearSnapshot()
}
function nd(e) {
    e.clearMeasurements()
}
function JS(e) {
    e.isLayoutDirty = !1
}
function ek(e) {
    const {visualElement: t} = e.options;
    t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"),
    e.resetTransform()
}
function rd(e) {
    e.finishAnimation(),
    e.targetDelta = e.relativeTarget = e.target = void 0,
    e.isProjectionDirty = !0
}
function tk(e) {
    e.resolveTargetDelta()
}
function nk(e) {
    e.calcProjection()
}
function rk(e) {
    e.resetSkewAndRotation()
}
function ik(e) {
    e.removeLeadSnapshot()
}
function id(e, t, n) {
    e.translate = H(t.translate, 0, n),
    e.scale = H(t.scale, 1, n),
    e.origin = t.origin,
    e.originPoint = t.originPoint
}
function sd(e, t, n, r) {
    e.min = H(t.min, n.min, r),
    e.max = H(t.max, n.max, r)
}
function sk(e, t, n, r) {
    sd(e.x, t.x, n.x, r),
    sd(e.y, t.y, n.y, r)
}
function ok(e) {
    return e.animationValues && e.animationValues.opacityExit !== void 0
}
const lk = {
    duration: .45,
    ease: [.4, 0, .1, 1]
}
  , od = e => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e)
  , ld = od("applewebkit/") && !od("chrome/") ? Math.round : Re;
function ad(e) {
    e.min = ld(e.min),
    e.max = ld(e.max)
}
function ak(e) {
    ad(e.x),
    ad(e.y)
}
function ug(e, t, n) {
    return e === "position" || e === "preserve-aspect" && !fS(Jf(t), Jf(n), .2)
}
function uk(e) {
    var t;
    return e !== e.root && ((t = e.scroll) === null || t === void 0 ? void 0 : t.wasRoot)
}
const ck = ag({
    attachResizeListener: (e, t) => ii(e, "resize", t),
    measureScroll: () => ({
        x: document.documentElement.scrollLeft || document.body.scrollLeft,
        y: document.documentElement.scrollTop || document.body.scrollTop
    }),
    checkIsScrollRoot: () => !0
})
  , bo = {
    current: void 0
}
  , cg = ag({
    measureScroll: e => ({
        x: e.scrollLeft,
        y: e.scrollTop
    }),
    defaultParent: () => {
        if (!bo.current) {
            const e = new ck({});
            e.mount(window),
            e.setOptions({
                layoutScroll: !0
            }),
            bo.current = e
        }
        return bo.current
    }
    ,
    resetTransform: (e, t) => {
        e.style.transform = t !== void 0 ? t : "none"
    }
    ,
    checkIsScrollRoot: e => window.getComputedStyle(e).position === "fixed"
})
  , fk = {
    pan: {
        Feature: jS
    },
    drag: {
        Feature: ES,
        ProjectionNode: cg,
        MeasureLayout: ng
    }
};
function ud(e, t, n) {
    const {props: r} = e;
    e.animationState && r.whileHover && e.animationState.setActive("whileHover", n === "Start");
    const i = "onHover" + n
      , s = r[i];
    s && U.postRender( () => s(t, gi(t)))
}
class dk extends Kt {
    mount() {
        const {current: t} = this.node;
        t && (this.unmount = f1(t, n => (ud(this.node, n, "Start"),
        r => ud(this.node, r, "End"))))
    }
    unmount() {}
}
class hk extends Kt {
    constructor() {
        super(...arguments),
        this.isActive = !1
    }
    onFocus() {
        let t = !1;
        try {
            t = this.node.current.matches(":focus-visible")
        } catch {
            t = !0
        }
        !t || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0),
        this.isActive = !0)
    }
    onBlur() {
        !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1),
        this.isActive = !1)
    }
    mount() {
        this.unmount = mi(ii(this.node.current, "focus", () => this.onFocus()), ii(this.node.current, "blur", () => this.onBlur()))
    }
    unmount() {}
}
function cd(e, t, n) {
    const {props: r} = e;
    e.animationState && r.whileTap && e.animationState.setActive("whileTap", n === "Start");
    const i = "onTap" + (n === "End" ? "" : n)
      , s = r[i];
    s && U.postRender( () => s(t, gi(t)))
}
class pk extends Kt {
    mount() {
        const {current: t} = this.node;
        t && (this.unmount = m1(t, n => (cd(this.node, n, "Start"),
        (r, {success: i}) => cd(this.node, r, i ? "End" : "Cancel")), {
            useGlobalTarget: this.node.props.globalTapTarget
        }))
    }
    unmount() {}
}
const ea = new WeakMap
  , $o = new WeakMap
  , mk = e => {
    const t = ea.get(e.target);
    t && t(e)
}
  , gk = e => {
    e.forEach(mk)
}
;
function vk({root: e, ...t}) {
    const n = e || document;
    $o.has(n) || $o.set(n, {});
    const r = $o.get(n)
      , i = JSON.stringify(t);
    return r[i] || (r[i] = new IntersectionObserver(gk,{
        root: e,
        ...t
    })),
    r[i]
}
function yk(e, t, n) {
    const r = vk(t);
    return ea.set(e, n),
    r.observe(e),
    () => {
        ea.delete(e),
        r.unobserve(e)
    }
}
const xk = {
    some: 0,
    all: 1
};
class wk extends Kt {
    constructor() {
        super(...arguments),
        this.hasEnteredView = !1,
        this.isInView = !1
    }
    startObserver() {
        this.unmount();
        const {viewport: t={}} = this.node.getProps()
          , {root: n, margin: r, amount: i="some", once: s} = t
          , o = {
            root: n ? n.current : void 0,
            rootMargin: r,
            threshold: typeof i == "number" ? i : xk[i]
        }
          , l = a => {
            const {isIntersecting: u} = a;
            if (this.isInView === u || (this.isInView = u,
            s && !u && this.hasEnteredView))
                return;
            u && (this.hasEnteredView = !0),
            this.node.animationState && this.node.animationState.setActive("whileInView", u);
            const {onViewportEnter: c, onViewportLeave: f} = this.node.getProps()
              , d = u ? c : f;
            d && d(a)
        }
        ;
        return yk(this.node.current, o, l)
    }
    mount() {
        this.startObserver()
    }
    update() {
        if (typeof IntersectionObserver > "u")
            return;
        const {props: t, prevProps: n} = this.node;
        ["amount", "margin", "root"].some(Sk(t, n)) && this.startObserver()
    }
    unmount() {}
}
function Sk({viewport: e={}}, {viewport: t={}}={}) {
    return n => e[n] !== t[n]
}
const kk = {
    inView: {
        Feature: wk
    },
    tap: {
        Feature: pk
    },
    focus: {
        Feature: hk
    },
    hover: {
        Feature: dk
    }
}
  , Pk = {
    layout: {
        ProjectionNode: cg,
        MeasureLayout: ng
    }
}
  , ta = {
    current: null
}
  , fg = {
    current: !1
};
function Ck() {
    if (fg.current = !0,
    !!tu)
        if (window.matchMedia) {
            const e = window.matchMedia("(prefers-reduced-motion)")
              , t = () => ta.current = e.matches;
            e.addListener(t),
            t()
        } else
            ta.current = !1
}
const Tk = [...zm, pe, Ut]
  , Ek = e => Tk.find(_m(e))
  , fd = new WeakMap;
function jk(e, t, n) {
    for (const r in t) {
        const i = t[r]
          , s = n[r];
        if (ge(i))
            e.addValue(r, i);
        else if (ge(s))
            e.addValue(r, ni(i, {
                owner: e
            }));
        else if (s !== i)
            if (e.hasValue(r)) {
                const o = e.getValue(r);
                o.liveStyle === !0 ? o.jump(i) : o.hasAnimated || o.set(i)
            } else {
                const o = e.getStaticValue(r);
                e.addValue(r, ni(o !== void 0 ? o : i, {
                    owner: e
                }))
            }
    }
    for (const r in n)
        t[r] === void 0 && e.removeValue(r);
    return t
}
const dd = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"];
class Nk {
    scrapeMotionValuesFromProps(t, n, r) {
        return {}
    }
    constructor({parent: t, props: n, presenceContext: r, reducedMotionConfig: i, blockInitialAnimation: s, visualState: o}, l={}) {
        this.current = null,
        this.children = new Set,
        this.isVariantNode = !1,
        this.isControllingVariants = !1,
        this.shouldReduceMotion = null,
        this.values = new Map,
        this.KeyframeResolver = Nu,
        this.features = {},
        this.valueSubscriptions = new Map,
        this.prevMotionValues = {},
        this.events = {},
        this.propEventSubscriptions = {},
        this.notifyUpdate = () => this.notify("Update", this.latestValues),
        this.render = () => {
            this.current && (this.triggerBuild(),
            this.renderInstance(this.current, this.renderState, this.props.style, this.projection))
        }
        ,
        this.renderScheduledAt = 0,
        this.scheduleRender = () => {
            const v = it.now();
            this.renderScheduledAt < v && (this.renderScheduledAt = v,
            U.render(this.render, !1, !0))
        }
        ;
        const {latestValues: a, renderState: u, onUpdate: c} = o;
        this.onUpdate = c,
        this.latestValues = a,
        this.baseTarget = {
            ...a
        },
        this.initialValues = n.initial ? {
            ...a
        } : {},
        this.renderState = u,
        this.parent = t,
        this.props = n,
        this.presenceContext = r,
        this.depth = t ? t.depth + 1 : 0,
        this.reducedMotionConfig = i,
        this.options = l,
        this.blockInitialAnimation = !!s,
        this.isControllingVariants = Js(n),
        this.isVariantNode = Wp(n),
        this.isVariantNode && (this.variantChildren = new Set),
        this.manuallyAnimateOnMount = !!(t && t.current);
        const {willChange: f, ...d} = this.scrapeMotionValuesFromProps(n, {}, this);
        for (const v in d) {
            const y = d[v];
            a[v] !== void 0 && ge(y) && y.set(a[v], !1)
        }
    }
    mount(t) {
        this.current = t,
        fd.set(t, this),
        this.projection && !this.projection.instance && this.projection.mount(t),
        this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)),
        this.values.forEach( (n, r) => this.bindToMotionValue(r, n)),
        fg.current || Ck(),
        this.shouldReduceMotion = this.reducedMotionConfig === "never" ? !1 : this.reducedMotionConfig === "always" ? !0 : ta.current,
        this.parent && this.parent.children.add(this),
        this.update(this.props, this.presenceContext)
    }
    unmount() {
        fd.delete(this.current),
        this.projection && this.projection.unmount(),
        Bt(this.notifyUpdate),
        Bt(this.render),
        this.valueSubscriptions.forEach(t => t()),
        this.valueSubscriptions.clear(),
        this.removeFromVariantTree && this.removeFromVariantTree(),
        this.parent && this.parent.children.delete(this);
        for (const t in this.events)
            this.events[t].clear();
        for (const t in this.features) {
            const n = this.features[t];
            n && (n.unmount(),
            n.isMounted = !1)
        }
        this.current = null
    }
    bindToMotionValue(t, n) {
        this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)();
        const r = vn.has(t)
          , i = n.on("change", l => {
            this.latestValues[t] = l,
            this.props.onUpdate && U.preRender(this.notifyUpdate),
            r && this.projection && (this.projection.isTransformDirty = !0)
        }
        )
          , s = n.on("renderRequest", this.scheduleRender);
        let o;
        window.MotionCheckAppearSync && (o = window.MotionCheckAppearSync(this, t, n)),
        this.valueSubscriptions.set(t, () => {
            i(),
            s(),
            o && o(),
            n.owner && n.stop()
        }
        )
    }
    sortNodePosition(t) {
        return !this.current || !this.sortInstanceNodePosition || this.type !== t.type ? 0 : this.sortInstanceNodePosition(this.current, t.current)
    }
    updateFeatures() {
        let t = "animation";
        for (t in Xn) {
            const n = Xn[t];
            if (!n)
                continue;
            const {isEnabled: r, Feature: i} = n;
            if (!this.features[t] && i && r(this.props) && (this.features[t] = new i(this)),
            this.features[t]) {
                const s = this.features[t];
                s.isMounted ? s.update() : (s.mount(),
                s.isMounted = !0)
            }
        }
    }
    triggerBuild() {
        this.build(this.renderState, this.latestValues, this.props)
    }
    measureViewportBox() {
        return this.current ? this.measureInstanceViewportBox(this.current, this.props) : Z()
    }
    getStaticValue(t) {
        return this.latestValues[t]
    }
    setStaticValue(t, n) {
        this.latestValues[t] = n
    }
    update(t, n) {
        (t.transformTemplate || this.props.transformTemplate) && this.scheduleRender(),
        this.prevProps = this.props,
        this.props = t,
        this.prevPresenceContext = this.presenceContext,
        this.presenceContext = n;
        for (let r = 0; r < dd.length; r++) {
            const i = dd[r];
            this.propEventSubscriptions[i] && (this.propEventSubscriptions[i](),
            delete this.propEventSubscriptions[i]);
            const s = "on" + i
              , o = t[s];
            o && (this.propEventSubscriptions[i] = this.on(i, o))
        }
        this.prevMotionValues = jk(this, this.scrapeMotionValuesFromProps(t, this.prevProps, this), this.prevMotionValues),
        this.handleChildMotionValue && this.handleChildMotionValue(),
        this.onUpdate && this.onUpdate(this)
    }
    getProps() {
        return this.props
    }
    getVariant(t) {
        return this.props.variants ? this.props.variants[t] : void 0
    }
    getDefaultTransition() {
        return this.props.transition
    }
    getTransformPagePoint() {
        return this.props.transformPagePoint
    }
    getClosestVariantNode() {
        return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0
    }
    addVariantChild(t) {
        const n = this.getClosestVariantNode();
        if (n)
            return n.variantChildren && n.variantChildren.add(t),
            () => n.variantChildren.delete(t)
    }
    addValue(t, n) {
        const r = this.values.get(t);
        n !== r && (r && this.removeValue(t),
        this.bindToMotionValue(t, n),
        this.values.set(t, n),
        this.latestValues[t] = n.get())
    }
    removeValue(t) {
        this.values.delete(t);
        const n = this.valueSubscriptions.get(t);
        n && (n(),
        this.valueSubscriptions.delete(t)),
        delete this.latestValues[t],
        this.removeValueFromRenderState(t, this.renderState)
    }
    hasValue(t) {
        return this.values.has(t)
    }
    getValue(t, n) {
        if (this.props.values && this.props.values[t])
            return this.props.values[t];
        let r = this.values.get(t);
        return r === void 0 && n !== void 0 && (r = ni(n === null ? void 0 : n, {
            owner: this
        }),
        this.addValue(t, r)),
        r
    }
    readValue(t, n) {
        var r;
        let i = this.latestValues[t] !== void 0 || !this.current ? this.latestValues[t] : (r = this.getBaseTargetFromProps(this.props, t)) !== null && r !== void 0 ? r : this.readValueFromInstance(this.current, t, this.options);
        return i != null && (typeof i == "string" && (Lm(i) || Cm(i)) ? i = parseFloat(i) : !Ek(i) && Ut.test(n) && (i = Am(t, n)),
        this.setBaseTarget(t, ge(i) ? i.get() : i)),
        ge(i) ? i.get() : i
    }
    setBaseTarget(t, n) {
        this.baseTarget[t] = n
    }
    getBaseTarget(t) {
        var n;
        const {initial: r} = this.props;
        let i;
        if (typeof r == "string" || typeof r == "object") {
            const o = au(this.props, r, (n = this.presenceContext) === null || n === void 0 ? void 0 : n.custom);
            o && (i = o[t])
        }
        if (r && i !== void 0)
            return i;
        const s = this.getBaseTargetFromProps(this.props, t);
        return s !== void 0 && !ge(s) ? s : this.initialValues[t] !== void 0 && i === void 0 ? void 0 : this.baseTarget[t]
    }
    on(t, n) {
        return this.events[t] || (this.events[t] = new ku),
        this.events[t].add(n)
    }
    notify(t, ...n) {
        this.events[t] && this.events[t].notify(...n)
    }
}
class dg extends Nk {
    constructor() {
        super(...arguments),
        this.KeyframeResolver = Im
    }
    sortInstanceNodePosition(t, n) {
        return t.compareDocumentPosition(n) & 2 ? 1 : -1
    }
    getBaseTargetFromProps(t, n) {
        return t.style ? t.style[n] : void 0
    }
    removeValueFromRenderState(t, {vars: n, style: r}) {
        delete n[t],
        delete r[t]
    }
    handleChildMotionValue() {
        this.childSubscription && (this.childSubscription(),
        delete this.childSubscription);
        const {children: t} = this.props;
        ge(t) && (this.childSubscription = t.on("change", n => {
            this.current && (this.current.textContent = `${n}`)
        }
        ))
    }
}
function Dk(e) {
    return window.getComputedStyle(e)
}
class Ak extends dg {
    constructor() {
        super(...arguments),
        this.type = "html",
        this.renderInstance = Jp
    }
    readValueFromInstance(t, n) {
        if (vn.has(n)) {
            const r = ju(n);
            return r && r.default || 0
        } else {
            const r = Dk(t)
              , i = (Xp(n) ? r.getPropertyValue(n) : r[n]) || 0;
            return typeof i == "string" ? i.trim() : i
        }
    }
    measureInstanceViewportBox(t, {transformPagePoint: n}) {
        return eg(t, n)
    }
    build(t, n, r) {
        fu(t, n, r.transformTemplate)
    }
    scrapeMotionValuesFromProps(t, n, r) {
        return mu(t, n, r)
    }
}
class Rk extends dg {
    constructor() {
        super(...arguments),
        this.type = "svg",
        this.isSVGTag = !1,
        this.measureInstanceViewportBox = Z
    }
    getBaseTargetFromProps(t, n) {
        return t[n]
    }
    readValueFromInstance(t, n) {
        if (vn.has(n)) {
            const r = ju(n);
            return r && r.default || 0
        }
        return n = em.has(n) ? n : su(n),
        t.getAttribute(n)
    }
    scrapeMotionValuesFromProps(t, n, r) {
        return rm(t, n, r)
    }
    build(t, n, r) {
        du(t, n, this.isSVGTag, r.transformTemplate)
    }
    renderInstance(t, n, r, i) {
        tm(t, n, r, i)
    }
    mount(t) {
        this.isSVGTag = pu(t.tagName),
        super.mount(t)
    }
}
const Mk = (e, t) => lu(e) ? new Rk(t) : new Ak(t,{
    allowProjection: e !== P.Fragment
})
  , Lk = i1({
    ...nS,
    ...kk,
    ...fk,
    ...Pk
}, Mk)
  , $ = xx(Lk)
  , si = "/assets/hero-shining-B7SUotDb.jpg"
  , Vk = () => m.jsxs("section", {
    id: "hero",
    className: "relative pt-32 pb-20 px-6 min-h-screen flex flex-col items-center justify-center overflow-hidden",
    children: [m.jsxs("div", {
        className: "absolute inset-0 z-0",
        children: [m.jsx("img", {
            src: si,
            alt: "Shining 3D Hero",
            className: "w-full h-full object-cover opacity-80"
        }), m.jsx("div", {
            className: "absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/40 to-transparent"
        }), m.jsx("div", {
            className: "absolute inset-0 bg-gradient-to-b from-slate-950/40 via-transparent to-slate-50"
        }), m.jsx("div", {
            className: "absolute top-1/4 left-10 w-96 h-96 bg-clinical-500/20 rounded-full blur-[100px] animate-pulse"
        }), m.jsx("div", {
            className: "absolute bottom-1/4 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px] animate-pulse",
            style: {
                animationDelay: "2s"
            }
        })]
    }), m.jsxs($.div, {
        initial: {
            opacity: 0,
            x: -30
        },
        animate: {
            opacity: 1,
            x: 0
        },
        transition: {
            duration: 1,
            ease: "easeOut"
        },
        className: "relative z-10 text-left w-full max-w-7xl mx-auto",
        children: [m.jsxs($.div, {
            initial: {
                opacity: 0
            },
            animate: {
                opacity: 1
            },
            transition: {
                delay: .5
            },
            className: "inline-flex items-center gap-3 px-4 py-2 mb-8 text-sm font-semibold tracking-wide text-white uppercase bg-white/10 backdrop-blur-md rounded-full border border-white/20",
            children: [m.jsx("div", {
                className: "w-2 h-2 rounded-full bg-clinical-400 animate-ping"
            }), "Dijital Diş Hekimliğinde Devrim"]
        }), m.jsxs("h1", {
            className: "text-6xl md:text-8xl font-black text-white mb-8 leading-[1] tracking-tight",
            children: ["Shining 3D Dental: ", m.jsx("br", {}), m.jsx("span", {
                className: "text-transparent bg-clip-text bg-gradient-to-r from-clinical-400 to-blue-300",
                children: "Dijital Geleceğin Mimarı"
            })]
        }), m.jsx("p", {
            className: "text-xl md:text-2xl text-slate-200 mb-12 max-w-3xl leading-relaxed font-light",
            children: "Idealdent'in 20 yılı aşkın tecrübesiyle, Shining 3D'nin yüksek hassasiyetli tarama ve baskı çözümlerini keşfedin. Klinik mükemmellik ve teknolojik inovasyon bir arada."
        }), m.jsxs("div", {
            className: "flex flex-col sm:flex-row gap-6",
            children: [m.jsxs("a", {
                href: "https://wa.me/c/905309388788",
                target: "_blank",
                rel: "noopener noreferrer",
                className: "bg-clinical-600 text-white px-10 py-5 rounded-2xl text-xl font-bold hover:bg-clinical-500 transition-all shadow-2xl shadow-clinical-950/20 flex items-center justify-center gap-3 group",
                children: [m.jsx(Xs, {
                    size: 28
                }), "WhatsApp Kataloğu", m.jsx($.span, {
                    animate: {
                        x: [0, 5, 0]
                    },
                    transition: {
                        repeat: 1 / 0,
                        duration: 1.5
                    },
                    children: "→"
                })]
            }), m.jsxs(It, {
                to: "/urunler",
                className: "bg-white/10 text-white backdrop-blur-md border border-white/20 px-10 py-5 rounded-2xl text-xl font-bold hover:bg-white/20 transition-all flex items-center justify-center gap-3",
                children: [m.jsx(ex, {
                    size: 24,
                    fill: "currentColor"
                }), "Kataloğu Keşfet"]
            })]
        })]
    }), m.jsxs($.div, {
        initial: {
            opacity: 0
        },
        animate: {
            opacity: 1
        },
        transition: {
            delay: 1.5
        },
        className: "absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2",
        children: [m.jsx("span", {
            className: "text-white/50 text-sm font-medium tracking-widest uppercase",
            children: "Keşfet"
        }), m.jsx($.div, {
            animate: {
                y: [0, 10, 0]
            },
            transition: {
                repeat: 1 / 0,
                duration: 2
            },
            children: m.jsx(Z0, {
                className: "text-white w-8 h-8 opacity-50"
            })
        })]
    })]
})
  , _k = ({id: e, image: t, title: n, description: r, delay: i}) => m.jsxs($.div, {
    initial: {
        opacity: 0,
        y: 20
    },
    whileInView: {
        opacity: 1,
        y: 0
    },
    viewport: {
        once: !0
    },
    transition: {
        duration: .5,
        delay: i
    },
    className: "p-8 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-xl hover:shadow-clinical-100/50 transition-all group flex flex-col items-center text-center",
    children: [m.jsx("div", {
        className: "w-full aspect-square bg-clinical-50/50 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-105 transition-transform duration-500 overflow-hidden p-4",
        children: m.jsx("img", {
            src: t,
            alt: n,
            className: "w-full h-full object-contain drop-shadow-2xl"
        })
    }), m.jsx("h3", {
        className: "text-2xl font-bold text-slate-900 mb-4",
        children: n
    }), m.jsx("p", {
        className: "text-slate-600 leading-relaxed text-sm mb-6",
        children: r
    }), m.jsx(It, {
        to: `/urun/${e}`,
        className: "mt-auto text-clinical-600 font-bold hover:text-clinical-700 underline-offset-4 hover:underline transition-colors",
        children: "Detayları Görüntüle"
    })]
})
  , zk = "/assets/aoralscan-3-BPCwlnM1.jpg"
  , Ik = "/assets/aoralscan-3-wireless-BWz2rtq9.jpg"
  , hg = "/assets/elite-C-qq0hph.jpg"
  , Ok = "/assets/elite-wireless-gold-BMIZ0IXj.png"
  , Fk = "/assets/elf-CqxWWjC1.png"
  , Bk = "/assets/metismile-mr-DqhS0Z3x.png"
  , Uk = "/assets/accufab-cel-nMEDjyAR.png"
  , bk = "/assets/accufab-f1-GfgbTlat.png"
  , $k = "/assets/fabcure-2-CZXiLlKd.jpg"
  , Wk = "/assets/fabcure-n2-Dit6B2Dw.png"
  , Hk = "/assets/fabwash-DoMD9luL.jpg"
  , Kk = "/assets/lync-CFUJGDHs.jpg"
  , Gk = "/assets/e-motion-p4arxJtR.jpg"
  , Mu = [{
    id: "aoralscan-3",
    category: "Ağız İçi Tarayıcılar",
    title: "Aoralscan 3",
    image: zk,
    description: "Hızlı, hassas ve ekonomik ağız içi tarama çözümü. Klinik iş akışınızı dijitalleştirmenin en kolay yolu."
}, {
    id: "aoralscan-3-wireless",
    category: "Ağız İçi Tarayıcılar",
    title: "Aoralscan 3 Wireless",
    image: Ik,
    description: "Kablo kısıtlaması olmadan özgürce tarama yapın. Aynı hız ve hassasiyet, maksimum hareket kabiliyeti."
}, {
    id: "elite",
    category: "Ağız İçi Tarayıcılar",
    title: "Aoralscan Elite",
    image: hg,
    description: "IPG teknolojisi ile donatılmış, fotogrametri hassasiyetinde ölçü alabilen dünyanın ilk ağız içi tarayıcısı."
}, {
    id: "elite-wireless-gold",
    category: "Ağız İçi Tarayıcılar",
    title: "Elite Wireless Gold",
    image: Ok,
    description: "Kablosuz özgürlük ve Elite serisinin üstün hassasiyeti bir arada. Altın standartlarda dijital ölçü."
}, {
    id: "elf",
    category: "Ağız İçi Tarayıcılar",
    title: "Aoralscan Elf",
    image: Fk,
    description: "Kompakt, hafif ve ergonomik tasarım. Genç hekimler ve mobil klinikler için ideal dijital asistan."
}, {
    id: "metismile-mr",
    category: "Yüz Tarayıcı",
    title: "MetiSmile-MR",
    image: Bk,
    description: "Dijital teşhis ve tedavi planlaması için yüksek çözünürlüklü 3D yüz tarayıcı. Saniyeler içinde tam yüz dijitalizasyonu."
}, {
    id: "accufab-cel",
    category: "ChairSide",
    title: "AccuFab-CEL",
    image: Uk,
    description: "Yüksek hızlı ve hassas 3D yazıcı ile klinik içi üretimde yeni standart. Rakipsiz yüzey kalitesi ve detay."
}, {
    id: "accufab-f1",
    category: "ChairSide",
    title: "AccuFab-F1",
    image: bk,
    description: "Güvenilir ve çok yönlü dental 3D yazıcı. Geniş malzeme desteği ile tüm dental endikasyonlar için uygun."
}, {
    id: "fabcure-2",
    category: "ChairSide",
    title: "FabCure 2",
    image: $k,
    description: "Güçlü ışık yoğunluğu ve homojen kürleme ile maksimum malzeme performansı sağlayan sertleştirme ünitesi."
}, {
    id: "fabcure-n2",
    category: "ChairSide",
    title: "FabCure N2",
    image: Wk,
    description: "Geniş iç hacim ve akıllı kontrol sistemine sahip profesyonel dental kürleme cihazı."
}, {
    id: "fabwash",
    category: "ChairSide",
    title: "FabWash",
    image: Hk,
    description: "Tam otomatik yıkama ünitesi. 3D baskı sonrası temizlik sürecini standartlaştırır ve kolaylaştırır."
}, {
    id: "lync",
    category: "ChairSide",
    title: "Lync",
    image: Kk,
    description: "Klinik ve laboratuvar arası iletişimi ve veri yönetimini optimize eden bulut tabanlı dental platform çözümü."
}, {
    id: "e-motion",
    category: "ChairSide",
    title: "E-Motion",
    image: Gk,
    description: "Klinik içi üretim için kompakt ve verimli dental işleme ünitesi. Hassas restorasyonlar için ideal."
}]
  , Qk = () => {
    const e = ["elite", "metismile-mr", "accufab-f1", "fabcure-n2", "fabwash"]
      , t = Mu.filter(n => e.includes(n.id));
    return m.jsxs(m.Fragment, {
        children: [m.jsx(Vk, {}), m.jsxs("section", {
            id: "ecosystem",
            className: "py-32 px-6 bg-slate-950 text-white overflow-hidden relative",
            children: [m.jsxs("div", {
                className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-20 pointer-events-none",
                children: [m.jsx("div", {
                    className: "absolute top-1/4 left-1/4 w-96 h-96 bg-clinical-500 rounded-full blur-[150px]"
                }), m.jsx("div", {
                    className: "absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500 rounded-full blur-[150px]"
                })]
            }), m.jsxs("div", {
                className: "max-w-7xl mx-auto relative z-10",
                children: [m.jsxs("div", {
                    className: "text-center mb-24",
                    children: [m.jsx($.span, {
                        initial: {
                            opacity: 0
                        },
                        whileInView: {
                            opacity: 1
                        },
                        viewport: {
                            once: !0
                        },
                        className: "text-clinical-400 font-bold tracking-[0.2em] uppercase text-sm mb-4 block",
                        children: "Uçtan Uca Dijital Çözüm"
                    }), m.jsx($.h2, {
                        initial: {
                            opacity: 0,
                            y: 20
                        },
                        whileInView: {
                            opacity: 1,
                            y: 0
                        },
                        viewport: {
                            once: !0
                        },
                        className: "text-5xl md:text-6xl font-black mb-8",
                        children: "İdeal Ekosistem Çalışıyor"
                    }), m.jsx("div", {
                        className: "h-1.5 w-32 bg-gradient-to-r from-clinical-600 to-blue-400 mx-auto rounded-full"
                    }), m.jsx("p", {
                        className: "mt-10 text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed",
                        children: "Tarama, tasarım ve üretim süreçlerini tek bir çatı altında birleştiren, birbiriyle tam uyumlu Shining 3D ekosistemiyle kliniğinizi geleceğe hazırlayın."
                    })]
                }), m.jsxs("div", {
                    className: "relative",
                    children: [m.jsx("div", {
                        className: "hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-clinical-500/0 via-clinical-500/50 to-clinical-500/0 -translate-y-1/2"
                    }), m.jsx("div", {
                        className: "grid md:grid-cols-2 lg:grid-cols-5 gap-8 relative z-10",
                        children: t.map( (n, r) => m.jsx($.div, {
                            initial: {
                                opacity: 0,
                                y: 30
                            },
                            whileInView: {
                                opacity: 1,
                                y: 0
                            },
                            viewport: {
                                once: !0
                            },
                            transition: {
                                delay: r * .15
                            },
                            className: "group",
                            children: m.jsxs("div", {
                                className: "bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-[2.5rem] hover:bg-white/10 transition-all duration-500 hover:-translate-y-4 h-full flex flex-col items-center text-center",
                                children: [m.jsx("div", {
                                    className: "w-12 h-12 bg-clinical-500 rounded-full flex items-center justify-center mb-8 font-black text-xl shadow-lg shadow-clinical-500/20",
                                    children: r + 1
                                }), m.jsxs("div", {
                                    className: "aspect-square w-full mb-8 relative",
                                    children: [m.jsx("div", {
                                        className: "absolute inset-0 bg-clinical-500/10 rounded-full blur-2xl group-hover:bg-clinical-500/20 transition-colors"
                                    }), m.jsx("img", {
                                        src: n.image,
                                        alt: n.title,
                                        className: "w-full h-full object-contain relative z-10 drop-shadow-2xl transition-transform duration-500 group-hover:scale-110"
                                    })]
                                }), m.jsx("h3", {
                                    className: "text-2xl font-bold mb-4",
                                    children: n.title
                                }), m.jsx("p", {
                                    className: "text-slate-400 text-sm leading-relaxed mb-8 flex-grow",
                                    children: n.description
                                }), m.jsxs(It, {
                                    to: `/urun/${n.id}`,
                                    className: "inline-flex items-center gap-2 text-clinical-400 font-bold hover:text-white transition-colors group/link",
                                    children: ["Detaylar ", m.jsx(X0, {
                                        size: 16,
                                        className: "group-hover/link:translate-x-1 transition-transform"
                                    })]
                                })]
                            })
                        }, n.id))
                    })]
                })]
            })]
        }), m.jsx("section", {
            id: "testimonials",
            className: "py-32 px-6 bg-slate-50 border-y border-slate-100",
            children: m.jsxs("div", {
                className: "max-w-7xl mx-auto",
                children: [m.jsxs("div", {
                    className: "text-center mb-20",
                    children: [m.jsx("h2", {
                        className: "text-4xl font-bold text-slate-900 mb-6",
                        children: "Uzman Görüşleri"
                    }), m.jsx("div", {
                        className: "h-1 w-20 bg-clinical-600 mx-auto rounded-full"
                    })]
                }), m.jsx("div", {
                    className: "grid md:grid-cols-3 gap-8",
                    children: [{
                        name: "Dr. Orkun Demir",
                        title: "Diş Hekimi",
                        quote: "Aoralscan Elite ile yakaladığımız pasif uyum, klinik başarımızı bir üst seviyeye taşıdı."
                    }, {
                        name: "Prof. Dr. Hakan Özyuacı",
                        title: "Protez Uzmanı",
                        quote: "İmplant üstü ölçü doğruluğunda Shining 3D teknolojisi tartışmasız en güvenilir çözüm."
                    }, {
                        name: "Dr. Önder Özdenkaya",
                        title: "Diş Hekimi",
                        quote: "Scan-Design-Print iş akışı sayesinde hızlı ve tutarlı sonuçlar alıyoruz, hastalarımız çok memnun."
                    }].map( (n, r) => m.jsxs($.div, {
                        initial: {
                            opacity: 0,
                            scale: .95
                        },
                        whileInView: {
                            opacity: 1,
                            scale: 1
                        },
                        viewport: {
                            once: !0
                        },
                        transition: {
                            duration: .5,
                            delay: r * .1
                        },
                        className: "p-8 bg-white border border-slate-200 rounded-3xl relative",
                        children: [m.jsx("div", {
                            className: "mb-6 text-clinical-600",
                            children: m.jsx(Xs, {
                                size: 32,
                                fill: "currentColor",
                                className: "opacity-10"
                            })
                        }), m.jsxs("p", {
                            className: "text-slate-700 italic mb-8 text-lg leading-relaxed",
                            children: ['"', n.quote, '"']
                        }), m.jsxs("div", {
                            className: "flex items-center gap-4",
                            children: [m.jsx("div", {
                                className: "w-12 h-12 bg-clinical-200 rounded-full flex items-center justify-center",
                                children: m.jsx(rx, {
                                    className: "text-clinical-700 w-6 h-6"
                                })
                            }), m.jsxs("div", {
                                children: [m.jsx("h4", {
                                    className: "font-bold text-slate-900",
                                    children: n.name
                                }), m.jsx("p", {
                                    className: "text-sm text-slate-500 font-medium",
                                    children: n.title
                                })]
                            })]
                        })]
                    }, r))
                })]
            })
        }), m.jsxs("section", {
            id: "about-home",
            className: "py-32 px-6 bg-white overflow-hidden relative",
            children: [m.jsx("div", {
                className: "absolute top-0 right-0 w-1/3 h-full opacity-[0.03] pointer-events-none",
                children: m.jsx("img", {
                    src: si,
                    alt: "Brand BG",
                    className: "w-full h-full object-cover"
                })
            }), m.jsxs("div", {
                className: "max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-20",
                children: [m.jsx($.div, {
                    initial: {
                        opacity: 0,
                        x: -50
                    },
                    whileInView: {
                        opacity: 1,
                        x: 0
                    },
                    viewport: {
                        once: !0
                    },
                    transition: {
                        duration: .8
                    },
                    className: "flex-1",
                    children: m.jsxs("div", {
                        className: "relative",
                        children: [m.jsx("div", {
                            className: "absolute -inset-8 bg-gradient-to-tr from-clinical-100 to-transparent rounded-3xl blur-2xl opacity-50"
                        }), m.jsx("div", {
                            className: "relative bg-white p-8 rounded-[3rem] border border-slate-200 shadow-2xl overflow-hidden group",
                            children: m.jsx("img", {
                                src: si,
                                alt: "Idealdent Branding",
                                className: "w-full h-full object-cover rounded-2xl transform group-hover:scale-105 transition-transform duration-1000"
                            })
                        })]
                    })
                }), m.jsxs($.div, {
                    initial: {
                        opacity: 0,
                        x: 50
                    },
                    whileInView: {
                        opacity: 1,
                        x: 0
                    },
                    viewport: {
                        once: !0
                    },
                    transition: {
                        duration: .8
                    },
                    className: "flex-1",
                    children: [m.jsx("span", {
                        className: "text-clinical-600 font-bold tracking-widest uppercase text-sm mb-4 block",
                        children: "Gelecek Burada"
                    }), m.jsx("h2", {
                        className: "text-5xl font-black text-slate-900 mb-8 leading-tight",
                        children: "Idealdent ile Dijital Dönüşüm"
                    }), m.jsx("p", {
                        className: "text-xl text-slate-600 mb-8 leading-relaxed",
                        children: "Idealdent, 20 yılı aşkın tecrübesiyle Türkiye'nin önde gelen dijital diş hekimliği çözümleri sağlayıcısıdır. Shining 3D Dental'in stratejik ortağı olarak, kliniğinize sadece cihaz değil, uçtan uca bir gelecek vizyonu getiriyoruz."
                    }), m.jsx("div", {
                        className: "space-y-4 mb-10",
                        children: ["Yetkili Distribütör Güvencesi", "Kapsamlı Teknik Destek ve Eğitim", "Yüksek Hassasiyetli Teknoloji"].map( (n, r) => m.jsxs("div", {
                            className: "flex items-center gap-3",
                            children: [m.jsx(Ja, {
                                className: "text-clinical-600",
                                size: 24
                            }), m.jsx("span", {
                                className: "text-lg font-bold text-slate-800",
                                children: n
                            })]
                        }, r))
                    }), m.jsxs("div", {
                        className: "grid grid-cols-2 gap-10 p-8 bg-slate-50 rounded-3xl border border-slate-100",
                        children: [m.jsxs("div", {
                            children: [m.jsx("div", {
                                className: "text-4xl font-black text-clinical-600 mb-2",
                                children: "20+ Yıl"
                            }), m.jsx("div", {
                                className: "text-sm font-bold text-slate-500 uppercase tracking-widest",
                                children: "Sektör Tecrübesi"
                            })]
                        }), m.jsxs("div", {
                            children: [m.jsx("div", {
                                className: "text-4xl font-black text-clinical-600 mb-2",
                                children: "%100"
                            }), m.jsx("div", {
                                className: "text-sm font-bold text-slate-500 uppercase tracking-widest",
                                children: "Müşteri Memnuniyeti"
                            })]
                        })]
                    })]
                })]
            })]
        })]
    })
}
  , Yk = () => {
    const e = ["Ağız İçi Tarayıcılar", "Yüz Tarayıcı", "ChairSide"];
    return m.jsx("section", {
        className: "py-32 px-6 bg-slate-50 min-h-screen",
        children: m.jsxs("div", {
            className: "max-w-7xl mx-auto",
            children: [m.jsxs("div", {
                className: "text-center mb-20",
                children: [m.jsx($.h1, {
                    initial: {
                        opacity: 0,
                        y: -20
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    className: "text-5xl font-extrabold text-slate-900 mb-6",
                    children: "Ürün Kataloğumuz"
                }), m.jsx("div", {
                    className: "h-1.5 w-24 bg-clinical-600 mx-auto rounded-full mb-8"
                }), m.jsx("p", {
                    className: "text-xl text-slate-600 max-w-2xl mx-auto",
                    children: "Shining 3D'nin sunduğu kapsamlı dijital diş hekimliği çözümlerini keşfedin. Tarayıcılardan yazıcılara, tam entegre iş akışı."
                })]
            }), e.map( (t, n) => m.jsxs("div", {
                className: "mb-24",
                children: [m.jsxs($.div, {
                    initial: {
                        opacity: 0,
                        x: -20
                    },
                    whileInView: {
                        opacity: 1,
                        x: 0
                    },
                    viewport: {
                        once: !0
                    },
                    transition: {
                        delay: n * .1
                    },
                    className: "flex items-center gap-6 mb-12",
                    children: [m.jsx("h2", {
                        className: "text-3xl font-bold text-slate-800 whitespace-nowrap",
                        children: t
                    }), m.jsx("div", {
                        className: "h-px bg-slate-200 w-full"
                    })]
                }), m.jsx("div", {
                    className: "grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8",
                    children: Mu.filter(r => r.category === t).map( (r, i) => m.jsx(_k, {
                        ...r,
                        delay: i * .05
                    }, r.id))
                })]
            }, t))]
        })
    })
}
  , Xk = () => {
    const {id: e} = w0()
      , t = Mu.find(r => r.id === e);
    if (P.useEffect( () => {
        window.scrollTo(0, 0)
    }
    , [e]),
    !t)
        return m.jsxs("div", {
            className: "min-h-screen flex flex-col items-center justify-center p-6",
            children: [m.jsx("h1", {
                className: "text-2xl font-bold mb-4 text-slate-800",
                children: "Ürün bulunamadı."
            }), m.jsx(It, {
                to: "/urunler",
                className: "bg-clinical-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-clinical-500 transition-all",
                children: "Ürünlere Geri Dön"
            })]
        });
    const n = ["Orijinal Shining 3D teknolojisi", "Yüksek hassasiyet ve güvenilirlik", "Klinik içi iş akışına tam entegrasyon", "Açık sistem mimarisi", "Ergonomik ve kullanıcı dostu tasarım"];
    return m.jsx("div", {
        className: "min-h-screen bg-white pt-24",
        children: m.jsxs("div", {
            className: "max-w-7xl mx-auto px-6 py-8",
            children: [m.jsxs(It, {
                to: "/urunler",
                className: "flex items-center gap-2 text-slate-500 hover:text-clinical-600 transition-colors font-medium mb-8 group",
                children: [m.jsx(q0, {
                    size: 20,
                    className: "group-hover:-translate-x-1 transition-transform"
                }), "Tüm Ürünlere Dön"]
            }), m.jsxs("div", {
                className: "flex flex-col lg:flex-row gap-16 items-start",
                children: [m.jsx($.div, {
                    initial: {
                        opacity: 0,
                        x: -30
                    },
                    animate: {
                        opacity: 1,
                        x: 0
                    },
                    className: "flex-1 w-full",
                    children: m.jsxs("div", {
                        className: "bg-slate-50 rounded-[40px] p-12 aspect-square flex items-center justify-center relative overflow-hidden border border-slate-100 shadow-inner group",
                        children: [m.jsx("div", {
                            className: "absolute top-0 right-0 p-8",
                            children: m.jsx(Ip, {
                                className: "text-clinical-200 w-16 h-16"
                            })
                        }), m.jsx($.img, {
                            initial: {
                                scale: .9,
                                opacity: 0
                            },
                            animate: {
                                scale: 1,
                                opacity: 1
                            },
                            transition: {
                                delay: .2
                            },
                            src: t.image,
                            alt: t.title,
                            className: "w-full h-full object-contain drop-shadow-2xl z-10 transform group-hover:scale-105 transition-transform duration-700"
                        }), m.jsx("div", {
                            className: "absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-clinical-50/50 to-transparent"
                        })]
                    })
                }), m.jsxs($.div, {
                    initial: {
                        opacity: 0,
                        x: 30
                    },
                    animate: {
                        opacity: 1,
                        x: 0
                    },
                    className: "flex-1 space-y-8",
                    children: [m.jsxs("div", {
                        children: [m.jsx("span", {
                            className: "inline-block px-4 py-1.5 mb-4 text-xs font-bold tracking-widest text-clinical-600 uppercase bg-clinical-50 rounded-full border border-clinical-100",
                            children: t.category
                        }), m.jsx("h1", {
                            className: "text-5xl font-black text-slate-900 mb-6",
                            children: t.title
                        }), m.jsx("p", {
                            className: "text-xl text-slate-600 leading-relaxed mb-8",
                            children: t.description
                        })]
                    }), m.jsxs("div", {
                        className: "space-y-4",
                        children: [m.jsxs("h3", {
                            className: "text-xl font-bold text-slate-900 flex items-center gap-2",
                            children: [m.jsx(Ja, {
                                className: "text-clinical-600",
                                size: 24
                            }), "Temel Özellikler"]
                        }), m.jsx("ul", {
                            className: "grid grid-cols-1 gap-3",
                            children: n.map( (r, i) => m.jsxs($.li, {
                                initial: {
                                    opacity: 0,
                                    y: 10
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    delay: .1 * i + .3
                                },
                                className: "flex items-center gap-3 text-slate-700 bg-slate-50 p-4 rounded-2xl border border-slate-100 hover:border-clinical-200 transition-colors",
                                children: [m.jsx("div", {
                                    className: "w-2 h-2 bg-clinical-500 rounded-full"
                                }), m.jsx("span", {
                                    className: "font-medium",
                                    children: r
                                })]
                            }, i))
                        })]
                    }), m.jsxs("div", {
                        className: "p-8 bg-clinical-950 rounded-[2.5rem] text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-clinical-200/50 relative overflow-hidden group",
                        children: [m.jsx("div", {
                            className: "absolute inset-0 bg-gradient-to-r from-clinical-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                        }), m.jsxs("div", {
                            className: "relative z-10 flex items-center gap-4",
                            children: [m.jsx("div", {
                                className: "bg-white/10 p-4 rounded-2xl backdrop-blur-md",
                                children: m.jsx(Xs, {
                                    size: 32
                                })
                            }), m.jsxs("div", {
                                children: [m.jsx("h4", {
                                    className: "font-bold text-xl",
                                    children: "Hemen Bilgi Alın"
                                }), m.jsx("p", {
                                    className: "text-white/60 text-sm",
                                    children: "Fiyat ve teknik detaylar için uzmanımızla görüşün."
                                })]
                            })]
                        }), m.jsx("a", {
                            href: "https://wa.me/905309388788",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "relative z-10 w-full md:w-auto bg-clinical-600 text-white px-10 py-5 rounded-2xl font-bold hover:bg-clinical-500 transition-all text-center shadow-xl",
                            children: "WhatsApp İletişim"
                        })]
                    })]
                })]
            }), m.jsxs($.div, {
                initial: {
                    opacity: 0,
                    y: 40
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                className: "mt-32 p-12 bg-slate-950 rounded-[3rem] text-white overflow-hidden relative",
                children: [m.jsx("div", {
                    className: "absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none",
                    children: m.jsx("img", {
                        src: t.image,
                        alt: "Watermark",
                        className: "w-full h-full object-contain scale-150 translate-x-1/4"
                    })
                }), m.jsxs("div", {
                    className: "max-w-3xl relative z-10",
                    children: [m.jsxs("h2", {
                        className: "text-4xl font-bold mb-8",
                        children: ["Neden Idealdent & ", t.title, "?"]
                    }), m.jsx("p", {
                        className: "text-xl text-slate-300 leading-relaxed mb-12",
                        children: "Idealdent, Shining 3D teknolojilerini sadece bir cihaz olarak değil, kliniğinizin verimliliğini artıran tam kapsamlı bir çözüm ortağı olarak sunar. 20 yıllık tecrübemizle satış sonrası destek ve eğitim süreçlerinde yanınızdayız."
                    }), m.jsxs("div", {
                        className: "grid grid-cols-1 md:grid-cols-2 gap-8",
                        children: [m.jsxs("div", {
                            className: "flex gap-4 p-6 bg-white/5 rounded-2xl border border-white/10",
                            children: [m.jsx("div", {
                                className: "shrink-0 w-12 h-12 bg-clinical-600 rounded-xl flex items-center justify-center shadow-lg",
                                children: m.jsx(nx, {
                                    className: "text-white"
                                })
                            }), m.jsxs("div", {
                                children: [m.jsx("h4", {
                                    className: "font-bold text-white mb-2",
                                    children: "Güven ve Garanti"
                                }), m.jsx("p", {
                                    className: "text-slate-400 text-sm",
                                    children: "Idealdent güvencesiyle tam teknik destek ve servis garantisi."
                                })]
                            })]
                        }), m.jsxs("div", {
                            className: "flex gap-4 p-6 bg-white/5 rounded-2xl border border-white/10",
                            children: [m.jsx("div", {
                                className: "shrink-0 w-12 h-12 bg-clinical-600 rounded-xl flex items-center justify-center shadow-lg",
                                children: m.jsx(ox, {
                                    className: "text-white"
                                })
                            }), m.jsxs("div", {
                                children: [m.jsx("h4", {
                                    className: "font-bold text-white mb-2",
                                    children: "Hızlı Entegrasyon"
                                }), m.jsx("p", {
                                    className: "text-slate-400 text-sm",
                                    children: "Klinik içi iş akışınıza saniyeler içinde uyum sağlayan sistem."
                                })]
                            })]
                        })]
                    })]
                })]
            })]
        })
    })
}
  , Zk = () => m.jsxs("section", {
    className: "bg-white min-h-screen",
    children: [m.jsxs("div", {
        className: "relative pt-48 pb-24 px-6 overflow-hidden",
        children: [m.jsxs("div", {
            className: "absolute inset-0 z-0",
            children: [m.jsx("img", {
                src: si,
                alt: "Branding Background",
                className: "w-full h-full object-cover opacity-10 blur-sm"
            }), m.jsx("div", {
                className: "absolute inset-0 bg-gradient-to-b from-white via-transparent to-white"
            })]
        }), m.jsxs("div", {
            className: "max-w-7xl mx-auto relative z-10 text-center",
            children: [m.jsx($.span, {
                initial: {
                    opacity: 0,
                    y: 10
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                className: "text-clinical-600 font-bold tracking-[0.3em] uppercase text-sm mb-6 block",
                children: "Shining 3D Dental Türkiye Partneri"
            }), m.jsx($.h1, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                transition: {
                    delay: .2
                },
                className: "text-6xl md:text-8xl font-black text-slate-900 mb-8",
                children: "Idealdent"
            }), m.jsx("div", {
                className: "h-2 w-32 bg-clinical-600 mx-auto rounded-full"
            })]
        })]
    }), m.jsx("div", {
        className: "max-w-7xl mx-auto px-6 pb-32",
        children: m.jsxs("div", {
            className: "flex flex-col lg:flex-row items-center gap-24",
            children: [m.jsxs($.div, {
                initial: {
                    opacity: 0,
                    x: -50
                },
                whileInView: {
                    opacity: 1,
                    x: 0
                },
                viewport: {
                    once: !0
                },
                transition: {
                    duration: .8
                },
                className: "flex-1",
                children: [m.jsx("h2", {
                    className: "text-4xl font-bold text-slate-900 mb-8",
                    children: "20 Yıllık Güven ve Teknoloji"
                }), m.jsx("p", {
                    className: "text-xl text-slate-600 mb-8 leading-relaxed",
                    children: "Türkiye'nin dijital diş hekimliği dönüşümünde 20 yılı aşkın süredir öncü rol üstlenen Idealdent, Shining 3D Dental'in stratejik ortağı olarak en yeni teknolojileri kliniğinize taşıyor."
                }), m.jsx("div", {
                    className: "grid md:grid-cols-2 gap-6 mb-12",
                    children: [{
                        icon: Ip,
                        title: "Vizyonumuz",
                        desc: "Her kliniği uçtan uca dijital iş akışıyla modernize etmek."
                    }, {
                        icon: ix,
                        title: "Uzman Kadro",
                        desc: "Derinlemesine teknik destek ve klinik eğitim süreçleri."
                    }, {
                        icon: tx,
                        title: "Teknoloji",
                        desc: "Shining 3D'nin en yeni ve hassas sistemleri."
                    }, {
                        icon: Ja,
                        title: "Güven",
                        desc: "Sektördeki 20 yılı aşkın köklü tecrübe."
                    }].map( (e, t) => m.jsxs("div", {
                        className: "p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow",
                        children: [m.jsx(e.icon, {
                            className: "text-clinical-600 mb-4",
                            size: 28
                        }), m.jsx("h3", {
                            className: "text-xl font-bold text-clinical-900 mb-2",
                            children: e.title
                        }), m.jsx("p", {
                            className: "text-slate-600 text-sm",
                            children: e.desc
                        })]
                    }, t))
                }), m.jsxs("div", {
                    className: "flex gap-12 pt-8 border-t border-slate-100",
                    children: [m.jsxs("div", {
                        children: [m.jsx("div", {
                            className: "text-5xl font-black text-clinical-600 mb-2",
                            children: "20+ Yıl"
                        }), m.jsx("div", {
                            className: "text-sm font-bold text-slate-500 uppercase tracking-widest",
                            children: "Sektör Tecrübesi"
                        })]
                    }), m.jsxs("div", {
                        children: [m.jsx("div", {
                            className: "text-5xl font-black text-clinical-600 mb-2",
                            children: "1000+"
                        }), m.jsx("div", {
                            className: "text-sm font-bold text-slate-500 uppercase tracking-widest",
                            children: "Mutlu Klinik"
                        })]
                    })]
                })]
            }), m.jsxs($.div, {
                initial: {
                    opacity: 0,
                    scale: .9
                },
                whileInView: {
                    opacity: 1,
                    scale: 1
                },
                viewport: {
                    once: !0
                },
                transition: {
                    duration: .8
                },
                className: "flex-1 relative",
                children: [m.jsx("div", {
                    className: "absolute -inset-10 bg-gradient-to-tr from-clinical-200/50 to-blue-200/50 rounded-full blur-3xl opacity-50"
                }), m.jsxs("div", {
                    className: "relative bg-white p-4 rounded-[4rem] border border-slate-200 shadow-2xl overflow-hidden group",
                    children: [m.jsx("img", {
                        src: si,
                        alt: "Idealdent Branding",
                        className: "w-full h-full object-cover rounded-[3rem] transform group-hover:scale-105 transition-transform duration-1000"
                    }), m.jsx($.img, {
                        animate: {
                            y: [0, -20, 0]
                        },
                        transition: {
                            repeat: 1 / 0,
                            duration: 4,
                            ease: "easeInOut"
                        },
                        src: hg,
                        alt: "Aoralscan Elite",
                        className: "absolute -bottom-10 -right-10 w-2/3 drop-shadow-[0_35px_35px_rgba(0,0,0,0.5)] z-20"
                    })]
                })]
            })]
        })
    })]
});
function qk() {
    return m.jsx($0, {
        children: m.jsxs("div", {
            className: "min-h-screen bg-slate-50 text-slate-900 flex flex-col",
            children: [m.jsx(lx, {}), m.jsx("main", {
                className: "flex-grow",
                children: m.jsxs(z0, {
                    children: [m.jsx(yr, {
                        path: "/",
                        element: m.jsx(Qk, {})
                    }), m.jsx(yr, {
                        path: "/urunler",
                        element: m.jsx(Yk, {})
                    }), m.jsx(yr, {
                        path: "/urun/:id",
                        element: m.jsx(Xk, {})
                    }), m.jsx(yr, {
                        path: "/hakkimizda",
                        element: m.jsx(Zk, {})
                    })]
                })
            }), m.jsx(ax, {})]
        })
    })
}
Wo.createRoot(document.getElementById("root")).render(m.jsx(Pd.StrictMode, {
    children: m.jsx(qk, {})
}));
