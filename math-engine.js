/* ==========================================================================
   Vector Calculus Atlas — Pure Numerical & Geometric Math Engine
   Exposes window.VC_MATH
   ========================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. 3D Vector Algebra Helpers
     ------------------------------------------------------------------------ */
  function v3Add(a, b) {
    return [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  }
  function v3Sub(a, b) {
    return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  }
  function v3Scale(a, s) {
    return [a[0] * s, a[1] * s, a[2] * s];
  }
  function v3Dot(a, b) {
    return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  }
  function v3Cross(a, b) {
    return [
      a[1] * b[2] - a[2] * b[1],
      a[2] * b[0] - a[0] * b[2],
      a[0] * b[1] - a[1] * b[0]
    ];
  }
  function v3Norm(a) {
    return Math.hypot(a[0], a[1], a[2]);
  }
  function v3Unit(a) {
    const n = v3Norm(a);
    return n > 1e-10 ? [a[0] / n, a[1] / n, a[2] / n] : [0, 0, 0];
  }

  /* ------------------------------------------------------------------------
     2. 2D Vector Fields Library (with exact phi, F, div, curl_z)
     ------------------------------------------------------------------------ */
  const FIELDS_2D = {
    gradient: {
      id: "gradient",
      name: "勾配場（保存場）",
      formulaText: "F = ∇(sin x cos y) = (cos x cos y, −sin x sin y)",
      conservative: true,
      hasSingularity: false,
      phi: (x, y) => Math.sin(x) * Math.cos(y),
      eval: (x, y) => [Math.cos(x) * Math.cos(y), -Math.sin(x) * Math.sin(y)],
      div: (x, y) => -2 * Math.sin(x) * Math.cos(y),
      curl: () => 0,
      note: "スカラーポテンシャル φ = sin x cos y の最急上昇方向。いたる所で rot F = 0（渦なし・保存場）です。"
    },
    source: {
      id: "source",
      name: "湧き出し・吸い込み場",
      formulaText: "F(x, y) = (q x − ω y, ω x + q y)",
      conservative: false,
      hasSingularity: false,
      phi: (x, y, p) => 0.5 * (p ? p.q : 0.8) * (x * x + y * y),
      eval: (x, y, p) => {
        const q = p ? p.q : 0.8;
        const w = p ? p.w : 0.0;
        return [q * x - w * y, w * x + q * y];
      },
      div: (_x, _y, p) => 2 * (p ? p.q : 0.8),
      curl: (_x, _y, p) => 2 * (p ? p.w : 0.0),
      note: "パラメータ q が発散（div F = 2q）、ω が回転（rot F = 2ω）を独立に支配します。ω = 0 なら保存場、q = 0 ならソレノイダル場です。"
    },
    vortex: {
      id: "vortex",
      name: "剛体回転（渦場）",
      formulaText: "F(x, y) = (−y, x)",
      conservative: false,
      hasSingularity: false,
      phi: null,
      eval: (x, y) => [-y, x],
      div: () => 0,
      curl: () => 2,
      note: "角速度 ω = 1 で回転する剛体の速度場。div F = 0（非圧縮）ですが、いたる所で rot F = 2ω = 2 となり水車が一定の速さで回ります。"
    },
    shear: {
      id: "shear",
      name: "剪断流（直線なのに渦あり）",
      formulaText: "F(x, y) = (y, 0)",
      conservative: false,
      hasSingularity: false,
      phi: null,
      eval: (_x, y) => [y, 0],
      div: () => 0,
      curl: () => -1,
      note: "流線はすべて水平な直線なのに、上側ほど速いため微小水車は時計回りに回転します（rot F = −1 ≠ 0）。"
    },
    punctured: {
      id: "punctured",
      name: "穴あき渦場（単連結の罠）",
      formulaText: "F(x, y) = (−y, x) / (x² + y²)",
      conservative: false,
      hasSingularity: true,
      phi: null,
      eval: (x, y) => {
        const r2 = x * x + y * y;
        const safe = Math.max(r2, 0.04);
        return [-y / safe, x / safe];
      },
      evalExact: (x, y) => {
        const r2 = x * x + y * y;
        if (r2 < 1e-8) return [0, 0];
        return [-y / r2, x / r2];
      },
      div: () => 0,
      curl: () => 0,
      note: "原点以外のすべての点で rot F = 0 なのに、原点を囲む閉曲線の循環は 2π ≠ 0！領域に「穴」があるとポアンカレの補題が破れます。"
    },
    mixed: {
      id: "mixed",
      name: "複合流体（空間変化する発散・回転）",
      formulaText: "F(x, y) = (q x − ω y + 0.5 sin y, ω x + q y + 0.5 cos x)",
      conservative: false,
      hasSingularity: false,
      phi: null,
      eval: (x, y, p) => {
        const q = p ? p.q : 0.4;
        const w = p ? p.w : 0.6;
        return [
          q * x - w * y + 0.5 * Math.sin(y),
          w * x + q * y + 0.5 * Math.cos(x)
        ];
      },
      div: (_x, _y, p) => 2 * (p ? p.q : 0.4),
      curl: (x, y, p) => 2 * (p ? p.w : 0.6) - 0.5 * Math.sin(x) - 0.5 * Math.cos(y),
      note: "プローブを動かすと、位置 (x, y) ごとに回転 rot F(x, y) の強さと向きが連続的に変化する様子を確認できます。"
    }
  };

  /* ------------------------------------------------------------------------
     3. Numerical Line Integrals & Green's Theorem Evaluators
     ------------------------------------------------------------------------ */
  function evalFieldSafe(field, x, y, params) {
    if (field.evalExact) return field.evalExact(x, y, params);
    return field.eval(x, y, params);
  }

  /**
   * Integrate F · dr along a piecewise-linear or sampled curve points: [[x,y], ...]
   */
  function lineIntegralPolyline(field, points, params) {
    let work = 0;
    let flux = 0;
    let length = 0;
    const subSteps = 6;
    for (let i = 0; i < points.length - 1; i++) {
      const x0 = points[i][0];
      const y0 = points[i][1];
      const x1 = points[i + 1][0];
      const y1 = points[i + 1][1];
      const dx = (x1 - x0) / subSteps;
      const dy = (y1 - y0) / subSteps;
      for (let s = 0; s < subSteps; s++) {
        const mx = x0 + (s + 0.5) * dx;
        const my = y0 + (s + 0.5) * dy;
        const [P, Q] = evalFieldSafe(field, mx, my, params);
        work += P * dx + Q * dy;
        // Outward normal for CCW loop: n ds = (dy, -dx)
        flux += P * dy - Q * dx;
        length += Math.hypot(dx, dy);
      }
    }
    return { work, flux, length };
  }

  /**
   * Quadratic Bezier sampled polyline between A, Ctrl, B
   */
  function sampleQuadraticBezier(A, Ctrl, B, segments) {
    const pts = [];
    const n = segments || 80;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const u = 1 - t;
      pts.push([
        u * u * A[0] + 2 * u * t * Ctrl[0] + t * t * B[0],
        u * u * A[1] + 2 * u * t * Ctrl[1] + t * t * B[1]
      ]);
    }
    return pts;
  }

  /**
   * Evaluate Green's Theorem on a disk (cx, cy, R)
   */
  function evaluateGreenDisk(field, cx, cy, R, params) {
    const nB = 240;
    const boundaryPts = [];
    for (let i = 0; i <= nB; i++) {
      const th = (2 * Math.PI * i) / nB;
      boundaryPts.push([cx + R * Math.cos(th), cy + R * Math.sin(th)]);
    }
    const lineRes = lineIntegralPolyline(field, boundaryPts, params);

    // Double integral over disk in polar coordinates (midpoint rule)
    const nr = 36;
    const nt = 72;
    const dr = R / nr;
    const dth = (2 * Math.PI) / nt;
    let areaCurl = 0;
    let areaDiv = 0;
    for (let ir = 0; ir < nr; ir++) {
      const r = (ir + 0.5) * dr;
      const dA = r * dr * dth;
      for (let it = 0; it < nt; it++) {
        const th = (it + 0.5) * dth;
        const x = cx + r * Math.cos(th);
        const y = cy + r * Math.sin(th);
        areaCurl += field.curl(x, y, params) * dA;
        areaDiv += field.div(x, y, params) * dA;
      }
    }

    const enclosesOrigin = Math.hypot(cx, cy) < R - 1e-4;
    return {
      boundaryPts,
      circulation: lineRes.work,
      outwardFlux: lineRes.flux,
      areaCurl,
      areaDiv,
      enclosesOrigin,
      singularityBroken: Boolean(field.hasSingularity && enclosesOrigin)
    };
  }

  /* ------------------------------------------------------------------------
     4. 3D Space Curves & Frenet–Serret Frame
     ------------------------------------------------------------------------ */
  const CURVES_3D = {
    helix: {
      id: "helix",
      name: "常螺旋（Circular Helix）",
      formula: "r(t) = (a cos t, a sin t, b t)",
      tMin: 0,
      tMax: 4 * Math.PI,
      closed: false,
      eval: (t, p) => {
        const a = p ? p.a : 1.35;
        const b = p ? p.b : 0.28;
        return [a * Math.cos(t), a * Math.sin(t), b * (t - 2 * Math.PI)];
      },
      note: "曲率 κ = a/(a²+b²) と捩率 τ = b/(a²+b²) がともに完全な定数になる基本空間曲線。b = 0 で平面円に戻ります。"
    },
    trefoil: {
      id: "trefoil",
      name: "トレフォイル結び目（三葉結び目）",
      formula: "r(t) = 0.55 (sin t + 2 sin 2t, cos t − 2 cos 2t, −sin 3t)",
      tMin: 0,
      tMax: 2 * Math.PI,
      closed: true,
      eval: (t, p) => {
        const s = 0.52 * (p ? p.a / 1.35 : 1);
        const zScale = 0.65 + (p ? p.b : 0.28);
        return [
          s * (Math.sin(t) + 2 * Math.sin(2 * t)),
          s * (Math.cos(t) - 2 * Math.cos(2 * t)),
          -s * zScale * Math.sin(3 * t)
        ];
      },
      note: "3次元空間でほどけない最も単純な結び目。曲率と捩率が周期的に脈動し、従法線 B がねじれに応じて大きく旋回します。"
    },
    viviani: {
      id: "viviani",
      name: "ヴィヴィアーニ曲線（球と円柱の交線）",
      formula: "r(t) = a (cos t, sin t, 2 sin(t/2)) / √2",
      tMin: 0,
      tMax: 4 * Math.PI,
      closed: true,
      eval: (t, p) => {
        const a = (p ? p.a : 1.35) * 0.72;
        return [
          a * (1 + Math.cos(t)) - a * 0.5,
          a * Math.sin(t),
          a * 1.45 * Math.sin(t * 0.5)
        ];
      },
      note: "半径 2a の球面と半径 a の円柱が交わって生まれる 8 の字型の空間曲線。交差点で接平面と法線が劇的に切り替わります。"
    },
    lissajous: {
      id: "lissajous",
      name: "3D リサージュ曲線",
      formula: "r(t) = (a sin 2t, a cos 3t, (0.6 + b) sin t)",
      tMin: 0,
      tMax: 2 * Math.PI,
      closed: true,
      eval: (t, p) => {
        const a = p ? p.a : 1.35;
        const b = p ? p.b : 0.28;
        return [
          a * Math.sin(2 * t),
          a * Math.cos(3 * t),
          (0.85 + b) * Math.sin(t)
        ];
      },
      note: "3軸方向の調和振動の合成軌道。曲率が極大になる折り返し点では接触円の半径 R = 1/κ が急激に縮みます。"
    },
    twisted: {
      id: "twisted",
      name: "捻じれ三次曲線（Twisted Cubic）",
      formula: "r(t) = (t, t² / 2, b t³ / 2)",
      tMin: -1.6,
      tMax: 1.6,
      closed: false,
      eval: (t, p) => {
        const b = Math.max(0.12, p ? p.b * 1.8 : 0.5);
        return [t, 0.5 * t * t - 0.55, b * 0.42 * t * t * t];
      },
      note: "代数幾何・微分幾何の古典例。t = 0 付近で曲率・捩率が最大になり、遠方ほど直線に近づいて κ, τ → 0 となります。"
    }
  };

  /**
   * Compute position, r', r'', r''', T, N, B, kappa, tau via accurate central differences
   */
  function evalFrenetFrame(curve, t, params) {
    const h = 1e-3;
    const p_m2 = curve.eval(t - 2 * h, params);
    const p_m1 = curve.eval(t - h, params);
    const p0 = curve.eval(t, params);
    const p_p1 = curve.eval(t + h, params);
    const p_p2 = curve.eval(t + 2 * h, params);

    // 4th-order first derivative
    const r1 = [0, 1, 2].map(
      (i) => (p_m2[i] - 8 * p_m1[i] + 8 * p_p1[i] - p_p2[i]) / (12 * h)
    );
    // 4th-order second derivative
    const r2 = [0, 1, 2].map(
      (i) => (-p_m2[i] + 16 * p_m1[i] - 30 * p0[i] + 16 * p_p1[i] - p_p2[i]) / (12 * h * h)
    );
    // 2nd-order third derivative
    const r3 = [0, 1, 2].map(
      (i) => (-p_m2[i] + 2 * p_m1[i] - 2 * p_p1[i] + p_p2[i]) / (2 * h * h * h)
    );

    const speed = v3Norm(r1);
    const T = v3Unit(r1);
    const cross12 = v3Cross(r1, r2);
    const crossNorm = v3Norm(cross12);

    const kappa = speed > 1e-8 ? crossNorm / (speed * speed * speed) : 0;
    const tau = crossNorm > 1e-8 ? v3Dot(cross12, r3) / (crossNorm * crossNorm) : 0;

    const B = crossNorm > 1e-8 ? v3Scale(cross12, 1 / crossNorm) : [0, 0, 1];
    const N = v3Unit(v3Cross(B, T));

    return { pos: p0, r1, r2, speed, T, N, B, kappa, tau };
  }

  function computeCurveArcLength(curve, tEnd, params) {
    const steps = 120;
    const t0 = curve.tMin;
    const dt = (tEnd - t0) / steps;
    let len = 0;
    let prev = curve.eval(t0, params);
    for (let i = 1; i <= steps; i++) {
      const cur = curve.eval(t0 + dt * i, params);
      len += v3Norm(v3Sub(cur, prev));
      prev = cur;
    }
    return len;
  }

  /* ------------------------------------------------------------------------
     5. 3D Gauss Divergence & Stokes Theorem Evaluators
     ------------------------------------------------------------------------ */
  const GAUSS_FIELDS = {
    radial: {
      id: "radial",
      name: "等方湧き出し場 F = a(x, y, z)",
      formula: "F = (ax, ay, az),  div F = 3a",
      eval: (x, y, z, a) => [a * x, a * y, a * z],
      div: (_x, _y, _z, a) => 3 * a
    },
    cubic: {
      id: "cubic",
      name: "非線形発散場 F = a(x³, y³, z³)",
      formula: "F = a(x³, y³, z³),  div F = 3a(x²+y²+z²)",
      eval: (x, y, z, a) => [a * x * x * x, a * y * y * y, a * z * z * z],
      div: (x, y, z, a) => 3 * a * (x * x + y * y + z * z)
    },
    swirl: {
      id: "swirl",
      name: "湧き出し＋渦場 F = (ax − y, ay + x, az)",
      formula: "F = (ax − y, ay + x, az),  div F = 3a",
      eval: (x, y, z, a) => [a * x - y, a * y + x, a * z],
      div: (_x, _y, _z, a) => 3 * a
    }
  };

  /**
   * Evaluate Gauss's Divergence Theorem on a sphere of radius R
   * Returns surface flux (numerical), volume integral of div F (numerical), and sample surface patches
   */
  function evaluateGaussSphere(field, R, strength) {
    const nTh = 24;
    const nPh = 40;
    const dTh = Math.PI / nTh;
    const dPh = (2 * Math.PI) / nPh;
    let surfaceFlux = 0;

    for (let i = 0; i < nTh; i++) {
      const th = (i + 0.5) * dTh;
      const sinTh = Math.sin(th);
      const cosTh = Math.cos(th);
      const dS = R * R * sinTh * dTh * dPh;
      for (let j = 0; j < nPh; j++) {
        const ph = (j + 0.5) * dPh;
        const nx = sinTh * Math.cos(ph);
        const ny = sinTh * Math.sin(ph);
        const nz = cosTh;
        const F = field.eval(R * nx, R * ny, R * nz, strength);
        surfaceFlux += (F[0] * nx + F[1] * ny + F[2] * nz) * dS;
      }
    }

    // Volume integral in spherical coordinates
    const nR = 16;
    const dr = R / nR;
    let volumeDiv = 0;
    for (let ir = 0; ir < nR; ir++) {
      const r = (ir + 0.5) * dr;
      for (let i = 0; i < 16; i++) {
        const th = ((i + 0.5) * Math.PI) / 16;
        const sinTh = Math.sin(th);
        const cosTh = Math.cos(th);
        const dV = r * r * sinTh * dr * (Math.PI / 16) * ((2 * Math.PI) / 24);
        for (let j = 0; j < 24; j++) {
          const ph = ((j + 0.5) * 2 * Math.PI) / 24;
          const x = r * sinTh * Math.cos(ph);
          const y = r * sinTh * Math.sin(ph);
          const z = r * cosTh;
          volumeDiv += field.div(x, y, z, strength) * dV;
        }
      }
    }

    return { surfaceFlux, volumeDiv };
  }

  const STOKES_FIELDS = {
    uniform_curl: {
      id: "uniform_curl",
      name: "一様回転場 F = a(−y, x, z)",
      formula: "F = a(−y, x, z),  rot F = (0, 0, 2a)",
      eval: (x, y, z, a) => [-a * y, a * x, a * z],
      curl: (_x, _y, _z, a) => [0, 0, 2 * a]
    },
    tilted_curl: {
      id: "tilted_curl",
      name: "傾斜渦場 F = a(−y + z, x − z, x y)",
      formula: "F = a(−y+z, x−z, xy),  rot F = a(x+1, 1−y, 2)",
      eval: (x, y, z, a) => [a * (-y + z), a * (x - z), a * x * y],
      curl: (x, y, _z, a) => [a * (x + 1), a * (1 - y), a * 2]
    },
    nonlinear_curl: {
      id: "nonlinear_curl",
      name: "非線形渦場 F = a(−y r², x r², x² − y²)",
      formula: "rot F = a(−2y, −2x, 4(x²+y²))",
      eval: (x, y, _z, a) => {
        const r2 = x * x + y * y;
        return [-a * y * r2, a * x * r2, a * (x * x - y * y)];
      },
      curl: (x, y, _z, a) => [-2 * a * y, -2 * a * x, 4 * a * (x * x + y * y)]
    }
  };

  /**
   * Evaluate Stokes's Theorem on a deformable paraboloid cap:
   *   z(x, y) = domeH * (1 - (x^2 + y^2) / R^2),  x^2 + y^2 <= R^2
   * Boundary C is always the circle x^2+y^2 = R^2 in z = 0 (CCW).
   */
  function evaluateStokesCap(field, R, domeH, strength) {
    // 1) Boundary circulation around z = 0, r = R
    const nC = 200;
    const dPh = (2 * Math.PI) / nC;
    let circulation = 0;
    for (let i = 0; i < nC; i++) {
      const ph = (i + 0.5) * dPh;
      const x = R * Math.cos(ph);
      const y = R * Math.sin(ph);
      const F = field.eval(x, y, 0, strength);
      const dx = -R * Math.sin(ph) * dPh;
      const dy = R * Math.cos(ph) * dPh;
      circulation += F[0] * dx + F[1] * dy;
    }

    // 2) Surface flux of rot F over the deformed paraboloid z = domeH * (1 - rho^2 / R^2)
    // dS = (-dz/dx, -dz/dy, 1) dx dy = (2*domeH*x/R^2, 2*domeH*y/R^2, 1) rho d_rho d_phi
    const nRho = 28;
    const nPhi = 56;
    const dRho = R / nRho;
    const dPhi = (2 * Math.PI) / nPhi;
    let curlFlux = 0;
    let surfaceArea = 0;

    for (let ir = 0; ir < nRho; ir++) {
      const rho = (ir + 0.5) * dRho;
      const z = domeH * (1 - (rho * rho) / (R * R));
      const dA = rho * dRho * dPhi;
      for (let ip = 0; ip < nPhi; ip++) {
        const ph = (ip + 0.5) * dPhi;
        const x = rho * Math.cos(ph);
        const y = rho * Math.sin(ph);
        const nx = (2 * domeH * x) / (R * R);
        const ny = (2 * domeH * y) / (R * R);
        const nz = 1;
        const rotF = field.curl(x, y, z, strength);
        curlFlux += (rotF[0] * nx + rotF[1] * ny + rotF[2] * nz) * dA;
        surfaceArea += Math.hypot(nx, ny, nz) * dA;
      }
    }

    return { circulation, curlFlux, surfaceArea };
  }

  /* ------------------------------------------------------------------------
     6. Orthogonal Curvilinear Coordinates (Cylindrical & Spherical)
     ------------------------------------------------------------------------ */
  function evalCurvilinear(mode, u1, u2, u3) {
    if (mode === "cylindrical") {
      // u1 = rho, u2 = phi (rad), u3 = z
      const rho = u1;
      const phi = u2;
      const z = u3;
      const cp = Math.cos(phi);
      const sp = Math.sin(phi);
      return {
        pos: [rho * cp, rho * sp, z],
        e1: [cp, sp, 0],
        e2: [-sp, cp, 0],
        e3: [0, 0, 1],
        h: [1, rho, 1],
        jacobian: rho,
        labels: ["e_ρ", "e_φ", "e_z"],
        hLabels: ["h_ρ = 1", `h_φ = ρ = ${rho.toFixed(2)}`, "h_z = 1"]
      };
    }
    // Spherical: u1 = r, u2 = theta (polar from +z), u3 = phi (azimuth from +x)
    const r = u1;
    const th = u2;
    const ph = u3;
    const st = Math.sin(th);
    const ct = Math.cos(th);
    const sp = Math.sin(ph);
    const cp = Math.cos(ph);
    return {
      pos: [r * st * cp, r * st * sp, r * ct],
      e1: [st * cp, st * sp, ct],
      e2: [ct * cp, ct * sp, -st],
      e3: [-sp, cp, 0],
      h: [1, r, r * st],
      jacobian: r * r * st,
      labels: ["e_r", "e_θ", "e_φ"],
      hLabels: [
        "h_r = 1",
        `h_θ = r = ${r.toFixed(2)}`,
        `h_φ = r sin θ = ${(r * st).toFixed(2)}`
      ]
    };
  }

  /* ------------------------------------------------------------------------
     7. Lightweight 3D Orbit Camera Projection (Z-up Mathematical Convention)
     ------------------------------------------------------------------------ */
  function project3D(pt, cam, width, height, scale) {
    // Rotate around Z by yaw, then tilt by pitch so Z points upward
    const cy = Math.cos(cam.yaw);
    const sy = Math.sin(cam.yaw);
    const cp = Math.cos(cam.pitch);
    const sp = Math.sin(cam.pitch);

    // Camera sits in the (+cos yaw, +sin yaw, +sin pitch) octant looking at origin
    const x1 = -pt[0] * sy + pt[1] * cy;
    const towardCam = pt[0] * cy + pt[1] * sy;
    const z1 = pt[2];

    const yScreen3 = z1 * cp - towardCam * sp;
    const zDepth = z1 * sp + towardCam * cp;

    const fov = 7.2;
    const persp = fov / (fov - zDepth * 0.42);
    const sx = width * 0.5 + x1 * scale * persp;
    const syScreen = height * 0.5 - yScreen3 * scale * persp;
    return { x: sx, y: syScreen, depth: zDepth, persp };
  }

  window.VC_MATH = {
    v3Add,
    v3Sub,
    v3Scale,
    v3Dot,
    v3Cross,
    v3Norm,
    v3Unit,
    FIELDS_2D,
    evalFieldSafe,
    lineIntegralPolyline,
    sampleQuadraticBezier,
    evaluateGreenDisk,
    CURVES_3D,
    evalFrenetFrame,
    computeCurveArcLength,
    GAUSS_FIELDS,
    evaluateGaussSphere,
    STOKES_FIELDS,
    evaluateStokesCap,
    evalCurvilinear,
    project3D
  };
})();
