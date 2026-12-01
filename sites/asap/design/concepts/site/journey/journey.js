import * as e from "three";
import { ACESFilmicToneMapping as t, AdditiveBlending as n, AgXToneMapping as r, AnimationClip as i, BackSide as a, Bone as o, Box3 as s, BoxGeometry as c, BufferAttribute as l, BufferGeometry as u, CineonToneMapping as d, ClampToEdgeWrapping as f, Clock as p, Color as m, ColorManagement as h, DirectionalLight as g, DoubleSide as _, FileLoader as v, Float32BufferAttribute as y, FrontSide as b, Group as ee, HalfFloatType as te, ImageBitmapLoader as ne, InstancedBufferAttribute as x, InstancedMesh as S, InterleavedBuffer as re, InterleavedBufferAttribute as ie, Interpolant as ae, InterpolateDiscrete as oe, InterpolateLinear as se, Line as ce, LineBasicMaterial as le, LineLoop as ue, LineSegments as de, LinearFilter as fe, LinearMipmapLinearFilter as pe, LinearMipmapNearestFilter as me, LinearSRGBColorSpace as he, LinearToneMapping as ge, Loader as _e, LoaderUtils as ve, Material as ye, MathUtils as be, Matrix4 as xe, Mesh as Se, MeshBasicMaterial as Ce, MeshPhysicalMaterial as we, MeshStandardMaterial as C, MirroredRepeatWrapping as w, NearestFilter as Te, NearestMipmapLinearFilter as Ee, NearestMipmapNearestFilter as De, NeutralToneMapping as Oe, NoBlending as ke, NumberKeyframeTrack as T, Object3D as Ae, OrthographicCamera as je, PerspectiveCamera as Me, PointLight as Ne, Points as Pe, PointsMaterial as Fe, PropertyBinding as Ie, Quaternion as Le, QuaternionKeyframeTrack as Re, RawShaderMaterial as ze, ReinhardToneMapping as Be, RepeatWrapping as Ve, SRGBColorSpace as He, SRGBTransfer as Ue, Scene as We, ShaderMaterial as Ge, Skeleton as Ke, SkinnedMesh as qe, Sphere as Je, SpotLight as Ye, Texture as Xe, TextureLoader as Ze, TriangleFanDrawMode as Qe, TriangleStripDrawMode as $e, TrianglesDrawMode as et, UniformsUtils as tt, Vector2 as nt, Vector3 as rt, VectorKeyframeTrack as it, WebGLRenderTarget as at } from "three";
// \0rolldown/runtime.js
var ot = Object.create, st = Object.defineProperty, ct = Object.getOwnPropertyDescriptor, lt = Object.getOwnPropertyNames, ut = Object.getPrototypeOf, dt = Object.prototype.hasOwnProperty, ft = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), pt = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (let i of lt(t)) !dt.call(e, i) && i !== n && (r = ct(t, i), st(e, i, {
		get: r && r.get && !r.configurable ? r.get : () => t[i],
		enumerable: !r || r.enumerable
	}));
	return e;
}, mt = (e, t, n) => (n = e == null ? {} : ot(ut(e)), pt(t || !e || !e.__esModule || !dt.call(e, "default") ? st(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), ht = /* @__PURE__ */ ft(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.for("react.view_transition"), m = Symbol.iterator;
	function h(e) {
		return typeof e != "object" || !e ? null : (e = m && e[m] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var g = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, _ = Object.assign, v = {};
	function y(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	y.prototype.isReactComponent = {}, y.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, y.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function b() {}
	b.prototype = y.prototype;
	function ee(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	var te = ee.prototype = new b();
	te.constructor = ee, _(te, y.prototype), te.isPureReactComponent = !0;
	var ne = Array.isArray;
	function x() {}
	var S = {
		H: null,
		A: null,
		T: null,
		S: null
	}, re = Object.prototype.hasOwnProperty;
	function ie(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function ae(e, t) {
		return ie(e.type, t, e.props);
	}
	function oe(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function se(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var ce = /\/+/g;
	function le(e, t) {
		return typeof e == "object" && e && e.key != null ? se("" + e.key) : t.toString(36);
	}
	function ue(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(x, x) : (e.status = "pending", e.then(function(t) {
				e.status === "pending" && (e.status = "fulfilled", e.value = t);
			}, function(t) {
				e.status === "pending" && (e.status = "rejected", e.reason = t);
			})), e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
			}
		}
		throw e;
	}
	function de(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, de(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + le(e, 0) : a, ne(o) ? (i = "", c != null && (i = c.replace(ce, "$&/") + "/"), de(o, r, i, "", function(e) {
			return e;
		})) : o != null && (oe(o) && (o = ae(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(ce, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (ne(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + le(a, u), c += de(a, r, i, s, o);
		else if (u = h(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + le(a, u++), c += de(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return de(ue(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function fe(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return de(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function pe(e) {
		if (e._status === -1) {
			var t = (0, e._result)();
			t.then(function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = n, t.status === void 0 && (t.status = "fulfilled", t.value = n));
			}, function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = n, t.status === void 0 && (t.status = "rejected", t.reason = n));
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var me = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	};
	function he(e) {
		var t = S.T, n = {};
		n.types = t === null ? null : t.types, S.T = n;
		try {
			var r = e(), i = S.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(x, me);
		} catch (e) {
			me(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), S.T = t;
		}
	}
	function ge(e) {
		var t = S.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else he(ge.bind(null, e));
	}
	var _e = {
		map: fe,
		forEach: function(e, t, n) {
			fe(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return fe(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return fe(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!oe(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = _e, e.Component = y, e.Fragment = r, e.Profiler = a, e.PureComponent = ee, e.StrictMode = i, e.Suspense = l, e.ViewTransition = p, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = S, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return S.H.useMemoCache(e);
		}
	}, e.addTransitionType = ge, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = _({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !re.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return ie(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) re.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return ie(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = oe, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: pe
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = he, e.unstable_useCacheRefresh = function() {
		return S.H.useCacheRefresh();
	}, e.use = function(e) {
		return S.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return S.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return S.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return S.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return S.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return S.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return S.H.useEffectEvent(e);
	}, e.useId = function() {
		return S.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return S.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return S.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return S.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return S.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return S.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return S.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return S.H.useRef(e);
	}, e.useState = function(e) {
		return S.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return S.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return S.H.useTransition();
	}, e.version = "19.3.1";
})), gt = /* @__PURE__ */ ft(((e, t) => {
	t.exports = ht();
})), _t = /* @__PURE__ */ ft(((e) => {
	function t(e, t) {
		var n = e.length;
		for (e.push(t); 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function ee(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, te || (te = !0, ae());
			else {
				var t = n(l);
				t !== null && ce(ee, t.startTime - e);
			}
		}
	}
	var te = !1, ne = -1, x = 5, S = -1;
	function re() {
		return g ? !0 : !(e.unstable_now() - S < x);
	}
	function ie() {
		if (g = !1, te) {
			var t = e.unstable_now();
			S = t;
			var i = !0;
			try {
				e: {
					m = !1, h && (h = !1, v(ne), ne = -1), p = !0;
					var a = f;
					try {
						t: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && re());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break t;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && ce(ee, u.startTime - t), i = !1;
							}
						}
						break e;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? ae() : te = !1;
			}
		}
	}
	var ae;
	if (typeof y == "function") ae = function() {
		y(ie);
	};
	else if (typeof MessageChannel < "u") {
		var oe = new MessageChannel(), se = oe.port2;
		oe.port1.onmessage = ie, ae = function() {
			se.postMessage(null);
		};
	} else ae = function() {
		_(ie, 0);
	};
	function ce(t, n) {
		ne = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : x = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 0x3fffffff;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(ne), ne = -1) : h = !0, ce(ee, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, te || (te = !0, ae()))), r;
	}, e.unstable_shouldYield = re, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), vt = /* @__PURE__ */ ft(((e, t) => {
	t.exports = _t();
})), yt = /* @__PURE__ */ ft(((e) => {
	var t = gt();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var i = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, a = Symbol.for("react.portal"), o = Symbol.for("react.recoverable"), s = Symbol.for("react.optimistic_key");
	function c(e, t, n) {
		var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
		return {
			$$typeof: a,
			key: r == null ? null : r === s ? s : "" + r,
			children: e,
			containerInfo: t,
			implementation: n
		};
	}
	var l = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function u(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, e.browser = function(e) {
		return {
			$$typeof: o,
			_reason: e
		};
	}, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return c(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = l.T, n = i.p;
		try {
			if (l.T = null, i.p = 2, e) return e();
		} finally {
			l.T = t, i.p = n, i.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, i.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && i.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = u(n, t.crossOrigin), a = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? i.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o
			}) : n === "script" && i.d.X(e, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") {
			if (typeof t == "object" && t) {
				if (t.as == null || t.as === "script") {
					var n = u(t.as, t.crossOrigin);
					i.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == "string" ? t.integrity : void 0,
						nonce: typeof t.nonce == "string" ? t.nonce : void 0,
						fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
					});
				}
			} else t ?? i.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = u(n, t.crossOrigin);
			i.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") {
			if (t) {
				var n = u(t.as, t.crossOrigin);
				i.d.m(e, {
					as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0,
					fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
				});
			} else i.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		i.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return l.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return l.H.useHostTransitionStatus();
	}, e.version = "19.3.1";
})), bt = /* @__PURE__ */ ft(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = yt();
})), xt = /* @__PURE__ */ ft(((e) => {
	var t = vt(), n = gt(), r = bt();
	function i(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function a(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function o(e) {
		for (var t = e, n = t; n && !n.alternate;) t = n, t.flags & 4098 && (e = t.return), n = t.return;
		for (; t.return;) t = t.return;
		return t.tag === 3 ? e : null;
	}
	function s(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function c(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function l(e) {
		if (o(e) !== e) throw Error(i(188));
	}
	function u(e) {
		var t = e.alternate;
		if (!t) {
			if (t = o(e), t === null) throw Error(i(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var a = n.return;
			if (a === null) break;
			var s = a.alternate;
			if (s === null) {
				if (r = a.return, r !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (a.child === s.child) {
				for (s = a.child; s;) {
					if (s === n) return l(a), e;
					if (s === r) return l(a), t;
					s = s.sibling;
				}
				throw Error(i(188));
			}
			if (n.return !== r.return) n = a, r = s;
			else {
				for (var c = !1, u = a.child; u;) {
					if (u === n) {
						c = !0, n = a, r = s;
						break;
					}
					if (u === r) {
						c = !0, r = a, n = s;
						break;
					}
					u = u.sibling;
				}
				if (!c) {
					for (u = s.child; u;) {
						if (u === n) {
							c = !0, n = s, r = a;
							break;
						}
						if (u === r) {
							c = !0, r = s, n = a;
							break;
						}
						u = u.sibling;
					}
					if (!c) throw Error(i(189));
				}
			}
			if (n.alternate !== r) throw Error(i(190));
		}
		if (n.tag !== 3) throw Error(i(188));
		return n.stateNode.current === n ? e : t;
	}
	function d(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if (t = d(e), t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	function f(e, t, n, r, i, a) {
		for (; e !== null;) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && f(e.child, t, n, r, i, a)) return !0;
			e = e.sibling;
		}
		return !1;
	}
	function p(e) {
		for (e = e.return; e !== null;) {
			if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
			e = e.return;
		}
		return null;
	}
	function m(e) {
		var t = !1;
		for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
		return t;
	}
	function h(e) {
		var t = [null, null], n = p(e);
		return n === null || g(t, e, n.child, { foundSelf: !1 }), t;
	}
	function g(e, t, n, r) {
		for (; n !== null;) {
			if (n === t) r.foundSelf = !0;
			else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
				if (r.foundSelf) return e[1] = n, !0;
				e[0] = n;
			} else if ((n.tag !== 22 || n.memoizedState === null) && g(e, t, n.child, r)) return !0;
			n = n.sibling;
		}
		return !1;
	}
	function _(e) {
		switch (e.tag) {
			case 5:
			case 27:
			case 6: return e.stateNode;
			case 3: return e.stateNode.containerInfo;
			default: throw Error(i(559));
		}
	}
	var v = null, y = null;
	function b(e, t, n) {
		return e === n || e === t && (v = e, !0);
	}
	function ee(e, t, n) {
		return e === n ? (y = e, !1) : e === t && (y !== null && (v = e), !0);
	}
	function te(e) {
		if (e === null) return null;
		do
			e = e === null ? null : e.return;
		while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
		return e || null;
	}
	function ne(e, t, n) {
		for (var r = 0, i = e; i; i = n(i)) r++;
		i = 0;
		for (var a = t; a; a = n(a)) i++;
		for (; 0 < r - i;) e = n(e), r--;
		for (; 0 < i - r;) t = n(t), i--;
		for (; r--;) {
			if (e === t || t !== null && e === t.alternate) return e;
			e = n(e), t = n(t);
		}
		return null;
	}
	var x = Object.assign, S = Symbol.for("react.element"), re = Symbol.for("react.transitional.element"), ie = Symbol.for("react.portal"), ae = Symbol.for("react.fragment"), oe = Symbol.for("react.strict_mode"), se = Symbol.for("react.profiler"), ce = Symbol.for("react.consumer"), le = Symbol.for("react.context"), ue = Symbol.for("react.forward_ref"), de = Symbol.for("react.suspense"), fe = Symbol.for("react.suspense_list"), pe = Symbol.for("react.memo"), me = Symbol.for("react.lazy"), he = Symbol.for("react.activity"), ge = Symbol.for("react.legacy_hidden"), _e = Symbol.for("react.memo_cache_sentinel"), ve = Symbol.for("react.view_transition"), ye = Symbol.for("react.recoverable"), be = Symbol.iterator;
	function xe(e) {
		return typeof e != "object" || !e ? null : (e = be && e[be] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var Se = Symbol.for("react.client.reference");
	function Ce(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === Se ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case ae: return "Fragment";
			case se: return "Profiler";
			case oe: return "StrictMode";
			case de: return "Suspense";
			case fe: return "SuspenseList";
			case he: return "Activity";
			case ve: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case ie: return "Portal";
			case le: return e.displayName || "Context";
			case ce: return (e._context.displayName || "Context") + ".Consumer";
			case ue:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case pe: return t = e.displayName || null, t === null ? Ce(e.type) || "Memo" : t;
			case me:
				t = e._payload, e = e._init;
				try {
					return Ce(e(t));
				} catch {}
		}
		return null;
	}
	var we = Array.isArray, C = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, w = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Te = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, Ee = [], De = -1;
	function Oe(e) {
		return { current: e };
	}
	function ke(e) {
		0 > De || (e.current = Ee[De], Ee[De] = null, De--);
	}
	function T(e, t) {
		De++, Ee[De] = e.current, e.current = t;
	}
	var Ae = Oe(null), je = Oe(null), Me = Oe(null), Ne = Oe(null);
	function Pe(e, t) {
		switch (T(Me, t), T(je, e), T(Ae, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? up(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = up(t), e = dp(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		ke(Ae), T(Ae, e);
	}
	function Fe() {
		ke(Ae), ke(je), ke(Me);
	}
	function Ie(e) {
		var t = e.memoizedState;
		t !== null && (sh._currentValue = t.memoizedState, T(Ne, e)), t = Ae.current;
		var n = dp(t, e.type);
		t !== n && (T(je, e), T(Ae, n));
	}
	function Le(e) {
		je.current === e && (ke(Ae), ke(je)), Ne.current === e && (ke(Ne), sh._currentValue = Te);
	}
	var Re, ze;
	function Be(e) {
		if (Re === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			Re = t && t[1] || "", ze = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + Re + e + ze;
	}
	var Ve = !1;
	function He(e, t) {
		if (!e || Ve) return "";
		Ve = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							n = !1;
							try {
								var i = Object.getOwnPropertyDescriptor(e.prototype, "props");
								Object.defineProperty(e.prototype, "props", {
									configurable: !0,
									set: function() {
										throw Error();
									}
								}), n = !0, new e();
							} finally {
								n && (i === void 0 ? delete e.prototype.props : Object.defineProperty(e.prototype, "props", i));
							}
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			Ve = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? Be(n) : "";
	}
	function Ue(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return Be(e.type);
			case 16: return Be("Lazy");
			case 13: return e.child !== t && t !== null ? Be("Suspense Fallback") : Be("Suspense");
			case 19: return Be("SuspenseList");
			case 0:
			case 15: return He(e.type, !1);
			case 11: return He(e.type.render, !1);
			case 1: return He(e.type, !0);
			case 31: return Be("Activity");
			case 30: return Be("ViewTransition");
			default: return "";
		}
	}
	function We(e) {
		try {
			var t = "", n = null;
			do
				t += Ue(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var Ge = Object.prototype.hasOwnProperty, Ke = t.unstable_scheduleCallback, qe = t.unstable_cancelCallback, Je = t.unstable_shouldYield, Ye = t.unstable_requestPaint, Xe = t.unstable_now, Ze = t.unstable_getCurrentPriorityLevel, Qe = t.unstable_ImmediatePriority, $e = t.unstable_UserBlockingPriority, et = t.unstable_NormalPriority, tt = t.unstable_LowPriority, nt = t.unstable_IdlePriority, rt = t.log, it = t.unstable_setDisableYieldValue, at = null, ot = null;
	function st(e) {
		if (typeof rt == "function" && it(e), ot && typeof ot.setStrictMode == "function") try {
			ot.setStrictMode(at, e);
		} catch {}
	}
	var ct = Math.clz32 ? Math.clz32 : dt, lt = Math.log, ut = Math.LN2;
	function dt(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (lt(e) / ut | 0) | 0;
	}
	var ft = 256, pt = 262144, mt = 4194304;
	function ht(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & -e;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 0x8000000: return 0x8000000;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 0x40000000: return 0;
			default: return e;
		}
	}
	function _t(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = ht(n))) : i = ht(o) : i = ht(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = ht(n))) : i = ht(o)) : i = ht(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function yt(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function xt(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - ct(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function St(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
			case 16:
			case 32:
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
			case 2097152: return t + 5e3;
			default: return -1;
		}
	}
	function Ct() {
		var e = mt;
		return mt <<= 1, !(mt & 62914560) && (mt = 4194304), e;
	}
	function wt(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function Tt(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function Et(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - ct(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && Dt(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function Dt(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - ct(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function Ot(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - ct(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function E(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : kt(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function kt(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
				break;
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
				e = 128;
				break;
			case 268435456:
				e = 0x8000000;
				break;
			default: e = 0;
		}
		return e;
	}
	function D(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function At() {
		var e = w.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : Ch(e.type)) : e;
	}
	function jt(e, t) {
		var n = w.p;
		try {
			return w.p = e, t();
		} finally {
			w.p = n;
		}
	}
	var Mt = Math.random().toString(36).slice(2), Nt = "__reactFiber$" + Mt, Pt = "__reactProps$" + Mt, Ft = "__reactContainer$" + Mt, It = "__reactEvents$" + Mt, Lt = "__reactListeners$" + Mt, Rt = "__reactHandles$" + Mt, zt = "__reactResources$" + Mt, Bt = "__reactMarker$" + Mt, Vt = "__reactLoad$" + Mt;
	function Ht(e) {
		delete e[Nt], delete e[Pt], delete e[Lt], delete e[Rt];
	}
	function Ut(e) {
		var t;
		if (t = e[Nt]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[Ft] || n[Nt]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = fm(e); e !== null;) {
					if (n = e[Nt]) return n;
					e = fm(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function Wt(e) {
		if (e = e[Nt] || e[Ft]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function Gt(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function Kt(e) {
		var t = e[zt];
		return t ||= e[zt] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function qt(e) {
		e[Bt] = !0;
	}
	function Jt(e) {
		e[Vt] = void 0;
	}
	var Yt = /* @__PURE__ */ new Set(), Xt = {};
	function Zt(e, t) {
		Qt(e, t), Qt(e + "Capture", t);
	}
	function Qt(e, t) {
		for (Xt[e] = t, e = 0; e < t.length; e++) Yt.add(t[e]);
	}
	var $t = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), en = {}, tn = {};
	function nn(e) {
		return Ge.call(tn, e) ? !0 : Ge.call(en, e) ? !1 : $t.test(e) ? tn[e] = !0 : (en[e] = !0, !1);
	}
	var O = !1;
	function rn() {
		var e = O;
		return O = !1, e;
	}
	function an(e, t, n) {
		if (nn(t)) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
						e.removeAttribute(t);
						return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, n);
			}
		}
	}
	function on(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, n);
		}
	}
	function sn(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, r);
		}
	}
	function cn(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined":
			case "object": return e;
			default: return "";
		}
	}
	function ln(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function un(e, t, n) {
		var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
		if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
			var i = r.get, a = r.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					n = "" + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
				getValue: function() {
					return n;
				},
				setValue: function(e) {
					n = "" + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function dn(e) {
		if (!e._valueTracker) {
			var t = ln(e) ? "checked" : "value";
			e._valueTracker = un(e, t, "" + e[t]);
		}
	}
	function fn(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = ln(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n && (t.setValue(e), !0);
	}
	var pn = /[\n"\\]/g;
	function mn(e) {
		return e.replace(pn, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function hn(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + cn(t)) : e.value !== "" + cn(t) && (e.value = "" + cn(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : _n(e, cn(n)) : o === "number" && e.value == t ? _n(e, cn(e.value)) : _n(e, cn(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + cn(s) : e.removeAttribute("name");
	}
	function gn(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				dn(e);
				return;
			}
			n = n == null ? "" : "" + cn(n), t = t == null ? n : "" + cn(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), dn(e);
	}
	function _n(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function vn(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + cn(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function yn(e, t, n) {
		t != null && (t = "" + cn(t), t !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + cn(n);
	}
	function bn(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (we(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = cn(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), dn(e);
	}
	function xn(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var Sn = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function Cn(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Sn.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function wn(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", O = !0);
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && (Cn(e, a, r), O = !0);
		} else for (var o in t) t.hasOwnProperty(o) && Cn(e, o, t[o]);
	}
	function Tn(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var En = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["maskType", "mask-type"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), Dn = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function On(e) {
		return Dn.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function kn() {}
	var An = null;
	function jn(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var Mn = null, Nn = null;
	function Pn(e) {
		var t = Wt(e);
		if (t && (e = t.stateNode)) {
			var n = e[Pt] || null;
			switch (e = t.stateNode, t.type) {
				case "input":
					if (hn(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + mn("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[Pt] || null;
								if (!a) throw Error(i(90));
								hn(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && fn(r);
					}
					break;
				case "textarea":
					yn(e, n.value, n.defaultValue);
					break;
				case "select": t = n.value, t != null && vn(e, !!n.multiple, t, !1);
			}
		}
	}
	var Fn = !1;
	function In(e, t, n) {
		if (Fn) return e(t, n);
		Fn = !0;
		try {
			return e(t);
		} finally {
			if (Fn = !1, (Mn !== null || Nn !== null) && (Vd(), Mn && (t = Mn, e = Nn, Nn = Mn = null, Pn(t), e))) for (t = 0; t < e.length; t++) Pn(e[t]);
		}
	}
	function Ln(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[Pt] || null;
		if (r === null) return null;
		switch (n = r[t], t) {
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
				(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
				break;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(i(231, t, typeof n));
		return n;
	}
	var Rn = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, zn = !1;
	if (Rn) try {
		var Bn = {};
		Object.defineProperty(Bn, "passive", { get: function() {
			zn = !0;
		} }), window.addEventListener("test", Bn, Bn), window.removeEventListener("test", Bn, Bn);
	} catch {
		zn = !1;
	}
	var Vn = null, Hn = null, Un = null;
	function Wn() {
		if (Un) return Un;
		var e, t = Hn, n = t.length, r, i = "value" in Vn ? Vn.value : Vn.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return Un = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function Gn(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function Kn() {
		return !0;
	}
	function qn() {
		return !1;
	}
	function Jn(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? Kn : qn, this.isPropagationStopped = qn, this;
		}
		return x(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = Kn);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = Kn);
			},
			persist: function() {},
			isPersistent: Kn
		}), t;
	}
	var Yn = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, Xn = Jn(Yn), Zn = x({}, Yn, {
		view: 0,
		detail: 0
	}), Qn = Jn(Zn), $n, er, tr, nr = x({}, Zn, {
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
		getModifierState: pr,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== tr && (tr && e.type === "mousemove" ? ($n = e.screenX - tr.screenX, er = e.screenY - tr.screenY) : er = $n = 0, tr = e), $n);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : er;
		}
	}), rr = Jn(nr), ir = Jn(x({}, nr, { dataTransfer: 0 })), ar = Jn(x({}, Zn, { relatedTarget: 0 })), or = Jn(x({}, Yn, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), sr = Jn(x({}, Yn, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), cr = Jn(x({}, Yn, { data: 0 })), lr = {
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
	}, ur = {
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
	}, dr = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function fr(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = dr[e]) ? !!t[e] : !1;
	}
	function pr() {
		return fr;
	}
	var mr = Jn(x({}, Zn, {
		key: function(e) {
			if (e.key) {
				var t = lr[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = Gn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? ur[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: pr,
		charCode: function(e) {
			return e.type === "keypress" ? Gn(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? Gn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), hr = Jn(x({}, nr, {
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
	})), gr = Jn(x({}, Yn, { submitter: 0 })), _r = Jn(x({}, Zn, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: pr
	})), vr = Jn(x({}, Yn, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), yr = Jn(x({}, nr, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), br = Jn(x({}, Yn, {
		newState: 0,
		oldState: 0,
		source: 0
	})), xr = [
		9,
		13,
		27,
		32
	], Sr = Rn && "CompositionEvent" in window, Cr = null;
	Rn && "documentMode" in document && (Cr = document.documentMode);
	var wr = Rn && "TextEvent" in window && !Cr, Tr = Rn && (!Sr || Cr && 8 < Cr && 11 >= Cr), Er = " ", Dr = !1;
	function Or(e, t) {
		switch (e) {
			case "keyup": return xr.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function kr(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var Ar = !1;
	function jr(e, t) {
		switch (e) {
			case "compositionend": return kr(t);
			case "keypress": return t.which === 32 ? (Dr = !0, Er) : null;
			case "textInput": return e = t.data, e === Er && Dr ? null : e;
			default: return null;
		}
	}
	function Mr(e, t) {
		if (Ar) return e === "compositionend" || !Sr && Or(e, t) ? (e = Wn(), Un = Hn = Vn = null, Ar = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return Tr && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var Nr = {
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
	function Pr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!Nr[e.type] : t === "textarea";
	}
	function Fr(e, t, n, r) {
		Mn ? Nn ? Nn.push(r) : Nn = [r] : Mn = r, t = qf(t, "onChange"), 0 < t.length && (n = new Xn("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var Ir = null, Lr = null;
	function Rr(e) {
		Bf(e, 0);
	}
	function zr(e) {
		if (fn(Gt(e))) return e;
	}
	function Br(e, t) {
		if (e === "change") return t;
	}
	var Vr = !1;
	if (Rn) {
		var Hr;
		if (Rn) {
			var Ur = "oninput" in document;
			if (!Ur) {
				var Wr = document.createElement("div");
				Wr.setAttribute("oninput", "return;"), Ur = typeof Wr.oninput == "function";
			}
			Hr = Ur;
		} else Hr = !1;
		Vr = Hr && (!document.documentMode || 9 < document.documentMode);
	}
	function Gr() {
		Ir && (Ir.detachEvent("onpropertychange", Kr), Lr = Ir = null);
	}
	function Kr(e) {
		if (e.propertyName === "value" && zr(Lr)) {
			var t = [];
			Fr(t, Lr, e, jn(e)), In(Rr, t);
		}
	}
	function qr(e, t, n) {
		e === "focusin" ? (Gr(), Ir = t, Lr = n, Ir.attachEvent("onpropertychange", Kr)) : e === "focusout" && Gr();
	}
	function Jr(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return zr(Lr);
	}
	function Yr(e, t) {
		if (e === "click") return zr(t);
	}
	function Xr(e, t) {
		if (e === "input" || e === "change") return zr(t);
	}
	function Zr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var Qr = typeof Object.is == "function" ? Object.is : Zr;
	function $r(e, t) {
		if (Qr(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!Ge.call(t, i) || !Qr(e[i], t[i])) return !1;
		}
		return !0;
	}
	function ei(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function ti(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function ni(e, t) {
		var n = ti(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			e: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break e;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = ti(n);
		}
	}
	function ri(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? ri(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function ii(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = ei(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = ei(e.document);
		}
		return t;
	}
	function ai(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var oi = Rn && "documentMode" in document && 11 >= document.documentMode, si = null, ci = null, li = null, ui = !1;
	function di(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		ui || si == null || si !== ei(r) || (r = si, "selectionStart" in r && ai(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), li && $r(li, r) || (li = r, r = qf(ci, "onSelect"), 0 < r.length && (t = new Xn("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = si)));
	}
	function fi(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var pi = {
		animationend: fi("Animation", "AnimationEnd"),
		animationiteration: fi("Animation", "AnimationIteration"),
		animationstart: fi("Animation", "AnimationStart"),
		transitionrun: fi("Transition", "TransitionRun"),
		transitionstart: fi("Transition", "TransitionStart"),
		transitioncancel: fi("Transition", "TransitionCancel"),
		transitionend: fi("Transition", "TransitionEnd")
	}, mi = {}, hi = {};
	Rn && (hi = document.createElement("div").style, "AnimationEvent" in window || (delete pi.animationend.animation, delete pi.animationiteration.animation, delete pi.animationstart.animation), "TransitionEvent" in window || delete pi.transitionend.transition);
	function gi(e) {
		if (mi[e]) return mi[e];
		if (!pi[e]) return e;
		var t = pi[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in hi) return mi[e] = t[n];
		return e;
	}
	var _i = gi("animationend"), vi = gi("animationiteration"), yi = gi("animationstart"), bi = gi("transitionrun"), xi = gi("transitionstart"), Si = gi("transitioncancel"), Ci = gi("transitionend"), wi = /* @__PURE__ */ new Map(), Ti = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	Ti.push("scrollEnd");
	function Ei(e, t) {
		wi.set(e, t), Zt(t, [e]);
	}
	var Di = 0;
	function Oi(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = Cd.identifierPrefix;
		var n = Di++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function ki(e) {
		if (e == null || typeof e == "string") return e;
		var t = null, n = Ad;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === "none") return "none";
				t = t == null ? i : t + (" " + i);
			}
		}
		return t ?? e.default;
	}
	function Ai(e, t) {
		return e = ki(e), t = ki(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var ji = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, Mi = [], Ni = 0, Pi = 0;
	function Fi() {
		for (var e = Ni, t = Pi = Ni = 0; t < e;) {
			var n = Mi[t];
			Mi[t++] = null;
			var r = Mi[t];
			Mi[t++] = null;
			var i = Mi[t];
			Mi[t++] = null;
			var a = Mi[t];
			if (Mi[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && Ri(n, i, a);
		}
	}
	function k(e, t, n, r) {
		Mi[Ni++] = e, Mi[Ni++] = t, Mi[Ni++] = n, Mi[Ni++] = r, Pi |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function Ii(e, t, n, r) {
		return k(e, t, n, r), zi(e);
	}
	function Li(e, t) {
		return k(e, null, null, t), zi(e);
	}
	function Ri(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - ct(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function zi(e) {
		if (50 < jd) throw jd = 0, Md = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var Bi = {};
	function Vi(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function Hi(e, t, n, r) {
		return new Vi(e, t, n, r);
	}
	function Ui(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function Wi(e, t) {
		var n = e.alternate;
		return n === null ? (n = Hi(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 0x47f00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function Gi(e, t) {
		e.flags &= 0x47f00002;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function Ki(e, t, n, r, a, o) {
		var s = 0;
		if (r = e, typeof r == "function") Ui(r) && (s = 1);
		else if (typeof r == "string") s = qm(e, n, Ae.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else e: switch (r) {
			case he: return e = Hi(31, n, t, a), e.elementType = he, e.lanes = o, e;
			case ae: return qi(n.children, a, o, t);
			case oe:
				s = 8, a |= 24;
				break;
			case se: return e = Hi(12, n, t, a | 2), e.elementType = se, e.lanes = o, e;
			case de: return e = Hi(13, n, t, a), e.elementType = de, e.lanes = o, e;
			case fe: return e = Hi(19, n, t, a), e.elementType = fe, e.lanes = o, e;
			case ge:
			case ve: return e = a | 32, e = Hi(30, n, t, e), e.elementType = ve, e.lanes = o, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case le:
						s = 10;
						break e;
					case ce:
						s = 9;
						break e;
					case ue:
						s = 11;
						break e;
					case pe:
						s = 14;
						break e;
					case me:
						s = 16, r = null;
						break e;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = Hi(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function qi(e, t, n, r) {
		return e = Hi(7, e, r, t), e.lanes = n, e;
	}
	function Ji(e, t, n) {
		return e = Hi(6, e, null, t), e.lanes = n, e;
	}
	function Yi(e) {
		var t = Hi(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function Xi(e, t, n) {
		return t = Hi(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var Zi = /* @__PURE__ */ new WeakMap();
	function Qi(e, t) {
		if (typeof e == "object" && e) {
			var n = Zi.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: We(t)
			}, Zi.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: We(t)
		};
	}
	var $i = [], ea = 0, ta = null, na = 0, ra = [], ia = 0, aa = null, oa = 1, sa = "";
	function ca(e, t) {
		$i[ea++] = na, $i[ea++] = ta, ta = e, na = t;
	}
	function la(e, t, n) {
		ra[ia++] = oa, ra[ia++] = sa, ra[ia++] = aa, aa = e;
		var r = oa;
		e = sa;
		var i = 32 - ct(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - ct(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, oa = 1 << 32 - ct(t) + i | n << i | r, sa = a + e;
		} else oa = 1 << a | n << i | r, sa = e;
	}
	function ua(e) {
		e.return !== null && (ca(e, 1), la(e, 1, 0));
	}
	function da(e) {
		for (; e === ta;) ta = $i[--ea], $i[ea] = null, na = $i[--ea], $i[ea] = null;
		for (; e === aa;) aa = ra[--ia], ra[ia] = null, sa = ra[--ia], ra[ia] = null, oa = ra[--ia], ra[ia] = null;
	}
	function fa(e, t) {
		ra[ia++] = oa, ra[ia++] = sa, ra[ia++] = aa, oa = t.id, sa = t.overflow, aa = e;
	}
	var pa = null, A = null, j = !1, ma = null, ha = !1, ga = Error(i(519));
	function _a(e) {
		throw Ca(Qi(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), ga;
	}
	function va(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[Nt] = e, t[Pt] = r, n) {
			case "dialog":
				$("cancel", t), $("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				$("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < Rf.length; n++) $(Rf[n], t);
				break;
			case "source":
				$("error", t);
				break;
			case "img":
			case "image":
			case "link":
				$("error", t), $("load", t);
				break;
			case "details":
				$("toggle", t);
				break;
			case "input":
				$("invalid", t), gn(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				$("invalid", t);
				break;
			case "textarea": $("invalid", t), bn(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || $f(t.textContent, n) ? (r.popover != null && ($("beforetoggle", t), $("toggle", t)), r.onScroll != null && $("scroll", t), r.onScrollEnd != null && $("scrollend", t), r.onClick != null && (t.onclick = kn), t = !0) : t = !1, t || _a(e, !0);
	}
	function ya(e) {
		for (pa = e.return; pa;) switch (pa.tag) {
			case 5:
			case 31:
			case 13:
				ha = !1;
				return;
			case 27:
			case 3:
				ha = !0;
				return;
			default: pa = pa.return;
		}
	}
	function ba(e) {
		if (e !== pa) return !1;
		if (!j) return ya(e), j = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || pp(e.type, e.memoizedProps)), n = !n), n && A && _a(e), ya(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			A = dm(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			A = dm(e);
		} else t === 27 ? (t = A, Sp(e.type) ? (e = um, um = null, A = e) : A = t) : A = pa ? lm(e.stateNode.nextSibling) : null;
		return !0;
	}
	function xa() {
		A = pa = null, j = !1;
	}
	function Sa() {
		var e = ma;
		return e !== null && (hd === null ? hd = e : hd.push.apply(hd, e), ma = null), e;
	}
	function Ca(e) {
		ma === null ? ma = [e] : ma.push(e);
	}
	var wa = Oe(null), Ta = null, Ea = null;
	function Da(e, t, n) {
		T(wa, t._currentValue), t._currentValue = n;
	}
	function Oa(e) {
		e._currentValue = wa.current, ke(wa);
	}
	function ka(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function Aa(e, t, n, r) {
		var a = e.child;
		for (a !== null && (a.return = e); a !== null;) {
			var o = a.dependencies;
			if (o !== null) {
				var s = a.child;
				o = o.firstContext;
				e: for (; o !== null;) {
					var c = o;
					o = a;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), ka(o.return, n, e), r || (s = null);
						break e;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if (s = a.return, s === null) throw Error(i(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), ka(s, n, e), s = null;
			} else a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, s = a.alternate, s !== null && (s.lanes |= n), ka(a.return, n, e), s = a.child, s = s === null ? null : s.sibling) : s = a.child;
			if (s !== null) s.return = a;
			else for (s = a; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if (a = s.sibling, a !== null) {
					a.return = s.return, s = a;
					break;
				}
				s = s.return;
			}
			a = s;
		}
	}
	function ja(e, t, n, r) {
		e = null;
		for (var a = t, o = !1; a !== null;) {
			if (!o) {
				if (a.flags & 524288) o = !0;
				else if (a.flags & 262144) break;
			}
			if (a.tag === 10) {
				var s = a.alternate;
				if (s === null) throw Error(i(387));
				if (s = s.memoizedProps, s !== null) {
					var c = a.type;
					Qr(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === Ne.current) {
				if (s = a.alternate, s === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [sh] : e.push(sh));
			}
			a = a.return;
		}
		return e !== null && Aa(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function M(e) {
		for (e = e.firstContext; e !== null;) {
			if (!Qr(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function Ma(e) {
		Ta = e, Ea = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function N(e) {
		return Pa(Ta, e);
	}
	function Na(e, t) {
		return Ta === null && Ma(e), Pa(e, t);
	}
	function Pa(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, Ea === null) {
			if (e === null) throw Error(i(308));
			Ea = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else Ea = Ea.next = t;
		return n;
	}
	var Fa = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, Ia = t.unstable_scheduleCallback, La = t.unstable_NormalPriority, Ra = {
		$$typeof: le,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function za() {
		return {
			controller: new Fa(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function Ba(e) {
		e.refCount--, e.refCount === 0 && Ia(La, function() {
			e.controller.abort();
		});
	}
	function Va(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var Ha = null;
	function Ua(e) {
		var t = e.transitionTypes;
		return e.transitionTypes = null, t;
	}
	var Wa = null, Ga = 0, Ka = 0, qa = null;
	function Ja(e, t) {
		if (Wa === null) {
			var n = Wa = [];
			Ga = 0, Ka = Nf(), qa = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return Ga++, t.then(Ya, Ya), t;
	}
	function Ya() {
		if (--Ga === 0 && (Ha = null, Wa !== null)) {
			qa !== null && (qa.status = "fulfilled");
			var e = Wa;
			Wa = null, Ka = 0, qa = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function Xa(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var Za = C.S;
	C.S = function(e, t) {
		if (vd = Xe(), typeof t == "object" && t && typeof t.then == "function" && Ja(e, t), Ha !== null) for (var n = yf; n !== null;) Va(n, Ha), n = n.next;
		if (n = e.types, n !== null) {
			for (var r = yf; r !== null;) Va(r, n), r = r.next;
			if (Ka !== 0) {
				r = Ha, r === null && (r = Ha = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		Za !== null && Za(e, t);
	};
	var Qa = Oe(null);
	function $a() {
		var e = Qa.current;
		return e === null ? H.pooledCache : e;
	}
	function eo(e, t) {
		t === null ? T(Qa, Qa.current) : T(Qa, t.pool);
	}
	function to() {
		var e = $a();
		return e === null ? null : {
			parent: Ra._currentValue,
			pool: e
		};
	}
	var no = Error(i(460)), ro = Error(i(474)), io = Error(i(542)), P = { then: function() {} };
	function ao(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function oo(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(kn, kn), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, uo(e), e === void 0 && !("reason" in t) ? Error(i(600)) : e;
			default:
				if (typeof t.status == "string") t.then(kn, kn);
				else {
					if (e = H, e !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, uo(e), e;
				}
				throw co = t, no;
		}
	}
	function so(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (co = e, no) : e;
		}
	}
	var co = null;
	function lo() {
		if (co === null) throw Error(i(459));
		var e = co;
		return co = null, e;
	}
	function uo(e) {
		if (e === no || e === io) throw Error(i(483));
	}
	var fo = null, po = 0;
	function mo(e) {
		var t = po;
		return po += 1, fo === null && (fo = []), oo(fo, e, t);
	}
	function ho(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function go(e, t) {
		throw t.$$typeof === S ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function _o(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function a(e, t) {
			return e = Wi(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 0x8000002, n) : (r = r.index, r < n ? (t.flags |= 2, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 0x8000002), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = Ji(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === ae ? (e = d(e, t, n.props.children, r, n.key), ho(e, n), e) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === me && so(i) === t.type) ? (t = a(t, n.props), ho(t, n), t.return = e, t) : (t = Ki(n.type, n.key, n.props, null, e.mode, r), ho(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = Xi(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = qi(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = Ji("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case re: return n = Ki(t.type, t.key, t.props, null, e.mode, n), ho(n, t), n.return = e, n;
					case ie: return t = Xi(t, e.mode, n), t.return = e, t;
					case me: return t = so(t), f(e, t, n);
				}
				if (we(t) || xe(t)) return t = qi(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, mo(t), n);
				if (t.$$typeof === le) return f(e, Na(e, t), n);
				go(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case re: return n.key === i ? l(e, t, n, r) : null;
					case ie: return n.key === i ? u(e, t, n, r) : null;
					case me: return n = so(n), p(e, t, n, r);
				}
				if (we(n) || xe(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, mo(n), r);
				if (n.$$typeof === le) return p(e, t, Na(e, n), r);
				go(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case re: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case ie: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case me: return r = so(r), m(e, t, n, r, i);
				}
				if (we(r) || xe(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, mo(r), i);
				if (r.$$typeof === le) return m(e, t, n, Na(t, r), i);
				go(t, r);
			}
			return null;
		}
		function h(i, a, s, c) {
			for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), j && ca(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return j && ca(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && (_ = g.alternate, _ !== null && d.delete(_.key === null ? h : _.key)), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), j && ca(i, h), l;
		}
		function g(a, s, c, l) {
			if (c == null) throw Error(i(151));
			for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(a, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(a, h), j && ca(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return j && ca(a, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, a, g, v.value, l), v !== null && (e && (_ = v.alternate, _ !== null && h.delete(_.key === null ? g : _.key)), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), j && ca(a, g), u;
		}
		function _(e, r, o, c) {
			if (typeof o == "object" && o && o.type === ae && o.key === null && o.props.ref === void 0 && (o = o.props.children), typeof o == "object" && o) {
				switch (o.$$typeof) {
					case re:
						e: {
							for (var l = o.key; r !== null;) {
								if (r.key === l) {
									if (l = o.type, l === ae) {
										if (r.tag === 7) {
											n(e, r.sibling), c = a(r, o.props.children), ho(c, o), c.return = e, e = c;
											break e;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === me && so(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), ho(c, o), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							o.type === ae ? (c = qi(o.props.children, e.mode, c, o.key), ho(c, o), c.return = e, e = c) : (c = Ki(o.type, o.key, o.props, null, e.mode, c), ho(c, o), c.return = e, e = c);
						}
						return s(e);
					case ie:
						e: {
							for (l = o.key; r !== null;) {
								if (r.key === l) {
									if (r.tag === 4 && r.stateNode.containerInfo === o.containerInfo && r.stateNode.implementation === o.implementation) {
										n(e, r.sibling), c = a(r, o.children || []), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							c = Xi(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case me: return o = so(o), _(e, r, o, c);
				}
				if (we(o)) return h(e, r, o, c);
				if (xe(o)) {
					if (l = xe(o), typeof l != "function") throw Error(i(150));
					return o = l.call(o), g(e, r, o, c);
				}
				if (typeof o.then == "function") return _(e, r, mo(o), c);
				if (o.$$typeof === le) return _(e, r, Na(e, o), c);
				go(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = Ji(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				po = 0;
				var i = _(e, t, n, r);
				return fo = null, i;
			} catch (t) {
				if (t === no || t === io) throw t;
				var a = Hi(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var vo = _o(!0), yo = _o(!1), bo = !1;
	function xo(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function So(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function Co(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function wo(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, V & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = zi(e), Ri(e, null, n), t;
		}
		return k(e, r, t, n), zi(e);
	}
	function To(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, Ot(e, n);
		}
	}
	function Eo(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if (n = n.firstBaseUpdate, n !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
		} else e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var Do = !1;
	function F() {
		if (Do) {
			var e = qa;
			if (e !== null) throw e;
		}
	}
	function Oo(e, t, n, r) {
		Do = !1;
		var i = e.updateQueue;
		bo = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (W & f) === f : (r & f) === f) {
					f !== 0 && f === Ka && (Do = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					e: {
						var m = e, h = s;
						f = t;
						var g = n;
						switch (h.tag) {
							case 1:
								if (m = h.payload, typeof m == "function") {
									d = m.call(g, d, f);
									break e;
								}
								d = m;
								break e;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = h.payload, f = typeof m == "function" ? m.call(g, d, f) : m, f == null) break e;
								d = x({}, d, f);
								break e;
							case 2: bo = !0;
						}
					}
					f = s.callback, f !== null && (e.flags |= 64, p && (e.flags |= 8192), p = i.callbacks, p === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if (s = s.next, s === null) {
					if (s = i.shared.pending, s === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), ld |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function ko(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function Ao(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) ko(n[e], t);
	}
	var jo = Oe(null), Mo = Oe(0);
	function No(e, t) {
		e = sd, T(Mo, e), T(jo, t), sd = e | t.baseLanes;
	}
	function Po() {
		T(Mo, sd), T(jo, jo.current);
	}
	function Fo() {
		sd = Mo.current, ke(jo), ke(Mo);
	}
	var Io = Oe(null), Lo = null;
	function Ro(e) {
		var t = e.alternate;
		T(Uo, Uo.current & 1), T(Io, e), Lo === null && (t === null || jo.current !== null || t.memoizedState !== null) && (Lo = e);
	}
	function zo(e) {
		T(Uo, Uo.current), T(Io, e), Lo === null && (Lo = e);
	}
	function Bo(e) {
		e.tag === 22 ? (T(Uo, Uo.current), T(Io, e), Lo === null && (Lo = e)) : Vo();
	}
	function Vo() {
		T(Uo, Uo.current), T(Io, Io.current);
	}
	function Ho(e) {
		ke(Io), Lo === e && (Lo = null), ke(Uo);
	}
	var Uo = Oe(0);
	function Wo(e, t) {
		T(Io, Io.current), T(Uo, t);
	}
	function Go(e) {
		ke(Uo), ke(Io), Lo === e && (Lo = null);
	}
	function Ko(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || om(n) || sm(n))) return t;
			} else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var qo = 0, I = null, L = null, Jo = null, Yo = !1, Xo = !1, R = !1, Zo = 0, Qo = 0, $o = null, es = 0;
	function ts() {
		throw Error(i(321));
	}
	function ns(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!Qr(e[n], t[n])) return !1;
		return !0;
	}
	function rs(e, t, n, r, i, a) {
		return qo = a, I = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, C.H = e === null || e.memoizedState === null ? bc : xc, R = !1, a = n(r, i), R = !1, Xo && (a = as(t, n, r, i)), is(e), a;
	}
	function is(e) {
		C.H = yc;
		var t = L !== null && L.next !== null;
		if (qo = 0, Jo = L = I = null, Yo = !1, Qo = 0, $o = null, t) throw Error(i(300));
		e === null || Rc || (e = e.dependencies, e !== null && M(e) && (Rc = !0));
	}
	function as(e, t, n, r) {
		I = e;
		var a = 0;
		do {
			if (Xo && ($o = null), Qo = 0, Xo = !1, 25 <= a) throw Error(i(301));
			if (a += 1, Jo = L = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			C.H = Sc, o = t(n, r);
		} while (Xo);
		return o;
	}
	function os() {
		var e = C.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? ps(t) : t, e = e.useState()[0], (L === null ? null : L.memoizedState) !== e && (I.flags |= 1024), t;
	}
	function ss() {
		var e = Zo !== 0;
		return Zo = 0, e;
	}
	function cs(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function ls(e) {
		if (Yo) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			Yo = !1;
		}
		qo = 0, Jo = L = I = null, Xo = !1, Qo = Zo = 0, $o = null;
	}
	function us() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return Jo === null ? I.memoizedState = Jo = e : Jo = Jo.next = e, Jo;
	}
	function ds() {
		if (L === null) {
			var e = I.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = L.next;
		var t = Jo === null ? I.memoizedState : Jo.next;
		if (t !== null) Jo = t, L = e;
		else {
			if (e === null) throw I.alternate === null ? Error(i(467)) : Error(i(310));
			L = e, e = {
				memoizedState: L.memoizedState,
				baseState: L.baseState,
				baseQueue: L.baseQueue,
				queue: L.queue,
				next: null
			}, Jo === null ? I.memoizedState = Jo = e : Jo = Jo.next = e;
		}
		return Jo;
	}
	function fs() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function ps(e) {
		var t = Qo;
		return Qo += 1, $o === null && ($o = []), e = oo($o, e, t), t = I, (Jo === null ? t.memoizedState : Jo.next) === null && (t = t.alternate, C.H = t === null || t.memoizedState === null ? bc : xc), e;
	}
	function ms(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return ps(e);
			if (e.$$typeof === ye) return;
			if (e.$$typeof === le) return N(e);
		}
		throw Error(i(438, String(e)));
	}
	function hs(e) {
		var t = null, n = I.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = I.alternate;
			r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			})));
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = fs(), I.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = _e;
		return t.index++, n;
	}
	function gs(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function _s(e) {
		return vs(ds(), L, e);
	}
	function vs(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(i(311));
		r.lastRenderedReducer = n;
		var a = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			t.baseQueue = a = o, r.pending = null;
		}
		if (o = e.baseState, a === null) e.memoizedState = o;
		else {
			t = a.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (qo & f) === f : (W & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === Ka && (d = !0);
					else if ((qo & p) === p) {
						u = u.next, p === Ka && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, I.lanes |= p, ld |= p;
					f = u.action, R && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, I.lanes |= f, ld |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !Qr(o, e.memoizedState) && (Rc = !0, d && (n = qa, n !== null))) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function ys(e) {
		var t = ds(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			Qr(o, t.memoizedState) || (Rc = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function bs(e, t, n) {
		var r = I, a = ds(), o = j;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !Qr((L || a).memoizedState, n);
		if (s && (a.memoizedState = n, Rc = !0), a = a.queue, Gs(Cs.bind(null, r, a, e), [e]), e = a.getSnapshot !== t || s || Jo !== null && !!(Jo.memoizedState.tag & 1), Bs(e ? 9 : 8, { destroy: void 0 }, Ss.bind(null, r, a, n, t), null), e) {
			if (r.flags |= 2048, H === null) throw Error(i(349));
			o || qo & 127 || xs(r, t, n);
		}
		return n;
	}
	function xs(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = I.updateQueue, t === null ? (t = fs(), I.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function Ss(e, t, n, r) {
		t.value = n, t.getSnapshot = r, ws(t) && Ts(e);
	}
	function Cs(e, t, n) {
		return n(function() {
			ws(t) && Ts(e);
		});
	}
	function ws(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !Qr(e, n);
		} catch {
			return !0;
		}
	}
	function Ts(e) {
		var t = Li(e, 2);
		t !== null && Id(t, e, 2);
	}
	function Es(e) {
		var t = us();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), R) {
				st(!0);
				try {
					n();
				} finally {
					st(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: gs,
			lastRenderedState: e
		}, t;
	}
	function Ds(e, t, n, r) {
		return e.baseState = n, vs(e, L, typeof r == "function" ? r : gs);
	}
	function Os(e, t, n, r, a) {
		if (gc(e)) throw Error(i(485));
		if (e = t.action, e !== null) {
			var o = {
				payload: a,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			C.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, ks(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function ks(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = C.T, o = {};
			o.types = a === null ? null : a.types, C.T = o;
			try {
				var s = n(i, r), c = C.S;
				c !== null && c(o, s), As(e, t, s);
			} catch (n) {
				Ms(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), C.T = a;
			}
		} else try {
			a = n(i, r), As(e, t, a);
		} catch (n) {
			Ms(e, t, n);
		}
	}
	function As(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			js(e, t, n);
		}, function(n) {
			return Ms(e, t, n);
		}) : js(e, t, n);
	}
	function js(e, t, n) {
		t.status = "fulfilled", t.value = n, Ns(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, ks(e, n)));
	}
	function Ms(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, Ns(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function Ns(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function Ps(e, t) {
		return t;
	}
	function Fs(e, t) {
		if (j) {
			var n = H.formState;
			if (n !== null) {
				e: {
					var r = I;
					if (j) {
						if (A) {
							t: {
								for (var i = A, a = ha; i.nodeType !== 8;) if (!a || (i = lm(i.nextSibling), i === null)) {
									i = null;
									break t;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								A = lm(i.nextSibling), r = i.data === "F!";
								break e;
							}
						}
						_a(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = us(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Ps,
			lastRenderedState: t
		}, n.queue = r, n = pc.bind(null, I, r), r.dispatch = n, r = Es(!1), a = hc.bind(null, I, !1, r.queue), r = us(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = Os.bind(null, I, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function Is(e) {
		return Ls(ds(), L, e);
	}
	function Ls(e, t, n) {
		if (t = vs(e, t, Ps)[0], e = _s(gs)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = ps(t);
		} catch (e) {
			throw e === no ? io : e;
		}
		else r = t;
		t = ds();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (I.flags |= 2048, Bs(9, { destroy: void 0 }, Rs.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function Rs(e, t) {
		e.action = t;
	}
	function zs(e) {
		var t = ds(), n = L;
		if (n !== null) return Ls(t, n, e);
		ds(), t = t.memoizedState, n = ds();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function Bs(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = I.updateQueue, t === null && (t = fs(), I.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function Vs() {
		return ds().memoizedState;
	}
	function Hs(e, t, n, r) {
		var i = us();
		I.flags |= e, i.memoizedState = Bs(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function Us(e, t, n, r) {
		var i = ds();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		L !== null && r !== null && ns(r, L.memoizedState.deps) ? i.memoizedState = Bs(t, a, n, r) : (I.flags |= e, i.memoizedState = Bs(1 | t, a, n, r));
	}
	function Ws(e, t) {
		Hs(8390656, 8, e, t);
	}
	function Gs(e, t) {
		Us(2048, 8, e, t);
	}
	function Ks(e) {
		I.flags |= 4;
		var t = I.updateQueue;
		if (t === null) t = fs(), I.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function qs(e) {
		var t = ds().memoizedState;
		return Ks({
			ref: t,
			nextImpl: e
		}), function() {
			if (V & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function Js(e, t) {
		return Us(4, 2, e, t);
	}
	function Ys(e, t) {
		return Us(4, 4, e, t);
	}
	function Xs(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function Zs(e, t, n) {
		n = n == null ? null : n.concat([e]), Us(4, 4, Xs.bind(null, t, e), n);
	}
	function Qs() {}
	function $s(e, t) {
		var n = ds();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && ns(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function ec(e, t) {
		var n = ds();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && ns(t, r[1])) return r[0];
		if (r = e(), R) {
			st(!0);
			try {
				e();
			} finally {
				st(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function tc(e, t, n) {
		return n === void 0 || qo & 0x40000000 && !(W & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = Pd(), I.lanes |= e, ld |= e, n);
	}
	function nc(e, t, n, r) {
		return Qr(n, t) ? n : jo.current === null ? !(qo & 106) || qo & 0x40000000 && !(W & 261930) ? (Rc = !0, e.memoizedState = n) : (e = Pd(), I.lanes |= e, ld |= e, t) : (e = tc(e, n, r), Qr(e, t) || (Rc = !0), e);
	}
	function rc(e, t, n, r, i) {
		var a = w.p;
		w.p = a !== 0 && 8 > a ? a : 8;
		var o = C.T, s = {};
		s.types = o === null ? null : o.types, C.T = s, hc(e, !1, t, n);
		try {
			var c = i(), l = C.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? mc(e, t, Xa(c, r), Nd(e)) : mc(e, t, r, Nd(e));
		} catch (n) {
			mc(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, Nd());
		} finally {
			w.p = a, o !== null && s.types !== null && (o.types = s.types), C.T = o;
		}
	}
	function ic() {}
	function ac(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		rc(e, oc(e).queue, t, Te, n === null ? ic : function() {
			return sc(e), n(r);
		});
	}
	function oc(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: Te,
			baseState: Te,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: gs,
				lastRenderedState: Te
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: gs,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function sc(e) {
		var t = oc(e);
		t.next === null && (t = e.alternate.memoizedState), mc(e, t.next.queue, {}, Nd());
	}
	function cc() {
		return N(sh);
	}
	function lc() {
		return ds().memoizedState;
	}
	function uc() {
		return ds().memoizedState;
	}
	function dc(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = Nd();
					e = Co(n);
					var r = wo(t, e, n);
					r !== null && (Id(r, t, n), To(r, t, n)), t = { cache: za() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function fc(e, t, n) {
		var r = Nd();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, gc(e) ? _c(t, n) : (n = Ii(e, t, n, r), n !== null && (Id(n, e, r), vc(n, t, r)));
	}
	function pc(e, t, n) {
		mc(e, t, n, Nd());
	}
	function mc(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (gc(e)) _c(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, Qr(s, o)) return k(e, t, i, 0), H === null && Fi(), !1;
			} catch {}
			if (n = Ii(e, t, i, r), n !== null) return Id(n, e, r), vc(n, t, r), !0;
		}
		return !1;
	}
	function hc(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: Nf(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, gc(e)) {
			if (t) throw Error(i(479));
		} else t = Ii(e, n, r, 2), t !== null && Id(t, e, 2);
	}
	function gc(e) {
		var t = e.alternate;
		return e === I || t !== null && t === I;
	}
	function _c(e, t) {
		Xo = Yo = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function vc(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, Ot(e, n);
		}
	}
	var yc = {
		readContext: N,
		use: ms,
		useCallback: ts,
		useContext: ts,
		useEffect: ts,
		useImperativeHandle: ts,
		useLayoutEffect: ts,
		useInsertionEffect: ts,
		useMemo: ts,
		useReducer: ts,
		useRef: ts,
		useState: ts,
		useDebugValue: ts,
		useDeferredValue: ts,
		useTransition: ts,
		useSyncExternalStore: ts,
		useId: ts,
		useHostTransitionStatus: ts,
		useFormState: ts,
		useActionState: ts,
		useOptimistic: ts,
		useMemoCache: ts,
		useCacheRefresh: ts,
		useEffectEvent: ts
	}, bc = {
		readContext: N,
		use: ms,
		useCallback: function(e, t) {
			return us().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: N,
		useEffect: Ws,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), Hs(4194308, 4, Xs.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return Hs(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			Hs(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = us();
			t = t === void 0 ? null : t;
			var r = e();
			if (R) {
				st(!0);
				try {
					e();
				} finally {
					st(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = us();
			if (n !== void 0) {
				var i = n(t);
				if (R) {
					st(!0);
					try {
						n(t);
					} finally {
						st(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = fc.bind(null, I, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = us();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = Es(e);
			var t = e.queue, n = pc.bind(null, I, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: Qs,
		useDeferredValue: function(e, t) {
			return tc(us(), e, t);
		},
		useTransition: function() {
			var e = Es(!1);
			return e = rc.bind(null, I, e.queue, !0, !1), us().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = I, a = us();
			if (j) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), H === null) throw Error(i(349));
				W & 127 || xs(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, Ws(Cs.bind(null, r, o, e), [e]), r.flags |= 2048, Bs(9, { destroy: void 0 }, Ss.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = us(), t = H.identifierPrefix;
			if (j) {
				var n = sa, r = oa;
				n = (r & ~(1 << 32 - ct(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Zo++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = es++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: cc,
		useFormState: Fs,
		useActionState: Fs,
		useOptimistic: function(e) {
			var t = us();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = hc.bind(null, I, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: hs,
		useCacheRefresh: function() {
			return us().memoizedState = dc.bind(null, I);
		},
		useEffectEvent: function(e) {
			var t = us(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (V & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, xc = {
		readContext: N,
		use: ms,
		useCallback: $s,
		useContext: N,
		useEffect: Gs,
		useImperativeHandle: Zs,
		useInsertionEffect: Js,
		useLayoutEffect: Ys,
		useMemo: ec,
		useReducer: _s,
		useRef: Vs,
		useState: function() {
			return _s(gs);
		},
		useDebugValue: Qs,
		useDeferredValue: function(e, t) {
			return nc(ds(), L.memoizedState, e, t);
		},
		useTransition: function() {
			var e = _s(gs)[0], t = ds().memoizedState;
			return [typeof e == "boolean" ? e : ps(e), t];
		},
		useSyncExternalStore: bs,
		useId: lc,
		useHostTransitionStatus: cc,
		useFormState: Is,
		useActionState: Is,
		useOptimistic: function(e, t) {
			return Ds(ds(), L, e, t);
		},
		useMemoCache: hs,
		useCacheRefresh: uc,
		useEffectEvent: qs
	}, Sc = {
		readContext: N,
		use: ms,
		useCallback: $s,
		useContext: N,
		useEffect: Gs,
		useImperativeHandle: Zs,
		useInsertionEffect: Js,
		useLayoutEffect: Ys,
		useMemo: ec,
		useReducer: ys,
		useRef: Vs,
		useState: function() {
			return ys(gs);
		},
		useDebugValue: Qs,
		useDeferredValue: function(e, t) {
			var n = ds();
			return L === null ? tc(n, e, t) : nc(n, L.memoizedState, e, t);
		},
		useTransition: function() {
			var e = ys(gs)[0], t = ds().memoizedState;
			return [typeof e == "boolean" ? e : ps(e), t];
		},
		useSyncExternalStore: bs,
		useId: lc,
		useHostTransitionStatus: cc,
		useFormState: zs,
		useActionState: zs,
		useOptimistic: function(e, t) {
			var n = ds();
			return L === null ? (n.baseState = e, [e, n.queue.dispatch]) : Ds(n, L, e, t);
		},
		useMemoCache: hs,
		useCacheRefresh: uc,
		useEffectEvent: qs
	};
	function Cc(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : x({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var wc = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = Nd(), i = Co(r);
			i.payload = t, n != null && (i.callback = n), t = wo(e, i, r), t !== null && (Id(t, e, r), To(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = Nd(), i = Co(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = wo(e, i, r), t !== null && (Id(t, e, r), To(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = Nd(), r = Co(n);
			r.tag = 2, t != null && (r.callback = t), t = wo(e, r, n), t !== null && (Id(t, e, n), To(t, e, n));
		}
	};
	function Tc(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !$r(n, r) || !$r(i, a) : !0;
	}
	function Ec(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && wc.enqueueReplaceState(t, t.state, null);
	}
	function Dc(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = x({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function Oc(e) {
		ji(e);
	}
	function kc(e) {
		console.error(e);
	}
	function Ac(e) {
		ji(e);
	}
	function jc(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Mc(e, t, n) {
		try {
			(0, e.onCaughtError)(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Nc(e, t, n) {
		return n = Co(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			jc(e, t);
		}, n;
	}
	function Pc(e) {
		return e = Co(e), e.tag = 3, e;
	}
	function Fc(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				Mc(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			Mc(t, n, r), typeof i != "function" && (xd === null ? xd = /* @__PURE__ */ new Set([this]) : xd.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function Ic(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && ja(t, n, a, !0), n = Io.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return Lo === null ? Jd() : n.alternate === null && cd === 0 && (cd = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === P ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), pf(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === P ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), pf(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return pf(e, r, a), Jd(), !1;
		}
		if (j) return t = Io.current, t === null ? (r !== ga && (t = Error(i(423), { cause: r }), Ca(Qi(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = Qi(r, n), a = Nc(e.stateNode, r, a), Eo(e, a), cd !== 4 && (cd = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== ga && (e = Error(i(422), { cause: r }), Ca(Qi(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = Qi(o, n), md === null ? md = [o] : md.push(o), cd !== 4 && (cd = 2), t === null) return !0;
		r = Qi(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = Nc(n.stateNode, r, e), Eo(n, e), !1;
				case 1:
					if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (xd === null || !xd.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = Pc(a), Fc(a, e, n, r), Eo(n, a), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var Lc = Error(i(461)), Rc = !1;
	function zc(e, t, n, r) {
		t.child = e === null ? yo(t, null, n, r) : vo(t, e.child, n, r);
	}
	function Bc(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return Ma(t), r = rs(e, t, n, o, a, i), s = ss(), e !== null && !Rc ? (cs(e, t, i), ml(e, t, i)) : (j && s && ua(t), t.flags |= 1, zc(e, t, r, i), t.child);
	}
	function Vc(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !Ui(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, Hc(e, t, a, r, i)) : (e = Ki(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !hl(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? $r : n, n(o, r) && e.ref === t.ref) return ml(e, t, i);
		}
		return t.flags |= 1, e = Wi(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function Hc(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if ($r(a, r) && e.ref === t.ref) {
				if (Rc = !1, t.pendingProps = r = a, hl(e, i)) e.flags & 131072 && (Rc = !0);
				else return t.lanes = e.lanes, ml(e, t, i);
			}
		}
		return Xc(e, t, n, r, i);
	}
	function Uc(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return Gc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && eo(t, a === null ? null : a.cachePool), a === null ? Po() : No(t, a), Bo(t);
			else return r = t.lanes = 536870912, Gc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && eo(t, null), Po(), Vo()) : (eo(t, a.cachePool), No(t, a), Vo(), t.memoizedState = null);
		return zc(e, t, i, n), t.child;
	}
	function Wc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function Gc(e, t, n, r, i) {
		var a = $a();
		return a = a === null ? null : {
			parent: Ra._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && eo(t, null), Po(), Bo(t), e !== null && ja(e, t, r, !0), t.childLanes = i, null;
	}
	function Kc(e, t) {
		return t = al({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function qc(e, t, n) {
		return vo(t, e.child, null, n), e = Kc(t, t.pendingProps), e.flags |= 2, Ho(t), t.memoizedState = null, e;
	}
	function Jc(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (j) {
				if (r.mode === "hidden") return e = Kc(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, Wc(null, e);
				if (zo(t), (e = A) ? (e = am(e, ha), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: aa === null ? null : {
						id: oa,
						overflow: sa
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Yi(e), n.return = t, t.child = n, pa = t, A = null)) : e = null, e === null) throw _a(t);
				return t.lanes = 536870912, null;
			}
			return Kc(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (zo(t), a) {
				if (t.flags & 256) t.flags &= -257, t = qc(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (Rc || ja(e, t, n, !1), a = (n & e.childLanes) !== 0, Rc || a) {
				if (jo.current === null) {
					if (r = H, r !== null && (s = E(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, Li(e, s), Id(r, e, s), Lc;
					Jd();
				}
				t = qc(e, t, n);
			} else e = o.treeContext, A = lm(s.nextSibling), pa = t, j = !0, ma = null, ha = !1, e !== null && fa(t, e), t = Kc(t, r), t.flags |= 0x8001000;
			return t;
		}
		return e = Wi(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function Yc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function Xc(e, t, n, r, i) {
		return Ma(t), n = rs(e, t, n, r, void 0, i), r = ss(), e !== null && !Rc ? (cs(e, t, i), ml(e, t, i)) : (j && r && ua(t), t.flags |= 1, zc(e, t, n, i), t.child);
	}
	function Zc(e, t, n, r, i, a) {
		return Ma(t), t.updateQueue = null, n = as(t, r, n, i), is(e), r = ss(), e !== null && !Rc ? (cs(e, t, a), ml(e, t, a)) : (j && r && ua(t), t.flags |= 1, zc(e, t, n, a), t.child);
	}
	function Qc(e, t, n, r, i) {
		if (Ma(t), t.stateNode === null) {
			var a = Bi, o = n.contextType;
			typeof o == "object" && o && (a = N(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = wc, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, xo(t), o = n.contextType, a.context = typeof o == "object" && o ? N(o) : Bi, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (Cc(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && wc.enqueueReplaceState(a, a.state, null), Oo(t, r, a, i), F(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = Dc(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = Bi, typeof u == "object" && u && (o = N(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && Ec(t, a, r, o), bo = !1;
			var f = t.memoizedState;
			a.state = f, Oo(t, r, a, i), F(), l = t.memoizedState, s || f !== l || bo ? (typeof d == "function" && (Cc(t, n, d, r), l = t.memoizedState), (c = bo || Tc(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, So(e, t), o = t.memoizedProps, u = Dc(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = Bi, typeof l == "object" && l && (c = N(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && Ec(t, a, r, c), bo = !1, f = t.memoizedState, a.state = f, Oo(t, r, a, i), F();
			var p = t.memoizedState;
			o !== d || f !== p || bo || e !== null && e.dependencies !== null && M(e.dependencies) ? (typeof s == "function" && (Cc(t, n, s, r), p = t.memoizedState), (u = bo || Tc(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && M(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, Yc(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = vo(t, e.child, null, i), t.child = vo(t, null, n, i)) : zc(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = ml(e, t, i), e;
	}
	function $c(e, t, n, r) {
		return xa(), t.flags |= 256, zc(e, t, n, r), t.child;
	}
	var el = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function tl(e) {
		return {
			baseLanes: e,
			cachePool: to()
		};
	}
	function nl(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= fd), e;
	}
	function rl(e, t, n) {
		var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
		if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(Uo.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (j) {
				if (i ? Ro(t) : Vo(), (e = A) ? (e = am(e, ha), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: aa === null ? null : {
						id: oa,
						overflow: sa
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Yi(e), n.return = t, t.child = n, pa = t, A = null)) : e = null, e === null) throw _a(t);
				return t.lanes = sm(e) ? 32 : 536870912, null;
			}
			return a = r.children, r = r.fallback, i ? (Vo(), i = t.mode, a = al({
				mode: "hidden",
				children: a
			}, i), r = qi(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = tl(n), r.childLanes = nl(e, o, n), t.memoizedState = el, Wc(null, r)) : (Ro(t), il(t, a));
		}
		var s = e.memoizedState;
		if (s !== null) {
			var c = s.dehydrated;
			if (c !== null) return sl(e, t, a, o, r, c, s, n);
		}
		return i ? (Vo(), i = r.fallback, a = t.mode, s = e.child, c = s.sibling, r = Wi(s, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = s.subtreeFlags & 0x47f00000, c === null ? (i = qi(i, a, n, null), i.flags |= 2) : i = Wi(c, i), i.return = t, r.return = t, r.sibling = i, t.child = r, Wc(null, r), r = t.child, i = e.child.memoizedState, i === null ? i = tl(n) : (a = i.cachePool, a === null ? a = to() : (s = Ra._currentValue, a = a.parent === s ? a : {
			parent: s,
			pool: s
		}), i = {
			baseLanes: i.baseLanes | n,
			cachePool: a
		}), r.memoizedState = i, r.childLanes = nl(e, o, n), t.memoizedState = el, Wc(e.child, r)) : (Ro(t), n = e.child, e = n.sibling, n = Wi(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function il(e, t) {
		return t = al({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function al(e, t) {
		return e = Hi(22, e, null, t), e.lanes = 0, e;
	}
	function ol(e, t, n) {
		return vo(t, e.child, null, n), e = il(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function sl(e, t, n, r, a, o, s, c) {
		if (n) return t.flags & 256 ? (Ro(t), t.flags &= -257, ol(e, t, c)) : t.memoizedState === null ? (Vo(), o = a.fallback, s = t.mode, a = al({
			mode: "visible",
			children: a.children
		}, s), o = qi(o, s, c, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, vo(t, e.child, null, c), a = t.child, a.memoizedState = tl(c), a.childLanes = nl(e, r, c), t.memoizedState = el, Wc(null, a)) : (Vo(), t.child = e.child, t.flags |= 128, null);
		if (Ro(t), sm(o)) {
			if (r = o.nextSibling && o.nextSibling.dataset, r) var l = r.dgst;
			return r = l, r !== "" && (a = Error(i(419)), a.stack = "", a.digest = r, Ca({
				value: a,
				source: null,
				stack: null
			})), ol(e, t, c);
		}
		if (Rc || ja(e, t, c, !1), r = (c & e.childLanes) !== 0, Rc || r) {
			if (jo.current !== null) return ol(e, t, c);
			if (r = H, r !== null && (a = E(r, c), a !== 0 && a !== s.retryLane)) throw s.retryLane = a, Li(e, a), Id(r, e, a), Lc;
			return om(o) || Jd(), ol(e, t, c);
		}
		return om(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, A = lm(o.nextSibling), pa = t, j = !0, ma = null, ha = !1, e !== null && fa(t, e), t = il(t, a.children), t.flags |= 0x8001000, t);
	}
	function cl(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), ka(e.return, t, n);
	}
	function ll(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && Ko(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function ul(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function dl(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function fl(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = Uo.current;
		if (t.flags & 128) return Wo(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, Wo(t, o), i === "backwards" && e !== null ? (dl(e), zc(e, t, r, n), dl(e)) : zc(e, t, r, n), r = j ? na : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && cl(e, n, t);
			else if (e.tag === 19) cl(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break e;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "backwards":
				n = ll(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, dl(t)), ul(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && Ko(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				ul(t, !0, n, null, a, r);
				break;
			case "together":
				ul(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: n = ll(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), ul(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function pl(e, t, n) {
		var r = t.pendingProps;
		return Da(t, t.type, r.value), zc(e, t, r.children, n), t.child;
	}
	function ml(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), ld |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (ja(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = Wi(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Wi(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function hl(e, t) {
		return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && M(e)));
	}
	function gl(e, t, n) {
		switch (t.tag) {
			case 3:
				Pe(t, t.stateNode.containerInfo), Da(t, Ra, e.memoizedState.cache), xa();
				break;
			case 27:
			case 5:
				Ie(t);
				break;
			case 4:
				Pe(t, t.stateNode.containerInfo);
				break;
			case 10:
				Da(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, zo(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) {
					if (r.dehydrated !== null) return Ro(t), t.flags |= 128, null;
					r = ja(e, t, n, !1);
					var i = t.child.childLanes;
					return r || (n & i) !== 0 ? rl(e, t, n) : (Ro(t), e = ml(e, t, n), e === null ? null : e.sibling);
				}
				Ro(t);
				break;
			case 19:
				if (t.flags & 128) return fl(e, t, n);
				if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (ja(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return fl(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Wo(t, Uo.current), r) break;
				return null;
			case 22: return t.lanes = 0, Uc(e, t, n, t.pendingProps);
			case 24: Da(t, Ra, e.memoizedState.cache);
		}
		return ml(e, t, n);
	}
	function _l(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) Rc = !0;
			else {
				if (!hl(e, n) && !(t.flags & 128)) return Rc = !1, gl(e, t, n);
				Rc = !!(e.flags & 131072);
			}
		} else Rc = !1, j && t.flags & 1048576 && la(t, na, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = so(t.elementType), t.type = e, typeof e == "function") Ui(e) ? (r = Dc(e, r), t.tag = 1, t = Qc(null, t, e, r, n)) : (t.tag = 0, t = Xc(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === ue) {
								t.tag = 11, t = Bc(null, t, e, r, n);
								break e;
							}
							if (a === pe) {
								t.tag = 14, t = Vc(null, t, e, r, n);
								break e;
							}
							if (a === le) {
								t.tag = 10, t.type = e, t = pl(null, t, n);
								break e;
							}
						}
						throw t = Ce(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return Xc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = Dc(r, t.pendingProps), Qc(e, t, r, a, n);
			case 3:
				e: {
					if (Pe(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, So(e, t), Oo(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, Da(t, Ra, r), r !== o.cache && Aa(t, [Ra], n, !0), F(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = $c(e, t, r, n);
							break e;
						}
						if (r !== a) {
							a = Qi(Error(i(424)), t), Ca(a), t = $c(e, t, r, n);
							break e;
						}
						for (e = t.stateNode.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, A = lm(e.firstChild), pa = t, j = !0, ma = null, ha = !0, n = yo(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
					} else {
						if (xa(), r === a) {
							t = ml(e, t, n);
							break e;
						}
						zc(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return Yc(e, t), e === null ? (n = Nm(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : j || (t.stateNode = fp(t.type, t.pendingProps, Me.current, t)) : t.memoizedState = Nm(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return Ie(t), e === null && j && (r = t.stateNode = hm(t.type, t.pendingProps, Me.current), pa = t, ha = !0, a = A, Sp(t.type) ? (um = a, A = lm(r.firstChild)) : A = a), zc(e, t, t.pendingProps.children, n), Yc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && j && ((a = r = A) && (r = rm(r, t.type, t.pendingProps, ha), r === null ? a = !1 : (t.stateNode = r, pa = t, A = lm(r.firstChild), ha = !1, a = !0)), a || _a(t)), Ie(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, pp(a, o) ? r = null : s !== null && pp(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = rs(e, t, os, null, null, n), sh._currentValue = a), Yc(e, t), zc(e, t, r, n), t.child;
			case 6: return e === null && j && ((e = n = A) && (n = im(n, t.pendingProps, ha), n === null ? e = !1 : (t.stateNode = n, pa = t, A = null, e = !0)), e || _a(t)), null;
			case 13: return rl(e, t, n);
			case 4: return Pe(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = vo(t, null, r, n) : zc(e, t, r, n), t.child;
			case 11: return Bc(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, Yc(e, t), zc(e, t, r, n), t.child;
			case 8:
			case 12: return zc(e, t, t.pendingProps.children, n), t.child;
			case 10: return pl(e, t, n);
			case 9: return a = t.type._context, r = t.pendingProps.children, Ma(t), a = N(a), r = r(a), t.flags |= 1, zc(e, t, r, n), t.child;
			case 14: return Vc(e, t, t.type, t.pendingProps, n);
			case 15: return Hc(e, t, t.type, t.pendingProps, n);
			case 19: return fl(e, t, n);
			case 31: return Jc(e, t, n);
			case 22: return Uc(e, t, n, t.pendingProps);
			case 24: return Ma(t), r = N(Ra), e === null ? (a = $a(), a === null && (a = H, o = za(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, xo(t), Da(t, Ra, a)) : ((e.lanes & n) !== 0 && (So(e, t), Oo(t, null, null, n), F()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, Da(t, Ra, r), r !== a.cache && Aa(t, [Ra], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), Da(t, Ra, r))), zc(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), r = t.pendingProps, r.name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : j && ua(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : Yc(e, t), zc(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function vl(e) {
		e.flags |= 4;
	}
	function yl(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? Jm(t, r) : Jm(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (Gd()) e.flags |= 8192;
				else throw co = P, ro;
			}
		} else e.flags &= -16777217;
	}
	function bl(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Ym(t)) {
			if (Gd()) e.flags |= 8192;
			else throw co = P, ro;
		}
	}
	function xl(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : Ct(), e.lanes |= t, pd |= t);
	}
	function Sl(e, t) {
		if (!j) switch (e.tailMode) {
			case "visible": break;
			case "collapsed":
				for (var n = e.tail, r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
				break;
			default:
				for (t = e.tail, n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
		}
	}
	function Cl(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function wl(e, t, n) {
		var r = t.pendingProps;
		switch (da(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14:
			case 1: return Cl(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), Oa(Ra), Fe(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (ba(t) ? vl(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Sa())), Cl(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (vl(t), o === null ? (Cl(t), yl(t, a, null, r, n)) : (Cl(t), bl(t, o))) : o ? o === e.memoizedState ? (Cl(t), t.flags &= -16777217) : (vl(t), Cl(t), bl(t, o)) : (e = e.memoizedProps, e !== r && vl(t), Cl(t), yl(t, a, e, r, n)), null;
			case 27:
				if (Le(t), n = Me.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && vl(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return Cl(t), t.subtreeFlags &= -33554433, null;
					}
					e = Ae.current, ba(t) ? va(t, e) : (e = hm(a, r, n), t.stateNode = e, vl(t));
				}
				return Cl(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (Le(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && vl(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return Cl(t), t.subtreeFlags &= -33554433, null;
					}
					if (o = Ae.current, ba(t)) va(t, o);
					else {
						var s = lp(Me.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", a);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
								break;
							default: switch (a) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", a);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(a, { is: r.is }) : s.createElement(a);
							}
						}
						o[Nt] = t, o[Pt] = r;
						e: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break e;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						switch (t.stateNode = o, np(o, a, r), a) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break;
							case "img":
								r = !0;
								break;
							default: r = !1;
						}
						r && vl(t);
					}
				}
				return Cl(t), t.subtreeFlags &= -33554433, yl(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && vl(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = Me.current, ba(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, a = pa, a !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[Nt] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || $f(e.nodeValue, n)), e || _a(t, !0);
					} else e = lp(e).createTextNode(r), e[Nt] = t, t.stateNode = e;
				}
				return Cl(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = ba(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(557));
							e[Nt] = t;
						} else xa(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						Cl(t), e = !1;
					} else n = Sa(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (Ho(t), t) : (Ho(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return Cl(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = ba(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(i(317));
							a[Nt] = t;
						} else xa(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						Cl(t), a = !1;
					} else a = Sa(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (Ho(t), t) : (Ho(t), null);
				}
				return Ho(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), xl(t, t.updateQueue), Cl(t), null);
			case 4: return Fe(), e === null && Uf(t.stateNode.containerInfo), t.flags |= 67108864, Cl(t), null;
			case 10: return Oa(t.type), Cl(t), null;
			case 19:
				if (Go(t), r = t.memoizedState, r === null) return Cl(t), null;
				if (a = !!(t.flags & 128), o = r.rendering, o === null) {
					if (a) Sl(r, !1);
					else {
						if (cd !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (o = Ko(e), o !== null) {
								for (t.flags |= 128, Sl(r, !1), e = o.updateQueue, t.updateQueue = e, xl(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) Gi(n, e), n = n.sibling;
								return Wo(t, Uo.current & 1 | 2), j && ca(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && Xe() > yd && (t.flags |= 128, a = !0, Sl(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if (e = Ko(o), e !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, xl(t, e), Sl(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !o.alternate && !j) return Cl(t), null;
						} else 2 * Xe() - r.renderingStartTime > yd && n !== 536870912 && (t.flags |= 128, a = !0, Sl(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (o.sibling = t.child, t.child = o) : (e = r.last, e === null ? t.child = o : e.sibling = o, r.last = o);
				}
				if (r.tail !== null) {
					e = r.tail;
					e: {
						for (n = e; n !== null;) {
							if (n.alternate !== null) {
								n = !1;
								break e;
							}
							n = n.sibling;
						}
						n = !0;
					}
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = Xe(), e.sibling = null, o = Uo.current, o = a ? o & 1 | 2 : o & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || j ? Wo(t, o) : (n = o, T(Io, t), T(Uo, n), Lo === null && (Lo = t)), j && ca(t, r.treeForkCount), e;
				}
				return Cl(t), null;
			case 22:
			case 23: return Ho(t), Fo(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (Cl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Cl(t), n = t.updateQueue, n !== null && xl(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && ke(Qa), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Oa(Ra), Cl(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, Cl(t), null;
		}
		throw Error(i(156, t.tag));
	}
	function Tl(e, t) {
		switch (da(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return Oa(Ra), Fe(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return Le(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (Ho(t), t.alternate === null) throw Error(i(340));
					xa();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (Ho(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					xa();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return Go(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return Fe(), null;
			case 10: return Oa(t.type), null;
			case 22:
			case 23: return Ho(t), Fo(), e !== null && ke(Qa), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return Oa(Ra), null;
			default: return null;
		}
	}
	function El(e, t) {
		switch (da(t), t.tag) {
			case 3:
				Oa(Ra), Fe();
				break;
			case 26:
			case 27:
			case 5:
				Le(t);
				break;
			case 4:
				Fe();
				break;
			case 31:
				t.memoizedState !== null && Ho(t);
				break;
			case 13:
				Ho(t);
				break;
			case 19:
				Go(t);
				break;
			case 10:
				Oa(t.type);
				break;
			case 22:
			case 23:
				Ho(t), Fo(), e !== null && ke(Qa);
				break;
			case 24: Oa(Ra);
		}
	}
	function Dl(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			ff(t, t.return, e);
		}
	}
	function Ol(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								ff(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			ff(t, t.return, e);
		}
	}
	function kl(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				Ao(t, n);
			} catch (t) {
				ff(e, e.return, t);
			}
		}
	}
	function Al(e, t, n) {
		n.props = Dc(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			ff(e, t, n);
		}
	}
	function jl(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						var i = e.stateNode, a = Oi(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = Pp(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new Fp(e);
							f(e.child, !1, Qp, o, void 0, void 0), e.stateNode = o;
						}
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			ff(e, t, n);
		}
	}
	function Ml(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				ff(e, t, n);
			} finally {
				e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				ff(e, t, n);
			}
			else n.current = null;
		}
	}
	function Nl(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) em(e.stateNode, t[n]);
	}
	function Pl(e) {
		for (var t = e.return; t !== null && (Ll(t) && em(e.stateNode, t.stateNode), !Il(t));) t = t.return;
	}
	function Fl(e) {
		for (var t = e.return; t !== null && (Ll(t) && tm(e.stateNode, t.stateNode), !Il(t));) t = t.return;
	}
	function Il(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function Ll(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function Rl(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			ff(e, e.return, t);
		}
	}
	function zl(e, t, n) {
		try {
			var r = e.stateNode;
			ip(r, e.type, n, t), r[Pt] = t;
		} catch (t) {
			ff(e, e.return, t);
		}
	}
	function Bl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Sp(e.type) || e.tag === 4;
	}
	function Vl(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || Bl(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && Sp(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function Hl(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(i), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = kn)), Nl(e, r), O = !0;
		else if (i !== 4 && (i === 27 && (Nl(e, r), r = null, Sp(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null)) for (Hl(e, t, n, r), e = e.sibling; e !== null;) Hl(e, t, n, r), e = e.sibling;
	}
	function Ul(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), Nl(e, r), O = !0;
		else if (i !== 4 && (i === 27 && (Nl(e, r), r = null, Sp(e.type) && (n = e.stateNode)), e = e.child, e !== null)) for (Ul(e, t, n, r), e = e.sibling; e !== null;) Ul(e, t, n, r), e = e.sibling;
	}
	function Wl(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			np(t, r, n), t[Nt] = e, t[Pt] = n;
		} catch (t) {
			ff(e, e.return, t);
		}
	}
	var Gl = !1, Kl = null;
	function ql(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (Gl = !0);
	}
	var Jl = null;
	function Yl() {
		var e = Jl;
		return Jl = null, e;
	}
	var Xl = 0;
	function Zl(e, t, n, r, i) {
		return Xl = 0, Ql(e.child, t, n, r, i);
	}
	function Ql(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = Op(o);
					r.push(s), s.view && (a = !0);
				} else a || Op(o).view && (a = !0);
				Gl = !0, Tp(o, Xl === 0 ? t : t + "_" + Xl, n), Xl++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || Ql(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function $l(e, t) {
		for (; e !== null;) e.tag === 5 ? Ep(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || $l(e.child, t), e = e.sibling;
	}
	function eu(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (eu(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(i(544));
				var n = t.name;
				t = Ai(t.default, t.share), t !== "none" && (Zl(e, n, t, null, !1) || $l(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function tu(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = Oi(r, n), a = Ai(r.default, n.paired ? r.share : r.enter);
			a === "none" ? eu(e) : Zl(e, i, a, null, !1) ? (eu(e), n.paired || t || Fd(e, r.onEnter)) : $l(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) tu(e, t), e = e.sibling;
		else eu(e);
	}
	function nu(e) {
		if (Kl !== null && Kl.size !== 0) {
			var t = Kl;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = Ai(n.default, n.share);
								if (a !== "none" && (Zl(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, Fd(e, n.onShare)) : $l(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					nu(e);
				}
				e = e.sibling;
			}
		}
	}
	function ru(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = Oi(t, e.stateNode), r = Kl === null ? void 0 : Kl.get(n), i = Ai(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (Zl(e, n, i, null, !1) ? r === void 0 ? Fd(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, Kl.delete(n), Fd(e, t.onShare)) : $l(e.child, !1)), Kl !== null && nu(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) ru(e), e = e.sibling;
		else Kl !== null && nu(e);
	}
	function iu(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = Oi(t, e.stateNode);
				t = Ai(t.default, t.update), e.flags &= -5, t !== "none" && Zl(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && iu(e);
			e = e.sibling;
		}
	}
	function au(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, $l(e.child, !1));
				}
				au(e);
			}
			e = e.sibling;
		}
	}
	function ou(e) {
		if (e.tag === 30) e.stateNode.paired = null, $l(e.child, !1), au(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) ou(e), e = e.sibling;
		else au(e);
	}
	function su(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? $l(e.child, !1) : e.subtreeFlags & 33554432 && su(e), e = e.sibling;
	}
	function cu(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && Xl < a.length) {
					var l = a[Xl], u = Op(c);
					(l.view || u.view) && (s = !0);
					var d;
					if (d = !(e.flags & 4)) {
						if (u.clip) d = !0;
						else {
							d = l.rect;
							var f = u.rect;
							d = d.y !== f.y || d.x !== f.x || d.height !== f.height || d.width !== f.width;
						}
					}
					d && (e.flags |= 4), u.abs ? u = !l.abs : (l = l.rect, u = u.rect, u = l.height !== u.height || l.width !== u.width), u && (e.flags |= 32);
				} else e.flags |= 32;
				e.flags & 4 && Tp(c, Xl === 0 ? n : n + "_" + Xl, i), s && e.flags & 4 || (Jl === null && (Jl = []), Jl.push(c, Xl === 0 ? r : r + "_" + Xl, t.memoizedProps)), Xl++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : cu(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function lu(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = Oi(n, r), a = Ai(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(kp);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				Xl = 0, i = cu(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || Fd(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && lu(e, t);
			e = e.sibling;
		}
	}
	var uu = !1, z = !1, du = !1, fu = !1, pu = typeof WeakSet == "function" ? WeakSet : Set, mu = null, hu = !1, gu = !1, _u = !1, vu = !1;
	function yu(e, t, n) {
		if (e = e.containerInfo, sp = gh, e = ii(e), ai(e)) {
			if ("selectionStart" in e) var r = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else e: {
				r = (r = e.ownerDocument) && r.defaultView || window;
				var i = r.getSelection && r.getSelection();
				if (i && i.rangeCount !== 0) {
					r = i.anchorNode;
					var a = i.anchorOffset, o = i.focusNode;
					i = i.focusOffset;
					try {
						r.nodeType, o.nodeType;
					} catch {
						r = null;
						break e;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					t: for (;;) {
						for (var m; f !== r || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break t;
							if (p === r && ++u === a && (c = s), p === o && ++d === i && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					r = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else r = null;
			}
			r ||= {
				start: 0,
				end: 0
			};
		} else r = null;
		for (cp = {
			focusedElem: e,
			selectionRange: r
		}, gh = !1, n = (n & 335544064) === n, mu = t, t = n ? 9270 : 1024; mu !== null;) {
			if (e = mu, n && (r = e.deletions, r !== null)) for (a = 0; a < r.length; a++) n && ru(r[a]);
			if (e.alternate === null && e.flags & 2) n && ql(e), bu(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && ru(r), bu(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && ql(e), bu(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, mu = r) : (n && iu(e), bu(n));
			}
		}
		Kl = null;
	}
	function bu(e) {
		for (; mu !== null;) {
			var t = mu, n = e, r = t.alternate, a = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (a & 1024 && r !== null) {
						n = void 0, a = r.memoizedProps, r = r.memoizedState;
						var o = t.stateNode;
						try {
							var s = Dc(t.type, a);
							n = o.getSnapshotBeforeUpdate(s, r), o.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							ff(t, t.return, e);
						}
					}
					break;
				case 3:
					if (a & 1024) {
						if (r = t.stateNode.containerInfo, n = r.nodeType, n === 9) nm(r);
						else if (n === 1) switch (r.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								nm(r);
								break;
							default: r.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				case 30:
					n && r !== null && (n = Oi(r.memoizedProps, r.stateNode), a = t.memoizedProps, a = Ai(a.default, a.update), a !== "none" && Zl(r, n, a, r.memoizedState = [], !0));
					break;
				default: if (a & 1024) throw Error(i(163));
			}
			if (r = t.sibling, r !== null) {
				r.return = t.return, mu = r;
				break;
			}
			mu = t.return;
		}
	}
	function xu(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				Bu(e, n), r & 4 && Dl(5, n);
				break;
			case 1:
				if (Bu(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						ff(n, n.return, e);
					}
					else {
						var i = Dc(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							ff(n, n.return, e);
						}
					}
				}
				r & 64 && kl(n), r & 512 && jl(n, n.return);
				break;
			case 3:
				if (Bu(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
						case 1: t = n.child.stateNode;
					}
					try {
						Ao(e, t);
					} catch (e) {
						ff(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && Wl(n);
			case 26:
			case 5:
				Bu(e, n), t === null && r & 4 && Rl(n), r & 512 && jl(n, n.return);
				break;
			case 12:
				Bu(e, n);
				break;
			case 31:
				Bu(e, n), r & 4 && ku(e, n);
				break;
			case 13:
				Bu(e, n), r & 4 && Au(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = gf.bind(null, n), cm(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || uu, !r) {
					var a = t !== null && t.memoizedState !== null || z;
					t = uu, i = z, uu = r, (z = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), Hu(e, n, r)) : Bu(e, n), uu = t, z = i;
				}
				break;
			case 30:
				Bu(e, n), r & 512 && jl(n, n.return);
				break;
			case 7: r & 512 && jl(n, n.return);
			default: Bu(e, n);
		}
	}
	function Su(e, t) {
		for (e = e.child; e !== null;) B(e, t), e = e.sibling;
	}
	function B(e, t) {
		switch (e.tag) {
			case 5:
			case 26:
				try {
					var n = e.stateNode;
					if (t) {
						var r = n.style;
						typeof r.setProperty == "function" ? r.setProperty("display", "none", "important") : r.display = "none";
					} else {
						var i = e.stateNode, a = e.memoizedProps.style, o = a != null && a.hasOwnProperty("display") ? a.display : null;
						i.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
					}
				} catch (t) {
					ff(e, e.return, t);
				}
				Cu(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, O = !0;
				} catch (t) {
					ff(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? wp(s, !0) : wp(e.stateNode, !1);
				} catch (t) {
					ff(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && Su(e, t);
				break;
			default: Su(e, t);
		}
	}
	function Cu(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			e: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						B(n, r);
						break e;
					case 22:
						n.memoizedState === null && Cu(n, r);
						break e;
					default: Cu(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function wu(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, wu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Ht(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var Tu = null, Eu = !1;
	function Du(e, t, n) {
		for (n = n.child; n !== null;) Ou(e, t, n), n = n.sibling;
	}
	function Ou(e, t, n) {
		if (ot && typeof ot.onCommitFiberUnmount == "function") try {
			ot.onCommitFiberUnmount(at, n);
		} catch {}
		switch (n.tag) {
			case 26:
				z || Ml(n, t), Du(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !z && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				z || Ml(n, t), Fl(n);
				var r = Tu, i = Eu;
				Sp(n.type) && (Tu = n.stateNode, Eu = !1), Du(e, t, n), gm(n.stateNode, n.type, n.memoizedProps), Tu = r, Eu = i;
				break;
			case 5: z || Ml(n, t), Fl(n);
			case 6:
				if (n.tag === 6 && Fl(n), r = Tu, i = Eu, Tu = null, Du(e, t, n), Tu = r, Eu = i, Tu !== null) {
					if (Eu) try {
						(Tu.nodeType === 9 ? Tu.body : Tu.nodeName === "HTML" ? Tu.ownerDocument.body : Tu).removeChild(n.stateNode), O = !0;
					} catch (e) {
						ff(n, t, e);
					}
					else try {
						Tu.removeChild(n.stateNode), O = !0;
					} catch (e) {
						ff(n, t, e);
					}
				}
				break;
			case 18:
				Tu !== null && (Eu ? (e = Tu, Cp(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Hh(e)) : Cp(Tu, n.stateNode));
				break;
			case 4:
				r = Tu, i = Eu, Tu = n.stateNode.containerInfo, Eu = !0, Du(e, t, n), Tu = r, Eu = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				Ol(2, n, t), z || Ol(4, n, t), Du(e, t, n);
				break;
			case 1:
				z || (Ml(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && Al(n, t, r)), Du(e, t, n);
				break;
			case 21:
				Du(e, t, n);
				break;
			case 22:
				z = (r = z) || n.memoizedState !== null, Du(e, t, n), z = r;
				break;
			case 30:
				Ml(n, t), Du(e, t, n);
				break;
			case 7:
				z || Ml(n, t), Du(e, t, n);
				break;
			default: Du(e, t, n);
		}
	}
	function ku(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Hh(e);
			} catch (e) {
				ff(t, t.return, e);
			}
		}
	}
	function Au(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Hh(e);
		} catch (e) {
			ff(t, t.return, e);
		}
	}
	function ju(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new pu()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new pu()), t;
			default: throw Error(i(435, e.tag));
		}
	}
	function Mu(e, t) {
		var n = ju(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = _f.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function Nu(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var a = 0; a < r.length; a++) {
			var o = r[a], s = e, c = t, l = c;
			e: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (Sp(l.type)) {
							Tu = l.stateNode, Eu = !1;
							break e;
						}
						break;
					case 5:
						Tu = l.stateNode, Eu = !1;
						break e;
					case 3:
					case 4:
						Tu = l.stateNode.containerInfo, Eu = !0;
						break e;
				}
				l = l.return;
			}
			if (Tu === null) throw Error(i(160));
			Ou(s, c, o), Tu = null, Eu = !1, s = o.alternate, s !== null && (s.return = null), o.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) Fu(t, e, n), t = t.sibling;
	}
	var Pu = null;
	function Fu(e, t, n) {
		var r = e.alternate, a = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (a & 4 && (r = e.updateQueue, r = r === null ? null : r.events, r !== null)) for (var o = 0; o < r.length; o++) {
					var s = r[o];
					s.ref.impl = s.nextImpl;
				}
				Nu(t, e, n), Iu(e), a & 4 && (Ol(3, e, e.return), Dl(3, e), Ol(5, e, e.return));
				break;
			case 1:
				Nu(t, e, n), Iu(e), a & 512 && (z || r === null || Ml(r, r.return)), a & 64 && uu && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
				break;
			case 26:
				if (o = Pu, Nu(t, e, n), Iu(e), a & 512 && (z || r === null || Ml(r, r.return)), a & 4) {
					if (a = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (uu) e.stateNode = fp(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									e: {
										t = e.type, n = e.memoizedProps, a = o.ownerDocument || o;
										t: switch (t) {
											case "title":
												r = a.getElementsByTagName("title")[0], (!r || r[Bt] || r[Nt] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = a.createElement(t), a.head.insertBefore(r, a.querySelector("head > title"))), np(r, t, n), r[Nt] = e, qt(r), t = r;
												break e;
											case "link":
												if (o = Gm("link", "href", a).get(t + (n.href || ""))) {
													for (s = 0; s < o.length; s++) if (r = o[s], r.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && r.getAttribute("rel") === (n.rel == null ? null : n.rel) && r.getAttribute("title") === (n.title == null ? null : n.title) && r.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), np(r, t, n), a.head.appendChild(r);
												break;
											case "meta":
												if (o = Gm("meta", "content", a).get(t + (n.content || ""))) {
													for (s = 0; s < o.length; s++) if (r = o[s], r.getAttribute("content") === (n.content == null ? null : "" + n.content) && r.getAttribute("name") === (n.name == null ? null : n.name) && r.getAttribute("property") === (n.property == null ? null : n.property) && r.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), np(r, t, n), a.head.appendChild(r);
												break;
											default: throw Error(i(468, t));
										}
										r[Nt] = e, qt(r), t = r;
									}
									e.stateNode = t;
								}
							} else uu || Km(o, e.type, e.stateNode);
						} else e.stateNode = Bm(o, n, e.memoizedProps);
					} else a === n ? n === null && e.stateNode !== null && zl(e, e.memoizedProps, r.memoizedProps) : (a === null ? (t = r.stateNode, t === null || z || t.parentNode.removeChild(t)) : a.count--, n === null ? uu || Km(o, e.type, e.stateNode) : Bm(o, n, e.memoizedProps));
				}
				break;
			case 27:
				Nu(t, e, n), Iu(e), a & 512 && (z || r === null || Ml(r, r.return)), r !== null && a & 4 && zl(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (o = du, du = !1, Nu(t, e, n), du = o, Iu(e), a & 512 && (z || r === null || Ml(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						xn(t, ""), O = !0;
					} catch (t) {
						ff(e, e.return, t);
					}
				}
				a & 4 && e.stateNode != null && (t = e.memoizedProps, zl(e, t, r === null ? t : r.memoizedProps)), a & 1024 && (fu = !0);
				break;
			case 6:
				if (Nu(t, e, n), Iu(e), a & 4) {
					if (e.stateNode === null) throw Error(i(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, O = !0;
					} catch (t) {
						ff(e, e.return, t);
					}
				}
				break;
			case 3:
				if (O = !1, Wm = null, o = Pu, Pu = bm(t.containerInfo), Nu(t, e, n), Pu = o, Iu(e), a & 4 && r !== null && r.memoizedState.isDehydrated) try {
					Hh(t.containerInfo);
				} catch (t) {
					ff(e, e.return, t);
				}
				fu && (fu = !1, Lu(e)), O = !1;
				break;
			case 4:
				a = du, du = uu, r = rn(), o = Pu, Pu = bm(e.stateNode.containerInfo), Nu(t, e, n), Iu(e), Pu = o, O && gu && (_u = !0), O = r, du = a;
				break;
			case 12:
				Nu(t, e, n), Iu(e);
				break;
			case 31:
				Nu(t, e, n), Iu(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Mu(e, t)));
				break;
			case 13:
				Nu(t, e, n), Iu(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (_d = Xe()), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Mu(e, t)));
				break;
			case 22:
				o = e.memoizedState !== null, s = r !== null && r.memoizedState !== null;
				var c = uu, l = z, u = du;
				uu = c || o, du = u || o, z = l || s, Nu(t, e, n), z = l, du = u, uu = c, Iu(e), a & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || r === null || s || uu || z || (t = s || z, n = uu, r = z, uu = o || uu, z = t, Vu(e, 2), uu = n, z = r), !o && du || Su(e, o)), a & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, Mu(e, n))));
				break;
			case 19:
				Nu(t, e, n), Iu(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Mu(e, t)));
				break;
			case 30:
				a & 512 && (z || r === null || Ml(r, r.return)), a = rn(), o = gu, s = (n & 335544064) === n, c = e.memoizedProps, gu = s && Ai(c.default, c.update) !== "none", Nu(t, e, n), Iu(e), s && r !== null && O && (e.flags |= 4), gu = o, O = a;
				break;
			case 21: break;
			case 7: a & 512 && (z || r === null || Ml(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: Nu(t, e, n), Iu(e);
		}
	}
	function Iu(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (Bl(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var a = e.return; a !== null;) {
					if (Ll(a)) {
						var o = a.stateNode;
						r === null ? r = [o] : r.push(o);
					}
					if (Il(a)) break;
					a = a.return;
				}
				var s = r;
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						Ul(e, Vl(e), c, s);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (xn(l, ""), n.flags &= -33), Ul(e, Vl(e), l, s);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						Hl(e, Vl(e), u, s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				ff(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function Lu(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			Lu(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, gh = !0, t.reset(), gh = !1), e = e.sibling;
		}
	}
	function Ru(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) zu(t, e), t = t.sibling;
		else lu(t, !1);
	}
	function zu(e, t) {
		var n = e.alternate;
		if (n === null) tu(e, !1);
		else switch (e.tag) {
			case 3:
				if (vu = hu = !1, Yl(), Ru(t, e), !hu && !_u) {
					if (e = Jl, e !== null) for (var r = 0; r < e.length; r += 3) {
						n = e[r];
						var i = e[r + 1];
						Ep(n, e[r + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate({
							opacity: [0, 0],
							pointerEvents: ["none", "none"]
						}, {
							duration: 0,
							fill: "forwards",
							pseudoElement: "::view-transition-group(" + i + ")"
						});
					}
					e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate({
						opacity: [0, 0],
						pointerEvents: ["none", "none"]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition-group(root)"
					}), e.animate({
						width: [0, 0],
						height: [0, 0]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition"
					})), vu = !0;
				}
				Jl = null;
				break;
			case 5:
				Ru(t, e);
				break;
			case 4:
				r = hu, hu = !1, Ru(t, e), hu && (_u = !0), hu = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? Ru(t, e) : tu(e, !1));
				break;
			case 30:
				r = hu, i = Yl(), hu = !1, Ru(t, e), hu && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = Oi(a, o), o = Oi(n.memoizedProps, o);
				var s = Ai(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, Xl = 0, t = cu(e, n, t, o, s, a, !0), Xl !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (Fd(e, e.memoizedProps.onUpdate), Jl = i) : i !== null && (i.push.apply(i, Jl), Jl = i), hu = e.flags & 32 ? !0 : r;
				break;
			default: Ru(t, e);
		}
	}
	function Bu(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) xu(e, t.alternate, t), t = t.sibling;
	}
	function Vu(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Ol(4, n, n.return), Vu(n, r);
					break;
				case 1:
					Ml(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && Al(n, n.return, i), Vu(n, r);
					break;
				case 27: r & 2 && gm(n.stateNode, n.type, n.memoizedProps);
				case 5:
					Ml(n, n.return), n.tag !== 5 && n.tag !== 27 || Fl(n), Vu(n, r);
					break;
				case 6:
					Fl(n);
					break;
				case 26:
					Ml(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || z || i.parentNode.removeChild(i), Vu(n, r);
					break;
				case 22:
					n.memoizedState === null && Vu(n, r);
					break;
				case 30:
					Ml(n, n.return), Vu(n, r);
					break;
				case 7: Ml(n, n.return);
				default: Vu(n, r);
			}
			e = e.sibling;
		}
	}
	function Hu(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					Hu(i, a, n), Dl(4, a);
					break;
				case 1:
					if (Hu(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						ff(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) ko(l[i], c);
						} catch (e) {
							ff(r, r.return, e);
						}
					}
					s && o & 64 && kl(a), jl(a, a.return);
					break;
				case 27: n & 2 && Wl(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || Pl(a), Hu(i, a, n), s && r === null && o & 4 && Rl(a), jl(a, a.return);
					break;
				case 6:
					Pl(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || uu || Km(bm(c.ownerDocument), a.type, c), Hu(i, a, n), s && r === null && o & 4 && Rl(a), jl(a, a.return);
					break;
				case 12:
					Hu(i, a, n);
					break;
				case 31:
					Hu(i, a, n), s && o & 4 && ku(i, a);
					break;
				case 13:
					Hu(i, a, n), s && o & 4 && Au(i, a);
					break;
				case 22:
					a.memoizedState === null && Hu(i, a, n), jl(a, a.return);
					break;
				case 30:
					Hu(i, a, n), jl(a, a.return);
					break;
				case 7: jl(a, a.return);
				default: Hu(i, a, n);
			}
			t = t.sibling;
		}
	}
	function Uu(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Ba(n));
	}
	function Wu(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Ba(e));
	}
	function Gu(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) Ku(e, t, n, r), t = t.sibling;
		else i && su(t);
	}
	function Ku(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && ou(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				Gu(e, t, n, r), a & 2048 && Dl(9, t);
				break;
			case 1:
				Gu(e, t, n, r);
				break;
			case 3:
				Gu(e, t, n, r), i && vu && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== a && (t.refCount++, a != null && Ba(a)));
				break;
			case 12:
				if (a & 2048) {
					Gu(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						ff(t, t.return, e);
					}
				} else Gu(e, t, n, r);
				break;
			case 31:
			case 13:
				Gu(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && ou(t), o._visibility & 2 ? Gu(e, t, n, r) : (o._visibility |= 2, qu(e, t, n, r, !!(t.subtreeFlags & 10256) || !1))) : (i && s !== null && s.memoizedState === null && ou(s), o._visibility & 2 ? Gu(e, t, n, r) : Ju(e, t)), a & 2048 && Uu(s, t);
				break;
			case 24:
				Gu(e, t, n, r), a & 2048 && Wu(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate, a !== null && ($l(a.child, !0), $l(t.child, !0))), Gu(e, t, n, r);
				break;
			default: Gu(e, t, n, r);
		}
	}
	function qu(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					qu(a, o, s, c, i), Dl(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, qu(a, o, s, c, i)) : u._visibility & 2 ? qu(a, o, s, c, i) : Ju(a, o), i && l & 2048 && Uu(o.alternate, o);
					break;
				case 24:
					qu(a, o, s, c, i), i && l & 2048 && Wu(o.alternate, o);
					break;
				default: qu(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function Ju(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					Ju(n, r), i & 2048 && Uu(r.alternate, r);
					break;
				case 24:
					Ju(n, r), i & 2048 && Wu(r.alternate, r);
					break;
				default: Ju(n, r);
			}
			t = t.sibling;
		}
	}
	var Yu = 8192;
	function Xu(e, t, n) {
		if (e.subtreeFlags & Yu) for (e = e.child; e !== null;) Zu(e, t, n), e = e.sibling;
	}
	function Zu(e, t, n) {
		switch (e.tag) {
			case 26:
				Xu(e, t, n), e.flags & Yu && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && Zm(n, e)) : Qm(n, Pu, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				Xu(e, t, n), e.flags & Yu && (e = e.stateNode, (t & 335544128) === t && Zm(n, e));
				break;
			case 3:
			case 4:
				var r = Pu;
				Pu = bm(e.stateNode.containerInfo), Xu(e, t, n), Pu = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Yu, Yu = 16777216, Xu(e, t, n), Yu = r) : Xu(e, t, n));
				break;
			case 30:
				if ((e.flags & Yu) !== 0 && (r = e.memoizedProps.name, r != null && r !== "auto")) {
					var i = e.stateNode;
					i.paired = null, Kl === null && (Kl = /* @__PURE__ */ new Map()), Kl.set(r, i);
				}
				Xu(e, t, n);
				break;
			default: Xu(e, t, n);
		}
	}
	function Qu(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function $u(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				mu = r, nd(r, e);
			}
			Qu(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) ed(e), e = e.sibling;
	}
	function ed(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				$u(e), e.flags & 2048 && Ol(9, e, e.return);
				break;
			case 3:
			case 12:
				$u(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, td(e)) : $u(e);
				break;
			default: $u(e);
		}
	}
	function td(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				mu = r, nd(r, e);
			}
			Qu(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					Ol(8, t, t.return), td(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, td(t));
					break;
				default: td(t);
			}
			e = e.sibling;
		}
	}
	function nd(e, t) {
		for (; mu !== null;) {
			var n = mu;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Ol(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: Ba(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, mu = r;
			else for (n = e; mu !== null;) {
				r = mu;
				var i = r.sibling, a = r.return;
				if (wu(r), r === n) {
					mu = null;
					break;
				}
				if (i !== null) {
					i.return = a, mu = i;
					break;
				}
				mu = a;
			}
		}
	}
	var rd = {
		getCacheForType: function(e) {
			var t = N(Ra), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return N(Ra).controller.signal;
		}
	}, id = typeof WeakMap == "function" ? WeakMap : Map, V = 0, H = null, U = null, W = 0, G = 0, ad = null, od = !1, K = !1, q = !1, sd = 0, cd = 0, ld = 0, ud = 0, dd = 0, fd = 0, pd = 0, md = null, hd = null, gd = !1, _d = 0, vd = 0, yd = 1e400, bd = null, xd = null, Sd = 0, Cd = null, wd = null, Td = 0, Ed = 0, Dd = null, Od = null, J = null, kd = null, Ad = null, jd = 0, Md = null;
	function Nd() {
		return V & 2 && W !== 0 ? W & -W : C.T === null ? At() : Nf();
	}
	function Pd() {
		if (fd === 0) {
			if (!(W & 536870912) || j) {
				var e = pt;
				pt <<= 1, !(pt & 3932160) && (pt = 262144), fd = e;
			} else fd = 536870912;
		}
		return e = Io.current, e !== null && (e.flags |= 32), fd;
	}
	function Fd(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = Pp(Oi(e.memoizedProps, n))), kd === null && (kd = []), kd.push(t.bind(null, r));
		}
	}
	function Id(e, t, n) {
		(e === H && (G === 2 || G === 9) || e.cancelPendingCommit !== null) && (Ud(e, 0), Bd(e, W, fd, !1)), Tt(e, n), V & 2 && e === H || (e === H && (!(V & 2) && (ud |= n), cd === 4 && Bd(e, W, fd, !1)), Tf(e));
	}
	function Ld(e, t, n) {
		if (V & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || yt(e, t), a = r ? X(e, t) : Y(e, t, !0), o = r;
		do {
			if (a === 0) {
				K && !r && Bd(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !zd(n)) a = Y(e, t, !1), o = !1;
			else {
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						e: {
							var c = e;
							a = md;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (Ud(c, s).flags |= 256), s = Y(c, s, !1), s !== 2 && s !== 6) {
								if (q && !l) {
									c.errorRecoveryDisabledLanes |= o, ud |= o, a = 4;
									break e;
								}
								o = hd, hd = a, o !== null && (hd === null ? hd = o : hd.push.apply(hd, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					Ud(e, 0), Bd(e, t, 0, !0);
					break;
				}
				e: {
					switch (r = e, o = a, o) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							Bd(r, t, fd, !od);
							break e;
						case 2:
							hd = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = _d + 300 - Xe(), 10 < a)) {
						if (Bd(r, t, fd, !od), _t(r, 0, !0) !== 0) break e;
						Td = t, r.timeoutHandle = gp(Rd.bind(null, r, n, hd, bd, gd, t, fd, ud, pd, od, o, "Throttled", -0, 0), a);
						break e;
					}
					Rd(r, n, hd, bd, gd, t, fd, ud, pd, od, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		Tf(e);
	}
	function Rd(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		e.timeoutHandle = -1;
		var m = t.subtreeFlags, h = (a & 335544064) === a;
		d = null, (h || m & 8192 || (m & 16785408) == 16785408) && (d = {
			stylesheets: null,
			count: 0,
			imgCount: 0,
			imgBytes: 0,
			suspenseyImages: [],
			waitingForImages: !0,
			waitingForViewTransition: !1,
			unsuspend: kn
		}, Kl = null, Zu(t, a, d), h && (m = d, h = e.containerInfo, h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition, h != null && (m.count++, m.waitingForViewTransition = !0, m = nh.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? _d - Xe() : (a & 4194048) === a ? vd - Xe() : 0, m = eh(d, m), m !== null) ? (Td = a, e.cancelPendingCommit = m(ef.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), Bd(e, a, o, !l)) : ef(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function zd(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!Qr(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function Bd(e, t, n, r) {
		t = xt(e, t), t &= ~dd, t &= ~ud, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - ct(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && Dt(e, n, t);
	}
	function Vd() {
		return V & 6 ? !0 : (Ef(0, !1), !1);
	}
	function Hd() {
		if (U !== null) {
			if (G === 0) var e = U.return;
			else e = U, Ea = Ta = null, ls(e), fo = null, po = 0, e = U;
			for (; e !== null;) El(e.alternate, e), e = e.return;
			U = null;
		}
	}
	function Ud(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, _p(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Td = 0, Hd(), H = e, U = n = Wi(e.current, null), W = t, G = 0, ad = null, od = !1, K = yt(e, t), q = !1, pd = fd = dd = ud = ld = cd = 0, hd = md = null, gd = !1, sd = xt(e, t), Fi(), n;
	}
	function Wd(e, t) {
		I = null, C.H = yc, t === no || t === io ? (t = lo(), G = 3) : t === ro ? (t = lo(), G = 4) : G = t === Lc ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, ad = t, U === null && (cd = 1, jc(e, Qi(t, e.current)));
	}
	function Gd() {
		var e = Io.current;
		return e === null ? !0 : (W & 4194048) === W ? Lo === null : (W & 62914560) === W || W & 536870912 ? e === Lo : !1;
	}
	function Kd() {
		var e = C.H;
		return C.H = yc, e === null ? yc : e;
	}
	function qd() {
		var e = C.A;
		return C.A = rd, e;
	}
	function Jd() {
		cd = 4, od || (W & 4194048) !== W && Io.current !== null || (K = !0), !(ld & 0x7ffffff) && !(ud & 0x7ffffff) || H === null || Bd(H, W, fd, !1);
	}
	function Y(e, t, n) {
		var r = V;
		V |= 2;
		var i = Kd(), a = qd();
		(H !== e || W !== t) && (bd = null, Ud(e, t)), t = !1;
		var o = cd;
		e: do
			try {
				if (G !== 0 && U !== null) {
					var s = U, c = ad;
					switch (G) {
						case 8:
							Hd(), o = 6;
							break e;
						case 3:
						case 2:
						case 9:
						case 6:
							Io.current === null && (t = !0);
							var l = G;
							if (G = 0, ad = null, Zd(e, s, c, l), n && K) {
								o = 0;
								break e;
							}
							break;
						default: l = G, G = 0, ad = null, Zd(e, s, c, l);
					}
				}
				Yd(), o = cd;
				break;
			} catch (t) {
				Wd(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, Ea = Ta = null, V = r, C.H = i, C.A = a, U === null && (H = null, W = 0, Fi()), o;
	}
	function Yd() {
		for (; U !== null;) Q(U);
	}
	function X(e, t) {
		var n = V;
		V |= 2;
		var r = Kd(), a = qd();
		H !== e || W !== t ? (bd = null, yd = Xe() + 500, Ud(e, t)) : K = yt(e, t);
		e: do
			try {
				if (G !== 0 && U !== null) {
					t = U;
					var o = ad;
					t: switch (G) {
						case 1:
							G = 0, ad = null, Zd(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (ao(o)) {
								G = 0, ad = null, Xd(t);
								break;
							}
							t = function() {
								G !== 2 && G !== 9 || H !== e || (G = 7), Tf(e);
							}, o.then(t, t);
							break e;
						case 3:
							G = 7;
							break e;
						case 4:
							G = 5;
							break e;
						case 7:
							ao(o) ? (G = 0, ad = null, Xd(t)) : (G = 0, ad = null, Zd(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (U.tag) {
								case 26: s = U.memoizedState;
								case 5:
								case 27:
									var c = U;
									if (s ? Ym(s) : c.stateNode.complete) {
										G = 0, ad = null;
										var l = c.sibling;
										if (l !== null) U = l;
										else {
											var u = c.return;
											u === null ? U = null : (U = u, Qd(u));
										}
										break t;
									}
							}
							G = 0, ad = null, Zd(e, t, o, 5);
							break;
						case 6:
							G = 0, ad = null, Zd(e, t, o, 6);
							break;
						case 8:
							Hd(), cd = 6;
							break e;
						default: throw Error(i(462));
					}
				}
				Z();
				break;
			} catch (t) {
				Wd(e, t);
			}
		while (1);
		return Ea = Ta = null, C.H = r, C.A = a, V = n, U === null ? (H = null, W = 0, Fi(), cd) : 0;
	}
	function Z() {
		for (; U !== null && !Je();) Q(U);
	}
	function Q(e) {
		var t = _l(e.alternate, e, sd);
		e.memoizedProps = e.pendingProps, t === null ? Qd(e) : U = t;
	}
	function Xd(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = Zc(n, t, t.pendingProps, t.type, void 0, W);
				break;
			case 11:
				t = Zc(n, t, t.pendingProps, t.type.render, t.ref, W);
				break;
			case 5:
				ls(t);
				var r = t;
				r === pa && (j ? (ya(r), r.tag === 5 && r.stateNode != null && (A = r.stateNode)) : (ya(r), j = !0));
			default: El(n, t), t = U = Gi(t, sd), t = _l(n, t, sd);
		}
		e.memoizedProps = e.pendingProps, t === null ? Qd(e) : U = t;
	}
	function Zd(e, t, n, r) {
		Ea = Ta = null, ls(t), fo = null, po = 0;
		var i = t.return;
		try {
			if (Ic(e, i, t, n, W)) {
				cd = 1, jc(e, Qi(n, e.current)), U = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw U = i, t;
			cd = 1, jc(e, Qi(n, e.current)), U = null;
			return;
		}
		t.flags & 32768 ? (j || r === 1 ? e = !0 : K || W & 536870912 ? e = !1 : (od = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = Io.current, r !== null && r.tag === 13 && (r.flags |= 16384))), $d(t, e)) : Qd(t);
	}
	function Qd(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				$d(t, od);
				return;
			}
			e = t.return;
			var n = wl(t.alternate, t, sd);
			if (n !== null) {
				U = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				U = t;
				return;
			}
			U = t = e;
		} while (t !== null);
		cd === 0 && (cd = 5);
	}
	function $d(e, t) {
		do {
			var n = Tl(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, U = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				U = e;
				return;
			}
			U = e = n;
		} while (e !== null);
		cd = 6, U = null;
	}
	function ef(e, t, n, r, a, o, s, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			lf();
		while (Sd !== 0);
		if (V & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			e === H && (U = H = null, W = 0), wd = t, Cd = e, Td = n, Dd = a, Od = r, tf(e, t, n, s, c, l, f);
		}
	}
	function tf(e, t, n, r, i, a, o) {
		var s = t.lanes | t.childLanes;
		if (Ed = s, s |= Pi, Et(e, n, s, r, i, a), kd = null, (n & 335544064) === n ? (Ad = Ua(e), r = 10262) : (Ad = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, vf(et, function() {
			return uf(), null;
		})) : (e.callbackNode = null, e.callbackPriority = 0), Gl = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
			r = C.T, C.T = null, i = w.p, w.p = 2, a = V, V |= 4;
			try {
				yu(e, t, n);
			} finally {
				V = a, w.p = i, C.T = r;
			}
		}
		Sd = 1, Gl ? J = Mp(o, e.containerInfo, Ad, af, of, rf, sf, uf, nf, null, null) : (af(), of(), sf());
	}
	function nf(e) {
		Sd !== 0 && (0, Cd.onRecoverableError)(e, { componentStack: null });
	}
	function rf() {
		Sd === 3 && (Sd = 0, zu(wd, Cd), Sd = 4);
	}
	function af() {
		if (Sd === 1) {
			Sd = 0;
			var e = Cd, t = wd, n = Td, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = C.T, C.T = null;
				var i = w.p;
				w.p = 2;
				var a = V;
				V |= 4;
				try {
					gu = _u = !1, Fu(t, e, n), n = cp;
					var o = ii(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && ri(s.ownerDocument.documentElement, s)) {
						if (c !== null && ai(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = ni(s, h), v = ni(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					gh = !!sp, cp = sp = null;
				} finally {
					V = a, w.p = i, C.T = r;
				}
			}
			e.current = t, Sd = 2;
		}
	}
	function of() {
		if (Sd === 2) {
			Sd = 0;
			var e = Cd, t = wd, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = C.T, C.T = null;
				var r = w.p;
				w.p = 2;
				var i = V;
				V |= 4;
				try {
					xu(e, t.alternate, t);
				} finally {
					V = i, w.p = r, C.T = n;
				}
			}
			Sd = 3;
		}
	}
	function sf() {
		if (Sd === 4 || Sd === 3) {
			Sd = 0;
			var e = J;
			J = null, Ye();
			var t = Cd, n = wd, r = Td, i = Od, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? Sd = 5 : (Sd = 0, wd = Cd = null, cf(t, t.pendingLanes)), a = t.pendingLanes, a === 0 && (xd = null), D(r), n = n.stateNode, ot && typeof ot.onCommitFiberRoot == "function") try {
				ot.onCommitFiberRoot(at, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = C.T, a = w.p, w.p = 2, C.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					C.T = n, w.p = a;
				}
			}
			if (i = kd, o = Ad, Ad = null, i !== null && (kd = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) n = (0, i[c])(o), n !== void 0 && e.finished.finally(n);
			Td & 3 && lf(), Tf(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === Md ? jd++ : (jd = 0, Md = t) : (jd = 0, Md = null), Ef(0, !1);
		}
	}
	function cf(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Ba(t)));
	}
	function lf() {
		return J !== null && (J.skipTransition(), J = null), af(), of(), sf(), uf();
	}
	function uf() {
		if (Sd !== 5) return !1;
		var e = Cd, t = Ed;
		Ed = 0;
		var n = D(Td), r = C.T, a = w.p;
		try {
			w.p = 32 > n ? 32 : n, C.T = null, n = Dd, Dd = null;
			var o = Cd, s = Td;
			if (Sd = 0, wd = Cd = null, Td = 0, V & 6) throw Error(i(331));
			var c = V;
			if (V |= 4, ed(o.current), Ku(o, o.current, s, n), V = c, Ef(0, !1), ot && typeof ot.onPostCommitFiberRoot == "function") try {
				ot.onPostCommitFiberRoot(at, o);
			} catch {}
			return !0;
		} finally {
			w.p = a, C.T = r, cf(e, t);
		}
	}
	function df(e, t, n) {
		t = Qi(n, t), t = Nc(e.stateNode, t, 2), e = wo(e, t, 2), e !== null && (Tt(e, 2), Tf(e));
	}
	function ff(e, t, n) {
		if (e.tag === 3) df(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				df(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (xd === null || !xd.has(r))) {
					e = Qi(n, e), n = Pc(2), r = wo(t, n, 2), r !== null && (Fc(n, r, t, e), Tt(r, 2), Tf(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function pf(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new id();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (q = !0, i.add(n), e = mf.bind(null, e, t, n), t.then(e, e));
	}
	function mf(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, H === e && (W & n) === n && (cd === 4 || cd === 3 && (W & 62914560) === W && 300 > Xe() - _d ? V & 2 ? dd |= n : Ud(e, 0) : dd |= n, pd === W && (pd = 0)), Tf(e);
	}
	function hf(e, t) {
		t === 0 && (t = Ct()), e = Li(e, t), e !== null && (Tt(e, t), Tf(e));
	}
	function gf(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), hf(e, n);
	}
	function _f(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(i(314));
		}
		r !== null && r.delete(t), hf(e, n);
	}
	function vf(e, t) {
		return Ke(e, t);
	}
	var yf = null, bf = null, xf = !1, Sf = !1, Cf = !1, wf = 0;
	function Tf(e) {
		e !== bf && e.next === null && (bf === null ? yf = bf = e : bf = bf.next = e), Sf = !0, xf || (xf = !0, Mf());
	}
	function Ef(e, t) {
		if (!Cf && Sf) {
			Cf = !0;
			do
				for (var n = !1, r = yf; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - ct(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, jf(r, a));
						} else a = W, a = _t(r, r === H ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || yt(r, a) || (n = !0, jf(r, a));
					}
					r = r.next;
				}
			while (n);
			Cf = !1;
		}
	}
	function Df() {
		Of();
	}
	function Of() {
		Sf = xf = !1;
		var e = 0;
		wf !== 0 && hp() && (e = wf);
		for (var t = Xe(), n = null, r = yf; r !== null;) {
			var i = r.next, a = kf(r, t);
			a === 0 ? (r.next = null, n === null ? yf = i : n.next = i, i === null && (bf = n)) : (n = r, (e !== 0 || a & 3) && (Sf = !0)), r = i;
		}
		Sd !== 0 && Sd !== 5 || Ef(e, !1), wf !== 0 && (wf = 0);
	}
	function kf(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - ct(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = St(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = H, n = W, n = _t(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (G === 2 || G === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && qe(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || yt(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && qe(r), D(n)) {
				case 2:
				case 8:
					n = $e;
					break;
				case 32:
					n = et;
					break;
				case 268435456:
					n = nt;
					break;
				default: n = et;
			}
			return r = Af.bind(null, e), n = Ke(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && qe(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function Af(e, t) {
		if (Sd !== 0 && Sd !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (lf() && e.callbackNode !== n) return null;
		var r = W;
		return r = _t(e, e === H ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (Ld(e, r, t), kf(e, Xe()), e.callbackNode != null && e.callbackNode === n ? Af.bind(null, e) : null);
	}
	function jf(e, t) {
		if (lf()) return null;
		Ld(e, t, !0);
	}
	function Mf() {
		bp(function() {
			V & 6 ? Ke(Qe, Df) : Of();
		});
	}
	function Nf() {
		if (wf === 0) {
			var e = Ka;
			e === 0 && (e = ft, ft <<= 1, !(ft & 261888) && (ft = 256)), wf = e;
		}
		return wf;
	}
	function Pf(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : On(e);
	}
	function Ff(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = Pf((i[Pt] || null).action), o = r.submitter;
			o && (t = (t = o[Pt] || null) ? Pf(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new Xn("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (wf !== 0) {
								var e = new FormData(i, o);
								ac(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), ac(n, {
							pending: !0,
							data: e,
							method: i.method,
							action: a
						}, a, e));
					},
					currentTarget: i
				}]
			});
		}
	}
	for (var If = 0; If < Ti.length; If++) {
		var Lf = Ti[If];
		Ei(Lf.toLowerCase(), "on" + (Lf[0].toUpperCase() + Lf.slice(1)));
	}
	Ei(_i, "onAnimationEnd"), Ei(vi, "onAnimationIteration"), Ei(yi, "onAnimationStart"), Ei("dblclick", "onDoubleClick"), Ei("focusin", "onFocus"), Ei("focusout", "onBlur"), Ei(bi, "onTransitionRun"), Ei(xi, "onTransitionStart"), Ei(Si, "onTransitionCancel"), Ei(Ci, "onTransitionEnd"), Qt("onMouseEnter", ["mouseout", "mouseover"]), Qt("onMouseLeave", ["mouseout", "mouseover"]), Qt("onPointerEnter", ["pointerout", "pointerover"]), Qt("onPointerLeave", ["pointerout", "pointerover"]), Zt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), Zt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), Zt("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), Zt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), Zt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), Zt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var Rf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), zf = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Rf));
	function Bf(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			e: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						ji(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						ji(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function $(e, t) {
		var n = t[It];
		n === void 0 && (n = t[It] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (Wf(t, e, 2, !1), n.add(r));
	}
	function Vf(e, t, n) {
		var r = 0;
		t && (r |= 4), Wf(n, e, r, t);
	}
	var Hf = "_reactListening" + Math.random().toString(36).slice(2);
	function Uf(e) {
		if (!e[Hf]) {
			e[Hf] = !0, Yt.forEach(function(t) {
				t !== "selectionchange" && (zf.has(t) || Vf(t, !1, e), Vf(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[Hf] || (t[Hf] = !0, Vf("selectionchange", !1, t));
		}
	}
	function Wf(e, t, n, r) {
		switch (Ch(t)) {
			case 2:
				var i = _h;
				break;
			case 8:
				i = vh;
				break;
			default: i = yh;
		}
		n = i.bind(null, t, n, e), i = void 0, !zn || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function Gf(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
			if (r === null) return;
			var s = r.tag;
			if (s === 3 || s === 4) {
				var c = r.stateNode.containerInfo;
				if (c === i) break;
				if (s === 4) for (s = r.return; s !== null;) {
					var l = s.tag;
					if ((l === 3 || l === 4) && s.stateNode.containerInfo === i) return;
					s = s.return;
				}
				for (; c !== null;) {
					if (s = Ut(c), s === null) return;
					if (l = s.tag, l === 5 || l === 6 || l === 26 || l === 27) {
						r = a = s;
						continue e;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		In(function() {
			var r = a, i = jn(n), s = [];
			e: {
				var c = wi.get(e);
				if (c !== void 0) {
					var l = Xn, u = e;
					switch (e) {
						case "keypress": if (Gn(n) === 0) break e;
						case "keydown":
						case "keyup":
							l = mr;
							break;
						case "focusin":
							u = "focus", l = ar;
							break;
						case "focusout":
							u = "blur", l = ar;
							break;
						case "beforeblur":
						case "afterblur":
							l = ar;
							break;
						case "click": if (n.button === 2) break e;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = rr;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = ir;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = _r;
							break;
						case _i:
						case vi:
						case yi:
							l = or;
							break;
						case Ci:
							l = vr;
							break;
						case "scroll":
						case "scrollend":
							l = Qn;
							break;
						case "wheel":
							l = yr;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = sr;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = hr;
							break;
						case "submit":
							l = gr;
							break;
						case "toggle":
						case "beforetoggle": l = br;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = Ln(m, p), g != null && d.push(Kf(m, g, h))), f) break;
						m = m.return;
					}
					0 < d.length && (c = new l(c, u, null, n, i), s.push({
						event: c,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				e: {
					if (l = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", l && n !== An && (u = n.relatedTarget || n.fromElement) && (Ut(u) || u[Ft])) break e;
					(c || l) && (u = i.window === i ? i : (l = i.ownerDocument) ? l.defaultView || l.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, l = l ? Ut(l) : null, l !== null && (f = o(l), d = l.tag, l !== f || d !== 5 && d !== 27 && d !== 6) && (l = null)) : (c = null, l = r), c !== l && (d = rr, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = hr, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = c == null ? u : Gt(c), h = l == null ? u : Gt(l), u = new d(g, m + "leave", c, n, i), u.target = f, u.relatedTarget = h, g = null, Ut(i) === r && (d = new d(p, m + "enter", l, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = c && l ? ne(c, l, Jf) : null, c !== null && Yf(s, u, c, d, !1), l !== null && f !== null && Yf(s, f, l, d, !0)));
				}
				e: {
					if (c = r ? Gt(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === "select" || l === "input" && c.type === "file") var _ = Br;
					else if (Pr(c)) {
						if (Vr) _ = Xr;
						else {
							_ = Jr;
							var v = qr;
						}
					} else l = c.nodeName, !l || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && Tn(r.elementType) && (_ = Br) : _ = Yr;
					if (_ &&= _(e, r)) {
						Fr(s, _, n, i);
						break e;
					}
					v && v(e, c, r);
				}
				switch (v = r ? Gt(r) : window, e) {
					case "focusin":
						(Pr(v) || v.contentEditable === "true") && (si = v, ci = r, li = null);
						break;
					case "focusout":
						li = ci = si = null;
						break;
					case "mousedown":
						ui = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						ui = !1, di(s, n, i);
						break;
					case "selectionchange": if (oi) break;
					case "keydown":
					case "keyup": di(s, n, i);
				}
				var y;
				if (Sr) e: {
					switch (e) {
						case "compositionstart":
							var b = "onCompositionStart";
							break e;
						case "compositionend":
							b = "onCompositionEnd";
							break e;
						case "compositionupdate":
							b = "onCompositionUpdate";
							break e;
					}
					b = void 0;
				}
				else Ar ? Or(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (Tr && n.locale !== "ko" && (Ar || b !== "onCompositionStart" ? b === "onCompositionEnd" && Ar && (y = Wn()) : (Vn = i, Hn = "value" in Vn ? Vn.value : Vn.textContent, Ar = !0)), v = qf(r, b), 0 < v.length && (b = new cr(b, e, null, n, i), s.push({
					event: b,
					listeners: v
				}), y ? b.data = y : (y = kr(n), y !== null && (b.data = y)))), (y = wr ? jr(e, n) : Mr(e, n)) && (b = qf(r, "onBeforeInput"), 0 < b.length && (v = new cr("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: v,
					listeners: b
				}), v.data = y)), Ff(s, e, r, n, i);
			}
			Bf(s, t);
		});
	}
	function Kf(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function qf(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = Ln(e, n), i != null && r.unshift(Kf(e, i, a)), i = Ln(e, t), i != null && r.push(Kf(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function Jf(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function Yf(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = Ln(n, a), l != null && o.unshift(Kf(n, l, c))) : i || (l = Ln(n, a), l != null && o.push(Kf(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var Xf = /\r\n?/g, Zf = /\u0000|\uFFFD/g;
	function Qf(e) {
		return (typeof e == "string" ? e : "" + e).replace(Xf, "\n").replace(Zf, "");
	}
	function $f(e, t) {
		return t = Qf(t), Qf(e) === t;
	}
	function ep(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || xn(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && xn(e, "" + r);
				else return;
				break;
			case "className":
				on(e, "class", r);
				break;
			case "tabIndex":
				on(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				on(e, n, r);
				break;
			case "style":
				wn(e, r, o);
				return;
			case "data": if (t !== "object") {
				on(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = On(r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof o == "function" && (n === "formAction" ? (t !== "input" && ep(e, t, "name", a.name, a, null), ep(e, t, "formEncType", a.formEncType, a, null), ep(e, t, "formMethod", a.formMethod, a, null), ep(e, t, "formTarget", a.formTarget, a, null)) : (ep(e, t, "encType", a.encType, a, null), ep(e, t, "method", a.method, a, null), ep(e, t, "target", a.target, a, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = On(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = kn);
				return;
			case "onScroll":
				r != null && $("scroll", e);
				return;
			case "onScrollEnd":
				r != null && $("scrollend", e);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref":
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = On(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "credentialless":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				$("beforetoggle", e), $("toggle", e), an(e, "popover", r);
				break;
			case "xlinkActuate":
				sn(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				sn(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				sn(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				sn(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				sn(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				sn(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				sn(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				sn(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				sn(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				an(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = En.get(n) || n, an(e, n, r);
			else return;
		}
		O = !0;
	}
	function tp(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				wn(e, r, o);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "children":
				if (typeof r == "string") xn(e, r);
				else if (typeof r == "number" || typeof r == "bigint") xn(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && $("scroll", e);
				return;
			case "onScrollEnd":
				r != null && $("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = kn);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref":
			case "innerText":
			case "textContent": return;
			default:
				if (!Xt.hasOwnProperty(n)) e: {
					if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), o = n.slice(2, a ? n.length - 7 : void 0), t = e[Pt] || null, t = t == null ? null : t[n], typeof t == "function" && e.removeEventListener(o, t, a), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, r, a);
						break e;
					}
					O = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : an(e, n, r);
				}
				return;
		}
		O = !0;
	}
	function np(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				$("error", e), $("load", e);
				var r = !1, a = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							a = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(i(137, t));
						default: ep(e, t, o, s, n, null);
					}
				}
				a && ep(e, t, "srcSet", n.srcSet, n, null), r && ep(e, t, "src", n.src, n, null);
				return;
			case "input":
				$("invalid", e);
				var c = o = s = a = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							a = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(i(137, t));
							break;
						default: ep(e, t, r, d, n, null);
					}
				}
				gn(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in $("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a], c != null)) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: ep(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && vn(e, !!r, n, !0) : vn(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in $("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						a = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(i(91));
						break;
					default: ep(e, t, s, c, n, null);
				}
				bn(e, r, a, o);
				return;
			case "option":
				for (l in n) n.hasOwnProperty(l) && (r = n[l], r != null) && (l === "selected" ? e.selected = r && typeof r != "function" && typeof r != "symbol" : ep(e, t, l, r, n, null));
				return;
			case "dialog":
				$("beforetoggle", e), $("toggle", e), $("cancel", e), $("close", e);
				break;
			case "iframe":
			case "object":
				$("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < Rf.length; r++) $(Rf[r], e);
				break;
			case "image":
				$("error", e), $("load", e);
				break;
			case "details":
				$("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": $("error", e), $("load", e);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u], r != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(i(137, t));
					default: ep(e, t, u, r, n, null);
				}
				return;
			default: if (Tn(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && tp(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && ep(e, t, c, r, n, null));
	}
	var rp = {};
	function ip(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var a = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked":
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || ep(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							m !== f && (O = !0), o = m;
							break;
						case "name":
							m !== f && (O = !0), a = m;
							break;
						case "checked":
							m !== f && (O = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (O = !0), d = m;
							break;
						case "value":
							m !== f && (O = !0), s = m;
							break;
						case "defaultValue":
							m !== f && (O = !0), c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && ep(e, t, p, m, r, f);
					}
				}
				hn(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || ep(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						o !== l && (O = !0), p = o;
						break;
					case "defaultValue":
						o !== l && (O = !0), c = o;
						break;
					case "multiple": o !== l && (O = !0), s = o;
					default: o !== l && ep(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? vn(e, !!n, n ? [] : "", !1) : vn(e, !!n, t, !0)) : vn(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value":
					case "children": break;
					default: ep(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						a !== o && (O = !0), p = a;
						break;
					case "defaultValue":
						a !== o && (O = !0), m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && ep(e, t, s, a, r, o);
				}
				yn(e, p, m);
				return;
			case "option":
				for (var h in n) p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h) && (h === "selected" ? e.selected = !1 : ep(e, t, h, null, r, p));
				for (l in r) p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null) && (l === "selected" ? (p !== m && (O = !0), e.selected = p && typeof p != "function" && typeof p != "symbol") : ep(e, t, l, p, r, m));
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && ep(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: ep(e, t, u, p, r, m);
				}
				return;
			default: if (Tn(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && tp(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || tp(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && ep(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || ep(e, t, f, p, r, m);
	}
	function ap(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function op() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && ap(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && ap(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
	}
	var sp = null, cp = null;
	function lp(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function up(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function dp(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function fp(e, t, n, r) {
		return n = lp(n).createElement(e), n[Nt] = r, n[Pt] = t, np(n, e, t), qt(n), n;
	}
	function pp(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var mp = null;
	function hp() {
		var e = window.event;
		return e && e.type === "popstate" ? e !== mp && (mp = e, !0) : (mp = null, !1);
	}
	var gp = typeof setTimeout == "function" ? setTimeout : void 0, _p = typeof clearTimeout == "function" ? clearTimeout : void 0, vp = typeof Promise == "function" ? Promise : void 0, yp = typeof requestAnimationFrame == "function" ? requestAnimationFrame : gp, bp = typeof queueMicrotask == "function" ? queueMicrotask : vp === void 0 ? gp : function(e) {
		return vp.resolve(null).then(e).catch(xp);
	};
	function xp(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function Sp(e) {
		return e === "head";
	}
	function Cp(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if (n = i.data, n === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), Hh(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") _m(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, _m(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[Bt] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && _m(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		Hh(t);
	}
	function wp(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
				if (n = r.data, n === "/$") {
					if (e === 0) break;
					e--;
				} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			}
			n = r;
		} while (n);
	}
	function Tp(e, t, n) {
		if (t = CSS.escape(t) === t ? t : "r-" + btoa(t).replace(/=/g, ""), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
			if (t = e.getClientRects(), t.length === 1) var r = 1;
			else for (var i = r = 0; i < t.length; i++) {
				var a = t[i];
				0 < a.width && 0 < a.height && r++;
			}
			r === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
		}
	}
	function Ep(e, t) {
		e = e.style, t = t.style;
		var n = t == null ? null : t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null;
		e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t == null ? null : t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n == null ? (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t) : e.margin = n));
	}
	function Dp(e, t, n) {
		return n = n.ownerDocument.defaultView, {
			rect: e,
			abs: t.position === "absolute" || t.position === "fixed",
			clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
			view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
		};
	}
	function Op(e) {
		return Dp(e.getBoundingClientRect(), getComputedStyle(e), e);
	}
	function kp(e) {
		var t = e.getBoundingClientRect();
		t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
		var n = getComputedStyle(e);
		return Dp(t, n, e);
	}
	function Ap(e) {
		return e.documentElement.clientHeight;
	}
	function jp(e) {
		this.addEventListener("load", e), this.addEventListener("error", e);
	}
	function Mp(e, t, n, r, i, a, o, s, c) {
		var l = t.nodeType === 9 ? t : t.ownerDocument;
		try {
			var u = l.startViewTransition({
				update: function() {
					var t = l.defaultView, n = t.navigation && t.navigation.transition, o = l.fonts.status;
					r();
					var s = [];
					if (o === "loaded" && (Ap(l), l.fonts.status === "loading" && s.push(l.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
						var f = c[d];
						if (!f.complete) {
							var p = f.getBoundingClientRect();
							if (0 < p.bottom && 0 < p.right && p.top < t.innerHeight && p.left < t.innerWidth) {
								if (u += Xm(f), u > $m) {
									s.length = o;
									break;
								}
								f = new Promise(jp.bind(f)), s.push(f);
							}
						}
					}
					if (0 < s.length) return t = Promise.race([Promise.all(s), new Promise(function(e) {
						return setTimeout(e, 500);
					})]).then(i, i), (n ? Promise.allSettled([n.finished, t]) : t).then(a, a);
					if (i(), n) return n.finished.then(a, a);
					a();
				},
				types: n
			});
			l.__reactViewTransition = u;
			var d = [];
			return u.ready.then(function() {
				for (var e = l.documentElement.getAnimations({ subtree: !0 }), t = 0; t < e.length; t++) {
					var n = e[t], r = n.effect, i = r.pseudoElement;
					if (i != null && i.startsWith("::view-transition")) {
						d.push(n), n = r.getKeyframes();
						for (var a = i = void 0, s = !0, c = 0; c < n.length; c++) {
							var u = n[c], f = u.width;
							if (i === void 0) i = f;
							else if (i !== f) {
								s = !1;
								break;
							}
							if (f = u.height, a === void 0) a = f;
							else if (a !== f) {
								s = !1;
								break;
							}
							delete u.width, delete u.height, u.transform === "none" && delete u.transform;
						}
						s && i !== void 0 && a !== void 0 && (r.setKeyframes(n), s = getComputedStyle(r.target, r.pseudoElement), s.width !== i || s.height !== a) && (s = n[0], s.width = i, s.height = a, s = n[n.length - 1], s.width = i, s.height = a, r.setKeyframes(n));
					}
				}
				o();
			}, function(e) {
				l.__reactViewTransition === u && (l.__reactViewTransition = null);
				try {
					if (typeof e == "object" && e) switch (e.name) {
						case "InvalidStateError": (e.message === "View transition was skipped because document visibility state is hidden." || e.message === "Skipping view transition because document visibility state has become hidden." || e.message === "Skipping view transition because viewport size changed." || e.message === "Transition was aborted because of invalid state") && (e = null);
					}
					e !== null && c(e);
				} finally {
					r(), i(), o();
				}
			}), u.finished.finally(function() {
				for (var e = 0; e < d.length; e++) d[e].cancel();
				l.__reactViewTransition === u && (l.__reactViewTransition = null), s();
			}), u;
		} catch {
			return r(), i(), o(), null;
		}
	}
	function Np(e, t) {
		this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
	}
	Np.prototype.animate = function(e, t) {
		return t = typeof t == "number" ? { duration: t } : x({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
	}, Np.prototype.getAnimations = function() {
		for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
			var a = n[i].effect;
			a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
		}
		return r;
	}, Np.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	};
	function Pp(e) {
		return {
			name: e,
			group: new Np("group", e),
			imagePair: new Np("image-pair", e),
			old: new Np("old", e),
			new: new Np("new", e)
		};
	}
	function Fp(e) {
		this._fragmentFiber = e, this._observers = this._eventListeners = null;
	}
	Fp.prototype.addEventListener = function(e, t, n) {
		var r = null, i = null;
		if (!(n != null && typeof n != "boolean" && (r = n.signal || null, r !== null && r.aborted))) {
			this._eventListeners === null && (this._eventListeners = []);
			var a = this._eventListeners;
			if (Bp(a, e, t, n) === -1) {
				var o = this, s = t;
				n != null && typeof n != "boolean" && !0 === n.once && (s = function(r) {
					o.removeEventListener(e, t, n), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
				}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener("abort", i, { once: !0 }), i = r.removeEventListener.bind(r, "abort", i)), r = Rp(n), a.push({
					type: e,
					listener: t,
					optionsOrUseCapture: n,
					attachedListener: s,
					cleanup: i
				}), f(this._fragmentFiber.child, !1, Ip, e, s, r);
			}
			this._eventListeners = a;
		}
	};
	function Ip(e, t, n, r) {
		return _(e).addEventListener(t, n, r), !1;
	}
	Fp.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = Bp(r, e, t, n), t !== -1)) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = Rp(i.optionsOrUseCapture), f(this._fragmentFiber.child, !1, Lp, e, n, i), r.splice(t, 1), a !== null && a();
		}
	};
	function Lp(e, t, n, r) {
		return _(e).removeEventListener(t, n, r), !1;
	}
	function Rp(e) {
		return e != null && typeof e != "boolean" && (!0 === e.once || e.signal instanceof AbortSignal) ? {
			capture: e.capture,
			passive: e.passive
		} : e;
	}
	function zp(e) {
		return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
	}
	function Bp(e, t, n, r) {
		if (e.length === 0) return -1;
		r = zp(r);
		for (var i = 0; i < e.length; i++) {
			var a = e[i];
			if (a.type === t && a.listener === n && zp(a.optionsOrUseCapture) === r) return i;
		}
		return -1;
	}
	Fp.prototype.dispatchEvent = function(e) {
		var t = p(this._fragmentFiber);
		if (t === null) return !0;
		t = _(t);
		var n = this._eventListeners;
		if (n !== null && 0 < n.length || !e.bubbles) {
			var r = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
			if (n) for (var i = 0; i < n.length; i++) {
				var a = n[i];
				r.addEventListener(a.type, a.attachedListener, Rp(a.optionsOrUseCapture));
			}
			if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, Rp(a.optionsOrUseCapture));
			return t.removeChild(r), e;
		}
		return t.dispatchEvent(e);
	}, Fp.prototype.focus = function(e) {
		f(this._fragmentFiber.child, !0, Vp, e, void 0, void 0);
	};
	function Vp(e, t) {
		return e.tag !== 6 && (e = _(e), pm(e, t));
	}
	Fp.prototype.focusLast = function(e) {
		var t = [];
		f(this._fragmentFiber.child, !0, Hp, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !Vp(t[n], e); n--);
	};
	function Hp(e, t) {
		return t.push(e), !1;
	}
	Fp.prototype.blur = function() {
		var e = p(this._fragmentFiber);
		e !== null && (e = _(e), e = lp(e).activeElement, e !== null && f(this._fragmentFiber.child, !1, Up, e, void 0, void 0));
	};
	function Up(e, t) {
		return e.tag !== 6 && (e = _(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
	}
	Fp.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), f(this._fragmentFiber.child, !1, Wp, e, void 0, void 0);
	};
	function Wp(e, t) {
		return e.tag === 6 || (e = _(e), t.observe(e)), !1;
	}
	Fp.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), f(this._fragmentFiber.child, !1, Gp, e, void 0, void 0);
			for (var n = t = 0; n < Kp.length; n++) {
				var r = Kp[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : Kp[t++] = r;
			}
			Kp.length = t;
		}
	};
	function Gp(e, t) {
		return e.tag === 6 || (e = _(e), t.unobserve(e)), !1;
	}
	var Kp = [], qp = !1;
	function Jp(e, t, n) {
		Kp.push({
			fragmentInstance: e,
			observer: t,
			instance: n
		}), qp || (qp = !0, mm(function() {
			qp = !1;
			var e = Kp;
			Kp = [];
			for (var t = 0; t < e.length; t++) {
				var n = e[t];
				n.observer.unobserve(n.instance);
			}
		}));
	}
	Fp.prototype.getClientRects = function() {
		var e = [];
		return f(this._fragmentFiber.child, !1, Yp, e, void 0, void 0), e;
	};
	function Yp(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = _(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	Fp.prototype.getRootNode = function(e) {
		var t = p(this._fragmentFiber);
		return t === null ? this : _(t).getRootNode(e);
	}, Fp.prototype.compareDocumentPosition = function(e) {
		var t = p(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		f(this._fragmentFiber.child, !1, Hp, n, void 0, void 0);
		var r = _(t);
		if (n.length === 0) {
			if (n = r, m(this._fragmentFiber)) {
				e: {
					for (t = this._fragmentFiber.return; t !== null;) {
						if (t.tag === 4) {
							t = t.stateNode.containerInfo;
							break e;
						}
						if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
						t = t.return;
					}
					t = null;
				}
				t != null && (n = t);
			}
			t = this._fragmentFiber;
			var i = r = n.compareDocumentPosition(e);
			return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = h(t)[1], n === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = _(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		t = _(n[0]), i = _(n[n.length - 1]);
		var a = m(this._fragmentFiber) ? t.parentElement : r;
		if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Xp(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	};
	function Xp(e, t, n, r, i) {
		var a = Ut(i);
		if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
			if (n = !!a) e: {
				for (; a !== null;) {
					if (a.tag === 7 && (a === t || a.alternate === t)) {
						n = !0;
						break e;
					}
					a = a.return;
				}
				n = !1;
			}
			return n;
		}
		if (e & Node.DOCUMENT_POSITION_CONTAINS) {
			if (a === null) return a = i.ownerDocument, i === a || i === a.documentElement || i === a.body;
			e: {
				for (a = t, t = p(t); a !== null;) {
					if (!(a.tag !== 5 && a.tag !== 3 && a.tag !== 27 || a !== t && a.alternate !== t)) {
						a = !0;
						break e;
					}
					a = a.return;
				}
				a = !1;
			}
			return a;
		}
		return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && (t = ne(n, a, te), t === null ? t = !1 : (f(t, !0, b, a, n), a = v, v = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && (t = ne(r, a, te), t === null ? t = !1 : (f(t, !0, ee, a, r), a = v, y = v = null, t = a !== null)), t) : !1;
	}
	function Zp(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	Fp.prototype.scrollIntoView = function(e) {
		if (typeof e == "object") throw Error(i(566));
		var t = [];
		f(this._fragmentFiber.child, !1, Hp, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = h(this._fragmentFiber);
			if (r = n ? r[1] || r[0] || p(this._fragmentFiber) : r[0] || r[1], r === null) return;
			if (r.tag === 6) {
				e = _(r), Zp(e, n);
				return;
			}
			if (r = _(r), r.nodeType !== 9) {
				if (r.nodeType === 11) {
					n = "host" in r ? r.host : null, n !== null && n.scrollIntoView(e);
					return;
				}
				r.scrollIntoView(e);
			}
		}
		for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
			var a = t[r];
			a.tag === 6 ? (a = _(a), Zp(a, n)) : _(a).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function Qp(e, t) {
		return e = _(e), $p(e, t), !1;
	}
	function $p(e, t) {
		e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
	}
	function em(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.addEventListener(i.type, i.attachedListener, Rp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			for (var r = 0, i = 0; i < Kp.length; i++) {
				var a = Kp[i];
				(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (Kp[r++] = a);
			}
			Kp.length = r, n.observe(e);
		}), $p(e, t));
	}
	function tm(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.removeEventListener(i.type, i.attachedListener, Rp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			typeof n.rootMargin == "string" ? Jp(t, n, e) : n.unobserve(e);
		}), e.reactFragments != null && e.reactFragments.delete(t));
	}
	function nm(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					nm(n), Ht(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function rm(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[Bt]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if (a = e.getAttribute("rel"), a === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (a = e.getAttribute("src"), (a !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if (e = lm(e.nextSibling), e === null) break;
		}
		return null;
	}
	function im(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = lm(e.nextSibling), e === null)) return null;
		return e;
	}
	function am(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = lm(e.nextSibling), e === null)) return null;
		return e;
	}
	function om(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function sm(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function cm(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function lm(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var um = null;
	function dm(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return lm(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function fm(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function pm(e, t) {
		function n() {
			r = !0;
		}
		if (e.ownerDocument.activeElement === e) return !0;
		var r = !1;
		try {
			e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
		} finally {
			e.ownerDocument.removeEventListener("focus", n, !0);
		}
		return r;
	}
	function mm(e) {
		yp(function() {
			yp(function(t) {
				return e(t);
			});
		});
	}
	function hm(e, t, n) {
		switch (t = lp(n), e) {
			case "html":
				if (e = t.documentElement, !e) throw Error(i(452));
				return e;
			case "head":
				if (e = t.head, !e) throw Error(i(453));
				return e;
			case "body":
				if (e = t.body, !e) throw Error(i(454));
				return e;
			default: throw Error(i(451));
		}
	}
	function gm(e, t, n) {
		for (var r in n) {
			var i = n[r];
			n.hasOwnProperty(r) && i != null && ep(e, t, r, null, rp, i);
		}
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === kn && (e.onclick = null), Ht(e);
	}
	function _m(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		Ht(e);
	}
	var vm = /* @__PURE__ */ new Map(), ym = /* @__PURE__ */ new Set();
	function bm(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var xm = w.d;
	w.d = {
		f: Sm,
		r: Cm,
		D: Em,
		C: Dm,
		L: Om,
		m: km,
		X: jm,
		S: Am,
		M: Mm
	};
	function Sm() {
		var e = xm.f(), t = Vd();
		return e || t;
	}
	function Cm(e) {
		var t = Wt(e);
		t !== null && t.tag === 5 && t.type === "form" ? sc(t) : xm.r(e);
	}
	var wm = typeof document > "u" ? null : document;
	function Tm(e, t, n) {
		var r = wm;
		if (r && typeof t == "string" && t) {
			var i = mn(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), ym.has(i) || (ym.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), np(t, "link", e), qt(t), r.head.appendChild(t)));
		}
	}
	function Em(e) {
		xm.D(e), Tm("dns-prefetch", e, null);
	}
	function Dm(e, t) {
		xm.C(e, t), Tm("preconnect", e, t);
	}
	function Om(e, t, n) {
		xm.L(e, t, n);
		var r = wm;
		if (r && e && t) {
			var i = "link[rel=\"preload\"][as=\"" + mn(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + mn(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + mn(n.imageSizes) + "\"]")) : i += "[href=\"" + mn(e) + "\"]";
			var a = i;
			switch (t) {
				case "style":
					a = Pm(e);
					break;
				case "script": a = Rm(e);
			}
			if (!(vm.has(a) || (e = x({
				rel: "preload",
				href: t === "image" && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), vm.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(Fm(a)) || t === "script" && r.querySelector(zm(a))))) {
				var o = r.createElement("link");
				np(o, "link", e), t === "style" && (o[Vt] = !0, o.onload = o.onerror = function() {
					Jt(o);
				}), qt(o), r.head.appendChild(o);
			}
		}
	}
	function km(e, t) {
		xm.m(e, t);
		var n = wm;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + mn(r) + "\"][href=\"" + mn(e) + "\"]", a = i;
			switch (r) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": a = Rm(e);
			}
			if (!vm.has(a) && (e = x({
				rel: "modulepreload",
				href: e
			}, t), vm.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (n.querySelector(zm(a))) return;
				}
				r = n.createElement("link"), np(r, "link", e), qt(r), n.head.appendChild(r);
			}
		}
	}
	function Am(e, t, n) {
		xm.S(e, t, n);
		var r = wm;
		if (r && e) {
			var i = Kt(r).hoistableStyles, a = Pm(e);
			t ||= "default";
			var o = i.get(a);
			if (!o) {
				var s = {
					loading: 0,
					preload: null
				};
				if (o = r.querySelector(Fm(a))) s.loading = 5;
				else {
					e = x({
						rel: "stylesheet",
						href: e,
						"data-precedence": t
					}, n), (n = vm.get(a)) && Hm(e, n);
					var c = o = r.createElement("link");
					qt(c), np(c, "link", e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener("load", function() {
						s.loading |= 1;
					}), c.addEventListener("error", function() {
						s.loading |= 2;
					}), s.loading |= 4, Vm(o, t, r);
				}
				o = {
					type: "stylesheet",
					instance: o,
					count: 1,
					state: s
				}, i.set(a, o);
			}
		}
	}
	function jm(e, t) {
		xm.X(e, t);
		var n = wm;
		if (n && e) {
			var r = Kt(n).hoistableScripts, i = Rm(e), a = r.get(i);
			a || (a = n.querySelector(zm(i)), a || (e = x({
				src: e,
				async: !0
			}, t), (t = vm.get(i)) && Um(e, t), a = n.createElement("script"), qt(a), np(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Mm(e, t) {
		xm.M(e, t);
		var n = wm;
		if (n && e) {
			var r = Kt(n).hoistableScripts, i = Rm(e), a = r.get(i);
			a || (a = n.querySelector(zm(i)), a || (e = x({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = vm.get(i)) && Um(e, t), a = n.createElement("script"), qt(a), np(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Nm(e, t, n, r) {
		var a = (a = Me.current) ? bm(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Pm(n.href), t = Kt(a).hoistableStyles, r = t.get(n), r || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = Pm(n.href);
					var o = Kt(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(Fm(e))) ? o._p || (s.instance = o, s.state.loading = 5) : (o = vm.get(e), o || (o = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, vm.set(e, o)), Lm(a, e, o, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = Rm(n), t = Kt(a).hoistableScripts, r = t.get(n), r || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(i(444, e));
		}
	}
	function Pm(e) {
		return "href=\"" + mn(e) + "\"";
	}
	function Fm(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function Im(e) {
		return x({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function Lm(e, t, n, r) {
		if (t = e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]")) {
			if (!0 !== t[Vt]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[Vt] = !0, t.onload = t.onerror = Jt.bind(null, t), np(t, "link", n), qt(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function Rm(e) {
		return "[src=\"" + mn(e) + "\"]";
	}
	function zm(e) {
		return "script[async]" + e;
	}
	function Bm(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + mn(n.href) + "\"]");
				if (r) return t.instance = r, qt(r), r;
				var a = x({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), qt(r), np(r, "style", a), Vm(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = Pm(n.href);
				var o = e.querySelector(Fm(a));
				if (o) return t.state.loading |= 4, t.instance = o, qt(o), o;
				r = Im(n), (a = vm.get(a)) && Hm(r, a), o = (e.ownerDocument || e).createElement("link"), qt(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), np(o, "link", r), t.state.loading |= 4, Vm(o, n.precedence, e), t.instance = o;
			case "script": return o = Rm(n.src), (a = e.querySelector(zm(o))) ? (t.instance = a, qt(a), a) : (r = n, (a = vm.get(o)) && (r = x({}, n), Um(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), qt(a), np(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Vm(r, n.precedence, e));
		return t.instance;
	}
	function Vm(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
	}
	function Hm(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function Um(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var Wm = null;
	function Gm(e, t, n) {
		if (Wm === null) {
			var r = /* @__PURE__ */ new Map(), i = Wm = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = Wm, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[Bt] || a[Nt] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function Km(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function qm(e, t, n) {
		if (n === 1 || t.itemProp != null) return !1;
		switch (e) {
			case "meta":
			case "title": return !0;
			case "style":
				if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
				return !0;
			case "link":
				if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
				return t.rel !== "stylesheet" || (e = t.disabled, typeof t.precedence == "string" && e == null);
			case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
		}
		return !1;
	}
	function Jm(e, t) {
		return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
	}
	function Ym(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function Xm(e) {
		return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
	}
	function Zm(e, t) {
		typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Xm(t), e.suspenseyImages.push(t)), e = rh.bind(e), t.decode().then(e, e));
	}
	function Qm(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = Pm(r.href), a = t.querySelector(Fm(i));
				if (a) {
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = nh.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, qt(a);
					return;
				}
				a = t.ownerDocument || t, r = Im(r), (i = vm.get(i)) && Hm(r, i), a = a.createElement("link"), qt(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), np(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = nh.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var $m = 0;
	function eh(e, t) {
		return e.stylesheets && e.count === 0 && ah(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && ah(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && $m === 0 && ($m = 62500 * op());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && ah(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > $m ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function th(e) {
		if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
			if (e.stylesheets) ah(e, e.stylesheets);
			else if (e.unsuspend) {
				var t = e.unsuspend;
				e.unsuspend = null, t();
			}
		}
	}
	function nh() {
		this.count--, th(this);
	}
	function rh() {
		this.imgCount--, th(this);
	}
	var ih = null;
	function ah(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, ih = /* @__PURE__ */ new Map(), t.forEach(oh, e), ih = null, nh.call(e));
	}
	function oh(e, t) {
		if (!(t.state.loading & 4)) {
			var n = ih.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), ih.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = nh.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var sh = {
		$$typeof: le,
		Provider: null,
		Consumer: null,
		_currentValue: Te,
		_currentValue2: Te,
		_threadCount: 0
	};
	function ch(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = wt(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = wt(0), this.hiddenUpdates = wt(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function lh(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new ch(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = Hi(3, null, null, t), e.current = a, a.stateNode = e, t = za(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, xo(a), e;
	}
	function uh(e) {
		return e ? (e = Bi, e) : Bi;
	}
	function dh(e, t, n, r, i, a) {
		i = uh(i), r.context === null ? r.context = i : r.pendingContext = i, r = Co(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = wo(e, r, t), n !== null && (Id(n, e, t), To(n, e, t));
	}
	function fh(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function ph(e, t) {
		fh(e, t), (e = e.alternate) && fh(e, t);
	}
	function mh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Li(e, 67108864);
			t !== null && Id(t, e, 67108864), ph(e, 67108864);
		}
	}
	function hh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Nd();
			t = kt(t);
			var n = Li(e, t);
			n !== null && Id(n, e, t), ph(e, t);
		}
	}
	var gh = !0;
	function _h(e, t, n, r) {
		var i = C.T;
		C.T = null;
		var a = w.p;
		try {
			w.p = 2, yh(e, t, n, r);
		} finally {
			w.p = a, C.T = i;
		}
	}
	function vh(e, t, n, r) {
		var i = C.T;
		C.T = null;
		var a = w.p;
		try {
			w.p = 8, yh(e, t, n, r);
		} finally {
			w.p = a, C.T = i;
		}
	}
	function yh(e, t, n, r) {
		if (gh) {
			var i = bh(r);
			if (i === null) Gf(e, t, r, xh, n), Mh(e, r);
			else if (Ph(i, e, t, n, r)) r.stopPropagation();
			else if (Mh(e, r), t & 4 && -1 < jh.indexOf(e)) {
				for (; i !== null;) {
					var a = Wt(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = ht(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - ct(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									Tf(a), !(V & 6) && (yd = Xe() + 500, Ef(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = Li(a, 2), s !== null && Id(s, a, 2), Vd(), ph(a, 2);
					}
					if (a = bh(r), a === null && Gf(e, t, r, xh, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else Gf(e, t, r, null, n);
		}
	}
	function bh(e) {
		return e = jn(e), Sh(e);
	}
	var xh = null;
	function Sh(e) {
		if (xh = null, e = Ut(e), e !== null) {
			var t = o(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if (e = s(t), e !== null) return e;
					e = null;
				} else if (n === 31) {
					if (e = c(t), e !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return xh = e, null;
	}
	function Ch(e) {
		switch (e) {
			case "beforetoggle":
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
			case "seeked":
			case "submit":
			case "toggle":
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
			case "fullscreenerror":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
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
			case "resize":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (Ze()) {
				case Qe: return 2;
				case $e: return 8;
				case et:
				case tt: return 32;
				case nt: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var wh = !1, Th = null, Eh = null, Dh = null, Oh = /* @__PURE__ */ new Map(), kh = /* @__PURE__ */ new Map(), Ah = [], jh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function Mh(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				Th = null;
				break;
			case "dragenter":
			case "dragleave":
				Eh = null;
				break;
			case "mouseover":
			case "mouseout":
				Dh = null;
				break;
			case "pointerover":
			case "pointerout":
				Oh.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": kh.delete(t.pointerId);
		}
	}
	function Nh(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = Wt(t), t !== null && mh(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Ph(e, t, n, r, i) {
		switch (t) {
			case "focusin": return Th = Nh(Th, e, t, n, r, i), !0;
			case "dragenter": return Eh = Nh(Eh, e, t, n, r, i), !0;
			case "mouseover": return Dh = Nh(Dh, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return Oh.set(a, Nh(Oh.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, kh.set(a, Nh(kh.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function Fh(e) {
		var t = Ut(e.target);
		if (t !== null) {
			var n = o(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = s(n), t !== null) {
						e.blockedOn = t, jt(e.priority, function() {
							hh(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = c(n), t !== null) {
						e.blockedOn = t, jt(e.priority, function() {
							hh(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function Ih(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = bh(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				An = r, n.target.dispatchEvent(r), An = null;
			} else return t = Wt(n), t !== null && mh(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function Lh(e, t, n) {
		Ih(e) && n.delete(t);
	}
	function Rh() {
		wh = !1, Th !== null && Ih(Th) && (Th = null), Eh !== null && Ih(Eh) && (Eh = null), Dh !== null && Ih(Dh) && (Dh = null), Oh.forEach(Lh), kh.forEach(Lh);
	}
	function zh(e, n) {
		e.blockedOn === n && (e.blockedOn = null, wh || (wh = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, Rh)));
	}
	var Bh = null;
	function Vh(e) {
		Bh !== e && (Bh = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			Bh === e && (Bh = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (Sh(r || n) === null) continue;
					break;
				}
				var a = Wt(n);
				a !== null && (e.splice(t, 3), t -= 3, ac(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function Hh(e) {
		function t(t) {
			return zh(t, e);
		}
		Th !== null && zh(Th, e), Eh !== null && zh(Eh, e), Dh !== null && zh(Dh, e), Oh.forEach(t), kh.forEach(t);
		for (var n = 0; n < Ah.length; n++) {
			var r = Ah[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < Ah.length && (n = Ah[0], n.blockedOn === null);) Fh(n), n.blockedOn === null && Ah.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[Pt] || null;
			if (typeof a == "function") o || Vh(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[Pt] || null) s = o.formAction;
					else if (Sh(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Vh(n);
			}
		}
	}
	function Uh() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function Wh(e) {
		this._internalRoot = e;
	}
	Gh.prototype.render = Wh.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(i(409));
		dh(t.current, Nd(), e, t, null, null);
	}, Gh.prototype.unmount = Wh.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			dh(e.current, 2, null, e, null, null), Vd(), t[Ft] = null;
		}
	};
	function Gh(e) {
		this._internalRoot = e;
	}
	Gh.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = At();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < Ah.length && t !== 0 && t < Ah[n].priority; n++);
			Ah.splice(n, 0, e), n === 0 && Fh(e);
		}
	};
	var Kh = n.version;
	if (Kh !== "19.3.1") throw Error(i(527, Kh, "19.3.1"));
	w.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = u(t), e = e === null ? null : d(e), e = e === null ? null : e.stateNode, e;
	};
	var qh = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: C,
		reconcilerVersion: "19.3.1"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var Jh = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!Jh.isDisabled && Jh.supportsFiber) try {
			at = Jh.inject(qh), ot = Jh;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!a(e)) throw Error(i(299));
		var n = !1, r = "", o = Oc, s = kc, c = Ac;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = lh(e, 1, !1, null, null, n, r, null, o, s, c, Uh), e[Ft] = t.current, Uf(e), new Wh(t);
	};
})), St = /* @__PURE__ */ ft(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = xt();
})), Ct = /* @__PURE__ */ ft(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), wt = /* @__PURE__ */ ft(((e, t) => {
	t.exports = Ct();
})), Tt = /* @__PURE__ */ ft(((e) => {
	var t = gt();
	function n(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var r = typeof Object.is == "function" ? Object.is : n, i = t.useState, a = t.useEffect, o = t.useLayoutEffect, s = t.useDebugValue;
	function c(e, t) {
		var n = t(), r = i({ inst: {
			value: n,
			getSnapshot: t
		} }), c = r[0].inst, u = r[1];
		return o(function() {
			c.value = n, c.getSnapshot = t, l(c) && u({ inst: c });
		}, [
			e,
			n,
			t
		]), a(function() {
			return l(c) && u({ inst: c }), e(function() {
				l(c) && u({ inst: c });
			});
		}, [e]), s(n), n;
	}
	function l(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !r(e, n);
		} catch {
			return !0;
		}
	}
	function u(e, t) {
		return t();
	}
	var d = typeof window > "u" || window.document === void 0 || window.document.createElement === void 0 ? u : c;
	e.useSyncExternalStore = t.useSyncExternalStore === void 0 ? d : t.useSyncExternalStore;
})), Et = /* @__PURE__ */ ft(((e, t) => {
	t.exports = Tt();
})), Dt = /* @__PURE__ */ ft(((e) => {
	var t = gt(), n = Et();
	function r(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var i = typeof Object.is == "function" ? Object.is : r, a = n.useSyncExternalStore, o = t.useRef, s = t.useEffect, c = t.useMemo, l = t.useDebugValue;
	e.useSyncExternalStoreWithSelector = function(e, t, n, r, u) {
		var d = o(null);
		if (d.current === null) {
			var f = {
				hasValue: !1,
				value: null
			};
			d.current = f;
		} else f = d.current;
		d = c(function() {
			function e(e) {
				if (!a) {
					if (a = !0, o = e, e = r(e), u !== void 0 && f.hasValue) {
						var t = f.value;
						if (u(t, e)) return s = t;
					}
					return s = e;
				}
				if (t = s, i(o, e)) return t;
				var n = r(e);
				return u !== void 0 && u(t, n) ? (o = e, t) : (o = e, s = n);
			}
			var a = !1, o, s, c = n === void 0 ? null : n;
			return [function() {
				return e(t());
			}, c === null ? void 0 : function() {
				return e(c());
			}];
		}, [
			t,
			n,
			r,
			u
		]);
		var p = a(e, d[0], d[1]);
		return s(function() {
			f.hasValue = !0, f.value = p;
		}, [p]), l(p), p;
	};
})), Ot = /* @__PURE__ */ ft(((e, t) => {
	t.exports = Dt();
})), E = /* @__PURE__ */ mt(gt(), 1), kt = St(), D = wt(), At = /* @__PURE__ */ mt(Ot(), 1), jt = (e) => {
	let t, n = /* @__PURE__ */ new Set(), r = (e, r) => {
		let i = typeof e == "function" ? e(t) : e;
		if (!Object.is(i, t)) {
			let e = t;
			t = r ?? (typeof i != "object" || !i) ? i : Object.assign({}, t, i), n.forEach((n) => n(t, e));
		}
	}, i = () => t, a = {
		setState: r,
		getState: i,
		getInitialState: () => o,
		subscribe: (e) => (n.add(e), () => n.delete(e))
	}, o = t = e(r, i, a);
	return a;
}, Mt = ((e) => e ? jt(e) : jt), { useSyncExternalStoreWithSelector: Nt } = At.default, Pt = (e) => e;
function Ft(e, t = Pt, n) {
	let r = Nt(e.subscribe, e.getState, e.getInitialState, t, n);
	return E.useDebugValue(r), r;
}
var It = (e, t) => {
	let n = Mt(e), r = (e, r = t) => Ft(n, e, r);
	return Object.assign(r, n), r;
}, Lt = ((e, t) => e ? It(e, t) : It), Rt = (e) => typeof e == "object" && typeof e.then == "function", zt = [];
function Bt(e, t, n = (e, t) => e === t) {
	if (e === t) return !0;
	if (!e || !t) return !1;
	let r = e.length;
	if (t.length !== r) return !1;
	for (let i = 0; i < r; i++) if (!n(e[i], t[i])) return !1;
	return !0;
}
function Vt(e, t = null, n = !1, r = {}) {
	t === null && (t = [e]);
	for (let e of zt) if (Bt(t, e.keys, e.equal)) {
		if (n) return;
		if (Object.prototype.hasOwnProperty.call(e, "error")) throw e.error;
		if (Object.prototype.hasOwnProperty.call(e, "response")) return r.lifespan && r.lifespan > 0 && (e.timeout && clearTimeout(e.timeout), e.timeout = setTimeout(e.remove, r.lifespan)), e.response;
		if (!n) throw e.promise;
	}
	let i = {
		keys: t,
		equal: r.equal,
		remove: () => {
			let e = zt.indexOf(i);
			e !== -1 && zt.splice(e, 1);
		},
		promise: (Rt(e) ? e : e(...t)).then((e) => {
			i.response = e, r.lifespan && r.lifespan > 0 && (i.timeout = setTimeout(i.remove, r.lifespan));
		}).catch((e) => i.error = e)
	};
	if (zt.push(i), !n) throw i.promise;
}
var Ht = (e, t, n) => Vt(e, t, !1, n), Ut = (e, t, n) => void Vt(e, t, !0, n), Wt = (e) => {
	if (e === void 0 || e.length === 0) zt.splice(0, zt.length);
	else {
		let t = zt.find((t) => Bt(e, t.keys, t.equal));
		t && t.remove();
	}
};
typeof window < "u" && (window.document?.createElement || window.navigator?.product === "ReactNative") ? E.useLayoutEffect : E.useEffect;
function Gt(e, t, n) {
	if (!e) return;
	if (n(e) === !0) return e;
	let r = t ? e.return : e.child;
	for (; r;) {
		let e = Gt(r, t, n);
		if (e) return e;
		r = t ? null : r.sibling;
	}
}
function Kt(e) {
	try {
		return Object.defineProperties(e, {
			_currentRenderer: {
				get() {
					return null;
				},
				set() {}
			},
			_currentRenderer2: {
				get() {
					return null;
				},
				set() {}
			}
		});
	} catch {
		return e;
	}
}
var qt = /* @__PURE__ */ Kt(/* @__PURE__ */ E.createContext(null)), Jt = class extends E.Component {
	render() {
		return /* @__PURE__ */ E.createElement(qt.Provider, { value: this._reactInternals }, this.props.children);
	}
};
function Yt() {
	let e = E.useContext(qt);
	if (e === null) throw Error("its-fine: useFiber must be called within a <FiberProvider />!");
	let t = E.useId();
	return E.useMemo(() => {
		for (let n of [e, e?.alternate]) {
			if (!n) continue;
			let e = Gt(n, !1, (e) => {
				let n = e.memoizedState;
				for (; n;) {
					if (n.memoizedState === t) return !0;
					n = n.next;
				}
			});
			if (e) return e;
		}
	}, [e, t]);
}
var Xt = Symbol.for("react.context"), Zt = (e) => typeof e == "object" && !!e && "$$typeof" in e && e.$$typeof === Xt;
function Qt() {
	let e = Yt(), [t] = E.useState(() => /* @__PURE__ */ new Map());
	t.clear();
	let n = e;
	for (; n;) {
		let e = n.type;
		Zt(e) && e !== qt && !t.has(e) && t.set(e, E.use(Kt(e))), n = n.return;
	}
	return t;
}
function $t() {
	let e = Qt();
	return E.useMemo(() => Array.from(e.keys()).reduce((t, n) => (r) => /* @__PURE__ */ E.createElement(t, null, /* @__PURE__ */ E.createElement(n.Provider, {
		...r,
		value: e.get(n)
	})), (e) => /* @__PURE__ */ E.createElement(Jt, { ...e })), [e]);
}
function en(e) {
	if (typeof requestAnimationFrame == "function") {
		let t = requestAnimationFrame(e);
		return () => cancelAnimationFrame(t);
	}
	let t = setTimeout(e, 16);
	return () => clearTimeout(t);
}
function tn() {
	if (!E.Activity) throw Error("its-fine: useActivityBridge requires React 19.2 or later!");
	let e = Yt(), [t] = E.useState(() => {
		let t = [], n = !1;
		Gt(e, !0, (e) => {
			if (e.elementType === E.Activity) {
				let n = e.child?.tag === 22 ? e.child.stateNode : null;
				if (typeof n?._visibility != "number") throw Error("its-fine: unsupported React Activity internals!");
				t.push(n);
			} else e.tag === 22 && e.return?.elementType !== E.Activity && (n = !0);
		});
		let r = "hidden", i = /* @__PURE__ */ new Set(), a, o = {
			mounted: !1,
			connected: !1,
			subscribe(e) {
				return i.add(e), () => {
					i.delete(e);
				};
			},
			sync(e) {
				o.mounted && !o.connected && n && t.length > 0 ? a ||= en(() => {
					a = void 0, o.sync(!0);
				}) : (a?.(), a = void 0);
				let s = r;
				if (o.mounted ? o.connected ? s = "visible" : e && (s = t.every((e) => !!(e._visibility & 1)) ? "visible" : "hidden") : s = "hidden", r !== s) {
					r = s;
					for (let e of i) e();
				}
			},
			Bridge({ children: e }) {
				return /* @__PURE__ */ E.createElement(E.Activity, { mode: E.useSyncExternalStore(o.subscribe, () => r, () => "hidden") }, e);
			}
		};
		return o;
	});
	return E.useInsertionEffect(() => (t.mounted = !0, queueMicrotask(() => t.sync(!1)), () => {
		t.mounted = !1, queueMicrotask(() => t.sync(!1));
	}), [t]), E.useLayoutEffect(() => (t.connected = !0, t.sync(!1), () => {
		t.connected = !1, t.sync(!0);
	}), [t]), t.Bridge;
}
// node_modules/@react-three/fiber/dist/events-e51d7528.esm.js
var nn = /* @__PURE__ */ mt(vt()), O = /* @__PURE__ */ ((e, t) => typeof window < "u" && ((e = window.document)?.createElement || (t = window.navigator)?.product === "ReactNative"))() ? E.useLayoutEffect : E.useEffect;
function rn(e) {
	let t = E.useRef(e);
	return O(() => void (t.current = e), [e]), t;
}
function an({ promise: e, onSettled: t }) {
	return E.use(e), O(t, [t]), null;
}
function on() {
	let [e, t] = E.useState(null), n = E.useCallback(() => t(null), []), r = E.useCallback((e) => t((t) => t ?? Promise.resolve(e).then(() => {}, () => {})), []);
	return [e ? /*#__PURE__*/ (0, D.jsx)(E.Suspense, {
		fallback: null,
		children: /*#__PURE__*/ (0, D.jsx)(an, {
			promise: e,
			onSettled: n
		})
	}) : null, r];
}
var sn = E.Activity ? tn : () => E.Fragment;
function cn() {
	let e = Yt(), t = $t(), n = sn();
	return E.useMemo(() => ({ children: r }) => {
		let i = Gt(e, !0, (e) => e.type === E.StrictMode) ? E.StrictMode : E.Fragment;
		return /*#__PURE__*/ (0, D.jsx)(i, { children: /*#__PURE__*/ (0, D.jsx)(n, { children: /*#__PURE__*/ (0, D.jsx)(t, { children: r }) }) });
	}, [
		e,
		t,
		n
	]);
}
function ln({ set: e }) {
	return O(() => (e(new Promise(() => null)), () => e(!1)), [e]), null;
}
var un = /* @__PURE__ */ ((e) => (e = class extends E.Component {
	constructor(...e) {
		super(...e), this.state = { error: !1 };
	}
	componentDidCatch(e) {
		this.props.set(e);
	}
	render() {
		return this.state.error ? null : this.props.children;
	}
}, e.getDerivedStateFromError = () => ({ error: !0 }), e))();
function dn(e) {
	let t = e.root;
	for (; t.getState().previousRoot;) t = t.getState().previousRoot;
	return t;
}
var fn = (e) => e && e.isOrthographicCamera, pn = (e) => e && e.hasOwnProperty("current"), mn = (e) => e != null && (typeof e == "string" || typeof e == "number" || e.isColor), hn = () => {};
function gn(e) {
	let t = typeof window < "u" ? window.devicePixelRatio ?? 2 : 1;
	return Array.isArray(e) ? Math.min(Math.max(e[0], t), e[1]) : e;
}
function _n(e) {
	if (typeof window > "u" || typeof window.matchMedia != "function" || !window.devicePixelRatio) return () => {};
	let t, n = () => {
		try {
			var e;
			t = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`), typeof t?.addEventListener == "function" ? t.addEventListener("change", i) : (e = t) == null || e.addListener == null || e.addListener(i);
		} catch {
			t = void 0;
		}
	}, r = () => {
		var e;
		typeof t?.removeEventListener == "function" ? t.removeEventListener("change", i) : (e = t) == null || e.removeListener == null || e.removeListener(i), t = void 0;
	}, i = () => {
		r(), n(), e();
	};
	return n(), r;
}
function vn(e) {
	return e.__r3f?.root.getState();
}
var yn = {
	obj: (e) => e === Object(e) && !yn.arr(e) && typeof e != "function",
	fun: (e) => typeof e == "function",
	str: (e) => typeof e == "string",
	num: (e) => typeof e == "number",
	boo: (e) => typeof e == "boolean",
	und: (e) => e === void 0,
	nul: (e) => e === null,
	arr: (e) => Array.isArray(e),
	equ(e, t, { arrays: n = "shallow", objects: r = "reference", strict: i = !0 } = {}) {
		if (typeof e != typeof t || !!e != !!t) return !1;
		if (yn.str(e) || yn.num(e) || yn.boo(e)) return e === t;
		let a = yn.obj(e);
		if (a && r === "reference") return e === t;
		let o = yn.arr(e);
		if (o && n === "reference") return e === t;
		if ((o || a) && e === t) return !0;
		let s;
		for (s in e) if (!(s in t)) return !1;
		if (a && n === "shallow" && r === "shallow") {
			for (s in i ? t : e) if (!yn.equ(e[s], t[s], {
				strict: i,
				objects: "reference"
			})) return !1;
		} else for (s in i ? t : e) if (e[s] !== t[s]) return !1;
		if (yn.und(s)) {
			if (o && e.length === 0 && t.length === 0 || a && Object.keys(e).length === 0 && Object.keys(t).length === 0) return !0;
			if (e !== t) return !1;
		}
		return !0;
	}
};
function bn(e) {
	let t = {
		nodes: {},
		materials: {},
		meshes: {}
	};
	return e && e.traverse((e) => {
		e.name && (t.nodes[e.name] = e), e.material && !t.materials[e.material.name] && (t.materials[e.material.name] = e.material), e.isMesh && !t.meshes[e.name] && (t.meshes[e.name] = e);
	}), t;
}
function xn(e) {
	e.type !== "Scene" && (e.dispose == null || e.dispose());
	for (let t in e) {
		let n = e[t];
		n?.type !== "Scene" && (n == null || n.dispose == null || n.dispose());
	}
}
var Sn = [
	"children",
	"key",
	"ref"
];
function Cn(e) {
	let t = {};
	for (let n in e) Sn.includes(n) || (t[n] = e[n]);
	return t;
}
function wn(e, t, n, r) {
	let i = e, a = i?.__r3f;
	return a || (a = {
		root: t,
		type: n,
		parent: null,
		children: [],
		props: Cn(r),
		object: i,
		eventCount: 0,
		handlers: {},
		previousVisible: void 0,
		isHidden: !1
	}, i && (i.__r3f = a)), a;
}
function Tn(e, t) {
	if (!t.includes("-") || t in e) return {
		root: e,
		key: t,
		target: e[t]
	};
	let n = e, r = t.split("-");
	for (let i of r) {
		if (typeof n != "object" || !n) {
			if (n !== void 0) {
				let e = r.slice(r.indexOf(i)).join("-");
				return {
					root: n,
					key: e,
					target: void 0
				};
			}
			return {
				root: e,
				key: t,
				target: void 0
			};
		}
		t = i, e = n, n = n[t];
	}
	return {
		root: e,
		key: t,
		target: n
	};
}
var En = /-\d+$/;
function Dn(e, t) {
	if (yn.str(t.props.attach)) {
		if (En.test(t.props.attach)) {
			let n = t.props.attach.replace(En, ""), { root: r, key: i } = Tn(e.object, n);
			Array.isArray(r[i]) || (r[i] = []);
		}
		let { root: n, key: r } = Tn(e.object, t.props.attach);
		t.previousAttach = n[r], n[r] = t.object;
	} else yn.fun(t.props.attach) && (t.previousAttach = t.props.attach(e.object, t.object));
}
function On(e, t) {
	if (yn.str(t.props.attach)) {
		let { root: n, key: r } = Tn(e.object, t.props.attach), i = t.previousAttach;
		i === void 0 ? delete n[r] : n[r] = i;
	} else t.previousAttach == null || t.previousAttach(e.object, t.object);
	delete t.previousAttach;
}
var kn = [
	...Sn,
	"args",
	"dispose",
	"attach",
	"object",
	"onUpdate",
	"dispose"
], An = /* @__PURE__ */ new Map();
function jn(e) {
	let t = An.get(e.constructor);
	try {
		t || (t = new e.constructor(), An.set(e.constructor, t));
	} catch {}
	return t;
}
function Mn(e, t) {
	let n = {};
	for (let r in t) if (!kn.includes(r) && !yn.equ(t[r], e.props[r])) {
		n[r] = t[r];
		for (let e in t) e.startsWith(`${r}-`) && (n[e] = t[e]);
	}
	for (let r in e.props) {
		if (kn.includes(r) || t.hasOwnProperty(r)) continue;
		let { root: i, key: a } = Tn(e.object, r);
		if (i.constructor && i.constructor.length === 0) {
			let e = jn(i);
			yn.und(e) || (n[r] = e[a]);
		} else n[r] = 0;
	}
	return n;
}
var Nn = [
	"map",
	"emissiveMap",
	"sheenColorMap",
	"specularColorMap",
	"envMap"
], Pn = /^on(Pointer|Click|DoubleClick|ContextMenu|Wheel)/;
function Fn(t, n) {
	var r;
	let i = t.__r3f, a = i && dn(i).getState(), o = i?.eventCount;
	for (let r in n) {
		let o = n[r];
		if (kn.includes(r)) continue;
		if (i && Pn.test(r)) {
			typeof o == "function" ? i.handlers[r] = o : delete i.handlers[r], i.eventCount = Object.keys(i.handlers).length;
			continue;
		}
		if (o === void 0) continue;
		if (r === "visible" && i != null && i.isHidden && i.previousVisible !== void 0) {
			i.previousVisible = o;
			continue;
		}
		let { root: c, key: l, target: u } = Tn(t, r);
		if (u === void 0 && (typeof c != "object" || !c)) throw Error(`R3F: Cannot set "${r}". Ensure it is an object before setting "${l}".`);
		if (u instanceof e.Layers && o instanceof e.Layers) u.mask = o.mask;
		else if (u instanceof e.Color && mn(o)) u.set(o);
		else if (typeof u == "object" && u && typeof u.set == "function" && typeof u.copy == "function" && o != null && o.constructor && u.constructor === o.constructor) u.copy(o);
		else if (typeof u == "object" && u && typeof u.set == "function" && Array.isArray(o)) typeof u.fromArray == "function" ? u.fromArray(o) : u.set(...o);
		else if (typeof u == "object" && u && typeof u.set == "function" && typeof o == "number") typeof u.setScalar == "function" ? u.setScalar(o) : u.set(o);
		else if (c instanceof e.ShaderMaterial && l === "uniforms" && yn.obj(o)) {
			yn.obj(c.uniforms) || (c.uniforms = {});
			let e = c.uniforms, t = o;
			for (let n in t) {
				let r = t[n], i = e[n];
				i ? Object.assign(i, r) : e[n] = { ...r };
			}
		} else {
			var s;
			c[l] = o, a && !a.linear && Nn.includes(l) && (s = c[l]) != null && s.isTexture && c[l].format === e.RGBAFormat && c[l].type === e.UnsignedByteType && (c[l].colorSpace = e.SRGBColorSpace);
		}
	}
	if (i != null && i.parent && a != null && a.internal && (r = i.object) != null && r.isObject3D && o !== i.eventCount) {
		let e = i.object, t = a.internal.interaction.indexOf(e);
		t > -1 && a.internal.interaction.splice(t, 1), i.eventCount && e.raycast !== null && a.internal.interaction.push(e);
	}
	return i && i.props.attach === void 0 && (i.object.isBufferGeometry ? i.props.attach = "geometry" : i.object.isMaterial && (i.props.attach = "material")), i && In(i), t;
}
function In(e) {
	var t;
	if (!e.parent) return;
	e.props.onUpdate == null || e.props.onUpdate(e.object);
	let n = (t = e.root) == null || t.getState == null ? void 0 : t.getState();
	n && n.internal.frames === 0 && n.invalidate();
}
function Ln(e, t) {
	e.manual || (fn(e) ? (e.left = t.width / -2, e.right = t.width / 2, e.top = t.height / 2, e.bottom = t.height / -2) : e.aspect = t.width / t.height, e.updateProjectionMatrix());
}
var Rn = (e) => e?.isObject3D;
function zn(e) {
	return (e.eventObject || e.object).uuid + "/" + e.index + e.instanceId;
}
function Bn(e, t, n, r) {
	let i = n.get(t);
	i && (n.delete(t), n.size === 0 && (e.delete(r), i.target.releasePointerCapture(r)));
}
function Vn(e, t, n) {
	let { internal: r } = e.getState();
	for (let e = 0; e < r.interaction.length; e++) r.interaction[e] === t && (r.interaction[e] = n);
	for (let e = 0; e < r.initialHits.length; e++) r.initialHits[e] === t && (r.initialHits[e] = n);
	r.hovered.forEach((e, i) => {
		if (e.eventObject === t || e.object === t) {
			r.hovered.delete(i);
			let a = {
				...e,
				eventObject: e.eventObject === t ? n : e.eventObject,
				object: e.object === t ? n : e.object
			};
			r.hovered.set(zn(a), a);
		}
	}), r.capturedMap.forEach((e) => {
		for (let [r, i] of Array.from(e)) {
			let { intersection: a } = i;
			(r === t || a.object === t || a.eventObject === t) && (r === t && e.delete(r), e.set(r === t ? n : r, {
				...i,
				intersection: {
					...a,
					object: a.object === t ? n : a.object,
					eventObject: a.eventObject === t ? n : a.eventObject
				}
			}));
		}
	});
}
function Hn(e, t) {
	let { internal: n } = e.getState();
	n.interaction = n.interaction.filter((e) => e !== t), n.initialHits = n.initialHits.filter((e) => e !== t), n.hovered.forEach((e, r) => {
		(e.eventObject === t || e.object === t) && n.hovered.delete(r);
	}), n.capturedMap.forEach((e, r) => {
		Bn(n.capturedMap, t, e, r);
	});
}
function Un(t) {
	function n(e) {
		let { internal: n } = t.getState(), r = e.offsetX - n.initialClick[0], i = e.offsetY - n.initialClick[1];
		return Math.round(Math.sqrt(r * r + i * i));
	}
	function r(e) {
		return e.filter((e) => [
			"Move",
			"Over",
			"Enter",
			"Out",
			"Leave"
		].some((t) => e.__r3f?.handlers["onPointer" + t]));
	}
	function i(e, n) {
		let r = t.getState(), i = /* @__PURE__ */ new Set(), a = [], o = n ? n(r.internal.interaction) : r.internal.interaction;
		for (let e = 0; e < o.length; e++) {
			let t = vn(o[e]);
			t && (t.raycaster.camera = void 0);
		}
		r.previousRoot || r.events.compute == null || r.events.compute(e, r);
		function s(t) {
			let n = vn(t);
			return !n || !n.events.enabled || n.raycaster.camera === null ? [] : (n.raycaster.camera === void 0 && (n.events.compute == null || n.events.compute(e, n, n.previousRoot?.getState()), n.raycaster.camera === void 0 && (n.raycaster.camera = null)), n.raycaster.camera ? n.raycaster.intersectObject(t, !0) : []);
		}
		let c = o.flatMap(s).sort((e, t) => {
			let n = vn(e.object), r = vn(t.object);
			return !n || !r ? e.distance - t.distance : r.events.priority - n.events.priority || e.distance - t.distance;
		}).filter((e) => {
			let t = zn(e);
			return !i.has(t) && (i.add(t), !0);
		});
		r.events.filter && (c = r.events.filter(c, r));
		for (let e of c) {
			let t = e.object;
			for (; t;) {
				var l;
				(l = t.__r3f) != null && l.eventCount && a.push({
					...e,
					eventObject: t
				}), t = t.parent;
			}
		}
		if ("pointerId" in e && r.internal.capturedMap.has(e.pointerId)) for (let t of r.internal.capturedMap.get(e.pointerId).values()) i.has(zn(t.intersection)) || a.push(t.intersection);
		return a;
	}
	function a(t, n, r, i) {
		if (t.length) {
			let a = { stopped: !1 };
			for (let s of t) {
				let c = vn(s.object);
				if (c || s.object.traverseAncestors((e) => {
					let t = vn(e);
					if (t) return c = t, !1;
				}), c) {
					let { raycaster: l, pointer: u, camera: d, internal: f } = c, p = new e.Vector3(u.x, u.y, 0).unproject(d), m = (e) => f.capturedMap.get(e)?.has(s.eventObject) ?? !1, h = (e) => {
						let t = {
							intersection: s,
							target: n.target
						};
						f.capturedMap.has(e) ? f.capturedMap.get(e).set(s.eventObject, t) : f.capturedMap.set(e, /* @__PURE__ */ new Map([[s.eventObject, t]])), n.target.setPointerCapture(e);
					}, g = (e) => {
						let t = f.capturedMap.get(e);
						t && Bn(f.capturedMap, s.eventObject, t, e);
					}, _ = {};
					for (let e in n) {
						let t = n[e];
						typeof t != "function" && (_[e] = t);
					}
					let v = {
						...s,
						..._,
						pointer: u,
						intersections: t,
						stopped: a.stopped,
						delta: r,
						unprojectedPoint: p,
						ray: l.ray,
						camera: d,
						stopPropagation() {
							let e = "pointerId" in n && f.capturedMap.get(n.pointerId);
							(!e || e.has(s.eventObject)) && (v.stopped = a.stopped = !0, f.hovered.size && Array.from(f.hovered.values()).find((e) => e.eventObject === s.eventObject) && o([...t.slice(0, t.indexOf(s)), s]));
						},
						target: {
							hasPointerCapture: m,
							setPointerCapture: h,
							releasePointerCapture: g
						},
						currentTarget: {
							hasPointerCapture: m,
							setPointerCapture: h,
							releasePointerCapture: g
						},
						nativeEvent: n
					};
					if (i(v), a.stopped === !0) break;
				}
			}
		}
		return t;
	}
	function o(e) {
		let { internal: n } = t.getState();
		for (let t of n.hovered.values()) if (!e.length || !e.find((e) => e.object === t.object && e.index === t.index && e.instanceId === t.instanceId)) {
			let r = t.eventObject.__r3f;
			if (n.hovered.delete(zn(t)), r != null && r.eventCount) {
				let n = r.handlers, i = {
					...t,
					intersections: e
				};
				n.onPointerOut == null || n.onPointerOut(i), n.onPointerLeave == null || n.onPointerLeave(i);
			}
		}
	}
	function s(e, t) {
		for (let n = 0; n < t.length; n++) {
			let r = t[n].__r3f;
			r == null || r.handlers.onPointerMissed == null || r.handlers.onPointerMissed(e);
		}
	}
	function c(e) {
		switch (e) {
			case "onPointerLeave":
			case "onPointerCancel": return () => o([]);
			case "onLostPointerCapture": return (e) => {
				let { internal: n } = t.getState();
				"pointerId" in e && n.capturedMap.has(e.pointerId) && requestAnimationFrame(() => {
					n.capturedMap.has(e.pointerId) && (n.capturedMap.delete(e.pointerId), o([]));
				});
			};
		}
		return function(c) {
			let { onPointerMissed: l, internal: u } = t.getState();
			u.lastEvent.current = c;
			let d = e === "onPointerMove", f = e === "onClick" || e === "onContextMenu" || e === "onDoubleClick", p = i(c, d ? r : void 0), m = f ? n(c) : 0;
			e === "onPointerDown" && (u.initialClick = [c.offsetX, c.offsetY], u.initialHits = p.map((e) => e.eventObject)), f && !p.length && m <= 2 && (s(c, u.interaction), l && l(c)), d && o(p);
			function h(t) {
				let n = t.eventObject, r = n.__r3f;
				if (!(r != null && r.eventCount)) return;
				let i = r.handlers;
				if (d) {
					if (i.onPointerOver || i.onPointerEnter || i.onPointerOut || i.onPointerLeave) {
						let e = zn(t), n = u.hovered.get(e);
						n ? n.stopped && t.stopPropagation() : (u.hovered.set(e, t), i.onPointerOver == null || i.onPointerOver(t), i.onPointerEnter == null || i.onPointerEnter(t));
					}
					i.onPointerMove == null || i.onPointerMove(t);
				} else {
					let r = i[e];
					r ? (!f || u.initialHits.includes(n)) && (s(c, u.interaction.filter((e) => !u.initialHits.includes(e))), r(t)) : f && u.initialHits.includes(n) && s(c, u.interaction.filter((e) => !u.initialHits.includes(e)));
				}
			}
			a(p, c, m, h);
		};
	}
	return { handlePointer: c };
}
var Wn = (e) => typeof e?.then == "function", Gn = (e) => Object.assign(Promise.resolve(e), {
	status: "fulfilled",
	value: e
}), Kn = (e) => {
	let t = Promise.reject(e);
	return t.catch(() => {}), Object.assign(t, {
		status: "rejected",
		reason: e
	});
}, qn = () => {
	let e, t, n = new Promise((r, i) => {
		e = (e) => {
			Object.assign(n, {
				status: "fulfilled",
				value: e
			}), r(e);
		}, t = (e) => {
			Object.assign(n, {
				status: "rejected",
				reason: e
			}), i(e);
		};
	});
	return n.status = "pending", n.catch(() => {}), {
		promise: n,
		resolve: e,
		reject: t
	};
}, Jn = (e) => !!(e != null && e.render);
function Yn(t, n) {
	let r = {
		canvas: t,
		powerPreference: "high-performance",
		antialias: !0,
		alpha: !0
	};
	return typeof n == "function" ? n(r) : Jn(n) ? n : new e.WebGLRenderer({
		...r,
		...n
	});
}
function Xn(e) {
	if ((e.hasInitialized == null ? void 0 : e.hasInitialized()) === !1) return;
	let t = Qn(() => {
		var t;
		return e.dispose ? e.dispose() : (t = e.renderLists) == null || t.dispose == null ? void 0 : t.dispose();
	});
	if (Wn(t)) return Promise.resolve(t).catch((e) => console.warn("[R3F] Error disposing renderer", e)).then(() => Qn(() => e.forceContextLoss == null ? void 0 : e.forceContextLoss()));
	Qn(() => e.forceContextLoss == null ? void 0 : e.forceContextLoss());
}
function Zn(e, t) {
	if (e) {
		if (t) return Xn(e);
		Qn(() => {
			var t;
			return (t = e.renderLists) == null || t.dispose == null ? void 0 : t.dispose();
		}), Qn(() => e.forceContextLoss == null ? void 0 : e.forceContextLoss());
	}
}
function Qn(e) {
	try {
		return e();
	} catch (e) {
		console.warn("[R3F] Error while unmounting root; teardown may be incomplete:", e);
	}
}
var $n = /* @__PURE__ */ E.createContext(null), er = (t, n) => {
	let r = Lt((r, i) => {
		let a = new e.Vector3(), o = new e.Vector3(), s = new e.Vector3();
		function c(e = i().camera, t = o, n = i().size) {
			let { width: r, height: c, top: l, left: u } = n, d = r / c;
			t.isVector3 ? s.copy(t) : s.set(...t);
			let f = e.getWorldPosition(a).distanceTo(s);
			if (fn(e)) return {
				width: r / e.zoom,
				height: c / e.zoom,
				top: l,
				left: u,
				factor: 1,
				distance: f,
				aspect: d
			};
			{
				let t = e.fov * Math.PI / 180, n = 2 * Math.tan(t / 2) * f, i = r / c * n;
				return {
					width: i,
					height: n,
					top: l,
					left: u,
					factor: r / i,
					distance: f,
					aspect: d
				};
			}
		}
		let l, u = (e) => r((t) => ({ performance: {
			...t.performance,
			current: e
		} })), d = new e.Vector2();
		return {
			set: r,
			get: i,
			gl: null,
			camera: null,
			raycaster: null,
			events: {
				priority: 1,
				enabled: !0,
				connected: !1
			},
			scene: null,
			xr: null,
			invalidate: (e = 1) => t(i(), e),
			advance: (e, t) => n(e, t, i()),
			legacy: !1,
			linear: !1,
			flat: !1,
			controls: null,
			clock: new e.Clock(),
			pointer: d,
			mouse: d,
			frameloop: "always",
			onPointerMissed: void 0,
			performance: {
				current: 1,
				min: .5,
				max: 1,
				debounce: 200,
				regress: () => {
					let e = i();
					l && clearTimeout(l), e.performance.current !== e.performance.min && u(e.performance.min), l = setTimeout(() => u(i().performance.max), e.performance.debounce);
				}
			},
			size: {
				width: 0,
				height: 0,
				top: 0,
				left: 0
			},
			viewport: {
				initialDpr: 0,
				dpr: 0,
				width: 0,
				height: 0,
				top: 0,
				left: 0,
				aspect: 0,
				distance: 0,
				factor: 0,
				getCurrentViewport: c
			},
			setEvents: (e) => r((t) => ({
				...t,
				events: {
					...t.events,
					...e
				}
			})),
			setSize: (e, t, n = 0, a = 0) => {
				let s = i().camera, l = {
					width: e,
					height: t,
					top: n,
					left: a
				};
				r((e) => ({
					size: l,
					viewport: {
						...e.viewport,
						...c(s, o, l)
					}
				}));
			},
			setDpr: (e) => r((t) => {
				let n = gn(e);
				return { viewport: {
					...t.viewport,
					dpr: n,
					initialDpr: t.viewport.initialDpr || n
				} };
			}),
			setFrameloop: (e = "always") => {
				let t = i().clock;
				t.stop(), t.elapsedTime = 0, e !== "never" && (t.start(), t.elapsedTime = 0), r(() => ({ frameloop: e }));
			},
			previousRoot: void 0,
			internal: {
				interaction: [],
				hovered: /* @__PURE__ */ new Map(),
				subscribers: [],
				initialClick: [0, 0],
				initialHits: [],
				capturedMap: /* @__PURE__ */ new Map(),
				lastEvent: /*#__PURE__*/ E.createRef(),
				active: !1,
				frames: 0,
				priority: 0,
				subscribe: (e, t, n) => {
					let r = i().internal;
					return r.priority += +(t > 0), r.subscribers.push({
						ref: e,
						priority: t,
						store: n
					}), r.subscribers = r.subscribers.sort((e, t) => e.priority - t.priority), () => {
						let n = i().internal;
						n != null && n.subscribers && (n.priority -= +(t > 0), n.subscribers = n.subscribers.filter((t) => t.ref !== e));
					};
				}
			}
		};
	}), i = r.getState(), a = i.size, o = i.viewport.dpr, s = i.camera;
	return r.subscribe(() => {
		let { camera: e, size: t, viewport: n, gl: i, set: c } = r.getState();
		if (t.width !== a.width || t.height !== a.height || n.dpr !== o) {
			a = t, o = n.dpr, Ln(e, t), n.dpr > 0 && i.setPixelRatio(n.dpr);
			let r = typeof HTMLCanvasElement < "u" && i.domElement instanceof HTMLCanvasElement;
			i.setSize(t.width, t.height, r);
		}
		e !== s && (s = e, c((t) => ({ viewport: {
			...t.viewport,
			...t.viewport.getCurrentViewport(e)
		} })));
	}), r.subscribe((e) => t(e)), r;
};
function tr() {
	let e = E.useContext($n);
	if (!e) throw Error("R3F: Hooks can only be used within the Canvas component!");
	return e;
}
function nr(e = (e) => e, t) {
	return tr()(e, t);
}
function rr(e, t = 0) {
	let n = tr(), r = n.getState().internal.subscribe, i = rn(e);
	return O(() => r(i, t, n), [
		t,
		r,
		n
	]), null;
}
var ir = /* @__PURE__ */ new WeakMap(), ar = (e) => typeof e == "function" && e?.prototype?.constructor === e;
function or(e, t) {
	return function(n, ...r) {
		let i;
		return ar(n) ? (i = ir.get(n), i || (i = new n(), ir.set(n, i))) : i = n, e && e(i), Promise.all(r.map((e) => new Promise((n, r) => i.load(e, (e) => {
			Rn(e?.scene) && Object.assign(e, bn(e.scene)), n(e);
		}, t, (t) => r(/* @__PURE__ */ Error(`Could not load ${e}: ${t?.message}`))))));
	};
}
function sr(e, t, n, r) {
	let i = Array.isArray(t) ? t : [t], a = Ht(or(n, r), [e, ...i], { equal: yn.equ });
	return Array.isArray(t) ? a : a[0];
}
sr.preload = function(e, t, n) {
	let r = Array.isArray(t) ? t : [t];
	return Ut(or(n), [e, ...r]);
}, sr.clear = function(e, t) {
	return Wt([e, ...Array.isArray(t) ? t : [t]]);
};
var cr = 1, lr = 8, ur = 32, dr = 2, fr = 268435456, pr = { objects: "shallow" };
function mr(e, t) {
	if (!t && typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement && e.parentElement) {
		let { width: t, height: n, top: r, left: i } = e.parentElement.getBoundingClientRect();
		return {
			width: t,
			height: n,
			top: r,
			left: i
		};
	}
	return !t && typeof OffscreenCanvas < "u" && e instanceof OffscreenCanvas ? {
		width: e.width,
		height: e.height,
		top: 0,
		left: 0
	} : {
		width: 0,
		height: 0,
		top: 0,
		left: 0,
		...t
	};
}
function hr({ store: t, configuration: n }, r, i) {
	let { gl: a, scene: o, camera: s, shadows: c = !1, linear: l = !1, flat: u = !1, legacy: d = !1, frameloop: f = "always", dpr: p = [1, 2], performance: m, onPointerMissed: h } = i, g = mr(r, i.size), _ = {
		...i,
		shadows: c,
		linear: l,
		flat: u,
		legacy: d,
		frameloop: f,
		size: g
	}, v = t.getState(), y = v.gl, b = n.previous, ee = (e) => !b || !yn.equ(_[e], b[e], pr);
	n.previous = void 0;
	let te = v.raycaster;
	if (te || v.set({ raycaster: te = new e.Raycaster() }), ee("raycaster")) {
		let { params: e, ...t } = i.raycaster ?? {};
		Fn(te, {
			...t,
			params: {
				...te.params,
				...e
			}
		});
	}
	if (!v.camera || v.camera === n.camera && ee("camera")) {
		n.camera = s;
		let t = s?.isCamera, r = t ? s : i.orthographic ? new e.OrthographicCamera(0, 0, 0, 0, .1, 1e3) : new e.PerspectiveCamera(75, 0, .1, 1e3);
		t || (r.position.z = 5, s && (Fn(r, s), r.manual || ("aspect" in s || "left" in s || "right" in s || "bottom" in s || "top" in s) && (r.manual = !0, r.updateProjectionMatrix())), !v.camera && !(s != null && s.rotation) && r.lookAt(0, 0, 0)), v.set({ camera: r }), te.camera = r;
	}
	if (!v.scene) {
		let n;
		o != null && o.isScene ? (n = o, wn(n, t, "", {})) : (n = new e.Scene(), wn(n, t, "", {}), o && Fn(n, o)), v.set({ scene: n });
	}
	if (i.events && !v.events.handlers && v.set({ events: i.events(t) }), ee("size") && v.setSize(g.width, g.height, g.top, g.left), v.viewport.dpr !== gn(p) && v.setDpr(p), ee("frameloop") && v.setFrameloop(f), ee("onPointerMissed") && v.set({ onPointerMissed: h }), m && ee("performance") && v.set((e) => ({ performance: {
		...e.performance,
		...m
	} })), !v.xr) {
		let e = (e, n) => {
			let r = t.getState();
			r.frameloop !== "never" && xi(e, !0, r, n);
		}, n = () => {
			let n = t.getState();
			n.gl.xr.enabled = n.gl.xr.isPresenting, n.gl.xr.setAnimationLoop(n.gl.xr.isPresenting ? e : null), n.gl.xr.isPresenting || bi(n);
		}, r = {
			connect() {
				let e = t.getState().gl;
				e.xr.addEventListener("sessionstart", n), e.xr.addEventListener("sessionend", n);
			},
			disconnect() {
				let e = t.getState().gl;
				e.xr.removeEventListener("sessionstart", n), e.xr.removeEventListener("sessionend", n);
			}
		};
		typeof y.xr?.addEventListener == "function" && r.connect(), v.set({ xr: r });
	}
	if (y.shadowMap && ee("shadows")) {
		let t = y.shadowMap.enabled, n = y.shadowMap.type;
		if (y.shadowMap.enabled = !!c, yn.boo(c)) y.shadowMap.type = e.PCFSoftShadowMap;
		else if (yn.str(c)) {
			let t = {
				basic: e.BasicShadowMap,
				percentage: e.PCFShadowMap,
				soft: e.PCFSoftShadowMap,
				variance: e.VSMShadowMap
			};
			y.shadowMap.type = t[c] ?? e.PCFSoftShadowMap;
		} else yn.obj(c) && Object.assign(y.shadowMap, c);
		(t !== y.shadowMap.enabled || n !== y.shadowMap.type) && (y.shadowMap.needsUpdate = !0);
	}
	let ne = a && !yn.fun(a) && !Jn(a) ? a : void 0;
	ee("legacy") && (e.ColorManagement.enabled = !d, v.set({ legacy: d })), ee("linear") && (ne?.outputColorSpace === void 0 && (y.outputColorSpace = l ? e.LinearSRGBColorSpace : e.SRGBColorSpace), v.set({ linear: l })), ee("flat") && (ne?.toneMapping === void 0 && (y.toneMapping = u ? e.NoToneMapping : e.ACESFilmicToneMapping), v.set({ flat: u })), ne && ee("gl") && Fn(y, ne), n.previous = _;
}
function gr(e) {
	let t = () => e.store.getState().gl?.xr, n = () => {
		var r, i, a;
		let o = e.store.getState();
		if ((r = t()) != null && r.isPresenting || (i = t()) != null && i.getSession != null && i.getSession()) {
			t().addEventListener("sessionend", n);
			return;
		}
		(a = t()) == null || a.removeEventListener == null || a.removeEventListener("sessionend", n);
		let s = e.configuration.previous;
		if (!s) return;
		let c = s.dpr ?? [1, 2];
		o.viewport.dpr !== gn(c) && o.setDpr(c);
	}, r = _n(n);
	return () => {
		var e;
		r(), (e = t()) == null || e.removeEventListener == null || e.removeEventListener("sessionend", n);
	};
}
var _r = {
	name: "@react-three/fiber",
	version: "9.8.2",
	description: "A React renderer for Threejs",
	keywords: [
		"react",
		"renderer",
		"fiber",
		"three",
		"threejs"
	],
	author: "Paul Henschel (https://github.com/drcmda)",
	license: "MIT",
	maintainers: [
		"Josh Ellis (https://github.com/joshuaellis)",
		"Cody Bennett (https://github.com/codyjasonbennett)",
		"Kris Baumgarter (https://github.com/krispya)"
	],
	bugs: { url: "https://github.com/pmndrs/react-three-fiber/issues" },
	homepage: "https://github.com/pmndrs/react-three-fiber#readme",
	repository: {
		type: "git",
		url: "git+https://github.com/pmndrs/react-three-fiber.git"
	},
	collective: {
		type: "opencollective",
		url: "https://opencollective.com/react-three-fiber"
	},
	main: "dist/react-three-fiber.cjs.js",
	module: "dist/react-three-fiber.esm.js",
	types: "dist/react-three-fiber.cjs.d.ts",
	"react-native": "native/dist/react-three-fiber-native.cjs.js",
	files: [
		"dist",
		"native",
		"react-reconciler",
		"CHANGELOG.md"
	],
	sideEffects: !1,
	preconstruct: { entrypoints: ["index.tsx", "native.tsx"] },
	scripts: { prebuild: "cp ../../readme.md readme.md" },
	devDependencies: {
		"@types/react-reconciler": "^0.33.0",
		"react-reconciler": "^0.34.0"
	},
	dependencies: {
		"@babel/runtime": "^7.17.8",
		"@types/webxr": "*",
		"base64-js": "^1.5.1",
		buffer: "^6.0.3",
		"its-fine": "^2.1.1",
		"react-use-measure": "^2.1.7",
		scheduler: "^0.28.0",
		"suspend-react": "^0.1.3",
		"use-sync-external-store": "^1.4.0",
		zustand: "^5.0.3"
	},
	peerDependencies: {
		expo: ">=43.0",
		"expo-asset": ">=8.4",
		"expo-file-system": ">=11.0",
		"expo-gl": ">=11.0",
		react: ">=19 <19.4",
		"react-dom": ">=19 <19.4",
		"react-native": ">=0.78",
		three: ">=0.156"
	},
	peerDependenciesMeta: {
		"react-dom": { optional: !0 },
		"react-native": { optional: !0 },
		expo: { optional: !0 },
		"expo-asset": { optional: !0 },
		"expo-file-system": { optional: !0 },
		"expo-gl": { optional: !0 }
	}
};
function vr(e) {
	return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var yr = { exports: {} }, br = { exports: {} };
br.exports;
var xr;
function Sr() {
	return xr || (xr = 1, function(e) {
		e.exports = function(e) {
			function t(e, t, n, r) {
				return new fo(e, t, n, r);
			}
			function n() {}
			function r(e) {
				var t = "https://react.dev/errors/" + e;
				if (1 < arguments.length) {
					t += "?args[]=" + encodeURIComponent(arguments[1]);
					for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
				}
				return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
			}
			function i(e) {
				for (var t = e, n = t; n && !n.alternate;) t = n, t.flags & 4098 && (e = t.return), n = t.return;
				for (; t.return;) t = t.return;
				return t.tag === 3 ? e : null;
			}
			function a(e) {
				if (i(e) !== e) throw Error(r(188));
			}
			function o(e) {
				var t = e.alternate;
				if (!t) {
					if (t = i(e), t === null) throw Error(r(188));
					return t === e ? e : null;
				}
				for (var n = e, o = t;;) {
					var s = n.return;
					if (s === null) break;
					var c = s.alternate;
					if (c === null) {
						if (o = s.return, o !== null) {
							n = o;
							continue;
						}
						break;
					}
					if (s.child === c.child) {
						for (c = s.child; c;) {
							if (c === n) return a(s), e;
							if (c === o) return a(s), t;
							c = c.sibling;
						}
						throw Error(r(188));
					}
					if (n.return !== o.return) n = s, o = c;
					else {
						for (var l = !1, u = s.child; u;) {
							if (u === n) {
								l = !0, n = s, o = c;
								break;
							}
							if (u === o) {
								l = !0, o = s, n = c;
								break;
							}
							u = u.sibling;
						}
						if (!l) {
							for (u = c.child; u;) {
								if (u === n) {
									l = !0, n = c, o = s;
									break;
								}
								if (u === o) {
									l = !0, o = c, n = s;
									break;
								}
								u = u.sibling;
							}
							if (!l) throw Error(r(189));
						}
					}
					if (n.alternate !== o) throw Error(r(190));
				}
				if (n.tag !== 3) throw Error(r(188));
				return n.stateNode.current === n ? e : t;
			}
			function s(e) {
				var t = e.tag;
				if (t === 5 || t === 26 || t === 27 || t === 6) return e;
				for (e = e.child; e !== null;) {
					if (t = s(e), t !== null) return t;
					e = e.sibling;
				}
				return null;
			}
			function c(e) {
				var t = e.tag;
				if (t === 5 || t === 26 || t === 27 || t === 6) return e;
				for (e = e.child; e !== null;) {
					if (e.tag !== 4 && (t = c(e), t !== null)) return t;
					e = e.sibling;
				}
				return null;
			}
			function l(e) {
				return typeof e != "object" || !e ? null : (e = L && e[L] || e["@@iterator"], typeof e == "function" ? e : null);
			}
			function u(e) {
				if (e == null) return null;
				if (typeof e == "function") return e.$$typeof === Yo ? null : e.displayName || e.name || null;
				if (typeof e == "string") return e;
				switch (e) {
					case Po: return "Fragment";
					case Io: return "Profiler";
					case Fo: return "StrictMode";
					case Bo: return "Suspense";
					case Vo: return "SuspenseList";
					case Wo: return "Activity";
					case qo: return "ViewTransition";
				}
				if (typeof e == "object") switch (e.$$typeof) {
					case No: return "Portal";
					case Ro: return e.displayName || "Context";
					case Lo: return (e._context.displayName || "Context") + ".Consumer";
					case zo:
						var t = e.render;
						return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
					case Ho: return t = e.displayName || null, t === null ? u(e.type) || "Memo" : t;
					case Uo:
						t = e._payload, e = e._init;
						try {
							return u(e(t));
						} catch {}
				}
				return null;
			}
			function d(e) {
				return { current: e };
			}
			function f(e) {
				0 > Pl || (e.current = Nl[Pl], Nl[Pl] = null, Pl--);
			}
			function p(e, t) {
				Pl++, Nl[Pl] = e.current, e.current = t;
			}
			function m(e) {
				return e >>>= 0, e === 0 ? 32 : 31 - (Ll(e) / Rl | 0) | 0;
			}
			function h(e) {
				var t = e & 42;
				if (t !== 0) return t;
				switch (e & -e) {
					case 1: return 1;
					case 2: return 2;
					case 4: return 4;
					case 8: return 8;
					case 16: return 16;
					case 32: return 32;
					case 64: return 64;
					case 128: return 128;
					case 256:
					case 512:
					case 1024:
					case 2048:
					case 4096:
					case 8192:
					case 16384:
					case 32768:
					case 65536:
					case 131072: return e & -e;
					case 262144:
					case 524288:
					case 1048576:
					case 2097152: return e & 3932160;
					case 4194304:
					case 8388608:
					case 16777216:
					case 33554432: return e & 62914560;
					case 67108864: return 67108864;
					case 0x8000000: return 0x8000000;
					case 268435456: return 268435456;
					case 536870912: return 536870912;
					case 0x40000000: return 0;
					default: return e;
				}
			}
			function g(e, t, n) {
				var r = e.pendingLanes;
				if (r === 0) return 0;
				var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
				e = e.warmLanes;
				var s = r & 0x7ffffff;
				return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = h(n))) : i = h(o) : i = h(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = h(n))) : i = h(o)) : i = h(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
			}
			function _(e, t) {
				return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
			}
			function v(e, t) {
				t & 8 && (t |= t & 32);
				var n = e.entangledLanes;
				if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
					var r = 31 - Il(n), i = 1 << r;
					t |= e[r], n &= ~i;
				}
				return t;
			}
			function y(e, t) {
				switch (e) {
					case 1:
					case 2:
					case 4:
					case 8:
					case 64: return t + 250;
					case 16:
					case 32:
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
					case 2097152: return t + 5e3;
					default: return -1;
				}
			}
			function b() {
				var e = Vl;
				return Vl <<= 1, !(Vl & 62914560) && (Vl = 4194304), e;
			}
			function ee(e) {
				for (var t = [], n = 0; 31 > n; n++) t.push(e);
				return t;
			}
			function te(e, t) {
				e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
			}
			function ne(e, t, n, r, i, a) {
				var o = e.pendingLanes;
				e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
				var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
				for (n = o & ~n; 0 < n;) {
					var u = 31 - Il(n), d = 1 << u;
					s[u] = 0, c[u] = -1;
					var f = l[u];
					if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
						var p = f[u];
						p !== null && (p.lane &= -536870913);
					}
					n &= ~d;
				}
				r !== 0 && x(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
			}
			function x(e, t, n) {
				e.pendingLanes |= t, e.suspendedLanes &= ~t;
				var r = 31 - Il(t);
				e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
			}
			function S(e, t) {
				var n = e.entangledLanes |= t;
				for (e = e.entanglements; n;) {
					var r = 31 - Il(n), i = 1 << r;
					i & t | e[r] & t && (e[r] |= t), n &= ~i;
				}
			}
			function re(e, t) {
				var n = t & -t;
				return n = n & 42 ? 1 : ie(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
			}
			function ie(e) {
				switch (e) {
					case 2:
						e = 1;
						break;
					case 8:
						e = 4;
						break;
					case 32:
						e = 16;
						break;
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
						e = 128;
						break;
					case 268435456:
						e = 0x8000000;
						break;
					default: e = 0;
				}
				return e;
			}
			function ae(e) {
				return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
			}
			function oe(e) {
				if (typeof Zl == "function" && Ql(e), eu && typeof eu.setStrictMode == "function") try {
					eu.setStrictMode($l, e);
				} catch {}
			}
			function se(e, t) {
				if (e.name != null && e.name !== "auto") return e.name;
				if (t.autoName !== null) return t.autoName;
				e = _f.identifierPrefix;
				var n = tu++;
				return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
			}
			function ce(e) {
				if (e == null || typeof e == "string") return e;
				var t = null, n = Tf;
				if (n !== null) for (var r = 0; r < n.length; r++) {
					var i = e[n[r]];
					if (i != null) {
						if (i === "none") return "none";
						t = t == null ? i : t + (" " + i);
					}
				}
				return t ?? e.default;
			}
			function le(e, t) {
				return e = ce(e), t = ce(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
			}
			function ue(e, t) {
				return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
			}
			function de(e) {
				if (au === void 0) try {
					throw Error();
				} catch (e) {
					var t = e.stack.trim().match(/\n( *(at )?)/);
					au = t && t[1] || "", ou = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
				}
				return "\n" + au + e + ou;
			}
			function fe(e, t) {
				if (!e || su) return "";
				su = !0;
				var n = Error.prepareStackTrace;
				Error.prepareStackTrace = void 0;
				try {
					var r = { DetermineComponentFrameRoot: function() {
						try {
							if (t) {
								var n = function() {
									throw Error();
								};
								if (Object.defineProperty(n.prototype, "props", { set: function() {
									throw Error();
								} }), typeof Reflect == "object" && Reflect.construct) {
									try {
										Reflect.construct(n, []);
									} catch (e) {
										var r = e;
									}
									Reflect.construct(e, [], n);
								} else {
									try {
										n.call();
									} catch (e) {
										r = e;
									}
									n = !1;
									try {
										var i = Object.getOwnPropertyDescriptor(e.prototype, "props");
										Object.defineProperty(e.prototype, "props", {
											configurable: !0,
											set: function() {
												throw Error();
											}
										}), n = !0, new e();
									} finally {
										n && (i === void 0 ? delete e.prototype.props : Object.defineProperty(e.prototype, "props", i));
									}
								}
							} else {
								try {
									throw Error();
								} catch (e) {
									r = e;
								}
								(n = e()) && typeof n.catch == "function" && n.catch(function() {});
							}
						} catch (e) {
							if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
						}
						return [null, null];
					} };
					r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
					var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
					i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
					var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
					if (o && s) {
						var c = o.split("\n"), l = s.split("\n");
						for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
						for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
						if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
						for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
							if (r !== 1 || i !== 1) do
								if (r--, i--, 0 > i || c[r] !== l[i]) {
									var u = "\n" + c[r].replace(" at new ", " at ");
									return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
								}
							while (1 <= r && 0 <= i);
							break;
						}
					}
				} finally {
					su = !1, Error.prepareStackTrace = n;
				}
				return (n = e ? e.displayName || e.name : "") ? de(n) : "";
			}
			function pe(e, t) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5: return de(e.type);
					case 16: return de("Lazy");
					case 13: return e.child !== t && t !== null ? de("Suspense Fallback") : de("Suspense");
					case 19: return de("SuspenseList");
					case 0:
					case 15: return fe(e.type, !1);
					case 11: return fe(e.type.render, !1);
					case 1: return fe(e.type, !0);
					case 31: return de("Activity");
					case 30: return de("ViewTransition");
					default: return "";
				}
			}
			function me(e) {
				try {
					var t = "", n = null;
					do
						t += pe(e, n), n = e, e = e.return;
					while (e);
					return t;
				} catch (e) {
					return "\nError generating stack: " + e.message + "\n" + e.stack;
				}
			}
			function he(e, t) {
				if (typeof e == "object" && e) {
					var n = cu.get(e);
					return n === void 0 ? (t = {
						value: e,
						source: t,
						stack: me(t)
					}, cu.set(e, t), t) : n;
				}
				return {
					value: e,
					source: t,
					stack: me(t)
				};
			}
			function ge(e, t) {
				lu[uu++] = du, lu[uu++] = z, z = e, du = t;
			}
			function _e(e, t, n) {
				fu[pu++] = hu, fu[pu++] = gu, fu[pu++] = mu, mu = e;
				var r = hu;
				e = gu;
				var i = 32 - Il(r) - 1;
				r &= ~(1 << i), n += 1;
				var a = 32 - Il(t) + i;
				if (30 < a) {
					var o = i - i % 5;
					a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, hu = 1 << 32 - Il(t) + i | n << i | r, gu = a + e;
				} else hu = 1 << a | n << i | r, gu = e;
			}
			function ve(e) {
				e.return !== null && (ge(e, 1), _e(e, 1, 0));
			}
			function ye(e) {
				for (; e === z;) z = lu[--uu], lu[uu] = null, du = lu[--uu], lu[uu] = null;
				for (; e === mu;) mu = fu[--pu], fu[pu] = null, gu = fu[--pu], fu[pu] = null, hu = fu[--pu], fu[pu] = null;
			}
			function be(e, t) {
				fu[pu++] = hu, fu[pu++] = gu, fu[pu++] = mu, hu = t.id, gu = t.overflow, mu = e;
			}
			function xe(e, t) {
				p(yu, t), p(vu, e), p(_u, null), e = ts(t), f(_u), p(_u, e);
			}
			function Se() {
				f(_u), f(vu), f(yu);
			}
			function Ce(e) {
				var t = e.memoizedState;
				t !== null && (t = t.memoizedState, ps ? Ns._currentValue = t : Ns._currentValue2 = t, p(bu, e)), t = _u.current;
				var n = ns(t, e.type);
				t !== n && (p(vu, e), p(_u, n));
			}
			function we(e) {
				vu.current === e && (f(_u), f(vu)), bu.current === e && (f(bu), ps ? Ns._currentValue = Ms : Ns._currentValue2 = Ms);
			}
			function C(e) {
				throw ke(he(Error(r(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), Tu;
			}
			function w(e, t) {
				if (!gs) throw Error(r(175));
				Jc(e.stateNode, e.type, e.memoizedProps, t, e) || C(e, !0);
			}
			function Te(e) {
				for (xu = e.return; xu;) switch (xu.tag) {
					case 5:
					case 31:
					case 13:
						wu = !1;
						return;
					case 27:
					case 3:
						wu = !0;
						return;
					default: xu = xu.return;
				}
			}
			function Ee(e) {
				if (!gs || e !== xu) return !1;
				if (!B) return Te(e), B = !0, !1;
				var t = e.tag;
				if (Dl ? t !== 3 && t !== 27 && (t !== 5 || ul(e.type) && !cs(e.type, e.memoizedProps)) && Su && C(e) : t !== 3 && (t !== 5 || ul(e.type) && !cs(e.type, e.memoizedProps)) && Su && C(e), Te(e), t === 13) {
					if (!gs) throw Error(r(316));
					if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(r(317));
					Su = $c(e);
				} else if (t === 31) {
					if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(r(317));
					Su = Qc(e);
				} else Su = Dl && t === 27 ? Rc(e.type, Su) : xu ? Lc(e.stateNode) : null;
				return !0;
			}
			function De() {
				gs && (Su = xu = null, B = !1);
			}
			function Oe() {
				var e = Cu;
				return e !== null && (lf === null ? lf = e : lf.push.apply(lf, e), Cu = null), e;
			}
			function ke(e) {
				Cu === null ? Cu = [e] : Cu.push(e);
			}
			function T(e, t, n) {
				ps ? (p(Eu, t._currentValue), t._currentValue = n) : (p(Eu, t._currentValue2), t._currentValue2 = n);
			}
			function Ae(e) {
				var t = Eu.current;
				ps ? e._currentValue = t : e._currentValue2 = t, f(Eu);
			}
			function je(e, t, n) {
				for (; e !== null;) {
					var r = e.alternate;
					if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
					e = e.return;
				}
			}
			function Me(e, t, n, i) {
				var a = e.child;
				for (a !== null && (a.return = e); a !== null;) {
					var o = a.dependencies;
					if (o !== null) {
						var s = a.child;
						o = o.firstContext;
						e: for (; o !== null;) {
							var c = o;
							o = a;
							for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
								o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), je(o.return, n, e), i || (s = null);
								break e;
							}
							o = c.next;
						}
					} else if (a.tag === 18) {
						if (s = a.return, s === null) throw Error(r(341));
						s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), je(s, n, e), s = null;
					} else a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, s = a.alternate, s !== null && (s.lanes |= n), je(a.return, n, e), s = a.child, s = s === null ? null : s.sibling) : s = a.child;
					if (s !== null) s.return = a;
					else for (s = a; s !== null;) {
						if (s === e) {
							s = null;
							break;
						}
						if (a = s.sibling, a !== null) {
							a.return = s.return, s = a;
							break;
						}
						s = s.return;
					}
					a = s;
				}
			}
			function Ne(e, t, n, i) {
				e = null;
				for (var a = t, o = !1; a !== null;) {
					if (!o) {
						if (a.flags & 524288) o = !0;
						else if (a.flags & 262144) break;
					}
					if (a.tag === 10) {
						var s = a.alternate;
						if (s === null) throw Error(r(387));
						if (s = s.memoizedProps, s !== null) {
							var c = a.type;
							nu(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
						}
					} else if (a === bu.current) {
						if (s = a.alternate, s === null) throw Error(r(387));
						s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [Ns] : e.push(Ns));
					}
					a = a.return;
				}
				return e !== null && Me(t, e, n, i), t.flags |= 262144, e !== null;
			}
			function Pe(e) {
				for (e = e.firstContext; e !== null;) {
					var t = e.context;
					if (!nu(ps ? t._currentValue : t._currentValue2, e.memoizedValue)) return !0;
					e = e.next;
				}
				return !1;
			}
			function Fe(e) {
				Du = e, Ou = null, e = e.dependencies, e !== null && (e.firstContext = null);
			}
			function Ie(e) {
				return Re(Du, e);
			}
			function Le(e, t) {
				return Du === null && Fe(e), Re(e, t);
			}
			function Re(e, t) {
				var n = ps ? t._currentValue : t._currentValue2;
				if (t = {
					context: t,
					memoizedValue: n,
					next: null
				}, Ou === null) {
					if (e === null) throw Error(r(308));
					Ou = t, e.dependencies = {
						lanes: 0,
						firstContext: t
					}, e.flags |= 524288;
				} else Ou = Ou.next = t;
				return n;
			}
			function ze() {
				return {
					controller: new ku(),
					data: /* @__PURE__ */ new Map(),
					refCount: 0
				};
			}
			function Be(e) {
				e.refCount--, e.refCount === 0 && Au(ju, function() {
					e.controller.abort();
				});
			}
			function Ve(e, t) {
				if (e.pendingLanes & 4194048) {
					var n = e.transitionTypes;
					for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
						var r = t[e];
						n.indexOf(r) === -1 && n.push(r);
					}
				}
			}
			function He(e) {
				var t = e.transitionTypes;
				return e.transitionTypes = null, t;
			}
			function Ue() {}
			function We(e) {
				e !== Fu && e.next === null && (Fu === null ? Pu = Fu = e : Fu = Fu.next = e), Lu = !0, Iu || (Iu = !0, Ze());
			}
			function Ge(e, t) {
				if (!Ru && Lu) {
					Ru = !0;
					do
						for (var n = !1, r = Pu; r !== null;) {
							if (!t) {
								if (e !== 0) {
									var i = r.pendingLanes;
									if (i === 0) var a = 0;
									else {
										var o = r.suspendedLanes, s = r.pingedLanes;
										a = (1 << 31 - Il(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
									}
									a !== 0 && (n = !0, Xe(r, a));
								} else a = Z, a = g(r, r === Yd ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== fs), !(a & 3) || _(r, a) || (n = !0, Xe(r, a));
							}
							r = r.next;
						}
					while (n);
					Ru = !1;
				}
			}
			function Ke() {
				qe();
			}
			function qe() {
				Lu = Iu = !1;
				var e = 0;
				zu !== 0 && Ss() && (e = zu);
				for (var t = Kl(), n = null, r = Pu; r !== null;) {
					var i = r.next, a = Je(r, t);
					a === 0 ? (r.next = null, n === null ? Pu = i : n.next = i, i === null && (Fu = n)) : (n = r, (e !== 0 || a & 3) && (Lu = !0)), r = i;
				}
				gf !== 0 && gf !== 5 || Ge(e, !1), zu !== 0 && (zu = 0);
			}
			function Je(e, t) {
				for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
					var o = 31 - Il(a), s = 1 << o, c = i[o];
					c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = y(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
				}
				if (t = Yd, n = Z, n = g(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== fs), r = e.callbackNode, n === 0 || e === t && (Q === 2 || Q === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && Ul(r), e.callbackNode = null, e.callbackPriority = 0;
				if (!(n & 3) || _(e, n)) {
					if (t = n & -n, t === e.callbackPriority) return t;
					switch (r !== null && Ul(r), ae(n)) {
						case 2:
						case 8:
							n = Jl;
							break;
						case 32:
							n = Yl;
							break;
						case 268435456:
							n = Xl;
							break;
						default: n = Yl;
					}
					return r = Ye.bind(null, e), n = Hl(n, r), e.callbackPriority = t, e.callbackNode = n, t;
				}
				return r !== null && r !== null && Ul(r), e.callbackPriority = 2, e.callbackNode = null, 2;
			}
			function Ye(e, t) {
				if (gf !== 0 && gf !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
				var n = e.callbackNode;
				if (no() && e.callbackNode !== n) return null;
				var r = Z;
				return r = g(e, e === Yd ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== fs), r === 0 ? null : (ka(e, r, t), Je(e, Kl()), e.callbackNode != null && e.callbackNode === n ? Ye.bind(null, e) : null);
			}
			function Xe(e, t) {
				if (no()) return null;
				ka(e, t, !0);
			}
			function Ze() {
				Fs ? Is(function() {
					Y & 6 ? Hl(ql, Ke) : qe();
				}) : Hl(ql, Ke);
			}
			function Qe() {
				if (zu === 0) {
					var e = Hu;
					e === 0 && (e = zl, zl <<= 1, !(zl & 261888) && (zl = 256)), zu = e;
				}
				return zu;
			}
			function $e(e, t) {
				if (Bu === null) {
					var n = Bu = [];
					Vu = 0, Hu = Qe(), Uu = {
						status: "pending",
						value: void 0,
						then: function(e) {
							n.push(e);
						}
					};
				}
				return Vu++, t.then(et, et), t;
			}
			function et() {
				if (--Vu === 0 && (Nu = null, Bu !== null)) {
					Uu !== null && (Uu.status = "fulfilled");
					var e = Bu;
					Bu = null, Hu = 0, Uu = null;
					for (var t = 0; t < e.length; t++) (0, e[t])();
				}
			}
			function tt(e, t) {
				var n = [], r = {
					status: "pending",
					value: null,
					reason: null,
					then: function(e) {
						n.push(e);
					}
				};
				return e.then(function() {
					r.status = "fulfilled", r.value = t;
					for (var e = 0; e < n.length; e++) (0, n[e])(t);
				}, function(e) {
					for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
				}), r;
			}
			function nt() {
				var e = Gu.current;
				return e === null ? Yd.pooledCache : e;
			}
			function rt(e, t) {
				t === null ? p(Gu, Gu.current) : p(Gu, t.pool);
			}
			function it() {
				var e = nt();
				return e === null ? null : {
					parent: ps ? Mu._currentValue : Mu._currentValue2,
					pool: e
				};
			}
			function at(e, t) {
				if (nu(e, t)) return !0;
				if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
				var n = Object.keys(e), r = Object.keys(t);
				if (n.length !== r.length) return !1;
				for (r = 0; r < n.length; r++) {
					var i = n[r];
					if (!iu.call(t, i) || !nu(e[i], t[i])) return !1;
				}
				return !0;
			}
			function ot(e) {
				return e = e.status, e === "fulfilled" || e === "rejected";
			}
			function st(e, t, n) {
				switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(Ue, Ue), t = n), t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, ut(e), e === void 0 && !("reason" in t) ? Error(r(600)) : e;
					default:
						if (typeof t.status == "string") t.then(Ue, Ue);
						else {
							if (e = Yd, e !== null && 100 < e.shellSuspendCounter) throw Error(r(482));
							e = t, e.status = "pending", e.then(function(e) {
								if (t.status === "pending") {
									var n = t;
									n.status = "fulfilled", n.value = e;
								}
							}, function(e) {
								if (t.status === "pending") {
									var n = t;
									n.status = "rejected", n.reason = e;
								}
							});
						}
						switch (t.status) {
							case "fulfilled": return t.value;
							case "rejected": throw e = t.reason, ut(e), e;
						}
						throw Xu = t, Ku;
				}
			}
			function ct(e) {
				try {
					return (0, e._init)(e._payload);
				} catch (e) {
					throw typeof e == "object" && e && typeof e.then == "function" ? (Xu = e, Ku) : e;
				}
			}
			function lt() {
				if (Xu === null) throw Error(r(459));
				var e = Xu;
				return Xu = null, e;
			}
			function ut(e) {
				if (e === Ku || e === Ju) throw Error(r(483));
			}
			function dt(e) {
				var t = Qu;
				return Qu += 1, Zu === null && (Zu = []), st(Zu, e, t);
			}
			function ft(e, t) {
				t = t.props.ref, e.ref = t === void 0 ? null : t;
			}
			function pt(e, t) {
				throw t.$$typeof === jo ? Error(r(525)) : (e = Object.prototype.toString.call(t), Error(r(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
			}
			function mt(e) {
				function n(t, n) {
					if (e) {
						var r = t.deletions;
						r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
					}
				}
				function i(t, r) {
					if (!e) return null;
					for (; r !== null;) n(t, r), r = r.sibling;
					return null;
				}
				function a(e) {
					for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
					return t;
				}
				function o(e, t) {
					return e = mo(e, t), e.index = 0, e.sibling = null, e;
				}
				function s(t, n, r) {
					return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 0x8000002, n) : (r = r.index, r < n ? (t.flags |= 2, n) : r)) : (t.flags |= 1048576, n);
				}
				function c(t) {
					return e && t.alternate === null && (t.flags |= 0x8000002), t;
				}
				function u(e, t, n, r) {
					return t === null || t.tag !== 6 ? (t = vo(n, e.mode, r), t.return = e, t) : (t = o(t, n), t.return = e, t);
				}
				function d(e, t, n, r) {
					var i = n.type;
					return i === Po ? (e = p(e, t, n.props.children, r, n.key), ft(e, n), e) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === Uo && ct(i) === t.type) ? (t = o(t, n.props), ft(t, n), t.return = e, t) : (t = go(n.type, n.key, n.props, null, e.mode, r), ft(t, n), t.return = e, t);
				}
				function f(e, t, n, r) {
					return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = bo(n, e.mode, r), t.return = e, t) : (t = o(t, n.children || []), t.return = e, t);
				}
				function p(e, t, n, r, i) {
					return t === null || t.tag !== 7 ? (t = _o(n, e.mode, r, i), t.return = e, t) : (t = o(t, n), t.return = e, t);
				}
				function m(e, t, n) {
					if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = vo("" + t, e.mode, n), t.return = e, t;
					if (typeof t == "object" && t) {
						switch (t.$$typeof) {
							case Mo: return n = go(t.type, t.key, t.props, null, e.mode, n), ft(n, t), n.return = e, n;
							case No: return t = bo(t, e.mode, n), t.return = e, t;
							case Uo: return t = ct(t), m(e, t, n);
						}
						if (Xo(t) || l(t)) return t = _o(t, e.mode, n, null), t.return = e, t;
						if (typeof t.then == "function") return m(e, dt(t), n);
						if (t.$$typeof === Ro) return m(e, Le(e, t), n);
						pt(e, t);
					}
					return null;
				}
				function h(e, t, n, r) {
					var i = t === null ? null : t.key;
					if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? u(e, t, "" + n, r) : null;
					if (typeof n == "object" && n) {
						switch (n.$$typeof) {
							case Mo: return n.key === i ? d(e, t, n, r) : null;
							case No: return n.key === i ? f(e, t, n, r) : null;
							case Uo: return n = ct(n), h(e, t, n, r);
						}
						if (Xo(n) || l(n)) return i === null ? p(e, t, n, r, null) : null;
						if (typeof n.then == "function") return h(e, t, dt(n), r);
						if (n.$$typeof === Ro) return h(e, t, Le(e, n), r);
						pt(e, n);
					}
					return null;
				}
				function g(e, t, n, r, i) {
					if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, u(t, e, "" + r, i);
					if (typeof r == "object" && r) {
						switch (r.$$typeof) {
							case Mo: return e = e.get(r.key === null ? n : r.key) || null, d(t, e, r, i);
							case No: return e = e.get(r.key === null ? n : r.key) || null, f(t, e, r, i);
							case Uo: return r = ct(r), g(e, t, n, r, i);
						}
						if (Xo(r) || l(r)) return e = e.get(n) || null, p(t, e, r, i, null);
						if (typeof r.then == "function") return g(e, t, n, dt(r), i);
						if (r.$$typeof === Ro) return g(e, t, n, Le(t, r), i);
						pt(t, r);
					}
					return null;
				}
				function _(t, r, o, c) {
					for (var l = null, u = null, d = r, f = r = 0, p = null; d !== null && f < o.length; f++) {
						d.index > f ? (p = d, d = null) : p = d.sibling;
						var _ = h(t, d, o[f], c);
						if (_ === null) {
							d === null && (d = p);
							break;
						}
						e && d && _.alternate === null && n(t, d), r = s(_, r, f), u === null ? l = _ : u.sibling = _, u = _, d = p;
					}
					if (f === o.length) return i(t, d), B && ge(t, f), l;
					if (d === null) {
						for (; f < o.length; f++) d = m(t, o[f], c), d !== null && (r = s(d, r, f), u === null ? l = d : u.sibling = d, u = d);
						return B && ge(t, f), l;
					}
					for (d = a(d); f < o.length; f++) p = g(d, t, f, o[f], c), p !== null && (e && (_ = p.alternate, _ !== null && d.delete(_.key === null ? f : _.key)), r = s(p, r, f), u === null ? l = p : u.sibling = p, u = p);
					return e && d.forEach(function(e) {
						return n(t, e);
					}), B && ge(t, f), l;
				}
				function v(t, o, c, l) {
					if (c == null) throw Error(r(151));
					for (var u = null, d = null, f = o, p = o = 0, _ = null, v = c.next(); f !== null && !v.done; p++, v = c.next()) {
						f.index > p ? (_ = f, f = null) : _ = f.sibling;
						var y = h(t, f, v.value, l);
						if (y === null) {
							f === null && (f = _);
							break;
						}
						e && f && y.alternate === null && n(t, f), o = s(y, o, p), d === null ? u = y : d.sibling = y, d = y, f = _;
					}
					if (v.done) return i(t, f), B && ge(t, p), u;
					if (f === null) {
						for (; !v.done; p++, v = c.next()) v = m(t, v.value, l), v !== null && (o = s(v, o, p), d === null ? u = v : d.sibling = v, d = v);
						return B && ge(t, p), u;
					}
					for (f = a(f); !v.done; p++, v = c.next()) v = g(f, t, p, v.value, l), v !== null && (e && (_ = v.alternate, _ !== null && f.delete(_.key === null ? p : _.key)), o = s(v, o, p), d === null ? u = v : d.sibling = v, d = v);
					return e && f.forEach(function(e) {
						return n(t, e);
					}), B && ge(t, p), u;
				}
				function y(e, t, a, s) {
					if (typeof a == "object" && a && a.type === Po && a.key === null && a.props.ref === void 0 && (a = a.props.children), typeof a == "object" && a) {
						switch (a.$$typeof) {
							case Mo:
								e: {
									for (var u = a.key; t !== null;) {
										if (t.key === u) {
											if (u = a.type, u === Po) {
												if (t.tag === 7) {
													i(e, t.sibling), s = o(t, a.props.children), ft(s, a), s.return = e, e = s;
													break e;
												}
											} else if (t.elementType === u || typeof u == "object" && u && u.$$typeof === Uo && ct(u) === t.type) {
												i(e, t.sibling), s = o(t, a.props), ft(s, a), s.return = e, e = s;
												break e;
											}
											i(e, t);
											break;
										}
										n(e, t), t = t.sibling;
									}
									a.type === Po ? (s = _o(a.props.children, e.mode, s, a.key), ft(s, a), s.return = e, e = s) : (s = go(a.type, a.key, a.props, null, e.mode, s), ft(s, a), s.return = e, e = s);
								}
								return c(e);
							case No:
								e: {
									for (u = a.key; t !== null;) {
										if (t.key === u) {
											if (t.tag === 4 && t.stateNode.containerInfo === a.containerInfo && t.stateNode.implementation === a.implementation) {
												i(e, t.sibling), s = o(t, a.children || []), s.return = e, e = s;
												break e;
											}
											i(e, t);
											break;
										}
										n(e, t), t = t.sibling;
									}
									s = bo(a, e.mode, s), s.return = e, e = s;
								}
								return c(e);
							case Uo: return a = ct(a), y(e, t, a, s);
						}
						if (Xo(a)) return _(e, t, a, s);
						if (l(a)) {
							if (u = l(a), typeof u != "function") throw Error(r(150));
							return a = u.call(a), v(e, t, a, s);
						}
						if (typeof a.then == "function") return y(e, t, dt(a), s);
						if (a.$$typeof === Ro) return y(e, t, Le(e, a), s);
						pt(e, a);
					}
					return typeof a == "string" && a !== "" || typeof a == "number" || typeof a == "bigint" ? (a = "" + a, t !== null && t.tag === 6 ? (i(e, t.sibling), s = o(t, a), s.return = e, e = s) : (i(e, t), s = vo(a, e.mode, s), s.return = e, e = s), c(e)) : i(e, t);
				}
				return function(e, n, r, i) {
					try {
						Qu = 0;
						var a = y(e, n, r, i);
						return Zu = null, a;
					} catch (n) {
						if (n === Ku || n === Ju) throw n;
						var o = t(29, n, null, e.mode);
						return o.lanes = i, o.return = e, o;
					}
				};
			}
			function ht() {
				for (var e = nd, t = rd = nd = 0; t < e;) {
					var n = td[t];
					td[t++] = null;
					var r = td[t];
					td[t++] = null;
					var i = td[t];
					td[t++] = null;
					var a = td[t];
					if (td[t++] = null, r !== null && i !== null) {
						var o = r.pending;
						o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
					}
					a !== 0 && yt(n, i, a);
				}
			}
			function gt(e, t, n, r) {
				td[nd++] = e, td[nd++] = t, td[nd++] = n, td[nd++] = r, rd |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
			}
			function _t(e, t, n, r) {
				return gt(e, t, n, r), bt(e);
			}
			function vt(e, t) {
				return gt(e, null, null, t), bt(e);
			}
			function yt(e, t, n) {
				e.lanes |= n;
				var r = e.alternate;
				r !== null && (r.lanes |= n);
				for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
				return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Il(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
			}
			function bt(e) {
				if (50 < Ef) throw Ef = 0, Df = null, Error(r(185));
				for (var t = e.return; t !== null;) e = t, t = e.return;
				return e.tag === 3 ? e.stateNode : null;
			}
			function xt(e) {
				e.updateQueue = {
					baseState: e.memoizedState,
					firstBaseUpdate: null,
					lastBaseUpdate: null,
					shared: {
						pending: null,
						lanes: 0,
						hiddenCallbacks: null
					},
					callbacks: null
				};
			}
			function St(e, t) {
				e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
					baseState: e.baseState,
					firstBaseUpdate: e.firstBaseUpdate,
					lastBaseUpdate: e.lastBaseUpdate,
					shared: e.shared,
					callbacks: null
				});
			}
			function Ct(e) {
				return {
					lane: e,
					tag: 0,
					payload: null,
					callback: null,
					next: null
				};
			}
			function wt(e, t, n) {
				var r = e.updateQueue;
				if (r === null) return null;
				if (r = r.shared, Y & 2) {
					var i = r.pending;
					return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = bt(e), yt(e, null, n), t;
				}
				return gt(e, r, t, n), bt(e);
			}
			function Tt(e, t, n) {
				if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
					var r = t.lanes;
					r &= e.pendingLanes, n |= r, t.lanes = n, S(e, n);
				}
			}
			function Et(e, t) {
				var n = e.updateQueue, r = e.alternate;
				if (r !== null && (r = r.updateQueue, n === r)) {
					var i = null, a = null;
					if (n = n.firstBaseUpdate, n !== null) {
						do {
							var o = {
								lane: n.lane,
								tag: n.tag,
								payload: n.payload,
								callback: null,
								next: null
							};
							a === null ? i = a = o : a = a.next = o, n = n.next;
						} while (n !== null);
						a === null ? i = a = t : a = a.next = t;
					} else i = a = t;
					n = {
						baseState: r.baseState,
						firstBaseUpdate: i,
						lastBaseUpdate: a,
						shared: r.shared,
						callbacks: r.callbacks
					}, e.updateQueue = n;
				} else e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
			}
			function Dt() {
				if (V) {
					var e = Uu;
					if (e !== null) throw e;
				}
			}
			function Ot(e, t, n, r) {
				V = !1;
				var i = e.updateQueue;
				id = !1;
				var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
				if (s !== null) {
					i.shared.pending = null;
					var c = s, l = c.next;
					c.next = null, o === null ? a = l : o.next = l, o = c;
					var u = e.alternate;
					u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
				}
				if (a !== null) {
					var d = i.baseState;
					o = 0, u = l = c = null, s = a;
					do {
						var f = s.lane & -536870913, p = f !== s.lane;
						if (p ? (Z & f) === f : (r & f) === f) {
							f !== 0 && f === Hu && (V = !0), u !== null && (u = u.next = {
								lane: 0,
								tag: s.tag,
								payload: s.payload,
								callback: null,
								next: null
							});
							e: {
								var m = e, h = s;
								f = t;
								var g = n;
								switch (h.tag) {
									case 1:
										if (m = h.payload, typeof m == "function") {
											d = m.call(g, d, f);
											break e;
										}
										d = m;
										break e;
									case 3: m.flags = m.flags & -65537 | 128;
									case 0:
										if (m = h.payload, f = typeof m == "function" ? m.call(g, d, f) : m, f == null) break e;
										d = Ao({}, d, f);
										break e;
									case 2: id = !0;
								}
							}
							f = s.callback, f !== null && (e.flags |= 64, p && (e.flags |= 8192), p = i.callbacks, p === null ? i.callbacks = [f] : p.push(f));
						} else p = {
							lane: f,
							tag: s.tag,
							payload: s.payload,
							callback: s.callback,
							next: null
						}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
						if (s = s.next, s === null) {
							if (s = i.shared.pending, s === null) break;
							p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
						}
					} while (1);
					u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), nf |= o, e.lanes = o, e.memoizedState = d;
				}
			}
			function kt(e, t) {
				if (typeof e != "function") throw Error(r(191, e));
				e.call(t);
			}
			function D(e, t) {
				var n = e.callbacks;
				if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) kt(n[e], t);
			}
			function At(e, t) {
				e = ef, p(U, e), p(H, t), ef = e | t.baseLanes;
			}
			function jt() {
				p(U, ef), p(H, H.current);
			}
			function Mt() {
				ef = U.current, f(H), f(U);
			}
			function Nt(e) {
				var t = e.alternate;
				p(ad, ad.current & 1), p(W, e), G === null && (t === null || H.current !== null || t.memoizedState !== null) && (G = e);
			}
			function Pt(e) {
				p(ad, ad.current), p(W, e), G === null && (G = e);
			}
			function Ft(e) {
				e.tag === 22 ? (p(ad, ad.current), p(W, e), G === null && (G = e)) : It();
			}
			function It() {
				p(ad, ad.current), p(W, W.current);
			}
			function Lt(e) {
				f(W), G === e && (G = null), f(ad);
			}
			function Rt(e, t) {
				p(W, W.current), p(ad, t);
			}
			function zt(e) {
				f(ad), f(W), G === e && (G = null);
			}
			function Bt(e) {
				for (var t = e; t !== null;) {
					if (t.tag === 13) {
						var n = t.memoizedState;
						if (n !== null && (n = n.dehydrated, n === null || jc(n) || Mc(n))) return t;
					} else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
						if (t.flags & 128) return t;
					} else if (t.child !== null) {
						t.child.return = t, t = t.child;
						continue;
					}
					if (t === e) break;
					for (; t.sibling === null;) {
						if (t.return === null || t.return === e) return null;
						t = t.return;
					}
					t.sibling.return = t.return, t = t.sibling;
				}
				return null;
			}
			function Vt() {
				throw Error(r(321));
			}
			function Ht(e, t) {
				if (t === null) return !1;
				for (var n = 0; n < t.length && n < e.length; n++) if (!nu(e[n], t[n])) return !1;
				return !0;
			}
			function Ut(e, t, n, r, i, a) {
				return od = a, K = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, R.H = e === null || e.memoizedState === null ? gd : _d, ud = !1, a = n(r, i), ud = !1, ld && (a = Gt(t, n, r, i)), Wt(e), a;
			}
			function Wt(e) {
				R.H = hd;
				var t = q !== null && q.next !== null;
				if (od = 0, sd = q = K = null, cd = !1, fd = 0, pd = null, t) throw Error(r(300));
				e === null || xd || (e = e.dependencies, e !== null && Pe(e) && (xd = !0));
			}
			function Gt(e, t, n, i) {
				K = e;
				var a = 0;
				do {
					if (ld && (pd = null), fd = 0, ld = !1, 25 <= a) throw Error(r(301));
					if (a += 1, sd = q = null, e.updateQueue != null) {
						var o = e.updateQueue;
						o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
					}
					R.H = vd, o = t(n, i);
				} while (ld);
				return o;
			}
			function Kt() {
				var e = R.H, t = e.useState()[0];
				return t = typeof t.then == "function" ? $t(t) : t, e = e.useState()[0], (q === null ? null : q.memoizedState) !== e && (K.flags |= 1024), t;
			}
			function qt() {
				var e = dd !== 0;
				return dd = 0, e;
			}
			function Jt(e, t, n) {
				t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
			}
			function Yt(e) {
				if (cd) {
					for (e = e.memoizedState; e !== null;) {
						var t = e.queue;
						t !== null && (t.pending = null), e = e.next;
					}
					cd = !1;
				}
				od = 0, sd = q = K = null, ld = !1, fd = dd = 0, pd = null;
			}
			function Xt() {
				var e = {
					memoizedState: null,
					baseState: null,
					baseQueue: null,
					queue: null,
					next: null
				};
				return sd === null ? K.memoizedState = sd = e : sd = sd.next = e, sd;
			}
			function Zt() {
				if (q === null) {
					var e = K.alternate;
					e = e === null ? null : e.memoizedState;
				} else e = q.next;
				var t = sd === null ? K.memoizedState : sd.next;
				if (t !== null) sd = t, q = e;
				else {
					if (e === null) throw K.alternate === null ? Error(r(467)) : Error(r(310));
					q = e, e = {
						memoizedState: q.memoizedState,
						baseState: q.baseState,
						baseQueue: q.baseQueue,
						queue: q.queue,
						next: null
					}, sd === null ? K.memoizedState = sd = e : sd = sd.next = e;
				}
				return sd;
			}
			function Qt() {
				return {
					lastEffect: null,
					events: null,
					stores: null,
					memoCache: null
				};
			}
			function $t(e) {
				var t = fd;
				return fd += 1, pd === null && (pd = []), e = st(pd, e, t), t = K, (sd === null ? t.memoizedState : sd.next) === null && (t = t.alternate, R.H = t === null || t.memoizedState === null ? gd : _d), e;
			}
			function en(e) {
				if (typeof e == "object" && e) {
					if (typeof e.then == "function") return $t(e);
					if (e.$$typeof === I) return;
					if (e.$$typeof === Ro) return Ie(e);
				}
				throw Error(r(438, String(e)));
			}
			function tn(e) {
				var t = null, n = K.updateQueue;
				if (n !== null && (t = n.memoCache), t == null) {
					var r = K.alternate;
					r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
						data: r.data.map(function(e) {
							return e.slice();
						}),
						index: 0
					})));
				}
				if (t ??= {
					data: [],
					index: 0
				}, n === null && (n = Qt(), K.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = Ko;
				return t.index++, n;
			}
			function O(e, t) {
				return typeof t == "function" ? t(e) : t;
			}
			function rn(e) {
				return an(Zt(), q, e);
			}
			function an(e, t, n) {
				var i = e.queue;
				if (i === null) throw Error(r(311));
				i.lastRenderedReducer = n;
				var a = e.baseQueue, o = i.pending;
				if (o !== null) {
					if (a !== null) {
						var s = a.next;
						a.next = o.next, o.next = s;
					}
					t.baseQueue = a = o, i.pending = null;
				}
				if (o = e.baseState, a === null) e.memoizedState = o;
				else {
					t = a.next;
					var c = s = null, l = null, u = t, d = !1;
					do {
						var f = u.lane & -536870913;
						if (f === u.lane ? (od & f) === f : (Z & f) === f) {
							var p = u.revertLane;
							if (p === 0) l !== null && (l = l.next = {
								lane: 0,
								revertLane: 0,
								gesture: null,
								action: u.action,
								hasEagerState: u.hasEagerState,
								eagerState: u.eagerState,
								next: null
							}), f === Hu && (d = !0);
							else if ((od & p) === p) {
								u = u.next, p === Hu && (d = !0);
								continue;
							} else f = {
								lane: 0,
								revertLane: u.revertLane,
								gesture: null,
								action: u.action,
								hasEagerState: u.hasEagerState,
								eagerState: u.eagerState,
								next: null
							}, l === null ? (c = l = f, s = o) : l = l.next = f, K.lanes |= p, nf |= p;
							f = u.action, ud && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
						} else p = {
							lane: f,
							revertLane: u.revertLane,
							gesture: u.gesture,
							action: u.action,
							hasEagerState: u.hasEagerState,
							eagerState: u.eagerState,
							next: null
						}, l === null ? (c = l = p, s = o) : l = l.next = p, K.lanes |= f, nf |= f;
						u = u.next;
					} while (u !== null && u !== t);
					if (l === null ? s = o : l.next = c, !nu(o, e.memoizedState) && (xd = !0, d && (n = Uu, n !== null))) throw n;
					e.memoizedState = o, e.baseState = s, e.baseQueue = l, i.lastRenderedState = o;
				}
				return a === null && (i.lanes = 0), [e.memoizedState, i.dispatch];
			}
			function on(e) {
				var t = Zt(), n = t.queue;
				if (n === null) throw Error(r(311));
				n.lastRenderedReducer = e;
				var i = n.dispatch, a = n.pending, o = t.memoizedState;
				if (a !== null) {
					n.pending = null;
					var s = a = a.next;
					do
						o = e(o, s.action), s = s.next;
					while (s !== a);
					nu(o, t.memoizedState) || (xd = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
				}
				return [o, i];
			}
			function sn(e, t, n) {
				var i = K, a = Zt(), o = B;
				if (o) {
					if (n === void 0) throw Error(r(407));
					n = n();
				} else n = t();
				var s = !nu((q || a).memoizedState, n);
				if (s && (a.memoizedState = n, xd = !0), a = a.queue, Mn(un.bind(null, i, a, e), [e]), e = a.getSnapshot !== t || s || sd !== null && !!(sd.memoizedState.tag & 1), Dn(e ? 9 : 8, { destroy: void 0 }, ln.bind(null, i, a, n, t), null), e) {
					if (i.flags |= 2048, Yd === null) throw Error(r(349));
					o || od & 127 || cn(i, t, n);
				}
				return n;
			}
			function cn(e, t, n) {
				e.flags |= 16384, e = {
					getSnapshot: t,
					value: n
				}, t = K.updateQueue, t === null ? (t = Qt(), K.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
			}
			function ln(e, t, n, r) {
				t.value = n, t.getSnapshot = r, dn(t) && fn(e);
			}
			function un(e, t, n) {
				return n(function() {
					dn(t) && fn(e);
				});
			}
			function dn(e) {
				var t = e.getSnapshot;
				e = e.value;
				try {
					var n = t();
					return !nu(e, n);
				} catch {
					return !0;
				}
			}
			function fn(e) {
				var t = vt(e, 2);
				t !== null && Oa(t, e, 2);
			}
			function pn(e) {
				var t = Xt();
				if (typeof e == "function") {
					var n = e;
					if (e = n(), ud) {
						oe(!0);
						try {
							n();
						} finally {
							oe(!1);
						}
					}
				}
				return t.memoizedState = t.baseState = e, t.queue = {
					pending: null,
					lanes: 0,
					dispatch: null,
					lastRenderedReducer: O,
					lastRenderedState: e
				}, t;
			}
			function mn(e, t, n, r) {
				return e.baseState = n, an(e, q, typeof r == "function" ? r : O);
			}
			function hn(e, t, n, i, a) {
				if (er(e)) throw Error(r(485));
				if (e = t.action, e !== null) {
					var o = {
						payload: a,
						action: e,
						next: null,
						isTransition: !0,
						status: "pending",
						value: null,
						reason: null,
						listeners: [],
						then: function(e) {
							o.listeners.push(e);
						}
					};
					R.T === null ? o.isTransition = !1 : n(!0), i(o), n = t.pending, n === null ? (o.next = t.pending = o, gn(t, o)) : (o.next = n.next, t.pending = n.next = o);
				}
			}
			function gn(e, t) {
				var n = t.action, r = t.payload, i = e.state;
				if (t.isTransition) {
					var a = R.T, o = {};
					o.types = a === null ? null : a.types, R.T = o;
					try {
						var s = n(i, r), c = R.S;
						c !== null && c(o, s), _n(e, t, s);
					} catch (n) {
						yn(e, t, n);
					} finally {
						a !== null && o.types !== null && (a.types = o.types), R.T = a;
					}
				} else try {
					a = n(i, r), _n(e, t, a);
				} catch (n) {
					yn(e, t, n);
				}
			}
			function _n(e, t, n) {
				typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
					vn(e, t, n);
				}, function(n) {
					return yn(e, t, n);
				}) : vn(e, t, n);
			}
			function vn(e, t, n) {
				t.status = "fulfilled", t.value = n, bn(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, gn(e, n)));
			}
			function yn(e, t, n) {
				var r = e.pending;
				if (e.pending = null, r !== null) {
					r = r.next;
					do
						t.status = "rejected", t.reason = n, bn(t), t = t.next;
					while (t !== r);
				}
				e.action = null;
			}
			function bn(e) {
				e = e.listeners;
				for (var t = 0; t < e.length; t++) (0, e[t])();
			}
			function xn(e, t) {
				return t;
			}
			function Sn(e, t) {
				if (B) {
					var n = Yd.formState;
					if (n !== null) {
						e: {
							var r = K;
							if (B) {
								if (Su) {
									var i = Fc(Su, wu);
									if (i) {
										Su = Lc(i), r = Ic(i);
										break e;
									}
								}
								C(r);
							}
							r = !1;
						}
						r && (t = n[0]);
					}
				}
				n = Xt(), n.memoizedState = n.baseState = t, r = {
					pending: null,
					lanes: 0,
					dispatch: null,
					lastRenderedReducer: xn,
					lastRenderedState: t
				}, n.queue = r, n = Zn.bind(null, K, r), r.dispatch = n, r = pn(!1);
				var a = $n.bind(null, K, !1, r.queue);
				return r = Xt(), i = {
					state: t,
					dispatch: null,
					action: e,
					pending: null
				}, r.queue = i, n = hn.bind(null, K, i, a, n), i.dispatch = n, r.memoizedState = e, [
					t,
					n,
					!1
				];
			}
			function Cn(e) {
				return wn(Zt(), q, e);
			}
			function wn(e, t, n) {
				if (t = an(e, t, xn)[0], e = rn(O)[0], typeof t == "object" && t && typeof t.then == "function") try {
					var r = $t(t);
				} catch (e) {
					throw e === Ku ? Ju : e;
				}
				else r = t;
				t = Zt();
				var i = t.queue, a = i.dispatch;
				return n !== t.memoizedState && (K.flags |= 2048, Dn(9, { destroy: void 0 }, Tn.bind(null, i, n), null)), [
					r,
					a,
					e
				];
			}
			function Tn(e, t) {
				e.action = t;
			}
			function En(e) {
				var t = Zt(), n = q;
				if (n !== null) return wn(t, n, e);
				Zt(), t = t.memoizedState, n = Zt();
				var r = n.queue.dispatch;
				return n.memoizedState = e, [
					t,
					r,
					!1
				];
			}
			function Dn(e, t, n, r) {
				return e = {
					tag: e,
					create: n,
					deps: r,
					inst: t,
					next: null
				}, t = K.updateQueue, t === null && (t = Qt(), K.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
			}
			function On() {
				return Zt().memoizedState;
			}
			function kn(e, t, n, r) {
				var i = Xt();
				K.flags |= e, i.memoizedState = Dn(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
			}
			function An(e, t, n, r) {
				var i = Zt();
				r = r === void 0 ? null : r;
				var a = i.memoizedState.inst;
				q !== null && r !== null && Ht(r, q.memoizedState.deps) ? i.memoizedState = Dn(t, a, n, r) : (K.flags |= e, i.memoizedState = Dn(1 | t, a, n, r));
			}
			function jn(e, t) {
				kn(8390656, 8, e, t);
			}
			function Mn(e, t) {
				An(2048, 8, e, t);
			}
			function Nn(e) {
				K.flags |= 4;
				var t = K.updateQueue;
				if (t === null) t = Qt(), K.updateQueue = t, t.events = [e];
				else {
					var n = t.events;
					n === null ? t.events = [e] : n.push(e);
				}
			}
			function Pn(e) {
				var t = Zt().memoizedState;
				return Nn({
					ref: t,
					nextImpl: e
				}), function() {
					if (Y & 2) throw Error(r(440));
					return t.impl.apply(void 0, arguments);
				};
			}
			function Fn(e, t) {
				return An(4, 2, e, t);
			}
			function In(e, t) {
				return An(4, 4, e, t);
			}
			function Ln(e, t) {
				if (typeof t == "function") {
					e = e();
					var n = t(e);
					return function() {
						typeof n == "function" ? n() : t(null);
					};
				}
				if (t != null) return e = e(), t.current = e, function() {
					t.current = null;
				};
			}
			function Rn(e, t, n) {
				n = n == null ? null : n.concat([e]), An(4, 4, Ln.bind(null, t, e), n);
			}
			function zn() {}
			function Bn(e, t) {
				var n = Zt();
				t = t === void 0 ? null : t;
				var r = n.memoizedState;
				return t !== null && Ht(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
			}
			function Vn(e, t) {
				var n = Zt();
				t = t === void 0 ? null : t;
				var r = n.memoizedState;
				if (t !== null && Ht(t, r[1])) return r[0];
				if (r = e(), ud) {
					oe(!0);
					try {
						e();
					} finally {
						oe(!1);
					}
				}
				return n.memoizedState = [r, t], r;
			}
			function Hn(e, t, n) {
				return n === void 0 || od & 0x40000000 && !(Z & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = Ea(), K.lanes |= e, nf |= e, n);
			}
			function Un(e, t, n, r) {
				return nu(n, t) ? n : H.current === null ? !(od & 106) || od & 0x40000000 && !(Z & 261930) ? (xd = !0, e.memoizedState = n) : (e = Ea(), K.lanes |= e, nf |= e, t) : (e = Hn(e, n, r), nu(e, t) || (xd = !0), e);
			}
			function Wn(e, t, n, r, i) {
				var a = bs();
				ys(a !== 0 && 8 > a ? a : 8);
				var o = R.T, s = {};
				s.types = o === null ? null : o.types, R.T = s, $n(e, !1, t, n);
				try {
					var c = i(), l = R.S;
					l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? Qn(e, t, tt(c, r), Ta(e)) : Qn(e, t, r, Ta(e));
				} catch (n) {
					Qn(e, t, {
						then: function() {},
						status: "rejected",
						reason: n
					}, Ta());
				} finally {
					ys(a), o !== null && s.types !== null && (o.types = s.types), R.T = o;
				}
			}
			function Gn(e) {
				var t = e.memoizedState;
				if (t !== null) return t;
				t = {
					memoizedState: Ms,
					baseState: Ms,
					baseQueue: null,
					queue: {
						pending: null,
						lanes: 0,
						dispatch: null,
						lastRenderedReducer: O,
						lastRenderedState: Ms
					},
					next: null
				};
				var n = {};
				return t.next = {
					memoizedState: n,
					baseState: n,
					baseQueue: null,
					queue: {
						pending: null,
						lanes: 0,
						dispatch: null,
						lastRenderedReducer: O,
						lastRenderedState: n
					},
					next: null
				}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
			}
			function Kn() {
				return Ie(Ns);
			}
			function qn() {
				return Zt().memoizedState;
			}
			function Jn() {
				return Zt().memoizedState;
			}
			function Yn(e) {
				for (var t = e.return; t !== null;) {
					switch (t.tag) {
						case 24:
						case 3:
							var n = Ta();
							e = Ct(n);
							var r = wt(t, e, n);
							r !== null && (Oa(r, t, n), Tt(r, t, n)), t = { cache: ze() }, e.payload = t;
							return;
					}
					t = t.return;
				}
			}
			function Xn(e, t, n) {
				var r = Ta();
				n = {
					lane: r,
					revertLane: 0,
					gesture: null,
					action: n,
					hasEagerState: !1,
					eagerState: null,
					next: null
				}, er(e) ? tr(t, n) : (n = _t(e, t, n, r), n !== null && (Oa(n, e, r), nr(n, t, r)));
			}
			function Zn(e, t, n) {
				Qn(e, t, n, Ta());
			}
			function Qn(e, t, n, r) {
				var i = {
					lane: r,
					revertLane: 0,
					gesture: null,
					action: n,
					hasEagerState: !1,
					eagerState: null,
					next: null
				};
				if (er(e)) tr(t, i);
				else {
					var a = e.alternate;
					if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
						var o = t.lastRenderedState, s = a(o, n);
						if (i.hasEagerState = !0, i.eagerState = s, nu(s, o)) return gt(e, t, i, 0), Yd === null && ht(), !1;
					} catch {}
					if (n = _t(e, t, i, r), n !== null) return Oa(n, e, r), nr(n, t, r), !0;
				}
				return !1;
			}
			function $n(e, t, n, i) {
				if (i = {
					lane: 2,
					revertLane: Qe(),
					gesture: null,
					action: i,
					hasEagerState: !1,
					eagerState: null,
					next: null
				}, er(e)) {
					if (t) throw Error(r(479));
				} else t = _t(e, n, i, 2), t !== null && Oa(t, e, 2);
			}
			function er(e) {
				var t = e.alternate;
				return e === K || t !== null && t === K;
			}
			function tr(e, t) {
				ld = cd = !0;
				var n = e.pending;
				n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
			}
			function nr(e, t, n) {
				if (n & 4194048) {
					var r = t.lanes;
					r &= e.pendingLanes, n |= r, t.lanes = n, S(e, n);
				}
			}
			function rr(e, t, n, r) {
				t = e.memoizedState, n = n(r, t), n = n == null ? t : Ao({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
			}
			function ir(e, t, n, r, i, a, o) {
				return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !at(n, r) || !at(i, a) : !0;
			}
			function ar(e, t, n, r) {
				e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && yd.enqueueReplaceState(t, t.state, null);
			}
			function or(e, t) {
				var n = t;
				if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
				if (e = e.defaultProps) for (var i in n === t && (n = Ao({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
				return n;
			}
			function sr(e, t) {
				try {
					(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
				} catch (e) {
					setTimeout(function() {
						throw e;
					});
				}
			}
			function cr(e, t, n) {
				try {
					(0, e.onCaughtError)(n.value, {
						componentStack: n.stack,
						errorBoundary: t.tag === 1 ? t.stateNode : null
					});
				} catch (e) {
					setTimeout(function() {
						throw e;
					});
				}
			}
			function lr(e, t, n) {
				return n = Ct(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
					sr(e, t);
				}, n;
			}
			function ur(e) {
				return e = Ct(e), e.tag = 3, e;
			}
			function dr(e, t, n, r) {
				var i = n.type.getDerivedStateFromError;
				if (typeof i == "function") {
					var a = r.value;
					e.payload = function() {
						return i(a);
					}, e.callback = function() {
						cr(t, n, r);
					};
				}
				var o = n.stateNode;
				o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
					cr(t, n, r), typeof i != "function" && (hf === null ? hf = /* @__PURE__ */ new Set([this]) : hf.add(this));
					var e = r.stack;
					this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
				});
			}
			function fr(e, t, n, i, a) {
				if (n.flags |= 32768, typeof i == "object" && i && typeof i.then == "function") {
					if (t = n.alternate, t !== null && Ne(t, n, a, !0), n = W.current, n !== null) {
						switch (n.tag) {
							case 31:
							case 13:
							case 19: return G === null ? Ra() : n.alternate === null && tf === 0 && (tf = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, i === Yu ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([i]) : t.add(i), ao(e, i, a)), !1;
							case 22: return n.flags |= 65536, i === Yu ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
								transitions: null,
								markerInstances: null,
								retryQueue: /* @__PURE__ */ new Set([i])
							}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([i]) : n.add(i)), ao(e, i, a)), !1;
						}
						throw Error(r(435, n.tag));
					}
					return ao(e, i, a), Ra(), !1;
				}
				if (B) return t = W.current, t === null ? (i !== Tu && (t = Error(r(423), { cause: i }), ke(he(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, i = he(i, n), a = lr(e.stateNode, i, a), Et(e, a), tf !== 4 && (tf = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, i !== Tu && (e = Error(r(422), { cause: i }), ke(he(e, n)))), !1;
				var o = Error(r(520), { cause: i });
				if (o = he(o, n), cf === null ? cf = [o] : cf.push(o), tf !== 4 && (tf = 2), t === null) return !0;
				i = he(i, n), n = t;
				do {
					switch (n.tag) {
						case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = lr(n.stateNode, i, e), Et(n, e), !1;
						case 1:
							if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (hf === null || !hf.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = ur(a), dr(a, e, n, i), Et(n, a), !1;
							break;
						case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
					}
					n = n.return;
				} while (n !== null);
				return !1;
			}
			function pr(e, t, n, r) {
				t.child = e === null ? ed(t, null, n, r) : $u(t, e.child, n, r);
			}
			function mr(e, t, n, r, i) {
				n = n.render;
				var a = t.ref;
				if ("ref" in r) {
					var o = {};
					for (var s in r) s !== "ref" && (o[s] = r[s]);
				} else o = r;
				return Fe(t), r = Ut(e, t, n, o, a, i), s = qt(), e !== null && !xd ? (Jt(e, t, i), Vr(e, t, i)) : (B && s && ve(t), t.flags |= 1, pr(e, t, r, i), t.child);
			}
			function hr(e, t, n, r, i) {
				if (e === null) {
					var a = n.type;
					return typeof a == "function" && !po(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, gr(e, t, a, r, i)) : (e = go(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
				}
				if (a = e.child, !Hr(e, i)) {
					var o = a.memoizedProps;
					if (n = n.compare, n = n === null ? at : n, n(o, r) && e.ref === t.ref) return Vr(e, t, i);
				}
				return t.flags |= 1, e = mo(a, r), e.ref = t.ref, e.return = t, t.child = e;
			}
			function gr(e, t, n, r, i) {
				if (e !== null) {
					var a = e.memoizedProps;
					if (at(a, r) && e.ref === t.ref) {
						if (xd = !1, t.pendingProps = r = a, Hr(e, i)) e.flags & 131072 && (xd = !0);
						else return t.lanes = e.lanes, Vr(e, t, i);
					}
				}
				return wr(e, t, n, r, i);
			}
			function _r(e, t, n, r) {
				var i = r.children, a = e === null ? null : e.memoizedState;
				if (e === null && t.stateNode === null && (t.stateNode = {
					_visibility: 1,
					_pendingMarkers: null,
					_retryCache: null,
					_transitions: null
				}), r.mode === "hidden") {
					if (t.flags & 128) {
						if (a = a === null ? n : a.baseLanes | n, e !== null) {
							for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
							r = i & ~a;
						} else r = 0, t.child = null;
						return yr(e, t, a, n, r);
					}
					if (n & 536870912) t.memoizedState = {
						baseLanes: 0,
						cachePool: null
					}, e !== null && rt(t, a === null ? null : a.cachePool), a === null ? jt() : At(t, a), Ft(t);
					else return r = t.lanes = 536870912, yr(e, t, a === null ? n : a.baseLanes | n, n, r);
				} else a === null ? (e !== null && rt(t, null), jt(), It()) : (rt(t, a.cachePool), At(t, a), It(), t.memoizedState = null);
				return pr(e, t, i, n), t.child;
			}
			function vr(e, t) {
				return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
					_visibility: 1,
					_pendingMarkers: null,
					_retryCache: null,
					_transitions: null
				}), t.sibling;
			}
			function yr(e, t, n, r, i) {
				var a = nt();
				return a = a === null ? null : {
					parent: ps ? Mu._currentValue : Mu._currentValue2,
					pool: a
				}, t.memoizedState = {
					baseLanes: n,
					cachePool: a
				}, e !== null && rt(t, null), jt(), Ft(t), e !== null && Ne(e, t, r, !0), t.childLanes = i, null;
			}
			function br(e, t) {
				return t = Mr({
					mode: t.mode,
					children: t.children
				}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
			}
			function xr(e, t, n) {
				return $u(t, e.child, null, n), e = br(t, t.pendingProps), e.flags |= 2, Lt(t), t.memoizedState = null, e;
			}
			function Sr(e, t, n) {
				var i = t.pendingProps, a = !!(t.flags & 128);
				if (t.flags &= -129, e === null) {
					if (B) {
						if (i.mode === "hidden") return e = br(t, i), t.lanes = 536870912, e.memoizedState = {
							baseLanes: 0,
							cachePool: null
						}, vr(null, e);
						if (Pt(t), (e = Su) ? (e = Kc(e, wu), e !== null && (t.memoizedState = {
							dehydrated: e,
							treeContext: mu === null ? null : {
								id: hu,
								overflow: gu
							},
							retryLane: 536870912,
							hydrationErrors: null
						}, n = yo(e), n.return = t, t.child = n, xu = t, Su = null)) : e = null, e === null) throw C(t);
						return t.lanes = 536870912, null;
					}
					return br(t, i);
				}
				var o = e.memoizedState;
				if (o !== null) {
					var s = o.dehydrated;
					if (Pt(t), a) {
						if (t.flags & 256) t.flags &= -257, t = xr(e, t, n);
						else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
						else throw Error(r(558));
					} else if (xd || Ne(e, t, n, !1), a = (n & e.childLanes) !== 0, xd || a) {
						if (H.current === null) {
							if (i = Yd, i !== null && (s = re(i, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, vt(e, s), Oa(i, e, s), bd;
							Ra();
						}
						t = xr(e, t, n);
					} else e = o.treeContext, gs && (Su = Vc(s), xu = t, B = !0, Cu = null, wu = !1, e !== null && be(t, e)), t = br(t, i), t.flags |= 0x8001000;
					return t;
				}
				return e = mo(e.child, {
					mode: i.mode,
					children: i.children
				}), e.ref = t.ref, t.child = e, e.return = t, e;
			}
			function Cr(e, t) {
				var n = t.ref;
				if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
				else {
					if (typeof n != "function" && typeof n != "object") throw Error(r(284));
					(e === null || e.ref !== n) && (t.flags |= 4194816);
				}
			}
			function wr(e, t, n, r, i) {
				return Fe(t), n = Ut(e, t, n, r, void 0, i), r = qt(), e !== null && !xd ? (Jt(e, t, i), Vr(e, t, i)) : (B && r && ve(t), t.flags |= 1, pr(e, t, n, i), t.child);
			}
			function Tr(e, t, n, r, i, a) {
				return Fe(t), t.updateQueue = null, n = Gt(t, r, n, i), Wt(e), r = qt(), e !== null && !xd ? (Jt(e, t, a), Vr(e, t, a)) : (B && r && ve(t), t.flags |= 1, pr(e, t, n, a), t.child);
			}
			function Er(e, t, n, r, i) {
				if (Fe(t), t.stateNode === null) {
					var a = Fl, o = n.contextType;
					typeof o == "object" && o && (a = Ie(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = yd, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, xt(t), o = n.contextType, a.context = typeof o == "object" && o ? Ie(o) : Fl, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (rr(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && yd.enqueueReplaceState(a, a.state, null), Ot(t, r, a, i), Dt(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
				} else if (e === null) {
					a = t.stateNode;
					var s = t.memoizedProps, c = or(n, s);
					a.props = c;
					var l = a.context, u = n.contextType;
					o = Fl, typeof u == "object" && u && (o = Ie(u));
					var d = n.getDerivedStateFromProps;
					u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && ar(t, a, r, o), id = !1;
					var f = t.memoizedState;
					a.state = f, Ot(t, r, a, i), Dt(), l = t.memoizedState, s || f !== l || id ? (typeof d == "function" && (rr(t, n, d, r), l = t.memoizedState), (c = id || ir(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
				} else {
					a = t.stateNode, St(e, t), o = t.memoizedProps, u = or(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = Fl, typeof l == "object" && l && (c = Ie(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && ar(t, a, r, c), id = !1, f = t.memoizedState, a.state = f, Ot(t, r, a, i), Dt();
					var p = t.memoizedState;
					o !== d || f !== p || id || e !== null && e.dependencies !== null && Pe(e.dependencies) ? (typeof s == "function" && (rr(t, n, s, r), p = t.memoizedState), (u = id || ir(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && Pe(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
				}
				return a = r, Cr(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = $u(t, e.child, null, i), t.child = $u(t, null, n, i)) : pr(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = Vr(e, t, i), e;
			}
			function Dr(e, t, n, r) {
				return De(), t.flags |= 256, pr(e, t, n, r), t.child;
			}
			function Or(e) {
				return {
					baseLanes: e,
					cachePool: it()
				};
			}
			function kr(e, t, n) {
				return e = e === null ? 0 : e.childLanes & ~n, t && (e |= of), e;
			}
			function Ar(e, t, n) {
				var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
				if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(ad.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
					if (B) {
						if (i ? Nt(t) : It(), (e = Su) ? (e = qc(e, wu), e !== null && (t.memoizedState = {
							dehydrated: e,
							treeContext: mu === null ? null : {
								id: hu,
								overflow: gu
							},
							retryLane: 536870912,
							hydrationErrors: null
						}, n = yo(e), n.return = t, t.child = n, xu = t, Su = null)) : e = null, e === null) throw C(t);
						return t.lanes = Mc(e) ? 32 : 536870912, null;
					}
					return a = r.children, r = r.fallback, i ? (It(), i = t.mode, a = Mr({
						mode: "hidden",
						children: a
					}, i), r = _o(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = Or(n), r.childLanes = kr(e, o, n), t.memoizedState = Sd, vr(null, r)) : (Nt(t), jr(t, a));
				}
				var s = e.memoizedState;
				if (s !== null) {
					var c = s.dehydrated;
					if (c !== null) return Pr(e, t, a, o, r, c, s, n);
				}
				return i ? (It(), i = r.fallback, a = t.mode, s = e.child, c = s.sibling, r = mo(s, {
					mode: "hidden",
					children: r.children
				}), r.subtreeFlags = s.subtreeFlags & 0x47f00000, c === null ? (i = _o(i, a, n, null), i.flags |= 2) : i = mo(c, i), i.return = t, r.return = t, r.sibling = i, t.child = r, vr(null, r), r = t.child, i = e.child.memoizedState, i === null ? i = Or(n) : (a = i.cachePool, a === null ? a = it() : (s = ps ? Mu._currentValue : Mu._currentValue2, a = a.parent === s ? a : {
					parent: s,
					pool: s
				}), i = {
					baseLanes: i.baseLanes | n,
					cachePool: a
				}), r.memoizedState = i, r.childLanes = kr(e, o, n), t.memoizedState = Sd, vr(e.child, r)) : (Nt(t), n = e.child, e = n.sibling, n = mo(n, {
					mode: "visible",
					children: r.children
				}), n.return = t, n.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
			}
			function jr(e, t) {
				return t = Mr({
					mode: "visible",
					children: t
				}, e.mode), t.return = e, e.child = t;
			}
			function Mr(e, n) {
				return e = t(22, e, null, n), e.lanes = 0, e;
			}
			function Nr(e, t, n) {
				return $u(t, e.child, null, n), e = jr(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
			}
			function Pr(e, t, n, i, a, o, s, c) {
				if (n) return t.flags & 256 ? (Nt(t), t.flags &= -257, Nr(e, t, c)) : t.memoizedState === null ? (It(), o = a.fallback, s = t.mode, a = Mr({
					mode: "visible",
					children: a.children
				}, s), o = _o(o, s, c, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, $u(t, e.child, null, c), a = t.child, a.memoizedState = Or(c), a.childLanes = kr(e, i, c), t.memoizedState = Sd, vr(null, a)) : (It(), t.child = e.child, t.flags |= 128, null);
				if (Nt(t), Mc(o)) return i = Nc(o).digest, i !== "" && (a = Error(r(419)), a.stack = "", a.digest = i, ke({
					value: a,
					source: null,
					stack: null
				})), Nr(e, t, c);
				if (xd || Ne(e, t, c, !1), i = (c & e.childLanes) !== 0, xd || i) {
					if (H.current !== null) return Nr(e, t, c);
					if (i = Yd, i !== null && (a = re(i, c), a !== 0 && a !== s.retryLane)) throw s.retryLane = a, vt(e, a), Oa(i, e, a), bd;
					return jc(o) || Ra(), Nr(e, t, c);
				}
				return jc(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, gs && (Su = Hc(o), xu = t, B = !0, Cu = null, wu = !1, e !== null && be(t, e)), t = jr(t, a.children), t.flags |= 0x8001000, t);
			}
			function Fr(e, t, n) {
				e.lanes |= t;
				var r = e.alternate;
				r !== null && (r.lanes |= t), je(e.return, t, n);
			}
			function Ir(e) {
				for (var t = null; e !== null;) {
					var n = e.alternate;
					n !== null && Bt(n) === null && (t = e), e = e.sibling;
				}
				return t;
			}
			function Lr(e, t, n, r, i, a) {
				var o = e.memoizedState;
				o === null ? e.memoizedState = {
					isBackwards: t,
					rendering: null,
					renderingStartTime: 0,
					last: r,
					tail: n,
					tailMode: i,
					treeForkCount: a
				} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
			}
			function Rr(e) {
				var t = e.child;
				for (e.child = null; t !== null;) {
					var n = t.sibling;
					t.sibling = e.child, e.child = t, t = n;
				}
			}
			function zr(e, t, n) {
				var r = t.pendingProps, i = r.revealOrder, a = r.tail;
				r = r.children;
				var o = ad.current;
				if (t.flags & 128) return Rt(t, o), null;
				var s = !!(o & 2);
				if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, Rt(t, o), i === "backwards" && e !== null ? (Rr(e), pr(e, t, r, n), Rr(e)) : pr(e, t, r, n), r = B ? du : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
					if (e.tag === 13) e.memoizedState !== null && Fr(e, n, t);
					else if (e.tag === 19) Fr(e, n, t);
					else if (e.child !== null) {
						e.child.return = e, e = e.child;
						continue;
					}
					if (e === t) break;
					for (; e.sibling === null;) {
						if (e.return === null || e.return === t) break e;
						e = e.return;
					}
					e.sibling.return = e.return, e = e.sibling;
				}
				switch (i) {
					case "backwards":
						n = Ir(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, Rr(t)), Lr(t, !0, i, null, a, r);
						break;
					case "unstable_legacy-backwards":
						for (n = null, i = t.child, t.child = null; i !== null;) {
							if (e = i.alternate, e !== null && Bt(e) === null) {
								t.child = i;
								break;
							}
							e = i.sibling, i.sibling = n, n = i, i = e;
						}
						Lr(t, !0, n, null, a, r);
						break;
					case "together":
						Lr(t, !1, null, null, void 0, r);
						break;
					case "independent":
						t.memoizedState = null;
						break;
					default: n = Ir(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Lr(t, !1, i, n, a, r);
				}
				return t.child;
			}
			function Br(e, t, n) {
				var r = t.pendingProps;
				return T(t, t.type, r.value), pr(e, t, r.children, n), t.child;
			}
			function Vr(e, t, n) {
				if (e !== null && (t.dependencies = e.dependencies), nf |= t.lanes, (n & t.childLanes) === 0) {
					if (e !== null) {
						if (Ne(e, t, n, !1), (n & t.childLanes) === 0) return null;
					} else return null;
				}
				if (e !== null && t.child !== e.child) throw Error(r(153));
				if (t.child !== null) {
					for (e = t.child, n = mo(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = mo(e, e.pendingProps), n.return = t;
					n.sibling = null;
				}
				return t.child;
			}
			function Hr(e, t) {
				return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && Pe(e)));
			}
			function Ur(e, t, n) {
				switch (t.tag) {
					case 3:
						xe(t, t.stateNode.containerInfo), T(t, Mu, e.memoizedState.cache), De();
						break;
					case 27:
					case 5:
						Ce(t);
						break;
					case 4:
						xe(t, t.stateNode.containerInfo);
						break;
					case 10:
						T(t, t.type, t.memoizedProps.value);
						break;
					case 31:
						if (t.memoizedState !== null) return t.flags |= 128, Pt(t), null;
						break;
					case 13:
						var r = t.memoizedState;
						if (r !== null) {
							if (r.dehydrated !== null) return Nt(t), t.flags |= 128, null;
							r = Ne(e, t, n, !1);
							var i = t.child.childLanes;
							return r || (n & i) !== 0 ? Ar(e, t, n) : (Nt(t), e = Vr(e, t, n), e === null ? null : e.sibling);
						}
						Nt(t);
						break;
					case 19:
						if (t.flags & 128) return zr(e, t, n);
						if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (Ne(e, t, n, !1), (n & t.childLanes) !== 0), i) {
							if (r) return zr(e, t, n);
							t.flags |= 128;
						}
						if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Rt(t, ad.current), r) break;
						return null;
					case 22: return t.lanes = 0, _r(e, t, n, t.pendingProps);
					case 24: T(t, Mu, e.memoizedState.cache);
				}
				return Vr(e, t, n);
			}
			function Wr(e, t, n) {
				if (e !== null) {
					if (e.memoizedProps !== t.pendingProps) xd = !0;
					else {
						if (!Hr(e, n) && !(t.flags & 128)) return xd = !1, Ur(e, t, n);
						xd = !!(e.flags & 131072);
					}
				} else xd = !1, B && t.flags & 1048576 && _e(t, du, t.index);
				switch (t.lanes = 0, t.tag) {
					case 16:
						e: {
							var i = t.pendingProps;
							if (e = ct(t.elementType), t.type = e, typeof e == "function") po(e) ? (i = or(e, i), t.tag = 1, t = Er(null, t, e, i, n)) : (t.tag = 0, t = wr(null, t, e, i, n));
							else {
								if (e != null) {
									var a = e.$$typeof;
									if (a === zo) {
										t.tag = 11, t = mr(null, t, e, i, n);
										break e;
									}
									if (a === Ho) {
										t.tag = 14, t = hr(null, t, e, i, n);
										break e;
									}
									if (a === Ro) {
										t.tag = 10, t.type = e, t = Br(null, t, n);
										break e;
									}
								}
								throw t = u(e) || e, Error(r(306, t, ""));
							}
						}
						return t;
					case 0: return wr(e, t, t.type, t.pendingProps, n);
					case 1: return i = t.type, a = or(i, t.pendingProps), Er(e, t, i, a, n);
					case 3:
						e: {
							if (xe(t, t.stateNode.containerInfo), e === null) throw Error(r(387));
							var o = t.pendingProps;
							a = t.memoizedState, i = a.element, St(e, t), Ot(t, o, null, n);
							var s = t.memoizedState;
							if (o = s.cache, T(t, Mu, o), o !== a.cache && Me(t, [Mu], n, !0), Dt(), o = s.element, gs && a.isDehydrated) {
								if (a = {
									element: o,
									isDehydrated: !1,
									cache: s.cache
								}, t.updateQueue.baseState = a, t.memoizedState = a, t.flags & 256) {
									t = Dr(e, t, o, n);
									break e;
								}
								if (o !== i) {
									i = he(Error(r(424)), t), ke(i), t = Dr(e, t, o, n);
									break e;
								}
								for (gs && (Su = Bc(t.stateNode.containerInfo), xu = t, B = !0, Cu = null, wu = !0), n = ed(t, null, o, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
							} else {
								if (De(), o === i) {
									t = Vr(e, t, n);
									break e;
								}
								pr(e, t, o, n);
							}
							t = t.child;
						}
						return t;
					case 26: if (pl) return Cr(e, t), e === null ? (n = gl(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : B || (t.stateNode = Sl(t.type, t.pendingProps, yu.current, t)) : t.memoizedState = gl(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
					case 27: if (Dl) return Ce(t), e === null && Dl && B && (i = t.stateNode = Ol(t.type, t.pendingProps, yu.current, _u.current, !1), xu = t, wu = !0, Su = Uc(t.type, i, Su)), pr(e, t, t.pendingProps.children, n), Cr(e, t), e === null && (t.flags |= 4194304), t.child;
					case 5: return e === null && B && (dl(t.type, t.pendingProps, _u.current), (a = i = Su) && (i = Wc(i, t.type, t.pendingProps, wu), i === null ? a = !1 : (t.stateNode = i, xu = t, Su = zc(i), wu = !1, a = !0)), a || C(t)), Ce(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, i = o.children, cs(a, o) ? i = null : s !== null && cs(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = Ut(e, t, Kt, null, null, n), ps ? Ns._currentValue = a : Ns._currentValue2 = a), Cr(e, t), pr(e, t, i, n), t.child;
					case 6: return e === null && B && (fl(t.pendingProps, _u.current), (e = n = Su) && (n = Gc(n, t.pendingProps, wu), n === null ? e = !1 : (t.stateNode = n, xu = t, Su = null, e = !0)), e || C(t)), null;
					case 13: return Ar(e, t, n);
					case 4: return xe(t, t.stateNode.containerInfo), i = t.pendingProps, e === null ? t.child = $u(t, null, i, n) : pr(e, t, i, n), t.child;
					case 11: return mr(e, t, t.type, t.pendingProps, n);
					case 7: return i = t.pendingProps, Cr(e, t), pr(e, t, i, n), t.child;
					case 8:
					case 12: return pr(e, t, t.pendingProps.children, n), t.child;
					case 10: return Br(e, t, n);
					case 9: return a = t.type._context, i = t.pendingProps.children, Fe(t), a = Ie(a), i = i(a), t.flags |= 1, pr(e, t, i, n), t.child;
					case 14: return hr(e, t, t.type, t.pendingProps, n);
					case 15: return gr(e, t, t.type, t.pendingProps, n);
					case 19: return zr(e, t, n);
					case 31: return Sr(e, t, n);
					case 22: return _r(e, t, n, t.pendingProps);
					case 24: return Fe(t), i = Ie(Mu), e === null ? (a = nt(), a === null && (a = Yd, o = ze(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
						parent: i,
						cache: a
					}, xt(t), T(t, Mu, a)) : ((e.lanes & n) !== 0 && (St(e, t), Ot(t, null, null, n), Dt()), a = e.memoizedState, o = t.memoizedState, a.parent === i ? (i = o.cache, T(t, Mu, i), i !== a.cache && Me(t, [Mu], n, !0)) : (a = {
						parent: i,
						cache: i
					}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), T(t, Mu, i))), pr(e, t, t.pendingProps.children, n), t.child;
					case 30: return t.stateNode === null && (t.stateNode = {
						autoName: null,
						paired: null,
						clones: null,
						ref: null
					}), i = t.pendingProps, i.name != null && i.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : B && ve(t), e !== null && e.memoizedProps.name !== i.name ? t.flags |= 4194816 : Cr(e, t), pr(e, t, i.children, n), t.child;
					case 29: throw t.pendingProps;
				}
				throw Error(r(156, t.tag));
			}
			function Gr(e) {
				e.flags |= 4;
			}
			function Kr(e) {
				hs && (e.flags |= 8);
			}
			function qr(e, t) {
				if (e !== null && e.child === t.child) return !1;
				if (t.flags & 16) return !0;
				for (e = t.child; e !== null;) {
					if (e.flags & 8218 || e.subtreeFlags & 8218) return !0;
					e = e.sibling;
				}
				return !1;
			}
			function Jr(e, t, n, r) {
				if (ms) for (n = t.child; n !== null;) {
					if (n.tag === 5 || n.tag === 6) os(e, n.stateNode);
					else if (!(n.tag === 4 || Dl && n.tag === 27) && n.child !== null) {
						n.child.return = n, n = n.child;
						continue;
					}
					if (n === t) break;
					for (; n.sibling === null;) {
						if (n.return === null || n.return === t) return;
						n = n.return;
					}
					n.sibling.return = n.return, n = n.sibling;
				}
				else if (hs) for (var i = t.child; i !== null;) {
					if (i.tag === 5) {
						var a = i.stateNode;
						n && r && (a = kc(a, i.type, i.memoizedProps)), os(e, a);
					} else if (i.tag === 6) a = i.stateNode, n && r && (a = Ac(a, i.memoizedProps)), os(e, a);
					else if (i.tag !== 4) {
						if (i.tag === 22 && i.memoizedState !== null) a = i.child, a !== null && (a.return = i), Jr(e, i, !0, !0);
						else if (i.child !== null) {
							i.child.return = i, i = i.child;
							continue;
						}
					}
					if (i === t) break;
					for (; i.sibling === null;) {
						if (i.return === null || i.return === t) return;
						i = i.return;
					}
					i.sibling.return = i.return, i = i.sibling;
				}
			}
			function Yr(e, t, n, r) {
				var i = !1;
				if (hs) for (var a = t.child; a !== null;) {
					if (a.tag === 5) {
						var o = a.stateNode;
						n && r && (o = kc(o, a.type, a.memoizedProps)), Ec(e, o);
					} else if (a.tag === 6) o = a.stateNode, n && r && (o = Ac(o, a.memoizedProps)), Ec(e, o);
					else if (a.tag !== 4) {
						if (a.tag === 22 && a.memoizedState !== null) i = a.child, i !== null && (i.return = a), Yr(e, a, !0, !0), i = !0;
						else if (a.child !== null) {
							a.child.return = a, a = a.child;
							continue;
						}
					}
					if (a === t) break;
					for (; a.sibling === null;) {
						if (a.return === null || a.return === t) return i;
						a = a.return;
					}
					a.sibling.return = a.return, a = a.sibling;
				}
				return i;
			}
			function Xr(e, t) {
				if (hs && qr(e, t)) {
					e = t.stateNode;
					var n = e.containerInfo, r = Tc();
					Yr(r, t, !1, !1), e.pendingChildren = r, Gr(t), Dc(n, r);
				}
			}
			function Zr(e, t, n, r) {
				if (ms) e.memoizedProps !== r && Gr(t);
				else if (hs) {
					var i = e.stateNode, a = e.memoizedProps;
					if ((e = qr(e, t)) || a !== r) {
						var o = _u.current;
						a = wc(i, n, a, r, !e, null), a === i ? t.stateNode = i : (Kr(t), ss(a, n, r, o) && Gr(t), t.stateNode = a, e && Jr(a, t, !1, !1));
					} else t.stateNode = i;
				}
			}
			function Qr(e, t, n, r, i) {
				if (e.mode & 32 && (n === null ? ws(t, r) : Ts(t, n, r))) {
					if (e.flags |= 16777216, (i & 335544128) === i || Es(t, r)) {
						if (Ds(e.stateNode, t, r)) e.flags |= 8192;
						else if (Fa()) e.flags |= 8192;
						else throw Xu = Yu, qu;
					}
				} else e.flags &= -16777217;
			}
			function $r(e, t) {
				if (wl(t)) {
					if (e.flags |= 16777216, !Tl(t)) {
						if (Fa()) e.flags |= 8192;
						else throw Xu = Yu, qu;
					}
				} else e.flags &= -16777217;
			}
			function ei(e, t) {
				t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : b(), e.lanes |= t, sf |= t);
			}
			function ti(e, t) {
				if (!B) switch (e.tailMode) {
					case "visible": break;
					case "collapsed":
						for (var n = e.tail, r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
						r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
						break;
					default:
						for (t = e.tail, n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
						n === null ? e.tail = null : n.sibling = null;
				}
			}
			function ni(e) {
				var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
				if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
				else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
				return e.subtreeFlags |= r, e.childLanes = n, t;
			}
			function ri(e, t, n) {
				var i = t.pendingProps;
				switch (ye(t), t.tag) {
					case 16:
					case 15:
					case 0:
					case 11:
					case 7:
					case 8:
					case 12:
					case 9:
					case 14:
					case 1: return ni(t), null;
					case 3: return n = t.stateNode, i = null, e !== null && (i = e.memoizedState.cache), t.memoizedState.cache !== i && (t.flags |= 2048), Ae(Mu), Se(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Ee(t) ? Gr(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Oe())), Xr(e, t), ni(t), null;
					case 26: if (pl) {
						var a = t.type, o = t.memoizedState;
						return e === null ? (Gr(t), o === null ? (ni(t), Qr(t, a, null, i, n)) : (ni(t), $r(t, o))) : o ? o === e.memoizedState ? (ni(t), t.flags &= -16777217) : (Gr(t), ni(t), $r(t, o)) : (o = e.memoizedProps, ms ? o !== i && Gr(t) : Zr(e, t, a, i), ni(t), Qr(t, a, o, i, n)), null;
					}
					case 27: if (Dl) {
						if (we(t), n = yu.current, a = t.type, e !== null && t.stateNode != null) ms ? e.memoizedProps !== i && Gr(t) : Zr(e, t, a, i);
						else {
							if (!i) {
								if (t.stateNode === null) throw Error(r(166));
								return ni(t), t.subtreeFlags &= -33554433, null;
							}
							e = _u.current, Ee(t) ? w(t, e) : (e = Ol(a, i, n, e, !0), t.stateNode = e, Gr(t));
						}
						return ni(t), t.subtreeFlags &= -33554433, null;
					}
					case 5:
						if (we(t), a = t.type, e !== null && t.stateNode != null) Zr(e, t, a, i);
						else {
							if (!i) {
								if (t.stateNode === null) throw Error(r(166));
								return ni(t), t.subtreeFlags &= -33554433, null;
							}
							if (o = _u.current, Ee(t)) w(t, o), il(t.stateNode, a, i, o) && (t.flags |= 64);
							else {
								var s = as(a, i, yu.current, o, t);
								Kr(t), Jr(s, t, !1, !1), t.stateNode = s, ss(s, a, i, o) && Gr(t);
							}
						}
						return ni(t), t.subtreeFlags &= -33554433, Qr(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
					case 6:
						if (e && t.stateNode != null) n = e.memoizedProps, ms ? n !== i && Gr(t) : hs && (n === i ? t.stateNode = e.stateNode : (e = yu.current, n = _u.current, Kr(t), t.stateNode = ls(i, e, n, t)));
						else {
							if (typeof i != "string" && t.stateNode === null) throw Error(r(166));
							if (e = yu.current, n = _u.current, Ee(t)) {
								if (!gs) throw Error(r(176));
								if (e = t.stateNode, n = t.memoizedProps, i = null, a = xu, a !== null) switch (a.tag) {
									case 27:
									case 5: i = a.memoizedProps;
								}
								Yc(e, n, t, i) || C(t, !0);
							} else Kr(t), t.stateNode = ls(i, e, n, t);
						}
						return ni(t), null;
					case 31:
						if (n = t.memoizedState, e === null || e.memoizedState !== null) {
							if (i = Ee(t), n !== null) {
								if (e === null) {
									if (!i) throw Error(r(318));
									if (!gs) throw Error(r(556));
									if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(r(557));
									Xc(e, t);
								} else De(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
								ni(t), e = !1;
							} else n = Oe(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
							if (!e) return t.flags & 256 ? (Lt(t), t) : (Lt(t), null);
							if (t.flags & 128) throw Error(r(558));
						}
						return ni(t), null;
					case 13:
						if (i = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
							if (a = Ee(t), i !== null && i.dehydrated !== null) {
								if (e === null) {
									if (!a) throw Error(r(318));
									if (!gs) throw Error(r(344));
									if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(r(317));
									Zc(a, t);
								} else De(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
								ni(t), a = !1;
							} else a = Oe(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
							if (!a) return t.flags & 256 ? (Lt(t), t) : (Lt(t), null);
						}
						return Lt(t), t.flags & 128 ? (t.lanes = n, t) : (n = i !== null, e = e !== null && e.memoizedState !== null, n && (i = t.child, a = null, i.alternate !== null && i.alternate.memoizedState !== null && i.alternate.memoizedState.cachePool !== null && (a = i.alternate.memoizedState.cachePool.pool), o = null, i.memoizedState !== null && i.memoizedState.cachePool !== null && (o = i.memoizedState.cachePool.pool), o !== a && (i.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), ei(t, t.updateQueue), ni(t), null);
					case 4: return Se(), Xr(e, t), e === null && vs(t.stateNode.containerInfo), t.flags |= 67108864, ni(t), null;
					case 10: return Ae(t.type), ni(t), null;
					case 19:
						if (zt(t), i = t.memoizedState, i === null) return ni(t), null;
						if (a = !!(t.flags & 128), o = i.rendering, o === null) {
							if (a) ti(i, !1);
							else {
								if (tf !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
									if (o = Bt(e), o !== null) {
										for (t.flags |= 128, ti(i, !1), e = o.updateQueue, t.updateQueue = e, ei(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) ho(n, e), n = n.sibling;
										return Rt(t, ad.current & 1 | 2), B && ge(t, i.treeForkCount), t.child;
									}
									e = e.sibling;
								}
								i.tail !== null && Kl() > pf && (t.flags |= 128, a = !0, ti(i, !1), t.lanes = 4194304);
							}
						} else {
							if (!a) {
								if (e = Bt(o), e !== null) {
									if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, ei(t, e), ti(i, !0), i.tail === null && i.tailMode !== "collapsed" && i.tailMode !== "visible" && !o.alternate && !B) return ni(t), null;
								} else 2 * Kl() - i.renderingStartTime > pf && n !== 536870912 && (t.flags |= 128, a = !0, ti(i, !1), t.lanes = 4194304);
							}
							i.isBackwards ? (o.sibling = t.child, t.child = o) : (e = i.last, e === null ? t.child = o : e.sibling = o, i.last = o);
						}
						if (i.tail !== null) {
							e = i.tail;
							e: {
								for (n = e; n !== null;) {
									if (n.alternate !== null) {
										n = !1;
										break e;
									}
									n = n.sibling;
								}
								n = !0;
							}
							return i.rendering = e, i.tail = e.sibling, i.renderingStartTime = Kl(), e.sibling = null, o = ad.current, o = a ? o & 1 | 2 : o & 1, i.tailMode === "visible" || i.tailMode === "collapsed" || !n || B ? Rt(t, o) : (n = o, p(W, t), p(ad, n), G === null && (G = t)), B && ge(t, i.treeForkCount), e;
						}
						return ni(t), null;
					case 22:
					case 23: return Lt(t), Mt(), i = t.memoizedState !== null, e === null ? i && (t.flags |= 8192) : e.memoizedState !== null !== i && (t.flags |= 8192), i ? n & 536870912 && !(t.flags & 128) && (ni(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ni(t), n = t.updateQueue, n !== null && ei(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), i = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (i = t.memoizedState.cachePool.pool), i !== n && (t.flags |= 2048), e !== null && f(Gu), null;
					case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Ae(Mu), ni(t), null;
					case 25: return null;
					case 30: return t.flags |= 33554432, ni(t), null;
				}
				throw Error(r(156, t.tag));
			}
			function ii(e, t) {
				switch (ye(t), t.tag) {
					case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
					case 3: return Ae(Mu), Se(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
					case 26:
					case 27:
					case 5: return we(t), null;
					case 31:
						if (t.memoizedState !== null) {
							if (Lt(t), t.alternate === null) throw Error(r(340));
							De();
						}
						return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
					case 13:
						if (Lt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
							if (t.alternate === null) throw Error(r(340));
							De();
						}
						return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
					case 19: return zt(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
					case 4: return Se(), null;
					case 10: return Ae(t.type), null;
					case 22:
					case 23: return Lt(t), Mt(), e !== null && f(Gu), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
					case 24: return Ae(Mu), null;
					default: return null;
				}
			}
			function ai(e, t) {
				switch (ye(t), t.tag) {
					case 3:
						Ae(Mu), Se();
						break;
					case 26:
					case 27:
					case 5:
						we(t);
						break;
					case 4:
						Se();
						break;
					case 31:
						t.memoizedState !== null && Lt(t);
						break;
					case 13:
						Lt(t);
						break;
					case 19:
						zt(t);
						break;
					case 10:
						Ae(t.type);
						break;
					case 22:
					case 23:
						Lt(t), Mt(), e !== null && f(Gu);
						break;
					case 24: Ae(Mu);
				}
			}
			function oi(e, t) {
				try {
					var n = t.updateQueue, r = n === null ? null : n.lastEffect;
					if (r !== null) {
						var i = r.next;
						n = i;
						do {
							if ((n.tag & e) === e) {
								r = void 0;
								var a = n.create, o = n.inst;
								r = a(), o.destroy = r;
							}
							n = n.next;
						} while (n !== i);
					}
				} catch (e) {
					P(t, t.return, e);
				}
			}
			function si(e, t, n) {
				try {
					var r = t.updateQueue, i = r === null ? null : r.lastEffect;
					if (i !== null) {
						var a = i.next;
						r = a;
						do {
							if ((r.tag & e) === e) {
								var o = r.inst, s = o.destroy;
								if (s !== void 0) {
									o.destroy = void 0, i = t;
									var c = n, l = s;
									try {
										l();
									} catch (e) {
										P(i, c, e);
									}
								}
							}
							r = r.next;
						} while (r !== a);
					}
				} catch (e) {
					P(t, t.return, e);
				}
			}
			function ci(e) {
				var t = e.updateQueue;
				if (t !== null) {
					var n = e.stateNode;
					try {
						D(t, n);
					} catch (t) {
						P(e, e.return, t);
					}
				}
			}
			function li(e, t, n) {
				n.props = or(e.type, e.memoizedProps), n.state = e.memoizedState;
				try {
					n.componentWillUnmount();
				} catch (n) {
					P(e, t, n);
				}
			}
			function ui(e, t) {
				try {
					var n = e.ref;
					if (n !== null) {
						switch (e.tag) {
							case 26:
							case 27:
							case 5:
								var r = es(e.stateNode);
								break;
							case 30:
								var i = e.stateNode, a = se(e.memoizedProps, i);
								(i.ref === null || i.ref.name !== a) && (i.ref = vc(a)), r = i.ref;
								break;
							case 7:
								e.stateNode === null && (e.stateNode = bc(e)), r = e.stateNode;
								break;
							default: r = e.stateNode;
						}
						typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
					}
				} catch (n) {
					P(e, t, n);
				}
			}
			function di(e, t) {
				var n = e.ref, r = e.refCleanup;
				if (n !== null) {
					if (typeof r == "function") try {
						r();
					} catch (n) {
						P(e, t, n);
					} finally {
						e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
					}
					else if (typeof n == "function") try {
						n(null);
					} catch (n) {
						P(e, t, n);
					}
					else n.current = null;
				}
			}
			function fi() {
				var e = Cd;
				return Cd = !1, e;
			}
			function pi(e, t) {
				if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) Sc(e.stateNode, t[n]);
			}
			function mi(e) {
				for (var t = e.return; t !== null && (_i(t) && Sc(e.stateNode, t.stateNode), !gi(t));) t = t.return;
			}
			function hi(e) {
				for (var t = e.return; t !== null && (_i(t) && Cc(e.stateNode, t.stateNode), !gi(t));) t = t.return;
			}
			function gi(e) {
				return e.tag === 5 || e.tag === 3 || (Dl ? e.tag === 27 : !1);
			}
			function _i(e) {
				return e && e.tag === 7 && e.stateNode !== null;
			}
			function vi(e) {
				var t = e.type, n = e.memoizedProps, r = e.stateNode;
				try {
					Js(r, t, n, e);
				} catch (t) {
					P(e, e.return, t);
				}
			}
			function yi(e, t, n) {
				try {
					Ys(e.stateNode, e.type, n, t, e);
				} catch (t) {
					P(e, e.return, t);
				}
			}
			function bi(e) {
				return e.tag === 5 || e.tag === 3 || (pl ? e.tag === 26 : !1) || (Dl ? e.tag === 27 && Ml(e.type) : !1) || e.tag === 4;
			}
			function xi(e) {
				e: for (;;) {
					for (; e.sibling === null;) {
						if (e.return === null || bi(e.return)) return null;
						e = e.return;
					}
					for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
						if (Dl && e.tag === 27 && Ml(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
						e.child.return = e, e = e.child;
					}
					if (!(e.flags & 2)) return e.stateNode;
				}
			}
			function Si(e, t, n, r) {
				var i = e.tag;
				if (i === 5 || i === 6) i = e.stateNode, t ? Zs(n, i, t) : Ks(n, i), pi(e, r), Cd = !0;
				else if (i !== 4 && (Dl && i === 27 && (pi(e, r), r = null, Ml(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null)) for (Si(e, t, n, r), e = e.sibling; e !== null;) Si(e, t, n, r), e = e.sibling;
			}
			function Ci(e, t, n, r) {
				var i = e.tag;
				if (i === 5 || i === 6) i = e.stateNode, t ? Xs(n, i, t) : Gs(n, i), pi(e, r), Cd = !0;
				else if (i !== 4 && (Dl && i === 27 && (pi(e, r), r = null, Ml(e.type) && (n = e.stateNode)), e = e.child, e !== null)) for (Ci(e, t, n, r), e = e.sibling; e !== null;) Ci(e, t, n, r), e = e.sibling;
			}
			function wi(e, t) {
				if (e.tag === 5 || Dl && e.tag === 27) pi(e, t);
				else if (e.tag !== 4 && (e = e.child, e !== null)) for (wi(e, t), e = e.sibling; e !== null;) wi(e, t), e = e.sibling;
			}
			function Ti(e, t, n) {
				e = e.containerInfo;
				try {
					Oc(e, n);
				} catch (e) {
					P(t, t.return, e);
				}
			}
			function Ei(e) {
				var t = e.stateNode, n = e.memoizedProps;
				try {
					kl(e.type, n, t, e);
				} catch (t) {
					P(e, e.return, t);
				}
			}
			function Di(e) {
				(e.tag === 30 || e.subtreeFlags & 33554432) && (wd = !0);
			}
			function Oi() {
				var e = Ed;
				return Ed = null, e;
			}
			function ki(e, t, n, r, i) {
				return Dd = 0, Ai(e.child, t, n, r, i);
			}
			function Ai(e, t, n, r, i) {
				if (!ms) return !1;
				for (var a = !1; e !== null;) {
					if (e.tag === 5) {
						var o = e.stateNode;
						if (r !== null) {
							var s = uc(o);
							r.push(s), fc(s) && (a = !0);
						} else a || fc(uc(o)) && (a = !0);
						wd = !0, ac(o, Dd === 0 ? t : t + "_" + Dd, n), Dd++;
					} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || Ai(e.child, t, n, r, i) && (a = !0);
					e = e.sibling;
				}
				return a;
			}
			function ji(e, t) {
				if (ms) for (; e !== null;) e.tag === 5 ? oc(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || ji(e.child, t), e = e.sibling;
			}
			function Mi(e) {
				if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
					if ((e.tag !== 22 || e.memoizedState === null) && (Mi(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
						var t = e.memoizedProps;
						if (t.name == null || t.name === "auto") throw Error(r(544));
						var n = t.name;
						t = le(t.default, t.share), t !== "none" && (ki(e, n, t, null, !1) || ji(e.child, !1));
					}
					e = e.sibling;
				}
			}
			function Ni(e, t) {
				if (e.tag === 30) {
					var n = e.stateNode, r = e.memoizedProps, i = se(r, n), a = le(r.default, n.paired ? r.share : r.enter);
					a === "none" ? Mi(e) : ki(e, i, a, null, !1) ? (Mi(e), n.paired || t || Da(e, r.onEnter)) : ji(e.child, !1);
				} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Ni(e, t), e = e.sibling;
				else Mi(e);
			}
			function Pi(e) {
				if (Td !== null && Td.size !== 0) {
					var t = Td;
					if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
						if (e.tag !== 22 || e.memoizedState === null) {
							if (e.tag === 30 && e.flags & 18874368) {
								var n = e.memoizedProps, r = n.name;
								if (r != null && r !== "auto") {
									var i = t.get(r);
									if (i !== void 0) {
										var a = le(n.default, n.share);
										if (a !== "none" && (ki(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, Da(e, n.onShare)) : ji(e.child, !1)), t.delete(r), t.size === 0) break;
									}
								}
							}
							Pi(e);
						}
						e = e.sibling;
					}
				}
			}
			function Fi(e) {
				if (e.tag === 30) {
					var t = e.memoizedProps, n = se(t, e.stateNode), r = Td === null ? void 0 : Td.get(n), i = le(t.default, r === void 0 ? t.exit : t.share);
					i !== "none" && (ki(e, n, i, null, !1) ? r === void 0 ? Da(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, Td.delete(n), Da(e, t.onShare)) : ji(e.child, !1)), Td !== null && Pi(e);
				} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Fi(e), e = e.sibling;
				else Td !== null && Pi(e);
			}
			function k(e) {
				for (e = e.child; e !== null;) {
					if (e.tag === 30) {
						var t = e.memoizedProps, n = se(t, e.stateNode);
						t = le(t.default, t.update), e.flags &= -5, t !== "none" && ki(e, n, t, e.memoizedState = [], !1);
					} else e.subtreeFlags & 33554432 && k(e);
					e = e.sibling;
				}
			}
			function Ii(e) {
				if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
					if (e.tag !== 22 || e.memoizedState === null) {
						if (e.tag === 30 && e.flags & 18874368) {
							var t = e.stateNode;
							t.paired !== null && (t.paired = null, ji(e.child, !1));
						}
						Ii(e);
					}
					e = e.sibling;
				}
			}
			function Li(e) {
				if (e.tag === 30) e.stateNode.paired = null, ji(e.child, !1), Ii(e);
				else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Li(e), e = e.sibling;
				else Ii(e);
			}
			function Ri(e) {
				for (e = e.child; e !== null;) e.tag === 30 ? ji(e.child, !1) : e.subtreeFlags & 33554432 && Ri(e), e = e.sibling;
			}
			function zi(e, t, n, r, i, a, o) {
				if (!ms) return !1;
				for (var s = !1; t !== null;) {
					if (t.tag === 5) {
						var c = t.stateNode;
						if (a !== null && Dd < a.length) {
							var l = a[Dd], u = uc(c);
							(fc(l) || fc(u)) && (s = !0), !(e.flags & 4) && pc(l, u) && (e.flags |= 4), mc(l, u) && (e.flags |= 32);
						} else e.flags |= 32;
						e.flags & 4 && ac(c, Dd === 0 ? n : n + "_" + Dd, i), s && e.flags & 4 || (Ed === null && (Ed = []), Ed.push(c, Dd === 0 ? r : r + "_" + Dd, t.memoizedProps)), Dd++;
					} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : zi(e, t.child, n, r, i, a, o) && (s = !0));
					t = t.sibling;
				}
				return s;
			}
			function Bi(e, t) {
				for (e = e.child; e !== null;) {
					if (e.tag === 30) {
						var n = e.memoizedProps, r = e.stateNode, i = se(n, r), a = le(n.default, n.update);
						if (t) {
							r = r.clones;
							var o = r === null ? null : r.map(dc);
						} else o = e.memoizedState, e.memoizedState = null;
						r = e;
						var s = e.child;
						Dd = 0, i = zi(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || Da(e, n.onUpdate));
					} else e.subtreeFlags & 33554432 && Bi(e, t);
					e = e.sibling;
				}
			}
			function Vi(e, t, n) {
				for (rs(e.containerInfo), e = (n & 335544064) === n, Md = t, t = e ? 9270 : 1024; Md !== null;) {
					if (n = Md, e) {
						var r = n.deletions;
						if (r !== null) for (var i = 0; i < r.length; i++) e && Fi(r[i]);
					}
					if (n.alternate === null && n.flags & 2) e && Di(n), Hi(e);
					else {
						if (n.tag === 22) {
							if (r = n.alternate, n.memoizedState !== null) {
								r !== null && r.memoizedState === null && e && Fi(r), Hi(e);
								continue;
							}
							if (r !== null && r.memoizedState !== null) {
								e && Di(n), Hi(e);
								continue;
							}
						}
						r = n.child, (n.subtreeFlags & t) !== 0 && r !== null ? (r.return = n, Md = r) : (e && k(n), Hi(e));
					}
				}
				Td = null;
			}
			function Hi(e) {
				for (; Md !== null;) {
					var t = Md, n = e, i = t.alternate, a = t.flags;
					switch (t.tag) {
						case 0:
						case 11:
						case 15: break;
						case 1:
							if (a & 1024 && i !== null) {
								n = void 0, a = i.memoizedProps, i = i.memoizedState;
								var o = t.stateNode;
								try {
									var s = or(t.type, a);
									n = o.getSnapshotBeforeUpdate(s, i), o.__reactInternalSnapshotBeforeUpdate = n;
								} catch (e) {
									P(t, t.return, e);
								}
							}
							break;
						case 3:
							a & 1024 && ms && yc(t.stateNode.containerInfo);
							break;
						case 5:
						case 26:
						case 27:
						case 6:
						case 4:
						case 17: break;
						case 30:
							n && i !== null && (n = se(i.memoizedProps, i.stateNode), a = t.memoizedProps, a = le(a.default, a.update), a !== "none" && ki(i, n, a, i.memoizedState = [], !0));
							break;
						default: if (a & 1024) throw Error(r(163));
					}
					if (i = t.sibling, i !== null) {
						i.return = t.return, Md = i;
						break;
					}
					Md = t.return;
				}
			}
			function Ui(e, t, n) {
				var r = n.flags;
				switch (n.tag) {
					case 0:
					case 11:
					case 15:
						oa(e, n), r & 4 && oi(5, n);
						break;
					case 1:
						if (oa(e, n), r & 4) {
							if (e = n.stateNode, t === null) try {
								e.componentDidMount();
							} catch (e) {
								P(n, n.return, e);
							}
							else {
								var i = or(n.type, t.memoizedProps);
								t = t.memoizedState;
								try {
									e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
								} catch (e) {
									P(n, n.return, e);
								}
							}
						}
						r & 64 && ci(n), r & 512 && ui(n, n.return);
						break;
					case 3:
						if (oa(e, n), r & 64 && (r = n.updateQueue, r !== null)) {
							if (e = null, n.child !== null) switch (n.child.tag) {
								case 27:
								case 5:
									e = es(n.child.stateNode);
									break;
								case 1: e = n.child.stateNode;
							}
							try {
								D(r, e);
							} catch (e) {
								P(n, n.return, e);
							}
						}
						break;
					case 27: Dl && t === null && r & 4 && Ei(n);
					case 26:
					case 5:
						if (oa(e, n), t === null) {
							if (r & 4) vi(n);
							else if (r & 64) {
								e = n.type, t = n.memoizedProps, i = n.stateNode;
								try {
									el(i, e, t, n);
								} catch (e) {
									P(n, n.return, e);
								}
							}
						}
						r & 512 && ui(n, n.return);
						break;
					case 12:
						oa(e, n);
						break;
					case 31:
						oa(e, n), r & 4 && Xi(e, n);
						break;
					case 13:
						oa(e, n), r & 4 && Zi(e, n), r & 64 && (r = n.memoizedState, r !== null && (r = r.dehydrated, r !== null && (n = co.bind(null, n), Pc(r, n))));
						break;
					case 22:
						if (r = n.memoizedState !== null || Od, !r) {
							var a = t !== null && t.memoizedState !== null || J;
							t = Od, i = J, Od = r, (J = a) && !i ? (r = Dl ? 2 : 0, n.subtreeFlags & 8772 && (r |= 1), ca(e, n, r)) : oa(e, n), Od = t, J = i;
						}
						break;
					case 30:
						oa(e, n), r & 512 && ui(n, n.return);
						break;
					case 7: r & 512 && ui(n, n.return);
					default: oa(e, n);
				}
			}
			function Wi(e, t) {
				if (ms) for (e = e.child; e !== null;) Gi(e, t), e = e.sibling;
			}
			function Gi(e, t) {
				if (ms) switch (e.tag) {
					case 5:
					case 26:
						try {
							var n = e.stateNode;
							t ? tc(n) : rc(e.stateNode, e.memoizedProps);
						} catch (t) {
							P(e, e.return, t);
						}
						Ki(e, t);
						break;
					case 6:
						try {
							var r = e.stateNode;
							t ? nc(r) : ic(r, e.memoizedProps), Cd = !0;
						} catch (t) {
							P(e, e.return, t);
						}
						break;
					case 18:
						try {
							var i = e.stateNode;
							t ? cl(i) : ll(e.stateNode);
						} catch (t) {
							P(e, e.return, t);
						}
						break;
					case 22:
					case 23:
						e.memoizedState === null && Wi(e, t);
						break;
					default: Wi(e, t);
				}
			}
			function Ki(e, t) {
				if (ms && e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
					var n = e, r = t;
					if (ms) switch (n.tag) {
						case 4:
							Gi(n, r);
							break;
						case 22:
							n.memoizedState === null && Ki(n, r);
							break;
						default: Ki(n, r);
					}
					e = e.sibling;
				}
			}
			function qi(e) {
				var t = e.alternate;
				t !== null && (e.alternate = null, qi(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Cs(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
			}
			function Ji(e, t, n) {
				for (n = n.child; n !== null;) Yi(e, t, n), n = n.sibling;
			}
			function Yi(e, t, n) {
				if (eu && typeof eu.onCommitFiberUnmount == "function") try {
					eu.onCommitFiberUnmount($l, n);
				} catch {}
				switch (n.tag) {
					case 26: if (pl) {
						J || di(n, t), Ji(e, t, n), n.memoizedState ? vl(n.memoizedState) : n.stateNode && (J || xl(n.stateNode));
						break;
					}
					case 27: if (Dl) {
						J || di(n, t), hi(n);
						var r = Ld, i = Rd;
						Ml(n.type) && (Ld = n.stateNode, Rd = !1), Ji(e, t, n), Al(n.stateNode, n.type, n.memoizedProps), Ld = r, Rd = i;
						break;
					}
					case 5: J || di(n, t), hi(n);
					case 6:
						if (n.tag === 6 && hi(n), ms) {
							if (r = Ld, i = Rd, Ld = null, Ji(e, t, n), Ld = r, Rd = i, Ld !== null) {
								if (Rd) try {
									$s(Ld, n.stateNode), Cd = !0;
								} catch (e) {
									P(n, t, e);
								}
								else try {
									Qs(Ld, n.stateNode), Cd = !0;
								} catch (e) {
									P(n, t, e);
								}
							}
						} else Ji(e, t, n);
						break;
					case 18:
						ms && Ld !== null && (Rd ? sl(Ld, n.stateNode) : ol(Ld, n.stateNode));
						break;
					case 4:
						ms ? (r = Ld, i = Rd, Ld = n.stateNode.containerInfo, Rd = !0, Ji(e, t, n), Ld = r, Rd = i) : (hs && Ti(n.stateNode, n, Tc()), Ji(e, t, n));
						break;
					case 0:
					case 11:
					case 14:
					case 15:
						si(2, n, t), J || si(4, n, t), Ji(e, t, n);
						break;
					case 1:
						J || (di(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && li(n, t, r)), Ji(e, t, n);
						break;
					case 21:
						Ji(e, t, n);
						break;
					case 22:
						J = (r = J) || n.memoizedState !== null, Ji(e, t, n), J = r;
						break;
					case 30:
						di(n, t), Ji(e, t, n);
						break;
					case 7:
						J || di(n, t), Ji(e, t, n);
						break;
					default: Ji(e, t, n);
				}
			}
			function Xi(e, t) {
				if (gs && t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
					e = e.dehydrated;
					try {
						nl(e);
					} catch (e) {
						P(t, t.return, e);
					}
				}
			}
			function Zi(e, t) {
				if (gs && t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
					rl(e);
				} catch (e) {
					P(t, t.return, e);
				}
			}
			function Qi(e) {
				switch (e.tag) {
					case 31:
					case 13:
					case 19:
						var t = e.stateNode;
						return t === null && (t = e.stateNode = new jd()), t;
					case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new jd()), t;
					default: throw Error(r(435, e.tag));
				}
			}
			function $i(e, t) {
				var n = Qi(e);
				t.forEach(function(t) {
					if (!n.has(t)) {
						n.add(t);
						var r = lo.bind(null, e, t);
						t.then(r, r);
					}
				});
			}
			function ea(e, t, n) {
				var i = t.deletions;
				if (i !== null) for (var a = 0; a < i.length; a++) {
					var o = i[a], s = e, c = t;
					if (ms) {
						var l = c;
						e: for (; l !== null;) {
							switch (l.tag) {
								case 27: if (Dl) {
									if (Ml(l.type)) {
										Ld = l.stateNode, Rd = !1;
										break e;
									}
									break;
								}
								case 5:
									Ld = l.stateNode, Rd = !1;
									break e;
								case 3:
								case 4:
									Ld = l.stateNode.containerInfo, Rd = !0;
									break e;
							}
							l = l.return;
						}
						if (Ld === null) throw Error(r(160));
						Yi(s, c, o), Ld = null, Rd = !1;
					} else Yi(s, c, o);
					s = o.alternate, s !== null && (s.return = null), o.return = null;
				}
				if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) ta(t, e, n), t = t.sibling;
			}
			function ta(e, t, n) {
				var i = e.alternate, a = e.flags;
				switch (e.tag) {
					case 0:
					case 11:
					case 14:
					case 15:
						if (a & 4 && (i = e.updateQueue, i = i === null ? null : i.events, i !== null)) for (var o = 0; o < i.length; o++) {
							var s = i[o];
							s.ref.impl = s.nextImpl;
						}
						ea(t, e, n), na(e), a & 4 && (si(3, e, e.return), oi(3, e), si(5, e, e.return));
						break;
					case 1:
						ea(t, e, n), na(e), a & 512 && (J || i === null || di(i, i.return)), a & 64 && Od && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (a = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = a === null ? t : a.concat(t))));
						break;
					case 26: if (pl) {
						o = zd, ea(t, e, n), na(e), a & 512 && (J || i === null || di(i, i.return)), a & 4 && (n = i === null ? null : i.memoizedState, a = e.memoizedState, i === null ? a === null ? e.stateNode === null ? e.stateNode = Od ? Sl(e.type, e.memoizedProps, t.containerInfo, e) : yl(o, e.type, e.memoizedProps, e) : Od || bl(o, e.type, e.stateNode) : e.stateNode = _l(o, a, e.memoizedProps) : n === a ? a === null && e.stateNode !== null && yi(e, e.memoizedProps, i.memoizedProps) : (n === null ? (t = i.stateNode, t === null || J || xl(t)) : vl(n), a === null ? Od || bl(o, e.type, e.stateNode) : _l(o, a, e.memoizedProps)));
						break;
					}
					case 27: if (Dl) {
						ea(t, e, n), na(e), a & 512 && (J || i === null || di(i, i.return)), i !== null && a & 4 && yi(e, e.memoizedProps, i.memoizedProps);
						break;
					}
					case 5:
						if (o = kd, kd = !1, ea(t, e, n), kd = o, na(e), a & 512 && (J || i === null || di(i, i.return)), ms) {
							if (e.flags & 32) {
								t = e.stateNode;
								try {
									ec(t), Cd = !0;
								} catch (t) {
									P(e, e.return, t);
								}
							}
							a & 4 && e.stateNode != null && (t = e.memoizedProps, yi(e, t, i === null ? t : i.memoizedProps)), a & 1024 && (Ad = !0);
						} else hs && e.alternate !== null && (e.alternate.stateNode = e.stateNode);
						break;
					case 6:
						if (ea(t, e, n), na(e), a & 4 && ms) {
							if (e.stateNode === null) throw Error(r(162));
							t = e.memoizedProps, a = i === null ? t : i.memoizedProps, n = e.stateNode;
							try {
								qs(n, a, t), Cd = !0;
							} catch (t) {
								P(e, e.return, t);
							}
						}
						break;
					case 3:
						if (Cd = !1, pl ? (Cl(), o = zd, zd = hl(t.containerInfo), ea(t, e, n), zd = o) : ea(t, e, n), na(e), a & 4) {
							if (ms && gs && i !== null && i.memoizedState.isDehydrated) try {
								tl(t.containerInfo);
							} catch (t) {
								P(e, e.return, t);
							}
							if (hs) {
								a = t.containerInfo, t = t.pendingChildren;
								try {
									Oc(a, t), Cd = !0;
								} catch (t) {
									P(e, e.return, t);
								}
							}
						}
						Ad && (Ad = !1, ra(e)), Cd = !1;
						break;
					case 4:
						i = kd, kd = Od, o = fi(), pl ? (s = zd, zd = hl(e.stateNode.containerInfo), ea(t, e, n), na(e), zd = s) : (ea(t, e, n), na(e)), Cd && Pd && (Fd = !0), Cd = o, kd = i, a & 4 && hs && Ti(e.stateNode, e, e.stateNode.pendingChildren);
						break;
					case 12:
						ea(t, e, n), na(e);
						break;
					case 31:
						ea(t, e, n), na(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, $i(e, t)));
						break;
					case 13:
						ea(t, e, n), na(e), e.child.flags & 8192 && e.memoizedState !== null != (i !== null && i.memoizedState !== null) && (df = Kl()), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, $i(e, t)));
						break;
					case 22:
						o = e.memoizedState !== null, s = i !== null && i.memoizedState !== null;
						var c = Od, l = J, u = kd;
						Od = c || o, kd = u || o, J = l || s, ea(t, e, n), J = l, kd = u, Od = c, na(e), a & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || i === null || s || Od || J || (t = Dl ? 2 : 0, n = s || J, i = Od, s = J, Od = o || Od, J = n, sa(e, t), Od = i, J = s), ms && (o || !kd) && Wi(e, o)), a & 4 && (t = e.updateQueue, t !== null && (a = t.retryQueue, a !== null && (t.retryQueue = null, $i(e, a))));
						break;
					case 19:
						ea(t, e, n), na(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, $i(e, t)));
						break;
					case 30:
						a & 512 && (J || i === null || di(i, i.return)), a = fi(), o = Pd, s = (n & 335544064) === n, c = e.memoizedProps, Pd = s && le(c.default, c.update) !== "none", ea(t, e, n), na(e), s && i !== null && Cd && (e.flags |= 4), Pd = o, Cd = a;
						break;
					case 21: break;
					case 7: a & 512 && (J || i === null || di(i, i.return)), i && i.stateNode !== null && xc(e, i.stateNode);
					default: ea(t, e, n), na(e);
				}
			}
			function na(e) {
				var t = e.flags;
				if (t & 2) {
					try {
						for (var n, i = e.return; i !== null;) {
							if (bi(i)) {
								n = i;
								break;
							}
							i = i.return;
						}
						i = null;
						for (var a = e.return; a !== null;) {
							if (_i(a)) {
								var o = a.stateNode;
								i === null ? i = [o] : i.push(o);
							}
							if (gi(a)) break;
							a = a.return;
						}
						var s = i;
						if (ms) {
							if (n == null) throw Error(r(160));
							switch (n.tag) {
								case 27: if (Dl) {
									var c = n.stateNode;
									Ci(e, xi(e), c, s);
									break;
								}
								case 5:
									var l = n.stateNode;
									n.flags & 32 && (ec(l), n.flags &= -33), Ci(e, xi(e), l, s);
									break;
								case 3:
								case 4:
									var u = n.stateNode.containerInfo;
									Si(e, xi(e), u, s);
									break;
								default: throw Error(r(161));
							}
						} else wi(e, s);
					} catch (t) {
						P(e, e.return, t);
					}
					e.flags &= -3;
				}
				t & 4096 && (e.flags &= -4097);
			}
			function ra(e) {
				if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
					var t = e;
					ra(t), t.tag === 5 && t.flags & 1024 && Ps(t.stateNode), e = e.sibling;
				}
			}
			function ia(e, t) {
				if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) aa(t, e), t = t.sibling;
				else Bi(t, !1);
			}
			function aa(e, t) {
				var n = e.alternate;
				if (n === null) Ni(e, !1);
				else switch (e.tag) {
					case 3:
						if (Id = Nd = !1, Oi(), ia(t, e), !Nd && !Fd) {
							if (e = Ed, e !== null) for (var r = 0; r < e.length; r += 3) sc(e[r], e[r + 1], e[r + 2]);
							cc(t.containerInfo), Id = !0;
						}
						Ed = null;
						break;
					case 5:
						ia(t, e);
						break;
					case 4:
						r = Nd, Nd = !1, ia(t, e), Nd && (Fd = !0), Nd = r;
						break;
					case 22:
						e.memoizedState === null && (n.memoizedState === null ? ia(t, e) : Ni(e, !1));
						break;
					case 30:
						r = Nd;
						var i = Oi();
						Nd = !1, ia(t, e), Nd && (e.flags |= 4);
						var a = e.memoizedProps, o = e.stateNode;
						t = se(a, o), o = se(n.memoizedProps, o);
						var s = le(a.default, a.update);
						s === "none" ? n = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, Dd = 0, n = zi(e, n, t, o, s, a, !0), Dd !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && n ? (Da(e, e.memoizedProps.onUpdate), Ed = i) : i !== null && (i.push.apply(i, Ed), Ed = i), Nd = e.flags & 32 ? !0 : r;
						break;
					default: ia(t, e);
				}
			}
			function oa(e, t) {
				if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) Ui(e, t.alternate, t), t = t.sibling;
			}
			function sa(e, t) {
				for (e = e.child; e !== null;) {
					var n = e, r = t;
					switch (n.tag) {
						case 0:
						case 11:
						case 14:
						case 15:
							si(4, n, n.return), sa(n, r);
							break;
						case 1:
							di(n, n.return);
							var i = n.stateNode;
							typeof i.componentWillUnmount == "function" && li(n, n.return, i), sa(n, r);
							break;
						case 27: Dl && r & 2 && Al(n.stateNode, n.type, n.memoizedProps);
						case 5:
							di(n, n.return), n.tag !== 5 && n.tag !== 27 || hi(n), sa(n, r);
							break;
						case 6:
							hi(n);
							break;
						case 26:
							di(n, n.return), pl && (i = n.stateNode, n.memoizedState !== null || i === null || J || xl(i)), sa(n, r);
							break;
						case 22:
							n.memoizedState === null && sa(n, r);
							break;
						case 30:
							di(n, n.return), sa(n, r);
							break;
						case 7: di(n, n.return);
						default: sa(n, r);
					}
					e = e.sibling;
				}
			}
			function ca(e, t, n) {
				for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
					var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
					switch (a.tag) {
						case 0:
						case 11:
						case 15:
							ca(i, a, n), oi(4, a);
							break;
						case 1:
							if (ca(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
								i.componentDidMount();
							} catch (e) {
								P(r, r.return, e);
							}
							if (r = a, i = r.updateQueue, i !== null) {
								var c = r.stateNode;
								try {
									var l = i.shared.hiddenCallbacks;
									if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) kt(l[i], c);
								} catch (e) {
									P(r, r.return, e);
								}
							}
							s && o & 64 && ci(a), ui(a, a.return);
							break;
						case 27: Dl && n & 2 && Ei(a);
						case 5:
							a.tag !== 5 && a.tag !== 27 || mi(a), ca(i, a, n), s && r === null && o & 4 && vi(a), ui(a, a.return);
							break;
						case 6:
							mi(a);
							break;
						case 26:
							pl && (c = a.stateNode, a.memoizedState !== null || c === null || Od || bl(hl(c.ownerDocument), a.type, c)), ca(i, a, n), s && r === null && o & 4 && vi(a), ui(a, a.return);
							break;
						case 12:
							ca(i, a, n);
							break;
						case 31:
							ca(i, a, n), s && o & 4 && Xi(i, a);
							break;
						case 13:
							ca(i, a, n), s && o & 4 && Zi(i, a);
							break;
						case 22:
							a.memoizedState === null && ca(i, a, n), ui(a, a.return);
							break;
						case 30:
							ca(i, a, n), ui(a, a.return);
							break;
						case 7: ui(a, a.return);
						default: ca(i, a, n);
					}
					t = t.sibling;
				}
			}
			function la(e, t) {
				var n = null;
				e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Be(n));
			}
			function ua(e, t) {
				e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Be(e));
			}
			function da(e, t, n, r) {
				var i = (n & 335544064) === n;
				if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) fa(e, t, n, r), t = t.sibling;
				else i && Ri(t);
			}
			function fa(e, t, n, r) {
				var i = (n & 335544064) === n;
				i && t.alternate === null && t.return !== null && t.return.alternate !== null && Li(t);
				var a = t.flags;
				switch (t.tag) {
					case 0:
					case 11:
					case 15:
						da(e, t, n, r), a & 2048 && oi(9, t);
						break;
					case 1:
						da(e, t, n, r);
						break;
					case 3:
						da(e, t, n, r), i && ms && Id && lc(e.containerInfo), a & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Be(e)));
						break;
					case 12:
						if (a & 2048) {
							da(e, t, n, r), e = t.stateNode;
							try {
								var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
								typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0);
							} catch (e) {
								P(t, t.return, e);
							}
						} else da(e, t, n, r);
						break;
					case 31:
					case 13:
						da(e, t, n, r);
						break;
					case 23: break;
					case 22:
						o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && Li(t), o._visibility & 2 ? da(e, t, n, r) : (o._visibility |= 2, pa(e, t, n, r, !!(t.subtreeFlags & 10256) || !1))) : (i && s !== null && s.memoizedState === null && Li(s), o._visibility & 2 ? da(e, t, n, r) : A(e, t)), a & 2048 && la(s, t);
						break;
					case 24:
						da(e, t, n, r), a & 2048 && ua(t.alternate, t);
						break;
					case 30:
						i && (i = t.alternate, i !== null && (ji(i.child, !0), ji(t.child, !0))), da(e, t, n, r);
						break;
					default: da(e, t, n, r);
				}
			}
			function pa(e, t, n, r, i) {
				for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
					var a = e, o = t, s = n, c = r, l = o.flags;
					switch (o.tag) {
						case 0:
						case 11:
						case 15:
							pa(a, o, s, c, i), oi(8, o);
							break;
						case 23: break;
						case 22:
							var u = o.stateNode;
							o.memoizedState === null ? (u._visibility |= 2, pa(a, o, s, c, i)) : u._visibility & 2 ? pa(a, o, s, c, i) : A(a, o), i && l & 2048 && la(o.alternate, o);
							break;
						case 24:
							pa(a, o, s, c, i), i && l & 2048 && ua(o.alternate, o);
							break;
						default: pa(a, o, s, c, i);
					}
					t = t.sibling;
				}
			}
			function A(e, t) {
				if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
					var n = e, r = t, i = r.flags;
					switch (r.tag) {
						case 22:
							A(n, r), i & 2048 && la(r.alternate, r);
							break;
						case 24:
							A(n, r), i & 2048 && ua(r.alternate, r);
							break;
						default: A(n, r);
					}
					t = t.sibling;
				}
			}
			function j(e, t, n) {
				if (e.subtreeFlags & Bd) for (e = e.child; e !== null;) ma(e, t, n), e = e.sibling;
			}
			function ma(e, t, n) {
				switch (e.tag) {
					case 26:
						if (j(e, t, n), e.flags & Bd) {
							if (e.memoizedState !== null) El(n, zd, e.memoizedState, e.memoizedProps);
							else {
								var r = e.stateNode, i = e.type;
								e = e.memoizedProps, ((t & 335544128) === t || Es(i, e)) && ks(n, r, i, e);
							}
						}
						break;
					case 5:
						j(e, t, n), e.flags & Bd && (r = e.stateNode, i = e.type, e = e.memoizedProps, ((t & 335544128) === t || Es(i, e)) && ks(n, r, i, e));
						break;
					case 3:
					case 4:
						pl ? (r = zd, zd = hl(e.stateNode.containerInfo), j(e, t, n), zd = r) : j(e, t, n);
						break;
					case 22:
						e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Bd, Bd = 16777216, j(e, t, n), Bd = r) : j(e, t, n));
						break;
					case 30:
						(e.flags & Bd) !== 0 && (r = e.memoizedProps.name, r != null && r !== "auto" && (i = e.stateNode, i.paired = null, Td === null && (Td = /* @__PURE__ */ new Map()), Td.set(r, i))), j(e, t, n);
						break;
					default: j(e, t, n);
				}
			}
			function ha(e) {
				var t = e.alternate;
				if (t !== null && (e = t.child, e !== null)) {
					t.child = null;
					do
						t = e.sibling, e.sibling = null, e = t;
					while (e !== null);
				}
			}
			function ga(e) {
				var t = e.deletions;
				if (e.flags & 16) {
					if (t !== null) for (var n = 0; n < t.length; n++) {
						var r = t[n];
						Md = r, ya(r, e);
					}
					ha(e);
				}
				if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) _a(e), e = e.sibling;
			}
			function _a(e) {
				switch (e.tag) {
					case 0:
					case 11:
					case 15:
						ga(e), e.flags & 2048 && si(9, e, e.return);
						break;
					case 3:
					case 12:
						ga(e);
						break;
					case 22:
						var t = e.stateNode;
						e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, va(e)) : ga(e);
						break;
					default: ga(e);
				}
			}
			function va(e) {
				var t = e.deletions;
				if (e.flags & 16) {
					if (t !== null) for (var n = 0; n < t.length; n++) {
						var r = t[n];
						Md = r, ya(r, e);
					}
					ha(e);
				}
				for (e = e.child; e !== null;) {
					switch (t = e, t.tag) {
						case 0:
						case 11:
						case 15:
							si(8, t, t.return), va(t);
							break;
						case 22:
							n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, va(t));
							break;
						default: va(t);
					}
					e = e.sibling;
				}
			}
			function ya(e, t) {
				for (; Md !== null;) {
					var n = Md;
					switch (n.tag) {
						case 0:
						case 11:
						case 15:
							si(8, n, t);
							break;
						case 23:
						case 22:
							if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
								var r = n.memoizedState.cachePool.pool;
								r != null && r.refCount++;
							}
							break;
						case 24: Be(n.memoizedState.cache);
					}
					if (r = n.child, r !== null) r.return = n, Md = r;
					else for (n = e; Md !== null;) {
						r = Md;
						var i = r.sibling, a = r.return;
						if (qi(r), r === n) {
							Md = null;
							break;
						}
						if (i !== null) {
							i.return = a, Md = i;
							break;
						}
						Md = a;
					}
				}
			}
			function ba(e) {
				var t = _s(e);
				if (t != null) {
					if (typeof t.memoizedProps["data-testname"] != "string") throw Error(r(364));
					return t;
				}
				if (e = Rs(e), e === null) throw Error(r(362));
				return e.stateNode.current;
			}
			function xa(e, t) {
				var n = e.tag;
				switch (t.$$typeof) {
					case Hd:
						if (e.type === t.value) return !0;
						break;
					case Ud:
						e: {
							for (t = t.value, e = [e, 0], n = 0; n < e.length;) {
								var i = e[n++], a = i.tag, o = e[n++], s = t[o];
								if (a !== 5 && a !== 26 && a !== 27 || !Vs(i)) {
									for (; s != null && xa(i, s);) o++, s = t[o];
									if (o === t.length) {
										t = !0;
										break e;
									}
									for (i = i.child; i !== null;) e.push(i, o), i = i.sibling;
								}
							}
							t = !1;
						}
						return t;
					case Wd:
						if ((n === 5 || n === 26 || n === 27) && Hs(e.stateNode, t.value)) return !0;
						break;
					case Kd:
						if ((n === 5 || n === 6 || n === 26 || n === 27) && (e = Bs(e), e !== null && 0 <= e.indexOf(t.value))) return !0;
						break;
					case Gd:
						if ((n === 5 || n === 26 || n === 27) && (e = e.memoizedProps["data-testname"], typeof e == "string" && e.toLowerCase() === t.value.toLowerCase())) return !0;
						break;
					default: throw Error(r(365));
				}
				return !1;
			}
			function Sa(e) {
				switch (e.$$typeof) {
					case Hd: return "<" + (u(e.value) || "Unknown") + ">";
					case Ud: return ":has(" + (Sa(e) || "") + ")";
					case Wd: return "[role=\"" + e.value + "\"]";
					case Kd: return "\"" + e.value + "\"";
					case Gd: return "[data-testname=\"" + e.value + "\"]";
					default: throw Error(r(365));
				}
			}
			function Ca(e, t) {
				var n = [];
				e = [e, 0];
				for (var r = 0; r < e.length;) {
					var i = e[r++], a = i.tag, o = e[r++], s = t[o];
					if (a !== 5 && a !== 26 && a !== 27 || !Vs(i)) {
						for (; s != null && xa(i, s);) o++, s = t[o];
						if (o === t.length) n.push(i);
						else for (i = i.child; i !== null;) e.push(i, o), i = i.sibling;
					}
				}
				return n;
			}
			function wa(e, t) {
				if (!Ls) throw Error(r(363));
				e = ba(e), e = Ca(e, t), t = [], e = Array.from(e);
				for (var n = 0; n < e.length;) {
					var i = e[n++], a = i.tag;
					if (a === 5 || a === 26 || a === 27) Vs(i) || t.push(i.stateNode);
					else for (i = i.child; i !== null;) e.push(i), i = i.sibling;
				}
				return t;
			}
			function Ta() {
				return Y & 2 && Z !== 0 ? Z & -Z : R.T === null ? xs() : Qe();
			}
			function Ea() {
				if (of === 0) {
					if (!(Z & 536870912) || B) {
						var e = Bl;
						Bl <<= 1, !(Bl & 3932160) && (Bl = 262144), of = e;
					} else of = 536870912;
				}
				return e = W.current, e !== null && (e.flags |= 32), of;
			}
			function Da(e, t) {
				if (t != null) {
					var n = e.stateNode, r = n.ref;
					r === null && (r = n.ref = vc(se(e.memoizedProps, n))), wf === null && (wf = []), wf.push(t.bind(null, r));
				}
			}
			function Oa(e, t, n) {
				(e === Yd && (Q === 2 || Q === 9) || e.cancelPendingCommit !== null) && (Na(e, 0), M(e, Z, of, !1)), te(e, n), Y & 2 && e === Yd || (e === Yd && (!(Y & 2) && (rf |= n), tf === 4 && M(e, Z, of, !1)), We(e));
			}
			function ka(e, t, n) {
				if (Y & 6) throw Error(r(327));
				var i = !n && !(t & 127) && (t & e.expiredLanes) === 0 || _(e, t), a = i ? Va(e, t) : za(e, t, !0), o = i;
				do {
					if (a === 0) {
						Qd && !i && M(e, t, 0, !1);
						break;
					}
					if (n = e.current.alternate, o && !ja(n)) a = za(e, t, !1), o = !1;
					else {
						if (a === 2) {
							if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
							else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
							if (s !== 0) {
								t = s;
								e: {
									var c = e;
									a = cf;
									var l = gs && c.current.memoizedState.isDehydrated;
									if (l && (Na(c, s).flags |= 256), s = za(c, s, !1), s !== 2 && s !== 6) {
										if ($d && !l) {
											c.errorRecoveryDisabledLanes |= o, rf |= o, a = 4;
											break e;
										}
										o = lf, lf = a, o !== null && (lf === null ? lf = o : lf.push.apply(lf, o));
									}
									a = s;
								}
								if (o = !1, a !== 2) continue;
							}
						}
						if (a === 1) {
							Na(e, 0), M(e, t, 0, !0);
							break;
						}
						e: {
							switch (i = e, o = a, o) {
								case 0:
								case 1: throw Error(r(345));
								case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
								case 6:
									M(i, t, of, !Zd);
									break e;
								case 2:
									lf = null;
									break;
								case 3:
								case 5: break;
								default: throw Error(r(329));
							}
							if ((t & 62914560) === t && (a = df + 300 - Kl(), 10 < a)) {
								if (M(i, t, of, !Zd), g(i, 0, !0) !== 0) break e;
								yf = t, i.timeoutHandle = us(Aa.bind(null, i, n, lf, mf, uf, t, of, rf, sf, Zd, o, "Throttled", -0, 0), a);
								break e;
							}
							Aa(i, n, lf, mf, uf, t, of, rf, sf, Zd, o, null, -0, 0);
						}
						break;
					}
				} while (1);
				We(e);
			}
			function Aa(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
				e.timeoutHandle = fs;
				var m = t.subtreeFlags, h = (a & 335544064) === a;
				d = null, (h || m & 8192 || (m & 16785408) == 16785408) && (d = Os(), Td = null, ma(t, a, d), h && As(d, e.containerInfo), m = (a & 62914560) === a ? df - Kl() : (a & 4194048) === a ? ff - Kl() : 0, m = js(d, m), m !== null) ? (yf = a, e.cancelPendingCommit = m(Ja.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), M(e, a, o, !l)) : Ja(e, t, a, n, r, i, o, s, c, l, u, d);
			}
			function ja(e) {
				for (var t = e;;) {
					var n = t.tag;
					if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
						var i = n[r], a = i.getSnapshot;
						i = i.value;
						try {
							if (!nu(a(), i)) return !1;
						} catch {
							return !1;
						}
					}
					if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
					else {
						if (t === e) break;
						for (; t.sibling === null;) {
							if (t.return === null || t.return === e) return !0;
							t = t.return;
						}
						t.sibling.return = t.return, t = t.sibling;
					}
				}
				return !0;
			}
			function M(e, t, n, r) {
				t = v(e, t), t &= ~af, t &= ~rf, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
				for (var i = t; 0 < i;) {
					var a = 31 - Il(i), o = 1 << a;
					r[a] = -1, i &= ~o;
				}
				n !== 0 && x(e, n, t);
			}
			function Ma() {
				return Y & 6 ? !0 : (Ge(0, !1), !1);
			}
			function N() {
				if (X !== null) {
					if (Q === 0) var e = X.return;
					else e = X, Ou = Du = null, Yt(e), Zu = null, Qu = 0, e = X;
					for (; e !== null;) ai(e.alternate, e), e = e.return;
					X = null;
				}
			}
			function Na(e, t) {
				var n = e.timeoutHandle;
				return n !== fs && (e.timeoutHandle = fs, ds(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), yf = 0, N(), Yd = e, X = n = mo(e.current, null), Z = t, Q = 0, Xd = null, Zd = !1, Qd = _(e, t), $d = !1, sf = of = af = rf = nf = tf = 0, lf = cf = null, uf = !1, ef = v(e, t), ht(), n;
			}
			function Pa(e, t) {
				K = null, R.H = hd, t === Ku || t === Ju ? (t = lt(), Q = 3) : t === qu ? (t = lt(), Q = 4) : Q = t === bd ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, Xd = t, X === null && (tf = 1, sr(e, he(t, e.current)));
			}
			function Fa() {
				var e = W.current;
				return e === null ? !0 : (Z & 4194048) === Z ? G === null : (Z & 62914560) === Z || Z & 536870912 ? e === G : !1;
			}
			function Ia() {
				var e = R.H;
				return R.H = hd, e === null ? hd : e;
			}
			function La() {
				var e = R.A;
				return R.A = Vd, e;
			}
			function Ra() {
				tf = 4, Zd || (Z & 4194048) !== Z && W.current !== null || (Qd = !0), !(nf & 0x7ffffff) && !(rf & 0x7ffffff) || Yd === null || M(Yd, Z, of, !1);
			}
			function za(e, t, n) {
				var r = Y;
				Y |= 2;
				var i = Ia(), a = La();
				(Yd !== e || Z !== t) && (mf = null, Na(e, t)), t = !1;
				var o = tf;
				e: do
					try {
						if (Q !== 0 && X !== null) {
							var s = X, c = Xd;
							switch (Q) {
								case 8:
									N(), o = 6;
									break e;
								case 3:
								case 2:
								case 9:
								case 6:
									W.current === null && (t = !0);
									var l = Q;
									if (Q = 0, Xd = null, Ga(e, s, c, l), n && Qd) {
										o = 0;
										break e;
									}
									break;
								default: l = Q, Q = 0, Xd = null, Ga(e, s, c, l);
							}
						}
						Ba(), o = tf;
						break;
					} catch (t) {
						Pa(e, t);
					}
				while (1);
				return t && e.shellSuspendCounter++, Ou = Du = null, Y = r, R.H = i, R.A = a, X === null && (Yd = null, Z = 0, ht()), o;
			}
			function Ba() {
				for (; X !== null;) Ua(X);
			}
			function Va(e, t) {
				var n = Y;
				Y |= 2;
				var i = Ia(), a = La();
				Yd !== e || Z !== t ? (mf = null, pf = Kl() + 500, Na(e, t)) : Qd = _(e, t);
				e: do
					try {
						if (Q !== 0 && X !== null) {
							t = X;
							var o = Xd;
							t: switch (Q) {
								case 1:
									Q = 0, Xd = null, Ga(e, t, o, 1);
									break;
								case 2:
								case 9:
									if (ot(o)) {
										Q = 0, Xd = null, Wa(t);
										break;
									}
									t = function() {
										Q !== 2 && Q !== 9 || Yd !== e || (Q = 7), We(e);
									}, o.then(t, t);
									break e;
								case 3:
									Q = 7;
									break e;
								case 4:
									Q = 5;
									break e;
								case 7:
									ot(o) ? (Q = 0, Xd = null, Wa(t)) : (Q = 0, Xd = null, Ga(e, t, o, 7));
									break;
								case 5:
									var s = null;
									switch (X.tag) {
										case 26: s = X.memoizedState;
										case 5:
										case 27:
											var c = X, l = c.type, u = c.pendingProps;
											if (s ? Tl(s) : Ds(c.stateNode, l, u)) {
												Q = 0, Xd = null;
												var d = c.sibling;
												if (d !== null) X = d;
												else {
													var f = c.return;
													f === null ? X = null : (X = f, Ka(f));
												}
												break t;
											}
									}
									Q = 0, Xd = null, Ga(e, t, o, 5);
									break;
								case 6:
									Q = 0, Xd = null, Ga(e, t, o, 6);
									break;
								case 8:
									N(), tf = 6;
									break e;
								default: throw Error(r(462));
							}
						}
						Ha();
						break;
					} catch (t) {
						Pa(e, t);
					}
				while (1);
				return Ou = Du = null, R.H = i, R.A = a, Y = n, X === null ? (Yd = null, Z = 0, ht(), tf) : 0;
			}
			function Ha() {
				for (; X !== null && !Wl();) Ua(X);
			}
			function Ua(e) {
				var t = Wr(e.alternate, e, ef);
				e.memoizedProps = e.pendingProps, t === null ? Ka(e) : X = t;
			}
			function Wa(e) {
				var t = e, n = t.alternate;
				switch (t.tag) {
					case 15:
					case 0:
						t = Tr(n, t, t.pendingProps, t.type, void 0, Z);
						break;
					case 11:
						t = Tr(n, t, t.pendingProps, t.type.render, t.ref, Z);
						break;
					case 5:
						Yt(t);
						var r = t;
						gs && r === xu && (B ? (Te(r), r.tag === 5 && r.stateNode != null && (Su = r.stateNode)) : (Te(r), B = !0));
					default: ai(n, t), t = X = ho(t, ef), t = Wr(n, t, ef);
				}
				e.memoizedProps = e.pendingProps, t === null ? Ka(e) : X = t;
			}
			function Ga(e, t, n, r) {
				Ou = Du = null, Yt(t), Zu = null, Qu = 0;
				var i = t.return;
				try {
					if (fr(e, i, t, n, Z)) {
						tf = 1, sr(e, he(n, e.current)), X = null;
						return;
					}
				} catch (t) {
					if (i !== null) throw X = i, t;
					tf = 1, sr(e, he(n, e.current)), X = null;
					return;
				}
				t.flags & 32768 ? (B || r === 1 ? e = !0 : Qd || Z & 536870912 ? e = !1 : (Zd = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = W.current, r !== null && r.tag === 13 && (r.flags |= 16384))), qa(t, e)) : Ka(t);
			}
			function Ka(e) {
				var t = e;
				do {
					if (t.flags & 32768) {
						qa(t, Zd);
						return;
					}
					e = t.return;
					var n = ri(t.alternate, t, ef);
					if (n !== null) {
						X = n;
						return;
					}
					if (t = t.sibling, t !== null) {
						X = t;
						return;
					}
					X = t = e;
				} while (t !== null);
				tf === 0 && (tf = 5);
			}
			function qa(e, t) {
				do {
					var n = ii(e.alternate, e);
					if (n !== null) {
						n.flags &= 32767, X = n;
						return;
					}
					if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
						X = e;
						return;
					}
					X = e = n;
				} while (e !== null);
				tf = 6, X = null;
			}
			function Ja(e, t, n, i, a, o, s, c, l, u, d, f) {
				e.cancelPendingCommit = null;
				do
					no();
				while (gf !== 0);
				if (Y & 6) throw Error(r(327));
				if (t !== null) {
					if (t === e.current) throw Error(r(177));
					e === Yd && (X = Yd = null, Z = 0), vf = t, _f = e, yf = n, xf = a, Sf = i, Ya(e, t, n, s, c, l, f);
				}
			}
			function Ya(e, t, n, r, i, a, o) {
				var s = t.lanes | t.childLanes;
				if (bf = s, s |= rd, ne(e, n, s, r, i, a), wf = null, (n & 335544064) === n ? (Tf = He(e), r = 10262) : (Tf = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, uo(Yl, function() {
					return ro(), null;
				})) : (e.callbackNode = null, e.callbackPriority = 0), wd = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
					r = R.T, R.T = null, i = bs(), ys(2), a = Y, Y |= 4;
					try {
						Vi(e, t, n);
					} finally {
						Y = a, ys(i), R.T = r;
					}
				}
				gf = 1, wd ? Cf = hc(o, e.containerInfo, Tf, Qa, $a, Za, eo, ro, Xa, null, null) : (Qa(), $a(), eo());
			}
			function Xa(e) {
				gf !== 0 && (0, _f.onRecoverableError)(e, { componentStack: null });
			}
			function Za() {
				gf === 3 && (gf = 0, aa(vf, _f), gf = 4);
			}
			function Qa() {
				if (gf === 1) {
					gf = 0;
					var e = _f, t = vf, n = yf, r = !!(t.flags & 13878);
					if (t.subtreeFlags & 13878 || r) {
						r = R.T, R.T = null;
						var i = bs();
						ys(2);
						var a = Y;
						Y |= 4;
						try {
							Pd = Fd = !1, ta(t, e, n), is(e.containerInfo);
						} finally {
							Y = a, ys(i), R.T = r;
						}
					}
					e.current = t, gf = 2;
				}
			}
			function $a() {
				if (gf === 2) {
					gf = 0;
					var e = _f, t = vf, n = !!(t.flags & 8772);
					if (t.subtreeFlags & 8772 || n) {
						n = R.T, R.T = null;
						var r = bs();
						ys(2);
						var i = Y;
						Y |= 4;
						try {
							Ui(e, t.alternate, t);
						} finally {
							Y = i, ys(r), R.T = n;
						}
					}
					gf = 3;
				}
			}
			function eo() {
				if (gf === 4 || gf === 3) {
					gf = 0;
					var e = Cf;
					Cf = null, Gl();
					var t = _f, n = vf, r = yf, i = Sf, a = (r & 335544064) === r ? 10262 : 10256;
					if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? gf = 5 : (gf = 0, vf = _f = null, to(t, t.pendingLanes)), a = t.pendingLanes, a === 0 && (hf = null), ae(r), n = n.stateNode, eu && typeof eu.onCommitFiberRoot == "function") try {
						eu.onCommitFiberRoot($l, n, void 0, (n.current.flags & 128) == 128);
					} catch {}
					if (i !== null) {
						n = R.T, a = bs(), ys(2), R.T = null;
						try {
							for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
								var c = i[s];
								o(c.value, { componentStack: c.stack });
							}
						} finally {
							R.T = n, ys(a);
						}
					}
					if (i = wf, o = Tf, Tf = null, i !== null && (wf = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) n = (0, i[c])(o), n !== void 0 && _c(e, n);
					yf & 3 && no(), We(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === Df ? Ef++ : (Ef = 0, Df = t) : (Ef = 0, Df = null), gs && al(), Ge(0, !1);
				}
			}
			function to(e, t) {
				(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Be(t)));
			}
			function no() {
				return Cf !== null && (gc(Cf), Cf = null), Qa(), $a(), eo(), ro();
			}
			function ro() {
				if (gf !== 5) return !1;
				var e = _f, t = bf;
				bf = 0;
				var n = ae(yf), i = 32 > n ? 32 : n;
				n = R.T;
				var a = bs();
				try {
					ys(i), R.T = null, i = xf, xf = null;
					var o = _f, s = yf;
					if (gf = 0, vf = _f = null, yf = 0, Y & 6) throw Error(r(331));
					var c = Y;
					if (Y |= 4, _a(o.current), fa(o, o.current, s, i), Y = c, Ge(0, !1), eu && typeof eu.onPostCommitFiberRoot == "function") try {
						eu.onPostCommitFiberRoot($l, o);
					} catch {}
					return !0;
				} finally {
					ys(a), R.T = n, to(e, t);
				}
			}
			function io(e, t, n) {
				t = he(n, t), t = lr(e.stateNode, t, 2), e = wt(e, t, 2), e !== null && (te(e, 2), We(e));
			}
			function P(e, t, n) {
				if (e.tag === 3) io(e, e, n);
				else for (; t !== null;) {
					if (t.tag === 3) {
						io(t, e, n);
						break;
					}
					if (t.tag === 1) {
						var r = t.stateNode;
						if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (hf === null || !hf.has(r))) {
							e = he(n, e), n = ur(2), r = wt(t, n, 2), r !== null && (dr(n, r, t, e), te(r, 2), We(r));
							break;
						}
					}
					t = t.return;
				}
			}
			function ao(e, t, n) {
				var r = e.pingCache;
				if (r === null) {
					r = e.pingCache = new Jd();
					var i = /* @__PURE__ */ new Set();
					r.set(t, i);
				} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
				i.has(n) || ($d = !0, i.add(n), e = oo.bind(null, e, t, n), t.then(e, e));
			}
			function oo(e, t, n) {
				var r = e.pingCache;
				r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Yd === e && (Z & n) === n && ((tf === 4 || tf === 3 && (Z & 62914560) === Z && 300 > Kl() - df) && !(Y & 2) ? Na(e, 0) : af |= n, sf === Z && (sf = 0)), We(e);
			}
			function so(e, t) {
				t === 0 && (t = b()), e = vt(e, t), e !== null && (te(e, t), We(e));
			}
			function co(e) {
				var t = e.memoizedState, n = 0;
				t !== null && (n = t.retryLane), so(e, n);
			}
			function lo(e, t) {
				var n = 0;
				switch (e.tag) {
					case 31:
					case 13:
						var i = e.stateNode, a = e.memoizedState;
						a !== null && (n = a.retryLane);
						break;
					case 19:
						i = e.stateNode;
						break;
					case 22:
						i = e.stateNode._retryCache;
						break;
					default: throw Error(r(314));
				}
				i !== null && i.delete(t), so(e, n);
			}
			function uo(e, t) {
				return Hl(e, t);
			}
			function fo(e, t, n, r) {
				this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
			}
			function po(e) {
				return e = e.prototype, !(!e || !e.isReactComponent);
			}
			function mo(e, n) {
				var r = e.alternate;
				return r === null ? (r = t(e.tag, n, e.key, e.mode), r.elementType = e.elementType, r.type = e.type, r.stateNode = e.stateNode, r.alternate = e, e.alternate = r) : (r.pendingProps = n, r.type = e.type, r.flags = 0, r.subtreeFlags = 0, r.deletions = null), r.flags = e.flags & 0x47f00000, r.childLanes = e.childLanes, r.lanes = e.lanes, r.child = e.child, r.memoizedProps = e.memoizedProps, r.memoizedState = e.memoizedState, r.updateQueue = e.updateQueue, n = e.dependencies, r.dependencies = n === null ? null : {
					lanes: n.lanes,
					firstContext: n.firstContext
				}, r.sibling = e.sibling, r.index = e.index, r.ref = e.ref, r.refCleanup = e.refCleanup, r;
			}
			function ho(e, t) {
				e.flags &= 0x47f00002;
				var n = e.alternate;
				return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
					lanes: t.lanes,
					firstContext: t.firstContext
				}), e;
			}
			function go(e, n, i, a, o, s) {
				var c = 0;
				if (a = e, typeof a == "function") po(a) && (c = 1);
				else if (typeof a == "string") c = pl && Dl ? ml(e, i, _u.current) ? 26 : jl(e) ? 27 : 5 : pl ? ml(e, i, _u.current) ? 26 : 5 : Dl && jl(e) ? 27 : 5;
				else e: switch (a) {
					case Wo: return e = t(31, i, n, o), e.elementType = Wo, e.lanes = s, e;
					case Po: return _o(i.children, o, s, n);
					case Fo:
						c = 8, o |= 24;
						break;
					case Io: return e = t(12, i, n, o | 2), e.elementType = Io, e.lanes = s, e;
					case Bo: return e = t(13, i, n, o), e.elementType = Bo, e.lanes = s, e;
					case Vo: return e = t(19, i, n, o), e.elementType = Vo, e.lanes = s, e;
					case Go:
					case qo: return e = o | 32, e = t(30, i, n, e), e.elementType = qo, e.lanes = s, e.stateNode = {
						autoName: null,
						paired: null,
						clones: null,
						ref: null
					}, e;
					default:
						if (typeof a == "object" && a) switch (a.$$typeof) {
							case Ro:
								c = 10;
								break e;
							case Lo:
								c = 9;
								break e;
							case zo:
								c = 11;
								break e;
							case Ho:
								c = 14;
								break e;
							case Uo:
								c = 16, a = null;
								break e;
						}
						c = 29, i = Error(r(130, e === null ? "null" : typeof e, "")), a = null;
				}
				return n = t(c, i, n, o), n.elementType = e, n.type = a, n.lanes = s, n;
			}
			function _o(e, n, r, i) {
				return e = t(7, e, i, n), e.lanes = r, e;
			}
			function vo(e, n, r) {
				return e = t(6, e, null, n), e.lanes = r, e;
			}
			function yo(e) {
				var n = t(18, null, null, 0);
				return n.stateNode = e, n;
			}
			function bo(e, n, r) {
				return n = t(4, e.children === null ? [] : e.children, e.key, n), n.lanes = r, n.stateNode = {
					containerInfo: e.containerInfo,
					pendingChildren: null,
					implementation: e.implementation
				}, n;
			}
			function xo(e, t, n, r, i, a, o, s, c) {
				this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = fs, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ee(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ee(0), this.hiddenUpdates = ee(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
			}
			function So(e, n, r, i, a, o, s, c, l, u, d, f) {
				return e = new xo(e, n, r, s, l, u, d, f, c), n = 1, o === !0 && (n |= 24), o = t(3, null, null, n), e.current = o, o.stateNode = e, n = ze(), n.refCount++, e.pooledCache = n, n.refCount++, o.memoizedState = {
					element: i,
					isDehydrated: r,
					cache: n
				}, xt(o), e;
			}
			function Co(e) {
				return e ? (e = Fl, e) : Fl;
			}
			function wo(e) {
				var t = e._reactInternals;
				if (t === void 0) throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
				return e = o(t), e = e === null ? null : s(e), e === null ? null : es(e.stateNode);
			}
			function To(e, t, n, r, i, a) {
				i = Co(i), r.context === null ? r.context = i : r.pendingContext = i, r = Ct(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = wt(e, r, t), n !== null && (Oa(n, e, t), Tt(n, e, t));
			}
			function Eo(e, t) {
				if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
					var n = e.retryLane;
					e.retryLane = n !== 0 && n < t ? n : t;
				}
			}
			function Do(e, t) {
				Eo(e, t), (e = e.alternate) && Eo(e, t);
			}
			var F = {}, Oo = E.default, ko = nn.default, Ao = Object.assign, jo = Symbol.for("react.element"), Mo = Symbol.for("react.transitional.element"), No = Symbol.for("react.portal"), Po = Symbol.for("react.fragment"), Fo = Symbol.for("react.strict_mode"), Io = Symbol.for("react.profiler"), Lo = Symbol.for("react.consumer"), Ro = Symbol.for("react.context"), zo = Symbol.for("react.forward_ref"), Bo = Symbol.for("react.suspense"), Vo = Symbol.for("react.suspense_list"), Ho = Symbol.for("react.memo"), Uo = Symbol.for("react.lazy"), Wo = Symbol.for("react.activity"), Go = Symbol.for("react.legacy_hidden"), Ko = Symbol.for("react.memo_cache_sentinel"), qo = Symbol.for("react.view_transition"), I = Symbol.for("react.recoverable"), L = Symbol.iterator, Jo = Symbol.for("react.optimistic_key"), Yo = Symbol.for("react.client.reference"), Xo = Array.isArray, R = Oo.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Zo = e.rendererVersion, Qo = e.rendererPackageName, $o = e.extraDevToolsConfig, es = e.getPublicInstance, ts = e.getRootHostContext, ns = e.getChildHostContext, rs = e.prepareForCommit, is = e.resetAfterCommit, as = e.createInstance;
			e.cloneMutableInstance;
			var os = e.appendInitialChild, ss = e.finalizeInitialChildren, cs = e.shouldSetTextContent, ls = e.createTextInstance;
			e.cloneMutableTextInstance;
			var us = e.scheduleTimeout, ds = e.cancelTimeout, fs = e.noTimeout, ps = e.isPrimaryRenderer;
			e.warnsIfNotActing;
			var ms = e.supportsMutation, hs = e.supportsPersistence, gs = e.supportsHydration, _s = e.getInstanceFromNode;
			e.beforeActiveInstanceBlur;
			var vs = e.preparePortalMount;
			e.prepareScopeUpdate, e.getInstanceFromScope;
			var ys = e.setCurrentUpdatePriority, bs = e.getCurrentUpdatePriority, xs = e.resolveUpdatePriority;
			e.trackSchedulerEvent, e.resolveEventType, e.resolveEventTimeStamp;
			var Ss = e.shouldAttemptEagerTransition, Cs = e.detachDeletedInstance;
			e.requestPostPaintCallback;
			var ws = e.maySuspendCommit, Ts = e.maySuspendCommitOnUpdate, Es = e.maySuspendCommitInSyncRender, Ds = e.preloadInstance, Os = e.startSuspendingCommit, ks = e.suspendInstance, As = e.suspendOnActiveViewTransition, js = e.waitForCommitToBeReady;
			e.getSuspendedCommitReason;
			var Ms = e.NotPendingTransition, Ns = e.HostTransitionContext, Ps = e.resetFormInstance;
			e.bindToConsole;
			var Fs = e.supportsMicrotasks, Is = e.scheduleMicrotask, Ls = e.supportsTestSelectors, Rs = e.findFiberRoot, zs = e.getBoundingRect, Bs = e.getTextContent, Vs = e.isHiddenSubtree, Hs = e.matchAccessibilityRole, Us = e.setFocusIfFocusable, Ws = e.setupIntersectionObserver, Gs = e.appendChild, Ks = e.appendChildToContainer, qs = e.commitTextUpdate, Js = e.commitMount, Ys = e.commitUpdate, Xs = e.insertBefore, Zs = e.insertInContainerBefore, Qs = e.removeChild, $s = e.removeChildFromContainer, ec = e.resetTextContent, tc = e.hideInstance, nc = e.hideTextInstance, rc = e.unhideInstance, ic = e.unhideTextInstance, ac = e.applyViewTransitionName, oc = e.restoreViewTransitionName, sc = e.cancelViewTransitionName, cc = e.cancelRootViewTransitionName, lc = e.restoreRootViewTransitionName;
			e.cloneRootViewTransitionContainer, e.removeRootViewTransitionClone;
			var uc = e.measureInstance, dc = e.measureClonedInstance, fc = e.wasInstanceInViewport, pc = e.hasInstanceChanged, mc = e.hasInstanceAffectedParent, hc = e.startViewTransition;
			e.startGestureTransition;
			var gc = e.stopViewTransition, _c = e.addViewTransitionFinishedListener;
			e.getCurrentGestureOffset;
			var vc = e.createViewTransitionInstance, yc = e.clearContainer, bc = e.createFragmentInstance, xc = e.updateFragmentInstanceFiber, Sc = e.commitNewChildToFragmentInstance, Cc = e.deleteChildFromFragmentInstance, wc = e.cloneInstance, Tc = e.createContainerChildSet, Ec = e.appendChildToContainerChildSet, Dc = e.finalizeContainerChildren, Oc = e.replaceContainerChildren, kc = e.cloneHiddenInstance, Ac = e.cloneHiddenTextInstance, jc = e.isSuspenseInstancePending, Mc = e.isSuspenseInstanceFallback, Nc = e.getSuspenseInstanceFallbackErrorDetails, Pc = e.registerSuspenseInstanceRetry, Fc = e.canHydrateFormStateMarker, Ic = e.isFormStateMarkerMatching, Lc = e.getNextHydratableSibling, Rc = e.getNextHydratableSiblingAfterSingleton, zc = e.getFirstHydratableChild, Bc = e.getFirstHydratableChildWithinContainer, Vc = e.getFirstHydratableChildWithinActivityInstance, Hc = e.getFirstHydratableChildWithinSuspenseInstance, Uc = e.getFirstHydratableChildWithinSingleton, Wc = e.canHydrateInstance, Gc = e.canHydrateTextInstance, Kc = e.canHydrateActivityInstance, qc = e.canHydrateSuspenseInstance, Jc = e.hydrateInstance, Yc = e.hydrateTextInstance, Xc = e.hydrateActivityInstance, Zc = e.hydrateSuspenseInstance, Qc = e.getNextHydratableInstanceAfterActivityInstance, $c = e.getNextHydratableInstanceAfterSuspenseInstance, el = e.commitHydratedInstance, tl = e.commitHydratedContainer, nl = e.commitHydratedActivityInstance, rl = e.commitHydratedSuspenseInstance, il = e.finalizeHydratedChildren, al = e.flushHydrationEvents;
			e.clearActivityBoundary;
			var ol = e.clearSuspenseBoundary;
			e.clearActivityBoundaryFromContainer;
			var sl = e.clearSuspenseBoundaryFromContainer, cl = e.hideDehydratedBoundary, ll = e.unhideDehydratedBoundary, ul = e.shouldDeleteUnhydratedTailInstances;
			e.diffHydratedPropsForDevWarnings, e.diffHydratedTextForDevWarnings, e.describeHydratableInstanceForDevWarnings;
			var dl = e.validateHydratableInstance, fl = e.validateHydratableTextInstance, pl = e.supportsResources, ml = e.isHostHoistableType, hl = e.getHoistableRoot, gl = e.getResource, _l = e.acquireResource, vl = e.releaseResource, yl = e.hydrateHoistable, bl = e.mountHoistable, xl = e.unmountHoistable, Sl = e.createHoistableInstance, Cl = e.prepareToCommitHoistables, wl = e.mayResourceSuspendCommit, Tl = e.preloadResource, El = e.suspendResource, Dl = e.supportsSingletons, Ol = e.resolveSingletonInstance, kl = e.acquireSingletonInstance, Al = e.releaseSingletonInstance, jl = e.isHostSingletonType, Ml = e.isSingletonScope, Nl = [], Pl = -1, Fl = {}, Il = Math.clz32 ? Math.clz32 : m, Ll = Math.log, Rl = Math.LN2, zl = 256, Bl = 262144, Vl = 4194304, Hl = ko.unstable_scheduleCallback, Ul = ko.unstable_cancelCallback, Wl = ko.unstable_shouldYield, Gl = ko.unstable_requestPaint, Kl = ko.unstable_now, ql = ko.unstable_ImmediatePriority, Jl = ko.unstable_UserBlockingPriority, Yl = ko.unstable_NormalPriority, Xl = ko.unstable_IdlePriority, Zl = ko.log, Ql = ko.unstable_setDisableYieldValue, $l = null, eu = null, tu = 0, nu = typeof Object.is == "function" ? Object.is : ue, ru = typeof reportError == "function" ? reportError : function(e) {
				if (typeof window == "object" && typeof window.ErrorEvent == "function") {
					var t = new window.ErrorEvent("error", {
						bubbles: !0,
						cancelable: !0,
						message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
						error: e
					});
					if (!window.dispatchEvent(t)) return;
				} else if (typeof process == "object" && typeof process.emit == "function") {
					process.emit("uncaughtException", e);
					return;
				}
				console.error(e);
			}, iu = Object.prototype.hasOwnProperty, au, ou, su = !1, cu = /* @__PURE__ */ new WeakMap(), lu = [], uu = 0, z = null, du = 0, fu = [], pu = 0, mu = null, hu = 1, gu = "", _u = d(null), vu = d(null), yu = d(null), bu = d(null), xu = null, Su = null, B = !1, Cu = null, wu = !1, Tu = Error(r(519)), Eu = d(null), Du = null, Ou = null, ku = typeof AbortController < "u" ? AbortController : function() {
				var e = [], t = this.signal = {
					aborted: !1,
					addEventListener: function(t, n) {
						e.push(n);
					}
				};
				this.abort = function() {
					t.aborted = !0, e.forEach(function(e) {
						return e();
					});
				};
			}, Au = ko.unstable_scheduleCallback, ju = ko.unstable_NormalPriority, Mu = {
				$$typeof: Ro,
				Consumer: null,
				Provider: null,
				_currentValue: null,
				_currentValue2: null,
				_threadCount: 0
			}, Nu = null, Pu = null, Fu = null, Iu = !1, Lu = !1, Ru = !1, zu = 0, Bu = null, Vu = 0, Hu = 0, Uu = null, Wu = R.S;
			R.S = function(e, t) {
				if (ff = Kl(), typeof t == "object" && t && typeof t.then == "function" && $e(e, t), Nu !== null) for (var n = Pu; n !== null;) Ve(n, Nu), n = n.next;
				if (n = e.types, n != null) {
					for (var r = Pu; r !== null;) Ve(r, n), r = r.next;
					if (Hu !== 0) {
						r = Nu, r === null && (r = Nu = []);
						for (var i = 0; i < n.length; i++) {
							var a = n[i];
							r.indexOf(a) === -1 && r.push(a);
						}
					}
				}
				Wu !== null && Wu(e, t);
			};
			var Gu = d(null), Ku = Error(r(460)), qu = Error(r(474)), Ju = Error(r(542)), Yu = { then: function() {} }, Xu = null, Zu = null, Qu = 0, $u = mt(!0), ed = mt(!1), td = [], nd = 0, rd = 0, id = !1, V = !1, H = d(null), U = d(0), W = d(null), G = null, ad = d(0), od = 0, K = null, q = null, sd = null, cd = !1, ld = !1, ud = !1, dd = 0, fd = 0, pd = null, md = 0, hd = {
				readContext: Ie,
				use: en,
				useCallback: Vt,
				useContext: Vt,
				useEffect: Vt,
				useImperativeHandle: Vt,
				useLayoutEffect: Vt,
				useInsertionEffect: Vt,
				useMemo: Vt,
				useReducer: Vt,
				useRef: Vt,
				useState: Vt,
				useDebugValue: Vt,
				useDeferredValue: Vt,
				useTransition: Vt,
				useSyncExternalStore: Vt,
				useId: Vt,
				useHostTransitionStatus: Vt,
				useFormState: Vt,
				useActionState: Vt,
				useOptimistic: Vt,
				useMemoCache: Vt,
				useCacheRefresh: Vt,
				useEffectEvent: Vt
			}, gd = {
				readContext: Ie,
				use: en,
				useCallback: function(e, t) {
					return Xt().memoizedState = [e, t === void 0 ? null : t], e;
				},
				useContext: Ie,
				useEffect: jn,
				useImperativeHandle: function(e, t, n) {
					n = n == null ? null : n.concat([e]), kn(4194308, 4, Ln.bind(null, t, e), n);
				},
				useLayoutEffect: function(e, t) {
					return kn(4194308, 4, e, t);
				},
				useInsertionEffect: function(e, t) {
					kn(4, 2, e, t);
				},
				useMemo: function(e, t) {
					var n = Xt();
					t = t === void 0 ? null : t;
					var r = e();
					if (ud) {
						oe(!0);
						try {
							e();
						} finally {
							oe(!1);
						}
					}
					return n.memoizedState = [r, t], r;
				},
				useReducer: function(e, t, n) {
					var r = Xt();
					if (n !== void 0) {
						var i = n(t);
						if (ud) {
							oe(!0);
							try {
								n(t);
							} finally {
								oe(!1);
							}
						}
					} else i = t;
					return r.memoizedState = r.baseState = i, e = {
						pending: null,
						lanes: 0,
						dispatch: null,
						lastRenderedReducer: e,
						lastRenderedState: i
					}, r.queue = e, e = e.dispatch = Xn.bind(null, K, e), [r.memoizedState, e];
				},
				useRef: function(e) {
					var t = Xt();
					return e = { current: e }, t.memoizedState = e;
				},
				useState: function(e) {
					e = pn(e);
					var t = e.queue, n = Zn.bind(null, K, t);
					return t.dispatch = n, [e.memoizedState, n];
				},
				useDebugValue: zn,
				useDeferredValue: function(e, t) {
					return Hn(Xt(), e, t);
				},
				useTransition: function() {
					var e = pn(!1);
					return e = Wn.bind(null, K, e.queue, !0, !1), Xt().memoizedState = e, [!1, e];
				},
				useSyncExternalStore: function(e, t, n) {
					var i = K, a = Xt();
					if (B) {
						if (n === void 0) throw Error(r(407));
						n = n();
					} else {
						if (n = t(), Yd === null) throw Error(r(349));
						Z & 127 || cn(i, t, n);
					}
					a.memoizedState = n;
					var o = {
						value: n,
						getSnapshot: t
					};
					return a.queue = o, jn(un.bind(null, i, o, e), [e]), i.flags |= 2048, Dn(9, { destroy: void 0 }, ln.bind(null, i, o, n, t), null), n;
				},
				useId: function() {
					var e = Xt(), t = Yd.identifierPrefix;
					if (B) {
						var n = gu, r = hu;
						n = (r & ~(1 << 32 - Il(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = dd++, 0 < n && (t += "H" + n.toString(32)), t += "_";
					} else n = md++, t = "_" + t + "r_" + n.toString(32) + "_";
					return e.memoizedState = t;
				},
				useHostTransitionStatus: Kn,
				useFormState: Sn,
				useActionState: Sn,
				useOptimistic: function(e) {
					var t = Xt();
					t.memoizedState = t.baseState = e;
					var n = {
						pending: null,
						lanes: 0,
						dispatch: null,
						lastRenderedReducer: null,
						lastRenderedState: null
					};
					return t.queue = n, t = $n.bind(null, K, !0, n), n.dispatch = t, [e, t];
				},
				useMemoCache: tn,
				useCacheRefresh: function() {
					return Xt().memoizedState = Yn.bind(null, K);
				},
				useEffectEvent: function(e) {
					var t = Xt(), n = { impl: e };
					return t.memoizedState = n, function() {
						if (Y & 2) throw Error(r(440));
						return n.impl.apply(void 0, arguments);
					};
				}
			}, _d = {
				readContext: Ie,
				use: en,
				useCallback: Bn,
				useContext: Ie,
				useEffect: Mn,
				useImperativeHandle: Rn,
				useInsertionEffect: Fn,
				useLayoutEffect: In,
				useMemo: Vn,
				useReducer: rn,
				useRef: On,
				useState: function() {
					return rn(O);
				},
				useDebugValue: zn,
				useDeferredValue: function(e, t) {
					return Un(Zt(), q.memoizedState, e, t);
				},
				useTransition: function() {
					var e = rn(O)[0], t = Zt().memoizedState;
					return [typeof e == "boolean" ? e : $t(e), t];
				},
				useSyncExternalStore: sn,
				useId: qn,
				useHostTransitionStatus: Kn,
				useFormState: Cn,
				useActionState: Cn,
				useOptimistic: function(e, t) {
					return mn(Zt(), q, e, t);
				},
				useMemoCache: tn,
				useCacheRefresh: Jn,
				useEffectEvent: Pn
			}, vd = {
				readContext: Ie,
				use: en,
				useCallback: Bn,
				useContext: Ie,
				useEffect: Mn,
				useImperativeHandle: Rn,
				useInsertionEffect: Fn,
				useLayoutEffect: In,
				useMemo: Vn,
				useReducer: on,
				useRef: On,
				useState: function() {
					return on(O);
				},
				useDebugValue: zn,
				useDeferredValue: function(e, t) {
					var n = Zt();
					return q === null ? Hn(n, e, t) : Un(n, q.memoizedState, e, t);
				},
				useTransition: function() {
					var e = on(O)[0], t = Zt().memoizedState;
					return [typeof e == "boolean" ? e : $t(e), t];
				},
				useSyncExternalStore: sn,
				useId: qn,
				useHostTransitionStatus: Kn,
				useFormState: En,
				useActionState: En,
				useOptimistic: function(e, t) {
					var n = Zt();
					return q === null ? (n.baseState = e, [e, n.queue.dispatch]) : mn(n, q, e, t);
				},
				useMemoCache: tn,
				useCacheRefresh: Jn,
				useEffectEvent: Pn
			}, yd = {
				enqueueSetState: function(e, t, n) {
					e = e._reactInternals;
					var r = Ta(), i = Ct(r);
					i.payload = t, n != null && (i.callback = n), t = wt(e, i, r), t !== null && (Oa(t, e, r), Tt(t, e, r));
				},
				enqueueReplaceState: function(e, t, n) {
					e = e._reactInternals;
					var r = Ta(), i = Ct(r);
					i.tag = 1, i.payload = t, n != null && (i.callback = n), t = wt(e, i, r), t !== null && (Oa(t, e, r), Tt(t, e, r));
				},
				enqueueForceUpdate: function(e, t) {
					e = e._reactInternals;
					var n = Ta(), r = Ct(n);
					r.tag = 2, t != null && (r.callback = t), t = wt(e, r, n), t !== null && (Oa(t, e, n), Tt(t, e, n));
				}
			}, bd = Error(r(461)), xd = !1, Sd = {
				dehydrated: null,
				treeContext: null,
				retryLane: 0,
				hydrationErrors: null
			}, Cd = !1, wd = !1, Td = null, Ed = null, Dd = 0, Od = !1, J = !1, kd = !1, Ad = !1, jd = typeof WeakSet == "function" ? WeakSet : Set, Md = null, Nd = !1, Pd = !1, Fd = !1, Id = !1, Ld = null, Rd = !1, zd = null, Bd = 8192, Vd = {
				getCacheForType: function(e) {
					var t = Ie(Mu), n = t.data.get(e);
					return n === void 0 && (n = e(), t.data.set(e, n)), n;
				},
				cacheSignal: function() {
					return Ie(Mu).controller.signal;
				}
			}, Hd = 0, Ud = 1, Wd = 2, Gd = 3, Kd = 4;
			if (typeof Symbol == "function" && Symbol.for) {
				var qd = Symbol.for;
				Hd = qd("selector.component"), Ud = qd("selector.has_pseudo_class"), Wd = qd("selector.role"), Gd = qd("selector.test_id"), Kd = qd("selector.text");
			}
			var Jd = typeof WeakMap == "function" ? WeakMap : Map, Y = 0, Yd = null, X = null, Z = 0, Q = 0, Xd = null, Zd = !1, Qd = !1, $d = !1, ef = 0, tf = 0, nf = 0, rf = 0, af = 0, of = 0, sf = 0, cf = null, lf = null, uf = !1, df = 0, ff = 0, pf = 1 / 0, mf = null, hf = null, gf = 0, _f = null, vf = null, yf = 0, bf = 0, xf = null, Sf = null, Cf = null, wf = null, Tf = null, Ef = 0, Df = null;
			return F.attemptContinuousHydration = function(e) {
				if (e.tag === 13 || e.tag === 31) {
					var t = vt(e, 67108864);
					t !== null && Oa(t, e, 67108864), Do(e, 67108864);
				}
			}, F.attemptHydrationAtCurrentPriority = function(e) {
				if (e.tag === 13 || e.tag === 31) {
					var t = Ta();
					t = ie(t);
					var n = vt(e, t);
					n !== null && Oa(n, e, t), Do(e, t);
				}
			}, F.attemptSynchronousHydration = function(e) {
				switch (e.tag) {
					case 3:
						if (e = e.stateNode, e.current.memoizedState.isDehydrated) {
							var t = h(e.pendingLanes);
							if (t !== 0) {
								for (e.pendingLanes |= 2, e.entangledLanes |= 2; t;) {
									var n = 1 << 31 - Il(t);
									e.entanglements[1] |= n, t &= ~n;
								}
								We(e), !(Y & 6) && (pf = Kl() + 500, Ge(0, !1));
							}
						}
						break;
					case 31:
					case 13: t = vt(e, 2), t !== null && Oa(t, e, 2), Ma(), Do(e, 2);
				}
			}, F.batchedUpdates = function(e, t) {
				return e(t);
			}, F.createComponentSelector = function(e) {
				return {
					$$typeof: Hd,
					value: e
				};
			}, F.createContainer = function(e, t, n, r, i, a, o, s, c, l) {
				return So(e, t, !1, null, n, r, a, null, o, s, c, l);
			}, F.createHasPseudoClassSelector = function(e) {
				return {
					$$typeof: Ud,
					value: e
				};
			}, F.createHydrationContainer = function(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
				return e = So(n, r, !0, e, i, a, s, p, c, l, u, d), e.context = Co(null), n = e.current, r = Ta(), r = ie(r), i = Ct(r), i.callback = t ?? null, wt(n, i, r), t = r, e.current.lanes = t, te(e, t), We(e), e;
			}, F.createPortal = function(e, t, n) {
				var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
				return {
					$$typeof: No,
					key: r == null ? null : r === Jo ? Jo : "" + r,
					children: e,
					containerInfo: t,
					implementation: n
				};
			}, F.createRoleSelector = function(e) {
				return {
					$$typeof: Wd,
					value: e
				};
			}, F.createTestNameSelector = function(e) {
				return {
					$$typeof: Gd,
					value: e
				};
			}, F.createTextSelector = function(e) {
				return {
					$$typeof: Kd,
					value: e
				};
			}, F.defaultOnCaughtError = function(e) {
				console.error(e);
			}, F.defaultOnRecoverableError = function(e) {
				ru(e);
			}, F.defaultOnUncaughtError = function(e) {
				ru(e);
			}, F.deferredUpdates = function(e) {
				var t = R.T, n = bs();
				try {
					return ys(32), R.T = null, e();
				} finally {
					ys(n), R.T = t;
				}
			}, F.discreteUpdates = function(e, t, n, r, i) {
				var a = R.T, o = bs();
				try {
					return ys(2), R.T = null, e(t, n, r, i);
				} finally {
					ys(o), R.T = a, Y === 0 && (pf = Kl() + 500);
				}
			}, F.findAllNodes = wa, F.findBoundingRects = function(e, t) {
				if (!Ls) throw Error(r(363));
				t = wa(e, t), e = [];
				for (var n = 0; n < t.length; n++) e.push(zs(t[n]));
				for (t = e.length - 1; 0 < t; t--) {
					n = e[t];
					for (var i = n.x, a = i + n.width, o = n.y, s = o + n.height, c = t - 1; 0 <= c; c--) if (t !== c) {
						var l = e[c], u = l.x, d = u + l.width, f = l.y, p = f + l.height;
						if (i >= u && o >= f && a <= d && s <= p) {
							e.splice(t, 1);
							break;
						}
						if (i !== u || n.width !== l.width || p < o || f > s) {
							if (!(o !== f || n.height !== l.height || d < i || u > a)) {
								u > i && (l.width += u - i, l.x = i), d < a && (l.width = a - u), e.splice(t, 1);
								break;
							}
						} else {
							f > o && (l.height += f - o, l.y = o), p < s && (l.height = s - f), e.splice(t, 1);
							break;
						}
					}
				}
				return e;
			}, F.findHostInstance = wo, F.findHostInstanceWithNoPortals = function(e) {
				return e = o(e), e = e === null ? null : c(e), e === null ? null : es(e.stateNode);
			}, F.findHostInstanceWithWarning = function(e) {
				return wo(e);
			}, F.flushPassiveEffects = no, F.flushSyncFromReconciler = function(e) {
				var t = Y;
				Y |= 1;
				var n = R.T, r = bs();
				try {
					if (ys(2), R.T = null, e) return e();
				} finally {
					ys(r), R.T = n, Y = t, !(Y & 6) && Ge(0, !1);
				}
			}, F.flushSyncWork = Ma, F.focusWithin = function(e, t) {
				if (!Ls) throw Error(r(363));
				for (e = ba(e), t = Ca(e, t), t = Array.from(t), e = 0; e < t.length;) {
					var n = t[e++], i = n.tag;
					if (!Vs(n)) {
						if ((i === 5 || i === 26 || i === 27) && Us(n.stateNode)) return !0;
						for (n = n.child; n !== null;) t.push(n), n = n.sibling;
					}
				}
				return !1;
			}, F.getFindAllNodesFailureDescription = function(e, t) {
				if (!Ls) throw Error(r(363));
				var n = 0, i = [];
				e = [ba(e), 0];
				for (var a = 0; a < e.length;) {
					var o = e[a++], s = o.tag, c = e[a++], l = t[c];
					if ((s !== 5 && s !== 26 && s !== 27 || !Vs(o)) && (xa(o, l) && (i.push(Sa(l)), c++, c > n && (n = c)), c < t.length)) for (o = o.child; o !== null;) e.push(o, c), o = o.sibling;
				}
				if (n < t.length) {
					for (e = []; n < t.length; n++) e.push(Sa(t[n]));
					return "findAllNodes was able to match part of the selector:\n  " + (i.join(" > ") + "\n\nNo matching component was found for:\n  ") + e.join(" > ");
				}
				return null;
			}, F.getPublicRootInstance = function(e) {
				if (e = e.current, !e.child) return null;
				switch (e.child.tag) {
					case 27:
					case 5: return es(e.child.stateNode);
					default: return e.child.stateNode;
				}
			}, F.injectIntoDevTools = function() {
				var e = {
					bundleType: 0,
					version: Zo,
					rendererPackageName: Qo,
					currentDispatcherRef: R,
					reconcilerVersion: "19.3.0"
				};
				if ($o !== null && (e.rendererConfig = $o), typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u") e = !1;
				else {
					var t = __REACT_DEVTOOLS_GLOBAL_HOOK__;
					if (t.isDisabled || !t.supportsFiber) e = !0;
					else {
						try {
							$l = t.inject(e), eu = t;
						} catch {}
						e = !!t.checkDCE;
					}
				}
				return e;
			}, F.isAlreadyRendering = function() {
				return !!(Y & 6);
			}, F.observeVisibleRects = function(e, t, n, i) {
				if (!Ls) throw Error(r(363));
				e = wa(e, t);
				var a = Ws(e, n, i).disconnect;
				return { disconnect: function() {
					a();
				} };
			}, F.shouldError = function() {
				return null;
			}, F.shouldSuspend = function() {
				return !1;
			}, F.startHostTransition = function(e, t, i, a) {
				if (e.tag !== 5) throw Error(r(476));
				Wn(e, Gn(e).queue, t, Ms, i === null ? n : function() {
					var t = Gn(e);
					return t.next === null && (t = e.alternate.memoizedState), Qn(e, t.next.queue, {}, Ta()), i(a);
				});
			}, F.updateContainer = function(e, t, n, r) {
				var i = t.current, a = Ta();
				return To(i, a, e, t, n, r), a;
			}, F.updateContainerSync = function(e, t, n, r) {
				return To(t.current, 2, e, t, n, r), 2;
			}, F;
		}, e.exports.default = e.exports, Object.defineProperty(e.exports, "__esModule", { value: !0 });
	}(br)), br.exports;
}
({ exports: {} }).exports;
var Cr;
function wr() {
	return Cr || (Cr = 1, yr.exports = Sr()), yr.exports;
}
var Tr = vr(wr()), Er = {}, Dr = 0, Or = (e) => `${e[0].toUpperCase()}${e.slice(1)}`;
function kr(e) {
	return e in Er;
}
function Ar(e) {
	return Er[e];
}
function jr(e) {
	if (typeof e == "function") {
		let t = `${Dr++}`;
		return Er[t] = e, t;
	}
	Object.assign(Er, e);
}
function Mr(e) {
	let t = Tr(e);
	return t.injectIntoDevTools(), t;
}
var Nr = 0, Pr = /^three(?=[A-Z])/;
function Fr(e, t) {
	let n = Or(e), r = Ar(n);
	if (e !== "primitive" && !r) throw Error(`R3F: ${n} is not part of the THREE namespace! Did you forget to extend? See: https://docs.pmnd.rs/react-three-fiber/api/objects#using-3rd-party-objects-declaratively`);
	if (e === "primitive" && !t.object) throw Error("R3F: Primitives without 'object' are invalid!");
	if (t.args !== void 0 && !Array.isArray(t.args)) throw Error("R3F: The args prop must be an array!");
}
function Ir(e, t, n) {
	var r;
	return e = kr(Or(e)) ? e : e.replace(Pr, ""), Fr(e, t), e === "primitive" && (r = t.object) != null && r.__r3f && delete t.object.__r3f, wn(t.object, n, e, t);
}
function Lr(e) {
	if (!e.isHidden) {
		var t;
		e.props.attach && (t = e.parent) != null && t.object ? On(e.parent, e) : Rn(e.object) && (e.previousVisible = e.object.visible, e.object.visible = !1), e.isHidden = !0, In(e);
	}
}
function Rr(e) {
	if (e.isHidden) {
		var t;
		e.props.attach && (t = e.parent) != null && t.object ? Dn(e.parent, e) : Rn(e.object) && (e.object.visible = e.previousVisible ?? !0), e.previousVisible = void 0, e.isHidden = !1, In(e);
	}
}
function zr(e, t, n) {
	let r = t.root.getState();
	if (e.parent || e.object === r.scene) {
		if (!t.object) {
			let e = Ar(Or(t.type));
			t.object = t.props.object ?? new e(...t.props.args ?? []), t.object.__r3f = t;
		}
		if (Fn(t.object, t.props), t.props.attach) Dn(e, t);
		else if (Rn(t.object) && Rn(e.object)) {
			let r = e.object.children.indexOf(n?.object);
			if (n && r !== -1) {
				let n = e.object.children.indexOf(t.object);
				if (n !== -1) {
					e.object.children.splice(n, 1);
					let i = n < r ? r - 1 : r;
					e.object.children.splice(i, 0, t.object);
				} else t.object.parent = e.object, e.object.children.splice(r, 0, t.object), t.object.dispatchEvent({ type: "added" }), e.object.dispatchEvent({
					type: "childadded",
					child: t.object
				});
			} else e.object.add(t.object);
		}
		for (let e of t.children) zr(t, e);
		In(t);
	}
}
function Br(e, t) {
	if (t) {
		if (t.parent === e) {
			let n = e.children.indexOf(t);
			n !== -1 && e.children.splice(n, 1);
		}
		t.parent = e, e.children.push(t), zr(e, t);
	}
}
function Vr(e, t, n) {
	if (!t || !n) return;
	if (t.parent === e) {
		let n = e.children.indexOf(t);
		n !== -1 && e.children.splice(n, 1);
	}
	t.parent = e;
	let r = e.children.indexOf(n);
	r === -1 ? e.children.push(t) : e.children.splice(r, 0, t), zr(e, t, n);
}
function Hr(e) {
	if (typeof e.dispose == "function") {
		let t = () => {
			try {
				e.dispose();
			} catch {}
		};
		typeof IS_REACT_ACT_ENVIRONMENT < "u" ? t() : (0, nn.unstable_scheduleCallback)(nn.unstable_IdlePriority, t);
	}
}
function Ur(e, t, n) {
	if (!t) return;
	let r = !!t.parent;
	t.parent = null;
	let i = e.children.indexOf(t);
	i !== -1 && e.children.splice(i, 1), t.props.attach ? On(e, t) : Rn(t.object) && Rn(e.object) && (e.object.remove(t.object), Hn(dn(t), t.object));
	let a = t.props.dispose !== null && n !== !1;
	for (let e = t.children.length - 1; e >= 0; e--) Ur(t, t.children[e], a);
	if (t.children.length = 0, delete t.object.__r3f, a && t.type !== "primitive" && t.object.type !== "Scene" && Hr(t.object), n === void 0 && r) {
		var o;
		let e = (o = t.root) == null || o.getState == null ? void 0 : o.getState();
		e && e.internal.frames === 0 && e.invalidate();
	}
}
function Wr(e, t) {
	for (let n of [e, e.alternate]) if (n !== null) {
		if (typeof n.ref == "function") {
			n.refCleanup == null || n.refCleanup();
			let e = n.ref(t);
			typeof e == "function" && (n.refCleanup = e);
		} else n.ref && (n.ref.current = t);
	}
}
var Gr = [];
function Kr() {
	if (Gr.length !== 0) try {
		qr();
	} finally {
		Gr.length = 0;
	}
}
function qr() {
	for (let [e] of Gr) {
		let t = e.parent;
		if (t) {
			e.props.attach ? On(t, e) : Rn(e.object) && Rn(t.object) && t.object.remove(e.object);
			for (let t of e.children) t.props.attach ? On(e, t) : Rn(t.object) && Rn(e.object) && e.object.remove(t.object);
		}
		e.isHidden && Rr(e), e.object.__r3f && delete e.object.__r3f, e.type !== "primitive" && Hr(e.object);
	}
	for (let [e, t, n] of Gr) {
		e.props = t;
		let r = e.parent;
		if (r) {
			let t = Ar(Or(e.type)), i = e.object;
			e.object = e.props.object ?? new t(...e.props.args ?? []), e.object.__r3f = e, Wr(n, e.object), Vn(dn(e), i, e.object), Fn(e.object, e.props), e.props.attach ? Dn(r, e) : Rn(e.object) && Rn(r.object) && r.object.add(e.object);
			for (let t of e.children) t.props.attach ? Dn(e, t) : Rn(t.object) && Rn(e.object) && e.object.add(t.object);
			In(e);
		}
	}
}
var Jr = () => {}, Yr = {}, Xr = Nr;
function Zr(e) {
	switch (e) {
		case "beforetoggle":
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
		case "compositionstart":
		case "compositionend":
		case "compositionupdate":
		case "beforeinput":
		case "blur":
		case "fullscreenchange":
		case "focus":
		case "hashchange":
		case "popstate":
		case "select":
		case "selectstart": return dr;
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
		case "touchmove":
		case "wheel":
		case "mouseenter":
		case "mouseleave":
		case "pointerenter":
		case "pointerleave": return lr;
		case "message": switch ((0, nn.unstable_getCurrentPriorityLevel)()) {
			case nn.unstable_ImmediatePriority: return dr;
			case nn.unstable_UserBlockingPriority: return lr;
			case nn.unstable_NormalPriority:
			case nn.unstable_LowPriority: return ur;
			case nn.unstable_IdlePriority: return fr;
			default: return ur;
		}
		default: return ur;
	}
}
function Qr(e) {
	typeof queueMicrotask == "function" ? queueMicrotask(e) : typeof Promise < "u" ? Promise.resolve().then(e).catch((e) => {
		setTimeout(() => {
			throw e;
		});
	}) : setTimeout(e);
}
var $r = /* @__PURE__ */ Mr({
	isPrimaryRenderer: !1,
	warnsIfNotActing: !1,
	supportsMutation: !0,
	supportsPersistence: !1,
	supportsHydration: !1,
	createInstance: Ir,
	removeChild: Ur,
	appendChild: Br,
	appendInitialChild: Br,
	insertBefore: Vr,
	appendChildToContainer(e, t) {
		let n = e.getState().scene.__r3f;
		t && n && Br(n, t);
	},
	removeChildFromContainer(e, t) {
		let n = e.getState().scene.__r3f;
		t && n && Ur(n, t);
	},
	insertInContainerBefore(e, t, n) {
		let r = e.getState().scene.__r3f;
		t && n && r && Vr(r, t, n);
	},
	getRootHostContext: () => Yr,
	getChildHostContext: () => Yr,
	commitUpdate(e, t, n, r, i) {
		var a;
		Fr(t, r);
		let o = !1;
		if (e.type === "primitive" && n.object !== r.object ? o = !0 : r.args?.length === n.args?.length ? (a = r.args) != null && a.some((e, t) => e !== n.args?.[t]) && (o = !0) : o = !0, o) Gr.push([
			e,
			Cn(r),
			i
		]);
		else {
			let t = Mn(e, r), n = e.props.attach;
			e.props = Cn(r), n === void 0 ? delete e.props.attach : e.props.attach = n, Object.keys(t).length && Fn(e.object, t);
		}
	},
	finalizeInitialChildren: () => !1,
	commitMount() {},
	getPublicInstance: (e) => e?.object,
	prepareForCommit: () => null,
	preparePortalMount: (e) => wn(e.getState().scene, e, "", {}),
	resetAfterCommit: Kr,
	shouldSetTextContent: () => !1,
	clearContainer: () => !1,
	hideInstance: Lr,
	unhideInstance: Rr,
	createTextInstance: Jr,
	hideTextInstance: Jr,
	unhideTextInstance: Jr,
	supportsMicrotasks: !0,
	scheduleMicrotask: Qr,
	scheduleTimeout: typeof setTimeout == "function" ? setTimeout : void 0,
	cancelTimeout: typeof clearTimeout == "function" ? clearTimeout : void 0,
	noTimeout: -1,
	getInstanceFromNode: () => null,
	beforeActiveInstanceBlur() {},
	afterActiveInstanceBlur() {},
	detachDeletedInstance() {},
	prepareScopeUpdate() {},
	getInstanceFromScope: () => null,
	shouldAttemptEagerTransition: () => !1,
	trackSchedulerEvent: () => {},
	resolveEventType: () => null,
	resolveEventTimeStamp: () => -1.1,
	requestPostPaintCallback() {},
	maySuspendCommit: () => !1,
	preloadInstance: () => !0,
	suspendInstance() {},
	waitForCommitToBeReady: () => null,
	NotPendingTransition: null,
	HostTransitionContext: /* @__PURE__ */ E.createContext(null),
	setCurrentUpdatePriority(e) {
		Xr = e;
	},
	getCurrentUpdatePriority() {
		return Xr;
	},
	resolveUpdatePriority() {
		if (Xr !== Nr) return Xr;
		let e = typeof window < "u" ? window.event?.type : void 0;
		return e === void 0 ? ur : Zr(e);
	},
	resetFormInstance() {},
	rendererPackageName: "@react-three/fiber",
	rendererVersion: _r.version,
	applyViewTransitionName(e, t, n) {},
	restoreViewTransitionName(e, t) {},
	cancelViewTransitionName(e, t, n) {},
	cancelRootViewTransitionName(e) {},
	restoreRootViewTransitionName(e) {},
	InstanceMeasurement: null,
	measureInstance: (e) => null,
	wasInstanceInViewport: (e) => !0,
	hasInstanceChanged: (e, t) => !1,
	hasInstanceAffectedParent: (e, t) => !1,
	suspendOnActiveViewTransition(e, t) {},
	startViewTransition(e, t, n, r, i, a, o, s, c, l, u) {
		return r(), i(), u?.(), o(), null;
	},
	startGestureTransition(e, t, n, r, i, a, o, s, c, l) {
		return o(), s(), l?.(), null;
	},
	stopViewTransition(e) {},
	addViewTransitionFinishedListener(e, t) {
		t();
	},
	createViewTransitionInstance: (e) => null,
	getCurrentGestureOffset(e) {
		throw Error("startGestureTransition is not yet supported in react-three-fiber.");
	},
	cloneMutableInstance(e, t) {
		return e;
	},
	cloneMutableTextInstance(e) {
		return e;
	},
	cloneRootViewTransitionContainer(e) {
		throw Error("Not implemented.");
	},
	removeRootViewTransitionClone(e, t) {
		throw Error("Not implemented.");
	},
	createFragmentInstance: (e) => null,
	updateFragmentInstanceFiber(e, t) {},
	commitNewChildToFragmentInstance(e, t) {},
	deleteChildFromFragmentInstance(e, t) {},
	measureClonedInstance: (e) => null,
	maySuspendCommitOnUpdate: (e, t, n) => !1,
	maySuspendCommitInSyncRender: (e, t) => !1,
	startSuspendingCommit: () => null,
	getSuspendedCommitReason: (e, t) => null
}), ei = /* @__PURE__ */ new Map();
function ti(e, t) {
	let n = e.state;
	switch (t.type) {
		case "use": return n.status !== "disposed" && (e.state = { status: "open" }, !0);
		case "unmount": return n.status !== "disposed" && (e.state = {
			status: "closing",
			token: t.token
		}, !0);
		case "dispose": return n.status !== "closing" || n.token !== t.token ? !1 : (e.state = { status: "disposed" }, !0);
	}
}
function ni(e) {
	let t = ei.get(e), n = t?.fiber, r = t?.store;
	t && console.warn("R3F.createRoot should only be called once!");
	let i = typeof reportError == "function" ? reportError : console.error, a = r || er(bi, xi), o = n || $r.createContainer(a, cr, null, !1, null, "", i, i, i, null), s = t || {
		fiber: o,
		store: a,
		state: { status: "open" },
		ready: Gn(void 0),
		configuration: {},
		ownsRenderer: !1
	};
	t || ei.set(e, s);
	let c = !1;
	return {
		get ready() {
			return s.ready;
		},
		configure(t = {}) {
			if (!ti(s, { type: "use" })) return Kn(/* @__PURE__ */ Error("R3F: Cannot configure a root after disposal has started."));
			let n = s.ready, { promise: r, resolve: i, reject: o } = qn();
			s.ready = r;
			let c = (n) => {
				let r = a.getState();
				r.gl || (s.ownsRenderer = !Jn(t.gl), r.set({ gl: n })), hr(s, e, t), !s.unwatchDpr && (t.dpr === void 0 || Array.isArray(t.dpr)) && (s.unwatchDpr = gr(s)), i(this);
			}, l = () => {
				try {
					let n = a.getState().gl ?? Yn(e, t.gl);
					Wn(n) ? Promise.resolve(n).then(c).catch(o) : c(n);
				} catch (e) {
					o(e);
				}
			};
			return n.status === "pending" ? n.then(l, o) : l(), r;
		},
		render(t) {
			if (!ti(s, { type: "use" })) return a;
			if (!a.getState().gl && s.ready.status === "fulfilled" && this.configure(), s.ready.status === "rejected") throw s.ready.reason;
			let n = () => {
				if (s.state.status !== "open" || s.ready.status === "rejected") return;
				if (s.ready.status === "pending") {
					s.ready.then(n, i);
					return;
				}
				let r = s.configuration.previous?.onCreated, l = /*#__PURE__*/ (0, D.jsx)(ri, {
					store: a,
					children: t,
					onCreated: r,
					rootElement: e
				});
				c ? $r.updateContainer(l, o, null, hn) : (c = !0, $r.updateContainerSync(l, o, null, hn), $r.flushSyncWork());
			};
			return n(), a;
		},
		unmount() {
			ei.get(e) === s && ai(e);
		}
	};
}
function ri({ store: e, children: t, onCreated: n, rootElement: r }) {
	return O(() => {
		let t = e.getState();
		t.set((e) => ({ internal: {
			...e.internal,
			active: !0
		} })), n && n(t), e.getState().events.connected || t.events.connect == null || t.events.connect(r);
	}, []), /*#__PURE__*/ (0, D.jsx)($n.Provider, {
		value: e,
		children: t
	});
}
function ii(e) {
	try {
		return e();
	} catch (e) {
		console.warn("[R3F] Error while unmounting root; teardown may be incomplete:", e);
	}
}
function ai(e, t) {
	let n = ei.get(e), r = Symbol("unmount");
	if (!n || !ti(n, {
		type: "unmount",
		token: r
	})) return;
	let i = () => {
		var a;
		if (n.ready.status === "pending") {
			n.ready.then(i, i);
			return;
		}
		if (!ti(n, {
			type: "dispose",
			token: r
		})) return;
		ei.delete(e);
		let o = n.store.getState();
		o.internal.active = !1, ii(() => n.unwatchDpr == null ? void 0 : n.unwatchDpr()), ii(() => o.events.disconnect == null ? void 0 : o.events.disconnect()), (a = o.gl) != null && a.xr && ii(() => o.xr.disconnect()), o.scene && ii(() => xn(o.scene));
		let s = ii(() => Zn(o.gl, n.ownsRenderer));
		Wn(s) ? s.then(() => t?.(e)) : t?.(e);
	};
	$r.updateContainer(null, n.fiber, null, () => {
		n.state.status === "closing" && n.state.token === r && $r.updateContainer(null, n.fiber, null, i);
	});
}
var oi = /* @__PURE__ */ new Set(), si = /* @__PURE__ */ new Set(), ci = /* @__PURE__ */ new Set();
function li(e, t) {
	if (e.size) for (let { callback: n } of e.values()) n(t);
}
function ui(e, t) {
	switch (e) {
		case "before": return li(oi, t);
		case "after": return li(si, t);
		case "tail": return li(ci, t);
	}
}
var di, fi;
function pi(e, t, n) {
	let r = t.clock.getDelta();
	t.frameloop === "never" && typeof e == "number" && (r = e - t.clock.elapsedTime, t.clock.oldTime = t.clock.elapsedTime, t.clock.elapsedTime = e), di = t.internal.subscribers;
	for (let e = 0; e < di.length; e++) fi = di[e], fi.ref.current(fi.store.getState(), r, n);
	return !t.internal.priority && t.gl.render && t.gl.render(t.scene, t.camera), t.internal.frames = Math.max(0, t.internal.frames - 1), t.frameloop === "always" ? 1 : t.internal.frames;
}
var mi = !1, hi = !1, gi, _i, vi;
function yi(e) {
	_i = requestAnimationFrame(yi), mi = !0, gi = 0, ui("before", e), hi = !0;
	for (let n of ei.values()) {
		var t;
		vi = n.store.getState(), vi.internal.active && (vi.frameloop === "always" || vi.internal.frames > 0) && !((t = vi.gl.xr) != null && t.isPresenting) && (gi += pi(e, vi));
	}
	if (hi = !1, ui("after", e), gi === 0) return ui("tail", e), mi = !1, cancelAnimationFrame(_i);
}
function bi(e, t = 1) {
	var n;
	if (!e) return ei.forEach((e) => bi(e.store.getState(), t));
	(n = e.gl.xr) != null && n.isPresenting || !e.internal.active || e.frameloop === "never" || (t > 1 ? e.internal.frames = Math.min(60, e.internal.frames + t) : hi ? e.internal.frames = 2 : e.internal.frames = 1, mi || (mi = !0, requestAnimationFrame(yi)));
}
function xi(e, t = !0, n, r) {
	if (t && ui("before", e), n) pi(e, n, r);
	else for (let t of ei.values()) pi(e, t.store.getState());
	t && ui("after", e);
}
var Si = {
	onClick: ["click", !1],
	onContextMenu: ["contextmenu", !1],
	onDoubleClick: ["dblclick", !1],
	onWheel: ["wheel", !0],
	onPointerDown: ["pointerdown", !0],
	onPointerUp: ["pointerup", !0],
	onPointerLeave: ["pointerleave", !0],
	onPointerMove: ["pointermove", !0],
	onPointerCancel: ["pointercancel", !0],
	onLostPointerCapture: ["lostpointercapture", !0]
};
function Ci(e) {
	let { handlePointer: t } = Un(e);
	return {
		priority: 1,
		enabled: !0,
		compute(e, t, n) {
			t.pointer.set(e.offsetX / t.size.width * 2 - 1, -(e.offsetY / t.size.height) * 2 + 1), t.raycaster.setFromCamera(t.pointer, t.camera);
		},
		connected: void 0,
		handlers: Object.keys(Si).reduce((e, n) => ({
			...e,
			[n]: t(n)
		}), {}),
		update: () => {
			var t;
			let { events: n, internal: r } = e.getState();
			(t = r.lastEvent) != null && t.current && n.handlers && n.handlers.onPointerMove(r.lastEvent.current);
		},
		connect: (t) => {
			let { set: n, events: r } = e.getState();
			if (r.disconnect == null || r.disconnect(), n((e) => ({ events: {
				...e.events,
				connected: t
			} })), r.handlers) for (let e in r.handlers) {
				let n = r.handlers[e], [i, a] = Si[e];
				t.addEventListener(i, n, { passive: a });
			}
		},
		disconnect: () => {
			let { set: t, events: n } = e.getState();
			if (n.connected) {
				if (n.handlers) for (let e in n.handlers) {
					let t = n.handlers[e], [r] = Si[e];
					n.connected.removeEventListener(r, t);
				}
				t((e) => ({ events: {
					...e.events,
					connected: void 0
				} }));
			}
		}
	};
}
// node_modules/react-use-measure/dist/index.js
function wi(e, t) {
	let n;
	return (...r) => {
		window.clearTimeout(n), n = window.setTimeout(() => e(...r), t);
	};
}
function Ti({ debounce: e, scroll: t, polyfill: n, offsetSize: r } = {
	debounce: 0,
	scroll: !1,
	offsetSize: !1
}) {
	let i = n || (typeof window > "u" ? class {} : window.ResizeObserver);
	if (!i) throw Error("This browser does not support ResizeObserver out of the box. See: https://github.com/react-spring/react-use-measure/#resize-observer-polyfills");
	let [a, o] = (0, E.useState)({
		left: 0,
		top: 0,
		width: 0,
		height: 0,
		bottom: 0,
		right: 0,
		x: 0,
		y: 0
	}), s = (0, E.useRef)({
		element: null,
		scrollContainers: null,
		resizeObserver: null,
		lastBounds: a,
		orientationHandler: null
	}), c = e ? typeof e == "number" ? e : e.scroll : null, l = e ? typeof e == "number" ? e : e.resize : null, u = (0, E.useRef)(!1);
	(0, E.useEffect)(() => (u.current = !0, () => void (u.current = !1)));
	let [d, f, p] = (0, E.useMemo)(() => {
		let e = () => {
			if (!s.current.element) return;
			let { left: e, top: t, width: n, height: i, bottom: a, right: c, x: l, y: d } = s.current.element.getBoundingClientRect(), f = {
				left: e,
				top: t,
				width: n,
				height: i,
				bottom: a,
				right: c,
				x: l,
				y: d
			};
			s.current.element instanceof HTMLElement && r && (f.height = s.current.element.offsetHeight, f.width = s.current.element.offsetWidth), Object.freeze(f), u.current && !Ai(s.current.lastBounds, f) && o(s.current.lastBounds = f);
		};
		return [
			e,
			l ? wi(e, l) : e,
			c ? wi(e, c) : e
		];
	}, [
		o,
		r,
		c,
		l
	]);
	function m() {
		s.current.scrollContainers && (s.current.scrollContainers.forEach((e) => e.removeEventListener("scroll", p, !0)), s.current.scrollContainers = null), s.current.resizeObserver && (s.current.resizeObserver.disconnect(), s.current.resizeObserver = null), s.current.orientationHandler && ("orientation" in screen && "removeEventListener" in screen.orientation ? screen.orientation.removeEventListener("change", s.current.orientationHandler) : "onorientationchange" in window && window.removeEventListener("orientationchange", s.current.orientationHandler));
	}
	function h() {
		s.current.element && (s.current.resizeObserver = new i(p), s.current.resizeObserver.observe(s.current.element), t && s.current.scrollContainers && s.current.scrollContainers.forEach((e) => e.addEventListener("scroll", p, {
			capture: !0,
			passive: !0
		})), s.current.orientationHandler = () => {
			p();
		}, "orientation" in screen && "addEventListener" in screen.orientation ? screen.orientation.addEventListener("change", s.current.orientationHandler) : "onorientationchange" in window && window.addEventListener("orientationchange", s.current.orientationHandler));
	}
	return Di(p, !!t), Ei(f), (0, E.useEffect)(() => {
		m(), h();
	}, [
		t,
		p,
		f
	]), (0, E.useEffect)(() => m, []), [
		(e) => {
			!e || e === s.current.element || (m(), s.current.element = e, s.current.scrollContainers = Oi(e), h());
		},
		a,
		d
	];
}
function Ei(e) {
	(0, E.useEffect)(() => {
		let t = e;
		return window.addEventListener("resize", t), () => void window.removeEventListener("resize", t);
	}, [e]);
}
function Di(e, t) {
	(0, E.useEffect)(() => {
		if (t) {
			let t = e;
			return window.addEventListener("scroll", t, {
				capture: !0,
				passive: !0
			}), () => void window.removeEventListener("scroll", t, !0);
		}
	}, [e, t]);
}
function Oi(e) {
	let t = [];
	if (!e || e === document.body) return t;
	let { overflow: n, overflowX: r, overflowY: i } = window.getComputedStyle(e);
	return [
		n,
		r,
		i
	].some((e) => e === "auto" || e === "scroll") && t.push(e), [...t, ...Oi(e.parentElement)];
}
var ki = [
	"x",
	"y",
	"top",
	"bottom",
	"left",
	"right",
	"width",
	"height"
], Ai = (e, t) => ki.every((n) => e[n] === t[n]);
// node_modules/@react-three/fiber/dist/react-three-fiber.esm.js
function ji({ ref: t, children: n, fallback: r, resize: i, style: a, gl: o, events: s = Ci, eventSource: c, eventPrefix: l, shadows: u, linear: d, flat: f, legacy: p, orthographic: m, frameloop: h, dpr: g, performance: _, raycaster: v, camera: y, scene: b, onPointerMissed: ee, onCreated: te, ...ne }) {
	E.useMemo(() => jr(e), []);
	let x = cn(), [S, re] = Ti({
		scroll: !0,
		debounce: {
			scroll: 50,
			resize: 0
		},
		...i
	}), ie = E.useRef(null), ae = E.useRef(null);
	E.useImperativeHandle(t, () => ie.current);
	let oe = rn(ee), se = E.useCallback((e) => oe.current == null ? void 0 : oe.current(e), [oe]), [ce, le] = E.useState(!1), [ue, de] = E.useState(!1);
	if (ce) throw ce;
	if (ue) throw ue;
	let fe = E.useRef(null), [pe, me] = on(), he = E.useRef(null), ge = () => c ? pn(c) ? c.current : c : ae.current;
	return E.useInsertionEffect(() => () => {
		let e = fe.current;
		fe.current = null, e?.unmount();
	}, []), O(() => {
		let e = ie.current;
		re.width > 0 && re.height > 0 && e && (fe.current ||= ni(e), fe.current.configure({
			gl: o,
			scene: b,
			events: s,
			shadows: u,
			linear: d,
			flat: f,
			legacy: p,
			orthographic: m,
			frameloop: h,
			dpr: g,
			performance: _,
			raycaster: v,
			camera: y,
			size: re,
			onPointerMissed: se,
			onCreated: (e) => {
				he.current = e, e.events.connect == null || e.events.connect(ge() ?? ae.current), l && e.setEvents({ compute: (e, t) => {
					let n = e[l + "X"], r = e[l + "Y"];
					t.pointer.set(n / t.size.width * 2 - 1, -(r / t.size.height) * 2 + 1), t.raycaster.setFromCamera(t.pointer, t.camera);
				} }), te?.(e);
			}
		}).catch(de), fe.current.ready.status === "fulfilled" ? fe.current.render(/*#__PURE__*/ (0, D.jsx)(x, { children: /*#__PURE__*/ (0, D.jsx)(un, {
			set: de,
			children: /*#__PURE__*/ (0, D.jsx)(E.Suspense, {
				fallback: /*#__PURE__*/ (0, D.jsx)(ln, { set: le }),
				children: n ?? null
			})
		}) })) : fe.current.ready.status === "pending" && me(fe.current.ready));
	}), E.useEffect(() => {
		let e = he.current?.get(), t = ge();
		e && t && e.events.connected !== t && (e.events.connect == null || e.events.connect(t));
	}), E.useEffect(() => {
		let e = ie.current;
		return () => {
			var t;
			e.isConnected || (t = fe.current) == null || t.unmount();
		};
	}, []), /*#__PURE__*/ (0, D.jsxs)("div", {
		ref: ae,
		style: {
			position: "relative",
			width: "100%",
			height: "100%",
			overflow: "hidden",
			pointerEvents: c ? "none" : "auto",
			...a
		},
		...ne,
		children: [/*#__PURE__*/ (0, D.jsx)("div", {
			ref: S,
			style: {
				width: "100%",
				height: "100%"
			},
			children: /*#__PURE__*/ (0, D.jsx)("canvas", {
				ref: ie,
				style: { display: "block" },
				children: r
			})
		}), pe]
	});
}
function Mi(e) {
	return /*#__PURE__*/ (0, D.jsx)(Jt, { children: /*#__PURE__*/ (0, D.jsx)(ji, { ...e }) });
}
// node_modules/three/examples/jsm/utils/BufferGeometryUtils.js
function Ni(e, t) {
	if (t === et) return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."), e;
	if (t === Qe || t === $e) {
		let n = e.getIndex();
		if (n === null) {
			let t = [], r = e.getAttribute("position");
			if (r !== void 0) {
				for (let e = 0; e < r.count; e++) t.push(e);
				e.setIndex(t), n = e.getIndex();
			} else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."), e;
		}
		let r = n.count - 2, i = [];
		if (t === Qe) for (let e = 1; e <= r; e++) i.push(n.getX(0)), i.push(n.getX(e)), i.push(n.getX(e + 1));
		else for (let e = 0; e < r; e++) e % 2 == 0 ? (i.push(n.getX(e)), i.push(n.getX(e + 1)), i.push(n.getX(e + 2))) : (i.push(n.getX(e + 2)), i.push(n.getX(e + 1)), i.push(n.getX(e)));
		i.length / 3 !== r && console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");
		let a = e.clone();
		return a.setIndex(i), a.clearGroups(), a;
	}
	return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:", t), e;
}
// node_modules/three/examples/jsm/loaders/GLTFLoader.js
var Pi = class extends _e {
	constructor(e) {
		super(e), this.dracoLoader = null, this.ktx2Loader = null, this.meshoptDecoder = null, this.pluginCallbacks = [], this.register(function(e) {
			return new zi(e);
		}), this.register(function(e) {
			return new Bi(e);
		}), this.register(function(e) {
			return new Yi(e);
		}), this.register(function(e) {
			return new Xi(e);
		}), this.register(function(e) {
			return new Zi(e);
		}), this.register(function(e) {
			return new Hi(e);
		}), this.register(function(e) {
			return new Ui(e);
		}), this.register(function(e) {
			return new Wi(e);
		}), this.register(function(e) {
			return new Gi(e);
		}), this.register(function(e) {
			return new Ri(e);
		}), this.register(function(e) {
			return new Ki(e);
		}), this.register(function(e) {
			return new Vi(e);
		}), this.register(function(e) {
			return new Ji(e);
		}), this.register(function(e) {
			return new qi(e);
		}), this.register(function(e) {
			return new Ii(e);
		}), this.register(function(e) {
			return new Qi(e);
		}), this.register(function(e) {
			return new $i(e);
		});
	}
	load(e, t, n, r) {
		let i = this, a;
		if (this.resourcePath !== "") a = this.resourcePath;
		else if (this.path !== "") {
			let t = ve.extractUrlBase(e);
			a = ve.resolveURL(t, this.path);
		} else a = ve.extractUrlBase(e);
		this.manager.itemStart(e);
		let o = function(t) {
			r ? r(t) : console.error(t), i.manager.itemError(e), i.manager.itemEnd(e);
		}, s = new v(this.manager);
		s.setPath(this.path), s.setResponseType("arraybuffer"), s.setRequestHeader(this.requestHeader), s.setWithCredentials(this.withCredentials), s.load(e, function(n) {
			try {
				i.parse(n, a, function(n) {
					t(n), i.manager.itemEnd(e);
				}, o);
			} catch (e) {
				o(e);
			}
		}, n, o);
	}
	setDRACOLoader(e) {
		return this.dracoLoader = e, this;
	}
	setKTX2Loader(e) {
		return this.ktx2Loader = e, this;
	}
	setMeshoptDecoder(e) {
		return this.meshoptDecoder = e, this;
	}
	register(e) {
		return this.pluginCallbacks.indexOf(e) === -1 && this.pluginCallbacks.push(e), this;
	}
	unregister(e) {
		return this.pluginCallbacks.indexOf(e) !== -1 && this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e), 1), this;
	}
	parse(e, t, n, r) {
		let i, a = {}, o = {}, s = new TextDecoder();
		if (typeof e == "string") i = JSON.parse(e);
		else if (e instanceof ArrayBuffer) {
			if (s.decode(new Uint8Array(e, 0, 4)) === ea) {
				try {
					a[k.KHR_BINARY_GLTF] = new ra(e);
				} catch (e) {
					r && r(e);
					return;
				}
				i = JSON.parse(a[k.KHR_BINARY_GLTF].content);
			} else i = JSON.parse(s.decode(e));
		} else i = e;
		if (i.asset === void 0 || i.asset.version[0] < 2) {
			r && r(/* @__PURE__ */ Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));
			return;
		}
		let c = new Da(i, {
			path: t || this.resourcePath || "",
			crossOrigin: this.crossOrigin,
			requestHeader: this.requestHeader,
			manager: this.manager,
			ktx2Loader: this.ktx2Loader,
			meshoptDecoder: this.meshoptDecoder
		});
		c.fileLoader.setRequestHeader(this.requestHeader);
		for (let e = 0; e < this.pluginCallbacks.length; e++) {
			let t = this.pluginCallbacks[e](c);
			t.name || console.error("THREE.GLTFLoader: Invalid plugin found: missing name"), o[t.name] = t, a[t.name] = !0;
		}
		if (i.extensionsUsed) for (let e = 0; e < i.extensionsUsed.length; ++e) {
			let t = i.extensionsUsed[e], n = i.extensionsRequired || [];
			switch (t) {
				case k.KHR_MATERIALS_UNLIT:
					a[t] = new Li();
					break;
				case k.KHR_DRACO_MESH_COMPRESSION:
					a[t] = new ia(i, this.dracoLoader);
					break;
				case k.KHR_TEXTURE_TRANSFORM:
					a[t] = new aa();
					break;
				case k.KHR_MESH_QUANTIZATION:
					a[t] = new oa();
					break;
				default: n.indexOf(t) >= 0 && o[t] === void 0 && console.warn("THREE.GLTFLoader: Unknown extension \"" + t + "\".");
			}
		}
		c.setExtensions(a), c.setPlugins(o), c.parse(n, r);
	}
	parseAsync(e, t) {
		let n = this;
		return new Promise(function(r, i) {
			n.parse(e, t, r, i);
		});
	}
};
function Fi() {
	let e = {};
	return {
		get: function(t) {
			return e[t];
		},
		add: function(t, n) {
			e[t] = n;
		},
		remove: function(t) {
			delete e[t];
		},
		removeAll: function() {
			e = {};
		}
	};
}
var k = {
	KHR_BINARY_GLTF: "KHR_binary_glTF",
	KHR_DRACO_MESH_COMPRESSION: "KHR_draco_mesh_compression",
	KHR_LIGHTS_PUNCTUAL: "KHR_lights_punctual",
	KHR_MATERIALS_CLEARCOAT: "KHR_materials_clearcoat",
	KHR_MATERIALS_DISPERSION: "KHR_materials_dispersion",
	KHR_MATERIALS_IOR: "KHR_materials_ior",
	KHR_MATERIALS_SHEEN: "KHR_materials_sheen",
	KHR_MATERIALS_SPECULAR: "KHR_materials_specular",
	KHR_MATERIALS_TRANSMISSION: "KHR_materials_transmission",
	KHR_MATERIALS_IRIDESCENCE: "KHR_materials_iridescence",
	KHR_MATERIALS_ANISOTROPY: "KHR_materials_anisotropy",
	KHR_MATERIALS_UNLIT: "KHR_materials_unlit",
	KHR_MATERIALS_VOLUME: "KHR_materials_volume",
	KHR_TEXTURE_BASISU: "KHR_texture_basisu",
	KHR_TEXTURE_TRANSFORM: "KHR_texture_transform",
	KHR_MESH_QUANTIZATION: "KHR_mesh_quantization",
	KHR_MATERIALS_EMISSIVE_STRENGTH: "KHR_materials_emissive_strength",
	EXT_MATERIALS_BUMP: "EXT_materials_bump",
	EXT_TEXTURE_WEBP: "EXT_texture_webp",
	EXT_TEXTURE_AVIF: "EXT_texture_avif",
	EXT_MESHOPT_COMPRESSION: "EXT_meshopt_compression",
	EXT_MESH_GPU_INSTANCING: "EXT_mesh_gpu_instancing"
}, Ii = class {
	constructor(e) {
		this.parser = e, this.name = k.KHR_LIGHTS_PUNCTUAL, this.cache = {
			refs: {},
			uses: {}
		};
	}
	_markDefs() {
		let e = this.parser, t = this.parser.json.nodes || [];
		for (let n = 0, r = t.length; n < r; n++) {
			let r = t[n];
			r.extensions && r.extensions[this.name] && r.extensions[this.name].light !== void 0 && e._addNodeRef(this.cache, r.extensions[this.name].light);
		}
	}
	_loadLight(e) {
		let t = this.parser, n = "light:" + e, r = t.cache.get(n);
		if (r) return r;
		let i = t.json, a = ((i.extensions && i.extensions[this.name] || {}).lights || [])[e], o, s = new m(0xffffff);
		a.color !== void 0 && s.setRGB(a.color[0], a.color[1], a.color[2], he);
		let c = a.range === void 0 ? 0 : a.range;
		switch (a.type) {
			case "directional":
				o = new g(s), o.target.position.set(0, 0, -1), o.add(o.target);
				break;
			case "point":
				o = new Ne(s), o.distance = c;
				break;
			case "spot":
				o = new Ye(s), o.distance = c, a.spot = a.spot || {}, a.spot.innerConeAngle = a.spot.innerConeAngle === void 0 ? 0 : a.spot.innerConeAngle, a.spot.outerConeAngle = a.spot.outerConeAngle === void 0 ? Math.PI / 4 : a.spot.outerConeAngle, o.angle = a.spot.outerConeAngle, o.penumbra = 1 - a.spot.innerConeAngle / a.spot.outerConeAngle, o.target.position.set(0, 0, -1), o.add(o.target);
				break;
			default: throw Error("THREE.GLTFLoader: Unexpected light type: " + a.type);
		}
		return o.position.set(0, 0, 0), o.decay = 2, ya(o, a), a.intensity !== void 0 && (o.intensity = a.intensity), o.name = t.createUniqueName(a.name || "light_" + e), r = Promise.resolve(o), t.cache.add(n, r), r;
	}
	getDependency(e, t) {
		if (e === "light") return this._loadLight(t);
	}
	createNodeAttachment(e) {
		let t = this, n = this.parser, r = n.json.nodes[e], i = (r.extensions && r.extensions[this.name] || {}).light;
		return i === void 0 ? null : this._loadLight(i).then(function(e) {
			return n._getNodeRef(t.cache, i, e);
		});
	}
}, Li = class {
	constructor() {
		this.name = k.KHR_MATERIALS_UNLIT;
	}
	getMaterialType() {
		return Ce;
	}
	extendParams(e, t, n) {
		let r = [];
		e.color = new m(1, 1, 1), e.opacity = 1;
		let i = t.pbrMetallicRoughness;
		if (i) {
			if (Array.isArray(i.baseColorFactor)) {
				let t = i.baseColorFactor;
				e.color.setRGB(t[0], t[1], t[2], he), e.opacity = t[3];
			}
			i.baseColorTexture !== void 0 && r.push(n.assignTexture(e, "map", i.baseColorTexture, He));
		}
		return Promise.all(r);
	}
}, Ri = class {
	constructor(e) {
		this.parser = e, this.name = k.KHR_MATERIALS_EMISSIVE_STRENGTH;
	}
	extendMaterialParams(e, t) {
		let n = this.parser.json.materials[e];
		if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
		let r = n.extensions[this.name].emissiveStrength;
		return r !== void 0 && (t.emissiveIntensity = r), Promise.resolve();
	}
}, zi = class {
	constructor(e) {
		this.parser = e, this.name = k.KHR_MATERIALS_CLEARCOAT;
	}
	getMaterialType(e) {
		let t = this.parser.json.materials[e];
		return !t.extensions || !t.extensions[this.name] ? null : we;
	}
	extendMaterialParams(e, t) {
		let n = this.parser, r = n.json.materials[e];
		if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
		let i = [], a = r.extensions[this.name];
		if (a.clearcoatFactor !== void 0 && (t.clearcoat = a.clearcoatFactor), a.clearcoatTexture !== void 0 && i.push(n.assignTexture(t, "clearcoatMap", a.clearcoatTexture)), a.clearcoatRoughnessFactor !== void 0 && (t.clearcoatRoughness = a.clearcoatRoughnessFactor), a.clearcoatRoughnessTexture !== void 0 && i.push(n.assignTexture(t, "clearcoatRoughnessMap", a.clearcoatRoughnessTexture)), a.clearcoatNormalTexture !== void 0 && (i.push(n.assignTexture(t, "clearcoatNormalMap", a.clearcoatNormalTexture)), a.clearcoatNormalTexture.scale !== void 0)) {
			let e = a.clearcoatNormalTexture.scale;
			t.clearcoatNormalScale = new nt(e, e);
		}
		return Promise.all(i);
	}
}, Bi = class {
	constructor(e) {
		this.parser = e, this.name = k.KHR_MATERIALS_DISPERSION;
	}
	getMaterialType(e) {
		let t = this.parser.json.materials[e];
		return !t.extensions || !t.extensions[this.name] ? null : we;
	}
	extendMaterialParams(e, t) {
		let n = this.parser.json.materials[e];
		if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
		let r = n.extensions[this.name];
		return t.dispersion = r.dispersion === void 0 ? 0 : r.dispersion, Promise.resolve();
	}
}, Vi = class {
	constructor(e) {
		this.parser = e, this.name = k.KHR_MATERIALS_IRIDESCENCE;
	}
	getMaterialType(e) {
		let t = this.parser.json.materials[e];
		return !t.extensions || !t.extensions[this.name] ? null : we;
	}
	extendMaterialParams(e, t) {
		let n = this.parser, r = n.json.materials[e];
		if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
		let i = [], a = r.extensions[this.name];
		return a.iridescenceFactor !== void 0 && (t.iridescence = a.iridescenceFactor), a.iridescenceTexture !== void 0 && i.push(n.assignTexture(t, "iridescenceMap", a.iridescenceTexture)), a.iridescenceIor !== void 0 && (t.iridescenceIOR = a.iridescenceIor), t.iridescenceThicknessRange === void 0 && (t.iridescenceThicknessRange = [100, 400]), a.iridescenceThicknessMinimum !== void 0 && (t.iridescenceThicknessRange[0] = a.iridescenceThicknessMinimum), a.iridescenceThicknessMaximum !== void 0 && (t.iridescenceThicknessRange[1] = a.iridescenceThicknessMaximum), a.iridescenceThicknessTexture !== void 0 && i.push(n.assignTexture(t, "iridescenceThicknessMap", a.iridescenceThicknessTexture)), Promise.all(i);
	}
}, Hi = class {
	constructor(e) {
		this.parser = e, this.name = k.KHR_MATERIALS_SHEEN;
	}
	getMaterialType(e) {
		let t = this.parser.json.materials[e];
		return !t.extensions || !t.extensions[this.name] ? null : we;
	}
	extendMaterialParams(e, t) {
		let n = this.parser, r = n.json.materials[e];
		if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
		let i = [];
		t.sheenColor = new m(0, 0, 0), t.sheenRoughness = 0, t.sheen = 1;
		let a = r.extensions[this.name];
		if (a.sheenColorFactor !== void 0) {
			let e = a.sheenColorFactor;
			t.sheenColor.setRGB(e[0], e[1], e[2], he);
		}
		return a.sheenRoughnessFactor !== void 0 && (t.sheenRoughness = a.sheenRoughnessFactor), a.sheenColorTexture !== void 0 && i.push(n.assignTexture(t, "sheenColorMap", a.sheenColorTexture, He)), a.sheenRoughnessTexture !== void 0 && i.push(n.assignTexture(t, "sheenRoughnessMap", a.sheenRoughnessTexture)), Promise.all(i);
	}
}, Ui = class {
	constructor(e) {
		this.parser = e, this.name = k.KHR_MATERIALS_TRANSMISSION;
	}
	getMaterialType(e) {
		let t = this.parser.json.materials[e];
		return !t.extensions || !t.extensions[this.name] ? null : we;
	}
	extendMaterialParams(e, t) {
		let n = this.parser, r = n.json.materials[e];
		if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
		let i = [], a = r.extensions[this.name];
		return a.transmissionFactor !== void 0 && (t.transmission = a.transmissionFactor), a.transmissionTexture !== void 0 && i.push(n.assignTexture(t, "transmissionMap", a.transmissionTexture)), Promise.all(i);
	}
}, Wi = class {
	constructor(e) {
		this.parser = e, this.name = k.KHR_MATERIALS_VOLUME;
	}
	getMaterialType(e) {
		let t = this.parser.json.materials[e];
		return !t.extensions || !t.extensions[this.name] ? null : we;
	}
	extendMaterialParams(e, t) {
		let n = this.parser, r = n.json.materials[e];
		if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
		let i = [], a = r.extensions[this.name];
		t.thickness = a.thicknessFactor === void 0 ? 0 : a.thicknessFactor, a.thicknessTexture !== void 0 && i.push(n.assignTexture(t, "thicknessMap", a.thicknessTexture)), t.attenuationDistance = a.attenuationDistance || 1e400;
		let o = a.attenuationColor || [
			1,
			1,
			1
		];
		return t.attenuationColor = new m().setRGB(o[0], o[1], o[2], he), Promise.all(i);
	}
}, Gi = class {
	constructor(e) {
		this.parser = e, this.name = k.KHR_MATERIALS_IOR;
	}
	getMaterialType(e) {
		let t = this.parser.json.materials[e];
		return !t.extensions || !t.extensions[this.name] ? null : we;
	}
	extendMaterialParams(e, t) {
		let n = this.parser.json.materials[e];
		if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
		let r = n.extensions[this.name];
		return t.ior = r.ior === void 0 ? 1.5 : r.ior, Promise.resolve();
	}
}, Ki = class {
	constructor(e) {
		this.parser = e, this.name = k.KHR_MATERIALS_SPECULAR;
	}
	getMaterialType(e) {
		let t = this.parser.json.materials[e];
		return !t.extensions || !t.extensions[this.name] ? null : we;
	}
	extendMaterialParams(e, t) {
		let n = this.parser, r = n.json.materials[e];
		if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
		let i = [], a = r.extensions[this.name];
		t.specularIntensity = a.specularFactor === void 0 ? 1 : a.specularFactor, a.specularTexture !== void 0 && i.push(n.assignTexture(t, "specularIntensityMap", a.specularTexture));
		let o = a.specularColorFactor || [
			1,
			1,
			1
		];
		return t.specularColor = new m().setRGB(o[0], o[1], o[2], he), a.specularColorTexture !== void 0 && i.push(n.assignTexture(t, "specularColorMap", a.specularColorTexture, He)), Promise.all(i);
	}
}, qi = class {
	constructor(e) {
		this.parser = e, this.name = k.EXT_MATERIALS_BUMP;
	}
	getMaterialType(e) {
		let t = this.parser.json.materials[e];
		return !t.extensions || !t.extensions[this.name] ? null : we;
	}
	extendMaterialParams(e, t) {
		let n = this.parser, r = n.json.materials[e];
		if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
		let i = [], a = r.extensions[this.name];
		return t.bumpScale = a.bumpFactor === void 0 ? 1 : a.bumpFactor, a.bumpTexture !== void 0 && i.push(n.assignTexture(t, "bumpMap", a.bumpTexture)), Promise.all(i);
	}
}, Ji = class {
	constructor(e) {
		this.parser = e, this.name = k.KHR_MATERIALS_ANISOTROPY;
	}
	getMaterialType(e) {
		let t = this.parser.json.materials[e];
		return !t.extensions || !t.extensions[this.name] ? null : we;
	}
	extendMaterialParams(e, t) {
		let n = this.parser, r = n.json.materials[e];
		if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
		let i = [], a = r.extensions[this.name];
		return a.anisotropyStrength !== void 0 && (t.anisotropy = a.anisotropyStrength), a.anisotropyRotation !== void 0 && (t.anisotropyRotation = a.anisotropyRotation), a.anisotropyTexture !== void 0 && i.push(n.assignTexture(t, "anisotropyMap", a.anisotropyTexture)), Promise.all(i);
	}
}, Yi = class {
	constructor(e) {
		this.parser = e, this.name = k.KHR_TEXTURE_BASISU;
	}
	loadTexture(e) {
		let t = this.parser, n = t.json, r = n.textures[e];
		if (!r.extensions || !r.extensions[this.name]) return null;
		let i = r.extensions[this.name], a = t.options.ktx2Loader;
		if (!a) {
			if (n.extensionsRequired && n.extensionsRequired.indexOf(this.name) >= 0) throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");
			return null;
		}
		return t.loadTextureImage(e, i.source, a);
	}
}, Xi = class {
	constructor(e) {
		this.parser = e, this.name = k.EXT_TEXTURE_WEBP, this.isSupported = null;
	}
	loadTexture(e) {
		let t = this.name, n = this.parser, r = n.json, i = r.textures[e];
		if (!i.extensions || !i.extensions[t]) return null;
		let a = i.extensions[t], o = r.images[a.source], s = n.textureLoader;
		if (o.uri) {
			let e = n.options.manager.getHandler(o.uri);
			e !== null && (s = e);
		}
		return this.detectSupport().then(function(i) {
			if (i) return n.loadTextureImage(e, a.source, s);
			if (r.extensionsRequired && r.extensionsRequired.indexOf(t) >= 0) throw Error("THREE.GLTFLoader: WebP required by asset but unsupported.");
			return n.loadTexture(e);
		});
	}
	detectSupport() {
		return this.isSupported ||= new Promise(function(e) {
			let t = new Image();
			t.src = "data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA", t.onload = t.onerror = function() {
				e(t.height === 1);
			};
		}), this.isSupported;
	}
}, Zi = class {
	constructor(e) {
		this.parser = e, this.name = k.EXT_TEXTURE_AVIF, this.isSupported = null;
	}
	loadTexture(e) {
		let t = this.name, n = this.parser, r = n.json, i = r.textures[e];
		if (!i.extensions || !i.extensions[t]) return null;
		let a = i.extensions[t], o = r.images[a.source], s = n.textureLoader;
		if (o.uri) {
			let e = n.options.manager.getHandler(o.uri);
			e !== null && (s = e);
		}
		return this.detectSupport().then(function(i) {
			if (i) return n.loadTextureImage(e, a.source, s);
			if (r.extensionsRequired && r.extensionsRequired.indexOf(t) >= 0) throw Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");
			return n.loadTexture(e);
		});
	}
	detectSupport() {
		return this.isSupported ||= new Promise(function(e) {
			let t = new Image();
			t.src = "data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=", t.onload = t.onerror = function() {
				e(t.height === 1);
			};
		}), this.isSupported;
	}
}, Qi = class {
	constructor(e) {
		this.name = k.EXT_MESHOPT_COMPRESSION, this.parser = e;
	}
	loadBufferView(e) {
		let t = this.parser.json, n = t.bufferViews[e];
		if (n.extensions && n.extensions[this.name]) {
			let e = n.extensions[this.name], r = this.parser.getDependency("buffer", e.buffer), i = this.parser.options.meshoptDecoder;
			if (!i || !i.supported) {
				if (t.extensionsRequired && t.extensionsRequired.indexOf(this.name) >= 0) throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");
				return null;
			}
			return r.then(function(t) {
				let n = e.byteOffset || 0, r = e.byteLength || 0, a = e.count, o = e.byteStride, s = new Uint8Array(t, n, r);
				return i.decodeGltfBufferAsync ? i.decodeGltfBufferAsync(a, o, s, e.mode, e.filter).then(function(e) {
					return e.buffer;
				}) : i.ready.then(function() {
					let t = new ArrayBuffer(a * o);
					return i.decodeGltfBuffer(new Uint8Array(t), a, o, s, e.mode, e.filter), t;
				});
			});
		}
		return null;
	}
}, $i = class {
	constructor(e) {
		this.name = k.EXT_MESH_GPU_INSTANCING, this.parser = e;
	}
	createNodeMesh(e) {
		let t = this.parser.json, n = t.nodes[e];
		if (!n.extensions || !n.extensions[this.name] || n.mesh === void 0) return null;
		let r = t.meshes[n.mesh];
		for (let e of r.primitives) if (e.mode !== ua.TRIANGLES && e.mode !== ua.TRIANGLE_STRIP && e.mode !== ua.TRIANGLE_FAN && e.mode !== void 0) return null;
		let i = n.extensions[this.name].attributes, a = [], o = {};
		for (let e in i) a.push(this.parser.getDependency("accessor", i[e]).then((t) => (o[e] = t, o[e])));
		return a.length < 1 ? null : (a.push(this.parser.createNodeMesh(e)), Promise.all(a).then((e) => {
			let t = e.pop(), n = t.isGroup ? t.children : [t], r = e[0].count, i = [];
			for (let e of n) {
				let t = new xe(), n = new rt(), a = new Le(), s = new rt(1, 1, 1), c = new S(e.geometry, e.material, r);
				for (let e = 0; e < r; e++) o.TRANSLATION && n.fromBufferAttribute(o.TRANSLATION, e), o.ROTATION && a.fromBufferAttribute(o.ROTATION, e), o.SCALE && s.fromBufferAttribute(o.SCALE, e), c.setMatrixAt(e, t.compose(n, a, s));
				for (let t in o) if (t === "_COLOR_0") {
					let e = o[t];
					c.instanceColor = new x(e.array, e.itemSize, e.normalized);
				} else t !== "TRANSLATION" && t !== "ROTATION" && t !== "SCALE" && e.geometry.setAttribute(t, o[t]);
				Ae.prototype.copy.call(c, e), this.parser.assignFinalMaterial(c), i.push(c);
			}
			return t.isGroup ? (t.clear(), t.add(...i), t) : i[0];
		}));
	}
}, ea = "glTF", ta = 12, na = {
	JSON: 0x4e4f534a,
	BIN: 5130562
}, ra = class {
	constructor(e) {
		this.name = k.KHR_BINARY_GLTF, this.content = null, this.body = null;
		let t = new DataView(e, 0, ta), n = new TextDecoder();
		if (this.header = {
			magic: n.decode(new Uint8Array(e.slice(0, 4))),
			version: t.getUint32(4, !0),
			length: t.getUint32(8, !0)
		}, this.header.magic !== ea) throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");
		if (this.header.version < 2) throw Error("THREE.GLTFLoader: Legacy binary file detected.");
		let r = this.header.length - ta, i = new DataView(e, ta), a = 0;
		for (; a < r;) {
			let t = i.getUint32(a, !0);
			a += 4;
			let r = i.getUint32(a, !0);
			if (a += 4, r === na.JSON) {
				let r = new Uint8Array(e, ta + a, t);
				this.content = n.decode(r);
			} else if (r === na.BIN) {
				let n = ta + a;
				this.body = e.slice(n, n + t);
			}
			a += t;
		}
		if (this.content === null) throw Error("THREE.GLTFLoader: JSON content not found.");
	}
}, ia = class {
	constructor(e, t) {
		if (!t) throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");
		this.name = k.KHR_DRACO_MESH_COMPRESSION, this.json = e, this.dracoLoader = t, this.dracoLoader.preload();
	}
	decodePrimitive(e, t) {
		let n = this.json, r = this.dracoLoader, i = e.extensions[this.name].bufferView, a = e.extensions[this.name].attributes, o = {}, s = {}, c = {};
		for (let e in a) {
			let t = j[e] || e.toLowerCase();
			o[t] = a[e];
		}
		for (let t in e.attributes) {
			let r = j[t] || t.toLowerCase();
			if (a[t] !== void 0) {
				let i = n.accessors[e.attributes[t]];
				c[r] = da[i.componentType].name, s[r] = i.normalized === !0;
			}
		}
		return t.getDependency("bufferView", i).then(function(e) {
			return new Promise(function(t, n) {
				r.decodeDracoFile(e, function(e) {
					for (let t in e.attributes) {
						let n = e.attributes[t], r = s[t];
						r !== void 0 && (n.normalized = r);
					}
					t(e);
				}, o, c, he, n);
			});
		});
	}
}, aa = class {
	constructor() {
		this.name = k.KHR_TEXTURE_TRANSFORM;
	}
	extendTexture(e, t) {
		return (t.texCoord === void 0 || t.texCoord === e.channel) && t.offset === void 0 && t.rotation === void 0 && t.scale === void 0 || (e = e.clone(), t.texCoord !== void 0 && (e.channel = t.texCoord), t.offset !== void 0 && e.offset.fromArray(t.offset), t.rotation !== void 0 && (e.rotation = t.rotation), t.scale !== void 0 && e.repeat.fromArray(t.scale), e.needsUpdate = !0), e;
	}
}, oa = class {
	constructor() {
		this.name = k.KHR_MESH_QUANTIZATION;
	}
}, sa = class extends ae {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
	copySampleValue_(e) {
		let t = this.resultBuffer, n = this.sampleValues, r = this.valueSize, i = e * r * 3 + r;
		for (let e = 0; e !== r; e++) t[e] = n[i + e];
		return t;
	}
	interpolate_(e, t, n, r) {
		let i = this.resultBuffer, a = this.sampleValues, o = this.valueSize, s = o * 2, c = o * 3, l = r - t, u = (n - t) / l, d = u * u, f = d * u, p = e * c, m = p - c, h = -2 * f + 3 * d, g = f - d, _ = 1 - h, v = g - d + u;
		for (let e = 0; e !== o; e++) {
			let t = a[m + e + o], n = a[m + e + s] * l, r = a[p + e + o], c = a[p + e] * l;
			i[e] = _ * t + v * n + h * r + g * c;
		}
		return i;
	}
}, ca = new Le(), la = class extends sa {
	interpolate_(e, t, n, r) {
		let i = super.interpolate_(e, t, n, r);
		return ca.fromArray(i).normalize().toArray(i), i;
	}
}, ua = {
	FLOAT: 5126,
	FLOAT_MAT3: 35675,
	FLOAT_MAT4: 35676,
	FLOAT_VEC2: 35664,
	FLOAT_VEC3: 35665,
	FLOAT_VEC4: 35666,
	LINEAR: 9729,
	REPEAT: 10497,
	SAMPLER_2D: 35678,
	POINTS: 0,
	LINES: 1,
	LINE_LOOP: 2,
	LINE_STRIP: 3,
	TRIANGLES: 4,
	TRIANGLE_STRIP: 5,
	TRIANGLE_FAN: 6,
	UNSIGNED_BYTE: 5121,
	UNSIGNED_SHORT: 5123
}, da = {
	5120: Int8Array,
	5121: Uint8Array,
	5122: Int16Array,
	5123: Uint16Array,
	5125: Uint32Array,
	5126: Float32Array
}, fa = {
	9728: Te,
	9729: fe,
	9984: De,
	9985: me,
	9986: Ee,
	9987: pe
}, pa = {
	33071: f,
	33648: w,
	10497: Ve
}, A = {
	SCALAR: 1,
	VEC2: 2,
	VEC3: 3,
	VEC4: 4,
	MAT2: 4,
	MAT3: 9,
	MAT4: 16
}, j = {
	POSITION: "position",
	NORMAL: "normal",
	TANGENT: "tangent",
	TEXCOORD_0: "uv",
	TEXCOORD_1: "uv1",
	TEXCOORD_2: "uv2",
	TEXCOORD_3: "uv3",
	COLOR_0: "color",
	WEIGHTS_0: "skinWeight",
	JOINTS_0: "skinIndex"
}, ma = {
	scale: "scale",
	translation: "position",
	rotation: "quaternion",
	weights: "morphTargetInfluences"
}, ha = {
	CUBICSPLINE: void 0,
	LINEAR: se,
	STEP: oe
}, ga = {
	OPAQUE: "OPAQUE",
	MASK: "MASK",
	BLEND: "BLEND"
};
function _a(e) {
	return e.DefaultMaterial === void 0 && (e.DefaultMaterial = new C({
		color: 0xffffff,
		emissive: 0,
		metalness: 1,
		roughness: 1,
		transparent: !1,
		depthTest: !0,
		side: b
	})), e.DefaultMaterial;
}
function va(e, t, n) {
	for (let r in n.extensions) e[r] === void 0 && (t.userData.gltfExtensions = t.userData.gltfExtensions || {}, t.userData.gltfExtensions[r] = n.extensions[r]);
}
function ya(e, t) {
	t.extras !== void 0 && (typeof t.extras == "object" ? Object.assign(e.userData, t.extras) : console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, " + t.extras));
}
function ba(e, t, n) {
	let r = !1, i = !1, a = !1;
	for (let e = 0, n = t.length; e < n; e++) {
		let n = t[e];
		if (n.POSITION !== void 0 && (r = !0), n.NORMAL !== void 0 && (i = !0), n.COLOR_0 !== void 0 && (a = !0), r && i && a) break;
	}
	if (!r && !i && !a) return Promise.resolve(e);
	let o = [], s = [], c = [];
	for (let l = 0, u = t.length; l < u; l++) {
		let u = t[l];
		if (r) {
			let t = u.POSITION === void 0 ? e.attributes.position : n.getDependency("accessor", u.POSITION);
			o.push(t);
		}
		if (i) {
			let t = u.NORMAL === void 0 ? e.attributes.normal : n.getDependency("accessor", u.NORMAL);
			s.push(t);
		}
		if (a) {
			let t = u.COLOR_0 === void 0 ? e.attributes.color : n.getDependency("accessor", u.COLOR_0);
			c.push(t);
		}
	}
	return Promise.all([
		Promise.all(o),
		Promise.all(s),
		Promise.all(c)
	]).then(function(t) {
		let n = t[0], o = t[1], s = t[2];
		return r && (e.morphAttributes.position = n), i && (e.morphAttributes.normal = o), a && (e.morphAttributes.color = s), e.morphTargetsRelative = !0, e;
	});
}
function xa(e, t) {
	if (e.updateMorphTargets(), t.weights !== void 0) for (let n = 0, r = t.weights.length; n < r; n++) e.morphTargetInfluences[n] = t.weights[n];
	if (t.extras && Array.isArray(t.extras.targetNames)) {
		let n = t.extras.targetNames;
		if (e.morphTargetInfluences.length === n.length) {
			e.morphTargetDictionary = {};
			for (let t = 0, r = n.length; t < r; t++) e.morphTargetDictionary[n[t]] = t;
		} else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.");
	}
}
function Sa(e) {
	let t, n = e.extensions && e.extensions[k.KHR_DRACO_MESH_COMPRESSION];
	if (t = n ? "draco:" + n.bufferView + ":" + n.indices + ":" + Ca(n.attributes) : e.indices + ":" + Ca(e.attributes) + ":" + e.mode, e.targets !== void 0) for (let n = 0, r = e.targets.length; n < r; n++) t += ":" + Ca(e.targets[n]);
	return t;
}
function Ca(e) {
	let t = "", n = Object.keys(e).sort();
	for (let r = 0, i = n.length; r < i; r++) t += n[r] + ":" + e[n[r]] + ";";
	return t;
}
function wa(e) {
	switch (e) {
		case Int8Array: return 1 / 127;
		case Uint8Array: return 1 / 255;
		case Int16Array: return 1 / 32767;
		case Uint16Array: return 1 / 65535;
		default: throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.");
	}
}
function Ta(e) {
	return e.search(/\.jpe?g($|\?)/i) > 0 || e.search(/^data\:image\/jpeg/) === 0 ? "image/jpeg" : e.search(/\.webp($|\?)/i) > 0 || e.search(/^data\:image\/webp/) === 0 ? "image/webp" : e.search(/\.ktx2($|\?)/i) > 0 || e.search(/^data\:image\/ktx2/) === 0 ? "image/ktx2" : "image/png";
}
var Ea = new xe(), Da = class {
	constructor(e = {}, t = {}) {
		this.json = e, this.extensions = {}, this.plugins = {}, this.options = t, this.cache = new Fi(), this.associations = /* @__PURE__ */ new Map(), this.primitiveCache = {}, this.nodeCache = {}, this.meshCache = {
			refs: {},
			uses: {}
		}, this.cameraCache = {
			refs: {},
			uses: {}
		}, this.lightCache = {
			refs: {},
			uses: {}
		}, this.sourceCache = {}, this.textureCache = {}, this.nodeNamesUsed = {};
		let n = !1, r = -1, i = !1, a = -1;
		if (typeof navigator < "u") {
			let e = navigator.userAgent;
			n = /^((?!chrome|android).)*safari/i.test(e) === !0;
			let t = e.match(/Version\/(\d+)/);
			r = n && t ? parseInt(t[1], 10) : -1, i = e.indexOf("Firefox") > -1, a = i ? e.match(/Firefox\/([0-9]+)\./)[1] : -1;
		}
		this.textureLoader = typeof createImageBitmap > "u" || n && r < 17 || i && a < 98 ? new Ze(this.options.manager) : new ne(this.options.manager), this.textureLoader.setCrossOrigin(this.options.crossOrigin), this.textureLoader.setRequestHeader(this.options.requestHeader), this.fileLoader = new v(this.options.manager), this.fileLoader.setResponseType("arraybuffer"), this.options.crossOrigin === "use-credentials" && this.fileLoader.setWithCredentials(!0);
	}
	setExtensions(e) {
		this.extensions = e;
	}
	setPlugins(e) {
		this.plugins = e;
	}
	parse(e, t) {
		let n = this, r = this.json, i = this.extensions;
		this.cache.removeAll(), this.nodeCache = {}, this._invokeAll(function(e) {
			return e._markDefs && e._markDefs();
		}), Promise.all(this._invokeAll(function(e) {
			return e.beforeRoot && e.beforeRoot();
		})).then(function() {
			return Promise.all([
				n.getDependencies("scene"),
				n.getDependencies("animation"),
				n.getDependencies("camera")
			]);
		}).then(function(t) {
			let a = {
				scene: t[0][r.scene || 0],
				scenes: t[0],
				animations: t[1],
				cameras: t[2],
				asset: r.asset,
				parser: n,
				userData: {}
			};
			return va(i, a, r), ya(a, r), Promise.all(n._invokeAll(function(e) {
				return e.afterRoot && e.afterRoot(a);
			})).then(function() {
				for (let e of a.scenes) e.updateMatrixWorld();
				e(a);
			});
		}).catch(t);
	}
	_markDefs() {
		let e = this.json.nodes || [], t = this.json.skins || [], n = this.json.meshes || [];
		for (let n = 0, r = t.length; n < r; n++) {
			let r = t[n].joints;
			for (let t = 0, n = r.length; t < n; t++) e[r[t]].isBone = !0;
		}
		for (let t = 0, r = e.length; t < r; t++) {
			let r = e[t];
			r.mesh !== void 0 && (this._addNodeRef(this.meshCache, r.mesh), r.skin !== void 0 && (n[r.mesh].isSkinnedMesh = !0)), r.camera !== void 0 && this._addNodeRef(this.cameraCache, r.camera);
		}
	}
	_addNodeRef(e, t) {
		t !== void 0 && (e.refs[t] === void 0 && (e.refs[t] = e.uses[t] = 0), e.refs[t]++);
	}
	_getNodeRef(e, t, n) {
		if (e.refs[t] <= 1) return n;
		let r = n.clone(), i = (e, t) => {
			let n = this.associations.get(e);
			n != null && this.associations.set(t, n);
			for (let [n, r] of e.children.entries()) i(r, t.children[n]);
		};
		return i(n, r), r.name += "_instance_" + e.uses[t]++, r;
	}
	_invokeOne(e) {
		let t = Object.values(this.plugins);
		t.push(this);
		for (let n = 0; n < t.length; n++) {
			let r = e(t[n]);
			if (r) return r;
		}
		return null;
	}
	_invokeAll(e) {
		let t = Object.values(this.plugins);
		t.unshift(this);
		let n = [];
		for (let r = 0; r < t.length; r++) {
			let i = e(t[r]);
			i && n.push(i);
		}
		return n;
	}
	getDependency(e, t) {
		let n = e + ":" + t, r = this.cache.get(n);
		if (!r) {
			switch (e) {
				case "scene":
					r = this.loadScene(t);
					break;
				case "node":
					r = this._invokeOne(function(e) {
						return e.loadNode && e.loadNode(t);
					});
					break;
				case "mesh":
					r = this._invokeOne(function(e) {
						return e.loadMesh && e.loadMesh(t);
					});
					break;
				case "accessor":
					r = this.loadAccessor(t);
					break;
				case "bufferView":
					r = this._invokeOne(function(e) {
						return e.loadBufferView && e.loadBufferView(t);
					});
					break;
				case "buffer":
					r = this.loadBuffer(t);
					break;
				case "material":
					r = this._invokeOne(function(e) {
						return e.loadMaterial && e.loadMaterial(t);
					});
					break;
				case "texture":
					r = this._invokeOne(function(e) {
						return e.loadTexture && e.loadTexture(t);
					});
					break;
				case "skin":
					r = this.loadSkin(t);
					break;
				case "animation":
					r = this._invokeOne(function(e) {
						return e.loadAnimation && e.loadAnimation(t);
					});
					break;
				case "camera":
					r = this.loadCamera(t);
					break;
				default: if (r = this._invokeOne(function(n) {
					return n != this && n.getDependency && n.getDependency(e, t);
				}), !r) throw Error("Unknown type: " + e);
			}
			this.cache.add(n, r);
		}
		return r;
	}
	getDependencies(e) {
		let t = this.cache.get(e);
		if (!t) {
			let n = this, r = this.json[e + (e === "mesh" ? "es" : "s")] || [];
			t = Promise.all(r.map(function(t, r) {
				return n.getDependency(e, r);
			})), this.cache.add(e, t);
		}
		return t;
	}
	loadBuffer(e) {
		let t = this.json.buffers[e], n = this.fileLoader;
		if (t.type && t.type !== "arraybuffer") throw Error("THREE.GLTFLoader: " + t.type + " buffer type is not supported.");
		if (t.uri === void 0 && e === 0) return Promise.resolve(this.extensions[k.KHR_BINARY_GLTF].body);
		let r = this.options;
		return new Promise(function(e, i) {
			n.load(ve.resolveURL(t.uri, r.path), e, void 0, function() {
				i(/* @__PURE__ */ Error("THREE.GLTFLoader: Failed to load buffer \"" + t.uri + "\"."));
			});
		});
	}
	loadBufferView(e) {
		let t = this.json.bufferViews[e];
		return this.getDependency("buffer", t.buffer).then(function(e) {
			let n = t.byteLength || 0, r = t.byteOffset || 0;
			return e.slice(r, r + n);
		});
	}
	loadAccessor(e) {
		let t = this, n = this.json, r = this.json.accessors[e];
		if (r.bufferView === void 0 && r.sparse === void 0) {
			let e = A[r.type], t = da[r.componentType], n = r.normalized === !0, i = new t(r.count * e);
			return Promise.resolve(new l(i, e, n));
		}
		let i = [];
		return r.bufferView === void 0 ? i.push(null) : i.push(this.getDependency("bufferView", r.bufferView)), r.sparse !== void 0 && (i.push(this.getDependency("bufferView", r.sparse.indices.bufferView)), i.push(this.getDependency("bufferView", r.sparse.values.bufferView))), Promise.all(i).then(function(e) {
			let i = e[0], a = A[r.type], o = da[r.componentType], s = o.BYTES_PER_ELEMENT, c = s * a, u = r.byteOffset || 0, d = r.bufferView === void 0 ? void 0 : n.bufferViews[r.bufferView].byteStride, f = r.normalized === !0, p, m;
			if (d && d !== c) {
				let e = Math.floor(u / d), n = "InterleavedBuffer:" + r.bufferView + ":" + r.componentType + ":" + e + ":" + r.count, c = t.cache.get(n);
				c || (p = new o(i, e * d, r.count * d / s), c = new re(p, d / s), t.cache.add(n, c)), m = new ie(c, a, u % d / s, f);
			} else p = i === null ? new o(r.count * a) : new o(i, u, r.count * a), m = new l(p, a, f);
			if (r.sparse !== void 0) {
				let t = A.SCALAR, n = da[r.sparse.indices.componentType], s = r.sparse.indices.byteOffset || 0, c = r.sparse.values.byteOffset || 0, u = new n(e[1], s, r.sparse.count * t), d = new o(e[2], c, r.sparse.count * a);
				i !== null && (m = new l(m.array.slice(), m.itemSize, m.normalized)), m.normalized = !1;
				for (let e = 0, t = u.length; e < t; e++) {
					let t = u[e];
					if (m.setX(t, d[e * a]), a >= 2 && m.setY(t, d[e * a + 1]), a >= 3 && m.setZ(t, d[e * a + 2]), a >= 4 && m.setW(t, d[e * a + 3]), a >= 5) throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.");
				}
				m.normalized = f;
			}
			return m;
		});
	}
	loadTexture(e) {
		let t = this.json, n = this.options, r = t.textures[e].source, i = t.images[r], a = this.textureLoader;
		if (i.uri) {
			let e = n.manager.getHandler(i.uri);
			e !== null && (a = e);
		}
		return this.loadTextureImage(e, r, a);
	}
	loadTextureImage(e, t, n) {
		let r = this, i = this.json, a = i.textures[e], o = i.images[t], s = (o.uri || o.bufferView) + ":" + a.sampler;
		if (this.textureCache[s]) return this.textureCache[s];
		let c = this.loadImageSource(t, n).then(function(t) {
			t.flipY = !1, t.name = a.name || o.name || "", t.name === "" && typeof o.uri == "string" && o.uri.startsWith("data:image/") === !1 && (t.name = o.uri);
			let n = (i.samplers || {})[a.sampler] || {};
			return t.magFilter = fa[n.magFilter] || fe, t.minFilter = fa[n.minFilter] || pe, t.wrapS = pa[n.wrapS] || Ve, t.wrapT = pa[n.wrapT] || Ve, t.generateMipmaps = !t.isCompressedTexture && t.minFilter !== Te && t.minFilter !== fe, r.associations.set(t, { textures: e }), t;
		}).catch(function() {
			return null;
		});
		return this.textureCache[s] = c, c;
	}
	loadImageSource(e, t) {
		let n = this, r = this.json, i = this.options;
		if (this.sourceCache[e] !== void 0) return this.sourceCache[e].then((e) => e.clone());
		let a = r.images[e], o = self.URL || self.webkitURL, s = a.uri || "", c = !1;
		if (a.bufferView !== void 0) s = n.getDependency("bufferView", a.bufferView).then(function(e) {
			c = !0;
			let t = new Blob([e], { type: a.mimeType });
			return s = o.createObjectURL(t), s;
		});
		else if (a.uri === void 0) throw Error("THREE.GLTFLoader: Image " + e + " is missing URI and bufferView");
		let l = Promise.resolve(s).then(function(e) {
			return new Promise(function(n, r) {
				let a = n;
				t.isImageBitmapLoader === !0 && (a = function(e) {
					let t = new Xe(e);
					t.needsUpdate = !0, n(t);
				}), t.load(ve.resolveURL(e, i.path), a, void 0, r);
			});
		}).then(function(e) {
			return c === !0 && o.revokeObjectURL(s), ya(e, a), e.userData.mimeType = a.mimeType || Ta(a.uri), e;
		}).catch(function(e) {
			throw console.error("THREE.GLTFLoader: Couldn't load texture", s), e;
		});
		return this.sourceCache[e] = l, l;
	}
	assignTexture(e, t, n, r) {
		let i = this;
		return this.getDependency("texture", n.index).then(function(a) {
			if (!a) return null;
			if (n.texCoord !== void 0 && n.texCoord > 0 && (a = a.clone(), a.channel = n.texCoord), i.extensions[k.KHR_TEXTURE_TRANSFORM]) {
				let e = n.extensions === void 0 ? void 0 : n.extensions[k.KHR_TEXTURE_TRANSFORM];
				if (e) {
					let t = i.associations.get(a);
					a = i.extensions[k.KHR_TEXTURE_TRANSFORM].extendTexture(a, e), i.associations.set(a, t);
				}
			}
			return r !== void 0 && (a.colorSpace = r), e[t] = a, a;
		});
	}
	assignFinalMaterial(e) {
		let t = e.geometry, n = e.material, r = t.attributes.tangent === void 0, i = t.attributes.color !== void 0, a = t.attributes.normal === void 0;
		if (e.isPoints) {
			let e = "PointsMaterial:" + n.uuid, t = this.cache.get(e);
			t || (t = new Fe(), ye.prototype.copy.call(t, n), t.color.copy(n.color), t.map = n.map, t.sizeAttenuation = !1, this.cache.add(e, t)), n = t;
		} else if (e.isLine) {
			let e = "LineBasicMaterial:" + n.uuid, t = this.cache.get(e);
			t || (t = new le(), ye.prototype.copy.call(t, n), t.color.copy(n.color), t.map = n.map, this.cache.add(e, t)), n = t;
		}
		if (r || i || a) {
			let e = "ClonedMaterial:" + n.uuid + ":";
			r && (e += "derivative-tangents:"), i && (e += "vertex-colors:"), a && (e += "flat-shading:");
			let t = this.cache.get(e);
			t || (t = n.clone(), i && (t.vertexColors = !0), a && (t.flatShading = !0), r && (t.normalScale && (t.normalScale.y *= -1), t.clearcoatNormalScale && (t.clearcoatNormalScale.y *= -1)), this.cache.add(e, t), this.associations.set(t, this.associations.get(n))), n = t;
		}
		e.material = n;
	}
	getMaterialType() {
		return C;
	}
	loadMaterial(e) {
		let t = this, n = this.json, r = this.extensions, i = n.materials[e], a, o = {}, s = i.extensions || {}, c = [];
		if (s[k.KHR_MATERIALS_UNLIT]) {
			let e = r[k.KHR_MATERIALS_UNLIT];
			a = e.getMaterialType(), c.push(e.extendParams(o, i, t));
		} else {
			let n = i.pbrMetallicRoughness || {};
			if (o.color = new m(1, 1, 1), o.opacity = 1, Array.isArray(n.baseColorFactor)) {
				let e = n.baseColorFactor;
				o.color.setRGB(e[0], e[1], e[2], he), o.opacity = e[3];
			}
			n.baseColorTexture !== void 0 && c.push(t.assignTexture(o, "map", n.baseColorTexture, He)), o.metalness = n.metallicFactor === void 0 ? 1 : n.metallicFactor, o.roughness = n.roughnessFactor === void 0 ? 1 : n.roughnessFactor, n.metallicRoughnessTexture !== void 0 && (c.push(t.assignTexture(o, "metalnessMap", n.metallicRoughnessTexture)), c.push(t.assignTexture(o, "roughnessMap", n.metallicRoughnessTexture))), a = this._invokeOne(function(t) {
				return t.getMaterialType && t.getMaterialType(e);
			}), c.push(Promise.all(this._invokeAll(function(t) {
				return t.extendMaterialParams && t.extendMaterialParams(e, o);
			})));
		}
		i.doubleSided === !0 && (o.side = _);
		let l = i.alphaMode || ga.OPAQUE;
		if (l === ga.BLEND ? (o.transparent = !0, o.depthWrite = !1) : (o.transparent = !1, l === ga.MASK && (o.alphaTest = i.alphaCutoff === void 0 ? .5 : i.alphaCutoff)), i.normalTexture !== void 0 && a !== Ce && (c.push(t.assignTexture(o, "normalMap", i.normalTexture)), o.normalScale = new nt(1, 1), i.normalTexture.scale !== void 0)) {
			let e = i.normalTexture.scale;
			o.normalScale.set(e, e);
		}
		if (i.occlusionTexture !== void 0 && a !== Ce && (c.push(t.assignTexture(o, "aoMap", i.occlusionTexture)), i.occlusionTexture.strength !== void 0 && (o.aoMapIntensity = i.occlusionTexture.strength)), i.emissiveFactor !== void 0 && a !== Ce) {
			let e = i.emissiveFactor;
			o.emissive = new m().setRGB(e[0], e[1], e[2], he);
		}
		return i.emissiveTexture !== void 0 && a !== Ce && c.push(t.assignTexture(o, "emissiveMap", i.emissiveTexture, He)), Promise.all(c).then(function() {
			let n = new a(o);
			return i.name && (n.name = i.name), ya(n, i), t.associations.set(n, { materials: e }), i.extensions && va(r, n, i), n;
		});
	}
	createUniqueName(e) {
		let t = Ie.sanitizeNodeName(e || "");
		return t in this.nodeNamesUsed ? t + "_" + ++this.nodeNamesUsed[t] : (this.nodeNamesUsed[t] = 0, t);
	}
	loadGeometries(e) {
		let t = this, n = this.extensions, r = this.primitiveCache;
		function i(e) {
			return n[k.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e, t).then(function(n) {
				return ka(n, e, t);
			});
		}
		let a = [];
		for (let n = 0, o = e.length; n < o; n++) {
			let o = e[n], s = Sa(o), c = r[s];
			if (c) a.push(c.promise);
			else {
				let e;
				e = o.extensions && o.extensions[k.KHR_DRACO_MESH_COMPRESSION] ? i(o) : ka(new u(), o, t), r[s] = {
					primitive: o,
					promise: e
				}, a.push(e);
			}
		}
		return Promise.all(a);
	}
	loadMesh(e) {
		let t = this, n = this.json, r = this.extensions, i = n.meshes[e], a = i.primitives, o = [];
		for (let e = 0, t = a.length; e < t; e++) {
			let t = a[e].material === void 0 ? _a(this.cache) : this.getDependency("material", a[e].material);
			o.push(t);
		}
		return o.push(t.loadGeometries(a)), Promise.all(o).then(function(n) {
			let o = n.slice(0, n.length - 1), s = n[n.length - 1], c = [];
			for (let n = 0, l = s.length; n < l; n++) {
				let l = s[n], u = a[n], d, f = o[n];
				if (u.mode === ua.TRIANGLES || u.mode === ua.TRIANGLE_STRIP || u.mode === ua.TRIANGLE_FAN || u.mode === void 0) d = i.isSkinnedMesh === !0 ? new qe(l, f) : new Se(l, f), d.isSkinnedMesh === !0 && d.normalizeSkinWeights(), u.mode === ua.TRIANGLE_STRIP ? d.geometry = Ni(d.geometry, $e) : u.mode === ua.TRIANGLE_FAN && (d.geometry = Ni(d.geometry, Qe));
				else if (u.mode === ua.LINES) d = new de(l, f);
				else if (u.mode === ua.LINE_STRIP) d = new ce(l, f);
				else if (u.mode === ua.LINE_LOOP) d = new ue(l, f);
				else if (u.mode === ua.POINTS) d = new Pe(l, f);
				else throw Error("THREE.GLTFLoader: Primitive mode unsupported: " + u.mode);
				Object.keys(d.geometry.morphAttributes).length > 0 && xa(d, i), d.name = t.createUniqueName(i.name || "mesh_" + e), ya(d, i), u.extensions && va(r, d, u), t.assignFinalMaterial(d), c.push(d);
			}
			for (let n = 0, r = c.length; n < r; n++) t.associations.set(c[n], {
				meshes: e,
				primitives: n
			});
			if (c.length === 1) return i.extensions && va(r, c[0], i), c[0];
			let l = new ee();
			i.extensions && va(r, l, i), t.associations.set(l, { meshes: e });
			for (let e = 0, t = c.length; e < t; e++) l.add(c[e]);
			return l;
		});
	}
	loadCamera(e) {
		let t, n = this.json.cameras[e], r = n[n.type];
		if (!r) console.warn("THREE.GLTFLoader: Missing camera parameters.");
		else return n.type === "perspective" ? t = new Me(be.radToDeg(r.yfov), r.aspectRatio || 1, r.znear || 1, r.zfar || 2e6) : n.type === "orthographic" && (t = new je(-r.xmag, r.xmag, r.ymag, -r.ymag, r.znear, r.zfar)), n.name && (t.name = this.createUniqueName(n.name)), ya(t, n), Promise.resolve(t);
	}
	loadSkin(e) {
		let t = this.json.skins[e], n = [];
		for (let e = 0, r = t.joints.length; e < r; e++) n.push(this._loadNodeShallow(t.joints[e]));
		return t.inverseBindMatrices === void 0 ? n.push(null) : n.push(this.getDependency("accessor", t.inverseBindMatrices)), Promise.all(n).then(function(e) {
			let n = e.pop(), r = e, i = [], a = [];
			for (let e = 0, o = r.length; e < o; e++) {
				let o = r[e];
				if (o) {
					i.push(o);
					let t = new xe();
					n !== null && t.fromArray(n.array, e * 16), a.push(t);
				} else console.warn("THREE.GLTFLoader: Joint \"%s\" could not be found.", t.joints[e]);
			}
			return new Ke(i, a);
		});
	}
	loadAnimation(e) {
		let t = this.json, n = this, r = t.animations[e], a = r.name ? r.name : "animation_" + e, o = [], s = [], c = [], l = [], u = [];
		for (let e = 0, t = r.channels.length; e < t; e++) {
			let t = r.channels[e], n = r.samplers[t.sampler], i = t.target, a = i.node, d = r.parameters === void 0 ? n.input : r.parameters[n.input], f = r.parameters === void 0 ? n.output : r.parameters[n.output];
			i.node !== void 0 && (o.push(this.getDependency("node", a)), s.push(this.getDependency("accessor", d)), c.push(this.getDependency("accessor", f)), l.push(n), u.push(i));
		}
		return Promise.all([
			Promise.all(o),
			Promise.all(s),
			Promise.all(c),
			Promise.all(l),
			Promise.all(u)
		]).then(function(e) {
			let t = e[0], r = e[1], o = e[2], s = e[3], c = e[4], l = [];
			for (let e = 0, i = t.length; e < i; e++) {
				let i = t[e], a = r[e], u = o[e], d = s[e], f = c[e];
				if (i === void 0) continue;
				i.updateMatrix && i.updateMatrix();
				let p = n._createAnimationTracks(i, a, u, d, f);
				if (p) for (let e = 0; e < p.length; e++) l.push(p[e]);
			}
			return new i(a, void 0, l);
		});
	}
	createNodeMesh(e) {
		let t = this.json, n = this, r = t.nodes[e];
		return r.mesh === void 0 ? null : n.getDependency("mesh", r.mesh).then(function(e) {
			let t = n._getNodeRef(n.meshCache, r.mesh, e);
			return r.weights !== void 0 && t.traverse(function(e) {
				if (e.isMesh) for (let t = 0, n = r.weights.length; t < n; t++) e.morphTargetInfluences[t] = r.weights[t];
			}), t;
		});
	}
	loadNode(e) {
		let t = this.json, n = this, r = t.nodes[e], i = n._loadNodeShallow(e), a = [], o = r.children || [];
		for (let e = 0, t = o.length; e < t; e++) a.push(n.getDependency("node", o[e]));
		let s = r.skin === void 0 ? Promise.resolve(null) : n.getDependency("skin", r.skin);
		return Promise.all([
			i,
			Promise.all(a),
			s
		]).then(function(e) {
			let t = e[0], n = e[1], r = e[2];
			r !== null && t.traverse(function(e) {
				e.isSkinnedMesh && e.bind(r, Ea);
			});
			for (let e = 0, r = n.length; e < r; e++) t.add(n[e]);
			return t;
		});
	}
	_loadNodeShallow(e) {
		let t = this.json, n = this.extensions, r = this;
		if (this.nodeCache[e] !== void 0) return this.nodeCache[e];
		let i = t.nodes[e], a = i.name ? r.createUniqueName(i.name) : "", s = [], c = r._invokeOne(function(t) {
			return t.createNodeMesh && t.createNodeMesh(e);
		});
		return c && s.push(c), i.camera !== void 0 && s.push(r.getDependency("camera", i.camera).then(function(e) {
			return r._getNodeRef(r.cameraCache, i.camera, e);
		})), r._invokeAll(function(t) {
			return t.createNodeAttachment && t.createNodeAttachment(e);
		}).forEach(function(e) {
			s.push(e);
		}), this.nodeCache[e] = Promise.all(s).then(function(t) {
			let s;
			if (s = i.isBone === !0 ? new o() : t.length > 1 ? new ee() : t.length === 1 ? t[0] : new Ae(), s !== t[0]) for (let e = 0, n = t.length; e < n; e++) s.add(t[e]);
			if (i.name && (s.userData.name = i.name, s.name = a), ya(s, i), i.extensions && va(n, s, i), i.matrix !== void 0) {
				let e = new xe();
				e.fromArray(i.matrix), s.applyMatrix4(e);
			} else i.translation !== void 0 && s.position.fromArray(i.translation), i.rotation !== void 0 && s.quaternion.fromArray(i.rotation), i.scale !== void 0 && s.scale.fromArray(i.scale);
			return r.associations.has(s) || r.associations.set(s, {}), r.associations.get(s).nodes = e, s;
		}), this.nodeCache[e];
	}
	loadScene(e) {
		let t = this.extensions, n = this.json.scenes[e], r = this, i = new ee();
		n.name && (i.name = r.createUniqueName(n.name)), ya(i, n), n.extensions && va(t, i, n);
		let a = n.nodes || [], o = [];
		for (let e = 0, t = a.length; e < t; e++) o.push(r.getDependency("node", a[e]));
		return Promise.all(o).then(function(e) {
			for (let t = 0, n = e.length; t < n; t++) i.add(e[t]);
			return r.associations = ((e) => {
				let t = /* @__PURE__ */ new Map();
				for (let [e, n] of r.associations) (e instanceof ye || e instanceof Xe) && t.set(e, n);
				return e.traverse((e) => {
					let n = r.associations.get(e);
					n != null && t.set(e, n);
				}), t;
			})(i), i;
		});
	}
	_createAnimationTracks(e, t, n, r, i) {
		let a = [], o = e.name ? e.name : e.uuid, s = [];
		ma[i.path] === ma.weights ? e.traverse(function(e) {
			e.morphTargetInfluences && s.push(e.name ? e.name : e.uuid);
		}) : s.push(o);
		let c;
		switch (ma[i.path]) {
			case ma.weights:
				c = T;
				break;
			case ma.rotation:
				c = Re;
				break;
			case ma.position:
			case ma.scale:
				c = it;
				break;
			default: c = n.itemSize === 1 ? T : it;
		}
		let l = r.interpolation === void 0 ? se : ha[r.interpolation], u = this._getArrayFromAccessor(n);
		for (let e = 0, n = s.length; e < n; e++) {
			let n = new c(s[e] + "." + ma[i.path], t.array, u, l);
			r.interpolation === "CUBICSPLINE" && this._createCubicSplineTrackInterpolant(n), a.push(n);
		}
		return a;
	}
	_getArrayFromAccessor(e) {
		let t = e.array;
		if (e.normalized) {
			let e = wa(t.constructor), n = new Float32Array(t.length);
			for (let r = 0, i = t.length; r < i; r++) n[r] = t[r] * e;
			t = n;
		}
		return t;
	}
	_createCubicSplineTrackInterpolant(e) {
		e.createInterpolant = function(e) {
			return new (this instanceof Re ? la : sa)(this.times, this.values, this.getValueSize() / 3, e);
		}, e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = !0;
	}
};
function Oa(e, t, n) {
	let r = t.attributes, i = new s();
	if (r.POSITION !== void 0) {
		let e = n.json.accessors[r.POSITION], t = e.min, a = e.max;
		if (t !== void 0 && a !== void 0) {
			if (i.set(new rt(t[0], t[1], t[2]), new rt(a[0], a[1], a[2])), e.normalized) {
				let t = wa(da[e.componentType]);
				i.min.multiplyScalar(t), i.max.multiplyScalar(t);
			}
		} else {
			console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
			return;
		}
	} else return;
	let a = t.targets;
	if (a !== void 0) {
		let e = new rt(), t = new rt();
		for (let r = 0, i = a.length; r < i; r++) {
			let i = a[r];
			if (i.POSITION !== void 0) {
				let r = n.json.accessors[i.POSITION], a = r.min, o = r.max;
				if (a !== void 0 && o !== void 0) {
					if (t.setX(Math.max(Math.abs(a[0]), Math.abs(o[0]))), t.setY(Math.max(Math.abs(a[1]), Math.abs(o[1]))), t.setZ(Math.max(Math.abs(a[2]), Math.abs(o[2]))), r.normalized) {
						let e = wa(da[r.componentType]);
						t.multiplyScalar(e);
					}
					e.max(t);
				} else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
			}
		}
		i.expandByVector(e);
	}
	e.boundingBox = i;
	let o = new Je();
	i.getCenter(o.center), o.radius = i.min.distanceTo(i.max) / 2, e.boundingSphere = o;
}
function ka(e, t, n) {
	let r = t.attributes, i = [];
	function a(t, r) {
		return n.getDependency("accessor", t).then(function(t) {
			e.setAttribute(r, t);
		});
	}
	for (let t in r) {
		let n = j[t] || t.toLowerCase();
		n in e.attributes || i.push(a(r[t], n));
	}
	if (t.indices !== void 0 && !e.index) {
		let r = n.getDependency("accessor", t.indices).then(function(t) {
			e.setIndex(t);
		});
		i.push(r);
	}
	return h.workingColorSpace !== he && "COLOR_0" in r && console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${h.workingColorSpace}" not supported.`), ya(e, t), Oa(e, t, n), Promise.all(i).then(function() {
		return t.targets === void 0 ? e : ba(e, t.targets, n);
	});
}
// src/state.js
var Aa = import.meta.url.replace(/[^/]*$/, ""), ja = new URLSearchParams(location.search), M = {
	el: null,
	pin: null,
	p: 0,
	raw: 0,
	vel: 0,
	t: 0,
	px: 0,
	py: 0,
	sx: 0,
	sy: 0,
	mobile: !1,
	tier: 2,
	open: 0,
	headZ: -34,
	camZ: 12,
	flash: 0,
	running: !0,
	soft: !1,
	scale: 1,
	cap: 1,
	cap0: 1,
	floor: .5,
	bloom: !0,
	dens: 1,
	pinQ: !1,
	ready: !1,
	warm: null,
	ms: 0,
	worst: 0,
	fix: null,
	metric: {
		top: 0,
		run: 1
	}
}, Ma = (e, t = 0, n = 1) => Math.min(n, Math.max(t, e)), N = (e, t, n) => {
	let r = Ma((n - e) / (t - e));
	return r * r * (3 - 2 * r);
}, Na = (e, t, n) => e + (t - e) * n, Pa = (e, t, n, r) => Na(e, t, 1 - Math.exp(-n * r)), Fa = -132, Ia = (e) => .9 * Math.sin((e - -34) * .11) * N(-34, -44, e) * N(Fa, -118, e), La = (e) => Na(-.975 + .22 * Math.sin((e - -34) * .07), -.3, N(-112, -130, e)), Ra = (t, n = new e.Vector3()) => n.set(Ia(t), La(t), t), za = {
	a: [
		[21, 104],
		[50, 16],
		[70, 16],
		[99, 104],
		[80.5, 104],
		[60, 41.5],
		[39.5, 104]
	],
	bar: {
		x0: 10,
		x1: 110,
		y: 73,
		r: 7
	},
	node: 9.5
}, Ba = {
	z: -34,
	k: .075
}, Va = {
	z: Fa,
	k: 2.2
}, Ha = {
	r: 3,
	open: .733,
	iris: 2.02
}, Ua = [
	"Mail",
	"Calendar",
	"Documents",
	"Contacts & CRM",
	"Databases",
	"Your own computers"
], Wa = [
	"ui-graph",
	"ui-calendar",
	"ui-engines",
	"ui-whiteboard",
	"ui-governance",
	"ui-assistant"
], Ga = [
	13.1,
	12.3,
	11.7,
	12.8,
	11,
	15.4,
	10.1,
	13.5,
	9.6,
	11.9,
	10.1,
	13.7,
	12.4,
	12.9,
	14.1,
	12.7,
	12.3,
	12.8,
	12.4,
	10.6,
	11.5,
	13.4,
	13.5,
	13.4,
	10.8
], Ka = 12.4, qa = (e, t) => {
	let n = +!e, r = Ma(33 / t, 15, 25);
	return [
		[
			0,
			-6 * n,
			e ? -2.5 : 0,
			e ? 21 : r,
			-6 * n,
			e ? -2.5 : 0,
			0
		],
		[
			.07,
			-3 * n,
			e ? -1.2 : 0,
			e ? 15 : r * .66,
			-2.4 * n,
			e ? -.9 : 0,
			0
		],
		[
			.125,
			0,
			0,
			6.2,
			0,
			0,
			0
		],
		[
			.2,
			0,
			0,
			-1.5,
			0,
			0,
			-12
		],
		[
			.27,
			0,
			.5,
			-9.5,
			0,
			0,
			-30
		],
		[
			.36,
			0,
			.5,
			e ? -15 : -19.5,
			0,
			-.1,
			-34
		],
		[
			.44,
			0,
			-.35,
			-33,
			0,
			-.3,
			-46
		],
		[
			.52,
			0,
			.45,
			-45,
			0,
			.1,
			-57
		],
		[
			.6,
			0,
			.5,
			-59,
			0,
			.2,
			-71
		],
		[
			.68,
			0,
			.45,
			-73,
			0,
			.35,
			-85
		],
		[
			.775,
			0,
			.5,
			-91,
			0,
			.5,
			-101
		],
		[
			.815,
			0,
			.6,
			-99.5,
			-1.2 * n,
			.6,
			-112
		],
		[
			.87,
			-2.4 * n,
			e ? .2 : 1,
			e ? -100 : -104,
			-2.4 * n,
			e ? .2 : .6,
			-116
		],
		[
			.93,
			-1.4 * n,
			2.3,
			-114,
			-1.2 * n,
			.9,
			-128
		],
		[
			1,
			-2.5 * n,
			e ? -1.1 : .45,
			e ? -119 : -121.5,
			-2.5 * n,
			e ? -1.1 : .25,
			Fa
		]
	];
}, Ja = qa(!1, 16 / 9), Ya = (e) => {
	M.mobile = e, Ja = qa(e, innerWidth / Math.max(1, innerHeight));
}, Xa = (e, t, n, r, i) => .5 * (2 * t + (-e + n) * i + (2 * e - 5 * t + 4 * n - r) * i * i + (-e + 3 * t - 3 * n + r) * i * i * i);
function Za(e, t, n) {
	let r = 0;
	for (; r < Ja.length - 2 && e > Ja[r + 1][0];) r++;
	let i = Ja[Math.max(0, r - 1)], a = Ja[r], o = Ja[r + 1], s = Ja[Math.min(Ja.length - 1, r + 2)], c = Ma((e - a[0]) / (o[0] - a[0])), l = (e) => Xa(i[e], a[e], o[e], s[e], c), u = l(3), d = l(6);
	t.set(l(1) + .55 * Ia(u), l(2), u), n.set(l(4) + .8 * Ia(d), l(5), d);
}
var Qa = {
	hero: [
		-1,
		-1,
		.02,
		.055
	],
	cloud: [
		.215,
		.245,
		.285,
		.31
	],
	line: [
		.33,
		.36,
		.405,
		.43
	],
	tools: [
		.47,
		.5,
		.565,
		.595
	],
	place: [
		.64,
		.67,
		.745,
		.775
	],
	speed: [
		.835,
		.86,
		.895,
		.915
	],
	end: [
		.955,
		.985,
		2,
		2
	]
}, $a = (e, t) => Math.min(N(e[0], e[1], t), 1 - N(e[2], e[3], t)), eo = {
	name: "CopyShader",
	uniforms: {
		tDiffuse: { value: null },
		opacity: { value: 1 }
	},
	vertexShader: "\n\n		varying vec2 vUv;\n\n		void main() {\n\n			vUv = uv;\n			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n\n		}",
	fragmentShader: "\n\n		uniform float opacity;\n\n		uniform sampler2D tDiffuse;\n\n		varying vec2 vUv;\n\n		void main() {\n\n			vec4 texel = texture2D( tDiffuse, vUv );\n			gl_FragColor = opacity * texel;\n\n\n		}"
}, to = class {
	constructor() {
		this.isPass = !0, this.enabled = !0, this.needsSwap = !0, this.clear = !1, this.renderToScreen = !1;
	}
	setSize() {}
	render() {
		console.error("THREE.Pass: .render() must be implemented in derived pass.");
	}
	dispose() {}
}, no = new je(-1, 1, 1, -1, 0, 1), ro = new class extends u {
	constructor() {
		super(), this.setAttribute("position", new y([
			-1,
			3,
			0,
			-1,
			-1,
			0,
			3,
			-1,
			0
		], 3)), this.setAttribute("uv", new y([
			0,
			2,
			0,
			0,
			2,
			0
		], 2));
	}
}(), io = class {
	constructor(e) {
		this._mesh = new Se(ro, e);
	}
	dispose() {
		this._mesh.geometry.dispose();
	}
	render(e) {
		e.render(this._mesh, no);
	}
	get material() {
		return this._mesh.material;
	}
	set material(e) {
		this._mesh.material = e;
	}
}, P = class extends to {
	constructor(e, t) {
		super(), this.textureID = t === void 0 ? "tDiffuse" : t, e instanceof Ge ? (this.uniforms = e.uniforms, this.material = e) : e && (this.uniforms = tt.clone(e.uniforms), this.material = new Ge({
			name: e.name === void 0 ? "unspecified" : e.name,
			defines: Object.assign({}, e.defines),
			uniforms: this.uniforms,
			vertexShader: e.vertexShader,
			fragmentShader: e.fragmentShader
		})), this.fsQuad = new io(this.material);
	}
	render(e, t, n) {
		this.uniforms[this.textureID] && (this.uniforms[this.textureID].value = n.texture), this.fsQuad.material = this.material, this.renderToScreen ? (e.setRenderTarget(null), this.fsQuad.render(e)) : (e.setRenderTarget(t), this.clear && e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil), this.fsQuad.render(e));
	}
	dispose() {
		this.material.dispose(), this.fsQuad.dispose();
	}
}, ao = class extends to {
	constructor(e, t) {
		super(), this.scene = e, this.camera = t, this.clear = !0, this.needsSwap = !1, this.inverse = !1;
	}
	render(e, t, n) {
		let r = e.getContext(), i = e.state;
		i.buffers.color.setMask(!1), i.buffers.depth.setMask(!1), i.buffers.color.setLocked(!0), i.buffers.depth.setLocked(!0);
		let a, o;
		this.inverse ? (a = 0, o = 1) : (a = 1, o = 0), i.buffers.stencil.setTest(!0), i.buffers.stencil.setOp(r.REPLACE, r.REPLACE, r.REPLACE), i.buffers.stencil.setFunc(r.ALWAYS, a, 0xffffffff), i.buffers.stencil.setClear(o), i.buffers.stencil.setLocked(!0), e.setRenderTarget(n), this.clear && e.clear(), e.render(this.scene, this.camera), e.setRenderTarget(t), this.clear && e.clear(), e.render(this.scene, this.camera), i.buffers.color.setLocked(!1), i.buffers.depth.setLocked(!1), i.buffers.color.setMask(!0), i.buffers.depth.setMask(!0), i.buffers.stencil.setLocked(!1), i.buffers.stencil.setFunc(r.EQUAL, 1, 0xffffffff), i.buffers.stencil.setOp(r.KEEP, r.KEEP, r.KEEP), i.buffers.stencil.setLocked(!0);
	}
}, oo = class extends to {
	constructor() {
		super(), this.needsSwap = !1;
	}
	render(e) {
		e.state.buffers.stencil.setLocked(!1), e.state.buffers.stencil.setTest(!1);
	}
}, so = class {
	constructor(e, t) {
		if (this.renderer = e, this._pixelRatio = e.getPixelRatio(), t === void 0) {
			let n = e.getSize(new nt());
			this._width = n.width, this._height = n.height, t = new at(this._width * this._pixelRatio, this._height * this._pixelRatio, { type: te }), t.texture.name = "EffectComposer.rt1";
		} else this._width = t.width, this._height = t.height;
		this.renderTarget1 = t, this.renderTarget2 = t.clone(), this.renderTarget2.texture.name = "EffectComposer.rt2", this.writeBuffer = this.renderTarget1, this.readBuffer = this.renderTarget2, this.renderToScreen = !0, this.passes = [], this.copyPass = new P(eo), this.copyPass.material.blending = ke, this.clock = new p();
	}
	swapBuffers() {
		let e = this.readBuffer;
		this.readBuffer = this.writeBuffer, this.writeBuffer = e;
	}
	addPass(e) {
		this.passes.push(e), e.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
	}
	insertPass(e, t) {
		this.passes.splice(t, 0, e), e.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
	}
	removePass(e) {
		let t = this.passes.indexOf(e);
		t !== -1 && this.passes.splice(t, 1);
	}
	isLastEnabledPass(e) {
		for (let t = e + 1; t < this.passes.length; t++) if (this.passes[t].enabled) return !1;
		return !0;
	}
	render(e) {
		e === void 0 && (e = this.clock.getDelta());
		let t = this.renderer.getRenderTarget(), n = !1;
		for (let t = 0, r = this.passes.length; t < r; t++) {
			let r = this.passes[t];
			if (r.enabled !== !1) {
				if (r.renderToScreen = this.renderToScreen && this.isLastEnabledPass(t), r.render(this.renderer, this.writeBuffer, this.readBuffer, e, n), r.needsSwap) {
					if (n) {
						let t = this.renderer.getContext(), n = this.renderer.state.buffers.stencil;
						n.setFunc(t.NOTEQUAL, 1, 0xffffffff), this.copyPass.render(this.renderer, this.writeBuffer, this.readBuffer, e), n.setFunc(t.EQUAL, 1, 0xffffffff);
					}
					this.swapBuffers();
				}
				ao !== void 0 && (r instanceof ao ? n = !0 : r instanceof oo && (n = !1));
			}
		}
		this.renderer.setRenderTarget(t);
	}
	reset(e) {
		if (e === void 0) {
			let t = this.renderer.getSize(new nt());
			this._pixelRatio = this.renderer.getPixelRatio(), this._width = t.width, this._height = t.height, e = this.renderTarget1.clone(), e.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
		}
		this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.renderTarget1 = e, this.renderTarget2 = e.clone(), this.writeBuffer = this.renderTarget1, this.readBuffer = this.renderTarget2;
	}
	setSize(e, t) {
		this._width = e, this._height = t;
		let n = this._width * this._pixelRatio, r = this._height * this._pixelRatio;
		this.renderTarget1.setSize(n, r), this.renderTarget2.setSize(n, r);
		for (let e = 0; e < this.passes.length; e++) this.passes[e].setSize(n, r);
	}
	setPixelRatio(e) {
		this._pixelRatio = e, this.setSize(this._width, this._height);
	}
	dispose() {
		this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.copyPass.dispose();
	}
}, co = class extends to {
	constructor(e, t, n = null, r = null, i = null) {
		super(), this.scene = e, this.camera = t, this.overrideMaterial = n, this.clearColor = r, this.clearAlpha = i, this.clear = !0, this.clearDepth = !1, this.needsSwap = !1, this._oldClearColor = new m();
	}
	render(e, t, n) {
		let r = e.autoClear;
		e.autoClear = !1;
		let i, a;
		this.overrideMaterial !== null && (a = this.scene.overrideMaterial, this.scene.overrideMaterial = this.overrideMaterial), this.clearColor !== null && (e.getClearColor(this._oldClearColor), e.setClearColor(this.clearColor, e.getClearAlpha())), this.clearAlpha !== null && (i = e.getClearAlpha(), e.setClearAlpha(this.clearAlpha)), this.clearDepth == 1 && e.clearDepth(), e.setRenderTarget(this.renderToScreen ? null : n), this.clear === !0 && e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil), e.render(this.scene, this.camera), this.clearColor !== null && e.setClearColor(this._oldClearColor), this.clearAlpha !== null && e.setClearAlpha(i), this.overrideMaterial !== null && (this.scene.overrideMaterial = a), e.autoClear = r;
	}
}, lo = {
	name: "LuminosityHighPassShader",
	shaderID: "luminosityHighPass",
	uniforms: {
		tDiffuse: { value: null },
		luminosityThreshold: { value: 1 },
		smoothWidth: { value: 1 },
		defaultColor: { value: new m(0) },
		defaultOpacity: { value: 0 }
	},
	vertexShader: "\n\n		varying vec2 vUv;\n\n		void main() {\n\n			vUv = uv;\n\n			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n\n		}",
	fragmentShader: "\n\n		uniform sampler2D tDiffuse;\n		uniform vec3 defaultColor;\n		uniform float defaultOpacity;\n		uniform float luminosityThreshold;\n		uniform float smoothWidth;\n\n		varying vec2 vUv;\n\n		void main() {\n\n			vec4 texel = texture2D( tDiffuse, vUv );\n\n			float v = luminance( texel.xyz );\n\n			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );\n\n			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );\n\n			gl_FragColor = mix( outputColor, texel, alpha );\n\n		}"
}, uo = class e extends to {
	constructor(e, t, r, i) {
		super(), this.strength = t === void 0 ? 1 : t, this.radius = r, this.threshold = i, this.resolution = e === void 0 ? new nt(256, 256) : new nt(e.x, e.y), this.clearColor = new m(0, 0, 0), this.renderTargetsHorizontal = [], this.renderTargetsVertical = [], this.nMips = 5;
		let a = Math.round(this.resolution.x / 2), o = Math.round(this.resolution.y / 2);
		this.renderTargetBright = new at(a, o, { type: te }), this.renderTargetBright.texture.name = "UnrealBloomPass.bright", this.renderTargetBright.texture.generateMipmaps = !1;
		for (let e = 0; e < this.nMips; e++) {
			let t = new at(a, o, { type: te });
			t.texture.name = "UnrealBloomPass.h" + e, t.texture.generateMipmaps = !1, this.renderTargetsHorizontal.push(t);
			let n = new at(a, o, { type: te });
			n.texture.name = "UnrealBloomPass.v" + e, n.texture.generateMipmaps = !1, this.renderTargetsVertical.push(n), a = Math.round(a / 2), o = Math.round(o / 2);
		}
		let s = lo;
		this.highPassUniforms = tt.clone(s.uniforms), this.highPassUniforms.luminosityThreshold.value = i, this.highPassUniforms.smoothWidth.value = .01, this.materialHighPassFilter = new Ge({
			uniforms: this.highPassUniforms,
			vertexShader: s.vertexShader,
			fragmentShader: s.fragmentShader
		}), this.separableBlurMaterials = [];
		let c = [
			3,
			5,
			7,
			9,
			11
		];
		a = Math.round(this.resolution.x / 2), o = Math.round(this.resolution.y / 2);
		for (let e = 0; e < this.nMips; e++) this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[e])), this.separableBlurMaterials[e].uniforms.invSize.value = new nt(1 / a, 1 / o), a = Math.round(a / 2), o = Math.round(o / 2);
		this.compositeMaterial = this.getCompositeMaterial(this.nMips), this.compositeMaterial.uniforms.blurTexture1.value = this.renderTargetsVertical[0].texture, this.compositeMaterial.uniforms.blurTexture2.value = this.renderTargetsVertical[1].texture, this.compositeMaterial.uniforms.blurTexture3.value = this.renderTargetsVertical[2].texture, this.compositeMaterial.uniforms.blurTexture4.value = this.renderTargetsVertical[3].texture, this.compositeMaterial.uniforms.blurTexture5.value = this.renderTargetsVertical[4].texture, this.compositeMaterial.uniforms.bloomStrength.value = t, this.compositeMaterial.uniforms.bloomRadius.value = .1;
		let l = [
			1,
			.8,
			.6,
			.4,
			.2
		];
		this.compositeMaterial.uniforms.bloomFactors.value = l, this.bloomTintColors = [
			new rt(1, 1, 1),
			new rt(1, 1, 1),
			new rt(1, 1, 1),
			new rt(1, 1, 1),
			new rt(1, 1, 1)
		], this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors;
		let u = eo;
		this.copyUniforms = tt.clone(u.uniforms), this.blendMaterial = new Ge({
			uniforms: this.copyUniforms,
			vertexShader: u.vertexShader,
			fragmentShader: u.fragmentShader,
			blending: n,
			depthTest: !1,
			depthWrite: !1,
			transparent: !0
		}), this.enabled = !0, this.needsSwap = !1, this._oldClearColor = new m(), this.oldClearAlpha = 1, this.basic = new Ce(), this.fsQuad = new io(null);
	}
	dispose() {
		for (let e = 0; e < this.renderTargetsHorizontal.length; e++) this.renderTargetsHorizontal[e].dispose();
		for (let e = 0; e < this.renderTargetsVertical.length; e++) this.renderTargetsVertical[e].dispose();
		this.renderTargetBright.dispose();
		for (let e = 0; e < this.separableBlurMaterials.length; e++) this.separableBlurMaterials[e].dispose();
		this.compositeMaterial.dispose(), this.blendMaterial.dispose(), this.basic.dispose(), this.fsQuad.dispose();
	}
	setSize(e, t) {
		let n = Math.round(e / 2), r = Math.round(t / 2);
		this.renderTargetBright.setSize(n, r);
		for (let e = 0; e < this.nMips; e++) this.renderTargetsHorizontal[e].setSize(n, r), this.renderTargetsVertical[e].setSize(n, r), this.separableBlurMaterials[e].uniforms.invSize.value = new nt(1 / n, 1 / r), n = Math.round(n / 2), r = Math.round(r / 2);
	}
	render(t, n, r, i, a) {
		t.getClearColor(this._oldClearColor), this.oldClearAlpha = t.getClearAlpha();
		let o = t.autoClear;
		t.autoClear = !1, t.setClearColor(this.clearColor, 0), a && t.state.buffers.stencil.setTest(!1), this.renderToScreen && (this.fsQuad.material = this.basic, this.basic.map = r.texture, t.setRenderTarget(null), t.clear(), this.fsQuad.render(t)), this.highPassUniforms.tDiffuse.value = r.texture, this.highPassUniforms.luminosityThreshold.value = this.threshold, this.fsQuad.material = this.materialHighPassFilter, t.setRenderTarget(this.renderTargetBright), t.clear(), this.fsQuad.render(t);
		let s = this.renderTargetBright;
		for (let n = 0; n < this.nMips; n++) this.fsQuad.material = this.separableBlurMaterials[n], this.separableBlurMaterials[n].uniforms.colorTexture.value = s.texture, this.separableBlurMaterials[n].uniforms.direction.value = e.BlurDirectionX, t.setRenderTarget(this.renderTargetsHorizontal[n]), t.clear(), this.fsQuad.render(t), this.separableBlurMaterials[n].uniforms.colorTexture.value = this.renderTargetsHorizontal[n].texture, this.separableBlurMaterials[n].uniforms.direction.value = e.BlurDirectionY, t.setRenderTarget(this.renderTargetsVertical[n]), t.clear(), this.fsQuad.render(t), s = this.renderTargetsVertical[n];
		this.fsQuad.material = this.compositeMaterial, this.compositeMaterial.uniforms.bloomStrength.value = this.strength, this.compositeMaterial.uniforms.bloomRadius.value = this.radius, this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors, t.setRenderTarget(this.renderTargetsHorizontal[0]), t.clear(), this.fsQuad.render(t), this.fsQuad.material = this.blendMaterial, this.copyUniforms.tDiffuse.value = this.renderTargetsHorizontal[0].texture, a && t.state.buffers.stencil.setTest(!0), this.renderToScreen ? (t.setRenderTarget(null), this.fsQuad.render(t)) : (t.setRenderTarget(r), this.fsQuad.render(t)), t.setClearColor(this._oldClearColor, this.oldClearAlpha), t.autoClear = o;
	}
	getSeperableBlurMaterial(e) {
		let t = [];
		for (let n = 0; n < e; n++) t.push(.39894 * Math.exp(-.5 * n * n / (e * e)) / e);
		return new Ge({
			defines: { KERNEL_RADIUS: e },
			uniforms: {
				colorTexture: { value: null },
				invSize: { value: new nt(.5, .5) },
				direction: { value: new nt(.5, .5) },
				gaussianCoefficients: { value: t }
			},
			vertexShader: "varying vec2 vUv;\n				void main() {\n					vUv = uv;\n					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n				}",
			fragmentShader: "#include <common>\n				varying vec2 vUv;\n				uniform sampler2D colorTexture;\n				uniform vec2 invSize;\n				uniform vec2 direction;\n				uniform float gaussianCoefficients[KERNEL_RADIUS];\n\n				void main() {\n					float weightSum = gaussianCoefficients[0];\n					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;\n					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {\n						float x = float(i);\n						float w = gaussianCoefficients[i];\n						vec2 uvOffset = direction * invSize * x;\n						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;\n						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;\n						diffuseSum += (sample1 + sample2) * w;\n						weightSum += 2.0 * w;\n					}\n					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);\n				}"
		});
	}
	getCompositeMaterial(e) {
		return new Ge({
			defines: { NUM_MIPS: e },
			uniforms: {
				blurTexture1: { value: null },
				blurTexture2: { value: null },
				blurTexture3: { value: null },
				blurTexture4: { value: null },
				blurTexture5: { value: null },
				bloomStrength: { value: 1 },
				bloomFactors: { value: null },
				bloomTintColors: { value: null },
				bloomRadius: { value: 0 }
			},
			vertexShader: "varying vec2 vUv;\n				void main() {\n					vUv = uv;\n					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n				}",
			fragmentShader: "varying vec2 vUv;\n				uniform sampler2D blurTexture1;\n				uniform sampler2D blurTexture2;\n				uniform sampler2D blurTexture3;\n				uniform sampler2D blurTexture4;\n				uniform sampler2D blurTexture5;\n				uniform float bloomStrength;\n				uniform float bloomRadius;\n				uniform float bloomFactors[NUM_MIPS];\n				uniform vec3 bloomTintColors[NUM_MIPS];\n\n				float lerpBloomFactor(const in float factor) {\n					float mirrorFactor = 1.2 - factor;\n					return mix(factor, mirrorFactor, bloomRadius);\n				}\n\n				void main() {\n					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +\n						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +\n						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +\n						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +\n						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );\n				}"
		});
	}
};
uo.BlurDirectionX = new nt(1, 0), uo.BlurDirectionY = new nt(0, 1);
// node_modules/three/examples/jsm/shaders/OutputShader.js
var fo = {
	name: "OutputShader",
	uniforms: {
		tDiffuse: { value: null },
		toneMappingExposure: { value: 1 }
	},
	vertexShader: "\n		precision highp float;\n\n		uniform mat4 modelViewMatrix;\n		uniform mat4 projectionMatrix;\n\n		attribute vec3 position;\n		attribute vec2 uv;\n\n		varying vec2 vUv;\n\n		void main() {\n\n			vUv = uv;\n			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n\n		}",
	fragmentShader: "\n	\n		precision highp float;\n\n		uniform sampler2D tDiffuse;\n\n		#include <tonemapping_pars_fragment>\n		#include <colorspace_pars_fragment>\n\n		varying vec2 vUv;\n\n		void main() {\n\n			gl_FragColor = texture2D( tDiffuse, vUv );\n\n			// tone mapping\n\n			#ifdef LINEAR_TONE_MAPPING\n\n				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );\n\n			#elif defined( REINHARD_TONE_MAPPING )\n\n				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );\n\n			#elif defined( CINEON_TONE_MAPPING )\n\n				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );\n\n			#elif defined( ACES_FILMIC_TONE_MAPPING )\n\n				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );\n\n			#elif defined( AGX_TONE_MAPPING )\n\n				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );\n\n			#elif defined( NEUTRAL_TONE_MAPPING )\n\n				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );\n\n			#endif\n\n			// color space\n\n			#ifdef SRGB_TRANSFER\n\n				gl_FragColor = sRGBTransferOETF( gl_FragColor );\n\n			#endif\n\n		}"
}, po = class extends to {
	constructor() {
		super();
		let e = fo;
		this.uniforms = tt.clone(e.uniforms), this.material = new ze({
			name: e.name,
			uniforms: this.uniforms,
			vertexShader: e.vertexShader,
			fragmentShader: e.fragmentShader
		}), this.fsQuad = new io(this.material), this._outputColorSpace = null, this._toneMapping = null;
	}
	render(e, n, i) {
		this.uniforms.tDiffuse.value = i.texture, this.uniforms.toneMappingExposure.value = e.toneMappingExposure, (this._outputColorSpace !== e.outputColorSpace || this._toneMapping !== e.toneMapping) && (this._outputColorSpace = e.outputColorSpace, this._toneMapping = e.toneMapping, this.material.defines = {}, h.getTransfer(this._outputColorSpace) === Ue && (this.material.defines.SRGB_TRANSFER = ""), this._toneMapping === ge ? this.material.defines.LINEAR_TONE_MAPPING = "" : this._toneMapping === Be ? this.material.defines.REINHARD_TONE_MAPPING = "" : this._toneMapping === d ? this.material.defines.CINEON_TONE_MAPPING = "" : this._toneMapping === t ? this.material.defines.ACES_FILMIC_TONE_MAPPING = "" : this._toneMapping === r ? this.material.defines.AGX_TONE_MAPPING = "" : this._toneMapping === Oe && (this.material.defines.NEUTRAL_TONE_MAPPING = ""), this.material.needsUpdate = !0), this.renderToScreen === !0 ? (e.setRenderTarget(null), this.fsQuad.render(e)) : (e.setRenderTarget(n), this.clear && e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil), this.fsQuad.render(e));
	}
	dispose() {
		this.material.dispose(), this.fsQuad.dispose();
	}
}, mo = class extends We {
	constructor() {
		super();
		let e = new c();
		e.deleteAttribute("uv");
		let t = new C({ side: a }), n = new C(), r = new Ne(0xffffff, 900, 28, 2);
		r.position.set(.418, 16.199, .3), this.add(r);
		let i = new Se(e, t);
		i.position.set(-.757, 13.219, .717), i.scale.set(31.713, 28.305, 28.591), this.add(i);
		let o = new Se(e, n);
		o.position.set(-10.906, 2.009, 1.846), o.rotation.set(0, -.195, 0), o.scale.set(2.328, 7.905, 4.651), this.add(o);
		let s = new Se(e, n);
		s.position.set(-5.607, -.754, -.758), s.rotation.set(0, .994, 0), s.scale.set(1.97, 1.534, 3.955), this.add(s);
		let l = new Se(e, n);
		l.position.set(6.167, .857, 7.803), l.rotation.set(0, .561, 0), l.scale.set(3.927, 6.285, 3.687), this.add(l);
		let u = new Se(e, n);
		u.position.set(-2.017, .018, 6.124), u.rotation.set(0, .333, 0), u.scale.set(2.002, 4.566, 2.064), this.add(u);
		let d = new Se(e, n);
		d.position.set(2.291, -.756, -2.621), d.rotation.set(0, -.286, 0), d.scale.set(1.546, 1.552, 1.496), this.add(d);
		let f = new Se(e, n);
		f.position.set(-2.193, -.369, -5.547), f.rotation.set(0, .516, 0), f.scale.set(3.875, 3.487, 2.986), this.add(f);
		let p = new Se(e, ho(50));
		p.position.set(-16.116, 14.37, 8.208), p.scale.set(.1, 2.428, 2.739), this.add(p);
		let m = new Se(e, ho(50));
		m.position.set(-16.109, 18.021, -8.207), m.scale.set(.1, 2.425, 2.751), this.add(m);
		let h = new Se(e, ho(17));
		h.position.set(14.904, 12.198, -1.832), h.scale.set(.15, 4.265, 6.331), this.add(h);
		let g = new Se(e, ho(43));
		g.position.set(-.462, 8.89, 14.52), g.scale.set(4.38, 5.441, .088), this.add(g);
		let _ = new Se(e, ho(20));
		_.position.set(3.235, 11.486, -12.541), _.scale.set(2.5, 2, .1), this.add(_);
		let v = new Se(e, ho(100));
		v.position.set(0, 20, 0), v.scale.set(1, .1, 1), this.add(v);
	}
	dispose() {
		let e = /* @__PURE__ */ new Set();
		this.traverse((t) => {
			t.isMesh && (e.add(t.geometry), e.add(t.material));
		});
		for (let t of e) t.dispose();
	}
};
function ho(e) {
	let t = new Ce();
	return t.color.setScalar(e), t;
}
// src/Rig.jsx
var go = 18.5;
function _o() {
	let { camera: t, gl: n, scene: r, size: i, setDpr: a } = nr(), o = (0, E.useMemo)(() => new e.Vector3(), []), s = (0, E.useMemo)(() => new e.Vector3(), []), c = (0, E.useMemo)(() => {
		let e = Object.keys(Qa).map((e) => {
			let t = document.querySelector(`[data-jc="${e}"]`);
			return {
				k: e,
				el: t,
				inner: t && t.querySelector(".jc-in"),
				v: -1
			};
		}).filter((e) => e.el), t = null;
		return ja.has("fps") && (t = document.createElement("p"), t.className = "j-hud", M.pin.append(t)), {
			ch: e,
			dots: [...document.querySelectorAll(".j-rail button")],
			cur: -1,
			hud: t
		};
	}, []), l = (0, E.useMemo)(() => /* @__PURE__ */ new Uint8Array(4), []), u = (0, E.useRef)({
		n: 0,
		sum: 0,
		hi: 0,
		skip: 20,
		calm: 0,
		trial: 0,
		retry: 0,
		disp: 16.7,
		wn: 0,
		wsum: 0,
		worst: 0
	}), d = (0, E.useMemo)(() => {
		let i = new e.WebGLRenderTarget(4, 4, {
			type: e.HalfFloatType,
			samples: M.soft ? 0 : 4
		}), a = new so(n, i);
		a.addPass(new co(r, t));
		let o = new uo(new e.Vector2(256, 256), .5, .75, 1);
		return a.addPass(o), a.addPass(new po()), {
			c: a,
			bloom: o
		};
	}, [
		n,
		r,
		t
	]);
	return (0, E.useEffect)(() => {
		d.c.setPixelRatio(n.getPixelRatio()), d.c.setSize(i.width, i.height);
	}, [
		d,
		n,
		i
	]), (0, E.useEffect)(() => () => d.c.dispose(), [d]), (0, E.useEffect)(() => {
		let i = new e.PMREMGenerator(n);
		r.environment = i.fromScene(new mo(), .04).texture, r.environmentIntensity = .55, i.dispose(), M.scene = r, M.prof = ja.has("prof"), n.toneMapping = e.NeutralToneMapping, n.setClearColor(0, 1);
		let a = !0;
		M.warm = () => {
			try {
				M.bloom && n.setRenderTarget(d.c.renderTarget1);
				let e = n.compileAsync(r, t);
				return n.setRenderTarget(null), e;
			} catch {
				return n.setRenderTarget(null), Promise.resolve();
			}
		};
		let o = () => {
			a && (M.ready = !0);
		}, s = setTimeout(o, 3500), c = requestAnimationFrame(() => M.warm().then(o, o));
		return () => {
			a = !1, clearTimeout(s), cancelAnimationFrame(c), M.warm = null;
		};
	}, [
		n,
		r,
		t,
		d
	]), rr((e, n) => {
		let r = Math.min(n, .05), i = M.metric;
		if (M.fix != null) M.raw = M.p = M.fix, M.vel = 0;
		else {
			M.raw = Ma((scrollY - i.top) / i.run);
			let e = M.p;
			M.p = Pa(M.p, M.raw, 5, r), Math.abs(M.p - M.raw) < 2e-5 && (M.p = M.raw), M.vel = Pa(M.vel, (M.p - e) / r, 7, r);
		}
		M.t += r, M.sx = Pa(M.sx, M.px, 3.5, r), M.sy = Pa(M.sy, M.py, 3.5, r), M.flash = Pa(M.flash, 0, 4, r), Za(M.p, o, s);
		let l = .3 + .5 * Ma(M.p * 6);
		o.x += M.sx * .42 * l, o.y += M.sy * .26 * l, t.position.copy(o), t.lookAt(s), t.rotateZ(Ma(M.vel * -.5, -.12, .12));
		let d = (M.mobile ? 52 : 40) + Ma(Math.abs(M.vel) * 55, 0, 18);
		Math.abs(d - t.fov) > .02 && (t.fov = Pa(t.fov, d, 5, r), t.updateProjectionMatrix()), M.camZ = o.z, M.headZ = Ma(o.z - 15, Fa, -34);
		let f = 0;
		c.ch.forEach((e, t) => {
			let n = Math.round($a(Qa[e.k], M.p) * 50) / 50;
			if (n > .5 && (f = t), n !== e.v) {
				let t = n > .4, r = e.v > .4;
				e.v = n, e.el.style.opacity = n, e.inner && (e.inner.style.transform = `translate3d(0,${((1 - n) * 26).toFixed(1)}px,0)`), (t !== r || e.el.inert === t) && (e.el.classList.toggle("on", t), e.el.inert = !t), n > 0 !== e.shown && (e.shown = n > 0, e.el.classList.toggle("in", e.shown));
			}
		}), f !== c.cur && (c.cur = f, c.dots.forEach((e, t) => e.setAttribute("aria-current", t === f ? "step" : "false")));
		let p = u.current, m = n * 1e3, h = performance.now(), g = (e) => {
			M.scale = e, a(e), p.skip = 10;
		};
		if (p.wn++, p.wsum += m, m > p.worst && (p.worst = m), p.wn >= 30 && (M.ms = p.wsum / p.wn, M.worst = p.worst, p.wn = 0, p.wsum = 0, p.worst = 0, c.hud && (c.hud.textContent = `frame ${M.ms.toFixed(1)} ms · worst ${M.worst.toFixed(0)} · scale ${M.scale.toFixed(2)} · bloom ${M.bloom ? "on" : "off"} · points ${Math.round(M.dens * 100)}%${M.soft ? " · software renderer" : ""}`)), !M.pinQ && M.ready && m < 250) {
			if (p.skip > 0) p.skip--;
			else if (p.n++, p.sum += m, m > p.hi && (p.hi = m), p.n === 20) {
				let e = (p.sum - p.hi) / 19;
				p.n = 0, p.sum = 0, p.hi = 0, p.disp = Math.min(p.disp, Math.max(6.9, e)), h > p.retry && M.cap < M.cap0 && (M.cap = M.cap0), e > go ? (p.calm = 0, p.trial ? (M.cap = p.trial, g(p.trial), p.trial = 0, p.retry = h + 2e4) : p.trialBloom ? (M.bloom = !1, p.trialBloom = !1, p.noBloom = !0, p.skip = 10) : M.scale > M.floor + .01 ? g(Math.max(M.floor, M.scale * Ma(Math.sqrt(14.5 / e), .6, .92))) : M.bloom ? (M.bloom = !1, p.skip = 10) : M.dens > .4 && (M.dens = Math.max(.36, M.dens * .6), p.skip = 10)) : (p.trial = 0, p.trialBloom = !1, e <= p.disp * 1.08 || e < 13 ? ++p.calm >= 3 && h > p.retry && (M.dens < 1 ? (M.dens = Math.min(1, M.dens * 1.5), p.skip = 10) : M.scale < M.cap - .01 ? (p.trial = M.scale, g(Math.min(M.cap, M.scale * 1.15))) : M.bloom || M.soft || p.noBloom || (M.bloom = !0, p.trialBloom = !0, p.skip = 10), p.calm = 0) : p.calm = 0);
			}
		}
	}, -10), rr(() => {
		let e = M.prof ? performance.now() : 0;
		if (M.bloom ? (d.c._pr !== n.getPixelRatio() && (d.c._pr = n.getPixelRatio(), d.c.setPixelRatio(d.c._pr)), d.c.render()) : n.render(r, t), M.prof) {
			let t = n.getContext();
			t.readPixels(0, 0, 1, 1, t.RGBA, t.UNSIGNED_BYTE, l);
			let r = performance.now() - e;
			M.draw = M.draw ? M.draw * .9 + r * .1 : r, M.calls = n.info.render.calls, M.tris = n.info.render.triangles;
		}
	}, 1), null;
}
// src/shaders.js
var vo = "\n  #include <tonemapping_fragment>\n  #include <colorspace_fragment>", yo = "\n  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }\n  float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);\n    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }\n  // value noise that wraps every 'per' cells along x: lets a pattern go round a circle without a seam\n  float pn(vec2 p, float per) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);\n    float x0 = mod(i.x, per), x1 = mod(i.x + 1., per);\n    return mix(mix(hash(vec2(x0, i.y)), hash(vec2(x1, i.y)), f.x), mix(hash(vec2(x0, i.y + 1.)), hash(vec2(x1, i.y + 1.)), f.x), f.y); }\n", bo = "varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }", xo = {
	vertexShader: bo,
	fragmentShader: `
    uniform float uTime, uPupil, uGain; varying vec2 vUv; ${yo}
    void main() {
      vec2 q = vUv * 2. - 1.; float r = length(q); if (r > 1. || r < uPupil - .004) discard;
      float ang = atan(q.y, q.x) / 6.2831853 + .5;
      float t = clamp((r - uPupil) / (1. - uPupil), 0., 1.);             // 0 at the pupil edge, 1 at the rim
      float slow = uTime * .03;
      float fib = pn(vec2(ang * 46., t * 2.4 + slow), 46.) * .6 + pn(vec2(ang * 110., t * 4. - slow), 110.) * .4;
      float fine = pn(vec2(ang * 260., t * 3.), 260.);
      float clump = pn(vec2(ang * 9., t * 1.5 + 3.), 9.);
      vec3 deep = vec3(.012, .03, .2), mid = vec3(.09, .2, .78), hi = vec3(.5, .6, 1.);
      vec3 c = mix(hi, mid, smoothstep(0., .42, t)); c = mix(c, deep, smoothstep(.4, 1., t));
      c *= .32 + 1.15 * fib * (.55 + .45 * clump);
      c += hi * pow(fine, 5.) * (1. - t) * 1.3;                         // thin bright filaments near the pupil
      float wob = .2 + .07 * pn(vec2(ang * 18., 1.), 18.);
      c += hi * smoothstep(.07, 0., abs(t - wob)) * .45;                 // the collar
      c *= 1. - .92 * smoothstep(.78, 1., t);                           // limbal ring
      c += vec3(.55, .66, 1.) * smoothstep(.06, 0., t) * 1.1;           // light catching the pupil edge
      c *= uGain;
      float a = smoothstep(uPupil - .004, uPupil + .008, r);
      gl_FragColor = vec4(c, a);${vo}
    }`
}, So = {
	vertexShader: "varying vec2 vN; void main() { vN = position.xy; gl_Position = vec4(position.xy, 0., 1.); }",
	fragmentShader: `
    uniform vec2 uC; uniform float uR, uOpen, uAspect, uLid, uTime, uVig; varying vec2 vN; ${yo}
    void main() {
      vec2 d = vN - uC; d.x *= uAspect; d /= uR;                         // in eye radii, from the eye's centre
      float prof = max(0., 1. - d.x * d.x / 2.56);                      // the almond: widest in the middle, closed at 1.6 radii
      float up = uOpen * 0.9 * pow(prof, .7), lo = uOpen * 0.8 * pow(prof, .95);
      float m = d.y > 0. ? d.y - up : -d.y - lo;                        // above 0: behind a lid
      float cover = smoothstep(-.012, .012, m) * uLid;
      float rim = exp(-abs(m) * 46.) * prof * uLid * (1. - smoothstep(1.25, 2.4, uOpen));
      vec2 v = vN * vec2(.82, 1.); float vig = smoothstep(.55, 1.5, length(v)) * uVig;
      float g = (hash(gl_FragCoord.xy + fract(uTime) * 91.7) - .5) * .028;
      vec3 c = vec3(.45, .56, 1.) * rim * 1.6 + g;
      float a = clamp(max(cover, vig) + rim * .5, 0., 1.);
      gl_FragColor = vec4(c, a);${vo}
    }`
}, Co = {
	vertexShader: bo,
	fragmentShader: `
    uniform float uOff, uAmt; varying vec2 vUv; ${yo}
    void main() {
      float lane = floor(vUv.x * 150.), h = hash(vec2(lane, 7.));
      float inl = 1. - abs(fract(vUv.x * 150.) - .5) * 2.;
      float z = vUv.y * (3. + h * 5.) + uOff * (.6 + h) + h * 30.;
      float seg = smoothstep(.72, 1., fract(z)) * step(.72, h);
      float ends = smoothstep(0., .25, vUv.y) * smoothstep(1., .55, vUv.y);
      gl_FragColor = vec4(mix(vec3(.3, .42, 1.), vec3(.8, .86, 1.), h) * seg * pow(inl, 6.) * ends * uAmt * 1.25, 1.);${vo}
    }`
}, wo = {
	vertexShader: "varying vec3 vD; void main() { vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
	fragmentShader: `
    uniform float uTime, uAmt; varying vec3 vD; ${yo}
    float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * vn(p); p = p * 2.03 + 7.1; a *= .5; } return s; }
    void main() {
      vec3 d = normalize(vD); vec2 p = vec2(atan(d.x, -d.z) * 1.6, d.y * 2.4);
      float n = fbm(p * 1.4 + vec2(uTime * .008, 0.)), n2 = fbm(p * 3.1 - vec2(0., uTime * .006) + n);
      float band = exp(-d.y * d.y * 5.);
      vec3 c = vec3(.035, .07, .34) * smoothstep(.38, .85, n) * band + vec3(.16, .2, .6) * pow(n2, 5.) * band * .6;
      c += vec3(.05, .09, .4) * exp(-dot(d.xy, d.xy) * 7.) * step(d.z, 0.) * .5;   // a far glow where the line leads
      gl_FragColor = vec4(c * uAmt, 1.);${vo}
    }`
}, To = {
	vertexShader: "\n    attribute vec3 aTo; attribute vec4 aRnd; attribute float aKind;\n    uniform float uTime, uMorph, uScale, uPush; uniform vec3 uRayO, uRayD;\n    varying float vA; varying vec3 vC;\n    void main() {\n      float m = clamp(uMorph * 1.5 - aRnd.x * .5, 0., 1.); m = m * m * (3. - 2. * m); m *= step(.5, aKind);\n      vec3 p = mix(position, aTo, m);\n      float calm = mix(1., .07, m);\n      p += calm * .42 * vec3(sin(uTime * .31 + aRnd.y * 40.), cos(uTime * .27 + aRnd.z * 40.), sin(uTime * .23 + aRnd.w * 40.));\n      float mid = sin(m * 3.14159); float sw = aRnd.y * 6.2831 + uTime * .6;\n      p.xy += mid * 1.5 * vec2(cos(sw), sin(sw)); p.z += mid * 2.5 * (aRnd.z - .5);\n      vec3 w = p - uRayO; vec3 perp = w - dot(w, uRayD) * uRayD; float dd = dot(perp, perp);\n      p += normalize(perp + 1e-4) * uPush * exp(-dd * .9) * mix(1., .35, m);\n      vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv;\n      float tw = .75 + .25 * sin(uTime * (1.5 + aRnd.w * 3.) + aRnd.x * 50.);\n      vA = smoothstep(.4, 2.6, -mv.z) * (1. - smoothstep(55., 95., -mv.z)) * tw;\n      // a point right in front of the camera would be a large, faint square: it is capped, and one that is invisible is not drawn at all\n      gl_PointSize = min((.55 + aRnd.w * .9) * mix(1., .8, m) * uScale / max(.1, -mv.z), uScale * .42);\n      if (vA < .004) gl_Position = vec4(2., 2., 2., 1.);\n      vec3 cool = mix(vec3(.36, .46, 1.), vec3(.86, .9, 1.), aRnd.x);\n      vC = mix(cool * .8, aKind > 1.5 ? vec3(.5, .62, 1.) * 1.9 : vec3(.92, .94, 1.) * 1.05, m);\n    }",
	fragmentShader: `
    varying float vA; varying vec3 vC;
    void main() { float d = length(gl_PointCoord - .5); float a = smoothstep(.5, .05, d); a *= a;
      gl_FragColor = vec4(vC * a * vA, 1.);${vo} }`
}, Eo = {
	vertexShader: "varying vec2 vUv; varying float vD; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.); vD = -mv.z; gl_Position = projectionMatrix * mv; }",
	fragmentShader: `
    uniform float uTime, uHead, uGain, uFlow; uniform vec3 uCol; varying vec2 vUv; varying float vD;
    void main() {
      if (vUv.x > uHead || vD < 3.) discard;                       // never a fat tube right under the camera
      float nearFade = smoothstep(3., 16., vD);
      float tip = smoothstep(.035, 0., uHead - vUv.x);
      float pulse = pow(.5 + .5 * sin(vUv.x * uFlow - uTime * 3.2), 10.);
      gl_FragColor = vec4(uCol * (uGain * (.75 + 1.3 * pulse) + tip * 3.) * (.05 + .95 * nearFade), 1.);${vo}
    }`
}, Do = {
	vertexShader: bo,
	fragmentShader: `
    uniform sampler2D map; uniform float uA, uAspect; varying vec2 vUv;
    void main() {
      vec2 p = (vUv - .5) * vec2(uAspect, 1.), h = vec2(uAspect, 1.) * .5; float rad = .035;
      vec2 q = abs(p) - h + rad; float sd = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - rad;
      float aa = fwidth(sd) * 1.2; float inside = 1. - smoothstep(-aa, aa, sd);
      vec3 c = texture2D(map, vUv).rgb * .86;
      c += vec3(.55, .65, 1.) * smoothstep(-.012, 0., sd) * .5;          // edge light
      c += vec3(.04, .05, .09) * smoothstep(.2, 1., vUv.y);
      gl_FragColor = vec4(c, inside * uA);${vo}
    }`
}, F = {
	vertexShader: "\n    attribute float aH; uniform float uGrow; varying vec2 vUv; varying float vH;\n    void main() { vUv = uv; float idx = float(gl_InstanceID);\n      float g = clamp(uGrow * 2.2 - idx / 25. * 1.2, 0., 1.); g = 1. - pow(1. - g, 3.); vH = g;\n      vec3 p = position; p.y = (p.y + .5) * aH * g;\n      gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 1.); }",
	fragmentShader: `
    varying vec2 vUv; varying float vH;
    void main() { vec3 c = mix(vec3(.03, .06, .34), vec3(.5, .62, 1.) * 1.5, pow(vUv.y, 2.6)); c += vec3(.8, .9, 1.4) * smoothstep(.985, 1., vUv.y); c *= .82 + .18 * smoothstep(0., .12, vUv.x) * smoothstep(1., .88, vUv.x); gl_FragColor = vec4(c * vH, 1.);${vo} }`
};
// src/Fx.jsx
function Oo() {
	let t = (0, E.useMemo)(() => new e.ShaderMaterial({
		...So,
		transparent: !0,
		depthTest: !1,
		depthWrite: !1,
		uniforms: {
			uC: { value: new e.Vector2() },
			uR: { value: 1 },
			uOpen: { value: 0 },
			uAspect: { value: 1 },
			uLid: { value: 1 },
			uTime: { value: 0 },
			uVig: { value: .7 }
		}
	}), []), n = (0, E.useMemo)(() => new e.BufferGeometry().setAttribute("position", new e.Float32BufferAttribute([
		-1,
		-1,
		0,
		3,
		-1,
		0,
		-1,
		3,
		0
	], 3)), []), r = (0, E.useMemo)(() => new e.Vector3(), []), i = (0, E.useRef)({
		at: 3.2,
		k: 0,
		born: 0
	}), a = (0, E.useRef)();
	return rr(({ camera: e, size: n }, o) => {
		let s = Math.min(o, .05), c = t.uniforms, l = i.current;
		M.ready && (l.born += s);
		let u = 1 - (1 - Ma((l.born - .35) / 1.5)) ** 4;
		if (M.t > l.at && M.p < .05 && (l.k = 1, l.at = M.t + 3.5 + Math.random() * 4), l.k = Math.max(0, l.k - s * 5.5), M.open = u * (1 - .94 * Math.sin(Math.min(1, l.k) * Math.PI)) + N(.02, .13, M.p) * 4, a.current.visible = !(M.soft && M.p > .155), !a.current.visible) return;
		r.set(0, 0, 0).project(e), c.uC.value.set(r.x, r.y);
		let d = Math.max(.5, e.position.z);
		c.uR.value = Ha.r / (d * Math.tan(e.fov * Math.PI / 360)), c.uAspect.value = n.width / n.height, c.uOpen.value = M.open, c.uLid.value = 1 - N(.12, .15, M.p), c.uTime.value = M.t;
	}), /* @__PURE__ */ (0, D.jsx)("mesh", {
		name: "lids",
		ref: a,
		geometry: n,
		material: t,
		frustumCulled: !1,
		renderOrder: 999
	});
}
function ko() {
	let t = (0, E.useRef)(), n = (0, E.useMemo)(() => new e.ShaderMaterial({
		...Co,
		side: e.BackSide,
		transparent: !0,
		depthWrite: !1,
		depthTest: !1,
		blending: e.AdditiveBlending,
		uniforms: {
			uOff: { value: 0 },
			uAmt: { value: 0 }
		}
	}), []), r = (0, E.useMemo)(() => new e.CylinderGeometry(2.6, 2.6, 70, 96, 1, !0).rotateX(Math.PI / 2), []);
	return rr(({ camera: e }, r) => {
		let i = Math.min(r, .05), a = t.current, o = Math.abs(M.vel), s = N(.1, .17, M.p) * (1 - N(.2, .27, M.p)), c = N(.765, .8, M.p) * (1 - N(.82, .86, M.p)), l = Ma(o * 7 - .12) + s * .6 + c * .6;
		n.uniforms.uAmt.value = Pa(n.uniforms.uAmt.value, l, 6, i), n.uniforms.uOff.value += i * (.25 + M.vel * 26 + s * 2 + c * 2), a.visible = n.uniforms.uAmt.value > .01, a.position.copy(e.position), a.quaternion.copy(e.quaternion);
	}), /* @__PURE__ */ (0, D.jsx)("mesh", {
		name: "warp",
		ref: t,
		geometry: r,
		material: n,
		frustumCulled: !1,
		renderOrder: -5
	});
}
function Ao() {
	let t = (0, E.useRef)(), n = (0, E.useMemo)(() => new e.ShaderMaterial({
		...wo,
		side: e.BackSide,
		depthWrite: !1,
		depthTest: !1,
		uniforms: {
			uTime: { value: 0 },
			uAmt: { value: 0 }
		}
	}), []);
	return rr(({ camera: e }) => {
		let r = t.current;
		r.visible = !M.soft && M.p > .14, r.visible && (r.position.copy(e.position), n.uniforms.uTime.value = M.t, n.uniforms.uAmt.value = N(.15, .26, M.p));
	}), /* @__PURE__ */ (0, D.jsx)("mesh", {
		name: "nebula",
		ref: t,
		material: n,
		frustumCulled: !1,
		renderOrder: -10,
		children: /* @__PURE__ */ (0, D.jsx)("sphereGeometry", { args: [
			150,
			32,
			20
		] })
	});
}
// src/Eye.jsx
function jo() {
	let t = (0, E.useRef)(), n = (0, E.useRef)({
		x: 0,
		y: 0,
		at: 1
	}), r = (0, E.useMemo)(() => ({
		zi: Ha.r * Math.cos(Ha.open),
		shell: new e.SphereGeometry(Ha.r, 128, 72, 0, Math.PI * 2, Ha.open, Math.PI - Ha.open).rotateX(Math.PI / 2),
		shellMat: new e.MeshPhysicalMaterial({
			color: 658191,
			roughness: .22,
			metalness: .2,
			clearcoat: +!M.soft,
			clearcoatRoughness: .1,
			envMapIntensity: 1.5
		}),
		irisMat: new e.ShaderMaterial({
			...xo,
			transparent: !0,
			uniforms: {
				uTime: { value: 0 },
				uPupil: { value: .34 },
				uGain: { value: 1 }
			}
		}),
		dome: new e.SphereGeometry(2.62, 96, 40, 0, Math.PI * 2, 0, .874).rotateX(Math.PI / 2),
		domeMat: new e.MeshPhysicalMaterial({
			color: 0,
			roughness: .04,
			metalness: 0,
			clearcoat: +!M.soft,
			clearcoatRoughness: .02,
			envMapIntensity: 1.6,
			transparent: !0,
			blending: e.AdditiveBlending,
			depthWrite: !1
		}),
		ringMat: new e.MeshBasicMaterial({
			color: new e.Color(.5, .62, 1).multiplyScalar(1.5),
			toneMapped: !0
		})
	}), []);
	return rr(({ camera: e, size: i }, a) => {
		let o = t.current, s = Math.min(a, .05);
		if (o.visible = M.p < .235, !o.visible) return;
		let c = 1 - N(.025, .1, M.p), l = n.current, u = o.position.clone().project(e), d = M.sx - u.x, f = M.sy - u.y;
		M.t > l.at && (l.x = (Math.random() - .5) * .07, l.y = (Math.random() - .5) * .05, l.at = M.t + .8 + Math.random() * 2.6);
		let p = Math.atan2(e.position.x, e.position.z) * .8 * c + Ma(d * .42, -.5, .5) * c + l.x * c, m = (-Ma(f * .34, -.36, .36) + l.y) * c;
		o.rotation.y = Pa(o.rotation.y, p, 7, s), o.rotation.x = Pa(o.rotation.x, m, 7, s);
		let h = Math.exp(-(d * d * (i.width / i.height) ** 2 + f * f) * 5), g = .34 + .018 * Math.sin(M.t * 1.3) - .09 * h * c - .1 * M.flash, _ = r.irisMat.uniforms;
		_.uPupil.value = Pa(_.uPupil.value, Na(g, .94, N(.05, .15, M.p)), 6, s), _.uTime.value = M.t, r.domeMat.opacity = 1 - N(.1, .14, M.p);
	}), /* @__PURE__ */ (0, D.jsxs)("group", {
		name: "eye",
		ref: t,
		children: [
			/* @__PURE__ */ (0, D.jsx)("mesh", {
				name: "shell",
				geometry: r.shell,
				material: r.shellMat
			}),
			/* @__PURE__ */ (0, D.jsx)("mesh", {
				name: "iris",
				"position-z": r.zi - .02,
				material: r.irisMat,
				renderOrder: -2,
				children: /* @__PURE__ */ (0, D.jsx)("planeGeometry", { args: [Ha.iris * 2, Ha.iris * 2] })
			}),
			/* @__PURE__ */ (0, D.jsx)("mesh", {
				"position-z": r.zi - .005,
				material: r.ringMat,
				children: /* @__PURE__ */ (0, D.jsx)("torusGeometry", { args: [
					Ha.iris + .005,
					.012,
					8,
					160
				] })
			}),
			/* @__PURE__ */ (0, D.jsx)("mesh", {
				name: "dome",
				geometry: r.dome,
				material: r.domeMat,
				"position-z": .55,
				renderOrder: 5
			})
		]
	});
}
// src/Cloud.jsx
var Mo = (e, t, n) => {
	let r = !1;
	for (let i = 0, a = n.length - 1; i < n.length; a = i++) {
		let [o, s] = n[i], [c, l] = n[a];
		s > t != l > t && e < (c - o) * (t - s) / (l - s) + o && (r = !r);
	}
	return r;
};
function No(t, n) {
	let r = t + n, i = new Float32Array(r * 3), a = new Float32Array(r * 3), o = new Float32Array(r * 4), s = new Float32Array(r), c = Math.random, { a: l, bar: u, node: d } = za, f = Ba.k, p = (e, t, n, r) => {
		a[e * 3] = (t - 60) * f, a[e * 3 + 1] = (60 - n) * f, a[e * 3 + 2] = Ba.z + r * f;
	}, m = l.map((e, t) => [e, l[(t + 1) % l.length]]), h = m.map(([e, t]) => Math.hypot(t[0] - e[0], t[1] - e[1])), g = h.reduce((e, t) => e + t, 0);
	for (let e = 0; e < r; e++) {
		if (o.set([
			c(),
			c(),
			c(),
			c()
		], e * 4), e >= t) {
			let t = -5 - c() * (-Fa + 22), n = 2.4 + Math.sqrt(c()) * 17, r = c() * 6.2832;
			i.set([
				Ia(t) + Math.cos(r) * n,
				Math.sin(r) * n * .72,
				t
			], e * 3), a.set([
				i[e * 3],
				i[e * 3 + 1],
				i[e * 3 + 2]
			], e * 3);
			continue;
		}
		let n = e / t;
		if (n < .2) {
			let t = c() * g, n = 0;
			for (; t > h[n];) t -= h[n++];
			let [r, i] = m[n], a = t / h[n];
			p(e, r[0] + (i[0] - r[0]) * a, r[1] + (i[1] - r[1]) * a, (c() - .5) * 11), s[e] = 1;
		} else if (n < .52) {
			let t, n;
			do
				t = 21 + c() * 78, n = 16 + c() * 88;
			while (!Mo(t, n, l));
			p(e, t, n, (c() < .5 ? -1 : 1) * 5.5 + (c() - .5)), s[e] = 1;
		} else if (n < .8) {
			let t = c() * 6.2832, n = u.x0 + c() * (u.x1 - u.x0);
			p(e, n, u.y + Math.cos(t) * u.r, Math.sin(t) * u.r), s[e] = 2;
		} else {
			let t = c() * 6.2832, r = c() * 2 - 1, i = Math.sqrt(1 - r * r), a = n < .9 ? u.x0 : u.x1;
			p(e, a + i * Math.cos(t) * d, u.y + i * Math.sin(t) * d, r * d), s[e] = 2;
		}
		let r = 3 + Math.cbrt(c()) * 9, f = c() * 6.2832, _ = c() * 2 - 1, v = Math.sqrt(1 - _ * _);
		i.set([
			v * Math.cos(f) * r,
			v * Math.sin(f) * r * .7,
			Ba.z + 9 + _ * r * 1.7
		], e * 3);
	}
	let _ = (e, t) => {
		let n = new Float32Array(e.length);
		for (let i = 0; i < r; i++) for (let r = 0; r < t; r++) n[v[i] * t + r] = e[i * t + r];
		return n;
	}, v = Array.from({ length: r }, (e, t) => t);
	for (let e = r - 1; e > 0; e--) {
		let t = c() * (e + 1) | 0;
		[v[e], v[t]] = [v[t], v[e]];
	}
	let y = new e.BufferGeometry();
	return y.setAttribute("position", new e.BufferAttribute(_(i, 3), 3)), y.setAttribute("aTo", new e.BufferAttribute(_(a, 3), 3)), y.setAttribute("aRnd", new e.BufferAttribute(_(o, 4), 4)), y.setAttribute("aKind", new e.BufferAttribute(_(s, 1), 1)), y.userData.n = r, y;
}
function Po() {
	let t = M.mobile || M.soft, n = (0, E.useMemo)(() => No(t ? 11e3 : 3e4, t ? 5e3 : 12e3), []), r = (0, E.useMemo)(() => new e.ShaderMaterial({
		...To,
		transparent: !0,
		depthWrite: !1,
		blending: e.AdditiveBlending,
		uniforms: {
			uTime: { value: 0 },
			uMorph: { value: 0 },
			uScale: { value: 60 },
			uPush: { value: 0 },
			uRayO: { value: new e.Vector3() },
			uRayD: { value: new e.Vector3(0, 0, -1) }
		}
	}), []), i = (0, E.useMemo)(() => new e.Raycaster(), []), a = (0, E.useMemo)(() => new e.Vector2(), []), { gl: o } = nr();
	return rr(({ camera: e, size: t }, s) => {
		let c = r.uniforms;
		c.uTime.value = M.t, c.uMorph.value = N(.275, .365, M.p), c.uScale.value = t.height * o.getPixelRatio() * (M.mobile ? .085 : M.soft ? .082 : .07) * (1 + (1 - M.dens) * .3);
		let l = Math.round(n.userData.n * M.dens);
		n.drawRange.count !== l && n.setDrawRange(0, l), i.setFromCamera(a.set(M.sx, M.sy), e), c.uRayO.value.copy(i.ray.origin), c.uRayD.value.copy(i.ray.direction), c.uPush.value = Pa(c.uPush.value, M.p > .17 && M.p < .46 ? 1.1 : 0, 3, Math.min(s, .05));
	}), /* @__PURE__ */ (0, D.jsx)("points", {
		name: "cloud",
		geometry: n,
		material: r,
		frustumCulled: !1
	});
}
// src/Line.jsx
var Fo = new e.Color(.42, .54, 1), Io = (t, n, r) => new e.ShaderMaterial({
	...Eo,
	transparent: r,
	depthWrite: !r,
	blending: r ? e.AdditiveBlending : e.NormalBlending,
	uniforms: {
		uTime: { value: 0 },
		uHead: { value: 0 },
		uGain: { value: t },
		uFlow: { value: n },
		uCol: { value: Fo }
	}
});
function Lo() {
	let t = (0, E.useMemo)(() => {
		let t = [];
		for (let e = -34; e >= Fa; e -= 2) t.push(Ra(e));
		let n = new e.CatmullRomCurve3(t);
		return {
			core: new e.TubeGeometry(n, 420, .022, 8),
			halo: new e.TubeGeometry(n, 420, .1, 8),
			coreMat: Io(1.5, 260, !1),
			haloMat: Io(.1, 260, !0)
		};
	}, []), n = (0, E.useRef)(), r = (0, E.useMemo)(() => new e.Vector3(), []);
	return rr(() => {
		let e = (-34 - M.headZ) / (-34 - Fa) * N(.33, .37, M.p);
		for (let n of [t.coreMat, t.haloMat]) n.uniforms.uTime.value = M.t, n.uniforms.uHead.value = e;
		let i = -34 - e * (-34 - Fa);
		n.current.position.copy(Ra(i, r)), n.current.visible = e > .002 && e < .995;
	}), /* @__PURE__ */ (0, D.jsxs)("group", {
		name: "line",
		children: [
			/* @__PURE__ */ (0, D.jsx)("mesh", {
				geometry: t.core,
				material: t.coreMat,
				frustumCulled: !1
			}),
			/* @__PURE__ */ (0, D.jsx)("mesh", {
				geometry: t.halo,
				material: t.haloMat,
				frustumCulled: !1
			}),
			/* @__PURE__ */ (0, D.jsxs)("mesh", {
				ref: n,
				children: [/* @__PURE__ */ (0, D.jsx)("sphereGeometry", { args: [
					.07,
					16,
					12
				] }), /* @__PURE__ */ (0, D.jsx)("meshBasicMaterial", {
					color: [
						3,
						3.6,
						6
					],
					toneMapped: !1
				})]
			})
		]
	});
}
var Ro = {
	Mail: (e) => {
		e.strokeRect(46, 70, 164, 116), e.beginPath(), e.moveTo(46, 76), e.lineTo(128, 140), e.lineTo(210, 76), e.stroke();
	},
	Calendar: (e) => {
		e.strokeRect(50, 62, 156, 138), e.beginPath(), e.moveTo(50, 104), e.lineTo(206, 104), e.moveTo(92, 44), e.lineTo(92, 78), e.moveTo(164, 44), e.lineTo(164, 78), e.stroke(), e.fillRect(84, 130, 26, 26), e.fillRect(146, 130, 26, 26);
	},
	Documents: (e) => {
		e.beginPath(), e.moveTo(70, 40), e.lineTo(152, 40), e.lineTo(190, 78), e.lineTo(190, 216), e.lineTo(70, 216), e.closePath(), e.stroke(), e.beginPath(), e.moveTo(98, 118), e.lineTo(162, 118), e.moveTo(98, 150), e.lineTo(162, 150), e.moveTo(98, 182), e.lineTo(140, 182), e.stroke();
	},
	"Contacts & CRM": (e) => {
		e.beginPath(), e.arc(128, 96, 36, 0, 7), e.stroke(), e.beginPath(), e.arc(128, 222, 76, Math.PI * 1.12, Math.PI * 1.88), e.stroke();
	},
	Databases: (e) => {
		for (let t of [
			70,
			128,
			186
		]) e.beginPath(), e.ellipse(128, t, 72, 24, 0, 0, 7), e.stroke();
		e.beginPath(), e.moveTo(56, 70), e.lineTo(56, 186), e.moveTo(200, 70), e.lineTo(200, 186), e.stroke();
	},
	"Your own computers": (e) => {
		e.strokeRect(44, 56, 168, 112), e.beginPath(), e.moveTo(128, 168), e.lineTo(128, 204), e.moveTo(84, 206), e.lineTo(172, 206), e.stroke();
	}
}, zo = (t) => {
	let n = Object.assign(document.createElement("canvas"), {
		width: 256,
		height: 256
	}), r = n.getContext("2d");
	r.strokeStyle = r.fillStyle = "#fff", r.lineWidth = 13, r.lineJoin = r.lineCap = "round", Ro[t](r);
	let i = new e.CanvasTexture(n);
	return i.anisotropy = 8, i;
}, Bo = (t) => {
	let n = Object.assign(document.createElement("canvas"), {
		width: 768,
		height: 128
	}), r = n.getContext("2d");
	r.font = "600 58px \"Schibsted Grotesk\", system-ui, sans-serif", r.textAlign = "center", r.textBaseline = "middle", r.fillStyle = "#fff", r.fillText(t, 384, 66);
	let i = new e.CanvasTexture(n);
	return i.anisotropy = 8, i.colorSpace = e.SRGBColorSpace, i;
};
function Vo({ keyGeo: t }) {
	let n = (0, E.useRef)([]), r = (0, E.useMemo)(() => Ua.map((t, n) => {
		let r = -47.5 - n * 3.9, i = n % 2 ? 1 : -1, a = M.mobile ? 1.25 : 2.5, o = Ra(r), s = new e.Vector3(o.x + i * (a + n % 3 * .25), .55 + n % 3 * .3, r), c = new e.Vector3((s.x + o.x) / 2, o.y - .1, r - .6);
		return {
			name: t,
			z: r,
			side: i,
			at: s,
			wire: new e.TubeGeometry(new e.QuadraticBezierCurve3(s.clone().add(new e.Vector3(0, -.5, 0)), c, Ra(r - 1.6)), 48, .016, 6),
			wireMat: Io(1.2, 30, !1),
			a: 0,
			body: new e.MeshPhysicalMaterial({
				color: 1382173,
				roughness: .24,
				metalness: .3,
				clearcoat: 1,
				clearcoatRoughness: .14,
				envMapIntensity: 1.3,
				emissive: new e.Color(2310344),
				emissiveIntensity: 0
			}),
			face: new e.MeshBasicMaterial({
				map: zo(t),
				transparent: !0,
				depthWrite: !1,
				blending: e.AdditiveBlending,
				toneMapped: !1
			}),
			text: new e.MeshBasicMaterial({
				map: Bo(t),
				transparent: !0,
				depthWrite: !1,
				opacity: 0
			})
		};
	}), []);
	return rr(({ camera: e }, t) => {
		let i = Math.min(t, .05);
		r.forEach((e, t) => {
			let r = n.current[t];
			if (!r || (r.visible = M.camZ < e.z + 34 && M.camZ > e.z - 1, !r.visible)) return;
			e.a = Pa(e.a, +(M.headZ < e.z), 4, i);
			let a = N(30, 16, M.camZ - e.z);
			r.position.set(e.at.x, e.at.y + Math.sin(M.t * .9 + t * 1.7) * .07, e.at.z), r.scale.setScalar((.6 + .4 * a) * (1 + .06 * Math.sin(Math.min(1, e.a * 1.4) * Math.PI))), r.rotation.set(1.22 + M.sy * .12, -e.side * .42 + M.sx * .14, e.side * .05), e.body.emissiveIntensity = .2 * e.a, e.face.color.setScalar(.3 + 1.9 * e.a), e.text.opacity = a * (.45 + .55 * e.a), e.wireMat.uniforms.uTime.value = M.t, e.wireMat.uniforms.uHead.value = e.a;
		});
	}), r.map((e, r) => /* @__PURE__ */ (0, D.jsxs)("group", {
		name: "tools",
		children: [/* @__PURE__ */ (0, D.jsxs)("group", {
			ref: (e) => n.current[r] = e,
			visible: !1,
			children: [
				/* @__PURE__ */ (0, D.jsx)("mesh", {
					geometry: t,
					material: e.body
				}),
				/* @__PURE__ */ (0, D.jsx)("mesh", {
					"position-y": .19,
					"rotation-x": -Math.PI / 2,
					material: e.face,
					children: /* @__PURE__ */ (0, D.jsx)("planeGeometry", { args: [.62, .62] })
				}),
				/* @__PURE__ */ (0, D.jsx)("mesh", {
					position: [
						0,
						.02,
						.86
					],
					"rotation-x": -Math.PI / 2,
					material: e.text,
					children: /* @__PURE__ */ (0, D.jsx)("planeGeometry", { args: [2.1, .35] })
				})
			]
		}), /* @__PURE__ */ (0, D.jsx)("mesh", {
			geometry: e.wire,
			material: e.wireMat,
			frustumCulled: !1
		})]
	}, e.name));
}
// src/Ends.jsx
function Ho() {
	let t = sr(e.TextureLoader, Wa.map((e) => `${Aa}../img/${e}.jpg`)), n = (0, E.useRef)([]), r = (0, E.useMemo)(() => Wa.map((n, r) => {
		let i = r === Wa.length - 1, a = i ? -103.5 : -78 - r * 4.4, o = r % 2 ? 1 : -1, s = Ra(a), c = M.mobile ? 1.5 : 3.25, l = i ? M.mobile ? 3.3 : 6 : M.mobile ? 2.7 : 4.3, u = t[r];
		return u.colorSpace = e.SRGBColorSpace, u.anisotropy = 8, {
			last: i,
			z: a,
			side: o,
			w: l,
			x: i ? s.x : s.x + o * c,
			y: i ? .62 : .75 + r % 3 * .22,
			yaw: i ? 0 : -o * (M.mobile ? .5 : .62),
			mat: new e.ShaderMaterial({
				...Do,
				transparent: !0,
				depthWrite: !1,
				uniforms: {
					map: { value: u },
					uA: { value: 0 },
					uAspect: { value: 1.6 }
				}
			})
		};
	}), [t]);
	return rr(() => {
		r.forEach((e, t) => {
			let r = n.current[t];
			if (!r) return;
			let i = M.camZ - e.z;
			if (r.visible = i < 34 && i > -.5, !r.visible) return;
			let a = N(32, 19, i) * N(e.last ? .4 : .8, e.last ? 3.2 : 3, i);
			e.mat.uniforms.uA.value = a, r.position.set(e.x, e.y + Math.sin(M.t * .7 + t * 2.1) * .06 - (1 - N(32, 17, i)) * .7, e.z), r.rotation.set(-M.sy * .05, e.yaw + M.sx * .07, 0);
		});
	}), r.map((e, t) => /* @__PURE__ */ (0, D.jsx)("mesh", {
		name: "screens",
		ref: (e) => n.current[t] = e,
		material: e.mat,
		visible: !1,
		renderOrder: 2,
		children: /* @__PURE__ */ (0, D.jsx)("planeGeometry", { args: [e.w, e.w / 1.6] })
	}, t));
}
function Uo() {
	let t = (0, E.useRef)(), n = (0, E.useRef)(), r = .19, i = .36, a = (0, E.useMemo)(() => {
		let t = new e.BoxGeometry(.2, 1, .2);
		return t.setAttribute("aH", new e.InstancedBufferAttribute(new Float32Array(Ga.map((e) => e * r)), 1)), {
			geo: t,
			mat: new e.ShaderMaterial({
				...F,
				uniforms: { uGrow: { value: 0 } }
			}),
			med: new e.MeshBasicMaterial({
				color: 0xffffff,
				transparent: !0,
				opacity: 0
			})
		};
	}, []);
	rr(() => {
		let r = t.current;
		if (r.visible = M.p > .78 && M.p < .975, r.visible) {
			if (!a.done) {
				a.done = !0;
				let t = new e.Matrix4();
				Ga.forEach((e, r) => n.current.setMatrixAt(r, t.makeTranslation((r - 12) * i, 0, 0))), n.current.instanceMatrix.needsUpdate = !0;
			}
			a.mat.uniforms.uGrow.value = N(.81, .875, M.p), a.med.opacity = N(.865, .885, M.p) * .55;
		}
	});
	let o = M.mobile ? .5 : 1;
	return /* @__PURE__ */ (0, D.jsxs)("group", {
		name: "runs",
		ref: t,
		position: [
			M.mobile ? 0 : 1.15,
			M.mobile ? .25 : -1.2,
			-116
		],
		scale: o,
		visible: !1,
		children: [/* @__PURE__ */ (0, D.jsx)("instancedMesh", {
			ref: n,
			args: [
				a.geo,
				a.mat,
				Ga.length
			],
			frustumCulled: !1
		}), /* @__PURE__ */ (0, D.jsx)("mesh", {
			position: [
				0,
				Ka * r,
				.12
			],
			material: a.med,
			children: /* @__PURE__ */ (0, D.jsx)("planeGeometry", { args: [Ga.length * i + .5, .012] })
		})]
	});
}
function Wo({ parts: t }) {
	let n = (0, E.useRef)(), r = (0, E.useMemo)(() => ({
		a: new e.MeshPhysicalMaterial({
			color: 0xf2f3ef,
			roughness: .2,
			metalness: 0,
			clearcoat: 1,
			clearcoatRoughness: .08,
			envMapIntensity: 1.1
		}),
		line: new e.MeshStandardMaterial({
			color: 1714842,
			roughness: .3,
			emissive: new e.Color(.36, .48, 1),
			emissiveIntensity: 1.6
		})
	}), []);
	return rr((e, t) => {
		let i = n.current;
		if (i.visible = M.p > .84, !i.visible) return;
		let a = N(.88, 1, M.p), o = Math.min(t, .05);
		i.rotation.y = Pa(i.rotation.y, Na(-1.25, -.3, a) + M.sx * .35 + Math.sin(M.t * .5) * .05, 4, o), i.rotation.x = Pa(i.rotation.x, -M.sy * .16, 4, o), i.scale.setScalar(Va.k * Na(.55, 1, a)), r.line.emissiveIntensity = 1.3 + .5 * Math.sin(M.t * 1.6) + Ma(M.flash) * 2;
	}), /* @__PURE__ */ (0, D.jsx)("group", {
		name: "mark",
		ref: n,
		position: [
			0,
			-.3,
			Va.z
		],
		visible: !1,
		children: /* @__PURE__ */ (0, D.jsxs)("group", {
			"position-y": 13 / 60,
			children: [
				/* @__PURE__ */ (0, D.jsx)("mesh", {
					geometry: t.A,
					material: r.a
				}),
				/* @__PURE__ */ (0, D.jsx)("mesh", {
					geometry: t.Rod,
					material: r.line
				}),
				/* @__PURE__ */ (0, D.jsx)("mesh", {
					geometry: t.NodeL,
					material: r.line,
					position: t.nl
				}),
				/* @__PURE__ */ (0, D.jsx)("mesh", {
					geometry: t.NodeR,
					material: r.line,
					position: t.nr
				})
			]
		})
	});
}
// src/main.jsx
var Go = document.documentElement, Ko = document.querySelector(".journey"), qo = document.getElementById("journey-gl"), I = matchMedia("(prefers-reduced-motion: reduce)").matches, L = () => {
	try {
		let e = document.createElement("canvas").getContext("webgl2");
		if (!e) return null;
		let t = e.getExtension("WEBGL_debug_renderer_info"), n = String(t && e.getParameter(t.UNMASKED_RENDERER_WEBGL) || e.getParameter(e.RENDERER) || ""), r = e.getExtension("WEBGL_lose_context");
		return r && r.loseContext(), n;
	} catch {
		return null;
	}
}, Jo = () => Go.classList.remove("jr", "in-journey"), Yo = class extends E.Component {
	state = { dead: !1 };
	static getDerivedStateFromError() {
		return { dead: !0 };
	}
	componentDidCatch(e) {
		console.warn("journey:", e), Jo();
	}
	render() {
		return this.state.dead ? null : this.props.children;
	}
};
function Xo() {
	let e = sr(Pi, Aa + "asap.glb"), t = (0, E.useMemo)(() => {
		let t = {};
		return e.scene.traverse((e) => {
			e.isMesh && (t[e.name] = e.geometry, e.name === "NodeL" && (t.nl = e.position.clone()), e.name === "NodeR" && (t.nr = e.position.clone()));
		}), t;
	}, [e]);
	return (0, E.useEffect)(() => {
		M.warm && M.warm();
	}, []), /* @__PURE__ */ (0, D.jsxs)(D.Fragment, { children: [/* @__PURE__ */ (0, D.jsx)(Vo, { keyGeo: t.Key }), /* @__PURE__ */ (0, D.jsx)(Wo, { parts: t })] });
}
function R() {
	let [e, t] = (0, E.useState)(M.mobile), [n, r] = (0, E.useState)("always");
	return (0, E.useEffect)(() => {
		let e = () => {
			let e = innerWidth < 760, n = M.mobile;
			Ya(e), e !== n && t(e), M.metric.top = Ko.getBoundingClientRect().top + scrollY, M.metric.run = Math.max(1, Ko.offsetHeight - M.pin.offsetHeight);
			let r = M.pin.getBoundingClientRect();
			M.metric.w = r.width, M.metric.h = r.height;
		};
		e(), addEventListener("load", e);
		let n = (e) => {
			M.px = e.clientX / M.metric.w * 2 - 1, M.py = -(e.clientY / M.metric.h * 2 - 1);
		}, i = () => {
			M.flash = 1;
		};
		addEventListener("resize", e), addEventListener("pointermove", n, { passive: !0 }), addEventListener("pointerdown", i, { passive: !0 });
		let a = !0, o = () => r(a && !document.hidden ? "always" : "never"), s = new IntersectionObserver(([e]) => {
			a = e.isIntersecting, o();
		});
		s.observe(Ko);
		let c = new IntersectionObserver(([e]) => Go.classList.toggle("in-journey", e.isIntersecting), { rootMargin: "-55% 0px 0px 0px" });
		return c.observe(Ko), document.addEventListener("visibilitychange", o), () => {
			removeEventListener("resize", e), removeEventListener("load", e), removeEventListener("pointermove", n), removeEventListener("pointerdown", i), s.disconnect(), c.disconnect(), document.removeEventListener("visibilitychange", o);
		};
	}, []), /* @__PURE__ */ (0, D.jsxs)(Mi, {
		frameloop: n,
		dpr: M.scale,
		flat: !1,
		resize: {
			scroll: !1,
			debounce: {
				scroll: 50,
				resize: 0
			}
		},
		gl: {
			antialias: !M.soft,
			alpha: !1,
			stencil: !1,
			powerPreference: "high-performance"
		},
		camera: {
			fov: e ? 52 : 40,
			near: .05,
			far: 400,
			position: [
				0,
				0,
				12
			]
		},
		onCreated: ({ gl: e }) => e.domElement.addEventListener("webglcontextlost", Jo),
		children: [
			/* @__PURE__ */ (0, D.jsx)(_o, {}),
			/* @__PURE__ */ (0, D.jsx)("directionalLight", {
				position: [
					-5,
					7,
					9
				],
				intensity: 2.4
			}),
			/* @__PURE__ */ (0, D.jsx)("pointLight", {
				position: [
					5,
					-2,
					5
				],
				intensity: 40,
				color: "#4a6bff",
				distance: 30
			}),
			/* @__PURE__ */ (0, D.jsx)("pointLight", {
				position: [
					3,
					3,
					-124
				],
				intensity: 60,
				color: "#ffffff",
				distance: 40
			}),
			/* @__PURE__ */ (0, D.jsx)(Ao, {}),
			/* @__PURE__ */ (0, D.jsx)(ko, {}),
			/* @__PURE__ */ (0, D.jsx)(jo, {}),
			/* @__PURE__ */ (0, D.jsx)(Po, {}),
			/* @__PURE__ */ (0, D.jsx)(Lo, {}),
			/* @__PURE__ */ (0, D.jsx)(E.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ (0, D.jsx)(Xo, {})
			}),
			/* @__PURE__ */ (0, D.jsx)(E.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ (0, D.jsx)(Ho, {})
			}),
			/* @__PURE__ */ (0, D.jsx)(Uo, {}),
			/* @__PURE__ */ (0, D.jsx)(Oo, {})
		]
	}, e ? "m" : "d");
}
var Zo = Ko && qo && !I && !ja.has("static") ? L() : null;
if (Zo == null) Jo();
else {
	M.el = Ko, M.pin = Ko.querySelector(".j-pin"), Ya(innerWidth < 760), M.soft = ja.has("soft") || /llvmpipe|swiftshader|softpipe|software|basic render/i.test(Zo), Go.classList.toggle("soft", M.soft), M.cap0 = M.cap = M.soft ? 1 : Math.min(devicePixelRatio || 1, M.mobile ? 1.25 : 1.5), M.floor = M.soft ? .8 : .75, M.scale = M.cap, M.bloom = !M.soft;
	let e = ja.get("q");
	e === "low" ? (M.scale = .6, M.bloom = !1) : e === "mid" ? (M.scale = Math.min(1, M.cap), M.bloom = !0) : e === "high" && (M.scale = M.cap, M.bloom = !0), ja.get("s") && (M.scale = +ja.get("s")), M.pinQ = !!(e || ja.get("s")), M.fix = ja.has("p") ? +ja.get("p") : null, window.asapJourney = M, Go.classList.add("jr", "in-journey");
	let t = Object.values(Qa).map((e) => Math.min(1, Math.max(0, (Math.max(0, e[1]) + Math.min(1, e[2])) / 2)));
	document.querySelectorAll(".j-rail button").forEach((e, n) => e.addEventListener("click", () => {
		scrollTo({
			top: M.metric.top + t[n] * M.metric.run,
			behavior: "smooth"
		});
	})), (0, kt.createRoot)(qo).render(/* @__PURE__ */ (0, D.jsx)(Yo, { children: /* @__PURE__ */ (0, D.jsx)(R, {}) }));
}
