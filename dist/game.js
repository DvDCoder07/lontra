(() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a2, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a2, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a2, prop, b[prop]);
      }
    return a2;
  };
  var __spreadProps = (a2, b) => __defProps(a2, __getOwnPropDescs(b));
  var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
  var __esm = (fn, res) => function __init() {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  };
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __publicField = (obj, key, value) => {
    __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
    return value;
  };
  var __async = (__this, __arguments, generator) => {
    return new Promise((resolve, reject) => {
      var fulfilled = (value) => {
        try {
          step(generator.next(value));
        } catch (e) {
          reject(e);
        }
      };
      var rejected = (value) => {
        try {
          step(generator.throw(value));
        } catch (e) {
          reject(e);
        }
      };
      var step = (x2) => x2.done ? resolve(x2.value) : Promise.resolve(x2.value).then(fulfilled, rejected);
      step((generator = generator.apply(__this, __arguments)).next());
    });
  };

  // node_modules/kaboom/dist/kaboom.mjs
  function me(l) {
    return l * Math.PI / 180;
  }
  function Bt(l) {
    return l * 180 / Math.PI;
  }
  function te(l, r, o) {
    return r > o ? te(l, o, r) : Math.min(Math.max(l, r), o);
  }
  function We(l, r, o) {
    return l + (r - l) * o;
  }
  function ht(l, r, o, u, b) {
    return u + (l - r) / (o - r) * (b - u);
  }
  function _n(l, r, o, u, b) {
    return te(ht(l, r, o, u, b), u, b);
  }
  function f(...l) {
    if (l.length === 1) {
      if (l[0] instanceof D)
        return f(l[0].x, l[0].y);
      if (Array.isArray(l[0]) && l[0].length === 2)
        return f(...l[0]);
    }
    return new D(...l);
  }
  function x(...l) {
    if (l.length === 0)
      return new E(255, 255, 255);
    if (l.length === 1) {
      if (l[0] instanceof E)
        return l[0].clone();
      if (Array.isArray(l[0]) && l[0].length === 3)
        return E.fromArray(l[0]);
    }
    return new E(...l);
  }
  function zn(l, r, o, u) {
    return new j(l, r, o, u);
  }
  function Vt(l, r, o, u = Math.sin) {
    return l + (u(o) + 1) / 2 * (r - l);
  }
  function qn(l) {
    return l != null && (Lt.seed = l), Lt.seed;
  }
  function Qe(...l) {
    return Lt.genAny(...l);
  }
  function Gt(...l) {
    return Math.floor(Qe(...l));
  }
  function Hn(l) {
    return Qe() <= l;
  }
  function $n(l) {
    return l[Gt(l.length)];
  }
  function Yn(l, r) {
    return l.pos.x + l.width > r.pos.x && l.pos.x < r.pos.x + r.width && l.pos.y + l.height > r.pos.y && l.pos.y < r.pos.y + r.height;
  }
  function ds(l, r) {
    if (l.p1.x === l.p2.x && l.p1.y === l.p2.y || r.p1.x === r.p2.x && r.p1.y === r.p2.y)
      return null;
    let o = (r.p2.y - r.p1.y) * (l.p2.x - l.p1.x) - (r.p2.x - r.p1.x) * (l.p2.y - l.p1.y);
    if (o === 0)
      return null;
    let u = ((r.p2.x - r.p1.x) * (l.p1.y - r.p1.y) - (r.p2.y - r.p1.y) * (l.p1.x - r.p1.x)) / o, b = ((l.p2.x - l.p1.x) * (l.p1.y - r.p1.y) - (l.p2.y - l.p1.y) * (l.p1.x - r.p1.x)) / o;
    return u < 0 || u > 1 || b < 0 || b > 1 ? null : u;
  }
  function Ne(l, r) {
    let o = ds(l, r);
    return o ? f(l.p1.x + o * (l.p2.x - l.p1.x), l.p1.y + o * (l.p2.y - l.p1.y)) : null;
  }
  function Xn(l, r) {
    if (ze(l, r.p1) || ze(l, r.p2))
      return true;
    let o = l.points();
    return !!Ne(r, new ie(o[0], o[1])) || !!Ne(r, new ie(o[1], o[2])) || !!Ne(r, new ie(o[2], o[3])) || !!Ne(r, new ie(o[3], o[0]));
  }
  function ze(l, r) {
    return r.x > l.pos.x && r.x < l.pos.x + l.width && r.y > l.pos.y && r.y < l.pos.y + l.height;
  }
  function Kn(l, r) {
    return l.center.dist(r) < l.radius;
  }
  function Jn(l, r) {
    let o = false, u = l.pts;
    for (let b = 0, m = u.length - 1; b < u.length; m = b++)
      u[b].y > r.y != u[m].y > r.y && r.x < (u[m].x - u[b].x) * (r.y - u[b].y) / (u[m].y - u[b].y) + u[b].x && (o = !o);
    return o;
  }
  function Zn(l, r) {
    let o = Number.MAX_VALUE, u = f(0);
    for (let b of [l, r])
      for (let m = 0; m < b.pts.length; m++) {
        let C = b.pts[m], T = b.pts[(m + 1) % b.pts.length].sub(C).normal().unit(), O = Number.MAX_VALUE, F = -Number.MAX_VALUE;
        for (let V = 0; V < l.pts.length; V++) {
          let Y = l.pts[V].dot(T);
          O = Math.min(O, Y), F = Math.max(F, Y);
        }
        let U = Number.MAX_VALUE, g = -Number.MAX_VALUE;
        for (let V = 0; V < r.pts.length; V++) {
          let Y = r.pts[V].dot(T);
          U = Math.min(U, Y), g = Math.max(g, Y);
        }
        let de = Math.min(F, g) - Math.max(O, U);
        if (de < 0)
          return null;
        if (de < Math.abs(o)) {
          let V = g - O, Y = U - F;
          o = Math.abs(V) < Math.abs(Y) ? V : Y, u = T.scale(o);
        }
      }
    return u;
  }
  function It(l, r) {
    let o = typeof l, u = typeof r;
    if (o !== u)
      return false;
    if (o === "object" && u === "object") {
      let b = Object.keys(l), m = Object.keys(r);
      if (b.length !== m.length)
        return false;
      for (let C of b) {
        let R = l[C], T = r[C];
        if (!(typeof R == "function" && typeof T == "function") && !It(R, T))
          return false;
      }
      return true;
    }
    return l === r;
  }
  function fs(l) {
    let r = window.atob(l), o = r.length, u = new Uint8Array(o);
    for (let b = 0; b < o; b++)
      u[b] = r.charCodeAt(b);
    return u.buffer;
  }
  function Wn(l) {
    return fs(l.split(",")[1]);
  }
  function dt(l, r) {
    let o = document.createElement("a");
    o.href = r, o.download = l, o.click();
  }
  function Nt(l, r) {
    dt(l, "data:text/plain;charset=utf-8," + r);
  }
  function Qn(l, r) {
    Nt(l, JSON.stringify(r));
  }
  function jt(l, r) {
    let o = URL.createObjectURL(r);
    dt(l, o), URL.revokeObjectURL(o);
  }
  function _t(l) {
    return l.match(/^data:\w+\/\w+;base64,.+/);
  }
  function Ht(l) {
    return l === "pressed" || l === "rpressed" ? "down" : l === "released" ? "up" : l;
  }
  function Ms(l) {
    l.requestFullscreen ? l.requestFullscreen() : l.webkitRequestFullscreen && l.webkitRequestFullscreen();
  }
  function Ls() {
    document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullScreen && document.webkitExitFullScreen();
  }
  function Bs() {
    return document.fullscreenElement || document.webkitFullscreenElement;
  }
  function et(l) {
    switch (l) {
      case "topleft":
        return f(-1, -1);
      case "top":
        return f(0, -1);
      case "topright":
        return f(1, -1);
      case "left":
        return f(-1, 0);
      case "center":
        return f(0, 0);
      case "right":
        return f(1, 0);
      case "botleft":
        return f(-1, 1);
      case "bot":
        return f(0, 1);
      case "botright":
        return f(1, 1);
      default:
        return l;
    }
  }
  function Vs(l) {
    switch (l) {
      case "left":
        return 0;
      case "center":
        return 0.5;
      case "right":
        return 1;
      default:
        return 0;
    }
  }
  function $t() {
    return new AudioBuffer({ length: 1, numberOfChannels: 1, sampleRate: 44100 });
  }
  var Mt, as, a, us, Z, cs, H, D, je, ge, se, E, kn, j, A, ls, hs, jn, _e, Lt, ie, I, pe, ke, oe, ce, ne, le, er, qe, he, tr, nr, gs, kt, rr, ir, ys, sr, or, Us, ar, ur, cr, xs, Es, Ss, Cs, ft, lr, Ts, mt, As, hr, pt, dr, Os, pr, gt, gr, fr, mr, Ps, Rs, zt, qt, Ds, Fs, ao;
  var init_kaboom = __esm({
    "node_modules/kaboom/dist/kaboom.mjs"() {
      Mt = Object.defineProperty;
      as = /* @__PURE__ */ __name((l, r, o) => r in l ? Mt(l, r, { enumerable: true, configurable: true, writable: true, value: o }) : l[r] = o, "as");
      a = /* @__PURE__ */ __name((l, r) => Mt(l, "name", { value: r, configurable: true }), "a");
      us = /* @__PURE__ */ __name((l, r) => {
        for (var o in r)
          Mt(l, o, { get: r[o], enumerable: true });
      }, "us");
      Z = /* @__PURE__ */ __name((l, r, o) => (as(l, typeof r != "symbol" ? r + "" : r, o), o), "Z");
      cs = (() => {
        for (var l = new Uint8Array(128), r = 0; r < 64; r++)
          l[r < 26 ? r + 65 : r < 52 ? r + 71 : r < 62 ? r - 4 : r * 4 - 205] = r;
        return (o) => {
          for (var u = o.length, b = new Uint8Array((u - (o[u - 1] == "=") - (o[u - 2] == "=")) * 3 / 4 | 0), m = 0, C = 0; m < u; ) {
            var R = l[o.charCodeAt(m++)], T = l[o.charCodeAt(m++)], O = l[o.charCodeAt(m++)], F = l[o.charCodeAt(m++)];
            b[C++] = R << 2 | T >> 4, b[C++] = T << 4 | O >> 2, b[C++] = O << 6 | F;
          }
          return b;
        };
      })();
      __name(me, "me");
      a(me, "deg2rad");
      __name(Bt, "Bt");
      a(Bt, "rad2deg");
      __name(te, "te");
      a(te, "clamp");
      __name(We, "We");
      a(We, "lerp");
      __name(ht, "ht");
      a(ht, "map");
      __name(_n, "_n");
      a(_n, "mapc");
      H = /* @__PURE__ */ __name(class {
        constructor(r = 0, o = r) {
          __publicField(this, "x", 0);
          __publicField(this, "y", 0);
          this.x = r, this.y = o;
        }
        static fromAngle(r) {
          let o = me(r);
          return new H(Math.cos(o), Math.sin(o));
        }
        clone() {
          return new H(this.x, this.y);
        }
        add(...r) {
          let o = f(...r);
          return new H(this.x + o.x, this.y + o.y);
        }
        sub(...r) {
          let o = f(...r);
          return new H(this.x - o.x, this.y - o.y);
        }
        scale(...r) {
          let o = f(...r);
          return new H(this.x * o.x, this.y * o.y);
        }
        dist(...r) {
          let o = f(...r);
          return Math.sqrt((this.x - o.x) * (this.x - o.x) + (this.y - o.y) * (this.y - o.y));
        }
        len() {
          return this.dist(new H(0, 0));
        }
        unit() {
          let r = this.len();
          return r === 0 ? new H(0) : this.scale(1 / r);
        }
        normal() {
          return new H(this.y, -this.x);
        }
        dot(r) {
          return this.x * r.x + this.y * r.y;
        }
        angle(...r) {
          let o = f(...r);
          return Bt(Math.atan2(this.y - o.y, this.x - o.x));
        }
        lerp(r, o) {
          return new H(We(this.x, r.x, o), We(this.y, r.y, o));
        }
        isZero() {
          return this.x === 0 && this.y === 0;
        }
        toFixed(r) {
          return new H(Number(this.x.toFixed(r)), Number(this.y.toFixed(r)));
        }
        eq(r) {
          return this.x === r.x && this.y === r.y;
        }
        toString() {
          return `vec2(${this.x.toFixed(2)}, ${this.y.toFixed(2)})`;
        }
      }, "H");
      D = H;
      a(D, "Vec2"), Z(D, "LEFT", new H(-1, 0)), Z(D, "RIGHT", new H(1, 0)), Z(D, "UP", new H(0, -1)), Z(D, "DOWN", new H(0, 1));
      __name(f, "f");
      a(f, "vec2");
      je = /* @__PURE__ */ __name(class {
        constructor(r, o, u) {
          __publicField(this, "x", 0);
          __publicField(this, "y", 0);
          __publicField(this, "z", 0);
          this.x = r, this.y = o, this.z = u;
        }
        xy() {
          return f(this.x, this.y);
        }
      }, "je");
      a(je, "Vec3");
      ge = a((l, r, o) => new je(l, r, o), "vec3");
      se = /* @__PURE__ */ __name(class {
        constructor(r, o, u) {
          __publicField(this, "r", 255);
          __publicField(this, "g", 255);
          __publicField(this, "b", 255);
          this.r = te(r, 0, 255), this.g = te(o, 0, 255), this.b = te(u, 0, 255);
        }
        static fromArray(r) {
          return new se(r[0], r[1], r[2]);
        }
        static fromHex(r) {
          if (typeof r == "number")
            return new se(r >> 16 & 255, r >> 8 & 255, r >> 0 & 255);
          {
            let o = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(r);
            return new se(parseInt(o[1], 16), parseInt(o[2], 16), parseInt(o[3], 16));
          }
        }
        static fromHSL(r, o, u) {
          if (o == 0)
            return x(255 * u, 255 * u, 255 * u);
          let b = a((F, U, g) => (g < 0 && (g += 1), g > 1 && (g -= 1), g < 1 / 6 ? F + (U - F) * 6 * g : g < 1 / 2 ? U : g < 2 / 3 ? F + (U - F) * (2 / 3 - g) * 6 : F), "hue2rgb"), m = u < 0.5 ? u * (1 + o) : u + o - u * o, C = 2 * u - m, R = b(C, m, r + 1 / 3), T = b(C, m, r), O = b(C, m, r - 1 / 3);
          return new se(Math.round(R * 255), Math.round(T * 255), Math.round(O * 255));
        }
        clone() {
          return new se(this.r, this.g, this.b);
        }
        lighten(r) {
          return new se(this.r + r, this.g + r, this.b + r);
        }
        darken(r) {
          return this.lighten(-r);
        }
        invert() {
          return new se(255 - this.r, 255 - this.g, 255 - this.b);
        }
        mult(r) {
          return new se(this.r * r.r / 255, this.g * r.g / 255, this.b * r.b / 255);
        }
        eq(r) {
          return this.r === r.r && this.g === r.g && this.b === r.b;
        }
        toString() {
          return `rgb(${this.r}, ${this.g}, ${this.b})`;
        }
        toHex() {
          return "#" + ((1 << 24) + (this.r << 16) + (this.g << 8) + this.b).toString(16).slice(1);
        }
      }, "se");
      E = se;
      a(E, "Color"), Z(E, "RED", x(255, 0, 0)), Z(E, "GREEN", x(0, 255, 0)), Z(E, "BLUE", x(0, 0, 255)), Z(E, "YELLOW", x(255, 255, 0)), Z(E, "MAGENTA", x(255, 0, 255)), Z(E, "CYAN", x(0, 255, 255)), Z(E, "WHITE", x(255, 255, 255)), Z(E, "BLACK", x(0, 0, 0));
      __name(x, "x");
      a(x, "rgb");
      kn = a((l, r, o) => E.fromHSL(l, r, o), "hsl2rgb");
      j = /* @__PURE__ */ __name(class {
        constructor(r, o, u, b) {
          __publicField(this, "x", 0);
          __publicField(this, "y", 0);
          __publicField(this, "w", 1);
          __publicField(this, "h", 1);
          this.x = r, this.y = o, this.w = u, this.h = b;
        }
        scale(r) {
          return new j(this.x + this.w * r.x, this.y + this.h * r.y, this.w * r.w, this.h * r.h);
        }
        clone() {
          return new j(this.x, this.y, this.w, this.h);
        }
        eq(r) {
          return this.x === r.x && this.y === r.y && this.w === r.w && this.h === r.h;
        }
        toString() {
          return `quad(${this.x}, ${this.y}, ${this.w}, ${this.h})`;
        }
      }, "j");
      a(j, "Quad");
      __name(zn, "zn");
      a(zn, "quad");
      A = /* @__PURE__ */ __name(class {
        constructor(r) {
          __publicField(this, "m", [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
          r && (this.m = r);
        }
        static translate(r) {
          return new A([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, r.x, r.y, 0, 1]);
        }
        static scale(r) {
          return new A([r.x, 0, 0, 0, 0, r.y, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
        }
        static rotateX(r) {
          return r = me(-r), new A([1, 0, 0, 0, 0, Math.cos(r), -Math.sin(r), 0, 0, Math.sin(r), Math.cos(r), 0, 0, 0, 0, 1]);
        }
        static rotateY(r) {
          return r = me(-r), new A([Math.cos(r), 0, Math.sin(r), 0, 0, 1, 0, 0, -Math.sin(r), 0, Math.cos(r), 0, 0, 0, 0, 1]);
        }
        static rotateZ(r) {
          return r = me(-r), new A([Math.cos(r), -Math.sin(r), 0, 0, Math.sin(r), Math.cos(r), 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
        }
        translate(r) {
          return this.mult(A.translate(r));
        }
        scale(r) {
          return this.mult(A.scale(r));
        }
        rotateX(r) {
          return this.mult(A.rotateX(r));
        }
        rotateY(r) {
          return this.mult(A.rotateY(r));
        }
        rotateZ(r) {
          return this.mult(A.rotateZ(r));
        }
        mult(r) {
          let o = [];
          for (let u = 0; u < 4; u++)
            for (let b = 0; b < 4; b++)
              o[u * 4 + b] = this.m[0 * 4 + b] * r.m[u * 4 + 0] + this.m[1 * 4 + b] * r.m[u * 4 + 1] + this.m[2 * 4 + b] * r.m[u * 4 + 2] + this.m[3 * 4 + b] * r.m[u * 4 + 3];
          return new A(o);
        }
        multVec4(r) {
          return { x: r.x * this.m[0] + r.y * this.m[4] + r.z * this.m[8] + r.w * this.m[12], y: r.x * this.m[1] + r.y * this.m[5] + r.z * this.m[9] + r.w * this.m[13], z: r.x * this.m[2] + r.y * this.m[6] + r.z * this.m[10] + r.w * this.m[14], w: r.x * this.m[3] + r.y * this.m[7] + r.z * this.m[11] + r.w * this.m[15] };
        }
        multVec3(r) {
          let o = this.multVec4({ x: r.x, y: r.y, z: r.z, w: 1 });
          return ge(o.x, o.y, o.z);
        }
        multVec2(r) {
          return f(r.x * this.m[0] + r.y * this.m[4] + 0 * this.m[8] + 1 * this.m[12], r.x * this.m[1] + r.y * this.m[5] + 0 * this.m[9] + 1 * this.m[13]);
        }
        invert() {
          let r = [], o = this.m[10] * this.m[15] - this.m[14] * this.m[11], u = this.m[9] * this.m[15] - this.m[13] * this.m[11], b = this.m[9] * this.m[14] - this.m[13] * this.m[10], m = this.m[8] * this.m[15] - this.m[12] * this.m[11], C = this.m[8] * this.m[14] - this.m[12] * this.m[10], R = this.m[8] * this.m[13] - this.m[12] * this.m[9], T = this.m[6] * this.m[15] - this.m[14] * this.m[7], O = this.m[5] * this.m[15] - this.m[13] * this.m[7], F = this.m[5] * this.m[14] - this.m[13] * this.m[6], U = this.m[4] * this.m[15] - this.m[12] * this.m[7], g = this.m[4] * this.m[14] - this.m[12] * this.m[6], de = this.m[5] * this.m[15] - this.m[13] * this.m[7], V = this.m[4] * this.m[13] - this.m[12] * this.m[5], Y = this.m[6] * this.m[11] - this.m[10] * this.m[7], Ee = this.m[5] * this.m[11] - this.m[9] * this.m[7], Se = this.m[5] * this.m[10] - this.m[9] * this.m[6], tt = this.m[4] * this.m[11] - this.m[8] * this.m[7], nt = this.m[4] * this.m[10] - this.m[8] * this.m[6], Ce = this.m[4] * this.m[9] - this.m[8] * this.m[5];
          r[0] = this.m[5] * o - this.m[6] * u + this.m[7] * b, r[4] = -(this.m[4] * o - this.m[6] * m + this.m[7] * C), r[8] = this.m[4] * u - this.m[5] * m + this.m[7] * R, r[12] = -(this.m[4] * b - this.m[5] * C + this.m[6] * R), r[1] = -(this.m[1] * o - this.m[2] * u + this.m[3] * b), r[5] = this.m[0] * o - this.m[2] * m + this.m[3] * C, r[9] = -(this.m[0] * u - this.m[1] * m + this.m[3] * R), r[13] = this.m[0] * b - this.m[1] * C + this.m[2] * R, r[2] = this.m[1] * T - this.m[2] * O + this.m[3] * F, r[6] = -(this.m[0] * T - this.m[2] * U + this.m[3] * g), r[10] = this.m[0] * de - this.m[1] * U + this.m[3] * V, r[14] = -(this.m[0] * F - this.m[1] * g + this.m[2] * V), r[3] = -(this.m[1] * Y - this.m[2] * Ee + this.m[3] * Se), r[7] = this.m[0] * Y - this.m[2] * tt + this.m[3] * nt, r[11] = -(this.m[0] * Ee - this.m[1] * tt + this.m[3] * Ce), r[15] = this.m[0] * Se - this.m[1] * nt + this.m[2] * Ce;
          let wt = this.m[0] * r[0] + this.m[1] * r[4] + this.m[2] * r[8] + this.m[3] * r[12];
          for (let Te = 0; Te < 4; Te++)
            for (let Ae = 0; Ae < 4; Ae++)
              r[Te * 4 + Ae] *= 1 / wt;
          return new A(r);
        }
        clone() {
          return new A(this.m);
        }
        toString() {
          return this.m.toString();
        }
      }, "A");
      a(A, "Mat4");
      __name(Vt, "Vt");
      a(Vt, "wave");
      ls = 1103515245;
      hs = 12345;
      jn = 2147483648;
      _e = /* @__PURE__ */ __name(class {
        constructor(r) {
          __publicField(this, "seed");
          this.seed = r;
        }
        gen() {
          return this.seed = (ls * this.seed + hs) % jn, this.seed / jn;
        }
        genNumber(r, o) {
          return r + this.gen() * (o - r);
        }
        genVec2(r, o) {
          return new D(this.genNumber(r.x, o.x), this.genNumber(r.y, o.y));
        }
        genColor(r, o) {
          return new E(this.genNumber(r.r, o.r), this.genNumber(r.g, o.g), this.genNumber(r.b, o.b));
        }
        genAny(...r) {
          if (r.length === 0)
            return this.gen();
          if (r.length === 1) {
            if (typeof r[0] == "number")
              return this.genNumber(0, r[0]);
            if (r[0] instanceof D)
              return this.genVec2(f(0, 0), r[0]);
            if (r[0] instanceof E)
              return this.genColor(x(0, 0, 0), r[0]);
          } else if (r.length === 2) {
            if (typeof r[0] == "number" && typeof r[1] == "number")
              return this.genNumber(r[0], r[1]);
            if (r[0] instanceof D && r[1] instanceof D)
              return this.genVec2(r[0], r[1]);
            if (r[0] instanceof E && r[1] instanceof E)
              return this.genColor(r[0], r[1]);
          }
        }
      }, "_e");
      a(_e, "RNG");
      Lt = new _e(Date.now());
      __name(qn, "qn");
      a(qn, "randSeed");
      __name(Qe, "Qe");
      a(Qe, "rand");
      __name(Gt, "Gt");
      a(Gt, "randi");
      __name(Hn, "Hn");
      a(Hn, "chance");
      __name($n, "$n");
      a($n, "choose");
      __name(Yn, "Yn");
      a(Yn, "testRectRect");
      __name(ds, "ds");
      a(ds, "testLineLineT");
      __name(Ne, "Ne");
      a(Ne, "testLineLine");
      __name(Xn, "Xn");
      a(Xn, "testRectLine");
      __name(ze, "ze");
      a(ze, "testRectPoint");
      __name(Kn, "Kn");
      a(Kn, "testCirclePoint");
      __name(Jn, "Jn");
      a(Jn, "testPolygonPoint");
      ie = /* @__PURE__ */ __name(class {
        constructor(r, o) {
          __publicField(this, "p1");
          __publicField(this, "p2");
          this.p1 = r, this.p2 = o;
        }
        transform(r) {
          return new ie(r.multVec2(this.p1), r.multVec2(this.p2));
        }
        bbox() {
          return I.fromPoints(this.p1, this.p2);
        }
      }, "ie");
      a(ie, "Line");
      I = /* @__PURE__ */ __name(class {
        constructor(r, o, u) {
          __publicField(this, "pos");
          __publicField(this, "width");
          __publicField(this, "height");
          this.pos = r, this.width = o, this.height = u;
        }
        static fromPoints(r, o) {
          return new I(r.clone(), o.x - r.x, o.y - r.y);
        }
        center() {
          return new D(this.pos.x + this.width / 2, this.pos.y + this.height / 2);
        }
        points() {
          return [this.pos, this.pos.add(this.width, 0), this.pos.add(this.width, this.height), this.pos.add(0, this.height)];
        }
        transform(r) {
          return new oe(this.points().map((o) => r.multVec2(o)));
        }
        bbox() {
          return new I(this.pos.clone(), this.width, this.height);
        }
        distToPoint(r) {
          let o = this.pos, u = this.pos.add(this.width, this.height), b = Math.max(o.x - r.x, 0, r.x - u.x), m = Math.max(o.y - r.y, 0, r.y - u.y);
          return Math.sqrt(b * b + m * m);
        }
      }, "I");
      a(I, "Rect");
      pe = /* @__PURE__ */ __name(class {
        constructor(r, o) {
          __publicField(this, "center");
          __publicField(this, "radius");
          this.center = r, this.radius = o;
        }
        transform(r) {
          return new ke(this.center, this.radius, this.radius).transform(r);
        }
        bbox() {
          return I.fromPoints(this.center.sub(f(this.radius)), this.center.add(f(this.radius)));
        }
      }, "pe");
      a(pe, "Circle");
      ke = /* @__PURE__ */ __name(class {
        constructor(r, o, u) {
          __publicField(this, "center");
          __publicField(this, "radiusX");
          __publicField(this, "radiusY");
          this.center = r, this.radiusX = o, this.radiusY = u;
        }
        transform(r) {
          return new ke(r.multVec2(this.center), r.m[0] * this.radiusX, r.m[5] * this.radiusY);
        }
        bbox() {
          return I.fromPoints(this.center.sub(f(this.radiusX, this.radiusY)), this.center.add(f(this.radiusX, this.radiusY)));
        }
      }, "ke");
      a(ke, "Ellipse");
      oe = /* @__PURE__ */ __name(class {
        constructor(r) {
          __publicField(this, "pts");
          if (r.length < 3)
            throw new Error("Polygons should have at least 3 vertices");
          this.pts = r;
        }
        transform(r) {
          return new oe(this.pts.map((o) => r.multVec2(o)));
        }
        bbox() {
          let r = f(Number.MAX_VALUE), o = f(-Number.MAX_VALUE);
          for (let u of this.pts)
            r.x = Math.min(r.x, u.x), o.x = Math.max(o.x, u.x), r.y = Math.min(r.y, u.y), o.y = Math.max(o.y, u.y);
          return I.fromPoints(r, o);
        }
      }, "oe");
      a(oe, "Polygon");
      __name(Zn, "Zn");
      a(Zn, "sat");
      ce = /* @__PURE__ */ __name(class extends Map {
        constructor(...r) {
          super(...r);
          __publicField(this, "lastID");
          this.lastID = 0;
        }
        push(r) {
          let o = this.lastID;
          return this.set(o, r), this.lastID++, o;
        }
        pushd(r) {
          let o = this.push(r);
          return () => this.delete(o);
        }
      }, "ce");
      a(ce, "IDList");
      ne = /* @__PURE__ */ __name(class {
        constructor() {
          __publicField(this, "handlers", new ce());
        }
        add(r) {
          return this.handlers.pushd(r);
        }
        addOnce(r) {
          let o = this.add((...u) => {
            r(...u), o();
          });
          return o;
        }
        trigger(...r) {
          this.handlers.forEach((o) => o(...r));
        }
        numListeners() {
          return this.handlers.size;
        }
      }, "ne");
      a(ne, "Event");
      le = /* @__PURE__ */ __name(class {
        constructor() {
          __publicField(this, "handlers", /* @__PURE__ */ new Map());
        }
        on(r, o) {
          return this.handlers.get(r) || this.handlers.set(r, new ne()), this.handlers.get(r).add(o);
        }
        onOnce(r, o) {
          let u = this.on(r, (...b) => {
            o(...b), u();
          });
          return u;
        }
        trigger(r, ...o) {
          this.handlers.get(r) && this.handlers.get(r).trigger(...o);
        }
        remove(r) {
          this.handlers.delete(r);
        }
        clear() {
          this.handlers = /* @__PURE__ */ new Map();
        }
        numListeners(r) {
          var _a, _b;
          return (_b = (_a = this.handlers.get(r)) == null ? void 0 : _a.numListeners()) != null ? _b : 0;
        }
      }, "le");
      a(le, "EventHandler");
      __name(It, "It");
      a(It, "deepEq");
      __name(fs, "fs");
      a(fs, "base64ToArrayBuffer");
      __name(Wn, "Wn");
      a(Wn, "dataURLToArrayBuffer");
      __name(dt, "dt");
      a(dt, "download");
      __name(Nt, "Nt");
      a(Nt, "downloadText");
      __name(Qn, "Qn");
      a(Qn, "downloadJSON");
      __name(jt, "jt");
      a(jt, "downloadBlob");
      __name(_t, "_t");
      a(_t, "isDataURL");
      er = (() => {
        let l = 0;
        return () => l++;
      })();
      qe = /* @__PURE__ */ __name(class {
        constructor() {
          __publicField(this, "dts", []);
          __publicField(this, "timer", 0);
          __publicField(this, "fps", 0);
        }
        tick(r) {
          this.dts.push(r), this.timer += r, this.timer >= 1 && (this.timer = 0, this.fps = Math.round(1 / (this.dts.reduce((o, u) => o + u) / this.dts.length)), this.dts = []);
        }
      }, "qe");
      a(qe, "FPSCounter");
      he = /* @__PURE__ */ __name(class {
        constructor(r, o) {
          __publicField(this, "time");
          __publicField(this, "action");
          __publicField(this, "finished", false);
          __publicField(this, "paused", false);
          this.time = r, this.action = o;
        }
        tick(r) {
          return this.finished || this.paused ? false : (this.time -= r, this.time <= 0 ? (this.action(), this.finished = true, this.time = 0, true) : false);
        }
        reset(r) {
          this.time = r, this.finished = false;
        }
      }, "he");
      a(he, "Timer");
      tr = "data:image/png;base64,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";
      nr = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAD0AAAA1CAYAAADyMeOEAAAAAXNSR0IArs4c6QAAAoVJREFUaIHdm7txwkAQhheGAqACiCHzOKQDQrqgILpwSAeEDBnEUAF0gCMxZ7G72qce/mec2Lpf9+3unaS78wgSNZ8uX5729+d1FNWXUuGmXlBOUUEIMckEpeQJgBu6C+BSFngztBR2vd+ovY+7g+p6LbgaWgJrAeUkDYIUXgXdBBwNi6kpABJwMTQH3AZsXRR8GHTfgEth8E3gjdAUcNewpbTgY85sCMCUuOokozE0YM0YRzM9NGAAXd8+omAF5h4lnmBRvpSnZHyLoLEbaN+aKB9KWv/KWw0tAbbANnlG+UvB2dm77NxxdwgBpjrF/d7rW9cbmpvio2A5z8iAYpVU8pGZlo6/2+MSco2lHfd3rv9jAP038e1xef9o2mjvYb2OqpqKE81028/jeietlSEVO5FRWsxWsJit1G3aFpW8iWe5RwpiCZAk25QvV6nz6fIlynRGuTd5WqpJ4guAlDfVKBK87hXljflgv1ON6fV+4+5gVlA17SfeG0heKqQd4l4jI/wrmaA9N9R4ar+wpHJDZyrrfcH0nB66PqAzPi76pn+faSyJk/vzOorYhGurQrzj/P68jtBMawHaHBIR9xoD5O34dy0qQOSYHvqExq2TpT2nf76+w7y251OYF0CRaU+J920TwLUa6inx6OxE6g80lu2ux7Y2eJLF/rCXE6zEPdnenk9o+4ih9AEdnW2q81HXl5LuU6OTl2fXUhqganbXAGq3g6jJOWV/OnoesO6YqqEB/GdNsjf7uHtwj2DzmRNpp7iOZfm6D9oAxB6Yi1gC4oIYeo4MIPdopEQRB+cAko5J1tW386HpB2Kz1eop4Epdwls/kgZ1sh8gZsEjdcWkr//D8Qu3Z3l5Nl1NtAAAAABJRU5ErkJggg==";
      gs = {};
      us(gs, { default: () => kt });
      kt = cs("SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU4Ljc2LjEwMAAAAAAAAAAAAAAA//tQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAASAAAeMwAUFBQUFCIiIiIiIjAwMDAwPj4+Pj4+TExMTExZWVlZWVlnZ2dnZ3V1dXV1dYODg4ODkZGRkZGRn5+fn5+frKysrKy6urq6urrIyMjIyNbW1tbW1uTk5OTk8vLy8vLy//////8AAAAATGF2YzU4LjEzAAAAAAAAAAAAAAAAJAQKAAAAAAAAHjOZTf9/AAAAAAAAAAAAAAAAAAAAAP/7kGQAAANUMEoFPeACNQV40KEYABEY41g5vAAA9RjpZxRwAImU+W8eshaFpAQgALAAYALATx/nYDYCMJ0HITQYYA7AH4c7MoGsnCMU5pnW+OQnBcDrQ9Xx7w37/D+PimYavV8elKUpT5fqx5VjV6vZ38eJR48eRKa9KUp7v396UgPHkQwMAAAAAA//8MAOp39CECAAhlIEEIIECBAgTT1oj///tEQYT0wgEIYxgDC09aIiE7u7u7uIiIz+LtoIQGE/+XAGYLjpTAIOGYYy0ZACgDgSNFxC7YYiINocwERjAEDhIy0mRoGwAE7lOTBsGhj1qrXNCU9GrgwSPr80jj0dIpT9DRUNHKJbRxiWSiifVHuD2b0EbjLkOUzSXztP3uE1JpHzV6NPq+f3P5T0/f/lNH7lWTavQ5Xz1yLVe653///qf93B7f/vMdaKJAAJAMAIwIMAHMpzDkoYwD8CR717zVb8/p54P3MikXGCEWhQOEAOAdP6v8b8oNL/EzdnROC8Zo+z+71O8VVAGIKFEglKbidkoLam0mAFiwo0ZoVExf/7kmQLgAQyZFxvPWAENcVKXeK0ABAk2WFMaSNIzBMptBYfArbkZgpWjEQpcmjxQoG2qREWQcvpzuuIm29THt3ElhDNlrXV///XTGbm7Kbx0ymcRX///x7GVvquf5vk/dPs0Wi5Td1vggDxqbNII4bAPTU3Ix5h9FJTe7zv1LHG/uPsPrvth0ejchVzVT3giirs6sQAACgQAAIAdaXbRAYra/2t0//3HwqLKIlBOJhOg4BzAOkt+MOL6H8nlNvKyi3rOnqP//zf6AATwBAKIcHKixxwjl1TjDVIrvTqdmKQOFQBUBDwZ1EhHlDEGEVyGQWBAHrcJgRSXYbkvHK/8/6rbYjs4Qj0C8mRy2hwRv/82opGT55fROgRoBTjanaiQiMRHUu1/P3V9yGFffaVv78U1/6l/kpo0cz73vuSv/9GeaqDVRA5bWdHRKQKIEAAAAoIktKeEmdQFKN5sguv/ZSC0oxCAR7CzcJgEsd8cA0M/x0tzv15E7//5L5KCqoIAAmBFIKM1UxYtMMFjLKESTE8lhaelUyCBYeA2IN4rK1iDt//+5JkEgAkZzlVq29D8DJDWo0YLLARwPFZrL0PyLsUazTAlpI+hKSx01VSOfbjXg0iW9/jVPDleLJ15QQA4Okdc5ByMDFIeuCCE5CvevwBGH8YibiX9FtaIIgUikF42wrZw6ZJ6WlHrA+Ki5++NNMeYH1lEkwwJAIJB4ugVFguXFc20Vd/FLlvq1GSiSwAFABABABA47k6BFeNvxEQZO9v3L1IE4iEVElfrXmEmlyWIyGslFA55gH/sW7////o9AAFIBIIAAIUMzYTTNkgsAmYObfwQyzplrOmYvq0BKCKNN+nUTbvD7cJzvHxrEWG5QqvP8U1vFx6CwE8NoRc2ADBeEb/HoXh60N7ST8nw9QiiGoYvf/r6GtC9+vLwXHjaSkIp3iupC5+Nii81Zhu85pNYbFvrf+UFThDOYYY26off+W6b//73GTiN9xDfl0AAwBAiMBO8qsDBPOZtuT/dTbjVVbY/KSGH6ppHwKv/6X+s8gUCN/lODzv////GQAGAMQAADlXAUCBJiY0wFQZusYQOaQzaTwDBTcx0IvVp8m7uxKp//uSZBMCBHRI1eNPLHAyxNqWGeoYUIEnWYyxD8DUFSn0l6iojcd+oEOkzV6uWqyHNzjqmv+7V5xGUfY9yEmbziTzjRscm9OqFQp1PKFrqu3PX/7YuGtDU6bt0OUTpv38rdc+37dVDQLKUchaJ853E9edNDGqWwsYz1VoiSStEJtZvw6+sNqFWqaIXJjQCGAAGWAYVwmag/x3BRJw1wYF7IzVqDcNzn85d//FzK7IgwbQwccLoB4AsF8Nj/1ESRUAAVJwAFh0YOFEhmSJEHKQRDyhszgLUpHIgFrb5cySFg5jv10ImlYuvaaGBItfXqnNPmic+XNkmb5fW49vdhq97nQMQyGIlM2v8oQSrxKSxE4F1WqrduqvuJCRof1R7Gsre9KszUVF1/t3PzH2tnp+iSUG3rDwGNcDzxCGA8atuQF0paZAAkAhAQAEAC240yJV+nJgUrqq8axAYtVpYjZyFGb13/17jwiClQDaCdytZpyHHf1R/EG/+lUAgAAAChhmJvioVGGBCFgqdpsGAkUUrbTstwTCJgLQpFIsELW7t/68Iv/7kmQUgAQ9NFO9aeAAPAU6RKwUABClY2e5hoARGpDvPydCAsY8WO10fSvUOnfT98+n/l/6/+hxslhQ1DEOaevNKGocvIYba8WJpaP/15pX0NQ1DUNn/////k6lPp/N61rBi8RJFfERV3IgrqDsJA64sjCoKxDDQ9xEcWDpMBDwVFDIAEIAAzryxsjGi4q/oWpixKjhklAF4pUrDPjFhFVupDFZ/t/t0YPAygUBhADPR/KLCKJ8h2Oxhpxz/zNRAAFl0MAZLAYEAiVbEiz36LSgZ5QoQVat69KNy8FyM5Z80ACHAzgnISEkxUSJIDyBSwi5KF4mjBl4xJdbrG9ComLrL8YATiodhQKCkj6ROdyg1y5XmZlvMVmpJzYppJDwLi/Lp9vT3TfmimOGpuezi2U/9FNav0zX9Oja2r//8+hvuihuQAAMAVmqFgAgCcuboAEAAAUcqy8ca0BHBmwbFkED0CNA1YYDPkhcQrRJxcY3BzfxxltAz9vX62Xl3plAzWmRO+FkZyH///1qAAEjQBAACUpgU5o2AIBmFBGMamrGg0b/+5JkC4ADxyLWb2ngAEEkGofsoACP7U1JLaxTkOqFaKhspGgnW3SGC56ZgUJGCRnLOmIJAkuNBgvwU4Ocf8CJK9UsafH9/Frj///365XSoME+DZMw5UNjrMbVoeIj9EL91IuQ5KHyl5V2LCpdIdESgafOHxVGkAlkHuakmix/gN8+BP/sKguLAAoAtUjtvaoeEADwr3OK11E4KBlojgeQNQBJ4MvCAd/4t/xMMzeLhQGQ1//6tQu5BaBOGCT6U4aafvXZ//4iAPAAAAbLkgIlQmMSLA2H1CVNAlWwyVvKIQIxOSK1NWxs4MBUATlKrAkIMPAjCAdS6MVFzuURWa/+/qQWEGsA6EEpiBEJb9Q21lAHoBoD0B6aAPhyt+bG3muoXIN3RLadXxUfr/ohjGFF/p97eqNI5noKAqYLNPpUTDSI9/TmA6B+YAAADgA0Y4lxTW1SQfOQuDDDI0KTTuIrF5qoJrUFhUFAsg+AT2hbkaRZYGIjBKVDIa5VgNN/9P/rCDsBJbYJRKpCA1ArAkigIeYY61AjE+jubyiZFZ3+L789//uSZBCABHVj2entNmw1JXokLycYEFTFVa0wz4DYjKs08J2Q+r4n3lgbWaaMwMLEjFW88F39brqPF83cv1mCSJeY3Q2uiQxhBJxCBeR1D2LQRsYQcZUTzdNll8+OwZBsIwSgl45ymaHX603Mz7JmZuvt71GDTN66zev/+cLn/b5imV8pAHkg61FIJchBSG+zycgAZgADD6F1iQQRXRWmWS6bDIIgyBCZEcdl/KgXGmVKFv/vl8ry/5bLypf//U5jhYDhL9X/pAA0AKBIAAKgGtGXGGWJgEoF2JNsHlKfSKLRhGBAgIuWZKIJCFpF1VBhkB+EfzEyMUJdWuMrEZoPZ5BfF3/Nu62riIdjoO4AAKD2sTrDmpZZaYysf/810TitAVvn9xtFucieiaEy54YqiIO6RqkGAm5wVO0bFB0sDTdNxYGekKktR4KAAfAwUIgI8Ci6aXgtwbhPWAC+CKExAFydNtYGXNZoQjUsXv/9vKjgmdwieb+h7kHvPoc//0FaCACAATKFC4Y9ammklidbaiJNPBhGWTNhFSgdtalK12lpl//7kmQRAFN2NFI7TBvwNKNaTRsFGBWdfV2tPNcYvBHpgPKJsc8IUcTCxY3HSvUVNTWe/Z3YWlrJ0yrNRUiT19aprA7E+mPP+ZmC3/CsheOJXhc/9VJb3UZnphUBcqZUZQth1i3XqtPYu2Sy1s8DV9ZYACAAASAAHgFkQcOqgB5utFHFh3kSi4USs0yk4iOClREmjvdG+upaiLcRA6/9QGbOfxF/8sEAQAVG0G07YFMihKR4EXJCkRdX9isueLqUMRAQdhDZmv3KeR0nPqRVrZmSIXDt+BBSR7qqbKQcB98W9qiMb55preHIStxFWPE4lAyI+BKz2iSxonpvMR5DgKxTH6vGGXAbYCaAnJUW4W07EesQqbfqdbo4qNnPxSpn1H8eahszc/y9//dn1V7D/OYpn1szQKAPXTMlO/rO//u7JriJXbld7aP33v6RXYg/COIDzTWkTspg6Ay1YaDSwKxrP/LfIikHjmO871POf/kEAseAgoPEi9/0ZziNwfxVKy9qAEGEEAAq1EcOamDEGHAA0iao8k31rz2MiLNEik6VQ37/+5JkEAgEYU5WU0M3MDjDe0o9IjiOzSVM7aCzEM2GqXD8pFB0zxMcHCQNHtZD+R+pMWZxOJ/otEZTvVN/MeU12xTVcL+f2YaiNJTVoPd6SvzEnKel5GXOzEaazgdChnP2jOAwpfyRpVlQwoJBwpN1L1DL////6TVWcoepf7CVWrpEWiym5lR5U0BSMlxQC4qByOyQIAEuJfIriWixDqRgMfVZWuvRowjR9BzP5lZlT/+YG50CsSBG////////liXDQVMxEaBkbzKAAACnDIAstY7iK7gGSF7SIDexaTtPOHABk9YcmJEACmo50pgWal22etroBpYoVqtU6OPqvlf0c4QCAfLk9P/FJs4KCQMf6ECZyA6BwqqyJ0rMYj56k1/UlTIx1V3Rt5NF71D4qlptDC8VMgQVHFDlQnDFi06qQgKQAAIK4TxxJGFGYJuZNGXRdpq7IW/DYpPIQRFJLAc+qn1E0XYdOkQVJT+z8Lvff//8vbKAWTIBBUUdM6cOhlDry7x4dAkJXIBhbO3HSMMMGBQ9K9/JNfu09PjTO64wYEcR//uSZBeABP5g11NPRVwzQ4r8PMJVj7j9UU2wUwDPjeq0Z5w675D9+uDdL2QsuIry2lZtwn/pJYyRRjANEOQxNWw8mU7Tq+vueV7JrX/Pg7VIkEuZT5dwd85MVoq5lpStNICkBAcFR88//58KO8Zjt2PIGxWl1cVfXeNGH18SReNT//hYliWtQuNluxyxONbm4U+lpkAgpyE7yAIYUjIaqHmARJ0GQTtmH60xdwFp/u253XBCxD0f/lBcguCALn//Y5nqEv//1h4BAAwgAA5gcHmpIplgeW9fAOM6RFZUywrsGAiRmKkanQnCFBjYoPDS7bjwtPTkVI8D/P8VVLcTUz65n7PW2s3tNYHgEul4tBaIz0A9RgJAyAMI4/i0fpQKjhX9S+qIa0vmc4CZit/0/3UTDGeKNpkk0nu2rUE2ag8WErhE/kgAiQCJKQEYBA5Wn6CxHoIUh6dQ46nLIuwFk4S/LaDQxXu7Yf/pf//lwJB0S/Ff/4C///EiBEiAAAIAMnpngiIABAdMpKigkXaUwhLEGvpiofmXW57h2XAZO3CMRv/7kmQUAEOHQlHraRTQMkQp6GWFZBTVU1lNPTPYyIyocYeUoNgLBWAs1jPkTv/tXBaeZ/tbD/nAGP8/xT0SNEi5zof0KIVEzVe9r5lZOol7kyaXMYS4J/ZS3djp//UaeVyR0mUMlTgfz8XqMzIEgAQQ6UNQ1DSE0/C16OvyaocF4ijAGFci0FSYqCUSaWs6t9F6/699DKvMgMoK1//kSbvxtyBN27I7mdXgNMAW75sRU1UwUHYG5axI2tFIFpkgx7nnK+1JmRKjqeAd5Ph0QAL4QAnirmiPlg0yBDlrb/d3ngtA65rb999+8vdDCfnJuJAYIl285zklpVbrKpk1PEzrOY9NZUgyz6OiOsKt5qG/g2ibxSZ+/eTI/NB8n4ev//n2nIw85GAdwuJL7kYnnAbpcf1RBKH6b2U4RWP8dmWH5snsAFYwADBgAopKdzFJq4Jlmotloh/m4QpTSvJRE3nYZHephoqBhVf+P7vQ9BPlwZCP+3//+hdy5uUwS3LDEgQx4cdIgvDEBR1YqymCsSbKzRy2aQmSv+AAcAgAkvzPfuX/+5JkFQAj6VFX00Zr5DllOhhgpn4MmSs+zSRRiO8U5tWklYgSLKfs+Xheb/+6WaAQCKTztNeJ382MUltZNnjSJoFrCqB6C4mFcwJpJD4Oc8dLDXMTh9k1/rmTopfzqv9AvHWfOuZJlEvHSVMjyjpkVucKSzxJVQBgAAIo8DGqRdYCXPckFYg+dH9A/qUyljrtpxH9RJX/Z3Vv6uFkPg4M2jf3CL09QrwOrMt69n//8UFEAAMHWdhg1CcjyVBwiArOYlDL5NPY6x8ZLFBCGi6SVTKX5nqdSEFjebnv2zHdt0dj6xvORsSFzwqRNTJSZIrrlpXcURNL9WW7krBgr5jPMaGcvJ5v0N1s19CV7+7fvQfjySX2QECWUgKgeJCIif4WRBZ/6archpDkzE7oWctK3zEHP9Smeai8oeHkM6AK7pGjtOgeFv40ugqNd+Iv///uAZAMgAAAUeSWhLPpdwk3iXpBw43hOVIp1gliUOSaeZcZeZhLAH9TtD56wUpBduzLF5v5qViTH6o+I0+8Z1asaLgKVAohlpB72DgAQBQxEd3g//uSZCiAA6k0UdMPQfA+xcnBYON8E3WDVU0w1ZjPDSmo8IniHAFDNnkXF3B94gicH5d8MFw+IHZwufxOf/8gsHw+XrD4Jn8T4RAyQiABNBQg/3giEWuZ42mVFB3kkXNjhqBg1CghEUbN3/7/KBhyqNueef/MIDBClP3YRnKLiIlEFzf//0g+4zKpRIKTpqQgUtnHGFw6RSLN421iGcYapqFxny/capK9r9v+2BSy/RU1yZxa2eGaWK07ijfcxeiO3iuHJvjbXzts+Ny+XyFnsne1h0qG4mAaN6xRGaLVxKPlrri0Bg9oXGyxcw8JRBPkUzC8v451vVd9liSX85JMrmkVNwxOCwUg298////7ks//L409/hwMRIozKiIckXtjzDaAMTBcAACAwLGargPSEgEJZN/EFjfF/VKgaMYKMbwtf/T0UCGGfjfOAZ2frCigYdwh/+sGlQBxhCAAAUHkDPqOdmmUdAVYl3IhrEfR8qZFjLYEPOyzVGvm6lNUJCk2PNazwFxaijk+ZEaiTehoJGuDh6zN/EVP8BCLD/88BoY7Xv/7kmQlgBNmMtNTL0FwOGZJ/WHiKAyhJU+soE3A3JnmAa2oaCIru/+RrEHMTphxQ0X/LzoVy4gKhYl6ZUlklW7CLRVoYmgABwCRMAAMA/poCiEEYLsBVodWcVZ18+CcAfH165U4Xgh7/X1/BAQF6GN/BwQ/+D9S9P6wII//CoANYFYCBAKlGQDKhVjjylKARw2mPAtp8JjcQHggQswVsOEKsF6AIBWvmpIFdSZvRVv/LHWEy0+txMxu+VK9gEqG5pWf6GNGU4UBVkfd+bsj/6lZE0fkOpAqAOvyUO9oo+IiEtcLKOGzhhSGa4MYINHWoQsFr8zzmow0tRILkqz5/+vFxl/oZX/+qGW//xiLjR3xcGn//0QLkTQJh1UA8MAQAEXC/YxODKTDUEhrASs1512GRp+dRFFdTWIRaOXrve1eNjTNpreqQYrC9NBlQc1f8YO2po8bnH6qffuRvU7taiNF3baokE0YpmjRCHRclWBb9NCHKHpERwHRG3pqgXklq4sBpLjGvmekg8Y7SjM1FZopIM8IhB6dtMr8aKsdovh4FW//+5JkQ4CjTDdSU0gtIDiE+YBrKgwNbSVJTCBPwN8N5ZW8NKDnhRB8AXCm//KAsBUCwKU//oJQnET+UP3/zpYRocAAABJkVzzIuoLGEaDoxfsNva12EUdxhJMGFQioSg8GxKsLm8kWEmExJuNidarkk+OTXc0i2OZEq2v+tZr/MDZRS0I7LfRpHdlsiF6m/mEjk+XlK10UqtKYUwNgMx24hUtCJLfpM3ExUeKDYjClgZAzAjQ0qlNQBTsGpk9zSRkCiKkRGp572VXsPYChGvxhAuYkDYZK//jSRgto2mTf6+PJqgAAgIAAAACYZE6aZOHhYkYlcbpeYQq1RgLO4U8TIlL1sGw+iKZi5Kzc/bKT0yXrIUMES89RCWy8oWlxqIQlKANLFpT/KjUrK+UCYbZqGnjVj29aO5dzofWAskRX5eJWPi4kf/aRVjy3Wlyg2AnMYIDSTLwZUTASIzflPWUwwlUnIFMnGiyABeaXJcN91PmQJCLzmvUJkFOHCrX/+6O///IHnT4tT9YYBoNMQ09GfKIErwdwChNz1Qy5+5S/wWeY//uSZF+C03UyT2tMO0A3RRkhY20KzQjDMszhA8DjlGOBp5y4ZCS3ica52GIGiryv7FAaSDVZSXKFTiir+GvGiuK4rjgwPVTddso+W/42a4ueJJHDYtfj6YoKknnjzRgKA0fBIRZOSsprJqnoNN73ps/Z9DVgbKNbMGmRzrYBMAZCPUANkAZQ0syAC2ubK1NF90+WoesBpnhY8qwVDkNb/5Uof6//418TgElCSgAIgyAAQBHEmiaQFPIRmfAMELffpo0IflyEuAAQnSnKvwTlVlnIgOAAGS3P3IydjXPSh/CaVRqpSNCjQqDvPM+fLcuN+WgqNix6CoHomUWTT86JjziRSZ3yjnq+dIldKPU11KUuf6wAASMAAJxE+MlyktgE9UGSxjEx6RR0v1s9bWZ+EJSrGtjqUIhklG3J8eLRn/2U/nv7f///+7/6gBQgEAMUijVMwweWWMyYM/PLXuc7DptIQmBARMRCxXjEIcTNDQgSSeHpUNXO7dRSOllJPvnY7yzaO1hmUjsKvHe99fOxrabMX7mGTi5tsNkZVZLndzxse//7kmR7ABM2O0pbKTvQN4NI+WGFPA2ZESs1pYAAvA0jVrJwAHfbr/c6//vW790dzX36QNBRlDv/6QQAU3V64yUgBEAYc/lI8e5bm+Z9+j+4aaj4tFrb//iker/4a12b/V//q//9v+7vAEAAAAMqZTGd5gL4f54o6ZebKNrR/zWVYUEVYVVv8BuAV2OUT+DUQgkJ8J1Ey4ZbFCiAwgwzMSdHV4jQR+OoPWEASaPkyYq+PsQFFJCsEEJtOiUjI/+GRhtC2DnizTMXATJig9Ey/kAJMrkHGYJ8gpLjmJOYoskpav+ShRJInyGGZVJMihDi6pIxRZJJel/8iZPkYiREnyKE0akTL5QNSqT5iiySS9Ja2SV//5ME0ak//+4KgAAABgQBAADAMDgYCAEgCteQ0fZH6+ICXA357+MPfhR/+ywRf/U///LVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+5JknQAFoWhGLm5gBClBmT3GiAAAAAGkHAAAIAAANIOAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV");
      rr = "data:image/png;base64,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";
      ir = "data:image/png;base64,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";
      ys = "3000.0.0-alpha.2";
      sr = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down", " ": "space" };
      or = ["left", "middle", "right", "back", "forward"];
      Us = ["space", "left", "right", "up", "down", "tab", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "f10", "f11", "s"];
      ar = " !\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~";
      ur = 0;
      cr = 3;
      xs = 0;
      Es = 3;
      Ss = -1200;
      Cs = 1200;
      ft = "topleft";
      lr = 64;
      Ts = "happy";
      mt = "monospace";
      As = 36;
      hr = 64;
      pt = 1024;
      dr = 0.1;
      Os = 1;
      pr = [{ name: "a_pos", size: 3 }, { name: "a_uv", size: 2 }, { name: "a_color", size: 4 }];
      gt = pr.reduce((l, r) => l + r.size, 0);
      gr = 2048;
      fr = gr * 4 * gt;
      mr = gr * 6;
      Ps = `
attribute vec3 a_pos;
attribute vec2 a_uv;
attribute vec4 a_color;

varying vec3 v_pos;
varying vec2 v_uv;
varying vec4 v_color;

vec4 def_vert() {
	return vec4(a_pos, 1.0);
}

{{user}}

void main() {
	vec4 pos = vert(a_pos, a_uv, a_color);
	v_pos = a_pos;
	v_uv = a_uv;
	v_color = a_color;
	gl_Position = pos;
}
`;
      Rs = `
precision mediump float;

varying vec3 v_pos;
varying vec2 v_uv;
varying vec4 v_color;

uniform sampler2D u_tex;

vec4 def_frag() {
	return v_color * texture2D(u_tex, v_uv);
}

{{user}}

void main() {
	gl_FragColor = frag(v_pos, v_uv, v_color, u_tex);
	if (gl_FragColor.a == 0.0) {
		discard;
	}
}
`;
      zt = `
vec4 vert(vec3 pos, vec2 uv, vec4 color) {
	return def_vert();
}
`;
      qt = `
vec4 frag(vec3 pos, vec2 uv, vec4 color, sampler2D tex) {
	return def_frag();
}
`;
      Ds = /* @__PURE__ */ new Set(["id", "require"]);
      Fs = /* @__PURE__ */ new Set(["add", "update", "draw", "destroy", "inspect", "drawInspect"]);
      __name(Ht, "Ht");
      a(Ht, "processButtonState");
      __name(Ms, "Ms");
      a(Ms, "enterFullscreen");
      __name(Ls, "Ls");
      a(Ls, "exitFullscreen");
      __name(Bs, "Bs");
      a(Bs, "getFullscreenElement");
      __name(et, "et");
      a(et, "anchorPt");
      __name(Vs, "Vs");
      a(Vs, "alignPt");
      __name($t, "$t");
      a($t, "createEmptyAudioBuffer");
      ao = a((l = {}) => {
        let r = [], o = (() => {
          var _a, _b, _c;
          let e = (_a = l.root) != null ? _a : document.body;
          e === document.body && (document.body.style.width = "100%", document.body.style.height = "100%", document.body.style.margin = "0px", document.documentElement.style.width = "100%", document.documentElement.style.height = "100%");
          let t = (_b = l.canvas) != null ? _b : (() => {
            let v = document.createElement("canvas");
            return e.appendChild(v), v;
          })(), n = (_c = l.scale) != null ? _c : 1, i = !(l.width && l.height && !l.stretch && !l.letterbox), h = t.parentElement.offsetWidth, s = t.parentElement.offsetHeight;
          i ? (t.width = h, t.height = s) : (t.width = l.width * n, t.height = l.height * n);
          let c = t.width, d = t.height, p = l.pixelDensity || window.devicePixelRatio;
          t.width *= p, t.height *= p;
          let w = [`width: ${c}px`, `height: ${d}px`, "outline: none", "cursor: default"];
          return l.crisp && (w.push("image-rendering: pixelated"), w.push("image-rendering: crisp-edges")), t.style.cssText = w.join(";"), t.tabIndex = 0, { canvas: t, canvas2: t.cloneNode(), pixelDensity: p, stretchToParent: i, lastParentWidth: h, lastParentHeight: s, keyStates: {}, mouseStates: {}, virtualButtonStates: {}, charInputted: [], numKeyDown: 0, isMouseMoved: false, isKeyPressed: false, isKeyPressedRepeat: false, isKeyReleased: false, mouseStarted: false, mousePos: f(0, 0), mouseDeltaPos: f(0, 0), time: 0, realTime: 0, skipTime: false, dt: 0, numFrames: 0, isTouchScreen: "ontouchstart" in window || navigator.maxTouchPoints > 0, loopID: null, stopped: false, paused: false, fpsCounter: new qe() };
        })(), u = o.canvas.getContext("webgl", { antialias: true, depth: true, stencil: true, alpha: true, preserveDrawingBuffer: true });
        class b {
          constructor(t, n, i = {}) {
            __publicField(this, "glTex");
            __publicField(this, "width");
            __publicField(this, "height");
            this.glTex = u.createTexture(), r.push(() => this.free()), this.bind(), t && n && u.texImage2D(u.TEXTURE_2D, 0, u.RGBA, t, n, 0, u.RGBA, u.UNSIGNED_BYTE, null), this.width = t, this.height = n;
            let h = (() => {
              var _a;
              switch ((_a = i.filter) != null ? _a : l.texFilter) {
                case "linear":
                  return u.LINEAR;
                case "nearest":
                  return u.NEAREST;
                default:
                  return u.NEAREST;
              }
            })(), s = (() => {
              switch (i.wrap) {
                case "repeat":
                  return u.REPEAT;
                case "clampToEdge":
                  return u.CLAMP_TO_EDGE;
                default:
                  return u.CLAMP_TO_EDGE;
              }
            })();
            u.texParameteri(u.TEXTURE_2D, u.TEXTURE_MIN_FILTER, h), u.texParameteri(u.TEXTURE_2D, u.TEXTURE_MAG_FILTER, h), u.texParameteri(u.TEXTURE_2D, u.TEXTURE_WRAP_S, s), u.texParameteri(u.TEXTURE_2D, u.TEXTURE_WRAP_T, s), this.unbind();
          }
          static fromImage(t, n = {}) {
            let i = new b(0, 0, n);
            return i.bind(), u.texImage2D(u.TEXTURE_2D, 0, u.RGBA, u.RGBA, u.UNSIGNED_BYTE, t), i.width = t.width, i.height = t.height, i.unbind(), i;
          }
          update(t, n, i) {
            this.bind(), u.texSubImage2D(u.TEXTURE_2D, 0, t, n, u.RGBA, u.UNSIGNED_BYTE, i), this.unbind();
          }
          bind() {
            u.bindTexture(u.TEXTURE_2D, this.glTex);
          }
          unbind() {
            u.bindTexture(u.TEXTURE_2D, null);
          }
          free() {
            u.deleteTexture(this.glTex);
          }
        }
        __name(b, "b");
        a(b, "Texture");
        let m = (() => {
          var _a;
          let e = bt(zt, qt), t = b.fromImage(new ImageData(new Uint8ClampedArray([255, 255, 255, 255]), 1, 1));
          if (l.background) {
            let s = E.fromArray(l.background);
            u.clearColor(s.r / 255, s.g / 255, s.b / 255, (_a = l.background[3]) != null ? _a : 1);
          }
          u.enable(u.BLEND), u.enable(u.SCISSOR_TEST), u.blendFuncSeparate(u.SRC_ALPHA, u.ONE_MINUS_SRC_ALPHA, u.ONE, u.ONE_MINUS_SRC_ALPHA);
          let n = u.createBuffer();
          u.bindBuffer(u.ARRAY_BUFFER, n), u.bufferData(u.ARRAY_BUFFER, fr * 4, u.DYNAMIC_DRAW), pr.reduce((s, c, d) => (u.vertexAttribPointer(d, c.size, u.FLOAT, false, gt * 4, s), u.enableVertexAttribArray(d), s + c.size * 4), 0), u.bindBuffer(u.ARRAY_BUFFER, null);
          let i = u.createBuffer();
          u.bindBuffer(u.ELEMENT_ARRAY_BUFFER, i), u.bufferData(u.ELEMENT_ARRAY_BUFFER, mr * 4, u.DYNAMIC_DRAW), u.bindBuffer(u.ELEMENT_ARRAY_BUFFER, null);
          let h = b.fromImage(new ImageData(new Uint8ClampedArray([128, 128, 128, 255, 190, 190, 190, 255, 190, 190, 190, 255, 128, 128, 128, 255]), 2, 2), { wrap: "repeat", filter: "nearest" });
          return { drawCalls: 0, lastDrawCalls: 0, defShader: e, curShader: e, defTex: t, curTex: t, curUniform: {}, vbuf: n, ibuf: i, vqueue: [], iqueue: [], transform: new A(), transformStack: [], bgTex: h, width: l.width, height: l.height, viewport: { x: 0, y: 0, width: u.drawingBufferWidth, height: u.drawingBufferHeight } };
        })();
        class C {
          constructor(t, n, i = {}) {
            __publicField(this, "tex");
            __publicField(this, "frames", [new j(0, 0, 1, 1)]);
            __publicField(this, "anims", {});
            this.tex = t, n && (this.frames = n), this.anims = i;
          }
          static from(t, n = {}) {
            return typeof t == "string" ? C.fromURL(t, n) : Promise.resolve(C.fromImage(t, n));
          }
          static fromImage(t, n = {}) {
            var _a;
            return new C(b.fromImage(t, n), Ae(n.sliceX || 1, n.sliceY || 1), (_a = n.anims) != null ? _a : {});
          }
          static fromURL(t, n = {}) {
            return Ce(t).then((i) => C.fromImage(i, n));
          }
        }
        __name(C, "C");
        a(C, "SpriteData");
        class R {
          constructor(t) {
            __publicField(this, "buf");
            this.buf = t;
          }
          static fromArrayBuffer(t) {
            return new Promise((n, i) => T.ctx.decodeAudioData(t, n, i)).then((n) => new R(n));
          }
          static fromURL(t) {
            return _t(t) ? R.fromArrayBuffer(Wn(t)) : nt(t).then((n) => R.fromArrayBuffer(n));
          }
        }
        __name(R, "R");
        a(R, "SoundData");
        let T = (() => {
          let e = new (window.AudioContext || window.webkitAudioContext)(), t = e.createGain();
          t.connect(e.destination);
          let n = new R($t());
          return e.decodeAudioData(kt.buffer.slice(0)).then((i) => {
            n.buf = i;
          }).catch((i) => {
            console.error("Failed to load burp: ", i);
          }), { ctx: e, masterNode: t, burpSnd: n };
        })();
        class O {
          constructor(t) {
            __publicField(this, "done", false);
            __publicField(this, "data", null);
            __publicField(this, "error", null);
            __publicField(this, "onLoadEvents", new ne());
            __publicField(this, "onErrorEvents", new ne());
            __publicField(this, "onFinishEvents", new ne());
            t.then((n) => {
              this.data = n, this.onLoadEvents.trigger(n);
            }).catch((n) => {
              if (this.error = n, this.onErrorEvents.numListeners() > 0)
                this.onErrorEvents.trigger(n);
              else
                throw n;
            }).finally(() => {
              this.onFinishEvents.trigger(), this.done = true;
            });
          }
          static loaded(t) {
            let n = new O(Promise.resolve(t));
            return n.data = t, n.done = true, n;
          }
          onLoad(t) {
            return this.onLoadEvents.add(t), this;
          }
          onError(t) {
            return this.onErrorEvents.add(t), this;
          }
          onFinish(t) {
            return this.onFinishEvents.add(t), this;
          }
          then(t) {
            return this.onLoad(t);
          }
          catch(t) {
            return this.onError(t);
          }
          finally(t) {
            return this.onFinish(t);
          }
        }
        __name(O, "O");
        a(O, "Asset");
        class F {
          constructor() {
            __publicField(this, "assets", /* @__PURE__ */ new Map());
            __publicField(this, "lastUID", 0);
          }
          add(t, n) {
            let i = t != null ? t : this.lastUID++ + "", h = new O(n);
            return this.assets.set(i, h), h;
          }
          addLoaded(t, n) {
            let i = t != null ? t : this.lastUID++ + "", h = O.loaded(n);
            this.assets.set(i, h);
          }
          get(t) {
            return this.assets.get(t);
          }
          progress() {
            if (this.assets.size === 0)
              return 1;
            let t = 0;
            return this.assets.forEach((n) => {
              n.done && t++;
            }), t / this.assets.size;
          }
        }
        __name(F, "F");
        a(F, "AssetBucket");
        let U = { urlPrefix: "", sprites: new F(), fonts: new F(), bitmapFonts: new F(), sounds: new F(), shaders: new F(), custom: new F(), loaded: false }, g = { ev: new le(), objEvents: new le(), root: At([]), timers: new ce(), gravity: 0, scenes: {}, logs: [], cam: { pos: null, scale: f(1), angle: 0, shake: 0, transform: new A() } };
        function de(e) {
          return U.custom.add(null, e);
        }
        __name(de, "de");
        a(de, "load");
        function V() {
          let e = [U.sprites, U.sounds, U.shaders, U.fonts, U.bitmapFonts, U.custom];
          return e.reduce((t, n) => t + n.progress(), 0) / e.length;
        }
        __name(V, "V");
        a(V, "loadProgress");
        function Y(e) {
          return e !== void 0 && (U.urlPrefix = e), U.urlPrefix;
        }
        __name(Y, "Y");
        a(Y, "loadRoot");
        function Ee(e) {
          let t = U.urlPrefix + e;
          return fetch(t).then((n) => {
            if (!n.ok)
              throw new Error(`Failed to fetch ${t}`);
            return n;
          });
        }
        __name(Ee, "Ee");
        a(Ee, "fetchURL");
        function Se(e) {
          return Ee(e).then((t) => t.json());
        }
        __name(Se, "Se");
        a(Se, "fetchJSON");
        function tt(e) {
          return Ee(e).then((t) => t.text());
        }
        __name(tt, "tt");
        a(tt, "fetchText");
        function nt(e) {
          return Ee(e).then((t) => t.arrayBuffer());
        }
        __name(nt, "nt");
        a(nt, "fetchArrayBuffer");
        function Ce(e) {
          let t = new Image();
          return t.crossOrigin = "anonymous", t.src = _t(e) ? e : U.urlPrefix + e, new Promise((n, i) => {
            t.onload = () => n(t), t.onerror = () => i(new Error(`Failed to load image from "${e}"`));
          });
        }
        __name(Ce, "Ce");
        a(Ce, "loadImg");
        function wt(e, t) {
          let n = new FontFace(e, typeof t == "string" ? `url(${t})` : t);
          return document.fonts.add(n), U.fonts.add(e, n.load().catch(() => {
            throw new Error(`Failed to load font from "${t}"`);
          }));
        }
        __name(wt, "wt");
        a(wt, "loadFont");
        function Te(e, t, n, i, h = {}) {
          return U.bitmapFonts.add(e, Ce(t).then((s) => {
            var _a;
            return Tr(b.fromImage(s, h), n, i, (_a = h.chars) != null ? _a : ar);
          }));
        }
        __name(Te, "Te");
        a(Te, "loadBitmapFont");
        function Ae(e = 1, t = 1, n = 0, i = 0, h = 1, s = 1) {
          let c = [], d = h / e, p = s / t;
          for (let w = 0; w < t; w++)
            for (let v = 0; v < e; v++)
              c.push(new j(n + v * d, i + w * p, d, p));
          return c;
        }
        __name(Ae, "Ae");
        a(Ae, "slice");
        function Yt(e, t) {
          return de(typeof t == "string" ? new Promise((n, i) => {
            Se(t).then((h) => {
              Yt(e, h).onLoad(n).onError(i);
            });
          }) : C.from(e).then((n) => {
            let i = {};
            for (let h in t) {
              let s = n.tex.width, c = n.tex.height, d = t[h], p = new C(n.tex, Ae(d.sliceX, d.sliceY, d.x / s, d.y / c, d.width / s, d.height / c), d.anims);
              U.sprites.addLoaded(h, p), i[h] = p;
            }
            return i;
          }));
        }
        __name(Yt, "Yt");
        a(Yt, "loadSpriteAtlas");
        function Oe(e, t, n = { sliceX: 1, sliceY: 1, anims: {} }) {
          return U.sprites.add(e, typeof t == "string" ? C.fromURL(t, n) : Promise.resolve(C.fromImage(t, n)));
        }
        __name(Oe, "Oe");
        a(Oe, "loadSprite");
        function wr(e, t) {
          return U.sprites.add(e, new Promise((n) => __async(this, null, function* () {
            let i = typeof t == "string" ? yield Se(t) : t, h = yield Promise.all(i.frames.map(Ce)), s = document.createElement("canvas");
            s.width = i.width, s.height = i.height * i.frames.length;
            let c = s.getContext("2d");
            h.forEach((p, w) => {
              c.drawImage(p, 0, w * i.height);
            });
            let d = yield Oe(null, s, { sliceY: i.frames.length, anims: i.anims });
            n(d);
          })));
        }
        __name(wr, "wr");
        a(wr, "loadPedit");
        function br(e, t, n) {
          return U.sprites.add(e, new Promise((i) => __async(this, null, function* () {
            let h = yield Oe(null, t), s = typeof n == "string" ? yield Se(n) : n, c = s.meta.size;
            h.frames = s.frames.map((d) => new j(d.frame.x / c.w, d.frame.y / c.h, d.frame.w / c.w, d.frame.h / c.h));
            for (let d of s.meta.frameTags)
              d.from === d.to ? h.anims[d.name] = d.from : h.anims[d.name] = { from: d.from, to: d.to, speed: 10, loop: true, pingpong: d.direction === "pingpong" };
            i(h);
          })));
        }
        __name(br, "br");
        a(br, "loadAseprite");
        function vr(e, t, n, i = false) {
          return U.shaders.add(e, new Promise((h, s) => {
            let c = a((d) => d ? tt(d) : new Promise((p) => p(null)), "resolveUrl");
            if (i)
              Promise.all([c(t), c(n)]).then(([d, p]) => {
                h(bt(d, p));
              }).catch(s);
            else
              try {
                h(bt(t, n));
              } catch (d) {
                s(d);
              }
          }));
        }
        __name(vr, "vr");
        a(vr, "loadShader");
        function yr(e, t) {
          return U.sounds.add(e, typeof t == "string" ? R.fromURL(t) : R.fromArrayBuffer(t));
        }
        __name(yr, "yr");
        a(yr, "loadSound");
        function Ur(e = "bean") {
          return Oe(e, nr);
        }
        __name(Ur, "Ur");
        a(Ur, "loadBean");
        function Xt(e) {
          return U.sprites.get(e);
        }
        __name(Xt, "Xt");
        a(Xt, "getSprite");
        function Kt(e) {
          return U.sounds.get(e);
        }
        __name(Kt, "Kt");
        a(Kt, "getSound");
        function xr(e) {
          return U.fonts.get(e);
        }
        __name(xr, "xr");
        a(xr, "getFont");
        function Jt(e) {
          return U.bitmapFonts.get(e);
        }
        __name(Jt, "Jt");
        a(Jt, "getBitmapFont");
        function Zt(e) {
          return U.shaders.get(e);
        }
        __name(Zt, "Zt");
        a(Zt, "getShader");
        function Wt(e) {
          if (typeof e == "string") {
            let t = Xt(e);
            if (t)
              return t;
            if (V() < 1)
              return null;
            throw new Error(`Sprite not found: ${e}`);
          } else {
            if (e instanceof C)
              return O.loaded(e);
            if (e instanceof O)
              return e;
            throw new Error(`Invalid sprite: ${e}`);
          }
        }
        __name(Wt, "Wt");
        a(Wt, "resolveSprite");
        function Er(e) {
          if (typeof e == "string") {
            let t = Kt(e);
            if (t)
              return t.data ? t.data : t;
            if (V() < 1)
              return null;
            throw new Error(`Sound not found: ${e}`);
          } else {
            if (e instanceof R)
              return e;
            if (e instanceof O)
              return e.data ? e.data : e;
            throw new Error(`Invalid sound: ${e}`);
          }
        }
        __name(Er, "Er");
        a(Er, "resolveSound");
        function Sr(e) {
          if (!e)
            return m.defShader;
          if (typeof e == "string") {
            let t = Zt(e);
            if (t)
              return t.data ? t.data : t;
            if (V() < 1)
              return null;
            throw new Error(`Shader not found: ${e}`);
          } else if (e instanceof O)
            return e.data ? e.data : e;
          return e;
        }
        __name(Sr, "Sr");
        a(Sr, "resolveShader");
        function Qt(e) {
          var _a;
          if (!e)
            return Qt((_a = l.font) != null ? _a : Ts);
          if (typeof e == "string") {
            let t = Jt(e);
            if (t)
              return t.data ? t.data : t;
            if (document.fonts.check(`${hr}px ${e}`))
              return e;
            if (V() < 1)
              return null;
            throw new Error(`Font not found: ${e}`);
          } else if (e instanceof O)
            return e.data ? e.data : e;
          return e;
        }
        __name(Qt, "Qt");
        a(Qt, "resolveFont");
        function Cr(e) {
          return e !== void 0 && (T.masterNode.gain.value = te(e, ur, cr)), T.masterNode.gain.value;
        }
        __name(Cr, "Cr");
        a(Cr, "volume");
        function He(e, t = { loop: false, volume: 1, speed: 1, detune: 0, seek: 0 }) {
          var _a;
          let n = Er(e);
          if (n instanceof O) {
            let y = He(new R($t())), B = a((P) => {
              let z2 = He(P, t);
              for (let q in z2)
                y[q] = z2[q];
            }, "doPlay");
            return n.onLoad(B), y;
          } else if (n === null) {
            let y = He(new R($t()));
            return Rt(() => {
            }), y;
          }
          let i = T.ctx, h = false, s = i.createBufferSource();
          s.buffer = n.buf, s.loop = !!t.loop;
          let c = i.createGain();
          s.connect(c), c.connect(T.masterNode);
          let d = (_a = t.seek) != null ? _a : 0;
          s.start(0, d);
          let p = i.currentTime - d, w = null, v = { stop() {
            h || (this.pause(), p = i.currentTime);
          }, play(y) {
            if (!h)
              return;
            let B = s;
            s = i.createBufferSource(), s.buffer = B.buffer, s.loop = B.loop, s.playbackRate.value = B.playbackRate.value, s.detune && (s.detune.value = B.detune.value), s.connect(c);
            let P = y != null ? y : this.time();
            s.start(0, P), p = i.currentTime - P, h = false, w = null;
          }, pause() {
            h || (s.stop(), h = true, w = i.currentTime);
          }, isPaused() {
            return h;
          }, isStopped() {
            return h;
          }, speed(y) {
            return y !== void 0 && (s.playbackRate.value = te(y, xs, Es)), s.playbackRate.value;
          }, detune(y) {
            return s.detune ? (y !== void 0 && (s.detune.value = te(y, Ss, Cs)), s.detune.value) : 0;
          }, volume(y) {
            return y !== void 0 && (c.gain.value = te(y, ur, cr)), c.gain.value;
          }, loop() {
            s.loop = true;
          }, unloop() {
            s.loop = false;
          }, duration() {
            return n.buf.duration;
          }, time() {
            return h ? w - p : i.currentTime - p;
          } };
          return v.speed(t.speed), v.detune(t.detune), v.volume(t.volume), v;
        }
        __name(He, "He");
        a(He, "play");
        function en(e) {
          return He(T.burpSnd, e);
        }
        __name(en, "en");
        a(en, "burp");
        function bt(e = zt, t = qt) {
          let n = Ps.replace("{{user}}", e != null ? e : zt), i = Rs.replace("{{user}}", t != null ? t : qt), h = u.createShader(u.VERTEX_SHADER), s = u.createShader(u.FRAGMENT_SHADER);
          u.shaderSource(h, n), u.shaderSource(s, i), u.compileShader(h), u.compileShader(s);
          let c = u.createProgram();
          if (r.push(() => u.deleteProgram(c)), u.attachShader(c, h), u.attachShader(c, s), u.bindAttribLocation(c, 0, "a_pos"), u.bindAttribLocation(c, 1, "a_uv"), u.bindAttribLocation(c, 2, "a_color"), u.linkProgram(c), !u.getProgramParameter(c, u.LINK_STATUS)) {
            let d = a((y) => {
              let B = new RegExp("^ERROR:\\s0:(?<line>\\d+):\\s(?<msg>.+)"), P = y.match(B);
              return { line: Number(P.groups.line), msg: P.groups.msg.replace(/\n\0$/, "") };
            }, "formatShaderError"), p = u.getShaderInfoLog(h), w = u.getShaderInfoLog(s), v = "";
            if (p) {
              let y = d(p);
              v += `Vertex shader line ${y.line - 14}: ${y.msg}`;
            }
            if (w) {
              let y = d(w);
              v += `Fragment shader line ${y.line - 14}: ${y.msg}`;
            }
            throw new Error(v);
          }
          return u.deleteShader(h), u.deleteShader(s), { bind() {
            u.useProgram(c);
          }, unbind() {
            u.useProgram(null);
          }, free() {
            u.deleteProgram(c);
          }, send(d) {
            for (let p in d) {
              let w = d[p], v = u.getUniformLocation(c, p);
              typeof w == "number" ? u.uniform1f(v, w) : w instanceof A ? u.uniformMatrix4fv(v, false, new Float32Array(w.m)) : w instanceof E ? u.uniform3f(v, w.r, w.g, w.b) : w instanceof je ? u.uniform3f(v, w.x, w.y, w.z) : w instanceof D && u.uniform2f(v, w.x, w.y);
            }
          } };
        }
        __name(bt, "bt");
        a(bt, "makeShader");
        function Tr(e, t, n, i) {
          let h = e.width / t, s = {}, c = i.split("").entries();
          for (let [d, p] of c)
            s[p] = new j(d % h * t, Math.floor(d / h) * n, t, n);
          return { tex: e, map: s, size: n };
        }
        __name(Tr, "Tr");
        a(Tr, "makeFont");
        function vt(e, t, n, i = m.defTex, h = m.defShader, s = {}) {
          let c = Sr(h);
          if (!(!c || c instanceof O)) {
            (i !== m.curTex || c !== m.curShader || !It(m.curUniform, s) || m.vqueue.length + e.length * gt > fr || m.iqueue.length + t.length > mr) && fe();
            for (let d of e) {
              let p = n ? m.transform : g.cam.transform.mult(m.transform), w = Pr(p.multVec2(d.pos.xy()));
              m.vqueue.push(w.x, w.y, d.pos.z, d.uv.x, d.uv.y, d.color.r / 255, d.color.g / 255, d.color.b / 255, d.opacity);
            }
            for (let d of t)
              m.iqueue.push(d + m.vqueue.length / gt - e.length);
            m.curTex = i, m.curShader = c, m.curUniform = s;
          }
        }
        __name(vt, "vt");
        a(vt, "drawRaw");
        function fe() {
          !m.curTex || !m.curShader || m.vqueue.length === 0 || m.iqueue.length === 0 || (u.bindBuffer(u.ARRAY_BUFFER, m.vbuf), u.bufferSubData(u.ARRAY_BUFFER, 0, new Float32Array(m.vqueue)), u.bindBuffer(u.ELEMENT_ARRAY_BUFFER, m.ibuf), u.bufferSubData(u.ELEMENT_ARRAY_BUFFER, 0, new Uint16Array(m.iqueue)), m.curShader.bind(), m.curShader.send(m.curUniform), m.curTex.bind(), u.drawElements(u.TRIANGLES, m.iqueue.length, u.UNSIGNED_SHORT, 0), m.curTex.unbind(), m.curShader.unbind(), u.bindBuffer(u.ARRAY_BUFFER, null), u.bindBuffer(u.ELEMENT_ARRAY_BUFFER, null), m.vqueue = [], m.iqueue = [], m.drawCalls++);
        }
        __name(fe, "fe");
        a(fe, "flush");
        function Ar() {
          Ir(), u.clear(u.COLOR_BUFFER_BIT), l.background || ae(() => {
            Re({ width: _(), height: L(), quad: new j(0, 0, _() / lr, L() / lr), tex: m.bgTex, fixed: true });
          }), m.drawCalls = 0, m.transformStack = [], m.transform = new A();
        }
        __name(Ar, "Ar");
        a(Ar, "frameStart");
        function Or() {
          fe(), m.lastDrawCalls = m.drawCalls;
        }
        __name(Or, "Or");
        a(Or, "frameEnd");
        function Pr(e) {
          return f(e.x / _() * 2 - 1, -e.y / L() * 2 + 1);
        }
        __name(Pr, "Pr");
        a(Pr, "screen2ndc");
        function Rr(e) {
          m.transform = e.clone();
        }
        __name(Rr, "Rr");
        a(Rr, "pushMatrix");
        function G(...e) {
          if (e[0] === void 0)
            return;
          let t = f(...e);
          t.x === 0 && t.y === 0 || (m.transform = m.transform.translate(t));
        }
        __name(G, "G");
        a(G, "pushTranslate");
        function Pe(...e) {
          if (e[0] === void 0)
            return;
          let t = f(...e);
          t.x === 1 && t.y === 1 || (m.transform = m.transform.scale(t));
        }
        __name(Pe, "Pe");
        a(Pe, "pushScale");
        function Dr(e) {
          !e || (m.transform = m.transform.rotateX(e));
        }
        __name(Dr, "Dr");
        a(Dr, "pushRotateX");
        function Fr(e) {
          !e || (m.transform = m.transform.rotateY(e));
        }
        __name(Fr, "Fr");
        a(Fr, "pushRotateY");
        function we(e) {
          !e || (m.transform = m.transform.rotateZ(e));
        }
        __name(we, "we");
        a(we, "pushRotateZ");
        let Mr = we;
        function W() {
          m.transformStack.push(m.transform.clone());
        }
        __name(W, "W");
        a(W, "pushTransform");
        function X() {
          m.transformStack.length > 0 && (m.transform = m.transformStack.pop());
        }
        __name(X, "X");
        a(X, "popTransform");
        function Re(e) {
          var _a;
          if (e.width === void 0 || e.height === void 0)
            throw new Error('drawUVQuad() requires property "width" and "height".');
          if (e.width <= 0 || e.height <= 0)
            return;
          let t = e.width, n = e.height, h = et(e.anchor || ft).scale(f(t, n).scale(-0.5)), s = e.quad || new j(0, 0, 1, 1), c = e.color || x(255, 255, 255), d = (_a = e.opacity) != null ? _a : 1, p = e.tex ? dr / e.tex.width : 0, w = e.tex ? dr / e.tex.height : 0, v = s.x + p, y = s.y + w, B = s.w - p * 2, P = s.h - w * 2;
          W(), G(e.pos), we(e.angle), Pe(e.scale), G(h), vt([{ pos: ge(-t / 2, n / 2, 0), uv: f(e.flipX ? v + B : v, e.flipY ? y : y + P), color: c, opacity: d }, { pos: ge(-t / 2, -n / 2, 0), uv: f(e.flipX ? v + B : v, e.flipY ? y + P : y), color: c, opacity: d }, { pos: ge(t / 2, -n / 2, 0), uv: f(e.flipX ? v : v + B, e.flipY ? y + P : y), color: c, opacity: d }, { pos: ge(t / 2, n / 2, 0), uv: f(e.flipX ? v : v + B, e.flipY ? y : y + P), color: c, opacity: d }], [0, 1, 3, 1, 2, 3], e.fixed, e.tex, e.shader, e.uniform), X();
        }
        __name(Re, "Re");
        a(Re, "drawUVQuad");
        function Lr(e) {
          var _a;
          if (!e.tex)
            throw new Error('drawTexture() requires property "tex".');
          let t = (_a = e.quad) != null ? _a : new j(0, 0, 1, 1), n = e.tex.width * t.w, i = e.tex.height * t.h, h = f(1);
          if (e.tiled) {
            let s = Math.ceil((e.width || n) / n), c = Math.ceil((e.height || i) / i), p = et(e.anchor || ft).add(f(1, 1)).scale(0.5).scale(s * n, c * i);
            for (let w = 0; w < s; w++)
              for (let v = 0; v < c; v++)
                Re(__spreadProps(__spreadValues({}, e), { pos: (e.pos || f(0)).add(f(n * w, i * v)).sub(p), scale: h.scale(e.scale || f(1)), tex: e.tex, quad: t, width: n, height: i, anchor: "topleft" }));
          } else
            e.width && e.height ? (h.x = e.width / n, h.y = e.height / i) : e.width ? (h.x = e.width / n, h.y = h.x) : e.height && (h.y = e.height / i, h.x = h.y), Re(__spreadProps(__spreadValues({}, e), { scale: h.scale(e.scale || f(1)), tex: e.tex, quad: t, width: n, height: i }));
        }
        __name(Lr, "Lr");
        a(Lr, "drawTexture");
        function tn(e) {
          var _a, _b;
          if (!e.sprite)
            throw new Error('drawSprite() requires property "sprite"');
          let t = Wt(e.sprite);
          if (!t || !t.data)
            return;
          let n = t.data.frames[(_a = e.frame) != null ? _a : 0];
          if (!n)
            throw new Error(`Frame not found: ${(_b = e.frame) != null ? _b : 0}`);
          Lr(__spreadProps(__spreadValues({}, e), { tex: t.data.tex, quad: n.scale(e.quad || new j(0, 0, 1, 1)) }));
        }
        __name(tn, "tn");
        a(tn, "drawSprite");
        function $e(e, t, n, i, h, s = 1) {
          i = me(i % 360), h = me(h % 360), h <= i && (h += Math.PI * 2);
          let c = Math.ceil(Math.max(Math.sqrt(t + n) * 3 * (s || 1), 16)), d = (h - i) / c, p = [];
          for (let w = i; w < h; w += d)
            p.push(e.add(t * Math.cos(w), n * Math.sin(w)));
          return p.push(e.add(t * Math.cos(h), n * Math.sin(h))), p;
        }
        __name($e, "$e");
        a($e, "getArcPts");
        function K(e) {
          if (e.width === void 0 || e.height === void 0)
            throw new Error('drawRect() requires property "width" and "height".');
          if (e.width <= 0 || e.height <= 0)
            return;
          let t = e.width, n = e.height, h = et(e.anchor || ft).add(1, 1).scale(f(t, n).scale(-0.5)), s = [f(0, 0), f(t, 0), f(t, n), f(0, n)];
          if (e.radius) {
            let c = Math.min(Math.min(t, n) / 2, e.radius);
            s = [f(c, 0), f(t - c, 0), ...$e(f(t - c, c), c, c, 270, 360), f(t, c), f(t, n - c), ...$e(f(t - c, n - c), c, c, 0, 90), f(t - c, n), f(c, n), ...$e(f(c, n - c), c, c, 90, 180), f(0, n - c), f(0, c), ...$e(f(c, c), c, c, 180, 270)];
          }
          be(__spreadValues(__spreadProps(__spreadValues({}, e), { offset: h, pts: s }), e.gradient ? { colors: e.horizontal ? [e.gradient[0], e.gradient[1], e.gradient[1], e.gradient[0]] : [e.gradient[0], e.gradient[0], e.gradient[1], e.gradient[1]] } : {}));
        }
        __name(K, "K");
        a(K, "drawRect");
        function Ye(e) {
          let { p1: t, p2: n } = e;
          if (!t || !n)
            throw new Error('drawLine() requires properties "p1" and "p2".');
          let i = e.width || 1, h = n.sub(t).unit().normal().scale(i * 0.5), s = [t.sub(h), t.add(h), n.add(h), n.sub(h)].map((c) => {
            var _a, _b;
            return { pos: ge(c.x, c.y, 0), uv: f(0), color: (_a = e.color) != null ? _a : E.WHITE, opacity: (_b = e.opacity) != null ? _b : 1 };
          });
          vt(s, [0, 1, 3, 1, 2, 3], e.fixed, m.defTex, e.shader, e.uniform);
        }
        __name(Ye, "Ye");
        a(Ye, "drawLine");
        function nn(e) {
          let t = e.pts;
          if (!t)
            throw new Error('drawLines() requires property "pts".');
          if (!(t.length < 2))
            if (e.radius && t.length >= 3) {
              let n = t[0].dist(t[1]);
              for (let h = 1; h < t.length - 1; h++)
                n = Math.min(t[h].dist(t[h + 1]), n);
              let i = Math.min(e.radius, n / 2);
              Ye(__spreadProps(__spreadValues({}, e), { p1: t[0], p2: t[1] }));
              for (let h = 1; h < t.length - 2; h++) {
                let s = t[h], c = t[h + 1];
                Ye(__spreadProps(__spreadValues({}, e), { p1: s, p2: c }));
              }
              Ye(__spreadProps(__spreadValues({}, e), { p1: t[t.length - 2], p2: t[t.length - 1] }));
            } else
              for (let n = 0; n < t.length - 1; n++)
                Ye(__spreadProps(__spreadValues({}, e), { p1: t[n], p2: t[n + 1] }));
        }
        __name(nn, "nn");
        a(nn, "drawLines");
        function rn(e) {
          if (!e.p1 || !e.p2 || !e.p3)
            throw new Error('drawPolygon() requires properties "p1", "p2" and "p3".');
          return be(__spreadProps(__spreadValues({}, e), { pts: [e.p1, e.p2, e.p3] }));
        }
        __name(rn, "rn");
        a(rn, "drawTriangle");
        function De(e) {
          if (!e.radius)
            throw new Error('drawCircle() requires property "radius".');
          e.radius !== 0 && sn(__spreadProps(__spreadValues({}, e), { radiusX: e.radius, radiusY: e.radius, angle: 0 }));
        }
        __name(De, "De");
        a(De, "drawCircle");
        function sn(e) {
          var _a, _b;
          if (e.radiusX === void 0 || e.radiusY === void 0)
            throw new Error('drawEllipse() requires properties "radiusX" and "radiusY".');
          if (e.radiusX === 0 || e.radiusY === 0)
            return;
          let t = (_a = e.start) != null ? _a : 0, n = (_b = e.end) != null ? _b : 360, i = $e(f(0), e.radiusX, e.radiusY, t, n, e.resolution);
          i.unshift(f(0));
          let h = __spreadValues(__spreadProps(__spreadValues({}, e), { pts: i, radius: 0 }), e.gradient ? { colors: [e.gradient[0], ...Array(i.length - 1).fill(e.gradient[1])] } : {});
          if (n - t >= 360 && e.outline) {
            e.fill !== false && be(__spreadProps(__spreadValues({}, h), { outline: null })), be(__spreadProps(__spreadValues({}, h), { pts: i.slice(1), fill: false }));
            return;
          }
          be(h);
        }
        __name(sn, "sn");
        a(sn, "drawEllipse");
        function be(e) {
          var _a, _b;
          if (!e.pts)
            throw new Error('drawPolygon() requires property "pts".');
          let t = e.pts.length;
          if (!(t < 3)) {
            if (W(), G(e.pos), Pe(e.scale), we(e.angle), G(e.offset), e.fill !== false) {
              let n = (_a = e.color) != null ? _a : E.WHITE, i = e.pts.map((s, c) => {
                var _a2, _b2;
                return { pos: ge(s.x, s.y, 0), uv: f(0, 0), color: e.colors ? (_a2 = e.colors[c]) != null ? _a2 : n : n, opacity: (_b2 = e.opacity) != null ? _b2 : 1 };
              }), h = [...Array(t - 2).keys()].map((s) => [0, s + 1, s + 2]).flat();
              vt(i, (_b = e.indices) != null ? _b : h, e.fixed, m.defTex, e.shader, e.uniform);
            }
            e.outline && nn({ pts: [...e.pts, e.pts[0]], radius: e.radius, width: e.outline.width, color: e.outline.color, uniform: e.uniform, fixed: e.fixed, opacity: e.opacity }), X();
          }
        }
        __name(be, "be");
        a(be, "drawPolygon");
        function on(e, t, n) {
          fe(), u.clear(u.STENCIL_BUFFER_BIT), u.enable(u.STENCIL_TEST), u.stencilFunc(u.NEVER, 1, 255), u.stencilOp(u.REPLACE, u.REPLACE, u.REPLACE), t(), fe(), u.stencilFunc(n, 1, 255), u.stencilOp(u.KEEP, u.KEEP, u.KEEP), e(), fe(), u.disable(u.STENCIL_TEST);
        }
        __name(on, "on");
        a(on, "drawStenciled");
        function Br(e, t) {
          on(e, t, u.EQUAL);
        }
        __name(Br, "Br");
        a(Br, "drawMasked");
        function Vr(e, t) {
          on(e, t, u.NOTEQUAL);
        }
        __name(Vr, "Vr");
        a(Vr, "drawSubtracted");
        function an() {
          return (m.viewport.width + m.viewport.height) / (m.width + m.height);
        }
        __name(an, "an");
        a(an, "getViewportScale");
        function ae(e) {
          fe();
          let t = m.width, n = m.height;
          m.width = m.viewport.width, m.height = m.viewport.height, e(), fe(), m.width = t, m.height = n;
        }
        __name(ae, "ae");
        a(ae, "drawUnscaled");
        function un(e, t) {
          t.pos && (e.pos = e.pos.add(t.pos)), t.scale && (e.scale = e.scale.scale(f(t.scale))), t.angle && (e.angle += t.angle), t.color && (e.color = e.color.mult(t.color)), t.opacity && (e.opacity *= t.opacity);
        }
        __name(un, "un");
        a(un, "applyCharTransform");
        let cn = new RegExp("\\[(?<text>[^\\]]*)\\]\\.(?<style>[\\w\\.]+)+", "g");
        function Gr(e) {
          let t = {}, n = e.replace(cn, "$1"), i = 0;
          for (let h of e.matchAll(cn)) {
            let s = h.groups.style.split("."), c = h.index - i;
            for (let d = c; d < h.index + h.groups.text.length; d++)
              t[d] = { localIdx: d - c, styles: s };
            i += 3 + h.groups.style.length;
          }
          return { charStyleMap: t, text: n };
        }
        __name(Gr, "Gr");
        a(Gr, "compileStyledText");
        let yt = {};
        function ve(e) {
          var _a, _b, _c, _d, _e2, _f, _g;
          if (e.text === void 0)
            throw new Error('formatText() requires property "text".');
          let t = Qt(e.font);
          if (e.text === "" || t instanceof O || !t)
            return { width: 0, height: 0, chars: [], opt: e };
          let { charStyleMap: n, text: i } = Gr(e.text + ""), h = i.split("");
          if (t instanceof FontFace || typeof t == "string") {
            let k = t instanceof FontFace ? t.family : t, S = (_a = yt[k]) != null ? _a : { font: { tex: new b(pt, pt, { filter: "linear" }), map: {}, size: hr }, cursor: f(0) };
            yt[k] || (yt[k] = S), t = S.font;
            for (let N of h)
              if (!S.font.map[N]) {
                let re = o.canvas2.getContext("2d");
                re.font = `${t.size}px ${k}`, re.clearRect(0, 0, o.canvas2.width, o.canvas2.height), re.textBaseline = "top", re.textAlign = "left", re.fillStyle = "rgb(255, 255, 255)", re.fillText(N, 0, 0);
                let Ze = re.measureText(N), Ge = Math.ceil(Ze.width), Ie = re.getImageData(0, 0, Ge, t.size);
                if (S.cursor.x + Ge > pt && (S.cursor.x = 0, S.cursor.y += t.size, S.cursor.y > pt))
                  throw new Error("Font atlas exceeds character limit");
                t.tex.update(S.cursor.x, S.cursor.y, Ie), t.map[N] = new j(S.cursor.x, S.cursor.y, Ge, t.size), S.cursor.x += Ge;
              }
          }
          let s = e.size || t.size, c = f((_b = e.scale) != null ? _b : 1).scale(s / t.size), d = (_c = e.lineSpacing) != null ? _c : 0, p = (_d = e.letterSpacing) != null ? _d : 0, w = 0, v = 0, y = 0, B = [], P = [], z2 = 0, q = null, xe = null;
          for (; z2 < h.length; ) {
            let k = h[z2];
            if (k === `
`)
              y += s + d, B.push({ width: w - p, chars: P }), q = null, xe = null, w = 0, P = [];
            else {
              let S = t.map[k];
              if (S) {
                let N = S.w * c.x;
                e.width && w + N > e.width && (y += s + d, q != null && (z2 -= P.length - q, k = h[z2], S = t.map[k], N = S.w * c.x, P = P.slice(0, q - 1), w = xe), q = null, xe = null, B.push({ width: w - p, chars: P }), w = 0, P = []), P.push({ tex: t.tex, width: S.w, height: S.h, quad: new j(S.x / t.tex.width, S.y / t.tex.height, S.w / t.tex.width, S.h / t.tex.height), ch: k, pos: f(w, y), opacity: (_e2 = e.opacity) != null ? _e2 : 1, color: (_f = e.color) != null ? _f : E.WHITE, scale: f(c), angle: 0 }), k === " " && (q = P.length, xe = w), w += N, v = Math.max(v, w), w += p;
              }
            }
            z2++;
          }
          B.push({ width: w - p, chars: P }), y += s, e.width && (v = e.width);
          let J = [];
          for (let k of B) {
            let S = (v - k.width) * Vs((_g = e.align) != null ? _g : "left");
            for (let N of k.chars) {
              let re = t.map[N.ch], Ze = J.length, Ge = new D(re.w * c.x * 0.5, re.h * c.y * 0.5);
              if (N.pos = N.pos.add(S, 0).add(Ge), e.transform) {
                let Ie = typeof e.transform == "function" ? e.transform(Ze, N.ch) : e.transform;
                Ie && un(N, Ie);
              }
              if (n[Ze]) {
                let { styles: Ie, localIdx: ss } = n[Ze];
                for (let os of Ie) {
                  let Ft = e.styles[os], Nn = typeof Ft == "function" ? Ft(ss, N.ch) : Ft;
                  Nn && un(N, Nn);
                }
              }
              J.push(N);
            }
          }
          return { width: v, height: y, chars: J, opt: e };
        }
        __name(ve, "ve");
        a(ve, "formatText");
        function rt(e) {
          ye(ve(e));
        }
        __name(rt, "rt");
        a(rt, "drawText");
        function ye(e) {
          var _a;
          W(), G(e.opt.pos), we(e.opt.angle), G(et((_a = e.opt.anchor) != null ? _a : "topleft").add(1, 1).scale(e.width, e.height).scale(-0.5)), e.chars.forEach((t) => {
            Re({ tex: t.tex, width: t.width, height: t.height, pos: t.pos, scale: t.scale, angle: t.angle, color: t.color, opacity: t.opacity, quad: t.quad, anchor: "center", uniform: e.opt.uniform, shader: e.opt.shader, fixed: e.opt.fixed });
          }), X();
        }
        __name(ye, "ye");
        a(ye, "drawFormattedText");
        function Ir() {
          var _a;
          if (o.stretchToParent && !Ct()) {
            let h = o.canvas.parentElement.offsetWidth, s = o.canvas.parentElement.offsetHeight;
            if (h !== o.lastParentWidth || s !== o.lastParentHeight) {
              o.canvas.width = h * o.pixelDensity, o.canvas.height = s * o.pixelDensity, o.canvas.style.width = h + "px", o.canvas.style.height = s + "px";
              let c = _(), d = L();
              g.ev.onOnce("frameEnd", () => {
                g.ev.trigger("resize", c, d, _(), L());
              });
            }
            o.lastParentWidth = h, o.lastParentHeight = s;
          }
          let e = o.pixelDensity, t = u.drawingBufferWidth / e, n = u.drawingBufferHeight / e;
          if (Ct()) {
            let h = window.innerWidth, s = window.innerHeight, c = h / s, d = t / n;
            if (c > d) {
              let p = window.innerHeight * d;
              m.viewport = { x: (h - p) / 2, y: 0, width: p, height: s };
            } else {
              let p = window.innerWidth / d;
              m.viewport = { x: 0, y: (s - p) / 2, width: h, height: p };
            }
            return;
          }
          if (l.letterbox) {
            if (!l.width || !l.height)
              throw new Error("Letterboxing requires width and height defined.");
            let h = t / n, s = l.width / l.height;
            if (h > s) {
              l.stretch || (m.width = n * s, m.height = n);
              let c = n * s, d = n, p = (t - c) / 2;
              u.scissor(p * e, 0, c * e, d * e), u.viewport(p * e, 0, c * e, n * e), m.viewport = { x: p, y: 0, width: c, height: n };
            } else {
              l.stretch || (m.width = t, m.height = t / s);
              let c = t, d = t / s, p = (n - d) / 2;
              u.scissor(0, p * e, c * e, d * e), u.viewport(0, p * e, t * e, d * e), m.viewport = { x: 0, y: p, width: t, height: d };
            }
            return;
          }
          if (l.stretch) {
            if (!l.width || !l.height)
              throw new Error("Stretching requires width and height defined.");
            u.viewport(0, 0, t * e, n * e), m.viewport = { x: 0, y: 0, width: t, height: n };
            return;
          }
          let i = (_a = l.scale) != null ? _a : 1;
          m.width = t / i, m.height = n / i, u.viewport(0, 0, t * e, n * e), m.viewport = { x: 0, y: 0, width: t, height: n };
        }
        __name(Ir, "Ir");
        a(Ir, "updateViewport");
        function _() {
          return m.width;
        }
        __name(_, "_");
        a(_, "width");
        function L() {
          return m.height;
        }
        __name(L, "L");
        a(L, "height");
        let $ = {}, Xe = {}, Fe = {};
        function it(e) {
          return f((e.x - m.viewport.x) * _() / m.viewport.width, (e.y - m.viewport.y) * L() / m.viewport.height);
        }
        __name(it, "it");
        a(it, "windowToContent");
        function Nr(e) {
          return f(e.x * m.viewport.width / m.width, e.y * m.viewport.height / m.height);
        }
        __name(Nr, "Nr");
        a(Nr, "contentToView");
        function Ut(e, t) {
          let n = it(f(e, t));
          o.mouseStarted && (o.mouseDeltaPos = n.sub(o.mousePos)), o.mousePos = n, o.mouseStarted = true, o.isMouseMoved = true;
        }
        __name(Ut, "Ut");
        a(Ut, "setMousePos"), $.mousemove = (e) => {
          Ut(e.offsetX, e.offsetY);
        }, $.mousedown = (e) => {
          let t = or[e.button];
          t && (o.mouseStates[t] = "pressed");
        }, $.mouseup = (e) => {
          let t = or[e.button];
          t && (o.mouseStates[t] = "released");
        }, $.keydown = (e) => {
          let t = sr[e.key] || e.key.toLowerCase();
          Us.includes(t) && e.preventDefault(), t.length === 1 && o.charInputted.push(e.key), t === "space" && o.charInputted.push(" "), e.repeat ? (o.isKeyPressedRepeat = true, o.keyStates[t] = "rpressed") : (o.isKeyPressed = true, o.keyStates[t] = "pressed"), o.numKeyDown++;
        }, $.keyup = (e) => {
          let t = sr[e.key] || e.key.toLowerCase();
          o.keyStates[t] = "released", o.isKeyReleased = true, o.numKeyDown--;
        }, $.touchstart = (e) => {
          e.preventDefault();
          let t = [...e.changedTouches];
          t.forEach((n) => {
            g.ev.trigger("onTouchStart", it(f(n.clientX, n.clientY)), n);
          }), l.touchToMouse !== false && (Ut(t[0].clientX, t[0].clientY), o.mouseStates.left = "pressed");
        }, $.touchmove = (e) => {
          e.preventDefault();
          let t = [...e.changedTouches];
          t.forEach((n) => {
            g.ev.trigger("onTouchMove", it(f(n.clientX, n.clientY)), n);
          }), l.touchToMouse !== false && Ut(t[0].clientX, t[0].clientY);
        }, $.touchend = (e) => {
          [...e.changedTouches].forEach((n) => {
            g.ev.trigger("onTouchEnd", it(f(n.clientX, n.clientY)), n);
          }), l.touchToMouse !== false && (o.mouseStates.left = "released");
        }, $.touchcancel = () => {
          l.touchToMouse !== false && (o.mouseStates.left = "released");
        }, $.contextmenu = function(e) {
          e.preventDefault();
        }, Xe.visibilitychange = () => {
          switch (document.visibilityState) {
            case "visible":
              o.skipTime = true, M.paused || T.ctx.resume();
              break;
            case "hidden":
              T.ctx.suspend();
              break;
          }
        }, Fe.error = (e) => {
          e.error ? Dt(e.error) : Dt(new Error(e.message));
        }, Fe.unhandledrejection = (e) => Dt(e.reason);
        for (let e in $)
          o.canvas.addEventListener(e, $[e]);
        for (let e in Xe)
          document.addEventListener(e, Xe[e]);
        for (let e in Fe)
          window.addEventListener(e, Fe[e]);
        function Q() {
          return o.mousePos.clone();
        }
        __name(Q, "Q");
        a(Q, "mousePos");
        function ln() {
          return o.mouseDeltaPos.clone();
        }
        __name(ln, "ln");
        a(ln, "mouseDeltaPos");
        function Me(e = "left") {
          return o.mouseStates[e] === "pressed";
        }
        __name(Me, "Me");
        a(Me, "isMousePressed");
        function xt(e = "left") {
          return o.mouseStates[e] === "pressed" || o.mouseStates[e] === "down";
        }
        __name(xt, "xt");
        a(xt, "isMouseDown");
        function Ke(e = "left") {
          return o.mouseStates[e] === "released";
        }
        __name(Ke, "Ke");
        a(Ke, "isMouseReleased");
        function hn() {
          return o.isMouseMoved;
        }
        __name(hn, "hn");
        a(hn, "isMouseMoved");
        function st(e) {
          return e === void 0 ? o.isKeyPressed : o.keyStates[e] === "pressed";
        }
        __name(st, "st");
        a(st, "isKeyPressed");
        function dn(e) {
          return e === void 0 ? o.isKeyPressedRepeat : o.keyStates[e] === "pressed" || o.keyStates[e] === "rpressed";
        }
        __name(dn, "dn");
        a(dn, "isKeyPressedRepeat");
        function fn(e) {
          return e === void 0 ? o.numKeyDown > 0 : o.keyStates[e] === "pressed" || o.keyStates[e] === "rpressed" || o.keyStates[e] === "down";
        }
        __name(fn, "fn");
        a(fn, "isKeyDown");
        function Et(e) {
          return e === void 0 ? o.isKeyReleased : o.keyStates[e] === "released";
        }
        __name(Et, "Et");
        a(Et, "isKeyReleased");
        function mn(e) {
          return o.virtualButtonStates[e] === "pressed";
        }
        __name(mn, "mn");
        a(mn, "isVirtualButtonPressed");
        function pn(e) {
          return o.virtualButtonStates[e] === "pressed" || o.virtualButtonStates[e] === "down";
        }
        __name(pn, "pn");
        a(pn, "isVirtualButtonDown");
        function gn(e) {
          return o.virtualButtonStates[e] === "released";
        }
        __name(gn, "gn");
        a(gn, "isVirtualButtonReleased");
        function jr() {
          return [...o.charInputted];
        }
        __name(jr, "jr");
        a(jr, "charInputted");
        function St() {
          return o.time;
        }
        __name(St, "St");
        a(St, "time");
        function _r() {
          return o.canvas.toDataURL();
        }
        __name(_r, "_r");
        a(_r, "screenshot");
        function wn(e) {
          return e && (o.canvas.style.cursor = e), o.canvas.style.cursor;
        }
        __name(wn, "wn");
        a(wn, "setCursor");
        function kr(e = true) {
          e ? Ms(o.canvas) : Ls();
        }
        __name(kr, "kr");
        a(kr, "setFullscreen");
        function Ct() {
          return Boolean(Bs());
        }
        __name(Ct, "Ct");
        a(Ct, "isFullscreen");
        function bn() {
          return o.isTouchScreen;
        }
        __name(bn, "bn");
        a(bn, "isTouchScreen");
        let M = { inspect: false, timeScale: 1, showLog: true, fps: () => o.fpsCounter.fps, numFrames: () => o.numFrames, stepFrame: Vn, drawCalls: () => m.drawCalls, clearLog: () => g.logs = [], log: (e) => {
          var _a;
          let t = (_a = l.logMax) != null ? _a : Os;
          g.logs.unshift(`${`[${St().toFixed(2)}].time `}[${(e == null ? void 0 : e.toString) ? e.toString() : e}].${e instanceof Error ? "error" : "info"}`), g.logs.length > t && (g.logs = g.logs.slice(0, t));
        }, error: (e) => M.log(new Error(e.toString ? e.toString() : e)), curRecording: null, get paused() {
          return o.paused;
        }, set paused(e) {
          o.paused = e, e ? T.ctx.suspend() : T.ctx.resume();
        } };
        function ee() {
          return o.dt * M.timeScale;
        }
        __name(ee, "ee");
        a(ee, "dt");
        function zr(...e) {
          return e.length > 0 && (g.cam.pos = f(...e)), g.cam.pos ? g.cam.pos.clone() : ct();
        }
        __name(zr, "zr");
        a(zr, "camPos");
        function qr(...e) {
          return e.length > 0 && (g.cam.scale = f(...e)), g.cam.scale.clone();
        }
        __name(qr, "qr");
        a(qr, "camScale");
        function Hr(e) {
          return e !== void 0 && (g.cam.angle = e), g.cam.angle;
        }
        __name(Hr, "Hr");
        a(Hr, "camRot");
        function $r(e = 12) {
          g.cam.shake = e;
        }
        __name($r, "$r");
        a($r, "shake");
        function Tt(e) {
          return g.cam.transform.multVec2(e);
        }
        __name(Tt, "Tt");
        a(Tt, "toScreen");
        function vn(e) {
          return g.cam.transform.invert().multVec2(e);
        }
        __name(vn, "vn");
        a(vn, "toWorld");
        function yn(e) {
          let t = new A();
          return e.pos && (t = t.translate(e.pos)), e.scale && (t = t.scale(e.scale)), e.angle && (t = t.rotateZ(e.angle)), e.parent ? t.mult(e.parent.transform) : t;
        }
        __name(yn, "yn");
        a(yn, "calcTransform");
        function At(e) {
          let t = /* @__PURE__ */ new Map(), n = {}, i = new le(), h = { id: er(), hidden: false, paused: false, transform: new A(), children: [], parent: null, add(s) {
            let c = (() => {
              if (Array.isArray(s))
                return At(s);
              if (s.parent)
                throw new Error("Cannot add a game obj that already has a parent.");
              return s;
            })();
            return c.parent = this, c.transform = yn(c), this.children.push(c), c.trigger("add", this), g.ev.trigger("add", this), c;
          }, readd(s) {
            let c = this.children.indexOf(s);
            return c !== -1 && (this.children.splice(c, 1), this.children.push(s)), s;
          }, remove(s) {
            let c = this.children.indexOf(s);
            c !== -1 && (s.parent = null, s.trigger("destroy"), g.ev.trigger("destroy", s), this.children.splice(c, 1));
          }, removeAll(s) {
            this.get(s).forEach((c) => this.remove(c));
          }, update() {
            this.paused || (this.get().forEach((s) => s.update()), this.trigger("update"));
          }, draw() {
            this.hidden || (W(), G(this.pos), Pe(this.scale), we(this.angle), this.trigger("draw"), this.get().forEach((s) => s.draw()), X());
          }, drawInspect() {
            this.hidden || (W(), G(this.pos), Pe(this.scale), we(this.angle), this.get().forEach((s) => s.drawInspect()), this.trigger("drawInspect"), X());
          }, use(s) {
            if (!s)
              return;
            if (typeof s == "string")
              return this.use({ id: s });
            s.id && (this.unuse(s.id), t.set(s.id, { cleanups: [] }));
            let c = s.id ? t.get(s.id) : n, d = s.id ? c.cleanups : [], p = a(() => {
              if (s.require) {
                for (let w of s.require)
                  if (!this.c(w))
                    throw new Error(`Component "${s.id}" requires component "${w}"`);
              }
            }, "checkDeps");
            s.destroy && d.push(s.destroy), s.require && !this.exists() && c.cleanups && d.push(this.on("add", p));
            for (let w in s)
              if (!Ds.has(w)) {
                if (typeof s[w] == "function") {
                  let v = s[w].bind(this);
                  if (Fs.has(w)) {
                    d.push(this.on(w, v)), c[w] = v;
                    continue;
                  } else
                    c[w] = v;
                } else
                  c[w] = s[w];
                if (this[w] === void 0)
                  Object.defineProperty(this, w, { get: () => c[w], set: (v) => c[w] = v, configurable: true, enumerable: true });
                else
                  throw new Error(`Duplicate component property: "${w}"`);
              }
            this.exists() && (p(), s.add && s.add.call(this));
          }, unuse(s) {
            if (t.has(s)) {
              let c = t.get(s);
              c.cleanups.forEach((d) => d());
              for (let d in c)
                delete c[d];
            }
            t.delete(s);
          }, c(s) {
            return t.get(s);
          }, get(s) {
            return this.children.filter((c) => s ? c.is(s) : true).sort((c, d) => {
              var _a, _b;
              return ((_a = c.z) != null ? _a : 0) - ((_b = d.z) != null ? _b : 0);
            });
          }, getAll(s) {
            return this.children.sort((c, d) => {
              var _a, _b;
              return ((_a = c.z) != null ? _a : 0) - ((_b = d.z) != null ? _b : 0);
            }).flatMap((c) => [c, ...c.getAll(s)]).filter((c) => s ? c.is(s) : true);
          }, isAncestorOf(s) {
            return s.parent ? s.parent === this || this.isAncestorOf(s.parent) : false;
          }, exists() {
            return g.root.isAncestorOf(this);
          }, is(s) {
            if (s === "*")
              return true;
            if (Array.isArray(s)) {
              for (let c of s)
                if (!this.c(c))
                  return false;
              return true;
            } else
              return this.c(s) != null;
          }, on(s, c) {
            return i.on(s, c.bind(this));
          }, trigger(s, ...c) {
            i.trigger(s, ...c), g.objEvents.trigger(s, this, ...c);
          }, destroy() {
            this.parent && this.parent.remove(this);
          }, inspect() {
            let s = {};
            for (let [c, d] of t)
              s[c] = d.inspect ? d.inspect() : null;
            return s;
          }, onAdd(s) {
            return this.on("add", s);
          }, onUpdate(s) {
            return this.on("update", s);
          }, onDraw(s) {
            return this.on("draw", s);
          }, onDestroy(s) {
            return this.on("destroy", s);
          }, clearEvents() {
            i.clear();
          } };
          for (let s of e)
            h.use(s);
          return h;
        }
        __name(At, "At");
        a(At, "make");
        function Le(e, t, n) {
          return g.objEvents[e] || (g.objEvents[e] = new ce()), g.objEvents.on(e, (i, ...h) => {
            i.is(t) && n(i, ...h);
          });
        }
        __name(Le, "Le");
        a(Le, "on");
        function Yr(e, t) {
          if (typeof e == "function" && t === void 0) {
            let n = Ue([{ update: e }]);
            return () => n.destroy();
          } else if (typeof e == "string")
            return Le("update", e, t);
        }
        __name(Yr, "Yr");
        a(Yr, "onUpdate");
        function Xr(e, t) {
          if (typeof e == "function" && t === void 0) {
            let n = Ue([{ draw: e }]);
            return () => n.destroy();
          } else if (typeof e == "string")
            return Le("draw", e, t);
        }
        __name(Xr, "Xr");
        a(Xr, "onDraw");
        function Un(e, t) {
          if (typeof e == "function" && t === void 0) {
            let n = Ue([{ draw: e }]);
            return () => n.destroy();
          } else if (typeof e == "string")
            return Le("add", e, t);
        }
        __name(Un, "Un");
        a(Un, "onAdd");
        function Kr(e, t) {
          if (typeof e == "function" && t === void 0) {
            let n = Ue([{ draw: e }]);
            return () => n.destroy();
          } else if (typeof e == "string")
            return Le("destroy", e, t);
        }
        __name(Kr, "Kr");
        a(Kr, "onDestroy");
        function Jr(e, t, n) {
          return Le("collide", e, (i, h, s) => h.is(t) && n(i, h, s));
        }
        __name(Jr, "Jr");
        a(Jr, "onCollide");
        function ot(e, t) {
          Mn(e).forEach(t), Un(e, t);
        }
        __name(ot, "ot");
        a(ot, "forAllCurrentAndFuture");
        function Zr(e, t) {
          if (typeof e == "function")
            return Tn(e);
          {
            let n = [];
            return ot(e, (i) => {
              if (!i.area)
                throw new Error("onClick() requires the object to have area() component");
              n.push(i.onClick(() => t(i)));
            }), () => n.forEach((i) => i());
          }
        }
        __name(Zr, "Zr");
        a(Zr, "onClick");
        function Wr(e, t) {
          let n = [];
          return ot(e, (i) => {
            if (!i.area)
              throw new Error("onHover() requires the object to have area() component");
            n.push(i.onHover(() => t(i)));
          }), () => n.forEach((i) => i());
        }
        __name(Wr, "Wr");
        a(Wr, "onHover");
        function Qr(e, t) {
          let n = [];
          return ot(e, (i) => {
            if (!i.area)
              throw new Error("onHoverUpdate() requires the object to have area() component");
            n.push(i.onHoverUpdate(() => t(i)));
          }), () => n.forEach((i) => i());
        }
        __name(Qr, "Qr");
        a(Qr, "onHoverUpdate");
        function ei(e, t) {
          let n = [];
          return ot(e, (i) => {
            if (!i.area)
              throw new Error("onHoverEnd() requires the object to have area() component");
            n.push(i.onHoverEnd(() => t(i)));
          }), () => n.forEach((i) => i());
        }
        __name(ei, "ei");
        a(ei, "onHoverEnd");
        function xn(e, t) {
          return new Promise((n) => {
            g.timers.push(new he(e, () => {
              t && t(), n();
            }));
          });
        }
        __name(xn, "xn");
        a(xn, "wait");
        function ti(e, t) {
          let n = false, i = a(() => {
            n || (t(), xn(e, i));
          }, "newF");
          return i(), () => n = true;
        }
        __name(ti, "ti");
        a(ti, "loop");
        function En(e, t) {
          if (Array.isArray(e)) {
            let n = e.map((i) => En(i, t));
            return () => n.forEach((i) => i());
          }
          return g.ev.on("input", () => fn(e) && t());
        }
        __name(En, "En");
        a(En, "onKeyDown");
        function ue(e, t) {
          if (Array.isArray(e)) {
            let n = e.map((i) => ue(i, t));
            return () => n.forEach((i) => i());
          } else
            return typeof e == "function" ? g.ev.on("input", () => st() && e()) : g.ev.on("input", () => st(e) && t());
        }
        __name(ue, "ue");
        a(ue, "onKeyPress");
        function Sn(e, t) {
          if (Array.isArray(e)) {
            let n = e.map((i) => Sn(i, t));
            return () => n.forEach((i) => i());
          } else
            return typeof e == "function" ? g.ev.on("input", () => st() && e()) : g.ev.on("input", () => dn(e) && t());
        }
        __name(Sn, "Sn");
        a(Sn, "onKeyPressRepeat");
        function Cn(e, t) {
          if (Array.isArray(e)) {
            let n = e.map((i) => Cn(i, t));
            return () => n.forEach((i) => i());
          } else
            return typeof e == "function" ? g.ev.on("input", () => Et() && e()) : g.ev.on("input", () => Et(e) && t());
        }
        __name(Cn, "Cn");
        a(Cn, "onKeyRelease");
        function ni(e, t) {
          return typeof e == "function" ? g.ev.on("input", () => xt() && e(Q())) : g.ev.on("input", () => xt(e) && t(Q()));
        }
        __name(ni, "ni");
        a(ni, "onMouseDown");
        function Tn(e, t) {
          return typeof e == "function" ? g.ev.on("input", () => Me() && e(Q())) : g.ev.on("input", () => Me(e) && t(Q()));
        }
        __name(Tn, "Tn");
        a(Tn, "onMousePress");
        function ri(e, t) {
          return typeof e == "function" ? g.ev.on("input", () => Ke() && e(Q())) : g.ev.on("input", () => Ke(e) && t(Q()));
        }
        __name(ri, "ri");
        a(ri, "onMouseRelease");
        function ii(e) {
          return g.ev.on("input", () => hn() && e(Q(), ln()));
        }
        __name(ii, "ii");
        a(ii, "onMouseMove");
        function si(e) {
          return g.ev.on("input", () => jr().forEach((t) => e(t)));
        }
        __name(si, "si");
        a(si, "onCharInput");
        function oi(e) {
          return g.ev.on("onTouchStart", e);
        }
        __name(oi, "oi");
        a(oi, "onTouchStart");
        function ai(e) {
          return g.ev.on("onTouchMove", e);
        }
        __name(ai, "ai");
        a(ai, "onTouchMove");
        function ui(e) {
          return g.ev.on("onTouchEnd", e);
        }
        __name(ui, "ui");
        a(ui, "onTouchEnd");
        function ci(e, t) {
          return g.ev.on("input", () => mn(e) && t());
        }
        __name(ci, "ci");
        a(ci, "onVirtualButtonPress");
        function li(e, t) {
          return g.ev.on("input", () => pn(e) && t());
        }
        __name(li, "li");
        a(li, "onVirtualButtonDown");
        function hi(e, t) {
          return g.ev.on("input", () => gn(e) && t());
        }
        __name(hi, "hi");
        a(hi, "onVirtualButtonRelease");
        function An() {
          ue("f1", () => {
            M.inspect = !M.inspect;
          }), ue("f2", () => {
            M.clearLog();
          }), ue("f8", () => {
            M.paused = !M.paused;
          }), ue("f7", () => {
            M.timeScale = Be(te(M.timeScale - 0.2, 0, 2), 1);
          }), ue("f9", () => {
            M.timeScale = Be(te(M.timeScale + 0.2, 0, 2), 1);
          }), ue("f10", () => {
            M.stepFrame();
          });
        }
        __name(An, "An");
        a(An, "enterDebugMode");
        function On() {
          ue("b", en);
        }
        __name(On, "On");
        a(On, "enterBurpMode");
        function di(e) {
          return e !== void 0 && (g.gravity = e), g.gravity;
        }
        __name(di, "di");
        a(di, "gravity");
        function at(...e) {
          return { id: "pos", pos: f(...e), moveBy(...t) {
            this.pos = this.pos.add(f(...t));
          }, move(...t) {
            this.moveBy(f(...t).scale(ee()));
          }, moveTo(...t) {
            if (typeof t[0] == "number" && typeof t[1] == "number")
              return this.moveTo(f(t[0], t[1]), t[2]);
            let n = t[0], i = t[1];
            if (i === void 0) {
              this.pos = f(n);
              return;
            }
            let h = n.sub(this.pos);
            if (h.len() <= i * ee()) {
              this.pos = f(n);
              return;
            }
            this.move(h.unit().scale(i));
          }, worldPos() {
            return this.parent ? this.parent.transform.multVec2(this.pos) : this.pos;
          }, screenPos() {
            return this.fixed ? this.pos : Tt(this.pos);
          }, inspect() {
            return `(${Math.round(this.pos.x)}, ${Math.round(this.pos.y)})`;
          }, drawInspect() {
            De({ color: x(255, 0, 0), radius: 4 / an() });
          } };
        }
        __name(at, "at");
        a(at, "pos");
        function ut(...e) {
          return e.length === 0 ? ut(1) : { id: "scale", scale: f(...e), scaleTo(...t) {
            this.scale = f(...t);
          }, inspect() {
            return typeof this.scale == "number" ? `${Be(this.scale, 2)}` : `(${Be(this.scale.x, 2)}, ${Be(this.scale.y, 2)})`;
          } };
        }
        __name(ut, "ut");
        a(ut, "scale");
        function fi(e) {
          return { id: "rotate", angle: e != null ? e : 0, rotate(t) {
            this.rotateBy(t * ee());
          }, rotateBy(t) {
            this.angle += t;
          }, inspect() {
            return `${Math.round(this.angle)}`;
          } };
        }
        __name(fi, "fi");
        a(fi, "rotate");
        function mi(...e) {
          return { id: "color", color: x(...e), inspect() {
            return this.color.toString();
          } };
        }
        __name(mi, "mi");
        a(mi, "color");
        function Be(e, t) {
          return Number(e.toFixed(t));
        }
        __name(Be, "Be");
        a(Be, "toFixed");
        function pi(e) {
          return { id: "opacity", opacity: e != null ? e : 1, inspect() {
            return `${Be(this.opacity, 2)}`;
          } };
        }
        __name(pi, "pi");
        a(pi, "opacity");
        function Ot(e) {
          if (!e)
            throw new Error("Please define an anchor");
          return { id: "anchor", anchor: e, inspect() {
            return typeof this.anchor == "string" ? this.anchor : this.anchor.toString();
          } };
        }
        __name(Ot, "Ot");
        a(Ot, "anchor");
        function gi(e) {
          return { id: "z", z: e, inspect() {
            return `${this.z}`;
          } };
        }
        __name(gi, "gi");
        a(gi, "z");
        function wi(e, t) {
          return { id: "follow", require: ["pos"], follow: { obj: e, offset: t != null ? t : f(0) }, add() {
            e.exists() && (this.pos = this.follow.obj.pos.add(this.follow.offset));
          }, update() {
            e.exists() && (this.pos = this.follow.obj.pos.add(this.follow.offset));
          } };
        }
        __name(wi, "wi");
        a(wi, "follow");
        function bi(e, t) {
          let n = typeof e == "number" ? D.fromAngle(e) : e.unit();
          return { id: "move", require: ["pos"], update() {
            this.move(n.scale(t));
          } };
        }
        __name(bi, "bi");
        a(bi, "move");
        function vi(e = {}) {
          var _a;
          let t = (_a = e.distance) != null ? _a : 64, n = false;
          return { id: "outview", require: ["pos"], isOutOfView() {
            let i = Tt(this.pos), h = new I(f(0), _(), L());
            return !ze(h, i) && h.distToPoint(i) > t;
          }, onExitView(i) {
            return this.on("exitView", i);
          }, onEnterView(i) {
            return this.on("enterView", i);
          }, update() {
            this.isOutOfView() ? (n || (this.trigger("exitView"), n = true), e.hide && (this.hidden = true), e.pause && (this.paused = true), e.destroy && this.destroy()) : (n && (this.trigger("enterView"), n = false), e.hide && (this.hidden = false), e.pause && (this.paused = false));
          }, inspect() {
            return `${this.isOutOfView()}`;
          } };
        }
        __name(vi, "vi");
        a(vi, "outview");
        function yi(e = {}) {
          var _a, _b, _c, _d, _e2;
          let t = [];
          return { id: "area", colliding: {}, collisionIgnore: (_a = e.collisionIgnore) != null ? _a : [], add() {
            this.area.cursor && t.push(this.onHover(() => wn(this.area.cursor))), t.push(this.onCollideUpdate((n, i) => {
              this.colliding[n.id] || this.trigger("collide", n, i), this.colliding[n.id] = i;
            }));
          }, update() {
            for (let n in this.colliding) {
              let i = this.colliding[n];
              this.checkCollision(i.target) || (delete this.colliding[n], this.trigger("collideEnd", i.target, i));
            }
          }, drawInspect() {
            let n = this.localArea();
            W(), Pe(this.area.scale), G(this.area.offset);
            let i = { outline: { width: 4 / an(), color: x(0, 0, 255) }, anchor: this.anchor, fill: false, fixed: this.fixed };
            n instanceof I ? K(__spreadProps(__spreadValues({}, i), { pos: n.pos, width: n.width, height: n.height })) : n instanceof oe ? be(__spreadProps(__spreadValues({}, i), { pts: n.pts })) : n instanceof pe && De(__spreadProps(__spreadValues({}, i), { pos: n.center, radius: n.radius })), X();
          }, destroy() {
            t.forEach((n) => n());
          }, area: { shape: (_b = e.shape) != null ? _b : null, scale: (_c = e.scale) != null ? _c : f(1), offset: (_d = e.offset) != null ? _d : f(0), cursor: (_e2 = e.cursor) != null ? _e2 : null }, isClicked() {
            return Me() && this.isHovering();
          }, isHovering() {
            let n = this.fixed ? Q() : vn(Q());
            return this.hasPoint(n);
          }, checkCollision(n) {
            if (this === n || !n.area || !n.exists())
              return null;
            let i = this.worldArea(), h = n.worldArea();
            return Zn(i, h);
          }, isColliding(n) {
            let i = this.checkCollision(n);
            return i && !i.isZero();
          }, isTouching(n) {
            return Boolean(this.checkCollision(n));
          }, onClick(n) {
            return this.onUpdate(() => {
              this.isClicked() && n();
            });
          }, onHover(n) {
            let i = false;
            return this.onUpdate(() => {
              i ? i = this.isHovering() : this.isHovering() && (i = true, n());
            });
          }, onHoverUpdate(n) {
            return this.onUpdate(() => {
              this.isHovering() && n();
            });
          }, onHoverEnd(n) {
            let i = false;
            return this.onUpdate(() => {
              i ? this.isHovering() || (i = false, n()) : i = this.isHovering();
            });
          }, onCollide(n, i) {
            if (typeof n == "function" && i === void 0)
              return this.on("collide", n);
            if (typeof n == "string")
              return this.onCollide((h, s) => {
                h.is(n) && i(h, s);
              });
          }, onCollideUpdate(n, i) {
            if (typeof n == "function" && i === void 0)
              return this.on("collideUpdate", n);
            if (typeof n == "string")
              return this.on("collideUpdate", (h, s) => h.is(n) && i(h, s));
          }, onCollideEnd(n, i) {
            if (typeof n == "function" && i === void 0)
              return this.on("collideEnd", n);
            if (typeof n == "string")
              return this.on("collideEnd", (h) => h.is(n) && i(h));
          }, hasPoint(n) {
            return Jn(this.worldArea(), n);
          }, pushOut(n) {
            let i = this.checkCollision(n);
            i && (this.pos = this.pos.add(i));
          }, pushOutAll() {
            g.root.getAll().forEach(this.pushOut);
          }, localArea() {
            return this.area.shape ? this.area.shape : this.renderArea();
          }, worldArea() {
            var _a2;
            let n = this.localArea();
            if (!(n instanceof oe || n instanceof I))
              throw new Error("Only support polygon and rect shapes for now");
            let i = this.transform.scale(f((_a2 = this.area.scale) != null ? _a2 : 1)).translate(this.area.offset);
            if (n instanceof I) {
              let h = n.bbox(), s = et(this.anchor || ft).add(1, 1).scale(-0.5).scale(h.width, h.height);
              i = i.translate(s);
            }
            return n.transform(i);
          }, screenArea() {
            let n = this.worldArea();
            return this.fixed ? n : n.transform(g.cam.transform);
          } };
        }
        __name(yi, "yi");
        a(yi, "area");
        function Je(e) {
          return { color: e.color, opacity: e.opacity, anchor: e.anchor, outline: e.outline, fixed: e.fixed, shader: e.shader, uniform: e.uniform };
        }
        __name(Je, "Je");
        a(Je, "getRenderProps");
        function Pt(e, t = {}) {
          var _a;
          let n = null, i = null;
          if (!e)
            throw new Error("Please pass the resource name or data to sprite()");
          let h = a((s, c, d, p) => {
            let w = f(1, 1);
            return d && p ? (w.x = d / (s.width * c.w), w.y = p / (s.height * c.h)) : d ? (w.x = d / (s.width * c.w), w.y = w.x) : p && (w.y = p / (s.height * c.h), w.x = w.y), w;
          }, "calcTexScale");
          return { id: "sprite", width: 0, height: 0, frame: t.frame || 0, quad: t.quad || new j(0, 0, 1, 1), animSpeed: (_a = t.animSpeed) != null ? _a : 1, draw() {
            !n || tn(__spreadProps(__spreadValues({}, Je(this)), { sprite: n, frame: this.frame, quad: this.quad, flipX: t.flipX, flipY: t.flipY, tiled: t.tiled, width: t.width, height: t.height }));
          }, update() {
            if (!n) {
              let c = Wt(e);
              if (!c || !c.data)
                return;
              let d = c.data.frames[0].clone();
              t.quad && (d = d.scale(t.quad));
              let p = h(c.data.tex, d, t.width, t.height);
              this.width = c.data.tex.width * d.w * p.x, this.height = c.data.tex.height * d.h * p.y, t.anim && this.play(t.anim), n = c.data, this.trigger("spriteLoaded", n);
            }
            if (!i)
              return;
            let s = n.anims[i.name];
            if (typeof s == "number") {
              this.frame = s;
              return;
            }
            if (s.speed === 0)
              throw new Error("Sprite anim speed cannot be 0");
            i.timer += ee() * this.animSpeed, i.timer >= 1 / i.speed && (i.timer = 0, s.from > s.to ? (this.frame--, this.frame < s.to && (i.loop ? this.frame = s.from : (this.frame++, i.onEnd(), this.stop()))) : (this.frame++, this.frame > s.to && (i.loop ? this.frame = s.from : (this.frame--, i.onEnd(), this.stop()))));
          }, play(s, c = {}) {
            var _a2, _b, _c, _d, _e2, _f, _g;
            if (!n) {
              this.on("spriteLoaded", () => {
                this.play(s, c);
              });
              return;
            }
            let d = n.anims[s];
            if (!d)
              throw new Error(`Anim not found: ${s}`);
            i && this.stop(), i = typeof d == "number" ? { name: s, timer: 0, loop: false, pingpong: false, speed: 0, onEnd: () => {
            } } : { name: s, timer: 0, loop: (_b = (_a2 = c.loop) != null ? _a2 : d.loop) != null ? _b : false, pingpong: (_d = (_c = c.pingpong) != null ? _c : d.pingpong) != null ? _d : false, speed: (_f = (_e2 = c.speed) != null ? _e2 : d.speed) != null ? _f : 10, onEnd: (_g = c.onEnd) != null ? _g : () => {
            } }, this.frame = typeof d == "number" ? d : d.from, this.trigger("animStart", s);
          }, stop() {
            if (!i)
              return;
            let s = i.name;
            i = null, this.trigger("animEnd", s);
          }, numFrames() {
            return n ? n.frames.length : 0;
          }, curAnim() {
            return i == null ? void 0 : i.name;
          }, flipX(s) {
            t.flipX = s;
          }, flipY(s) {
            t.flipY = s;
          }, onAnimEnd(s, c) {
            return this.on("animEnd", (d) => {
              d === s && c();
            });
          }, onAnimStart(s, c) {
            return this.on("animStart", (d) => {
              d === s && c();
            });
          }, renderArea() {
            return new I(f(0), this.width, this.height);
          }, inspect() {
            if (typeof e == "string")
              return `"${e}"`;
          } };
        }
        __name(Pt, "Pt");
        a(Pt, "sprite");
        function Ui(e, t = {}) {
          var _a;
          function n(i) {
            var _a2, _b;
            let h = ve(__spreadProps(__spreadValues({}, Je(i)), { text: i.text + "", size: i.textSize, font: i.font, width: t.width && i.width, align: i.align, letterSpacing: i.letterSpacing, lineSpacing: i.lineSpacing, transform: i.textTransform, styles: i.textStyles }));
            return t.width || (i.width = h.width / (((_a2 = i.scale) == null ? void 0 : _a2.x) || 1)), i.height = h.height / (((_b = i.scale) == null ? void 0 : _b.y) || 1), h;
          }
          __name(n, "n");
          return a(n, "update"), { id: "text", text: e, textSize: (_a = t.size) != null ? _a : As, font: t.font, width: t.width, height: 0, align: t.align, lineSpacing: t.lineSpacing, letterSpacing: t.letterSpacing, textTransform: t.transform, textStyles: t.styles, add() {
            Rt(() => n(this));
          }, draw() {
            ye(n(this));
          }, renderArea() {
            return new I(f(0), this.width, this.height);
          } };
        }
        __name(Ui, "Ui");
        a(Ui, "text");
        function xi(e, t, n = {}) {
          return { id: "rect", width: e, height: t, radius: n.radius || 0, draw() {
            K(__spreadProps(__spreadValues({}, Je(this)), { width: this.width, height: this.height, radius: this.radius }));
          }, renderArea() {
            return new I(f(0), this.width, this.height);
          }, inspect() {
            return `${Math.ceil(this.width)}, ${Math.ceil(this.height)}`;
          } };
        }
        __name(xi, "xi");
        a(xi, "rect");
        function Ei(e, t) {
          return { id: "rect", width: e, height: t, draw() {
            Re(__spreadProps(__spreadValues({}, Je(this)), { width: this.width, height: this.height }));
          }, renderArea() {
            return new I(f(0), this.width, this.height);
          }, inspect() {
            return `${Math.ceil(this.width)}, ${Math.ceil(this.height)}`;
          } };
        }
        __name(Ei, "Ei");
        a(Ei, "uvquad");
        function Si(e) {
          return { id: "circle", radius: e, draw() {
            De(__spreadProps(__spreadValues({}, Je(this)), { radius: this.radius }));
          }, renderArea() {
            return new pe(f(0), this.radius);
          }, inspect() {
            return `${Math.ceil(this.radius)}`;
          } };
        }
        __name(Si, "Si");
        a(Si, "circle");
        function Ci(e = 1, t = x(0, 0, 0)) {
          return { id: "outline", outline: { width: e, color: t } };
        }
        __name(Ci, "Ci");
        a(Ci, "outline");
        function Pn(e, t) {
          let n = new ce();
          return e && t && n.pushd(new he(e, t)), { id: "timer", wait(i, h) {
            return n.pushd(new he(i, h));
          }, update() {
            n.forEach((i, h) => {
              i.tick(ee()) && n.delete(h);
            });
          } };
        }
        __name(Pn, "Pn");
        a(Pn, "timer");
        let Ti = 640, Ai = 65536;
        function Oi(e = {}) {
          var _a, _b, _c, _d;
          let t = 0, n = null, i = null, h = false, s = [];
          return { id: "body", require: ["pos", "area"], jumpForce: (_a = e.jumpForce) != null ? _a : Ti, gravityScale: (_b = e.gravityScale) != null ? _b : 1, isStatic: (_c = e.isStatic) != null ? _c : false, mass: (_d = e.mass) != null ? _d : 0, add() {
            s.push(this.onCollideUpdate((c, d) => {
              if (!c.is("body") || d.resolved || this.isStatic && c.isStatic)
                return;
              let p = !this.isStatic && c.isStatic ? d : d.reverse();
              p.source.trigger("beforePhysicsResolve", p), p.target.trigger("beforePhysicsResolve", p.reverse()), !d.resolved && (p.source.pos = p.source.pos.add(p.displacement), p.source.transform = yn(p.source), d.resolved = true, p.source.trigger("physicsResolve", p), p.target.trigger("physicsResolve", p.reverse()));
            })), s.push(this.onPhysicsResolve((c) => {
              g.gravity && (c.isBottom() && this.isFalling() ? (t = 0, n = c.target, i = c.target.pos, h ? h = false : this.trigger("ground", n)) : c.isTop() && this.isJumping() && (t = 0, this.trigger("headbutt", c.target)));
            }));
          }, update() {
            var _a2;
            if (!g.gravity || this.isStatic)
              return;
            if (h && (n = null, i = null, this.trigger("fallOff"), h = false), n)
              if (!this.isTouching(n) || !n.exists() || !n.is("body"))
                h = true;
              else {
                !n.pos.eq(i) && e.stickToPlatform !== false && this.moveBy(n.pos.sub(i)), i = n.pos;
                return;
              }
            let c = t;
            t += g.gravity * this.gravityScale * ee(), t = Math.min(t, (_a2 = e.maxVelocity) != null ? _a2 : Ai), c < 0 && t >= 0 && this.trigger("fall"), this.move(0, t);
          }, destroy() {
            s.forEach((c) => c());
          }, onPhysicsResolve(c) {
            return this.on("physicsResolve", c);
          }, onBeforePhysicsResolve(c) {
            return this.on("beforePhysicsResolve", c);
          }, curPlatform() {
            return n;
          }, isGrounded() {
            return n !== null;
          }, isFalling() {
            return t > 0;
          }, isJumping() {
            return t < 0;
          }, jump(c) {
            n = null, i = null, t = -c || -this.jumpForce;
          }, onGround(c) {
            return this.on("ground", c);
          }, onFall(c) {
            return this.on("fall", c);
          }, onFallOff(c) {
            return this.on("fallOff", c);
          }, onHeadbutt(c) {
            return this.on("headbutt", c);
          }, inspect() {
            return `${this.isGrounded() ? "grounded" : this.isJumping() ? "jumping" : "falling"}`;
          } };
        }
        __name(Oi, "Oi");
        a(Oi, "body");
        function Pi(e = 2) {
          let t = e, n = [];
          return { id: "doubleJump", require: ["body"], numJumps: e, add() {
            n.push(this.onGround(() => {
              t = this.numJumps;
            }));
          }, destroy() {
            n.forEach((i) => i());
          }, doubleJump(i) {
            t <= 0 || (t < this.numJumps && this.trigger("doubleJump"), t--, this.jump(i));
          }, onDoubleJump(i) {
            return this.on("doubleJump", i);
          }, inspect() {
            return `${t}`;
          } };
        }
        __name(Pi, "Pi");
        a(Pi, "doubleJump");
        function Ri(e, t = {}) {
          return { id: "shader", shader: e, uniform: t };
        }
        __name(Ri, "Ri");
        a(Ri, "shader");
        function Di() {
          return { id: "fixed", fixed: true };
        }
        __name(Di, "Di");
        a(Di, "fixed");
        function Rn() {
          return { id: "stay", stay: true };
        }
        __name(Rn, "Rn");
        a(Rn, "stay");
        function Fi(e) {
          if (e == null)
            throw new Error("health() requires the initial amount of hp");
          return { id: "health", hurt(t = 1) {
            this.setHP(e - t), this.trigger("hurt");
          }, heal(t = 1) {
            this.setHP(e + t), this.trigger("heal");
          }, hp() {
            return e;
          }, setHP(t) {
            e = t, e <= 0 && this.trigger("death");
          }, onHurt(t) {
            return this.on("hurt", t);
          }, onHeal(t) {
            return this.on("heal", t);
          }, onDeath(t) {
            return this.on("death", t);
          }, inspect() {
            return `${e}`;
          } };
        }
        __name(Fi, "Fi");
        a(Fi, "health");
        function Mi(e, t = {}) {
          var _a;
          if (e == null)
            throw new Error("lifespan() requires time");
          let n = 0, i = null, h = (_a = t.fade) != null ? _a : 0, s = Math.max(e - h, 0);
          return { id: "lifespan", update() {
            var _a2;
            n += ee(), n >= s && (i === null && (i = (_a2 = this.opacity) != null ? _a2 : 1), this.opacity = ht(n, s, e, i, 0)), n >= e && this.destroy();
          } };
        }
        __name(Mi, "Mi");
        a(Mi, "lifespan");
        function Li(e, t, n) {
          if (!e)
            throw new Error("state() requires an initial state");
          let i = {};
          function h(p) {
            i[p] || (i[p] = { enter: new ne(), end: new ne(), update: new ne(), draw: new ne() });
          }
          __name(h, "h");
          a(h, "initStateEvents");
          function s(p, w, v) {
            return h(w), i[w][p].add(v);
          }
          __name(s, "s");
          a(s, "on");
          function c(p, w, ...v) {
            h(w), i[w][p].trigger(...v);
          }
          __name(c, "c");
          a(c, "trigger");
          let d = false;
          return { id: "state", state: e, enterState(p, ...w) {
            if (d = true, t && !t.includes(p))
              throw new Error(`State not found: ${p}`);
            let v = this.state;
            if (n) {
              if (!(n == null ? void 0 : n[v]))
                return;
              let y = typeof n[v] == "string" ? [n[v]] : n[v];
              if (!y.includes(p))
                throw new Error(`Cannot transition state from "${v}" to "${p}". Available transitions: ${y.map((B) => `"${B}"`).join(", ")}`);
            }
            c("end", v, ...w), this.state = p, c("enter", p, ...w), c("enter", `${v} -> ${p}`, ...w);
          }, onStateTransition(p, w, v) {
            return s("enter", `${p} -> ${w}`, v);
          }, onStateEnter(p, w) {
            return s("enter", p, w);
          }, onStateUpdate(p, w) {
            return s("update", p, w);
          }, onStateDraw(p, w) {
            return s("draw", p, w);
          }, onStateEnd(p, w) {
            return s("end", p, w);
          }, update() {
            d || (c("enter", e), d = true), c("update", this.state);
          }, draw() {
            c("draw", this.state);
          }, inspect() {
            return this.state;
          } };
        }
        __name(Li, "Li");
        a(Li, "state");
        function Rt(e) {
          U.loaded ? e() : g.ev.on("load", e);
        }
        __name(Rt, "Rt");
        a(Rt, "onLoad");
        function Bi(e, t) {
          g.scenes[e] = t;
        }
        __name(Bi, "Bi");
        a(Bi, "scene");
        function Vi(e, ...t) {
          if (!g.scenes[e])
            throw new Error(`Scene not found: ${e}`);
          g.ev.onOnce("frameEnd", () => {
            g.ev = new le(), g.objEvents = new le(), g.root.get().forEach((n) => {
              n.stay || g.root.remove(n);
            }), g.root.clearEvents(), g.timers = new ce(), g.cam = { pos: null, scale: f(1), angle: 0, shake: 0, transform: new A() }, g.gravity = 0, g.scenes[e](...t), l.debug !== false && An(), l.burp && On();
          });
        }
        __name(Vi, "Vi");
        a(Vi, "go");
        function Gi(e, t) {
          try {
            return JSON.parse(window.localStorage[e]);
          } catch (e2) {
            return t ? (Dn(e, t), t) : null;
          }
        }
        __name(Gi, "Gi");
        a(Gi, "getData");
        function Dn(e, t) {
          window.localStorage[e] = JSON.stringify(t);
        }
        __name(Dn, "Dn");
        a(Dn, "setData");
        function Fn(e) {
          let t = e(Ve);
          for (let n in t)
            Ve[n] = t[n], l.global !== false && (window[n] = t[n]);
          return Ve;
        }
        __name(Fn, "Fn");
        a(Fn, "plug");
        function ct() {
          return f(_() / 2, L() / 2);
        }
        __name(ct, "ct");
        a(ct, "center");
        function Ii(e, t) {
          return { id: "grid", gridPos: t.clone(), setGridPos(...n) {
            let i = f(...n);
            this.gridPos = i.clone(), this.pos = f(this.gridPos.x * e.gridWidth(), this.gridPos.y * e.gridHeight());
          }, moveLeft() {
            this.setGridPos(this.gridPos.add(f(-1, 0)));
          }, moveRight() {
            this.setGridPos(this.gridPos.add(f(1, 0)));
          }, moveUp() {
            this.setGridPos(this.gridPos.add(f(0, -1)));
          }, moveDown() {
            this.setGridPos(this.gridPos.add(f(0, 1)));
          } };
        }
        __name(Ii, "Ii");
        a(Ii, "grid");
        function Ni(e, t) {
          var _a;
          if (!t.width || !t.height)
            throw new Error("Must provide level grid width & height.");
          let n = Ue([at((_a = t.pos) != null ? _a : f(0))]), i = 0, h = { id: "level", gridWidth() {
            return t.width;
          }, gridHeight() {
            return t.height;
          }, getPos(...s) {
            let c = f(...s);
            return f(c.x * t.width, c.y * t.height);
          }, spawn(s, ...c) {
            let d = f(...c), p = (() => {
              if (t[s]) {
                if (typeof t[s] != "function")
                  throw new Error("Level symbol def must be a function returning a component list");
                return t[s](d);
              } else if (t.any)
                return t.any(s, d);
            })();
            if (!p)
              return;
            let w = f(d.x * t.width, d.y * t.height);
            for (let v of p)
              if (v.id === "pos") {
                w.x += v.pos.x, w.y += v.pos.y;
                break;
              }
            return p.push(at(w)), p.push(Ii(this, d)), n.add(p);
          }, levelWidth() {
            return i * t.width;
          }, levelHeight() {
            return e.length * t.height;
          } };
          return n.use(h), e.forEach((s, c) => {
            let d = s.split("");
            i = Math.max(d.length, i), d.forEach((p, w) => {
              n.spawn(p, f(w, c));
            });
          }), n;
        }
        __name(Ni, "Ni");
        a(Ni, "addLevel");
        function ji(e) {
          let t = o.canvas.captureStream(e), n = T.ctx.createMediaStreamDestination();
          T.masterNode.connect(n);
          let i = new MediaRecorder(t), h = [];
          return i.ondataavailable = (s) => {
            s.data.size > 0 && h.push(s.data);
          }, i.onerror = () => {
            T.masterNode.disconnect(n), t.getTracks().forEach((s) => s.stop());
          }, i.start(), { resume() {
            i.resume();
          }, pause() {
            i.pause();
          }, stop() {
            return i.stop(), T.masterNode.disconnect(n), t.getTracks().forEach((s) => s.stop()), new Promise((s) => {
              i.onstop = () => {
                s(new Blob(h, { type: "video/mp4" }));
              };
            });
          }, download(s = "kaboom.mp4") {
            this.stop().then((c) => jt(s, c));
          } };
        }
        __name(ji, "ji");
        a(ji, "record");
        function _i() {
          return document.activeElement === o.canvas;
        }
        __name(_i, "_i");
        a(_i, "isFocused");
        function ki(e) {
          e.destroy();
        }
        __name(ki, "ki");
        a(ki, "destroy");
        let Ue = g.root.add.bind(g.root), zi = g.root.readd.bind(g.root), qi = g.root.removeAll.bind(g.root), Mn = g.root.get.bind(g.root), Ln = g.root.getAll.bind(g.root);
        function Bn(e = 2, t = 1) {
          let n = 0;
          return { id: "explode", require: ["scale"], update() {
            let i = Math.sin(n * e) * t;
            i < 0 && this.destroy(), this.scale = f(i), n += ee();
          } };
        }
        __name(Bn, "Bn");
        a(Bn, "explode");
        let Hi = Oe(null, rr), $i = Oe(null, ir);
        function Yi(e, t = {}) {
          var _a, _b;
          let n = Ue([at(e), Rn()]), i = (t.speed || 1) * 5, h = t.scale || 1;
          n.add([Pt($i), ut(0), Ot("center"), Bn(i, h), ...(_a = t.comps) != null ? _a : []]);
          let s = n.add([Pt(Hi), ut(0), Ot("center"), Pn(0.4 / i, () => s.use(Bn(i, h))), ...(_b = t.comps) != null ? _b : []]);
          return s.onDestroy(() => n.destroy()), n;
        }
        __name(Yi, "Yi");
        a(Yi, "addKaboom");
        function Vn() {
          g.timers.forEach((e, t) => {
            e.time -= ee(), e.time <= 0 && (e.action(), g.timers.delete(t));
          }), g.root.update();
        }
        __name(Vn, "Vn");
        a(Vn, "updateFrame");
        let Xi = 64;
        class lt {
          constructor(t, n, i, h = false) {
            __publicField(this, "source");
            __publicField(this, "target");
            __publicField(this, "displacement");
            __publicField(this, "resolved", false);
            this.source = t, this.target = n, this.displacement = i, this.resolved = h;
          }
          reverse() {
            return new lt(this.target, this.source, this.displacement.scale(-1), this.resolved);
          }
          isLeft() {
            return this.displacement.x > 0;
          }
          isRight() {
            return this.displacement.x < 0;
          }
          isTop() {
            return this.displacement.y > 0;
          }
          isBottom() {
            return this.displacement.y < 0;
          }
        }
        __name(lt, "lt");
        a(lt, "Collision");
        function Ki() {
          let e = {}, t = l.hashGridSize || Xi, n = new A(), i = [];
          function h(s) {
            if (i.push(n), s.pos && (n = n.translate(s.pos)), s.scale && (n = n.scale(s.scale)), s.angle && (n = n.rotateZ(s.angle)), s.transform = n.clone(), s.c("area") && !s.paused) {
              let c = s, p = c.worldArea().bbox(), w = Math.floor(p.pos.x / t), v = Math.floor(p.pos.y / t), y = Math.ceil((p.pos.x + p.width) / t), B = Math.ceil((p.pos.y + p.height) / t), P = /* @__PURE__ */ new Set();
              for (let z2 = w; z2 <= y; z2++)
                for (let q = v; q <= B; q++)
                  if (!e[z2])
                    e[z2] = {}, e[z2][q] = [c];
                  else if (!e[z2][q])
                    e[z2][q] = [c];
                  else {
                    let xe = e[z2][q];
                    for (let J of xe) {
                      if (!J.exists() || P.has(J.id))
                        continue;
                      for (let S of c.collisionIgnore)
                        J.is(S);
                      for (let S of J.collisionIgnore)
                        c.is(S);
                      let k = c.checkCollision(J);
                      if (k && !k.isZero()) {
                        let S = new lt(c, J, k);
                        c.trigger("collideUpdate", J, S);
                        let N = S.reverse();
                        N.resolved = S.resolved, J.trigger("collideUpdate", c, N);
                      }
                      P.add(J.id);
                    }
                    xe.push(c);
                  }
            }
            s.get().forEach(h), n = i.pop();
          }
          __name(h, "h");
          a(h, "checkObj"), h(g.root);
        }
        __name(Ki, "Ki");
        a(Ki, "checkFrame");
        function Ji() {
          var _a;
          let e = g.cam, t = D.fromAngle(Qe(0, 360)).scale(e.shake);
          e.shake = We(e.shake, 0, 5 * ee()), e.transform = new A().translate(ct()).scale(e.scale).rotateZ(e.angle).translate(((_a = e.pos) != null ? _a : ct()).scale(-1).add(t)), g.root.draw(), fe();
        }
        __name(Ji, "Ji");
        a(Ji, "drawFrame");
        function Zi() {
          let e = V();
          ae(() => {
            let t = _() / 2, n = 24, i = f(_() / 2, L() / 2).sub(f(t / 2, n / 2));
            K({ pos: f(0), width: _(), height: L(), color: x(0, 0, 0) }), K({ pos: i, width: t, height: n, fill: false, outline: { width: 4 } }), K({ pos: i, width: t * e, height: n });
          }), g.ev.trigger("loading", e);
        }
        __name(Zi, "Zi");
        a(Zi, "drawLoadScreen");
        function Gn(e, t) {
          ae(() => {
            let n = f(8);
            W(), G(e);
            let i = ve({ text: t, font: mt, size: 16, pos: n, color: x(255, 255, 255), fixed: true }), h = i.width + n.x * 2, s = i.height + n.x * 2;
            e.x + h >= _() && G(f(-h, 0)), e.y + s >= L() && G(f(0, -s)), K({ width: h, height: s, color: x(0, 0, 0), radius: 4, opacity: 0.8, fixed: true }), ye(i), X();
          });
        }
        __name(Gn, "Gn");
        a(Gn, "drawInspectText");
        function Wi() {
          if (M.inspect) {
            let e = null;
            for (let t of Ln())
              if (t.c("area") && t.isHovering()) {
                e = t;
                break;
              }
            if (g.root.drawInspect(), e) {
              let t = [], n = e.inspect();
              for (let i in n)
                n[i] ? t.push(`${i}: ${n[i]}`) : t.push(`${i}`);
              Gn(Nr(Q()), t.join(`
`));
            }
            Gn(f(8), `FPS: ${M.fps()}`);
          }
          M.paused && ae(() => {
            W(), G(_(), 0), G(-8, 8);
            let e = 32;
            K({ width: e, height: e, anchor: "topright", color: x(0, 0, 0), opacity: 0.8, radius: 4, fixed: true });
            for (let t = 1; t <= 2; t++)
              K({ width: 4, height: e * 0.6, anchor: "center", pos: f(-e / 3 * t, e * 0.5), color: x(255, 255, 255), radius: 2, fixed: true });
            X();
          }), M.timeScale !== 1 && ae(() => {
            W(), G(_(), L()), G(-8, -8);
            let e = 8, t = ve({ text: M.timeScale.toFixed(1), font: mt, size: 16, color: x(255, 255, 255), pos: f(-e), anchor: "botright", fixed: true });
            K({ width: t.width + e * 2 + e * 4, height: t.height + e * 2, anchor: "botright", color: x(0, 0, 0), opacity: 0.8, radius: 4, fixed: true });
            for (let n = 0; n < 2; n++) {
              let i = M.timeScale < 1;
              rn({ p1: f(-t.width - e * (i ? 2 : 3.5), -e), p2: f(-t.width - e * (i ? 2 : 3.5), -e - t.height), p3: f(-t.width - e * (i ? 3.5 : 2), -e - t.height / 2), pos: f(-n * e * 1 + (i ? -e * 0.5 : 0), 0), color: x(255, 255, 255), fixed: true });
            }
            ye(t), X();
          }), M.curRecording && ae(() => {
            W(), G(0, L()), G(24, -24), De({ radius: 12, color: x(255, 0, 0), opacity: Vt(0, 1, St() * 4), fixed: true }), X();
          }), M.showLog && g.logs.length > 0 && ae(() => {
            W(), G(0, L()), G(8, -8);
            let e = 8, t = ve({ text: g.logs.join(`
`), font: mt, pos: f(e, -e), anchor: "botleft", size: 16, width: _() * 0.6, lineSpacing: e / 2, fixed: true, styles: { time: { color: x(127, 127, 127) }, info: { color: x(255, 255, 255) }, error: { color: x(255, 0, 127) } } });
            K({ width: t.width + e * 2, height: t.height + e * 2, anchor: "botleft", color: x(0, 0, 0), radius: 4, opacity: 0.8, fixed: true }), ye(t), X();
          });
        }
        __name(Wi, "Wi");
        a(Wi, "drawDebug");
        function Qi() {
          let e = Q(), t = a((i, h, s) => {
            De({ radius: 80 / 2, pos: i, outline: { width: 4, color: x(0, 0, 0) }, opacity: 0.5 }), s && rt({ text: s, pos: i, color: x(0, 0, 0), size: 40, anchor: "center", opacity: 0.5 }), Me("left") && Kn(new pe(i, 80 / 2), e) && g.ev.onOnce("frameEnd", () => {
              o.virtualButtonStates[h] = "pressed", o.keyStates[h] = "pressed";
            }), Ke("left") && g.ev.onOnce("frameEnd", () => {
              o.virtualButtonStates[h] = "released", o.keyStates[h] = "released";
            });
          }, "drawCircleButton"), n = a((i, h, s) => {
            K({ width: 64, height: 64, pos: i, outline: { width: 4, color: x(0, 0, 0) }, radius: 4, anchor: "center", opacity: 0.5 }), s && rt({ text: s, pos: i, color: x(0, 0, 0), size: 40, anchor: "center", opacity: 0.5 }), Me("left") && ze(new I(i.add(-64 / 2, -64 / 2), 64, 64), e) && g.ev.onOnce("frameEnd", () => {
              o.virtualButtonStates[h] = "pressed", o.keyStates[h] = "pressed";
            }), Ke("left") && g.ev.onOnce("frameEnd", () => {
              o.virtualButtonStates[h] = "released", o.keyStates[h] = "released";
            });
          }, "drawSquareButton");
          ae(() => {
            t(f(_() - 80, L() - 160), "a"), t(f(_() - 160, L() - 80), "b"), n(f(60, L() - 124), "left"), n(f(188, L() - 124), "right"), n(f(124, L() - 188), "up"), n(f(124, L() - 60), "down");
          });
        }
        __name(Qi, "Qi");
        a(Qi, "drawVirtualControls"), l.debug !== false && An(), l.burp && On();
        function es(e) {
          g.ev.on("loading", e);
        }
        __name(es, "es");
        a(es, "onLoadUpdate");
        function ts(e) {
          g.ev.on("resize", e);
        }
        __name(ts, "ts");
        a(ts, "onResize");
        function ns(e) {
          g.ev.on("error", e);
        }
        __name(ns, "ns");
        a(ns, "onError");
        function Dt(e) {
          In(() => {
            ae(() => {
              let i = _(), h = L(), s = { size: 36, width: i - 32 * 2, letterSpacing: 4, lineSpacing: 4, font: mt, fixed: true };
              K({ width: i, height: h, color: x(0, 0, 255), fixed: true });
              let c = ve(__spreadProps(__spreadValues({}, s), { text: e.name, pos: f(32), color: x(255, 128, 0), fixed: true }));
              ye(c), rt(__spreadProps(__spreadValues({}, s), { text: e.message, pos: f(32, 32 + c.height + 16), fixed: true })), X(), g.ev.trigger("error", e);
            });
          });
        }
        __name(Dt, "Dt");
        a(Dt, "handleErr");
        function rs() {
          for (let e in o.keyStates)
            o.keyStates[e] = Ht(o.keyStates[e]);
          for (let e in o.mouseStates)
            o.mouseStates[e] = Ht(o.mouseStates[e]);
          for (let e in o.virtualButtonStates)
            o.virtualButtonStates[e] = Ht(o.virtualButtonStates[e]);
          o.charInputted = [], o.isMouseMoved = false, o.isKeyPressed = false, o.isKeyPressedRepeat = false, o.isKeyReleased = false;
        }
        __name(rs, "rs");
        a(rs, "resetInputState");
        function In(e) {
          o.loopID !== null && cancelAnimationFrame(o.loopID);
          let t = a((n) => {
            if (o.stopped)
              return;
            if (document.visibilityState !== "visible") {
              o.loopID = requestAnimationFrame(t);
              return;
            }
            let i = n / 1e3, h = i - o.realTime;
            o.realTime = i, o.skipTime || (o.dt = h, o.time += ee(), o.fpsCounter.tick(o.dt)), o.skipTime = false, o.numFrames++, Ar(), e(), Or(), rs(), g.ev.trigger("frameEnd"), o.loopID = requestAnimationFrame(t);
          }, "frame");
          t(0);
        }
        __name(In, "In");
        a(In, "run");
        function is() {
          g.ev.onOnce("frameEnd", () => {
            o.stopped = true, u.clear(u.COLOR_BUFFER_BIT | u.DEPTH_BUFFER_BIT | u.STENCIL_BUFFER_BIT);
            let e = u.getParameter(u.MAX_TEXTURE_IMAGE_UNITS);
            for (let t = 0; t < e; t++)
              u.activeTexture(u.TEXTURE0 + t), u.bindTexture(u.TEXTURE_2D, null), u.bindTexture(u.TEXTURE_CUBE_MAP, null);
            u.bindBuffer(u.ARRAY_BUFFER, null), u.bindBuffer(u.ELEMENT_ARRAY_BUFFER, null), u.bindRenderbuffer(u.RENDERBUFFER, null), u.bindFramebuffer(u.FRAMEBUFFER, null), r.forEach((t) => t()), u.deleteBuffer(m.vbuf), u.deleteBuffer(m.ibuf);
            for (let t in $)
              o.canvas.removeEventListener(t, $[t]);
            for (let t in Xe)
              document.removeEventListener(t, Xe[t]);
            for (let t in Fe)
              window.removeEventListener(t, Fe[t]);
          });
        }
        __name(is, "is");
        a(is, "quit"), Te("happy", tr, 28, 36), In(() => {
          U.loaded || V() === 1 && (U.loaded = true, g.ev.trigger("load")), !U.loaded && l.loadingScreen !== false ? Zi() : (g.ev.trigger("input"), M.paused || Vn(), Ki(), Ji(), l.debug !== false && Wi(), l.virtualControls && bn() && Qi());
        });
        let Ve = { VERSION: ys, loadRoot: Y, loadProgress: V, loadSprite: Oe, loadSpriteAtlas: Yt, loadSound: yr, loadBitmapFont: Te, loadFont: wt, loadShader: vr, loadAseprite: br, loadPedit: wr, loadBean: Ur, load: de, getSprite: Xt, getSound: Kt, getFont: xr, getBitmapFont: Jt, getShader: Zt, Asset: O, SpriteData: C, SoundData: R, width: _, height: L, center: ct, dt: ee, time: St, screenshot: _r, record: ji, isFocused: _i, setCursor: wn, setFullscreen: kr, isFullscreen: Ct, isTouchScreen: bn, onLoad: Rt, onLoadUpdate: es, onResize: ts, onError: ns, camPos: zr, camScale: qr, camRot: Hr, shake: $r, toScreen: Tt, toWorld: vn, gravity: di, add: Ue, make: At, destroy: ki, destroyAll: qi, get: Mn, getAll: Ln, readd: zi, pos: at, scale: ut, rotate: fi, color: mi, opacity: pi, anchor: Ot, area: yi, sprite: Pt, text: Ui, rect: xi, circle: Si, uvquad: Ei, outline: Ci, body: Oi, doubleJump: Pi, shader: Ri, timer: Pn, fixed: Di, stay: Rn, health: Fi, lifespan: Mi, z: gi, move: bi, outview: vi, follow: wi, state: Li, on: Le, onUpdate: Yr, onDraw: Xr, onAdd: Un, onDestroy: Kr, onCollide: Jr, onClick: Zr, onHover: Wr, onHoverUpdate: Qr, onHoverEnd: ei, onKeyDown: En, onKeyPress: ue, onKeyPressRepeat: Sn, onKeyRelease: Cn, onMouseDown: ni, onMousePress: Tn, onMouseRelease: ri, onMouseMove: ii, onCharInput: si, onTouchStart: oi, onTouchMove: ai, onTouchEnd: ui, onVirtualButtonPress: ci, onVirtualButtonDown: li, onVirtualButtonRelease: hi, mousePos: Q, mouseDeltaPos: ln, isKeyDown: fn, isKeyPressed: st, isKeyPressedRepeat: dn, isKeyReleased: Et, isMouseDown: xt, isMousePressed: Me, isMouseReleased: Ke, isMouseMoved: hn, isVirtualButtonPressed: mn, isVirtualButtonDown: pn, isVirtualButtonReleased: gn, loop: ti, wait: xn, play: He, volume: Cr, burp: en, audioCtx: T.ctx, Timer: he, Line: ie, Rect: I, Circle: pe, Polygon: oe, Vec2: D, Color: E, Mat4: A, Quad: j, RNG: _e, rand: Qe, randi: Gt, randSeed: qn, vec2: f, rgb: x, hsl2rgb: kn, quad: zn, choose: $n, chance: Hn, lerp: We, map: ht, mapc: _n, wave: Vt, deg2rad: me, rad2deg: Bt, testLineLine: Ne, testRectRect: Yn, testRectLine: Xn, testRectPoint: ze, drawSprite: tn, drawText: rt, formatText: ve, drawRect: K, drawLine: Ye, drawLines: nn, drawTriangle: rn, drawCircle: De, drawEllipse: sn, drawUVQuad: Re, drawPolygon: be, drawFormattedText: ye, drawMasked: Br, drawSubtracted: Vr, pushTransform: W, popTransform: X, pushTranslate: G, pushScale: Pe, pushRotate: Mr, pushRotateX: Dr, pushRotateY: Fr, pushRotateZ: we, pushMatrix: Rr, debug: M, scene: Bi, go: Vi, addLevel: Ni, getData: Gi, setData: Dn, download: dt, downloadJSON: Qn, downloadText: Nt, downloadBlob: jt, plug: Fn, ASCII_CHARS: ar, canvas: o.canvas, addKaboom: Yi, LEFT: D.LEFT, RIGHT: D.RIGHT, UP: D.UP, DOWN: D.DOWN, RED: E.RED, GREEN: E.GREEN, BLUE: E.BLUE, YELLOW: E.YELLOW, MAGENTA: E.MAGENTA, CYAN: E.CYAN, WHITE: E.WHITE, BLACK: E.BLACK, quit: is };
        if (l.plugins && l.plugins.forEach(Fn), l.global !== false)
          for (let e in Ve)
            window[e] = Ve[e];
        return Ve;
      }, "default");
    }
  });

  // code/main.js
  var require_main = __commonJS({
    "code/main.js"(exports) {
      init_kaboom();
      var cv = document.getElementById("cv");
      ao({
        width: 1200,
        height: 900,
        stretch: true,
        letterbox: true,
        background: [50, 50, 50],
        canvas: cv
      });
      cv.focus();
      var loadAllSprites = /* @__PURE__ */ __name(() => {
        loadSprite("otter", "sprites/otter.png", {
          sliceX: 6,
          sliceY: 6,
          anims: {
            stand1: { from: 0, to: 3 },
            stand2: { from: 4, to: 15 },
            jump: { from: 16, to: 19 },
            land: { from: 20, to: 22 },
            idle: { from: 23, to: 23 },
            run: { from: 23, to: 26 },
            sleep: { from: 27, to: 32 },
            spin: { from: 33, to: 35 }
          }
        });
        loadSprite("fox", "sprites/fox.png", {
          sliceX: 14,
          sliceY: 7,
          anims: {
            stand1: { from: 0, to: 4 },
            stand2: { from: 14, to: 27 },
            walk: { from: 28, to: 35 },
            attack: { from: 42, to: 52 },
            hurt: { from: 56, to: 60 }
          }
        });
        loadSprite("eagle", "sprites/eagle.png", {
          sliceX: 5,
          sliceY: 5,
          anims: {
            fly: { from: 0, to: 7 },
            idle: { from: 3, to: 3 },
            attack1: { from: 0, to: 0 },
            attack2: { from: 8, to: 14 },
            attack2flip: { from: 15, to: 21 }
          }
        });
        loadSprite("owl", "sprites/owl.png", {
          sliceX: 2,
          sliceY: 2,
          anims: {
            fly: { from: 0, to: 3 }
          }
        });
        ["top", "bot", "left", "right", "topbot", "rightleft", "topbotrightleft", "topleft", "topright", "botleft", "botright", "toprightleft", "topbotright", "topbotleft", "botrightleft", ""].forEach((el) => {
          loadSprite("grass" + el, `sprites/blocks/grass${el}.png`);
        });
        ["topleft", "topright", "botleft", "botright"].forEach((el) => {
          loadSprite("hill" + el, `sprites/blocks/hill${el}.png`);
        });
        ["Placa", "Fox", "Eagle", "BlockedExit", "Dvd", "Owl", "Otter"].forEach((el) => {
          loadSprite("icon" + el, `sprites/sayIcon/icon${el}.png`);
        });
        loadFont("oswald", "sprites/Oswald-SemiBold.ttf");
        loadFont("open sans", "sprites/OpenSans_Condensed-Bold.ttf");
        ["OOOGGames", "spickey", "waterfall", "placa", "exit", "forest", "mountain", "owlStanding", "blockedExit", "flower", "cave", "fim"].forEach((el) => loadSprite(el, `sprites/${el}.png`));
      }, "loadAllSprites");
      loadAllSprites();
      var mapas = [
        [
          "                                       ",
          "                                       ",
          "                                       ",
          "                                       ",
          "                                       ",
          "          bbbbbb                       ",
          "         bbbbbbb                       ",
          "  p     bbbbbbbbb            p      e  ",
          " bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb ",
          "                                       "
        ],
        [
          "                                       ",
          "                                       ",
          "                         bb            ",
          "                         bb            ",
          "                         bb            ",
          "                         bb            ",
          "                                       ",
          "                                    e  ",
          " bbbbbbbbb   bbb   bbbbbb     bbbbbbbb ",
          "                                       "
        ],
        [
          "                                                                                                  ",
          "                                                                                                  ",
          " bbb                      bbbb                                                                    ",
          "              bbb                     bbb                                                         ",
          "                                                 bbb                                              ",
          "                                                              bbbbbbbbbb                          ",
          "      bbb                                                                           p   E   e     ",
          "                                                                                   bbbbbbbbbbb    ",
          "                                                                                   bbbbbbbbbbb    ",
          "                                                                                                  "
        ],
        [],
        [
          "                                ",
          "                                ",
          "                                ",
          "                       a    e   ",
          "                 bbbbbbbbbbbbb  ",
          "               bbbbbbbbbbbbbbb  ",
          "             bbbbbbbbbbbbbbbbb  ",
          "  a        bbbbbbbbbbbbbbbbbbbb ",
          " bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb ",
          "                             "
        ],
        [
          "                             ",
          "                             ",
          "                             ",
          "                             ",
          "                             ",
          "                             ",
          "                             ",
          "  p   ff   ff  a  ff     e   ",
          " bbbbbbbbbbbbbbbbbbbbbbbbbbb ",
          "                             "
        ],
        [
          "                             ",
          "                             ",
          "                             ",
          "                             ",
          "                             ",
          "                       f     ",
          "                a    bbb     ",
          "      ffffbfffffbfffbbbb e   ",
          " bbbbbbbbbbbbbbbbbbbbbbbbbbb ",
          "                             "
        ],
        [
          "                                                    ",
          "    fffffff                                         ",
          "     f                                              ",
          " b   f                                              ",
          " f   f                                              ",
          " f   f                                              ",
          " f   f                                              ",
          "     f                                              ",
          "     f                                              ",
          "     f                                              ",
          "     f                                              ",
          "     f                                              ",
          "     f                                              ",
          "     f                                              ",
          "     f                     a   e                    ",
          "     f                  bbbbbbbbbbb                 ",
          "     f                                              ",
          "     f                                 f            ",
          "     f                       bbbb    bbb            ",
          "     f                                              ",
          "     f                   f                          ",
          "     f                   bbb                        ",
          "                                                    ",
          "                               bbb                  ",
          "                                                    ",
          "                                     bbb            ",
          "                              f     bbbb            ",
          "                             bbb                    ",
          "                bbb      b                          ",
          "             f       b                           p  ",
          "           bbb                           bbbbbbbbbb ",
          " bbbbb                                              ",
          "                                                    "
        ],
        [],
        [
          "                             ",
          "                    f        ",
          "                    b        ",
          "                    f        ",
          "                    b        ",
          "               o    f        ",
          "             bbbb   b        ",
          "         bffffbbb            ",
          "  o   ffffbbbbffb    p   e   ",
          " bbbbbbbbbbbbbbbbbbbbbbbbbbb ",
          "                             "
        ],
        [
          "                             ",
          "                             ",
          "                             ",
          "                             ",
          "                             ",
          "                             ",
          "                             ",
          "  o                      e   ",
          " bbbbbbbbbbbbbbbbbbbbbbbbbbb ",
          "                             "
        ],
        [],
        [
          "                             ",
          "                             ",
          "                             ",
          "                             ",
          "                             ",
          "                             ",
          "                             ",
          "           bffffbffffb       ",
          "  o   ffffbbbbbbbbbbbb   e   ",
          " bbbbbbbbbbbbbbbbbbbbbbbbbbb ",
          "                             "
        ],
        [
          "                                                 ",
          "                                                 ",
          "                                                 ",
          "                                                 ",
          "                                                 ",
          "                                                 ",
          "                                                 ",
          "  o                                          e   ",
          " bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb ",
          "                                                 "
        ],
        []
      ];
      var lab = {
        "0": [0, 2, 4],
        "1": [1, 4, 5],
        "2": [2, 0, 3],
        "3": [3, 2, 12, 7],
        "4": [4, 1, 5, 0],
        "5": [5, 4, 1, 6],
        "6": [6, 5],
        "7": [7, 11, 14, 3],
        "8": [8, 12],
        "9": [9, 12],
        ")": [10, 11, 15],
        "!": [11, 7, 10],
        "@": [12, 8, 3, 9],
        "#": [13, 14],
        "$": [14, 13, 7],
        "%": [15, 16, 10],
        "\xA8": [16]
      };
      function fadeIn(obj, time, stopOnPress = true) {
        return __async(this, null, function* () {
          obj.use(opacity(0));
          let op = 0;
          let stop = false;
          let stopEvent = onKeyPress(() => stop = stopOnPress);
          for (let i = 0; i < 100; i++) {
            if (stop)
              break;
            obj.use(opacity(op += 0.01));
            yield wait(time / 100);
          }
          obj.use(opacity(1));
          stopEvent();
          return;
        });
      }
      __name(fadeIn, "fadeIn");
      function fadeOut(obj, time, stopOnPress = true) {
        return __async(this, null, function* () {
          obj.use(opacity(1));
          let op = 1;
          let stop = false;
          let stopEvent = onKeyPress(() => stop = stopOnPress);
          for (let i = 0; i < 100; i++) {
            if (stop)
              break;
            obj.use(opacity(op -= 0.01));
            yield wait(time / 100);
          }
          obj.use(opacity(0));
          stopEvent();
          return;
        });
      }
      __name(fadeOut, "fadeOut");
      scene("lab", (room) => __async(exports, null, function* () {
        let gamePaused = false;
        if (room == 16)
          go("bossfight", "fox");
        add([
          sprite("cave"),
          pos(0, 0),
          fixed(),
          scale(1.2),
          z(-999)
        ]);
        function say(txt, icone) {
          return __async(this, null, function* () {
            gamePaused = true;
            yield wait(0.1);
            add([
              rect(width() - 100, 300),
              pos(width() / 2, height() - 50),
              color(BLACK),
              anchor("bot"),
              fixed(),
              outline(10, WHITE),
              "saying"
            ]);
            add([
              sprite(icone),
              pos(100 + 100, height() - 100),
              anchor("bot"),
              fixed(),
              "saying"
            ]);
            add([
              text(txt, { width: width() - 300, size: 24, font: "oswald", align: "center" }),
              pos(width() / 2 + 100, height() - 300),
              color(WHITE),
              anchor("top"),
              fixed(),
              "saying"
            ]);
            let stop = false;
            let stopEvent = onKeyPress("z", () => stop = true);
            while (1) {
              if (stop)
                break;
              yield wait(3 / 100);
            }
            stopEvent();
            destroyAll("saying");
            gamePaused = false;
            return;
          });
        }
        __name(say, "say");
        function loadMap(mapa, posX, posY, size = 64) {
          maxHeight = (mapa.length + 8) * size + posY;
          for (let y = 0; y < mapa.length; y++) {
            for (let x2 = 0; x2 < mapa[y].length; x2++) {
              let spriteName = "";
              let escala = 0.5;
              if (mapa[y][x2] == "p") {
                spriteName = "placa";
                escala = 5;
              } else if (mapa[y][x2] == "b") {
                spriteName += "grass";
                if (mapa[y - 1][x2] != "b" && mapa[y - 1][x2] != "h")
                  spriteName += "top";
                if (mapa[y + 1][x2] != "b" && mapa[y + 1][x2] != "h")
                  spriteName += "bot";
                if (mapa[y][x2 + 1] != "b" && mapa[y][x2 + 1] != "h")
                  spriteName += "right";
                if (mapa[y][x2 - 1] != "b" && mapa[y][x2 - 1] != "h")
                  spriteName += "left";
              } else if (mapa[y][x2] == " ")
                continue;
              else {
                spriteName = "exit";
                escala = 8;
              }
              let obj = add([
                sprite(spriteName),
                pos(posX + size * x2, posY + size * y),
                anchor("bot"),
                scale(escala, escala)
              ]);
              if (spriteName.startsWith("grass") && spriteName != "grass") {
                obj.use(area());
                obj.use(body({ isStatic: true }));
              }
              if (spriteName == "placa") {
                console.log(obj.pos);
                obj.use(area());
                obj.use("interactiblePressZ");
                obj.actionPressZ = say;
                obj.argsPressZ = ["Sala " + room, "iconPlaca"];
              }
              if (spriteName == "exit") {
                obj.use(area());
                obj.use("interactiblePressZ");
                obj.actionPressZ = go;
                obj.argsPressZ = ["lab", lab[mapa[y][x2]][0]];
              }
            }
          }
        }
        __name(loadMap, "loadMap");
        let m = [
          "                          ",
          "                          ",
          "                          ",
          "                          ",
          "                          ",
          "                          ",
          "                          "
        ];
        let char = Object.keys(lab)[room];
        let aux = "   p     ";
        if (lab[char].length > 1)
          aux += Object.keys(lab)[lab[char][1]];
        else
          aux += " ";
        aux += "     ";
        if (lab[char].length > 2)
          aux += Object.keys(lab)[lab[char][2]];
        else
          aux += " ";
        aux += "     ";
        if (lab[char].length > 3)
          aux += Object.keys(lab)[lab[char][3]];
        else
          aux += " ";
        aux += "     ";
        m.push(aux);
        m.push(" bbbbbbbbbbbbbbbbbbbbbbbb ");
        m.push("                          ");
        console.log(aux);
        loadMap(m, 0, 0);
        gravity(2e3);
        camPos({ x: 0, y: 0 });
        let player = add([
          sprite("otter"),
          pos(64, 0),
          scale(0.2),
          area({ shape: new Polygon([vec2(-300, 25), vec2(300, 25), vec2(300, 180), vec2(-300, 180)]) }),
          body(),
          anchor("center"),
          {
            canDoubleJump: false,
            wasGroundedLastFrame: true,
            anim: "idle",
            atking: false
          }
        ]);
        onUpdate(() => {
          if (player.pos.y > maxHeight)
            go("game", 11);
        });
        let collidingInteractible;
        player.onCollide("interactibleOnCollide", (i) => {
          i.action(...i.args);
        });
        player.onCollide("interactiblePressZ", (i) => {
          collidingInteractible = i;
          add([
            text("Aperte Z", { size: 20, font: "oswald" }),
            pos(i.pos.x, i.pos.y + 32),
            anchor("center"),
            "temporario"
          ]);
        });
        onUpdate(() => {
          if (collidingInteractible) {
            if (!player.isColliding(collidingInteractible))
              destroyAll("temporario");
          }
        });
        onKeyPress("z", () => __async(exports, null, function* () {
          if (!gamePaused) {
            if (collidingInteractible) {
              if (player.isColliding(collidingInteractible))
                collidingInteractible.actionPressZ(...collidingInteractible.argsPressZ);
            }
          }
        }));
        onUpdate(() => {
          camPos(player.pos.x + 300, player.pos.y - 200);
        });
        player.play("idle");
        player.anim = "idle";
        let spd = 10;
        player.onAnimEnd(() => {
          player.play("idle");
          player.anim = "idle";
        });
        let playerLastAnim = "jump";
        onUpdate(() => __async(exports, null, function* () {
          playerLastAnim = player.anim;
          if (player.frame == 22 || player.frame == 26 || player.frame == 35) {
            if (player.frame == 35)
              player.atking = false;
            player.play("idle");
            player.anim = "idle";
          }
          if (!player.isGrounded()) {
            player.wasGroundedLastFrame = false;
            if (player.anim == "jump" && player.frame == 19) {
              player.play("jump");
              player.anim = "jump";
            }
          } else if (!player.wasGroundedLastFrame) {
            player.play("land", { speed: 24 });
            player.anim = "land";
            player.wasGroundedLastFrame = true;
          } else if (isKeyPressed("space")) {
            console.log(!gamePaused);
            if (!player.atkCd && !gamePaused) {
              player.atkCd = 1;
              player.atking = true;
              yield player.play("spin");
              player.atking = false;
              wait(0.5).then(() => player.atkCd = 0);
            }
          }
          if (!gamePaused && player.anim == "idle" && (isKeyDown("a") || isKeyDown("d") || isKeyDown("left") || isKeyDown("right"))) {
            player.play("run", { speed: 12 });
            player.anim = "run";
          }
          if ((isKeyPressed("w") || isKeyPressed("up")) && !player.atking && !gamePaused) {
            if (player.isGrounded()) {
              player.jump(1e3);
              player.play("jump", { speed: 24 });
              player.anim = "jump";
            }
          }
          if ((isKeyDown("a") || isKeyDown("left")) && !player.atking && !gamePaused) {
            player.pos.x -= spd;
            player.flipX(1);
          }
          if ((isKeyDown("d") || isKeyDown("right")) && !player.atking && !gamePaused) {
            player.pos.x += spd;
            player.flipX(0);
          }
        }));
      }));
      scene("cutscene", (mapaId) => __async(exports, null, function* () {
        function say(txt, icone) {
          return __async(this, null, function* () {
            yield wait(0.1);
            add([
              rect(width() - 100, 300),
              pos(width() / 2, height() - 50),
              color(BLACK),
              anchor("bot"),
              fixed(),
              outline(10, WHITE),
              "saying"
            ]);
            add([
              sprite(icone),
              pos(100 + 100, height() - 100),
              anchor("bot"),
              fixed(),
              "saying"
            ]);
            add([
              text(txt, { width: width() - 300, size: 24, font: "oswald", align: "center" }),
              pos(width() / 2 + 100, height() - 300),
              color(WHITE),
              anchor("top"),
              fixed(),
              "saying"
            ]);
            let stop = false;
            let stopEvent = onKeyPress("z", () => stop = true);
            while (1) {
              if (stop)
                break;
              yield wait(3 / 100);
            }
            stopEvent();
            destroyAll("saying");
            return;
          });
        }
        __name(say, "say");
        function loadMap(mapa, posX, posY, size = 64) {
          maxHeight = (mapa.length + 8) * size + posY;
          for (let y = 0; y < mapa.length; y++) {
            for (let x2 = 0; x2 < mapa[y].length; x2++) {
              let spriteName = "";
              let escala = 0.5;
              if (mapa[y][x2] == "p") {
                spriteName = "placa";
                escala = 5;
              }
              if (mapa[y][x2] == "e") {
                spriteName = "exit";
                escala = 8;
              }
              if (mapa[y][x2] == "b") {
                spriteName += "grass";
                if (mapa[y - 1][x2] != "b" && mapa[y - 1][x2] != "h")
                  spriteName += "top";
                if (mapa[y + 1][x2] != "b" && mapa[y + 1][x2] != "h")
                  spriteName += "bot";
                if (mapa[y][x2 + 1] != "b" && mapa[y][x2 + 1] != "h")
                  spriteName += "right";
                if (mapa[y][x2 - 1] != "b" && mapa[y][x2 - 1] != "h")
                  spriteName += "left";
              }
              if (mapa[y][x2] == "h") {
                spriteName += "hill";
                if (mapa[y - 1][x2] != "b" && mapa[y - 1][x2] != "h")
                  spriteName += "top";
                if (mapa[y + 1][x2] != "b" && mapa[y + 1][x2] != "h")
                  spriteName += "bot";
                if (mapa[y][x2 + 1] != "b" && mapa[y][x2 + 1] != "h")
                  spriteName += "right";
                if (mapa[y][x2 - 1] != "b" && mapa[y][x2 - 1] != "h")
                  spriteName += "left";
              }
              if (spriteName == "")
                continue;
              let obj = add([
                sprite(spriteName),
                pos(posX + size * x2, posY + size * y),
                anchor("center"),
                scale(escala, escala)
              ]);
              if (spriteName.startsWith("grass") && spriteName != "grass") {
                obj.use(area());
                obj.use(body({ isStatic: true }));
              }
            }
          }
        }
        __name(loadMap, "loadMap");
        if (mapaId == 3) {
          gravity(2e3);
          add([
            sprite("forest"),
            pos(0, 0),
            fixed(),
            scale(1.2),
            z(-999)
          ]);
          yield say("Hm.. parece que um certo algu\xE9m est\xE1 perdido...", "iconFox");
          loadMap(["                     ", " bbbbbbbbbbbbbbbbbbb ", "                     "], 0, 450);
          yield wait(0.1);
          let player = add([
            sprite("otter"),
            pos(64, 320),
            scale(0.2),
            anchor("center"),
            area({
              shape: new Polygon([vec2(-300, 25), vec2(300, 25), vec2(300, 180), vec2(-300, 180)])
            }),
            body(),
            "player"
          ]);
          player.play("idle");
          let fox = add([
            sprite("fox"),
            pos(400, 320),
            anchor("center"),
            scale(4),
            area({ shape: new Polygon([vec2(-7, 15), vec2(0, 15), vec2(0, 7), vec2(-7, 7)]) }),
            body(),
            "fox"
          ]);
          fox.flipX(1);
          yield wait(1);
          player.onGround(() => __async(exports, null, function* () {
            yield player.play("land");
            player.play("idle");
          }));
          fox.play("attack", { speed: 11 });
          for (let i = 0; i < 40; i++) {
            fox.pos.x -= 8;
            yield wait(0.025);
            if (i == 7) {
              player.jump(700);
              player.play("jump");
            }
            ;
            if (i > 7)
              player.pos.x += 10;
            if (player.frame == 19) {
              player.play("jump");
            }
          }
          yield wait(1);
          yield say("Tsk, voc\xEA desviou do ataque...", "iconFox");
          let eagle = add([
            sprite("eagle"),
            pos(200, -20)
          ]);
          eagle.play("fly", { loop: true });
          for (let i = 0; i < 20; i++) {
            eagle.pos.y += 10;
            yield wait(0.05);
          }
          yield wait(1);
          yield say("Ei! O que est\xE1 acontecendo aqui?", "iconEagle");
          yield say("Cai fora, essa lontra \xE9 minha presa", "iconFox");
          yield say("N\xE3o \xE9 como se voc\xEA conseguisse atacar um animal a\xE9reo direito..", "iconEagle");
          yield say("Veremos isso outra hora...", "iconFox");
          fox.play("attack", { speed: 11 });
          for (let i = 0; i < 40; i++) {
            fox.pos.x -= 8;
            yield wait(0.025);
          }
          yield say("Vamos l\xE1 lontrinha, eu sei um caminho para chegar em cima da cachoeira,\n\xE9 s\xF3 subir a montanha, eu t\xF4 indo pra l\xE1 tamb\xE9m.", "iconEagle");
          player.play("run", { loop: true });
          for (let i = 0; i < 100; i++) {
            player.pos.x += 8;
            yield wait(0.025);
          }
          go("game", mapaId + 1);
        }
      }));
      scene("bossfight", (boss) => __async(exports, null, function* () {
        let gamePaused = true;
        function loadMap(mapa, posX, posY, size = 64) {
          maxHeight = (mapa.length + 8) * size + posY;
          for (let y = 0; y < mapa.length; y++) {
            for (let x2 = 0; x2 < mapa[y].length; x2++) {
              let spriteName = "";
              let escala = 0.5;
              if (mapa[y][x2] == "p") {
                spriteName = "placa";
                escala = 5;
              }
              if (mapa[y][x2] == "e") {
                spriteName = "exit";
                escala = 8;
              }
              if (mapa[y][x2] == "b") {
                spriteName += "grass";
                if (mapa[y - 1][x2] != "b" && mapa[y - 1][x2] != "h")
                  spriteName += "top";
                if (mapa[y + 1][x2] != "b" && mapa[y + 1][x2] != "h")
                  spriteName += "bot";
                if (mapa[y][x2 + 1] != "b" && mapa[y][x2 + 1] != "h")
                  spriteName += "right";
                if (mapa[y][x2 - 1] != "b" && mapa[y][x2 - 1] != "h")
                  spriteName += "left";
              }
              if (mapa[y][x2] == "h") {
                spriteName += "hill";
                if (mapa[y - 1][x2] != "b" && mapa[y - 1][x2] != "h")
                  spriteName += "top";
                if (mapa[y + 1][x2] != "b" && mapa[y + 1][x2] != "h")
                  spriteName += "bot";
                if (mapa[y][x2 + 1] != "b" && mapa[y][x2 + 1] != "h")
                  spriteName += "right";
                if (mapa[y][x2 - 1] != "b" && mapa[y][x2 - 1] != "h")
                  spriteName += "left";
              }
              if (spriteName == "")
                continue;
              let obj = add([
                sprite(spriteName),
                pos(posX + size * x2, posY + size * y),
                anchor("center"),
                scale(escala, escala)
              ]);
              if (spriteName.startsWith("grass") && spriteName != "grass") {
                obj.use(area());
                obj.use(body({ isStatic: true }));
              }
            }
          }
        }
        __name(loadMap, "loadMap");
        let a2 = add([
          rect(width(), height()),
          pos(0, 0),
          color(BLACK),
          opacity(1),
          z(2)
        ]);
        function say(txt, icone) {
          return __async(this, null, function* () {
            gamePaused = true;
            yield wait(0.1);
            add([
              rect(width() - 100, 300),
              pos(width() / 2, height() - 50),
              color(BLACK),
              anchor("bot"),
              fixed(),
              outline(10, WHITE),
              "saying"
            ]);
            add([
              sprite(icone),
              pos(100 + 100, height() - 100),
              color(WHITE),
              anchor("bot"),
              fixed(),
              "saying"
            ]);
            add([
              text(txt, { width: width() - 300, size: 24, font: "oswald", align: "center" }),
              pos(width() / 2 + 100, height() - 300),
              color(WHITE),
              anchor("top"),
              fixed(),
              "saying"
            ]);
            let stop = false;
            let stopEvent = onKeyPress("z", () => stop = true);
            while (1) {
              if (stop)
                break;
              yield wait(3 / 100);
            }
            stopEvent();
            destroyAll("saying");
            gamePaused = false;
            return;
          });
        }
        __name(say, "say");
        loadMap([
          "                    ",
          "                    ",
          "                    ",
          " bbbbbbbbbbbbbbbbbb ",
          "                    "
        ], 0, 650);
        if (boss == "fox") {
          add([
            sprite("forest"),
            pos(0, 0),
            fixed(),
            scale(1.2),
            z(-999)
          ]);
          yield fadeOut(a2, 3, false);
          yield say("Eu bem que queria te atacar, mas o desenvolvedor desse jogo\nn\xE3o quis programar mais uma luta...", "iconFox");
          let fox = add([
            sprite("fox"),
            pos(600, 320),
            anchor("center"),
            scale(4),
            area({ shape: new Polygon([vec2(-7, 15), vec2(0, 15), vec2(0, 7), vec2(-7, 7)]) }),
            body(),
            "fox"
          ]);
          fox.flipX(1);
          gravity(2e3);
          let player = add([
            sprite("otter"),
            pos(200, 320),
            scale(0.2),
            area({ shape: new Polygon([vec2(-300, 25), vec2(300, 25), vec2(300, 180), vec2(-300, 180)]) }),
            body(),
            anchor("center")
          ]);
          yield wait(1);
          yield say("N\xE3o \xE9 culpa minha, n\xE3o tenho tempo suficiente :(", "iconDvd");
          yield say("A culpa \xE9 de certo algu\xE9m que faz anivers\xE1rio logo no in\xEDcio das f\xE9rias :(", "iconDvd");
          yield say("Discordo, voc\xEA que \xE9 pregui\xE7oso e quer ficar assistindo Kimetsu no Yaiba", "iconFox");
          yield say("Po, se eu n\xE3o for assistir anime nas f\xE9rias, quando que vou assistir?", "iconDvd");
          yield say("N\xE3o ligo, problema seu de programar t\xE3o lento", "iconFox");
          yield say("Seu insolente, n\xE3o contrarie o seu Criador", "iconDvd");
          let targetPos = fox.pos;
          yield wait(1);
          fox.destroy();
          yield addKaboom(targetPos);
          yield wait(1);
          yield say("Pronto, destru\xED a raposa pra voc\xEA, voc\xEA pode seguir em frente com a Coruja", "iconDvd");
          player.play("run", { loop: true });
          for (let i = 0; i < 120; i++) {
            player.pos.x += 8;
            yield wait(0.01);
          }
          go("game", 12);
        }
        if (boss == "eagle") {
          add([
            sprite("mountain"),
            pos(0, 0),
            fixed(),
            scale(1.2),
            z(-999)
          ]);
          yield fadeOut(a2, 3, false);
          yield say("Acho que voc\xEA deveria saber que subir uma montanha com uma \xE1guia n\xE3o \xE9 uma boa ideia, n\xE9?", "iconEagle");
          yield say("Al\xE9m do mais \xE9 dif\xEDcil voc\xEA ter que subir a montanha pra chegar na parte de cima da cachoeira cujo rio n\xE3o nasce nessa montanha", "iconEagle");
          yield say("Bom, de qualquer jeito...", "iconEagle");
          gravity(2e3);
          let player = add([
            sprite("otter"),
            pos(width() / 2, height() * 3 / 4),
            scale(0.2),
            area({ shape: new Polygon([vec2(-300, 25), vec2(300, 25), vec2(300, 180), vec2(-300, 180)]) }),
            body(),
            anchor("center"),
            {
              canDoubleJump: false,
              wasGroundedLastFrame: true,
              anim: "idle",
              atking: false
            }
          ]);
          onKeyPress("a", () => console.log(player.atking));
          player.play("idle");
          player.anim = "idle";
          let spd = 10;
          player.onAnimEnd(() => {
            player.play("idle");
            player.anim = "idle";
          });
          let playerLastAnim = "jump";
          let eagle = add([
            sprite("eagle"),
            pos(width() / 2, -20),
            anchor("bot"),
            area({ shape: new Polygon([vec2(-25, -25), vec2(25, -25), vec2(25, -75), vec2(-25, -75)]) }),
            {
              health: 5,
              atk3: false,
              atking: false
            },
            "eagle"
          ]);
          onUpdate(() => __async(exports, null, function* () {
            playerLastAnim = player.anim;
            if (player.frame == 22 || player.frame == 26 || player.frame == 35) {
              if (player.frame == 35)
                player.atking = false;
              player.play("idle");
              player.anim = "idle";
            }
            if (!player.isGrounded()) {
              player.wasGroundedLastFrame = false;
              if (player.anim == "jump" && player.frame == 19) {
                player.play("jump");
                player.anim = "jump";
              }
            } else if (!player.wasGroundedLastFrame) {
              player.play("land", { speed: 24 });
              player.anim = "land";
              player.wasGroundedLastFrame = true;
            } else if (isKeyPressed("space")) {
              if (!player.atkCd && !gamePaused) {
                player.atkCd = 1;
                player.atking = true;
                if (player.isColliding(eagle)) {
                  eagle.health--;
                }
                yield player.play("spin");
                player.atking = false;
                wait(1).then(() => player.atkCd = 0);
              }
            }
            if (!gamePaused && player.anim == "idle" && (isKeyDown("a") || isKeyDown("d") || isKeyDown("left") || isKeyDown("right"))) {
              player.play("run", { speed: 12 });
              player.anim = "run";
            }
            if ((isKeyPressed("w") || isKeyPressed("up")) && !player.atking && !gamePaused) {
              if (player.isGrounded()) {
                player.jump(750);
                player.play("jump", { speed: 24 });
                player.anim = "jump";
              }
            }
            if ((isKeyDown("a") || isKeyDown("left")) && !player.atking && !gamePaused) {
              player.pos.x -= spd;
              player.flipX(1);
            }
            if ((isKeyDown("d") || isKeyDown("right")) && !player.atking && !gamePaused) {
              player.pos.x += spd;
              player.flipX(0);
            }
          }));
          yield say("Ol\xE1! Eu sou o DvD", "iconDvd");
          yield say("S\xF3 passando para lembrar que voc\xEA pode usar espa\xE7o para atacar,\nembora n\xE3o funcione no ar. Mas cuidado para n\xE3o tocar na garra da \xE1guia", "iconDvd");
          eagle.play("fly", { loop: true });
          for (let i = 0; i < 20; i++) {
            eagle.pos.y += 10;
            yield wait(0.05);
          }
          let atk1 = /* @__PURE__ */ __name(() => __async(exports, null, function* () {
            eagle.atking = true;
            eagle.play("attack1");
            eagle.pos.x = player.pos.x;
            eagle.use(body());
            yield wait(1);
            eagle.unuse("body");
            eagle.atking = false;
            yield wait(1);
            eagle.play("fly", { loop: true });
            for (let i = 0; i < 60; i++) {
              eagle.pos.y -= 10;
              yield wait(0.025);
            }
          }), "atk1");
          let atk2 = /* @__PURE__ */ __name(() => __async(exports, null, function* () {
            eagle.atking = true;
            let flip = Math.random() > 0.5;
            eagle.play("attack2");
            let playerX = player.pos.x;
            eagle.flipX(flip);
            eagle.pos.x = -100;
            if (flip)
              eagle.pos.x = width() + 100;
            eagle.pos.y = 110;
            for (let i = 0; i < 50; i++) {
              if (!flip) {
                eagle.pos.y += 14;
                eagle.pos.x += playerX / 50 + 2;
              } else {
                eagle.pos.y += 14;
                eagle.pos.x -= (width() - playerX) / 50 + 2;
              }
              yield wait(0.01);
            }
            eagle.atking = false;
            eagle.play("fly", { loop: true });
            yield wait(2);
            for (let i = 0; i < 60; i++) {
              eagle.pos.y -= 10;
              yield wait(0.025);
            }
          }), "atk2");
          let atk3 = /* @__PURE__ */ __name(() => __async(exports, null, function* () {
            eagle.atk3 = true;
            let flip = false;
            eagle.play("attack2");
            let playerX = player.pos.x;
            eagle.flipX(flip);
            eagle.pos.x = -100;
            if (flip)
              eagle.pos.x = width() + 100;
            eagle.pos.y = 850;
            for (let i = 0; i < 100; i++) {
              if (!flip) {
                eagle.pos.x += width() / 80;
              } else {
                eagle.pos.x -= width() / 80;
              }
              yield wait(0.01);
            }
            eagle.atk3 = false;
            eagle.pos.y = 0;
            eagle.pos.x = width() / 2;
            eagle.play("fly", { loop: true });
            for (let i = 0; i < 20; i++) {
              eagle.pos.y += 10;
              yield wait(0.05);
            }
          }), "atk3");
          player.onCollide("eagle", () => __async(exports, null, function* () {
            let dist = Math.abs(player.pos.x - eagle.pos.x);
            if (dist < 80 && eagle.atking || eagle.atk3) {
              yield fadeIn(a2, 3, false);
              go("bossfight", "eagle");
            }
          }));
          while (eagle.health > 0) {
            yield wait(2);
            for (let i = 0; i < 20; i++) {
              eagle.pos.y -= 10;
              yield wait(0.05);
            }
            if (Math.random() < 0.333) {
              yield atk1();
            } else if (Math.random() < 0.5) {
              yield atk2();
            } else {
              yield atk3();
            }
          }
          yield say("Argh, tem algu\xE9m vindo, melhor eu dar o fora", "iconEagle");
          for (let i = 0; i < 40; i++) {
            eagle.pos.y -= 10;
            yield wait(0.05);
          }
          gamePaused = true;
          let owl = add([
            sprite("owl"),
            pos(0, height() / 4),
            scale(0.25),
            move(RIGHT, 600),
            fixed()
          ]);
          owl.play("fly", { loop: true, pingpong: true });
          yield wait(1);
          owl.unuse("move");
          yield wait(1.5);
          owl.flipX(1);
          yield wait(1.5);
          owl.flipX(0);
          for (let i = 0; i < 40; i++) {
            owl.pos.x += 10;
            yield wait(0.01);
          }
          owl.flipX(1);
          yield say("U\xE9, jurei que tinha outra pessoa por aqui", "iconOwl");
          yield say("Pessoa ou animal?", "iconDvd");
          yield say("Animal duuh... muda muita coisa\nAl\xE9m do mais, foi voc\xEA que decidiu minha fala seu idiota", "iconOwl");
          yield say("OUU!! N\xC3O ME CHAME IDIOTA", "iconDvd");
          yield say("ok ok, mas voc\xEA t\xE1 atrapalhando a hist\xF3ria, ent gentilmente, por favor sai daqui", "iconOwl");
          yield say("Seu ajskdgaghdsgag\ntaboooooom", "iconDvd");
          yield say("Bom, de qualquer jeito voc\xEA lembra quem sou eu, n\xE9?", "iconOwl");
          yield say("...\n\nN\xE3o", "iconOtter");
          yield say("Sua cara de peixe, sou a coruja que te ajudou no come\xE7o do jogooo", "iconOwl");
          yield say("Ata, ok.", "iconOtter");
          yield say('Como assim "Ata, ok."? Voc\xEA nem se sente um pouco culpada?\nVou falar isso pro Droppo :(', "iconOwl");
          yield say("Tabom, n\xE3o ligo.", "iconOtter");
          yield say("Ha! Bem dito!", "iconDvd");
          yield say("Asgdhsggjag :(((", "iconOwl");
          player.play("run", { loop: true });
          for (let i = 0; i < 100; i++) {
            player.pos.x += 8;
            yield wait(0.01);
          }
          go("game", 9);
        }
      }));
      scene("game", (mapaId = 0) => __async(exports, null, function* () {
        if (mapaId == 14)
          go("story3");
        onKeyPress("n", () => go("game", mapaId + 1));
        if (mapaId == 3)
          go("cutscene", 3);
        if (mapaId == 8)
          go("bossfight", "eagle");
        let gamePaused = false, maxHeight2 = 999999;
        onKeyPress("p", () => __async(exports, null, function* () {
          return gamePaused = !gamePaused;
        }));
        function say(txt, icone) {
          return __async(this, null, function* () {
            gamePaused = true;
            yield wait(0.1);
            add([
              rect(width() - 100, 300),
              pos(width() / 2, height() - 50),
              color(BLACK),
              anchor("bot"),
              fixed(),
              outline(10, WHITE),
              "saying"
            ]);
            add([
              sprite(icone),
              pos(100 + 100, height() - 100),
              color(WHITE),
              anchor("bot"),
              fixed(),
              "saying"
            ]);
            add([
              text(txt, { width: width() - 400, size: 24, font: "oswald", align: "center" }),
              pos(width() / 2 + 150, height() - 300),
              color(WHITE),
              anchor("top"),
              fixed(),
              "saying"
            ]);
            let stop = false;
            let stopEvent = onKeyPress("z", () => stop = true);
            while (1) {
              if (stop)
                break;
              yield wait(3 / 100);
            }
            stopEvent();
            destroyAll("saying");
            gamePaused = false;
            return;
          });
        }
        __name(say, "say");
        function loadMap(mapa, posX, posY, size = 64) {
          maxHeight2 = (mapa.length + 8) * size + posY;
          for (let y = 0; y < mapa.length; y++) {
            for (let x2 = 0; x2 < mapa[y].length; x2++) {
              let spriteName = "";
              let escala = 0.5;
              if (mapa[y][x2] == "p") {
                spriteName = "placa";
                escala = 5;
              }
              if (mapa[y][x2] == "o") {
                spriteName = "owlStanding";
                escala = 0.2;
              }
              if (mapa[y][x2] == "E") {
                spriteName = "blockedExit";
                escala = 8;
              }
              if (mapa[y][x2] == "e") {
                spriteName = "exit";
                escala = 8;
              }
              if (mapa[y][x2] == "a") {
                spriteName = "eagle";
                escala = 1;
              }
              if (mapa[y][x2] == "f") {
                spriteName = "flower";
                escala = 1;
              }
              if (mapa[y][x2] == "b") {
                spriteName += "grass";
                if (mapa[y - 1][x2] != "b" && mapa[y - 1][x2] != "h")
                  spriteName += "top";
                if (mapa[y + 1][x2] != "b" && mapa[y + 1][x2] != "h")
                  spriteName += "bot";
                if (mapa[y][x2 + 1] != "b" && mapa[y][x2 + 1] != "h")
                  spriteName += "right";
                if (mapa[y][x2 - 1] != "b" && mapa[y][x2 - 1] != "h")
                  spriteName += "left";
              }
              if (mapa[y][x2] == "h") {
                spriteName += "hill";
                if (mapa[y - 1][x2] != "b" && mapa[y - 1][x2] != "h")
                  spriteName += "top";
                if (mapa[y + 1][x2] != "b" && mapa[y + 1][x2] != "h")
                  spriteName += "bot";
                if (mapa[y][x2 + 1] != "b" && mapa[y][x2 + 1] != "h")
                  spriteName += "right";
                if (mapa[y][x2 - 1] != "b" && mapa[y][x2 - 1] != "h")
                  spriteName += "left";
              }
              if (spriteName == "")
                continue;
              let obj = add([
                sprite(spriteName),
                pos(posX + size * x2, posY + size * y),
                anchor("bot"),
                scale(escala, escala)
              ]);
              if (spriteName == "eagle") {
                obj.play("fly", { loop: true });
                obj.use(area());
                console.log(obj.pos.x);
                obj.use("interactiblePressZ");
                if (mapaId == 4) {
                  if (obj.pos.x == 28) {
                    obj.actionPressZ = say;
                    obj.argsPressZ = ["S\xF3 segue em frente", "iconEagle"];
                  } else {
                    obj.actionPressZ = say;
                    obj.argsPressZ = ["Vai logo", "iconEagle"];
                  }
                }
                if (mapaId == 5) {
                  obj.actionPressZ = say;
                  obj.argsPressZ = ["Para quem n\xE3o consegue voar, essas flores s\xE3o bem chatas...", "iconEagle"];
                }
                if (mapaId == 6) {
                  obj.actionPressZ = say;
                  obj.argsPressZ = ["Falta pouco pra chegar no topo da montanha\n\n\nquer dizer, subir a cachoeira, que fica no caminho", "iconEagle"];
                }
                if (mapaId == 7) {
                  obj.actionPressZ = say;
                  obj.argsPressZ = ["S\xF3 entrar nessa passagem do lado e pronto, voc\xEA chegar\xE1 ao seu destino", "iconEagle"];
                }
              }
              if (spriteName == "owlStanding") {
                obj.use(area());
                obj.use("interactiblePressZ");
                if (mapaId == 9) {
                  if (obj.pos.x == 28) {
                    obj.actionPressZ = say;
                    obj.argsPressZ = ["S\xF3 avisando que ainda te odeio, mas recomendo voc\xEA descer a montanha caso a \xE1guia(acho que era uma \xE1guia antes, n\xE9?) voltar", "iconOwl"];
                  } else {
                    obj.actionPressZ = say;
                    obj.argsPressZ = ["Eu disse para descer, n\xE3o subir, cara de peixe", "iconOwl"];
                  }
                }
                if (mapaId == 10) {
                  obj.actionPressZ = say;
                  obj.argsPressZ = ["O Labirinto da Caverna... Dentre todas as pessoas que j\xE1 entraram, todas sa\xEDram\nAt\xE9 porque s\xF3 o DvD entrou e escreveu nessa placa.\nSe voc\xEA n\xE3o passar, sem ofensas, mas voc\xEA \xE9 noob.", "iconOwl"];
                }
                if (mapaId == 12) {
                  obj.actionPressZ = say;
                  obj.argsPressZ = ["Quase l\xE1...", "iconOwl"];
                }
                if (mapaId == 13) {
                  obj.actionPressZ = say;
                  obj.argsPressZ = ["A cachoeira est\xE1 logo a frente...", "iconOwl"];
                }
              }
              if (spriteName.startsWith("grass")) {
                if (spriteName != "grass") {
                  obj.use(area());
                  obj.use(body({ isStatic: true }));
                }
              }
              if (spriteName == "flower") {
                obj.use(area());
                obj.use("interactibleOnCollide");
                obj.action = go;
                obj.args = ["game", mapaId];
              }
              if (spriteName == "placa") {
                console.log(obj.pos);
                obj.use(area());
                obj.use("interactiblePressZ");
                if (mapaId == 0) {
                  if (obj.pos.x == 28) {
                    obj.actionPressZ = say;
                    obj.argsPressZ = ["Setas para se mover e pular, z para interagir com objetos.\n\n\n\n\n\nZ para continuar...", "iconPlaca"];
                  }
                  if (obj.pos.x == 1756) {
                    obj.actionPressZ = say;
                    obj.argsPressZ = ["Para subir a cachoeira, passe pelo caminho logo ao lado.", "iconPlaca"];
                  }
                }
                if (mapaId == 2) {
                  obj.actionPressZ = say;
                  obj.argsPressZ = ["Para subir a cachoeira, passe pelo caminho logo ao lado.", "iconPlaca"];
                }
                if (mapaId == 5) {
                  if (obj.pos.x == 28) {
                    obj.actionPressZ = say;
                    obj.argsPressZ = ["Cuidado com o veneno nos espinhos das flores", "iconPlaca"];
                  }
                }
                if (mapaId == 7) {
                  obj.actionPressZ = say;
                  obj.argsPressZ = ["Ol\xE1!", "iconPlaca"];
                }
                if (mapaId == 9) {
                  obj.actionPressZ = say;
                  obj.argsPressZ = ["O Labirinto da Caverna encontra-se 2 fases a frente.\nPara subir a cachoeira, passe por essa caverna.", "iconPlaca"];
                }
              }
              if (spriteName == "exit") {
                obj.use(area());
                obj.use("interactiblePressZ");
                obj.actionPressZ = go;
                obj.argsPressZ = ["game", mapaId + 1];
              }
              if (spriteName == "blockedExit") {
                obj.use(area());
                obj.use("interactiblePressZ");
                obj.actionPressZ = say;
                obj.argsPressZ = ["Esse caminho est\xE1 bloqueado", "iconBlockedExit"];
              }
            }
          }
        }
        __name(loadMap, "loadMap");
        loadMap(mapas[mapaId], -100, 200);
        gravity(2e3);
        camPos({ x: 0, y: 0 });
        if (mapaId == 0 || mapaId == 1) {
          add([
            sprite("waterfall"),
            pos(0, 0),
            fixed(),
            scale(1.2),
            z(-999)
          ]);
        } else if (mapaId == 2 || mapaId == 3 || mapaId == 4 || mapaId == 5 || mapaId > 9) {
          add([
            sprite("forest"),
            pos(0, 0),
            fixed(),
            scale(1.2),
            z(-999)
          ]);
        } else if (mapaId >= 6 && mapaId <= 9) {
          add([
            sprite("mountain"),
            pos(0, 0),
            fixed(),
            scale(1.2),
            z(-999)
          ]);
        }
        if (mapaId == 0) {
          let owl = add([
            sprite("owl"),
            pos(0, height() / 4),
            scale(0.25),
            move(RIGHT, 600),
            fixed()
          ]);
          owl.play("fly", { loop: true, pingpong: true });
          yield wait(2);
        } else if (mapaId == 11)
          go("lab", 0);
        yield wait(0.1);
        let player = add([
          sprite("otter"),
          pos(0, 0),
          scale(0.2),
          area({ shape: new Polygon([vec2(-300, 25), vec2(300, 25), vec2(300, 180), vec2(-300, 180)]) }),
          body(),
          anchor("center"),
          {
            canDoubleJump: false,
            wasGroundedLastFrame: true,
            anim: "idle",
            atking: false
          }
        ]);
        onUpdate(() => {
          if (player.pos.y > maxHeight2)
            go("game", mapaId);
        });
        let collidingInteractible;
        player.onCollide("interactibleOnCollide", (i) => {
          i.action(...i.args);
        });
        player.onCollide("interactiblePressZ", (i) => {
          collidingInteractible = i;
          add([
            text("Aperte Z", { size: 20, font: "oswald" }),
            pos(i.pos.x, i.pos.y + 32),
            anchor("center"),
            "temporario"
          ]);
        });
        onUpdate(() => {
          if (collidingInteractible) {
            if (!player.isColliding(collidingInteractible))
              destroyAll("temporario");
          }
        });
        onKeyPress("z", () => __async(exports, null, function* () {
          if (!gamePaused) {
            if (collidingInteractible) {
              if (player.isColliding(collidingInteractible))
                collidingInteractible.actionPressZ(...collidingInteractible.argsPressZ);
            }
          }
        }));
        onUpdate(() => {
          camPos(player.pos.x + 300, player.pos.y - 200);
        });
        player.play("idle");
        player.anim = "idle";
        let spd = 10;
        player.onAnimEnd(() => {
          player.play("idle");
          player.anim = "idle";
        });
        let playerLastAnim = "jump";
        onUpdate(() => __async(exports, null, function* () {
          playerLastAnim = player.anim;
          if (player.frame == 22 || player.frame == 26 || player.frame == 35) {
            if (player.frame == 35)
              player.atking = false;
            player.play("idle");
            player.anim = "idle";
          }
          if (!player.isGrounded()) {
            player.wasGroundedLastFrame = false;
            if (player.anim == "jump" && player.frame == 19) {
              player.play("jump");
              player.anim = "jump";
            }
          } else if (!player.wasGroundedLastFrame) {
            player.play("land", { speed: 24 });
            player.anim = "land";
            player.wasGroundedLastFrame = true;
          } else if (isKeyPressed("space")) {
            console.log(!gamePaused);
            if (!player.atkCd && !gamePaused) {
              player.atkCd = 1;
              player.atking = true;
              yield player.play("spin");
              player.atking = false;
              wait(0.5).then(() => player.atkCd = 0);
            }
          }
          if (!gamePaused && player.anim == "idle" && (isKeyDown("a") || isKeyDown("d") || isKeyDown("left") || isKeyDown("right"))) {
            player.play("run", { speed: 12 });
            player.anim = "run";
          }
          if ((isKeyPressed("w") || isKeyPressed("up")) && !player.atking && !gamePaused) {
            if (player.isGrounded()) {
              player.jump(1e3);
              player.play("jump", { speed: 24 });
              player.anim = "jump";
            }
          }
          if ((isKeyDown("a") || isKeyDown("left")) && !player.atking && !gamePaused) {
            player.pos.x -= spd;
            player.flipX(1);
          }
          if ((isKeyDown("d") || isKeyDown("right")) && !player.atking && !gamePaused) {
            player.pos.x += spd;
            player.flipX(0);
          }
        }));
      }));
      scene("menu", () => __async(exports, null, function* () {
        let ooog = add([
          sprite("OOOGGames"),
          pos(width() / 4, height() / 4 + 200),
          anchor("center"),
          scale(0.5)
        ]);
        let ooogtxt = add([
          text("OOOG Games", { font: "oswald", size: 60 }),
          pos(width() / 4, height() / 2 + 200),
          anchor("center")
        ]);
        let spickey = add([
          sprite("spickey"),
          pos(width() * 3 / 4, height() / 4 + 200),
          anchor("center"),
          scale(0.5)
        ]);
        let spickeytxt = add([
          text("Spickey Developments", { font: "oswald", size: 60 }),
          pos(width() * 3 / 4, height() / 2 + 200),
          anchor("center")
        ]);
        fadeIn(ooog, 3);
        fadeIn(ooogtxt, 3);
        fadeIn(spickey, 3);
        yield fadeIn(spickeytxt, 3);
        let stop = false;
        let stopEvent = onKeyPress(() => stop = true);
        for (let i = 0; i < 100; i++) {
          if (stop)
            break;
          yield wait(3 / 100);
        }
        stopEvent();
        fadeOut(ooog, 3);
        fadeOut(ooogtxt, 3);
        fadeOut(spickey, 3);
        yield fadeOut(spickeytxt, 3);
        go("story1");
      }));
      scene("story1", () => __async(exports, null, function* () {
        let storyTxt = [];
        storyTxt[0] = add([
          text("Uma lontra adormece em um rio e \xE9 levado pela correnteza", { font: "open sans", size: 24 }),
          pos(width() / 2, height() / 2 - 48 * 1),
          anchor("center"),
          opacity(0)
        ]);
        yield fadeIn(storyTxt[0], 3);
        storyTxt[1] = add([
          text("Ap\xF3s v\xE1rias horas, ela acorda e se depara abaixo de uma cachoeira", { font: "open sans", size: 24 }),
          pos(width() / 2, height() / 2),
          anchor("center"),
          opacity(0)
        ]);
        yield fadeIn(storyTxt[1], 3);
        storyTxt[2] = add([
          text("Ela logo percebe que est\xE1 perdida", { font: "open sans", size: 24 }),
          pos(width() / 2, height() / 2 + 48 * 1),
          anchor("center"),
          opacity(0)
        ]);
        yield fadeIn(storyTxt[2], 3);
        storyTxt[3] = add([
          text("Aperte qualquer tecla para continuar...", { font: "open sans", size: 24 }),
          pos(width() / 2, height() - 48),
          anchor("center"),
          opacity(0)
        ]);
        yield fadeIn(storyTxt[3], 3);
        let pressedAlrd = false;
        onKeyPress(() => __async(exports, null, function* () {
          if (!(yield pressedAlrd)) {
            pressedAlrd = true;
            fadeOut(storyTxt[0], 3);
            fadeOut(storyTxt[1], 3);
            fadeOut(storyTxt[2], 3);
            yield fadeOut(storyTxt[3], 3);
            go("story2");
          }
        }));
      }));
      scene("story2", () => __async(exports, null, function* () {
        let storyTxt = [];
        storyTxt[0] = add([
          text('"Quem \xE9 essa lontra que t\xE1 no rio, Drop?"', { font: "open sans", size: 24 }),
          pos(width() / 2, height() / 2 - 48 * 1),
          anchor("center"),
          opacity(0)
        ]);
        yield fadeIn(storyTxt[0], 3);
        storyTxt[1] = add([
          text('"N\xE3o sei... olha! Ela acordou"', { font: "open sans", size: 24 }),
          pos(width() / 2, height() / 2),
          anchor("center"),
          opacity(0)
        ]);
        yield fadeIn(storyTxt[1], 3);
        storyTxt[2] = add([
          text("...", { font: "open sans", size: 24 }),
          pos(width() / 2, height() / 2 + 48 * 1),
          anchor("center"),
          opacity(0)
        ]);
        yield fadeIn(storyTxt[2], 3);
        storyTxt[4] = add([
          text('"Ah, para subir a cachoeira? Segue para frente e a\xED vai ter uma placa com as orienta\xE7\xF5es"', { font: "open sans", size: 24 }),
          pos(width() / 2, height() / 2 + 48 * 2),
          anchor("center"),
          opacity(0)
        ]);
        yield fadeIn(storyTxt[4], 3);
        storyTxt[3] = add([
          text("Aperte qualquer tecla para continuar...", { font: "open sans", size: 24 }),
          pos(width() / 2, height() - 48),
          anchor("center"),
          opacity(0)
        ]);
        yield fadeIn(storyTxt[3], 3);
        let pressedAlrd = false;
        onKeyPress(() => __async(exports, null, function* () {
          if (!(yield pressedAlrd)) {
            pressedAlrd = true;
            fadeOut(storyTxt[0], 3, false);
            fadeOut(storyTxt[1], 3, false);
            fadeOut(storyTxt[2], 3, false);
            fadeOut(storyTxt[4], 3, false);
            yield fadeOut(storyTxt[3], 3, false);
            go("game");
          }
        }));
      }));
      scene("story3", () => __async(exports, null, function* () {
        add([
          sprite("waterfall"),
          pos(0, 0),
          fixed(),
          scale(1.2),
          z(-999)
        ]);
        let storyTxt = [];
        storyTxt[0] = add([
          text('"Parece que \xE9 isso, chegamos em cima da cachoeira"', { font: "open sans", size: 24 }),
          pos(width() / 2, height() / 2 - 48 * 1),
          anchor("center"),
          opacity(0)
        ]);
        yield fadeIn(storyTxt[0], 3);
        storyTxt[1] = add([
          text('"Acho que isso a\xED \xE9 um adeus ent\xE3o"', { font: "open sans", size: 24 }),
          pos(width() / 2, height() / 2),
          anchor("center"),
          opacity(0)
        ]);
        yield fadeIn(storyTxt[1], 3);
        storyTxt[2] = add([
          text('"Acho que voltaremos a nos ver algum dia, mas deve demorar at\xE9 o anivers\xE1rio do droppo"', { font: "open sans", size: 24 }),
          pos(width() / 2, height() / 2 + 48 * 1),
          anchor("center"),
          opacity(0)
        ]);
        yield fadeIn(storyTxt[2], 3);
        storyTxt[4] = add([
          text('"Ent\xE3o at\xE9 a pr\xF3xima, Cara de Peixe, e feliz anivers\xE1rio"', { font: "open sans", size: 24 }),
          pos(width() / 2, height() / 2 + 48 * 2),
          anchor("center"),
          opacity(0)
        ]);
        yield fadeIn(storyTxt[4], 3);
        storyTxt[3] = add([
          text("Fim. Espero que tenha gostado :D - DvD, o programador do jogo", { font: "open sans", size: 24 }),
          pos(width() / 2, height() - 48),
          anchor("center"),
          opacity(0)
        ]);
        yield fadeIn(storyTxt[3], 3);
        let pressedAlrd = false;
        onKeyPress(() => __async(exports, null, function* () {
          if (!(yield pressedAlrd)) {
            pressedAlrd = true;
            fadeOut(storyTxt[0], 3, false);
            fadeOut(storyTxt[1], 3, false);
            fadeOut(storyTxt[2], 3, false);
            fadeOut(storyTxt[4], 3, false);
            yield fadeOut(storyTxt[3], 2, false);
            let fim = add([
              sprite("fim"),
              pos(0, 0),
              fixed(),
              scale(1.2),
              z(-999)
            ]);
            yield fadeIn(fim, 2, false);
          }
        }));
      }));
      go("menu");
    }
  });
  require_main();
})();
//# sourceMappingURL=game.js.map
