/* ==========================================================================
   Vector Calculus Atlas — Comprehensive University Curriculum & Reference Data
   Exposes window.VC_DATA
   ========================================================================== */
(function () {
  "use strict";

  const STAGES = [
    { id: "all", label: "全12章", color: "var(--accent-primary)" },
    { id: 1, label: "Stage 1 · ベクトル幾何・曲線・勾配", color: "var(--stage-1)" },
    { id: 2, label: "Stage 2 · ナブラ・発散・回転・曲線座標", color: "var(--stage-2)" },
    { id: 3, label: "Stage 3 · 線積分・面積分と三大積分定理", color: "var(--stage-3)" },
    { id: 4, label: "Stage 4 · 物理応用と微分形式への統一", color: "var(--stage-4)" }
  ];

  const CHAPTERS = [
    {
      id: "ch1",
      num: "01",
      stage: 1,
      level: "高校数学C 〜 大学1年前期",
      title: "ベクトル代数・内積・外積・三重積",
      shortTitle: "ベクトル代数・内積・外積",
      subtitle: "射影・面積ベクトル・右ねじ・BAC-CAB 公式",
      summary:
        "3次元ユークリッド空間 $\\mathbb{R}^3$ におけるベクトルの演算体系を確立します。内積が「射影と直交」を、外積が「向き付き面積と回転軸」を、スカラー三重積が「符号付き体積」を表す幾何学的構造を、指標記法 $\\varepsilon_{ijk}$ まで見通して整理します。",
      labId: "lab-curve3d",
      labLabel: "3D曲線・直交フレーム実験室を見る",
      objectives: [
        "内積・外積の幾何学的定義と成分表示の完全な一致を説明できる",
        "スカラー三重積で平行六面体・四面体の体積と右手系を判定できる",
        "ベクトル三重積（BAC-CAB 公式）を式変形や物理公式の導出に使える"
      ],
      sections: [
        {
          heading: "内積（スカラー積）と外積（ベクトル積）",
          body:
            "右手系の正規直交基底 $\\{\\mathbf{e}_1, \\mathbf{e}_2, \\mathbf{e}_3\\}$ を用いると、任意のベクトル $\\mathbf{a}=(a_1,a_2,a_3)$ と $\\mathbf{b}=(b_1,b_2,b_3)$ に対して内積と外積が定義されます。外積 $\\mathbf{a}\\times\\mathbf{b}$ は両者に直交し、大きさは2つのベクトルが張る平行四辺形の面積 $\\|\\mathbf{a}\\|\\|\\mathbf{b}\\|\\sin\\theta$ に一致します。",
          formulas: [
            {
              caption: "内積・外積の定義と行列式表示",
              tex: "$$\\mathbf{a}\\cdot\\mathbf{b} = \\sum_{i=1}^3 a_i b_i = \\|\\mathbf{a}\\|\\|\\mathbf{b}\\|\\cos\\theta, \\qquad \\mathbf{a}\\times\\mathbf{b} = \\begin{vmatrix} \\mathbf{e}_1 & \\mathbf{e}_2 & \\mathbf{e}_3 \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{vmatrix}$$"
            },
            {
              caption: "反対称性とラグランジュの恒等式",
              tex: "$$\\mathbf{a}\\times\\mathbf{b} = -(\\mathbf{b}\\times\\mathbf{a}), \\qquad \\|\\mathbf{a}\\times\\mathbf{b}\\|^2 + (\\mathbf{a}\\cdot\\mathbf{b})^2 = \\|\\mathbf{a}\\|^2\\|\\mathbf{b}\\|^2$$"
            }
          ]
        },
        {
          heading: "スカラー三重積・ベクトル三重積・Levi-Civita 記号",
          body:
            "3本のベクトルが張る平行六面体の符号付き体積はスカラー三重積で与えられ、巡回置換に対して不変です。一方、外積は結合法則を満たさず、括弧の付け方で結果が変わるためベクトル三重積（BAC-CAB 公式）が不可欠になります。大学物理・工学ではアインシュタイン縮約と Levi-Civita 記号 $\\varepsilon_{ijk}$ を使うと煩雑な成分計算を一気に自動化できます。",
          formulas: [
            {
              caption: "スカラー三重積（巡回対称）とベクトル三重積（BAC-CAB）",
              tex: "$$\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c}) = \\mathbf{b}\\cdot(\\mathbf{c}\\times\\mathbf{a}) = \\mathbf{c}\\cdot(\\mathbf{a}\\times\\mathbf{b}) = \\det[\\mathbf{a},\\mathbf{b},\\mathbf{c}]$$"
            },
            {
              caption: "BAC-CAB 公式と縮約恒等式",
              tex: "$$\\mathbf{a}\\times(\\mathbf{b}\\times\\mathbf{c}) = (\\mathbf{a}\\cdot\\mathbf{c})\\mathbf{b} - (\\mathbf{a}\\cdot\\mathbf{b})\\mathbf{c}, \\qquad \\sum_{i=1}^3 \\varepsilon_{ijk}\\varepsilon_{imn} = \\delta_{jm}\\delta_{kn} - \\delta_{jn}\\delta_{km}$$"
            }
          ]
        }
      ],
      intuition:
        "外積は「2つのベクトルが張る面片（面積と向き）」を、3次元空間ならではの双対性（ホッジ双対）によって1本の法線ベクトルに翻訳したものです。この視点が第9章の面積要素ベクトル $d\\mathbf{S}$ や第12章の微分形式に直結します。",
      example: {
        title: "例題：四面体の体積とねじれ2直線の最短距離",
        problem:
          "$\\mathbf{a}=(1,2,0),\\ \\mathbf{b}=(0,1,3),\\ \\mathbf{c}=(2,0,1)$ が張る四面体の体積 $V$ を求めよ。",
        steps: [
          "まず外積 $\\mathbf{b}\\times\\mathbf{c} = (1\\cdot 1 - 3\\cdot 0,\\; 3\\cdot 2 - 0\\cdot 1,\\; 0\\cdot 0 - 1\\cdot 2) = (1, 6, -2)$ を計算する。",
          "次に内積 $\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c}) = 1\\cdot 1 + 2\\cdot 6 + 0\\cdot(-2) = 13$ を得る。",
          "平行六面体の体積は $|\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})| = 13$ なので、四面体の体積はその $1/6$ である $V = \\dfrac{13}{6}$。"
        ]
      },
      takeaway:
        "内積＝射影、外積＝向き付き面積、スカラー三重積＝符号付き体積。そして BAC-CAB と $\\varepsilon\\text{-}\\delta$ 恒等式が以後の全章の代数エンジンになります。"
    },

    {
      id: "ch2",
      num: "02",
      stage: 1,
      level: "大学1年",
      title: "空間曲線と微分幾何（フルネ＝セレの公式）",
      shortTitle: "空間曲線とフルネ＝セレ",
      subtitle: "弧長パラメータ・動標構 (T, N, B)・曲率と捩率",
      summary:
        "パラメータ表示された3次元空間曲線 $\\mathbf{r}(t)$ の速度・加速度・弧長を解析します。曲線と一緒に動く正規直交基底（フルネ＝セレ動標構 $\\mathbf{T},\\mathbf{N},\\mathbf{B}$）を導入し、空間曲線の形が「曲率 $\\kappa$」と「捩率 $\\tau$」の2つのスカラー関数で一意に決まること（曲線論の基本定理）を学びます。",
      labId: "lab-curve3d",
      labLabel: "ラボ3：3D空間曲線＆フルネ＝セレ実験室を開く",
      objectives: [
        "ベクトル値関数の積の微分（内積・外積）と定長ベクトルの直交性 $\\mathbf{u}\\cdot\\mathbf{u}'=0$ を証明できる",
        "弧長パラメータ $s$ を導入し、単位接線 $\\mathbf{T}$・主法線 $\\mathbf{N}$・従法線 $\\mathbf{B}$ を構成できる",
        "任意パラメータ $t$ から曲率 $\\kappa(t)$ と捩率 $\\tau(t)$ を計算できる"
      ],
      sections: [
        {
          heading: "ベクトル値関数の微分と弧長パラメータ",
          body:
            "空間曲線 $\\mathbf{r}(t)=(x(t),y(t),z(t))$ の微分 $\\mathbf{r}'(t)$ は接線速度ベクトルを与えます。速さ $\\|\\mathbf{r}'(t)\\|$ を積分した弧長 $s(t)$ で再パラメータ化すると、常に単位速さ $\\|d\\mathbf{r}/ds\\| = 1$ で走る「自然表示」が得られ、曲線の本質的な幾何形状だけを抽出できます。",
          formulas: [
            {
              caption: "弧長パラメータと単位接線ベクトル T",
              tex: "$$s(t) = \\int_{t_0}^{t} \\|\\mathbf{r}'(\\tau)\\|\\,d\\tau, \\qquad \\mathbf{T} = \\frac{d\\mathbf{r}}{ds} = \\frac{\\mathbf{r}'(t)}{\\|\\mathbf{r}'(t)\\|}$$"
            },
            {
              caption: "一定長ベクトルの微分は常に直交する",
              tex: "$$\\|\\mathbf{T}(s)\\|^2 = 1 \\implies \\frac{d}{ds}(\\mathbf{T}\\cdot\\mathbf{T}) = 2\\mathbf{T}\\cdot\\frac{d\\mathbf{T}}{ds} = 0 \\implies \\mathbf{T} \\perp \\frac{d\\mathbf{T}}{ds}$$"
            }
          ]
        },
        {
          heading: "フルネ＝セレ（Frenet–Serret）の公式",
          body:
            "$\\mathbf{T}$ の変化率の大きさが曲率 $\\kappa$、その向きが主法線 $\\mathbf{N}$、そして $\\mathbf{B}=\\mathbf{T}\\times\\mathbf{N}$ が従法線です。曲線の接触平面（$\\mathbf{T},\\mathbf{N}$ が張る平面）がどれだけ空間的にねじれて離脱するかを測る量が捩率 $\\tau$ であり、3本の基底の変化は歪対称行列で記述されます。",
          formulas: [
            {
              caption: "フルネ＝セレの微分方程式",
              tex: "$$\\frac{d}{ds}\\begin{pmatrix}\\mathbf{T}\\\\\\mathbf{N}\\\\\\mathbf{B}\\end{pmatrix} = \\begin{pmatrix} 0 & \\kappa & 0 \\\\ -\\kappa & 0 & \\tau \\\\ 0 & -\\tau & 0 \\end{pmatrix}\\begin{pmatrix}\\mathbf{T}\\\\\\mathbf{N}\\\\\\mathbf{B}\\end{pmatrix}$$"
            },
            {
              caption: "一般パラメータ t における曲率 κ と捩率 τ の計算公式",
              tex: "$$\\kappa(t) = \\frac{\\|\\mathbf{r}'(t)\\times\\mathbf{r}''(t)\\|}{\\|\\mathbf{r}'(t)\\|^3}, \\qquad \\tau(t) = \\frac{(\\mathbf{r}'(t)\\times\\mathbf{r}''(t))\\cdot\\mathbf{r}'''(t)}{\\|\\mathbf{r}'(t)\\times\\mathbf{r}''(t)\\|^2}$$"
            }
          ]
        }
      ],
      intuition:
        "ジェットコースターに乗っている自分を想像してください。進行方向が $\\mathbf{T}$、カーブの内側へ引っ張られる遠心力の反対向きが $\\mathbf{N}$、座席の背もたれから頭上へ伸びる軸が $\\mathbf{B}$ です。曲率の逆数 $R=1/\\kappa$ はその瞬間カーブに最もよく密着する「接触円」の半径に一致します。",
      example: {
        title: "例題：常螺旋の曲率と捩率",
        problem:
          "常螺旋 $\\mathbf{r}(t) = (a\\cos t,\\; a\\sin t,\\; bt)$（$a>0$）の曲率 $\\kappa$ と捩率 $\\tau$ を求めよ。",
        steps: [
          "$\\mathbf{r}' = (-a\\sin t, a\\cos t, b)$ より速さは $\\|\\mathbf{r}'\\| = \\sqrt{a^2+b^2}$（一定）。",
          "$\\mathbf{r}'' = (-a\\cos t, -a\\sin t, 0)$、$\\mathbf{r}''' = (a\\sin t, -a\\cos t, 0)$ を求める。",
          "外積 $\\mathbf{r}'\\times\\mathbf{r}'' = (ab\\sin t, -ab\\cos t, a^2)$ の大きさは $a\\sqrt{a^2+b^2}$。",
          "公式に代入すると $\\kappa = \\dfrac{a}{a^2+b^2}$、$\\tau = \\dfrac{b}{a^2+b^2}$。どちらも $t$ によらない定数であり、$b=0$ で平面円（$\\kappa=1/a,\\ \\tau=0$）に帰着する。"
        ]
      },
      takeaway:
        "空間曲線の加速度は $\\mathbf{a} = \\ddot{s}\\mathbf{T} + \\kappa\\dot{s}^2\\mathbf{N}$（接線加速度＋法線向心加速度）に分解され、曲率 $\\kappa$ と捩率 $\\tau$ が空間形状を完全に決定します。"
    },

    {
      id: "ch3",
      num: "03",
      stage: 1,
      level: "大学1年",
      title: "スカラー場・ベクトル場・方向微分と勾配 (grad)",
      shortTitle: "スカラー場と勾配 (grad)",
      subtitle: "等位面・最急上昇方向・接平面・連鎖律",
      summary:
        "空間の各点に数値を割り当てる「スカラー場 $\\phi(\\mathbf{r})$」と、矢印を割り当てる「ベクトル場 $\\mathbf{F}(\\mathbf{r})$」を導入します。スカラー場の変化率をあらゆる方向へ一般化する「方向微分」から、最も急な登り坂を指し示す勾配ベクトル $\\nabla\\phi = \\operatorname{grad}\\phi$ の幾何学的本質を理解します。",
      labId: "lab-field2d",
      labLabel: "ラボ1：2Dベクトル場・勾配ポテンシャル実験室を開く",
      objectives: [
        "方向微分が勾配との内積 $D_{\\mathbf{u}}\\phi = \\nabla\\phi\\cdot\\mathbf{u}$ で表されることを連鎖律から導ける",
        "勾配 $\\nabla\\phi$ が「等位面に直交し、最急上昇方向を向く」ことを証明できる",
        "陰関数表示された曲面 $\\phi(x,y,z)=c$ の法線ベクトルと接平面の方程式を求められる"
      ],
      sections: [
        {
          heading: "勾配（グラディエント）と全微分",
          body:
            "温度分布や電位のようなスカラー場 $\\phi(x,y,z)$ を少しだけ変位 $d\\mathbf{r}=(dx,dy,dz)$ したときの変化量 $d\\phi$ は、勾配ベクトル $\\nabla\\phi$ との内積として美しく書けます。単位ベクトル $\\mathbf{u}$ 方向への変化率（方向微分）は $D_{\\mathbf{u}}\\phi = \\nabla\\phi\\cdot\\mathbf{u} = \\|\\nabla\\phi\\|\\cos\\theta$ となるため、$\\theta=0$ すなわち $\\mathbf{u}$ が $\\nabla\\phi$ と同じ向きのとき変化率が最大になります。",
          formulas: [
            {
              caption: "勾配ベクトル・全微分・方向微分",
              tex: "$$\\operatorname{grad}\\phi = \\nabla\\phi = \\left(\\frac{\\partial\\phi}{\\partial x},\\; \\frac{\\partial\\phi}{\\partial y},\\; \\frac{\\partial\\phi}{\\partial z}\\right), \\qquad d\\phi = \\nabla\\phi\\cdot d\\mathbf{r}, \\qquad D_{\\mathbf{u}}\\phi = \\nabla\\phi\\cdot\\mathbf{u}$$"
            }
          ]
        },
        {
          heading: "等位面への直交性と接平面",
          body:
            "等位面 $\\phi(x,y,z) = c$ 上を走る任意の曲線 $\\mathbf{r}(t)$ に沿って合成微分すると $\\frac{d}{dt}\\phi(\\mathbf{r}(t)) = \\nabla\\phi(\\mathbf{r}(t))\\cdot\\mathbf{r}'(t) = 0$ が成り立ちます。すなわち、$\\nabla\\phi$ は等位面上のすべての接線に直交する「法線ベクトル」です。物理学で電場が $\\mathbf{E}=-\\nabla V$ と書かれ電気力線が等電位面と直交する理由がまさにこれです。",
          formulas: [
            {
              caption: "点 P₀ における等位面 φ(x,y,z) = c の接平面方程式",
              tex: "$$\\nabla\\phi(\\mathbf{r}_0)\\cdot(\\mathbf{r} - \\mathbf{r}_0) = 0$$"
            }
          ]
        }
      ],
      intuition:
        "地形図の等高線を思い浮かべてください。等高線に垂直に交わり、しかも等高線の間隔が狭い急斜面ほど長い矢印になるのが勾配 $\\nabla\\phi$ です。機械学習の「勾配降下法」も、損失関数 $L(\\boldsymbol{\\theta})$ に対して $-\\nabla L$ 方向へ下り続けるアルゴリズムにほかなりません。",
      example: {
        title: "例題：楕円面の接平面と方向微分",
        problem:
          "曲面 $\\phi(x,y,z)=x^2+2y^2+3z^2=6$ 上の点 $P_0(1,1,1)$ における接平面の方程式と、方向 $\\mathbf{v}=(2,-1,2)$ への方向微分を求めよ。",
        steps: [
          "勾配を計算する：$\\nabla\\phi = (2x,\\; 4y,\\; 6z)$。点 $P_0(1,1,1)$ で $\\nabla\\phi(P_0) = (2, 4, 6)$。",
          "接平面の方程式：$2(x-1)+4(y-1)+6(z-1)=0 \\iff x+2y+3z=6$。",
          "方向ベクトルを単位化する：$\\mathbf{u} = \\mathbf{v}/\\|\\mathbf{v}\\| = \\frac{1}{3}(2,-1,2)$。",
          "方向微分：$D_{\\mathbf{u}}\\phi(P_0) = (2,4,6)\\cdot\\frac{1}{3}(2,-1,2) = \\frac{4-4+12}{3} = 4$。"
        ]
      },
      takeaway:
        "$\\nabla\\phi$ は「1次元の導関数 $f'(x)$」の多次元版であり、等位面への法線・最急上昇方向・全微分の3つの顔を同時に持っています。"
    },

    {
      id: "ch4",
      num: "04",
      stage: 2,
      level: "大学1年後期 〜 2年",
      title: "発散 (div) と回転 (rot / curl)",
      shortTitle: "発散 (div) と回転 (rot)",
      subtitle: "湧き出し・吸い込み・局所渦度・ソレノイダル場",
      summary:
        "ベクトル場 $\\mathbf{F}$ の局所的な振る舞いを測定する2つの微分演算子「発散 $\\nabla\\cdot\\mathbf{F}$」と「回転 $\\nabla\\times\\mathbf{F}$」を定義します。成分計算の暗記にとどまらず、微小体積からの湧き出し・微小水車の回転という物理的・幾何学的意味を直感的に掴みます。",
      labId: "lab-field2d",
      labLabel: "ラボ1：プローブ水車で div / rot を体感する",
      objectives: [
        "発散 $\\nabla\\cdot\\mathbf{F}$ が単位体積あたりの正味湧き出し量であることを説明できる",
        "回転 $\\nabla\\times\\mathbf{F}$ が局所的な渦の強さと回転軸（角速度の2倍）を表すことを理解できる",
        "ソレノイダル場（$\\nabla\\cdot\\mathbf{F}=0$）と渦なし場（$\\nabla\\times\\mathbf{F}=\\mathbf{0}$）を判定できる"
      ],
      sections: [
        {
          heading: "発散（ダイバージェンス：div）",
          body:
            "ナブラ演算子 $\\nabla = (\\partial_x, \\partial_y, \\partial_z)$ とベクトル場 $\\mathbf{F}=(F_x, F_y, F_z)$ の「形式的」内積が発散です。流体で言えば、ある点の周囲の微小な箱から流れ出る量から流れ込む量を引いた「湧き出し密度」を表し、結果はスカラー場になります。",
          formulas: [
            {
              caption: "発散の成分定義と座標に依存しない極限定義",
              tex: "$$\\operatorname{div}\\mathbf{F} = \\nabla\\cdot\\mathbf{F} = \\frac{\\partial F_x}{\\partial x} + \\frac{\\partial F_y}{\\partial y} + \\frac{\\partial F_z}{\\partial z} = \\lim_{|V|\\to 0}\\frac{1}{|V|}\\iint_{\\partial V} \\mathbf{F}\\cdot d\\mathbf{S}$$"
            }
          ]
        },
        {
          heading: "回転（ローテーション / カール：rot / curl）",
          body:
            "$\\nabla$ と $\\mathbf{F}$ の形式的外積が回転であり、結果はベクトル場になります。任意の単位法線 $\\mathbf{n}$ 方向の成分 $(\\nabla\\times\\mathbf{F})\\cdot\\mathbf{n}$ は、$\\mathbf{n}$ に垂直な微小閉曲線に沿う単位面積あたりの循環を表します。剛体が角速度 $\\boldsymbol{\\omega}$ で回転する速度場 $\\mathbf{v}=\\boldsymbol{\\omega}\\times\\mathbf{r}$ では、$\\nabla\\times\\mathbf{v} = 2\\boldsymbol{\\omega}$ となります。",
          formulas: [
            {
              caption: "回転の行列式表示と極限定義",
              tex: "$$\\operatorname{rot}\\mathbf{F} = \\nabla\\times\\mathbf{F} = \\begin{vmatrix} \\mathbf{e}_x & \\mathbf{e}_y & \\mathbf{e}_z \\\\ \\partial_x & \\partial_y & \\partial_z \\\\ F_x & F_y & F_z \\end{vmatrix} = \\left(\\frac{\\partial F_z}{\\partial y}-\\frac{\\partial F_y}{\\partial z},\\; \\frac{\\partial F_x}{\\partial z}-\\frac{\\partial F_z}{\\partial x},\\; \\frac{\\partial F_y}{\\partial x}-\\frac{\\partial F_x}{\\partial y}\\right)$$"
            },
            {
              caption: "面積あたりの循環としての回転",
              tex: "$$(\\nabla\\times\\mathbf{F})\\cdot\\mathbf{n} = \\lim_{|S|\\to 0}\\frac{1}{|S|}\\oint_{\\partial S}\\mathbf{F}\\cdot d\\mathbf{r}$$"
            }
          ]
        }
      ],
      intuition:
        "流れの中に「極小の風船」を置いたとき膨らむなら $\\operatorname{div}>0$、縮むなら $\\operatorname{div}<0$。「極小の水車」を置いたとき反時計回りに回るなら $\\operatorname{rot}_z > 0$ です。ラボ1で実際にプローブをドラッグすると、直線状の剪断流 $\\mathbf{F}=(y,0)$ でも水車がぐるぐる回る様子を一目で確認できます！",
      example: {
        title: "例題：中心力場 r / rᵖ の発散と回転",
        problem:
          "$\\mathbf{r}=(x,y,z),\\ r=\\|\\mathbf{r}\\|>0$ に対し、$\\mathbf{F}(\\mathbf{r}) = \\dfrac{\\mathbf{r}}{r^p}$ の発散と回転を計算せよ。",
        steps: [
          "$\\frac{\\partial r}{\\partial x} = \\frac{x}{r}$ を用いて $\\frac{\\partial}{\\partial x}(x r^{-p}) = r^{-p} - p x^2 r^{-p-2}$。",
          "$x,y,z$ について足し合わせると $\\nabla\\cdot\\mathbf{F} = 3 r^{-p} - p(x^2+y^2+z^2)r^{-p-2} = (3 - p)r^{-p}$。",
          "特に $p=3$（万有引力・クーロン力と同じ逆二乗場）のとき、原点以外のすべての点で $\\nabla\\cdot(\\mathbf{r}/r^3) = 0$ となる！",
          "回転は対称性より $\\frac{\\partial}{\\partial y}(z r^{-p}) - \\frac{\\partial}{\\partial z}(y r^{-p}) = -p y z r^{-p-2} + p z y r^{-p-2} = 0$ となり、すべての $p$ で $\\nabla\\times\\mathbf{F} = \\mathbf{0}$。"
        ]
      },
      takeaway:
        "3次元空間で $1/r^2$ に反比例する中心力場（$p=3$）だけは原点以外で $\\operatorname{div}=0$ かつ $\\operatorname{rot}=\\mathbf{0}$。これが静電場・重力場とガウスの法則の核心です。"
    },

    {
      id: "ch5",
      num: "05",
      stage: 2,
      level: "大学2年",
      title: "ラプラシアンとベクトル解析の恒等式",
      shortTitle: "ラプラシアンと恒等式",
      subtitle: "調和関数・2大ゼロ恒等式・ベクトルラプラシアン",
      summary:
        "$\\operatorname{grad},\\ \\operatorname{div},\\ \\operatorname{rot}$ を2回組み合わせると、数学と物理学の根幹をなす法則が現れます。とりわけ「$\\operatorname{rot}(\\operatorname{grad}\\phi)=\\mathbf{0}$」「$\\operatorname{div}(\\operatorname{rot}\\mathbf{A})=0$」という2大ゼロ恒等式と、拡散・波動・静電ポテンシャルを支配するラプラシアン $\\Delta = \\nabla^2$ を徹底整理します。",
      labId: "lab-field2d",
      labLabel: "ラボ1で勾配場 (rot=0) と渦場 (div=0) を比較",
      objectives: [
        "2大ゼロ恒等式 $\\nabla\\times(\\nabla\\phi)=\\mathbf{0}$ と $\\nabla\\cdot(\\nabla\\times\\mathbf{A})=0$ を偏微分の可換性から証明できる",
        "ラプラシアン $\\Delta\\phi$ が「周囲の平均値とのズレ」を測る演算子であることを直感的に理解できる",
        "ベクトルラプラシアン公式 $\\nabla\\times(\\nabla\\times\\mathbf{A}) = \\nabla(\\nabla\\cdot\\mathbf{A}) - \\Delta\\mathbf{A}$ を波動方程式導出に使える"
      ],
      sections: [
        {
          heading: "2大ゼロ恒等式（完全系列の構造）",
          body:
            "$C^2$ 級の滑らかな場では偏微分の順序交換 $\\partial_x\\partial_y = \\partial_y\\partial_x$ が成り立つため、$\\operatorname{grad} \\to \\operatorname{rot} \\to \\operatorname{div}$ の連鎖において2回続けて作用させると必ずゼロになります。これはポテンシャル存在条件（第7章・第11章）および微分形式の $d^2=0$（第12章）の直接の原型です。",
          formulas: [
            {
              caption: "ベクトル解析の2大ゼロ恒等式",
              tex: "$$\\nabla\\times(\\nabla\\phi) = \\mathbf{0} \\quad (\\text{勾配場は必ず渦なし}), \\qquad \\nabla\\cdot(\\nabla\\times\\mathbf{A}) = 0 \\quad (\\text{回転場は必ず湧き出しなし})$$"
            }
          ]
        },
        {
          heading: "スカラー＆ベクトル・ラプラシアンと積の微分公式",
          body:
            "勾配の発散 $\\Delta\\phi = \\nabla\\cdot(\\nabla\\phi) = \\partial_x^2\\phi + \\partial_y^2\\phi + \\partial_z^2\\phi$ がラプラシアンです。$\\Delta\\phi = 0$ を満たす関数を調和関数と呼び、球面上の平均値が中心の値に厳密一致します。また、マクスウェル方程式から光波を導く際に不可欠なのが「回転の回転」公式です。",
          formulas: [
            {
              caption: "回転の回転（ベクトルラプラシアン恒等式）",
              tex: "$$\\nabla\\times(\\nabla\\times\\mathbf{A}) = \\nabla(\\nabla\\cdot\\mathbf{A}) - \\nabla^2\\mathbf{A}$$"
            },
            {
              caption: "頻出する積の微分公式",
              tex: "$$\\nabla\\cdot(\\phi\\mathbf{F}) = (\\nabla\\phi)\\cdot\\mathbf{F} + \\phi(\\nabla\\cdot\\mathbf{F}), \\qquad \\nabla\\times(\\phi\\mathbf{F}) = (\\nabla\\phi)\\times\\mathbf{F} + \\phi(\\nabla\\times\\mathbf{F})$$"
            },
            {
              caption: "外積の発散（ポインティング定理で使用）",
              tex: "$$\\nabla\\cdot(\\mathbf{A}\\times\\mathbf{B}) = (\\nabla\\times\\mathbf{A})\\cdot\\mathbf{B} - \\mathbf{A}\\cdot(\\nabla\\times\\mathbf{B})$$"
            }
          ]
        }
      ],
      intuition:
        "1次元での2階微分 $f''(x)$ は「グラフの曲がり具合（周囲の平均より自分が窪んでいれば正、尖っていれば負）」を測ります。ラプラシアン $\\Delta\\phi$ はまさにその3次元版。熱伝導方程式 $\\partial_t u = \\alpha\\Delta u$ が「周囲より冷たい場所は温まり、熱い場所は冷める」ことを意味する理由もここにあります。",
      example: {
        title: "例題：3次元基本解 1/r のラプラシアン",
        problem:
          "$r=\\sqrt{x^2+y^2+z^2}>0$ のとき、$\\phi(\\mathbf{r}) = 1/r$ がラプラス方程式 $\\Delta(1/r)=0$ を満たすことを示せ。",
        steps: [
          "まず勾配を計算する：$\\nabla(1/r) = \\left(-\\frac{x}{r^3}, -\\frac{y}{r^3}, -\\frac{z}{r^3}\\right) = -\\dfrac{\\mathbf{r}}{r^3}$。",
          "第4章の例題（$p=3$ の中心力場）より、$r>0$ において $\\nabla\\cdot(\\mathbf{r}/r^3) = (3-3)r^{-3} = 0$。",
          "よって $r>0$ では $\\Delta(1/r) = -\\nabla\\cdot(\\mathbf{r}/r^3) = 0$（調和関数）。なお原点まで含めた超関数の意味では $\\Delta(1/r) = -4\\pi\\delta(\\mathbf{r})$ となる。"
        ]
      },
      takeaway:
        "2大ゼロ恒等式と $\\nabla\\times(\\nabla\\times\\mathbf{A}) = \\nabla(\\nabla\\cdot\\mathbf{A}) - \\Delta\\mathbf{A}$ は、電磁気学・流体力学・量子力学すべてに繰り返し登場する最重要ツールです。"
    },

    {
      id: "ch6",
      num: "06",
      stage: 2,
      level: "大学2年",
      title: "直交曲線座標（円柱座標・球座標・スケール因子）",
      shortTitle: "直交曲線座標とヤコビアン",
      subtitle: "スケール因子 hᵢ・動基底の微分・球座標ラプラシアン",
      summary:
        "円筒対称や球対称な物理問題では、デカルト座標 $(x,y,z)$ よりも円柱座標 $(\\rho,\\varphi,z)$ や球座標 $(r,\\theta,\\varphi)$ が圧倒的に威力を発揮します。しかし曲線座標では単位基底ベクトル自体が場所によって回転するため、スケール因子（ラメ係数）$h_1, h_2, h_3$ を用いた統一公式をマスターすることが不可欠です。",
      labId: "lab-curvilinear",
      labLabel: "ラボ5：円柱・球座標＆体積要素 dV ラボを開く",
      objectives: [
        "スケール因子 $h_i = \\|\\partial\\mathbf{r}/\\partial u_i\\|$ と体積要素 $dV = h_1 h_2 h_3\\,du_1 du_2 du_3$ を導出できる",
        "一般直交曲線座標における $\\operatorname{grad},\\ \\operatorname{div},\\ \\operatorname{rot},\\ \\Delta$ の統一公式を運用できる",
        "球座標のラプラシアンと円柱座標の基底ベクトル微分を正確に扱える"
      ],
      sections: [
        {
          heading: "スケール因子（ラメ係数）と計量線素",
          body:
            "座標曲線がいたる所で互いに直交する曲線座標 $(u_1,u_2,u_3)$ では、座標を微小量 $du_i$ だけ動かしたときの実距離は $h_i\\,du_i$ となります。この伸縮率 $h_i = \\|\\partial\\mathbf{r}/\\partial u_i\\|$ をスケール因子と呼び、微小直方体の体積（ヤコビアン）は $dV = h_1 h_2 h_3\\,du_1 du_2 du_3$ で与えられます。",
          formulas: [
            {
              caption: "線素・正規直交基底・体積要素（ヤコビアン）",
              tex: "$$ds^2 = h_1^2 du_1^2 + h_2^2 du_2^2 + h_3^2 du_3^2, \\qquad \\mathbf{e}_i = \\frac{1}{h_i}\\frac{\\partial\\mathbf{r}}{\\partial u_i}, \\qquad dV = h_1 h_2 h_3\\,du_1 du_2 du_3$$"
            },
            {
              caption: "円柱座標 (ρ, φ, z) と球座標 (r, θ, φ) のスケール因子",
              tex: "$$\\text{円柱}:\\ (h_\\rho, h_\\varphi, h_z) = (1,\\; \\rho,\\; 1), \\qquad \\text{球}:\\ (h_r, h_\\theta, h_\\varphi) = (1,\\; r,\\; r\\sin\\theta)$$"
            }
          ]
        },
        {
          heading: "一般直交曲線座標での grad / div / rot / ラプラシアン",
          body:
            "3つのスケール因子 $(h_1,h_2,h_3)$ さえ分かれば、すべての微分演算子を1組の統一公式に代入するだけで任意の直交曲線座標の式を即座に復元できます。暗記の負担を劇的に減らす最強の公式群です。",
          formulas: [
            {
              caption: "勾配・発散の統一公式",
              tex: "$$\\nabla\\phi = \\sum_{i=1}^3 \\frac{1}{h_i}\\frac{\\partial\\phi}{\\partial u_i}\\mathbf{e}_i, \\qquad \\nabla\\cdot\\mathbf{F} = \\frac{1}{h_1 h_2 h_3}\\sum_{i=1}^3 \\frac{\\partial}{\\partial u_i}\\!\\left(\\frac{h_1 h_2 h_3}{h_i} F_i\\right)$$"
            },
            {
              caption: "回転とラプラシアンの統一公式",
              tex: "$$\\nabla\\times\\mathbf{F} = \\frac{1}{h_1 h_2 h_3}\\begin{vmatrix} h_1\\mathbf{e}_1 & h_2\\mathbf{e}_2 & h_3\\mathbf{e}_3 \\\\ \\partial_{u_1} & \\partial_{u_2} & \\partial_{u_3} \\\\ h_1 F_1 & h_2 F_2 & h_3 F_3 \\end{vmatrix}, \\qquad \\Delta\\phi = \\frac{1}{h_1 h_2 h_3}\\sum_{i=1}^3\\frac{\\partial}{\\partial u_i}\\!\\left(\\frac{h_1 h_2 h_3}{h_i^2}\\frac{\\partial\\phi}{\\partial u_i}\\right)$$"
            }
          ]
        }
      ],
      intuition:
        "地球儀の緯線と経線を思い浮かべてください。経度 $\\varphi$ を $1^\\circ$ 動かした距離は赤道（$\\theta=90^\\circ$）では最大 $r\\,d\\varphi$ ですが、北極付近（$\\theta\\to 0$）では $r\\sin\\theta\\,d\\varphi \\to 0$ に縮みます。まさにこの幾何学的伸縮がスケール因子 $h_\\varphi = r\\sin\\theta$ です。",
      example: {
        title: "例題：球座標ラプラシアンから球対称調和関数を導く",
        problem:
          "$\\phi$ が半径 $r$ のみに依存するとき、球座標ラプラシアンを用いて $\\Delta\\phi(r)=0$ の一般解を求めよ。",
        steps: [
          "統一公式に $(h_r,h_\\theta,h_\\varphi)=(1, r, r\\sin\\theta)$ を代入すると、動径部分は $\\Delta\\phi = \\dfrac{1}{r^2}\\dfrac{d}{dr}\\!\\left(r^2\\dfrac{d\\phi}{dr}\\right) = 0$。",
          "1回積分すると $r^2\\dfrac{d\\phi}{dr} = C_1 \\implies \\dfrac{d\\phi}{dr} = \\dfrac{C_1}{r^2}$。",
          "もう1回積分すると $\\phi(r) = -\\dfrac{C_1}{r} + C_2$。静電ポテンシャルや重力ポテンシャルが必ず $1/r$ 型になる必然性がここから従う！"
        ]
      },
      takeaway:
        "円柱座標 $(1,\\rho,1)$・球座標 $(1,r,r\\sin\\theta)$ のスケール因子と統一公式さえ覚えれば、試験で球座標の $\\operatorname{div},\\ \\operatorname{rot},\\ \\Delta$ を二度と丸暗記する必要はありません。"
    },

    {
      id: "ch7",
      num: "07",
      stage: 3,
      level: "大学2年",
      title: "線積分・保存場とスカラーポテンシャル",
      shortTitle: "線積分と保存場",
      subtitle: "仕事と循環・経路独立性の4同値条件・穴あき領域の罠",
      summary:
        "ここからベクトル解析の後半「積分論」に入ります。曲線 $C$ に沿ってベクトル場 $\\mathbf{F}$ の接線成分を足し合わせる「線積分 $\\int_C \\mathbf{F}\\cdot d\\mathbf{r}$」を定義し、始点と終点だけで値が決まる「保存場（勾配場）」の必要十分条件と、トポロジー（単連結性）が果たす決定的な役割を学びます。",
      labId: "lab-line-green",
      labLabel: "ラボ2：線積分・経路独立性＆グリーン実験室を開く",
      objectives: [
        "パラメータ表示を用いてスカラー線積分とベクトル線積分（仕事・循環）を計算できる",
        "保存場・経路独立・閉曲線積分ゼロ・スカラーポテンシャル存在の4同値条件を説明できる",
        "単連結でない穴あき領域では $\\nabla\\times\\mathbf{F}=\\mathbf{0}$ でも保存場にならない反例を挙げられる"
      ],
      sections: [
        {
          heading: "線積分の定義と勾配の基本定理",
          body:
            "曲線 $C: \\mathbf{r}(t)\\ (a\\le t\\le b)$ に沿って力場 $\\mathbf{F}$ がなす仕事は線積分で表されます。特に $\\mathbf{F}=\\nabla\\phi$ と書ける保存場では、途中の経路の形によらず端点でのポテンシャル差だけで積分値が決まります。これは1次元微積分の基本定理の直接の一般化です。",
          formulas: [
            {
              caption: "ベクトル場の線積分と勾配の基本定理",
              tex: "$$\\int_C \\mathbf{F}\\cdot d\\mathbf{r} = \\int_a^b \\mathbf{F}(\\mathbf{r}(t))\\cdot\\mathbf{r}'(t)\\,dt, \\qquad \\int_C \\nabla\\phi\\cdot d\\mathbf{r} = \\phi(\\mathbf{r}(b)) - \\phi(\\mathbf{r}(a))$$"
            }
          ]
        },
        {
          heading: "保存場の同値条件と単連結領域（ポアンカレの補題）",
          body:
            "領域 $U$ で連続微分可能なベクトル場 $\\mathbf{F}$ について、(1) ある $\\phi$ で $\\mathbf{F}=\\nabla\\phi$、(2) 任意の2点間の線積分が経路に依らない、(3) 任意の閉曲線で $\\oint_C \\mathbf{F}\\cdot d\\mathbf{r}=0$ の3条件は常に同値です。さらに $U$ が穴のない「単連結領域」であれば、局所条件 (4) $\\nabla\\times\\mathbf{F}=\\mathbf{0}$ もこれらと同値になります。",
          formulas: [
            {
              caption: "穴あき領域での有名な反例（単連結性の必要性）",
              tex: "$$\\mathbf{F}(x,y) = \\left(\\frac{-y}{x^2+y^2},\\; \\frac{x}{x^2+y^2}\\right) \\implies \\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y} = 0 \\ (r>0), \\quad \\text{しかし}\\ \\oint_{x^2+y^2=1} \\mathbf{F}\\cdot d\\mathbf{r} = 2\\pi \\neq 0$$"
            }
          ]
        }
      ],
      intuition:
        "重力場で山を登るとき、どの登山道を選んでも重力に逆らってする仕事は「山頂と麓の標高差」だけで決まります（保存場）。ところがらせん階段のように1周すると高さが $2\\pi$ 増えてしまう偏角関数 $\\theta=\\arctan(y/x)$ は原点に穴があるため1価関数になれず、局所的に渦なしでも一周すると仕事が残るのです。",
      example: {
        title: "例題：保存場の判定とスカラーポテンシャルの構成",
        problem:
          "$\\mathbf{F} = (2xy + z^3,\\; x^2 + 2y,\\; 3xz^2)$ が保存場であることを確かめ、点 $(0,0,0)$ から $(1,2,1)$ への線積分を求めよ。",
        steps: [
          "回転を計算する：$\\nabla\\times\\mathbf{F} = (0-0,\\; 3z^2-3z^2,\\; 2x-2x) = \\mathbf{0}$。領域は $\\mathbb{R}^3$ 全体（単連結）なので保存場である。",
          "$\\partial_x\\phi = 2xy+z^3$ を $x$ で積分：$\\phi = x^2y + xz^3 + g(y,z)$。",
          "$\\partial_y\\phi = x^2 + g_y = x^2+2y \\implies g_y = 2y \\implies g(y,z) = y^2 + h(z)$。",
          "$\\partial_z\\phi = 3xz^2 + h'(z) = 3xz^2 \\implies h'(z)=0$。よって $\\phi(x,y,z) = x^2y + xz^3 + y^2$。",
          "勾配の基本定理より $\\int_C \\mathbf{F}\\cdot d\\mathbf{r} = \\phi(1,2,1) - \\phi(0,0,0) = (2+1+4) - 0 = 7$。"
        ]
      },
      takeaway:
        "保存場なら複雑な曲線パラメータ積分を一切せずに $\\phi(B)-\\phi(A)$ の引き算だけで瞬殺できます。ただし領域の単連結性チェックを忘れずに！"
    },

    {
      id: "ch8",
      num: "08",
      stage: 3,
      level: "大学2年",
      title: "グリーンの定理（2次元平面の循環と発散）",
      shortTitle: "グリーンの定理",
      subtitle: "境界線積分＝内部二重積分・発散形式・面積公式",
      summary:
        "2次元平面上の有界領域 $D$ の「内部の微小な渦（回転）の総和」が、領域の「外周 $\\partial D$ に沿う循環（線積分）」に厳密一致するというグリーンの定理を学びます。これは3次元のストークスの定理とガウスの発散定理の両方の2次元プロトタイプであり、複雑な線積分や図形面積の計算に絶大な力を発揮します。",
      labId: "lab-line-green",
      labLabel: "ラボ2でグリーンの定理を数値検証する",
      objectives: [
        "グリーンの定理の「循環（回転）形式」と「法線流束（発散）形式」を相互に書き換えられる",
        "面積公式 $S = \\frac{1}{2}\\oint_{\\partial D}(x\\,dy - y\\,dx)$ で閉曲線の囲む面積を求められる",
        "内部に穴のある領域に対し、外周（反時計回り）と内周（時計回り）の向き付けを適用できる"
      ],
      sections: [
        {
          heading: "グリーンの定理：2つの顔（循環形式・発散形式）",
          body:
            "領域 $D$ を進行方向の左手に見て境界 $\\partial D$ を1周する向きを正の向き（外周は反時計回り）とします。接線成分を積分すれば内部の2次元回転（渦度）の二重積分に、外向き法線成分を積分すれば内部の2次元発散の二重積分に一致します。",
          formulas: [
            {
              caption: "グリーンの定理（循環・回転形式）",
              tex: "$$\\oint_{\\partial D} (P\\,dx + Q\\,dy) = \\iint_D \\left(\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}\\right) dx\\,dy$$"
            },
            {
              caption: "グリーンの定理（法線流束・発散形式）と面積公式",
              tex: "$$\\oint_{\\partial D} \\mathbf{F}\\cdot\\mathbf{n}\\,ds = \\iint_D (\\nabla\\cdot\\mathbf{F})\\,dA, \\qquad \\operatorname{Area}(D) = \\frac{1}{2}\\oint_{\\partial D} (x\\,dy - y\\,dx)$$"
            }
          ]
        },
        {
          heading: "なぜ成り立つのか？——内部辺の相殺と穴のある領域",
          body:
            "領域 $D$ を無数の微小長方形に分割すると、隣り合う長方形の共有辺では線積分の向きが互いに逆になるため、内部の辺はすべて完全に打ち消し合い、一番外側の境界 $\\partial D$ だけが残ります。領域に穴がある場合は、切り込み（スリット）を入れて連結すると、外周は反時計回り・内孔は時計回りの和として同じ定理が成立します。",
          formulas: [
            {
              caption: "多重連結領域（穴あり）のグリーンの定理",
              tex: "$$\\iint_D \\left(\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}\\right)dA = \\oint_{C_{\\text{外}}(\\text{CCW})} \\mathbf{F}\\cdot d\\mathbf{r} + \\oint_{C_{\\text{内}}(\\text{CW})} \\mathbf{F}\\cdot d\\mathbf{r}$$"
            }
          ]
        }
      ],
      intuition:
        "小さな歯車を領域 $D$ 全体にぎっしり敷き詰めてすべて同じ向きに回すと、内側の噛み合い部分は隣と逆方向に擦れ合って相殺され、結局いちばん外側の縁だけがぐるりと回転します。それが「内部の局所回転の総和 ＝ 境界の循環」の本質です。",
      example: {
        title: "例題：アステロイド曲線の囲む面積",
        problem:
          "アステロイド $\\mathbf{r}(t)=(a\\cos^3 t,\\; a\\sin^3 t)\\ (0\\le t\\le 2\\pi)$ が囲む領域の面積 $S$ を求めよ。",
        steps: [
          "$dx = -3a\\cos^2 t\\sin t\\,dt,\\ dy = 3a\\sin^2 t\\cos t\\,dt$ を求める。",
          "$x\\,dy - y\\,dx = 3a^2(\\cos^4 t\\sin^2 t + \\sin^4 t\\cos^2 t)\\,dt = 3a^2\\sin^2 t\\cos^2 t\\,dt = \\dfrac{3}{4}a^2\\sin^2(2t)\\,dt$。",
          "面積公式に代入：$S = \\dfrac{1}{2}\\int_0^{2\\pi} \\dfrac{3}{4}a^2\\sin^2(2t)\\,dt = \\dfrac{3}{8}a^2 \\cdot \\pi = \\dfrac{3}{8}\\pi a^2$。"
        ]
      },
      takeaway:
        "グリーンの定理は「1次元の境界積分」と「2次元の内部積分」を自在に行き来する架け橋であり、そのまま次章以降のガウス・ストークスへ飛躍します。"
    },

    {
      id: "ch9",
      num: "09",
      stage: 3,
      level: "大学2年",
      title: "曲面のパラメータ表示と面積分（流束積分）",
      shortTitle: "曲面と面積分（流束）",
      subtitle: "面積要素ベクトル dS = (rᵤ × rᵥ)dudv・向き付け・フラックス",
      summary:
        "3次元空間に浮かぶ曲がった面 $S$ を2変数パラメータ $\\mathbf{r}(u,v)$ で記述し、その上でスカラー場やベクトル場を積分する「面積分」を定式化します。特に曲面を貫く流量を測る「流束積分（フラックス）$\\iint_S \\mathbf{F}\\cdot d\\mathbf{S}$」は電磁気学と流体力学の中心概念です。",
      labId: "lab-gauss-stokes",
      labLabel: "ラボ4：3D曲面フラックス＆ガウス・ストークス実験室",
      objectives: [
        "パラメータ曲面 $\\mathbf{r}(u,v)$ から接ベクトル $\\mathbf{r}_u, \\mathbf{r}_v$ と面積要素ベクトル $d\\mathbf{S}$ を計算できる",
        "グラフ曲面 $z=g(x,y)$ や球面・円柱面の面積分を二重積分に帰着できる",
        "向き付け可能な曲面とメビウスの帯（向き付け不可能曲面）の違いを説明できる"
      ],
      sections: [
        {
          heading: "パラメータ曲面と面積要素ベクトル dS",
          body:
            "曲面 $S: \\mathbf{r}(u,v)$ 上の微小領域 $du\\times dv$ は、空間内では2本の接ベクトル $\\mathbf{r}_u\\,du$ と $\\mathbf{r}_v\\,dv$ が張る微小平行四辺形に写されます。その面積と法線方向を1つのベクトルにまとめたものが面積要素ベクトル $d\\mathbf{S}$ です。",
          formulas: [
            {
              caption: "基本法線ベクトル・スカラー面積分・ベクトル流束積分",
              tex: "$$d\\mathbf{S} = \\mathbf{n}\\,dS = (\\mathbf{r}_u \\times \\mathbf{r}_v)\\,du\\,dv, \\qquad dS = \\|\\mathbf{r}_u \\times \\mathbf{r}_v\\|\\,du\\,dv$$"
            },
            {
              caption: "流束積分（フラックス）とグラフ曲面 z = g(x, y) の特例",
              tex: "$$\\iint_S \\mathbf{F}\\cdot d\\mathbf{S} = \\iint_D \\mathbf{F}(\\mathbf{r}(u,v))\\cdot(\\mathbf{r}_u\\times\\mathbf{r}_v)\\,du\\,dv, \\qquad z=g(x,y) \\implies d\\mathbf{S} = (-g_x,\\; -g_y,\\; 1)\\,dx\\,dy$$"
            }
          ]
        },
        {
          heading: "曲面の向き付け（表と裏）",
          body:
            "流束 $\\iint_S \\mathbf{F}\\cdot\\mathbf{n}\\,dS$ を定義するには、曲面全体にわたり単位法線ベクトル $\\mathbf{n}$ を連続的に選び「表と裏」を定める（向き付けする）必要があります。閉曲面では慣例として「外向き法線」を正にとります。メビウスの帯のように1周すると法線が反転する向き付け不可能な曲面では流束積分を定義できません。",
          formulas: [
            {
              caption: "半径 R の球面の外向き面積要素",
              tex: "$$\\mathbf{r}(\\theta,\\varphi) = R(\\sin\\theta\\cos\\varphi,\\; \\sin\\theta\\sin\\varphi,\\; \\cos\\theta) \\implies d\\mathbf{S} = R^2\\sin\\theta\\,\\mathbf{e}_r\\,d\\theta\\,d\\varphi$$"
            }
          ]
        }
      ],
      intuition:
        "川の中に網（曲面 $S$）を張ったとき、1秒間に網を通り抜ける水の体積が流束 $\\iint_S \\mathbf{v}\\cdot d\\mathbf{S}$ です。流れに垂直に網を張れば最大、流れに平行に網を傾ければ水は1滴も通過せずゼロになります。",
      example: {
        title: "例題：逆二乗場が球面を貫く流束（ガウスの法則の原型）",
        problem:
          "原点中心・半径 $R$ の球面 $S_R$ を外向きに貫く場 $\\mathbf{F} = \\dfrac{\\mathbf{r}}{r^3}$ の流束を求めよ。",
        steps: [
          "球面上では $r=R$、外向き単位法線は $\\mathbf{n} = \\mathbf{e}_r = \\mathbf{r}/R$。",
          "内積は $\\mathbf{F}\\cdot\\mathbf{n} = \\dfrac{\\mathbf{r}}{R^3}\\cdot\\dfrac{\\mathbf{r}}{R} = \\dfrac{R^2}{R^4} = \\dfrac{1}{R^2}$（球面上で一定！）。",
          "球面の面積は $4\\pi R^2$ なので、流束は $\\iint_{S_R} \\mathbf{F}\\cdot d\\mathbf{S} = \\dfrac{1}{R^2}\\cdot 4\\pi R^2 = 4\\pi$。半径 $R$ に一切依存しない！"
        ]
      },
      takeaway:
        "面積分の鍵は $d\\mathbf{S} = (\\mathbf{r}_u\\times\\mathbf{r}_v)\\,du\\,dv$ の向き（外向きか上向きか）を最初に確認すること。球面で $\\mathbf{r}/r^3$ の流束が $R$ によらず $4\\pi$ になる奇跡が、ガウスの法則を生みました。"
    },

    {
      id: "ch10",
      num: "10",
      stage: 3,
      level: "大学2年",
      title: "ガウスの発散定理（3次元体積と閉曲面）",
      shortTitle: "ガウスの発散定理",
      subtitle: "閉曲面フラックス＝体積発散積分・グリーン恒等式・連続の式",
      summary:
        "3次元空間の閉じた領域 $V$ 内部にある「湧き出しの総量（$\\operatorname{div}\\mathbf{F}$ の体積積分）」は、領域を包む閉曲面 $\\partial V$ を外向きに貫いて出ていく「正味の総流束（面積分）」に厳密一致します。これがガウスの発散定理（オストログラツキーの定理）です。",
      labId: "lab-gauss-stokes",
      labLabel: "ラボ4でガウスの発散定理を3D検証する",
      objectives: [
        "ガウスの発散定理を使って複雑な閉曲面面積分を簡単な体積積分へ変換できる",
        "発散定理からグリーンの第一・第二恒等式とラプラス方程式の解の一意性を導ける",
        "静電場のガウスの法則や流体の質量保存則（連続の式）を積分形と微分形で相互変換できる"
      ],
      sections: [
        {
          heading: "ガウスの発散定理の主張と物理的意味",
          body:
            "有界閉領域 $V\\subset\\mathbb{R}^3$ とその区分的に滑らかな境界閉曲面 $\\partial V$（外向き法線 $d\\mathbf{S}$）の上で滑らかなベクトル場 $\\mathbf{F}$ に対し、次の等式が成り立ちます。領域を微小立方体に細分化すると、隣り合う立方体の共有面では外向き法線が逆向きになるため内部フラックスはすべて相殺され、外皮 $\\partial V$ の流束だけが生き残ります。",
          formulas: [
            {
              caption: "ガウスの発散定理（Gauss–Ostrogradsky Divergence Theorem）",
              tex: "$$\\iiint_V (\\nabla\\cdot\\mathbf{F})\\,dV = \\iint_{\\partial V} \\mathbf{F}\\cdot d\\mathbf{S}$$"
            },
            {
              caption: "グリーンの第一・第二恒等式（偏微分方程式論の基本道具）",
              tex: "$$\\iiint_V \\left(\\phi\\Delta\\psi + \\nabla\\phi\\cdot\\nabla\\psi\\right)dV = \\iint_{\\partial V} \\phi\\frac{\\partial\\psi}{\\partial n}\\,dS, \\qquad \\iiint_V (\\phi\\Delta\\psi - \\psi\\Delta\\phi)\\,dV = \\iint_{\\partial V}\\!\\left(\\phi\\frac{\\partial\\psi}{\\partial n} - \\psi\\frac{\\partial\\phi}{\\partial n}\\right)dS$$"
            }
          ]
        },
        {
          heading: "物理学の保存則への直接応用",
          body:
            "質量密度 $\\rho$、流速 $\\mathbf{v}$ の流体において、任意の領域 $V$ 内の質量減少率 $-\\frac{d}{dt}\\iiint_V \\rho\\,dV$ は境界から流出する質量流束 $\\iint_{\\partial V}\\rho\\mathbf{v}\\cdot d\\mathbf{S}$ に等しくなります。右辺にガウスの発散定理を適用し $V$ が任意であることを用いると、流体力学と電磁気学の根幹である「連続の式」が1行で導かれます。",
          formulas: [
            {
              caption: "連続の式（質量・電荷の局所保存則）と静電場のガウスの法則",
              tex: "$$\\frac{\\partial\\rho}{\\partial t} + \\nabla\\cdot(\\rho\\mathbf{v}) = 0, \\qquad \\iint_{\\partial V}\\mathbf{E}\\cdot d\\mathbf{S} = \\frac{Q_{\\text{in}}}{\\varepsilon_0} \\iff \\nabla\\cdot\\mathbf{E} = \\frac{\\rho}{\\varepsilon_0}$$"
            }
          ]
        }
      ],
      intuition:
        "部屋の中に水道の蛇口（$\\operatorname{div}>0$）と排水口（$\\operatorname{div}<0$）がいくつあっても、部屋全体の「毎秒の増減合計」を知りたいなら、部屋のすべてのドアや窓から外へ流れ出る水量を合計すれば必ず一致します。閉曲面に穴さえなければ1滴も誤魔化せません。",
      example: {
        title: "例題：複雑な多面体閉曲面を貫く流束を一撃で求める",
        problem:
          "$\\mathbf{F} = (x^3 + y\\sin z,\\; y^3 - x e^z,\\; 3z)$ が半径 $R$ の球面 $S_R$ を外向きに貫く流束を求めよ。",
        steps: [
          "直接面積分すると $y\\sin z$ や $xe^z$ の項が極めて煩雑だが、まず発散を計算する。",
          "$\\nabla\\cdot\\mathbf{F} = 3x^2 + 3y^2 + 3 = 3(x^2+y^2) + 3$。複雑な項が微分で綺麗に消えた！",
          "ガウスの発散定理と球座標（$x^2+y^2 = r^2\\sin^2\\theta$）を用いて体積積分を実行：",
          "$\\iiint_{B_R} 3(r^2\\sin^2\\theta + 1) r^2\\sin\\theta\\,dr\\,d\\theta\\,d\\varphi = 3\\cdot 2\\pi\\left(\\dfrac{R^5}{5}\\cdot\\dfrac{4}{3} + \\dfrac{R^3}{3}\\cdot 2\\right) = \\dfrac{8}{5}\\pi R^5 + 4\\pi R^3$。"
        ]
      },
      takeaway:
        "閉曲面上の面倒な面積分を見たら、まず $\\nabla\\cdot\\mathbf{F}$ を計算してガウスの発散定理が使えないか疑うのが大学テスト・院試の鉄則です（ただし領域内に特異点がないこと！）。"
    },

    {
      id: "ch11",
      num: "11",
      stage: 3,
      level: "大学2年",
      title: "ストークスの定理（曲面上の回転と境界循環）",
      shortTitle: "ストークスの定理",
      subtitle: "回転フラックス＝境界線積分・曲面変形の不変性・ベクトルポテンシャル",
      summary:
        "グリーンの定理（2次元平面）を3次元空間の曲がった曲面 $S$ へ一般化したのがストークスの定理です。曲面 $S$ を貫く「回転 $\\nabla\\times\\mathbf{F}$ の流束」は、曲面の中身がどれほど膨らんでいても曲がっていても関係なく、縁（境界閉曲線 $\\partial S$）に沿った線積分に厳密一致します。",
      labId: "lab-gauss-stokes",
      labLabel: "ラボ4で曲面を変形してもフラックス不変を体感",
      objectives: [
        "右ねじの規則に従って曲面 $S$ の法線向きと境界 $\\partial S$ の向きを整合できる",
        "ストークスの定理で3次元の難しい線積分を平坦な面積分（またはその逆）へ変換できる",
        "同じ境界を持つ別曲面へ張り替えるテクニックと、ベクトルポテンシャル $\\mathbf{B}=\\nabla\\times\\mathbf{A}$ の意味を理解できる"
      ],
      sections: [
        {
          heading: "ストークスの定理と曲面変形の自由度",
          body:
            "境界曲線 $\\partial S$ を持つ向き付け可能な曲面 $S$ において、法線ベクトル $\\mathbf{n}$ の先に右手の親指を向けたとき残り4本の指が巻く向きを $\\partial S$ の正の向きとします。すると回転 $\\nabla\\times\\mathbf{F}$ の $S$ 上の流束は境界 $\\partial S$ の循環に等しくなります。特に、同じ境界 $C$ を共有する2つの曲面 $S_1, S_2$ では $\\iint_{S_1}(\\nabla\\times\\mathbf{F})\\cdot d\\mathbf{S} = \\iint_{S_2}(\\nabla\\times\\mathbf{F})\\cdot d\\mathbf{S}$ が成り立つため、計算しやすい単純な円盤などに曲面を張り替えられます！",
          formulas: [
            {
              caption: "ストークスの定理（Kelvin–Stokes Theorem）",
              tex: "$$\\iint_S (\\nabla\\times\\mathbf{F})\\cdot d\\mathbf{S} = \\oint_{\\partial S} \\mathbf{F}\\cdot d\\mathbf{r}$$"
            },
            {
              caption: "境界のない閉曲面への帰結（ソレノイダル性）",
              tex: "$$\\partial S = \\varnothing \\implies \\iint_S (\\nabla\\times\\mathbf{F})\\cdot d\\mathbf{S} = 0$$"
            }
          ]
        },
        {
          heading: "ベクトルポテンシャルと電磁気学への接続",
          body:
            "単連結（正確には2次ホモロジーが自明な）領域では、$\\nabla\\cdot\\mathbf{B}=0$（湧き出しなし＝磁気単極子が存在しない）であることと、あるベクトルポテンシャル $\\mathbf{A}$ により $\\mathbf{B}=\\nabla\\times\\mathbf{A}$ と書けることが同値になります。ファラデーの電磁誘導の法則やアンペールの法則も、ストークスの定理によって微分形と積分形が直結します。",
          formulas: [
            {
              caption: "ファラデーの法則とベクトルポテンシャル（ゲージ自由度）",
              tex: "$$\\oint_{\\partial S}\\mathbf{E}\\cdot d\\mathbf{r} = -\\frac{d}{dt}\\iint_S \\mathbf{B}\\cdot d\\mathbf{S} \\iff \\nabla\\times\\mathbf{E} = -\\frac{\\partial\\mathbf{B}}{\\partial t}, \\qquad \\mathbf{A}' = \\mathbf{A} + \\nabla\\chi \\implies \\nabla\\times\\mathbf{A}' = \\nabla\\times\\mathbf{A}$$"
            }
          ]
        }
      ],
      intuition:
        "シャボン玉の輪っか（境界 $\\partial S$）に石鹸膜（曲面 $S$）を張って息を吹き込むと、膜は平らな円盤から大きなドームへと膨らみます。それでも輪っかを通過する渦の束（$\\nabla\\times\\mathbf{F}$ の流束）は一切変わりません！ラボ4のストークス・モードで高さスライダー $h$ を動かして確かめてみてください。",
      example: {
        title: "例題：放物面ドーム上の回転流束を円盤へ張り替えて解く",
        problem:
          "放物面 $S: z = 4 - x^2 - y^2\\ (z\\ge 0)$ 上向き法線に対し、$\\mathbf{F} = (-y + z,\\; x - z^2,\\; e^{xy})$ の回転流束 $\\iint_S (\\nabla\\times\\mathbf{F})\\cdot d\\mathbf{S}$ を求めよ。",
        steps: [
          "曲面 $S$ の境界 $\\partial S$ は $xy$ 平面（$z=0$）上の半径 $2$ の円 $x^2+y^2=4$（上から見て反時計回り）。",
          "ストークスの定理により、面倒な放物面上の計算を境界円上の線積分に置き換えられる。",
          "$z=0$ 上では $\\mathbf{F}(x,y,0) = (-y,\\; x,\\; e^{xy})$、$dz=0$ なので $e^{xy}$ の項は消える！",
          "$x=2\\cos t,\\ y=2\\sin t\\ (0\\le t\\le 2\\pi)$ とおくと $\\mathbf{F}\\cdot d\\mathbf{r} = (-2\\sin t)(-2\\sin t\\,dt) + (2\\cos t)(2\\cos t\\,dt) = 4\\,dt$。",
          "積分して $\\int_0^{2\\pi} 4\\,dt = 8\\pi$。"
        ]
      },
      takeaway:
        "ストークスの定理は「回転の面積分 ⇔ 境界の線積分」の双方向ワープ装置。さらに同じ境界を持つ平坦な曲面への張り替えで計算量を劇的に削減できます。"
    },

    {
      id: "ch12",
      num: "12",
      stage: 4,
      level: "大学2年後半 〜 4年・大学院入口",
      title: "ヘルムホルツ分解・マクスウェル方程式・微分形式の統一",
      shortTitle: "ヘルムホルツ・物理・微分形式",
      subtitle: "ベクトル場の基本定理・電磁波導出・一般ストークス ∫∂M ω = ∫M dω",
      summary:
        "これまでの全11章を1つの壮大な風景へ統合します。任意の滑らかなベクトル場を「渦なし成分（勾配）」と「湧き出しなし成分（回転）」へ分解するヘルムホルツの定理、現代物理学を築いたマクスウェル方程式と流体力学、そして微積分の基本定理・グリーン・ストークス・ガウスをたった1行へ統一する「微分形式の一般ストークスの定理」に到達します。",
      labId: "lab-field2d",
      labLabel: "ラボ1で湧き出し成分 q と渦成分 ω の合成を試す",
      objectives: [
        "ヘルムホルツ分解 $\\mathbf{F}=-\\nabla\\phi+\\nabla\\times\\mathbf{A}$ の意味と、$\\operatorname{div}$ と $\\operatorname{rot}$ が場を一意決定することを理解する",
        "真空中のマクスウェル方程式からベクトルラプラシアン恒等式で光速 $c=1/\\sqrt{\\mu_0\\varepsilon_0}$ の波動方程式を導ける",
        "外微分 $d$ と一般ストークスの定理 $\\int_M d\\omega = \\int_{\\partial M}\\omega$ が全積分定理を統一する仕組みを俯瞰できる"
      ],
      sections: [
        {
          heading: "ヘルムホルツの定理（ベクトル場の基本定理）",
          body:
            "無限遠で十分速く減衰する任意の滑らかな3次元ベクトル場 $\\mathbf{F}$ は、スカラーポテンシャル $\\phi$ による「渦なし（縦波）成分」と、ベクトルポテンシャル $\\mathbf{A}$ による「湧き出しなし（横波）成分」の和として一意に分解できます。つまり「発散」と「回転」の2つを指定すれば、ベクトル場は完全に決定されるのです。",
          formulas: [
            {
              caption: "ヘルムホルツ分解とポテンシャルの陽な積分表示",
              tex: "$$\\mathbf{F} = -\\nabla\\phi + \\nabla\\times\\mathbf{A}, \\qquad \\phi(\\mathbf{r}) = \\frac{1}{4\\pi}\\iiint \\frac{\\nabla'\\cdot\\mathbf{F}(\\mathbf{r}')}{\\|\\mathbf{r}-\\mathbf{r}'\\|}\\,dV', \\qquad \\mathbf{A}(\\mathbf{r}) = \\frac{1}{4\\pi}\\iiint \\frac{\\nabla'\\times\\mathbf{F}(\\mathbf{r}')}{\\|\\mathbf{r}-\\mathbf{r}'\\|}\\,dV'$$"
            }
          ]
        },
        {
          heading: "マクスウェル方程式と電磁波の誕生",
          body:
            "ベクトル解析の歴史そのものがマクスウェル電磁気学（ヘヴィサイドとギブズによる定式化）とともに生まれました。電荷も電流もない真空中でファラデーの法則の回転をとると、第5章の恒等式 $\\nabla\\times(\\nabla\\times\\mathbf{E}) = \\nabla(\\nabla\\cdot\\mathbf{E}) - \\Delta\\mathbf{E}$ により、光が電磁波であることが純粋なベクトル解析から導かれます。",
          formulas: [
            {
              caption: "真空中の電磁波の波動方程式",
              tex: "$$\\nabla\\times(\\nabla\\times\\mathbf{E}) = -\\frac{\\partial}{\\partial t}(\\nabla\\times\\mathbf{B}) = -\\mu_0\\varepsilon_0\\frac{\\partial^2\\mathbf{E}}{\\partial t^2} \\implies \\Delta\\mathbf{E} = \\frac{1}{c^2}\\frac{\\partial^2\\mathbf{E}}{\\partial t^2} \\quad \\left(c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}\\right)$$"
            }
          ]
        },
        {
          heading: "微分形式と一般化されたストークスの定理",
          body:
            "現代数学（多様体論）では、スカラー場（0次形式）、線積分の被積分関数 $\\mathbf{F}\\cdot d\\mathbf{r}$（1次形式）、面積分の被積分関数 $\\mathbf{F}\\cdot d\\mathbf{S}$（2次形式）、体積要素 $f\\,dV$（3次形式）を「微分形式 $\\omega$」として統一し、$\\operatorname{grad},\\ \\operatorname{rot},\\ \\operatorname{div}$ をすべて単一の「外微分 $d$」にまとめます。すると2大ゼロ恒等式は $d^2=0$ に、4つの積分定理はすべてたった1つの美しい等式に収斂します。",
          formulas: [
            {
              caption: "完全系列（ド・ラーム複体）と一般ストークスの定理",
              tex: "$$\\Omega^0 \\xrightarrow{\\;d\\;(\\text{grad})\\;} \\Omega^1 \\xrightarrow{\\;d\\;(\\text{rot})\\;} \\Omega^2 \\xrightarrow{\\;d\\;(\\text{div})\\;} \\Omega^3, \\qquad d\\circ d = 0, \\qquad \\int_M d\\omega = \\int_{\\partial M} \\omega$$"
            }
          ]
        }
      ],
      intuition:
        "1次元の $\\int_a^b f'(x)dx = f(b)-f(a)$、2次元のグリーン、3次元のストークス、3次元体積のガウス——別々に見えたすべての定理は、実は『領域 $M$ の内部での変化（$d\\omega$）を全部足すと、境界 $\\partial M$ での値（$\\omega$）に等しい』というたった1つの普遍原理の異なる次元での現れなのです。",
      example: {
        title: "例題：1次形式の外微分からストークス・回転を復元する",
        problem:
          "1次形式 $\\omega = P\\,dx + Q\\,dy + R\\,dz$ に外微分 $d$ を作用させ、$d\\omega$ の係数が $\\nabla\\times(P,Q,R)$ に一致することを確かめよ。",
        steps: [
          "楔積（ウェッジ積）の反対称性 $dx\\wedge dy = -dy\\wedge dx,\\ dx\\wedge dx = 0$ を用いる。",
          "$d\\omega = dP\\wedge dx + dQ\\wedge dy + dR\\wedge dz$ を展開して整理する。",
          "$d\\omega = \\left(\\frac{\\partial R}{\\partial y}-\\frac{\\partial Q}{\\partial z}\\right)dy\\wedge dz + \\left(\\frac{\\partial P}{\\partial z}-\\frac{\\partial R}{\\partial x}\\right)dz\\wedge dx + \\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)dx\\wedge dy$。",
          "係数の組はまさに $\\operatorname{rot}(P,Q,R)$ そのもの！さらにもう一度 $d$ を掛けると $d(d\\omega) = (\\nabla\\cdot(\\nabla\\times\\mathbf{F}))\\,dx\\wedge dy\\wedge dz = 0$ が自動的に導かれる。"
        ]
      },
      takeaway:
        "ベクトル解析は単なる計算術ではなく、電磁気学・流体力学・相対論・トポロジーを貫く現代数理科学の共通言語です。すべての積分定理は $\\int_M d\\omega = \\int_{\\partial M}\\omega$ へと美しく統一されます。"
    }
  ];

  /* ------------------------------------------------------------------------
     Unified Integral Theorems Map (Reference Section)
     ------------------------------------------------------------------------ */
  const UNIFIED_THEOREMS = [
    {
      dim: "1D 区間",
      name: "微積分の基本定理",
      en: "Fundamental Theorem of Calculus",
      formula: "$\\displaystyle\\int_a^b f'(x)\\,dx = f(b) - f(a)$",
      operator: "導関数 $f'$",
      domain: "区間 $[a,b]$ と端点 $\\{a,b\\}$"
    },
    {
      dim: "1D 曲線",
      name: "勾配の基本定理",
      en: "Fundamental Theorem for Line Integrals",
      formula: "$\\displaystyle\\int_C \\nabla\\phi\\cdot d\\mathbf{r} = \\phi(B) - \\phi(A)$",
      operator: "勾配 $\\nabla\\phi$",
      domain: "曲線 $C$ と始終点 $A,B$"
    },
    {
      dim: "2D 平面",
      name: "グリーンの定理",
      en: "Green's Theorem",
      formula: "$\\displaystyle\\iint_D \\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)dA = \\oint_{\\partial D}(P\\,dx+Q\\,dy)$",
      operator: "2D 回転 / 発散",
      domain: "平面領域 $D$ と境界閉曲線 $\\partial D$"
    },
    {
      dim: "2D 曲面 in 3D",
      name: "ストークスの定理",
      en: "Kelvin–Stokes Theorem",
      formula: "$\\displaystyle\\iint_S (\\nabla\\times\\mathbf{F})\\cdot d\\mathbf{S} = \\oint_{\\partial S}\\mathbf{F}\\cdot d\\mathbf{r}$",
      operator: "回転 $\\nabla\\times\\mathbf{F}$",
      domain: "曲面 $S$ と縁の閉曲線 $\\partial S$"
    },
    {
      dim: "3D 立体",
      name: "ガウスの発散定理",
      en: "Gauss's Divergence Theorem",
      formula: "$\\displaystyle\\iiint_V (\\nabla\\cdot\\mathbf{F})\\,dV = \\iint_{\\partial V}\\mathbf{F}\\cdot d\\mathbf{S}$",
      operator: "発散 $\\nabla\\cdot\\mathbf{F}$",
      domain: "3D領域 $V$ と閉曲面 $\\partial V$"
    },
    {
      dim: "n次元 多様体",
      name: "一般化されたストークスの定理",
      en: "Generalized Stokes' Theorem",
      formula: "$\\displaystyle\\int_M d\\omega = \\int_{\\partial M} \\omega$",
      operator: "外微分 $d$",
      domain: "向き付き多様体 $M$ と境界 $\\partial M$"
    }
  ];

  /* ------------------------------------------------------------------------
     Coordinate Systems Comparison (Cartesian / Cylindrical / Spherical)
     ------------------------------------------------------------------------ */
  const COORDINATES = {
    cartesian: {
      label: "直交座標 (x, y, z)",
      items: [
        {
          title: "スケール因子・線素・体積要素",
          tex: "$$h_x=1,\\; h_y=1,\\; h_z=1, \\qquad ds^2 = dx^2+dy^2+dz^2, \\qquad dV = dx\\,dy\\,dz$$"
        },
        {
          title: "勾配 grad φ",
          tex: "$$\\nabla\\phi = \\frac{\\partial\\phi}{\\partial x}\\mathbf{e}_x + \\frac{\\partial\\phi}{\\partial y}\\mathbf{e}_y + \\frac{\\partial\\phi}{\\partial z}\\mathbf{e}_z$$"
        },
        {
          title: "発散 div F",
          tex: "$$\\nabla\\cdot\\mathbf{F} = \\frac{\\partial F_x}{\\partial x} + \\frac{\\partial F_y}{\\partial y} + \\frac{\\partial F_z}{\\partial z}$$"
        },
        {
          title: "回転 rot F & ラプラシアン Δφ",
          tex: "$$\\nabla\\times\\mathbf{F} = \\begin{pmatrix}\\partial_y F_z - \\partial_z F_y\\\\ \\partial_z F_x - \\partial_x F_z\\\\ \\partial_x F_y - \\partial_y F_x\\end{pmatrix}, \\qquad \\Delta\\phi = \\frac{\\partial^2\\phi}{\\partial x^2}+\\frac{\\partial^2\\phi}{\\partial y^2}+\\frac{\\partial^2\\phi}{\\partial z^2}$$"
        }
      ]
    },
    cylindrical: {
      label: "円柱座標 (ρ, φ, z)",
      items: [
        {
          title: "変換・スケール因子・体積要素",
          tex: "$$x=\\rho\\cos\\varphi,\\ y=\\rho\\sin\\varphi,\\ z=z, \\qquad (h_\\rho,h_\\varphi,h_z)=(1,\\rho,1), \\qquad dV = \\rho\\,d\\rho\\,d\\varphi\\,dz$$"
        },
        {
          title: "勾配 grad φ",
          tex: "$$\\nabla\\phi = \\frac{\\partial\\phi}{\\partial\\rho}\\mathbf{e}_\\rho + \\frac{1}{\\rho}\\frac{\\partial\\phi}{\\partial\\varphi}\\mathbf{e}_\\varphi + \\frac{\\partial\\phi}{\\partial z}\\mathbf{e}_z$$"
        },
        {
          title: "発散 div F",
          tex: "$$\\nabla\\cdot\\mathbf{F} = \\frac{1}{\\rho}\\frac{\\partial(\\rho F_\\rho)}{\\partial\\rho} + \\frac{1}{\\rho}\\frac{\\partial F_\\varphi}{\\partial\\varphi} + \\frac{\\partial F_z}{\\partial z}$$"
        },
        {
          title: "回転 rot F & ラプラシアン Δφ",
          tex: "$$\\nabla\\times\\mathbf{F} = \\left(\\frac{1}{\\rho}\\partial_\\varphi F_z - \\partial_z F_\\varphi\\right)\\mathbf{e}_\\rho + \\left(\\partial_z F_\\rho - \\partial_\\rho F_z\\right)\\mathbf{e}_\\varphi + \\frac{1}{\\rho}\\left(\\partial_\\rho(\\rho F_\\varphi) - \\partial_\\varphi F_\\rho\\right)\\mathbf{e}_z$$ $$\\Delta\\phi = \\frac{1}{\\rho}\\frac{\\partial}{\\partial\\rho}\\!\\left(\\rho\\frac{\\partial\\phi}{\\partial\\rho}\\right) + \\frac{1}{\\rho^2}\\frac{\\partial^2\\phi}{\\partial\\varphi^2} + \\frac{\\partial^2\\phi}{\\partial z^2}$$"
        }
      ]
    },
    spherical: {
      label: "球座標 (r, θ, φ)",
      items: [
        {
          title: "変換・スケール因子・体積要素",
          tex: "$$x=r\\sin\\theta\\cos\\varphi,\\ y=r\\sin\\theta\\sin\\varphi,\\ z=r\\cos\\theta, \\qquad (h_r,h_\\theta,h_\\varphi)=(1,r,r\\sin\\theta), \\qquad dV = r^2\\sin\\theta\\,dr\\,d\\theta\\,d\\varphi$$"
        },
        {
          title: "勾配 grad φ",
          tex: "$$\\nabla\\phi = \\frac{\\partial\\phi}{\\partial r}\\mathbf{e}_r + \\frac{1}{r}\\frac{\\partial\\phi}{\\partial\\theta}\\mathbf{e}_\\theta + \\frac{1}{r\\sin\\theta}\\frac{\\partial\\phi}{\\partial\\varphi}\\mathbf{e}_\\varphi$$"
        },
        {
          title: "発散 div F",
          tex: "$$\\nabla\\cdot\\mathbf{F} = \\frac{1}{r^2}\\frac{\\partial(r^2 F_r)}{\\partial r} + \\frac{1}{r\\sin\\theta}\\frac{\\partial(\\sin\\theta F_\\theta)}{\\partial\\theta} + \\frac{1}{r\\sin\\theta}\\frac{\\partial F_\\varphi}{\\partial\\varphi}$$"
        },
        {
          title: "回転 rot F & ラプラシアン Δφ",
          tex: "$$\\nabla\\times\\mathbf{F} = \\frac{1}{r\\sin\\theta}\\left[\\partial_\\theta(\\sin\\theta F_\\varphi)-\\partial_\\varphi F_\\theta\\right]\\mathbf{e}_r + \\frac{1}{r}\\left[\\frac{1}{\\sin\\theta}\\partial_\\varphi F_r - \\partial_r(r F_\\varphi)\\right]\\mathbf{e}_\\theta + \\frac{1}{r}\\left[\\partial_r(r F_\\theta)-\\partial_\\theta F_r\\right]\\mathbf{e}_\\varphi$$ $$\\Delta\\phi = \\frac{1}{r^2}\\frac{\\partial}{\\partial r}\\!\\left(r^2\\frac{\\partial\\phi}{\\partial r}\\right) + \\frac{1}{r^2\\sin\\theta}\\frac{\\partial}{\\partial\\theta}\\!\\left(\\sin\\theta\\frac{\\partial\\phi}{\\partial\\theta}\\right) + \\frac{1}{r^2\\sin^2\\theta}\\frac{\\partial^2\\phi}{\\partial\\varphi^2}$$"
        }
      ]
    }
  };

  /* ------------------------------------------------------------------------
     Essential Vector Calculus Identities
     ------------------------------------------------------------------------ */
  const IDENTITIES = [
    {
      title: "1. 2大ゼロ恒等式と 2階微分",
      items: [
        {
          tex: "$\\nabla\\times(\\nabla\\phi) = \\mathbf{0}$",
          note: "勾配場は常に渦なし（$d^2=0$ の1つ目）"
        },
        {
          tex: "$\\nabla\\cdot(\\nabla\\times\\mathbf{A}) = 0$",
          note: "回転場は常に湧き出しなし（$d^2=0$ の2つ目）"
        },
        {
          tex: "$\\nabla\\times(\\nabla\\times\\mathbf{A}) = \\nabla(\\nabla\\cdot\\mathbf{A}) - \\Delta\\mathbf{A}$",
          note: "回転の回転（電磁波・流体渦度方程式の要）"
        }
      ]
    },
    {
      title: "2. 積の微分法則（ライプニッツ則）",
      items: [
        {
          tex: "$\\nabla(\\phi\\psi) = \\psi\\nabla\\phi + \\phi\\nabla\\psi$",
          note: "スカラー積の勾配"
        },
        {
          tex: "$\\nabla\\cdot(\\phi\\mathbf{F}) = (\\nabla\\phi)\\cdot\\mathbf{F} + \\phi(\\nabla\\cdot\\mathbf{F})$",
          note: "スカラー倍の発散"
        },
        {
          tex: "$\\nabla\\times(\\phi\\mathbf{F}) = (\\nabla\\phi)\\times\\mathbf{F} + \\phi(\\nabla\\times\\mathbf{F})$",
          note: "スカラー倍の回転"
        },
        {
          tex: "$\\nabla\\cdot(\\mathbf{A}\\times\\mathbf{B}) = (\\nabla\\times\\mathbf{A})\\cdot\\mathbf{B} - \\mathbf{A}\\cdot(\\nabla\\times\\mathbf{B})$",
          note: "外積の発散（電磁エネルギー流束ポインティング定理）"
        }
      ]
    },
    {
      title: "3. 内積の勾配と外積の回転",
      items: [
        {
          tex: "$\\nabla(\\mathbf{A}\\cdot\\mathbf{B}) = (\\mathbf{A}\\cdot\\nabla)\\mathbf{B} + (\\mathbf{B}\\cdot\\nabla)\\mathbf{A} + \\mathbf{A}\\times(\\nabla\\times\\mathbf{B}) + \\mathbf{B}\\times(\\nabla\\times\\mathbf{A})$",
          note: "特に $\\mathbf{A}=\\mathbf{B}=\\mathbf{v}$ で流体力学のラム恒等式 $(\\mathbf{v}\\cdot\\nabla)\\mathbf{v} = \\nabla(\\frac{1}{2}v^2) + (\\nabla\\times\\mathbf{v})\\times\\mathbf{v}$"
        },
        {
          tex: "$\\nabla\\times(\\mathbf{A}\\times\\mathbf{B}) = \\mathbf{A}(\\nabla\\cdot\\mathbf{B}) - \\mathbf{B}(\\nabla\\cdot\\mathbf{A}) + (\\mathbf{B}\\cdot\\nabla)\\mathbf{A} - (\\mathbf{A}\\cdot\\nabla)\\mathbf{B}$",
          note: "磁気流体力学（誘導方程式）で活躍"
        }
      ]
    },
    {
      title: "4. 位置ベクトル r と距離 r = ||r|| の頻出公式",
      items: [
        {
          tex: "$\\nabla r = \\dfrac{\\mathbf{r}}{r}, \\qquad \\nabla(r^n) = n r^{n-2}\\mathbf{r}, \\qquad \\nabla\\cdot\\mathbf{r} = 3, \\qquad \\nabla\\times\\mathbf{r} = \\mathbf{0}$",
          note: "基本の位置ベクトル公式"
        },
        {
          tex: "$\\nabla\\cdot\\!\\left(\\dfrac{\\mathbf{r}}{r^3}\\right) = 4\\pi\\delta(\\mathbf{r}), \\qquad \\Delta\\!\\left(\\dfrac{1}{r}\\right) = -4\\pi\\delta(\\mathbf{r})$",
          note: "3次元グリーン関数・クーロン電場の基本関係"
        }
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     Physics Bridge (Maxwell & Fluid Mechanics)
     ------------------------------------------------------------------------ */
  const PHYSICS_BRIDGE = [
    {
      tag: "電磁気学 · ガウスの発散定理",
      title: "ガウスの法則（電場）",
      diff: "$\\displaystyle\\nabla\\cdot\\mathbf{E} = \\frac{\\rho}{\\varepsilon_0}$",
      integ: "$\\displaystyle\\iint_{\\partial V} \\mathbf{E}\\cdot d\\mathbf{S} = \\frac{1}{\\varepsilon_0}\\iiint_V \\rho\\,dV$",
      desc: "電荷密度 $\\rho$ が電気力線の湧き出し源であること。ガウスの発散定理で微分形と積分形が直結します。"
    },
    {
      tag: "電磁気学 · ソレノイダル場",
      title: "磁場のガウスの法則",
      diff: "$\\displaystyle\\nabla\\cdot\\mathbf{B} = 0$",
      integ: "$\\displaystyle\\iint_{\\partial V} \\mathbf{B}\\cdot d\\mathbf{S} = 0$",
      desc: "単独の磁荷（モノポール）が存在せず磁力線は必ず閉じるため、ベクトルポテンシャル $\\mathbf{B}=\\nabla\\times\\mathbf{A}$ が存在します。"
    },
    {
      tag: "電磁気学 · ストークスの定理",
      title: "ファラデーの電磁誘導の法則",
      diff: "$\\displaystyle\\nabla\\times\\mathbf{E} = -\\frac{\\partial\\mathbf{B}}{\\partial t}$",
      integ: "$\\displaystyle\\oint_{\\partial S} \\mathbf{E}\\cdot d\\mathbf{r} = -\\frac{d}{dt}\\iint_S \\mathbf{B}\\cdot d\\mathbf{S}$",
      desc: "面を貫く磁束の時間変化が、その縁の回路に渦状の起電力（電場の循環）を生み出します。"
    },
    {
      tag: "電磁気学＆流体力学 · 統合応用",
      title: "アンペール＝マクスウェル則 & 連続の式",
      diff: "$\\displaystyle\\nabla\\times\\mathbf{B} = \\mu_0\\mathbf{J} + \\mu_0\\varepsilon_0\\frac{\\partial\\mathbf{E}}{\\partial t}$",
      integ: "$\\displaystyle\\frac{\\partial\\rho}{\\partial t} + \\nabla\\cdot(\\rho\\mathbf{v}) = 0$",
      desc: "変位電流項の発見が電磁波を予言し、流体ではガウスの発散定理から質量保存の連続の式が導かれます。"
    }
  ];

  /* ------------------------------------------------------------------------
     6 Classic University Exam Pitfalls & Counterexamples
     ------------------------------------------------------------------------ */
  const PITFALLS = [
    {
      myth: "よくある誤解 #1",
      title: "「rot F = 0 ならば、必ず保存場（ポテンシャルが存在）である？」",
      desc: "誤りです。領域に「穴」が開いていて単連結でない場合、局所的に回転がゼロでも大域的なスカラーポテンシャルは存在しないことがあります。",
      counter: "反例：$\\mathbf{F}=\\frac{(-y,x)}{x^2+y^2}$ は $\\mathbb{R}^2\\setminus\\{0\\}$ で $\\operatorname{rot}\\mathbf{F}=0$ だが、単位円周上で $\\oint\\mathbf{F}\\cdot d\\mathbf{r}=2\\pi\\neq 0$。"
    },
    {
      myth: "よくある誤解 #2",
      title: "「流線がまっすぐ直線なら、回転（渦度）はゼロである？」",
      desc: "誤りです。回転は流線の曲がり具合だけでなく、隣り合う流れの「速さの差（剪断）」にも反応します。川岸ほど遅く中央ほど速い直線流では、浮かべた葉が回転します。",
      counter: "反例：剪断流 $\\mathbf{F}=(y,0,0)$ は全流線が水平直線だが、$\\nabla\\times\\mathbf{F}=(0,0,-1)\\neq\\mathbf{0}$。"
    },
    {
      myth: "よくある誤解 #3",
      title: "「曲線座標の単位基底ベクトル e_ρ, e_φ は定数ベクトルのように外に出せる？」",
      desc: "誤りです。円柱座標や球座標の基底は位置に応じて向きが回転するため、微分するとゼロになりません。これが円柱・球座標の $\\operatorname{div}$ や $\\Delta$ に余分な係数 $1/\\rho$ や $1/r^2$ が現れる理由です。",
      counter: "事実：$\\dfrac{\\partial\\mathbf{e}_\\rho}{\\partial\\varphi} = \\mathbf{e}_\\varphi,\\quad \\dfrac{\\partial\\mathbf{e}_\\varphi}{\\partial\\varphi} = -\\mathbf{e}_\\rho$。"
    },
    {
      myth: "よくある誤解 #4",
      title: "「原点で div F = 0（r > 0）なら、原点を囲む閉曲面流束も 0 である？」",
      desc: "大事故の元です！ガウスの発散定理は閉曲面内部のすべての点で $\\mathbf{F}$ が滑らかであることを前提とします。内部に特異点があると定理をそのまま適用できません。",
      counter: "反例：$\\mathbf{F}=\\mathbf{r}/r^3$ は $r>0$ で $\\operatorname{div}\\mathbf{F}=0$ だが、原点を含む球面流束は $4\\pi\\neq 0$。"
    },
    {
      myth: "よくある誤解 #5",
      title: "「外積も普通の掛け算のように結合法則 (a×b)×c = a×(b×c) が成り立つ？」",
      desc: "成り立ちません！外積は反交換的かつ非結合的です。括弧の位置を勝手に動かすと結果が全く変わります（代わりにヤコビ恒等式と BAC-CAB 公式が成り立ちます）。",
      counter: "反例：$\\mathbf{i}\\times(\\mathbf{i}\\times\\mathbf{j}) = \\mathbf{i}\\times\\mathbf{k} = -\\mathbf{j}$ だが、$(\\mathbf{i}\\times\\mathbf{i})\\times\\mathbf{j} = \\mathbf{0}$。"
    },
    {
      myth: "よくある誤解 #6",
      title: "「div F = 0 なら、どんな曲面を通る流束も 0 になる？」",
      desc: "「閉曲面」を忘れています！$\\nabla\\cdot\\mathbf{F}=0$ で流束がゼロになるのは閉曲面（境界のない面）だけです。一様流 $\\mathbf{F}=(1,0,0)$ は $\\operatorname{div}=0$ ですが、流れに垂直な開いた円盤を通る流束は明らかに正です。",
      counter: "正しくは：閉曲面 $\\partial V$ で $\\iint_{\\partial V}\\mathbf{F}\\cdot d\\mathbf{S}=0$（入った量と出た量が一致）。"
    }
  ];

  /* ------------------------------------------------------------------------
     Practice Quiz (20 University-Level Questions across 5 Categories)
     ------------------------------------------------------------------------ */
  const QUIZ_QUESTIONS = [
    {
      id: "q1",
      cat: "基礎・曲線",
      question: "3つのベクトル $\\mathbf{a},\\mathbf{b},\\mathbf{c}\\in\\mathbb{R}^3$ に対するベクトル三重積 $\\mathbf{a}\\times(\\mathbf{b}\\times\\mathbf{c})$ と恒等的に等しい式はどれか？",
      options: [
        "$(\\mathbf{a}\\cdot\\mathbf{c})\\mathbf{b} - (\\mathbf{a}\\cdot\\mathbf{b})\\mathbf{c}$",
        "$(\\mathbf{a}\\cdot\\mathbf{b})\\mathbf{c} - (\\mathbf{a}\\cdot\\mathbf{c})\\mathbf{b}$",
        "$(\\mathbf{b}\\cdot\\mathbf{c})\\mathbf{a} - (\\mathbf{a}\\cdot\\mathbf{b})\\mathbf{c}$",
        "$(\\mathbf{a}\\times\\mathbf{b})\\times\\mathbf{c}$"
      ],
      answer: 0,
      explanation: "有名な BAC-CAB 公式：$\\mathbf{a}\\times(\\mathbf{b}\\times\\mathbf{c}) = (\\mathbf{a}\\cdot\\mathbf{c})\\mathbf{b} - (\\mathbf{a}\\cdot\\mathbf{b})\\mathbf{c}$。結果は必ず $\\mathbf{b}$ と $\\mathbf{c}$ が張る平面内に乗ります。"
    },
    {
      id: "q2",
      cat: "基礎・曲線",
      question: "スカラー三重積 $|\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})|$ の幾何学的な意味として正しいものはどれか？",
      options: [
        "$\\mathbf{a},\\mathbf{b},\\mathbf{c}$ が張る四面体の体積",
        "$\\mathbf{a},\\mathbf{b},\\mathbf{c}$ が張る平行六面体の体積",
        "$\\mathbf{b},\\mathbf{c}$ が張る平行四辺形の面積",
        "$\\mathbf{a}$ の $\\mathbf{b}$ 方向への正射影の長さ"
      ],
      answer: 1,
      explanation: "底面積 $\\|\\mathbf{b}\\times\\mathbf{c}\\|$ に高さ $\\|\\mathbf{a}\\|\\,|\\cos\\theta|$ を掛けたものなので平行六面体の体積に一致します（四面体の体積はその $1/6$）。"
    },
    {
      id: "q3",
      cat: "基礎・曲線",
      question: "常螺旋 $\\mathbf{r}(t) = (3\\cos t,\\; 3\\sin t,\\; 4t)$ の曲率 $\\kappa$ と捩率 $\\tau$ の組 $(\\kappa, \\tau)$ として正しいものはどれか？",
      options: [
        "$(\\frac{1}{3},\\; \\frac{1}{4})$",
        "$(\\frac{3}{25},\\; \\frac{4}{25})$",
        "$(\\frac{4}{25},\\; \\frac{3}{25})$",
        "$(\\frac{3}{5},\\; \\frac{4}{5})$"
      ],
      answer: 1,
      explanation: "常螺旋 $\\mathbf{r}(t)=(a\\cos t, a\\sin t, bt)$ の公式 $\\kappa = \\frac{a}{a^2+b^2},\\ \\tau = \\frac{b}{a^2+b^2}$ に $a=3, b=4$（$a^2+b^2=25$）を代入して $(\\frac{3}{25}, \\frac{4}{25})$。"
    },
    {
      id: "q4",
      cat: "基礎・曲線",
      question: "弧長パラメータ $s$ によるフルネ＝セレの公式において、主法線ベクトルの微分 $\\dfrac{d\\mathbf{N}}{ds}$ として正しいものはどれか？",
      options: [
        "$\\kappa\\mathbf{T} + \\tau\\mathbf{B}$",
        "$-\\kappa\\mathbf{T} + \\tau\\mathbf{B}$",
        "$-\\kappa\\mathbf{T} - \\tau\\mathbf{B}$",
        "$\\tau\\mathbf{T} - \\kappa\\mathbf{B}$"
      ],
      answer: 1,
      explanation: "フルネ＝セレ行列は歪対称行列であるため、$\\mathbf{T}'=\\kappa\\mathbf{N},\\ \\mathbf{N}'=-\\kappa\\mathbf{T}+\\tau\\mathbf{B},\\ \\mathbf{B}'=-\\tau\\mathbf{N}$ となります。"
    },
    {
      id: "q5",
      cat: "ナブラ演算",
      question: "スカラー場 $\\phi(x,y,z) = x^2 y + y z^3$ の点 $(1, 2, -1)$ における勾配 $\\nabla\\phi$ はどれか？",
      options: [
        "$(4,\\; 0,\\; 6)$",
        "$(4,\\; 2,\\; -6)$",
        "$(2,\\; 0,\\; 6)$",
        "$(4,\\; 0,\\; -6)$"
      ],
      answer: 0,
      explanation: "$\\nabla\\phi = (2xy,\\; x^2+z^3,\\; 3yz^2)$ に $(1,2,-1)$ を代入すると $(2\\cdot 1\\cdot 2,\\; 1+(-1)^3,\\; 3\\cdot 2\\cdot 1) = (4, 0, 6)$。"
    },
    {
      id: "q6",
      cat: "ナブラ演算",
      question: "一定の角速度ベクトル $\\boldsymbol{\\omega}$ で剛体回転する速度場 $\\mathbf{v} = \\boldsymbol{\\omega}\\times\\mathbf{r}$ に対し、回転 $\\nabla\\times\\mathbf{v}$ はどれに等しいか？",
      options: [
        "$\\mathbf{0}$",
        "$\\boldsymbol{\\omega}$",
        "$2\\boldsymbol{\\omega}$",
        "$-2\\boldsymbol{\\omega}$"
      ],
      answer: 2,
      explanation: "$\\boldsymbol{\\omega}=(\\omega_1,\\omega_2,\\omega_3)$ が定数なら、直接成分計算または外積の回転公式より $\\nabla\\times(\\boldsymbol{\\omega}\\times\\mathbf{r}) = \\boldsymbol{\\omega}(\\nabla\\cdot\\mathbf{r}) - (\\boldsymbol{\\omega}\\cdot\\nabla)\\mathbf{r} = 3\\boldsymbol{\\omega} - \\boldsymbol{\\omega} = 2\\boldsymbol{\\omega}$。"
    },
    {
      id: "q7",
      cat: "ナブラ演算",
      question: "2次元剪断流 $\\mathbf{F}(x,y,z) = (y,\\; 0,\\; 0)$ の発散 $\\nabla\\cdot\\mathbf{F}$ と回転 $\\nabla\\times\\mathbf{F}$ の組み合わせとして正しいものは？",
      options: [
        "$\\nabla\\cdot\\mathbf{F} = 0,\\quad \\nabla\\times\\mathbf{F} = \\mathbf{0}$",
        "$\\nabla\\cdot\\mathbf{F} = 1,\\quad \\nabla\\times\\mathbf{F} = (0,0,1)$",
        "$\\nabla\\cdot\\mathbf{F} = 0,\\quad \\nabla\\times\\mathbf{F} = (0,0,-1)$",
        "$\\nabla\\cdot\\mathbf{F} = 0,\\quad \\nabla\\times\\mathbf{F} = (0,0,1)$"
      ],
      answer: 2,
      explanation: "$\\partial_x(y) + \\partial_y(0) = 0$。また回転の $z$ 成分は $\\partial_x(0) - \\partial_y(y) = -1$。直線流でも速さの勾配があれば時計回りの渦度を持ちます。"
    },
    {
      id: "q8",
      cat: "ナブラ演算",
      question: "任意の $C^2$ 級スカラー場 $\\phi$ とベクトル場 $\\mathbf{A}$ について、常に成り立つ恒等式の組み合わせはどれか？",
      options: [
        "$\\nabla\\times(\\nabla\\phi)=\\mathbf{0}$ かつ $\\nabla\\cdot(\\nabla\\times\\mathbf{A})=0$",
        "$\\nabla\\cdot(\\nabla\\phi)=0$ かつ $\\nabla\\times(\\nabla\\times\\mathbf{A})=\\mathbf{0}$",
        "$\\nabla(\\nabla\\cdot\\mathbf{A})=\\mathbf{0}$ かつ $\\nabla\\times(\\nabla\\phi)=\\mathbf{0}$",
        "$\\nabla\\cdot(\\nabla\\times\\mathbf{A})=0$ かつ $\\Delta\\phi=0$"
      ],
      answer: 0,
      explanation: "偏微分の交換可能性から従うベクトル解析の2大ゼロ恒等式（$\\operatorname{rot}\\operatorname{grad}=0,\\ \\operatorname{div}\\operatorname{rot}=0$）です。$\\Delta\\phi=\\nabla\\cdot(\\nabla\\phi)$ は一般にゼロではありません。"
    },
    {
      id: "q9",
      cat: "ナブラ演算",
      question: "ベクトルラプラシアン恒等式 $\\nabla\\times(\\nabla\\times\\mathbf{A})$ に等しい式はどれか？",
      options: [
        "$\\Delta\\mathbf{A} - \\nabla(\\nabla\\cdot\\mathbf{A})$",
        "$\\nabla(\\nabla\\cdot\\mathbf{A}) - \\Delta\\mathbf{A}$",
        "$\\nabla(\\nabla\\cdot\\mathbf{A}) + \\Delta\\mathbf{A}$",
        "$(\\mathbf{A}\\cdot\\nabla)\\mathbf{A} - \\Delta\\mathbf{A}$"
      ],
      answer: 1,
      explanation: "BAC-CAB 公式の類推で覚えられます：$\\nabla\\times(\\nabla\\times\\mathbf{A}) = \\nabla(\\nabla\\cdot\\mathbf{A}) - (\\nabla\\cdot\\nabla)\\mathbf{A} = \\nabla(\\nabla\\cdot\\mathbf{A}) - \\Delta\\mathbf{A}$。"
    },
    {
      id: "q10",
      cat: "線積分・面積分",
      question: "保存場 $\\mathbf{F} = \\nabla\\phi$（$\\phi(x,y) = x^2 y + e^x$）に対し、点 $A(0,3)$ から点 $B(1,2)$ へ任意の滑らかな曲線 $C$ に沿って線積分 $\\int_C \\mathbf{F}\\cdot d\\mathbf{r}$ を計算すると値はいくつか？",
      options: [
        "$e + 1$",
        "$e + 2$",
        "$e - 1$",
        "経路 $C$ の形に依存するため定まらない"
      ],
      answer: 0,
      explanation: "勾配の基本定理より $\\phi(1,2) - \\phi(0,3) = (1^2\\cdot 2 + e^1) - (0 + e^0) = (2 + e) - 1 = e + 1$。"
    },
    {
      id: "q11",
      cat: "線積分・面積分",
      question: "$\\mathbb{R}^2\\setminus\\{(0,0)\\}$ 上の場 $\\mathbf{F} = \\left(\\dfrac{-y}{x^2+y^2},\\; \\dfrac{x}{x^2+y^2}\\right)$ について正しい記述はどれか？",
      options: [
        "いたる所で $\\operatorname{rot}\\mathbf{F}=0$ なので、任意の閉曲線に沿う線積分は $0$ である",
        "$r>0$ で $\\operatorname{rot}\\mathbf{F}=0$ だが、原点を反時計回りに1周する閉曲線上の線積分は $2\\pi$ になる",
        "$\\operatorname{rot}\\mathbf{F} = 2$ であるため保存場ではない",
        "原点を通らない閉曲線でも線積分は必ず $2\\pi$ になる"
      ],
      answer: 1,
      explanation: "領域に原点という「穴」があるため単連結ではなく、原点を囲む閉曲線では循環が $2\\pi$ になります。一方、原点を囲まない閉曲線ならグリーンの定理が適用できて $0$ になります。"
    },
    {
      id: "q12",
      cat: "線積分・面積分",
      question: "グラフ表示された曲面 $S: z = x^2 + y^2$ の上向き面積要素ベクトル $d\\mathbf{S}$ はどれか？",
      options: [
        "$(2x,\\; 2y,\\; 1)\\,dx\\,dy$",
        "$(-2x,\\; -2y,\\; 1)\\,dx\\,dy$",
        "$(-2x,\\; -2y,\\; -1)\\,dx\\,dy$",
        "$(x,\\; y,\\; 1)\\,dx\\,dy$"
      ],
      answer: 1,
      explanation: "$\\mathbf{r}(x,y)=(x,y,g(x,y))$ より $\\mathbf{r}_x\\times\\mathbf{r}_y = (1,0,g_x)\\times(0,1,g_y) = (-g_x,-g_y,1)$。$g=x^2+y^2$ なので $(-2x,-2y,1)\\,dx\\,dy$。"
    },
    {
      id: "q13",
      cat: "積分定理",
      question: "グリーンの定理を用いて、単位円 $C: x^2+y^2=1$（反時計回り）上の線積分 $\\oint_C (-y\\,dx + 3x\\,dy)$ を計算した値はどれか？",
      options: [
        "$2\\pi$",
        "$3\\pi$",
        "$4\\pi$",
        "$0$"
      ],
      answer: 2,
      explanation: "$P=-y,\\ Q=3x$ より $\\partial_x Q - \\partial_y P = 3 - (-1) = 4$。単位円の面積は $\\pi$ なので $\\iint_D 4\\,dA = 4\\pi$。"
    },
    {
      id: "q14",
      cat: "積分定理",
      question: "ガウスの発散定理を用いて、位置ベクトル場 $\\mathbf{F}=(x,y,z)$ が半径 $R$ の球面を外向きに貫く流束 $\\iint_{S_R} \\mathbf{F}\\cdot d\\mathbf{S}$ を求めるとどれになるか？",
      options: [
        "$\\dfrac{4}{3}\\pi R^3$",
        "$4\\pi R^3$",
        "$4\\pi R^2$",
        "$12\\pi R^3$"
      ],
      answer: 1,
      explanation: "$\\nabla\\cdot\\mathbf{r} = 3$ なので、ガウスの発散定理より $3\\times\\operatorname{Vol}(B_R) = 3\\cdot\\frac{4}{3}\\pi R^3 = 4\\pi R^3$。"
    },
    {
      id: "q15",
      cat: "積分定理",
      question: "半径 $R$ の閉球面 $S_R$（原点中心）を外向きに貫く場 $\\mathbf{F} = \\dfrac{\\mathbf{r}}{r^3}$ の流束はいくらか？",
      options: [
        "$0$（$r>0$ で $\\nabla\\cdot\\mathbf{F}=0$ だから）",
        "$4\\pi R^2$",
        "$4\\pi$",
        "$\\dfrac{4\\pi}{R}$"
      ],
      answer: 2,
      explanation: "原点 $r=0$ に特異点があるため素朴に $\\operatorname{div}=0$ を積分してはいけません。球面上では $\\mathbf{F}\\cdot\\mathbf{n} = 1/R^2$、面積 $4\\pi R^2$ なので流束は常に $4\\pi$ です。"
    },
    {
      id: "q16",
      cat: "積分定理",
      question: "上半球面 $S: x^2+y^2+z^2=9\\ (z\\ge 0)$（上向き法線）において、$\\mathbf{F} = (-y, x, z^3)$ に対する回転流束 $\\iint_S (\\nabla\\times\\mathbf{F})\\cdot d\\mathbf{S}$ はどれか？",
      options: [
        "$9\\pi$",
        "$18\\pi$",
        "$27\\pi$",
        "$0$"
      ],
      answer: 1,
      explanation: "ストークスの定理で境界円 $x^2+y^2=9, z=0$（または平坦な円盤 $D$）に張り替えます。$\\nabla\\times\\mathbf{F} = (0,0,2)$ なので、半径 $3$ の円盤面積 $9\\pi$ に $2$ を掛けて $18\\pi$。"
    },
    {
      id: "q17",
      cat: "座標変換・物理応用",
      question: "球座標 $(r,\\theta,\\varphi)$（$\\theta$ は $z$ 軸からの天頂角）のスケール因子 $(h_r, h_\\theta, h_\\varphi)$ と体積要素 $dV$ の正しい組はどれか？",
      options: [
        "$(1,\\; r,\\; r\\cos\\theta),\\quad dV = r^2\\cos\\theta\\,dr\\,d\\theta\\,d\\varphi$",
        "$(1,\\; r,\\; r\\sin\\theta),\\quad dV = r^2\\sin\\theta\\,dr\\,d\\theta\\,d\\varphi$",
        "$(1,\\; r\\sin\\theta,\\; r),\\quad dV = r\\sin\\theta\\,dr\\,d\\theta\\,d\\varphi$",
        "$(r,\\; r,\\; r\\sin\\theta),\\quad dV = r^3\\sin\\theta\\,dr\\,d\\theta\\,d\\varphi$"
      ],
      answer: 1,
      explanation: "$\\mathbf{r}=(r\\sin\\theta\\cos\\varphi, r\\sin\\theta\\sin\\varphi, r\\cos\\theta)$ を各変数で偏微分して長さを取ると $h_r=1,\\ h_\\theta=r,\\ h_\\varphi=r\\sin\\theta$、積をとって $dV = r^2\\sin\\theta\\,dr\\,d\\theta\\,d\\varphi$。"
    },
    {
      id: "q18",
      cat: "座標変換・物理応用",
      question: "円柱座標 $(\\rho,\\varphi,z)$ において、方位角 $\\varphi$ に関する単位基底ベクトルの偏微分 $\\dfrac{\\partial\\mathbf{e}_\\rho}{\\partial\\varphi}$ と $\\dfrac{\\partial\\mathbf{e}_\\varphi}{\\partial\\varphi}$ はそれぞれどれか？",
      options: [
        "ともに $\\mathbf{0}$",
        "$\\mathbf{e}_\\varphi$ と $-\\mathbf{e}_\\rho$",
        "$-\\mathbf{e}_\\varphi$ と $\\mathbf{e}_\\rho$",
        "$\\rho\\mathbf{e}_\\varphi$ と $-\\rho\\mathbf{e}_\\rho$"
      ],
      answer: 1,
      explanation: "$\\mathbf{e}_\\rho=(\\cos\\varphi,\\sin\\varphi,0),\\ \\mathbf{e}_\\varphi=(-\\sin\\varphi,\\cos\\varphi,0)$ を $\\varphi$ で直接微分すると $\\partial_\\varphi\\mathbf{e}_\\rho = \\mathbf{e}_\\varphi,\\ \\partial_\\varphi\\mathbf{e}_\\varphi = -\\mathbf{e}_\\rho$。"
    },
    {
      id: "q19",
      cat: "座標変換・物理応用",
      question: "ヘルムホルツ分解 $\\mathbf{F} = -\\nabla\\phi + \\nabla\\times\\mathbf{A}$ において、第1項と第2項がそれぞれ持つ性質として正しいものはどれか？",
      options: [
        "第1項は湧き出しなし、第2項は渦なし",
        "第1項は渦なし（$\\operatorname{rot}=\\mathbf{0}$）、第2項は湧き出しなし（$\\operatorname{div}=0$）",
        "両方とも渦なし",
        "両方とも調和場（$\\Delta=0$）"
      ],
      answer: 1,
      explanation: "2大ゼロ恒等式により、$-\\nabla\\phi$ は回転がゼロ（渦なし・縦成分）、$\\nabla\\times\\mathbf{A}$ は発散がゼロ（ソレノイダル・横成分）となります。"
    },
    {
      id: "q20",
      cat: "座標変換・物理応用",
      question: "微分形式における一般ストークスの定理 $\\int_M d\\omega = \\int_{\\partial M}\\omega$ において、2次形式 $\\omega$ と3次元領域 $M=V$ を選んだときに得られる古典定理はどれか？",
      options: [
        "微積分の基本定理",
        "勾配の基本定理",
        "ストークスの定理",
        "ガウスの発散定理"
      ],
      answer: 3,
      explanation: "$M$ が3次元領域 $V$（境界 $\\partial V$ は2次元閉曲面）、$\\omega$ が2次形式（流束要素 $\\mathbf{F}\\cdot d\\mathbf{S}$）のとき、$d\\omega$ は3次形式 $(\\nabla\\cdot\\mathbf{F})\\,dV$ となりガウスの発散定理が復元されます。"
    }
  ];

  /* ------------------------------------------------------------------------
     Searchable Glossary (48 Terms & Formulas)
     ------------------------------------------------------------------------ */
  const GLOSSARY = [
    { cat: "代数・幾何", term: "内積（スカラー積）", en: "Dot Product", def: "2つのベクトルからスカラーを作る積。射影や直交性判定（a·b = 0）の基本。", formula: "$\\mathbf{a}\\cdot\\mathbf{b}=\\|\\mathbf{a}\\|\\|\\mathbf{b}\\|\\cos\\theta$" },
    { cat: "代数・幾何", term: "外積（ベクトル積）", en: "Cross Product", def: "3次元空間で2ベクトルに直交し、平行四辺形の面積を大きさとするベクトル。", formula: "$\\|\\mathbf{a}\\times\\mathbf{b}\\|=\\|\\mathbf{a}\\|\\|\\mathbf{b}\\|\\sin\\theta$" },
    { cat: "代数・幾何", term: "スカラー三重積", en: "Scalar Triple Product", def: "3本のベクトルが張る平行六面体の符号付き体積。行列式に一致。", formula: "$\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})=\\det[\\mathbf{a},\\mathbf{b},\\mathbf{c}]$" },
    { cat: "代数・幾何", term: "ベクトル三重積（BAC-CAB）", en: "Vector Triple Product", def: "2重外積を内積と線形結合へ展開する基本恒等式。", formula: "$\\mathbf{a}\\times(\\mathbf{b}\\times\\mathbf{c})=(\\mathbf{a}\\cdot\\mathbf{c})\\mathbf{b}-(\\mathbf{a}\\cdot\\mathbf{b})\\mathbf{c}$" },
    { cat: "代数・幾何", term: "Levi-Civita 記号", en: "Levi-Civita Symbol", def: "偶置換で+1、奇置換で-1、重複添字で0となる完全反対称テンソル記号。", formula: "$(\\mathbf{a}\\times\\mathbf{b})_i=\\varepsilon_{ijk}a_jb_k$" },
    { cat: "代数・幾何", term: "クロネッカーのデルタ", en: "Kronecker Delta", def: "添字が一致すれば1、異なれば0を返す単位記号。", formula: "$\\varepsilon_{ijk}\\varepsilon_{imn}=\\delta_{jm}\\delta_{kn}-\\delta_{jn}\\delta_{km}$" },
    { cat: "代数・幾何", term: "右手系正規直交基底", en: "Right-Handed Orthonormal Basis", def: "長さ1で互いに直交し $\\mathbf{e}_1\\times\\mathbf{e}_2=\\mathbf{e}_3$ を満たす基底。", formula: "$\\mathbf{e}_i\\cdot\\mathbf{e}_j=\\delta_{ij}$" },
    { cat: "曲線・曲面", term: "弧長パラメータ", en: "Arc-Length Parameter", def: "曲線上の道のり $s$ を変数にとった自然表示。常に単位速さになる。", formula: "$ds = \\|\\mathbf{r}'(t)\\|\\,dt$" },
    { cat: "曲線・曲面", term: "単位接線ベクトル T", en: "Unit Tangent Vector", def: "曲線の進行方向を向く単位ベクトル。", formula: "$\\mathbf{T}=d\\mathbf{r}/ds$" },
    { cat: "曲線・曲面", term: "単位主法線ベクトル N", en: "Principal Normal Vector", def: "曲線が曲がっていく内側方向を指す $\\mathbf{T}$ に直交する単位ベクトル。", formula: "$\\mathbf{N}=(d\\mathbf{T}/ds)/\\kappa$" },
    { cat: "曲線・曲面", term: "単位従法線ベクトル B", en: "Binormal Vector", def: "接触平面（T, Nが張る面）に垂直な単位ベクトル。", formula: "$\\mathbf{B}=\\mathbf{T}\\times\\mathbf{N}$" },
    { cat: "曲線・曲面", term: "曲率 κ", en: "Curvature", def: "単位弧長あたりに接線方向がどれだけ曲がるかを表す非負スカラー。逆数が曲率半径。", formula: "$\\kappa=\\|\\mathbf{r}'\\times\\mathbf{r}''\\|/\\|\\mathbf{r}'\\|^3$" },
    { cat: "曲線・曲面", term: "捩率（ねじれ率）τ", en: "Torsion", def: "空間曲線が接触平面からどれだけねじれて離脱するかを測る量。平面曲線では0。", formula: "$\\tau=(\\mathbf{r}'\\times\\mathbf{r}'')\\cdot\\mathbf{r}'''/\\|\\mathbf{r}'\\times\\mathbf{r}''\\|^2$" },
    { cat: "曲線・曲面", term: "フルネ＝セレの公式", en: "Frenet–Serret Formulas", def: "動標構 $(\\mathbf{T},\\mathbf{N},\\mathbf{B})$ の弧長微分を $\\kappa,\\tau$ で結ぶ基本連立方程式。", formula: "$\\mathbf{T}'=\\kappa\\mathbf{N},\\ \\mathbf{N}'=-\\kappa\\mathbf{T}+\\tau\\mathbf{B},\\ \\mathbf{B}'=-\\tau\\mathbf{N}$" },
    { cat: "曲線・曲面", term: "接触円", en: "Osculating Circle", def: "曲線の1点で接線と曲率を共有し最も密着する半径 $R=1/\\kappa$ の円。", formula: "$\\mathbf{c}=\\mathbf{r}+\\frac{1}{\\kappa}\\mathbf{N}$" },
    { cat: "微分演算", term: "スカラー場", en: "Scalar Field", def: "空間の各点に実数（温度・圧力・電位など）を対応させる関数。", formula: "$\\phi: \\mathbb{R}^3 \\to \\mathbb{R}$" },
    { cat: "微分演算", term: "ベクトル場", en: "Vector Field", def: "空間の各点にベクトル（流速・電場・重力場など）を対応させる写像。", formula: "$\\mathbf{F}: \\mathbb{R}^3 \\to \\mathbb{R}^3$" },
    { cat: "微分演算", term: "等位面（レベル曲面）", en: "Level Surface", def: "スカラー場が一定値 $\\phi(\\mathbf{r})=c$ をとる点の集合。勾配ベクトルと直交する。", formula: "$\\phi(x,y,z)=c$" },
    { cat: "微分演算", term: "ナブラ演算子 ∇", en: "Del / Nabla Operator", def: "偏微分を3成分に束ねたハミルトンのベクトル微分演算子。", formula: "$\\nabla = (\\partial_x,\\partial_y,\\partial_z)$" },
    { cat: "微分演算", term: "勾配（grad）", en: "Gradient", def: "スカラー場の最急上昇方向と最大変化率を与えるベクトル場。", formula: "$\\nabla\\phi=(\\phi_x,\\phi_y,\\phi_z)$" },
    { cat: "微分演算", term: "方向微分", en: "Directional Derivative", def: "単位ベクトル $\\mathbf{u}$ 方向へのスカラー場の瞬間変化率。", formula: "$D_{\\mathbf{u}}\\phi = \\nabla\\phi\\cdot\\mathbf{u}$" },
    { cat: "微分演算", term: "発散（div）", en: "Divergence", def: "単位体積あたりの正味の湧き出し（正）または吸い込み（負）を測るスカラー場。", formula: "$\\nabla\\cdot\\mathbf{F}=\\partial_x F_x+\\partial_y F_y+\\partial_z F_z$" },
    { cat: "微分演算", term: "回転（rot / curl）", en: "Curl / Rotation", def: "微小水車の回転軸と角速度の2倍を与える局所渦度ベクトル場。", formula: "$\\nabla\\times\\mathbf{F}$" },
    { cat: "微分演算", term: "ラプラシアン Δ", en: "Laplacian", def: "勾配の発散として定義される2階微分演算子。周囲の平均との差を測る。", formula: "$\\Delta\\phi = \\nabla^2\\phi = \\phi_{xx}+\\phi_{yy}+\\phi_{zz}$" },
    { cat: "微分演算", term: "調和関数", en: "Harmonic Function", def: "ラプラス方程式 $\\Delta\\phi=0$ を満たす関数。最大値原理と平均値の性質を持つ。", formula: "$\\Delta\\phi = 0$" },
    { cat: "微分演算", term: "ベクトルラプラシアン", en: "Vector Laplacian", def: "ベクトル場に対するラプラシアン。直交座標では各成分のラプラシアンに一致。", formula: "$\\Delta\\mathbf{A}=\\nabla(\\nabla\\cdot\\mathbf{A})-\\nabla\\times(\\nabla\\times\\mathbf{A})$" },
    { cat: "微分演算", term: "ソレノイダル場", en: "Solenoidal Field", def: "いたる所で発散がゼロ（湧き出しなし）のベクトル場。磁場や非圧縮流体など。", formula: "$\\nabla\\cdot\\mathbf{F}=0$" },
    { cat: "微分演算", term: "渦なし場（非回転場）", en: "Irrotational Field", def: "いたる所で回転がゼロのベクトル場。単連結領域なら保存場に一致。", formula: "$\\nabla\\times\\mathbf{F}=\\mathbf{0}$" },
    { cat: "座標系", term: "直交曲線座標", en: "Orthogonal Curvilinear Coordinates", def: "3種の座標曲線がすべての点で直交する一般座標系（円柱・球座標など）。", formula: "$\\mathbf{e}_i\\cdot\\mathbf{e}_j=\\delta_{ij}$" },
    { cat: "座標系", term: "スケール因子（ラメ係数）", en: "Scale Factors", def: "座標変化 $du_i$ を実空間の距離 $h_i\\,du_i$ へ変換する伸縮係数。", formula: "$h_i = \\|\\partial\\mathbf{r}/\\partial u_i\\|$" },
    { cat: "座標系", term: "ヤコビアン（体積拡大率）", en: "Jacobian Determinant", def: "座標変換による微小体積の拡大率。直交曲線座標では $h_1 h_2 h_3$。", formula: "$dV = h_1 h_2 h_3\\,du_1 du_2 du_3$" },
    { cat: "座標系", term: "円柱座標系", en: "Cylindrical Coordinates", def: "軸対称な問題に適した $(\\rho,\\varphi,z)$ 座標系。$dV = \\rho\\,d\\rho\\,d\\varphi\\,dz$。", formula: "$(x,y,z)=(\\rho\\cos\\varphi,\\rho\\sin\\varphi,z)$" },
    { cat: "座標系", term: "球座標系", en: "Spherical Coordinates", def: "点対称・球対称な問題に適した $(r,\\theta,\\varphi)$ 座標系。$dV = r^2\\sin\\theta\\,dr\\,d\\theta\\,d\\varphi$。", formula: "$(h_r,h_\\theta,h_\\varphi)=(1,r,r\\sin\\theta)$" },
    { cat: "積分・定理", term: "線積分（仕事・循環）", en: "Line Integral", def: "曲線に沿ってベクトル場の接線成分を積分した量。閉曲線なら循環と呼ぶ。", formula: "$\\int_C \\mathbf{F}\\cdot d\\mathbf{r}$" },
    { cat: "積分・定理", term: "保存場とスカラーポテンシャル", en: "Conservative Field", def: "あるスカラー場の勾配 $\\mathbf{F}=\\nabla\\phi$ で表される場。線積分が経路に依らない。", formula: "$\\int_A^B \\nabla\\phi\\cdot d\\mathbf{r}=\\phi(B)-\\phi(A)$" },
    { cat: "積分・定理", term: "単連結領域", en: "Simply Connected Domain", def: "領域内のどんな閉曲線も領域外に出ず連続的に1点へ縮められる「穴のない」領域。", formula: "$\\pi_1(U)=\\{e\\}$" },
    { cat: "積分・定理", term: "グリーンの定理", en: "Green's Theorem", def: "平面領域の境界循環と内部の2D回転二重積分（または発散）を結ぶ定理。", formula: "$\\oint_{\\partial D}(Pdx+Qdy)=\\iint_D(Q_x-P_y)dA$" },
    { cat: "積分・定理", term: "面積要素ベクトル dS", en: "Vector Surface Element", def: "曲面の微小片の面積と単位法線向きを統合したベクトル。", formula: "$d\\mathbf{S}=(\\mathbf{r}_u\\times\\mathbf{r}_v)\\,du\\,dv$" },
    { cat: "積分・定理", term: "流束積分（フラックス）", en: "Flux Integral", def: "曲面 $S$ を法線方向に貫通するベクトル場の総量。", formula: "$\\Phi = \\iint_S \\mathbf{F}\\cdot d\\mathbf{S}$" },
    { cat: "積分・定理", term: "向き付け可能な曲面", en: "Orientable Surface", def: "曲面全体にわたり連続な法線ベクトル場（表と裏）を定義できる曲面。メビウスの帯は不可。", formula: "$\\mathbf{n}: S \\to S^2$" },
    { cat: "積分・定理", term: "ガウスの発散定理", en: "Gauss's Divergence Theorem", def: "閉曲面を貫く総流束と内部の発散の体積積分が等しいという3次元積分定理。", formula: "$\\iiint_V(\\nabla\\cdot\\mathbf{F})dV=\\iint_{\\partial V}\\mathbf{F}\\cdot d\\mathbf{S}$" },
    { cat: "積分・定理", term: "ストークスの定理", en: "Kelvin–Stokes Theorem", def: "曲面を貫く回転の流束とその縁の閉曲線に沿う循環が等しいという定理。", formula: "$\\iint_S(\\nabla\\times\\mathbf{F})\\cdot d\\mathbf{S}=\\oint_{\\partial S}\\mathbf{F}\\cdot d\\mathbf{r}$" },
    { cat: "積分・定理", term: "グリーンの恒等式", en: "Green's Identities", def: "発散定理から導かれるスカラー場とラプラシアンの部分積分公式。", formula: "$\\iiint_V(\\phi\\Delta\\psi-\\psi\\Delta\\phi)dV=\\iint_{\\partial V}(\\phi\\psi_n-\\psi\\phi_n)dS$" },
    { cat: "発展・物理", term: "ベクトルポテンシャル A", en: "Vector Potential", def: "ソレノイダル場 $\\mathbf{B}=\\nabla\\times\\mathbf{A}$ を生成する補助ベクトル場。ゲージ自由度を持つ。", formula: "$\\mathbf{B}=\\nabla\\times\\mathbf{A}$" },
    { cat: "発展・物理", term: "ヘルムホルツ分解", en: "Helmholtz Decomposition", def: "任意の減衰ベクトル場を渦なし成分と湧き出しなし成分へ一意分解する定理。", formula: "$\\mathbf{F}=-\\nabla\\phi+\\nabla\\times\\mathbf{A}$" },
    { cat: "発展・物理", term: "連続の式", en: "Continuity Equation", def: "質量や電荷など保存量の局所的な増減と流束の発散を結ぶ基本保存則。", formula: "$\\partial_t\\rho + \\nabla\\cdot(\\rho\\mathbf{v}) = 0$" },
    { cat: "発展・物理", term: "ディラックのデルタ関数", en: "Dirac Delta Distribution", def: "原点に集中した単位点源を表す超関数。逆二乗場の発散に現れる。", formula: "$\\nabla\\cdot(\\mathbf{r}/r^3)=4\\pi\\delta(\\mathbf{r})$" },
    { cat: "発展・物理", term: "微分形式と一般ストークス定理", en: "Differential Forms & Generalized Stokes", def: "grad・rot・div を外微分 $d$ に統一し、全積分定理を1行に集約する現代幾何学の枠組み。", formula: "$\\int_M d\\omega = \\int_{\\partial M}\\omega$" }
  ];

  window.VC_DATA = {
    STAGES,
    CHAPTERS,
    UNIFIED_THEOREMS,
    COORDINATES,
    IDENTITIES,
    PHYSICS_BRIDGE,
    PITFALLS,
    QUIZ_QUESTIONS,
    GLOSSARY
  };
})();
