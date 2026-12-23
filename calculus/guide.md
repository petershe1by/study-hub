# 高数期中备考 · 完整讲义（知识点与中英对照例题）

从《高数(1).pdf》第一章整理到第六章最后一页。每个课件小节先讲知识点与常用英文术语，再按原页顺序给出例题。每组含英文题干、中文题意、英文分步解答和中文解析。英文题干按原题的数学条件和问题整理，原页链接可用于核对课件用语、图示及标注。连续几页讲同一道题时合在一起，每个小问在解答中分别处理。

**英文卷常见指令**　*Evaluate* 求值，*differentiate* 求导，*find an antiderivative* 求一个原函数，*justify* 说明理由，*show that* 证明，*classify* 判定类型，*sketch* 画出大致图像，*determine whether it converges* 判断是否收敛，*particular solution* 特解，*general solution* 通解。

公式使用 Markdown 的 LaTeX 数学语法。页码均指原 PDF 的实际页码。

## 目录

课件按章和 § 小节标记。每条目录列出实际 PDF 页码，进入正文后每道例题也标有所属小节。

- [第1章 · 函数、极限与连续](#section-01)
  - [§1.1 函数](#unit-1-1)（PDF p5–p50）
  - [§1.2 数列极限](#unit-1-2)（PDF p51–p63）
  - [§1.3 函数的极限](#unit-1-3)（PDF p64–p76）
  - [§1.4 无穷小与无穷大](#unit-1-4)（PDF p77–p85）
  - [§1.5 极限运算法则](#unit-1-5)（PDF p86–p93）
  - [§1.6 极限存在准则](#unit-1-6)（PDF p94–p109）
  - [§1.7 无穷小的比较](#unit-1-7)（PDF p110–p119）
  - [§1.8 连续与间断](#unit-1-8)（PDF p120–p144）
  - [§1.9 闭区间上连续函数的性质](#unit-1-9)（PDF p145–p151）
- [第2章 · 导数与微分](#section-02)
  - [§2.1 导数的概念](#unit-2-1)（PDF p153–p170）
  - [§2.2 求导法则](#unit-2-2)（PDF p171–p205）
  - [§2.3 高阶导数与相关变化率](#unit-2-3)（PDF p206–p225）
  - [§2.4 微分](#unit-2-4)（PDF p226–p238）
- [第3章 · 中值定理与导数应用](#section-03)
  - [§3.1 微分中值定理](#unit-3-1)（PDF p240–p257）
  - [§3.2 洛必达法则](#unit-3-2)（PDF p258–p275）
  - [§3.3 泰勒公式](#unit-3-3)（PDF p276–p292）
  - [§3.4 单调性与极值](#unit-3-4)（PDF p293–p315）
  - [§3.5 函数图形](#unit-3-5)（PDF p316–p335）
  - [§3.6 曲率](#unit-3-6)（PDF p336–p344）
- [第4章 · 不定积分](#section-04)
  - [§4.1 不定积分的概念与性质](#unit-4-1)（PDF p346–p361）
  - [§4.2 不定积分换元法](#unit-4-2)（PDF p362–p395）
  - [§4.3 分部积分法](#unit-4-3)（PDF p396–p413）
  - [§4.4 有理函数的积分](#unit-4-4)（PDF p414–p434）
- [第5章上 · 定积分与反常积分](#section-05)
  - [§5.1 定积分的概念](#unit-5-1)（PDF p436–p448）
  - [§5.2 定积分的性质](#unit-5-2)（PDF p449–p461）
  - [§5.3 微积分基本定理](#unit-5-3)（PDF p462–p480）
  - [§5.4 定积分的换元与分部积分](#unit-5-4)（PDF p481–p501）
  - [§5.5 反常积分](#unit-5-5)（PDF p502–p522）
- [第5章下 · 定积分的几何与物理应用](#section-05b)
  - [§5.6 定积分的几何应用](#unit-5-6)（PDF p523–p556）
  - [§5.7 定积分的物理应用](#unit-5-7)（PDF p557–p566）
- [第6章 · 微分方程](#section-06)
  - [§6.1 微分方程的基本概念](#unit-6-1)（PDF p568–p577）
  - [§6.2 一阶常微分方程](#unit-6-2)（PDF p578–p596）
  - [§6.3 高阶线性微分方程](#unit-6-3)（PDF p597–p628）

- [作业总习题 · 第一章 §1.10（印刷页 9–11）](#homework-a)
- [作业总习题 · 第二章 §2.5（印刷页 18–20）](#homework-b)
- [作业总习题 · 第三章 §3.6（印刷页 27–30）](#homework-c)
- [附录 · 定理推导、英文题干与考前速查](#appendix-review)

<a id="section-01"></a>

## 第1章 · 函数、极限与连续 / Functions, Limits and Continuity

原课件 PDF p5–151

<a id="unit-1-1"></a>

### §1.1 函数 / Functions

**课件范围　PDF p5–p50**

**知识点 / Key concepts**

**英文术语**　domain 定义域，range 值域，piecewise-defined function 分段函数，inverse function 反函数。

**1. 函数、定义域和值域**

函数 $y=f(x)$ 是一条对应规则：每个允许输入的 $x$ 必须对应唯一输出。定义域 $D$ 是允许输入的集合，值域是实际得到的 $\{f(x):x\in D\}$。求定义域时，应同时满足：分母非零、偶次根号内非负、对数真数为正、反正弦与反余弦的输入在 $[-1,1]$。复合函数 $f(g(x))$ 还要求 $g(x)$ 落入外层 $f$ 的定义域。不要只检查最外层。

图像由点 $(x,f(x))$ 构成。竖线检验判断是否为 $x$ 的函数：任意竖线与图像至多有一个交点。横线检验判断是否一一对应，进而能否在该定义域上建立反函数。圆的完整图像不通过竖线检验，上半圆则可以。

分段函数应先判断输入属于哪一段，再代入对应公式。$|x|=x$（$x\ge0$）、$|x|=-x$（$x<0$）；$\operatorname{sgn}x$ 分别取 $-1,0,1$。常用恒等式：

$$\max(a,b)=\frac{a+b+|a-b|}{2},\qquad \min(a,b)=\frac{a+b-|a-b|}{2}.$$

**2. 单调性、奇偶性、周期性**

严格递增指 $x_1<x_2\Rightarrow f(x_1)<f(x_2)$；不减则允许等号。讨论单调性必须指定区间。奇偶性先检查定义域关于原点对称：偶函数满足 $f(-x)=f(x)$，图像关于 $y$ 轴对称；奇函数满足 $f(-x)=-f(x)$，图像关于原点对称。$f(x+T)=f(x)$ 对所有允许的 $x$ 成立，且 $T>0$，才是周期关系。常函数每个正数都是周期，因此没有最小正周期。

函数相加、相乘时定义域取交集，作商还要排除分母的零点。$f\circ g$ 与 $g\circ f$ 通常不同。反函数 $f^{-1}$ 表示把输入输出交换，绝不是 $1/f$；其定义域和值域分别是原函数的值域和定义域，图像关于 $y=x$ 对称。

**3. 基本初等函数与图像变换**

幂函数 $x^\alpha$ 的定义域取决于指数。实数指数通常先在 $x>0$ 上讨论；整数、分数指数可有更大的实定义域。多项式在整个实轴有定义，有理函数需排除分母的零点。指数 $a^x$ 要求 $a>0$，通常讨论 $a\ne1$；对数 $\log_a x$ 还要求 $x>0$。$a>1$ 时指数和对数递增，$0<a<1$ 时递减。

$y=f(x-h)+k$ 向右平移 $h$、向上平移 $k$。$af(x)$ 改变纵坐标，$f(bx)$ 改变横坐标，横向缩放因子为 $1/|b|$。负的外系数产生关于 $x$ 轴的反射，负的内系数产生关于 $y$ 轴的反射。

三角函数使用弧度：$\sin x=y/r$、$\cos x=x/r$、$\tan x=y/x$，$\sec x=1/\cos x$、$\csc x=1/\sin x$。正弦余弦周期 $2\pi$，正切余切周期 $\pi$。记住 $\sin^2x+\cos^2x=1$，$1+\tan^2x=\sec^2x$，$1+\cot^2x=\csc^2x$。和差公式用于移去 $n\pi$，半角公式 $1-\cos x=2\sin^2(x/2)$ 常用于极限。

反三角函数的主值区间决定答案：

|函数|定义域|值域|
|---|---|---|
|$\arcsin x$|$[-1,1]$|$[-\pi/2,\pi/2]$|
|$\arccos x$|$[-1,1]$|$[0,\pi]$|
|$\arctan x$|$\mathbb R$|$(-\pi/2,\pi/2)$|

双曲函数：$\sinh x=(e^x-e^{-x})/2$，$\cosh x=(e^x+e^{-x})/2$，$\tanh x=\sinh x/\cosh x$，且 $\cosh^2x-\sinh^2x=1$。课件同时使用 sh、ch、th 的记号。

**课件例题 / Worked examples**

#### 01-01 · p12

**所属单元　§1.1 函数** · 课件原页　[p12](slides/p-012.webp)

**English prompt**

Identify the input and output in the boiling-point, interest, and circle-area examples. Give the physical domain of the area function.

**中文题意**

在沸点与海拔、利息与存期、圆面积与半径三个例子中，分别指出自变量和因变量，并写出圆面积模型的实际定义域。

**Worked solution**

1. Altitude is the input for boiling point. With the other account terms fixed, duration is the input for interest.
2. For the circle, input radius $r$ gives output $A(r)=\pi r^2$. A physical radius is nonnegative, so take $r\ge0$.

**中文解析**

沸点依赖海拔，利息依赖存期，圆面积依赖半径。

先说明哪个量是输入，再说明输出。

圆面积模型 $A(r)=\pi r^2$ 的实际定义域为 $r\ge0$，不能把实际模型的定义域机械写成整个实轴。

#### 01-02 · p21

**所属单元　§1.1 函数** · 课件原页　[p21](slides/p-021.webp)

**English prompt**

Use the vertical-line test to decide when a graph represents a function of $x$.

**中文题意**

如何用竖线检验判断给定曲线是否是 $y$ 关于 $x$ 的函数图像？

**Worked solution**

1. Fix an abscissa $x=a$. Each intersection of the vertical line $x=a$ gives a possible output.
2. A graph represents a function on its projection onto the $x$-axis exactly when each such vertical line meets it once.

**中文解析**

固定一个 $x$，若能找到两个不同的 $y$，则不满足函数“唯一输出”的要求。

竖线检验的理由就是定义本身。

#### 01-03 · p30

**所属单元　§1.1 函数** · 课件原页　[p30](slides/p-030.webp)

**English prompt**

Describe the graph of $y=x\sin x$, including symmetry, zeros, and bounds.

**中文题意**

分析 $y=x\sin x$ 的对称性、零点、符号与图像的包络线。

**Worked solution**

1. Since $(-x)\sin(-x)=x\sin x$, reflect the positive half across the $y$-axis.
2. Solve $x\sin x=0$ to get $x=k\pi$. Between consecutive zeros use the sign of $\sin x$ for $x>0$.
3. Use $|\sin x|\le1$ to draw envelopes $y=\pm|x|$. At $x=\pi/2+2k\pi$ the values grow without bound, which rules out periodicity for this continuous function.

**中文解析**

定义域为 $\mathbb R$，因为两个奇函数相乘，所以是偶函数。

$|x\sin x|\le|x|$，图像在 $y=\pm|x|$ 之间振荡，零点为 $k\pi$。

它不是周期函数，振幅随 $|x|$ 增长。

进一步定位极值应求导 $y'=\sin x+x\cos x$，不能把正弦的极值点直接搬过来。

#### 01-04 · p32—34

**所属单元　§1.1 函数** · 课件原页　[p32](slides/p-032.webp) · [p33](slides/p-033.webp) · [p34](slides/p-034.webp)

**English prompt**

Describe the transformations producing $y=x^2+c$, $y=(x-h)^2$, $y=3\sqrt x$, and $y=\sqrt{3x}$.

**中文题意**

说明如何从 $y=x^2$ 或 $y=\sqrt x$ 得到 $y=x^2+c$、$y=(x-h)^2$、$y=3\sqrt x$、$y=\sqrt{3x}$。

**Worked solution**

1. Translate $(x,x^2)$ to $(x,x^2+c)$ for the first graph and to $(x+h,x^2)$ for the second.
2. For the last two graphs, a point $(u,\sqrt u)$ moves to $(u,3\sqrt u)$ or $(u/3,\sqrt u)$, respectively.

**中文解析**

$x^2+c$ 把抛物线竖直平移，$(x-h)^2$ 把它水平平移。

$3\sqrt{x}$ 是把每个纵坐标乘3，$\sqrt{3x}$ 是把原图横坐标除以3；

两者对应的操作不同。

#### 01-05 · p42、44、46

**所属单元　§1.1 函数** · 课件原页　[p42](slides/p-042.webp) · [p44](slides/p-044.webp) · [p46](slides/p-046.webp)

**English prompt**

Evaluate $\arcsin(1/2)$, $\arcsin(\sqrt3/2)$, $\arccos(1/2)$, $\arccos(-\sqrt3/2)$, $\arctan(\sqrt3/3)$, and $\arctan(\sqrt3)$.

**中文题意**

分别求 $\arcsin(1/2)$、$\arcsin(\sqrt3/2)$、$\arccos(1/2)$、$\arccos(-\sqrt3/2)$、$\arctan(\sqrt3/3)$、$\arctan(\sqrt3)$ 的主值。

**Worked solution**

1. For inverse sine, pick the angle in $[-\pi/2,\pi/2]$. The two answers are $\pi/6$ and $\pi/3$.
2. For inverse cosine, use $[0,\pi]$. The answers are $\pi/3$ and $\pi-\pi/6=5\pi/6$.
3. For inverse tangent, use $(-\pi/2,\pi/2)$. The answers are $\pi/6$ and $\pi/3$.

**中文解析**

$\arcsin(1/2)=\pi/6$，$\sin^{-1}(\sqrt3/2)=\pi/3$；

$\arccos(1/2)=\pi/3$，$\cos^{-1}(-\sqrt3/2)=5\pi/6$；

$\arctan(\sqrt3/3)=\pi/6$，$\tan^{-1}\sqrt3=\pi/3$。

这里的上标 $-1$ 表示反函数。

步骤是先找三角函数等于给定数的角，再选主值区间中的那个角。

#### 01-06 · p50

**所属单元　§1.1 函数** · 课件原页　[p50](slides/p-050.webp)

**English prompt**

Find the domain and range of the real-valued square-root function.

**中文题意**

确定实值函数 $f(x)=\sqrt x$ 的定义域与值域。

**Worked solution**

1. Require $x\ge0$ for a real square root and choose the nonnegative root.
2. Every $y\ge0$ occurs because $x=y^2$ gives $\sqrt x=y$. Both sets are $[0,\infty)$.

**中文解析**

$f(x)=\sqrt{x}$ 的输入必须非负，输出也非负。

若箭头输入为 $a\ge0$，输出就是 $\sqrt a$；

负数在当前实函数范围内不允许输入。

<a id="unit-1-2"></a>

### §1.2 数列极限 / Limits of Sequences

**课件范围　PDF p51–p63**

**知识点 / Key concepts**

**英文术语**　sequence 数列，converge 收敛，subsequence 子列，bounded 有界。

**1. 数列极限的 $\varepsilon$—$N$ 定义**

$$\lim_{n\to\infty}x_n=A\iff\forall\varepsilon>0,\ \exists N,\ n>N\Rightarrow|x_n-A|<\varepsilon.$$

“任意”意味着误差要求可以无限严格；$N$ 可以依赖 $\varepsilon$；$n>N$ 后要对所有项成立，不能只找某一项。定义证明通常倒着分析：解 $|x_n-A|<\varepsilon$ 得到对 $n$ 的充分要求，再正着写出选取 $N$ 和检验。

收敛数列的极限唯一且数列有界；有界不一定收敛。若 $A>0$，充分靠后的项为正，即保号性。任意子列均趋于同一极限；反过来，找到两个极限不同的子列即可证明原数列不收敛。有限项的修改不影响极限。

**课件例题 / Worked examples**

#### 01-07 · p57，例1①

**所属单元　§1.2 数列极限** · 课件原页　[p57](slides/p-057.webp)

**English prompt**

Prove that $\lim_{n\to\infty}n/(n+1)=1$ using the definition of a sequence limit.

**中文题意**

证明 $n/(n+1)\to1$。

**Worked solution**

1. Given $\varepsilon>0$, the error is $\lvert n/(n+1)-1\rvert=1/(n+1)$.
2. Choose an integer $N>1/\varepsilon$. For every $n>N$, $1/(n+1)<1/n<1/N<\varepsilon$, as required.

**中文解析**

误差为 $1/(n+1)$。

给定 $\varepsilon>0$，取整数 $N>\max(0,1/\varepsilon)$；

若 $n>N$，则 $|n/(n+1)-1|=1/(n+1)<1/n<\varepsilon$。

$N$ 不唯一，选简单且保证不等式成立的数即可。

#### 01-08 · p57，例1②

**所属单元　§1.2 数列极限** · 课件原页　[p57](slides/p-057.webp)

**English prompt**

Use the definition to prove that a constant sequence $x_n=C$ converges to $C$.

**中文题意**

证明常数列 $C\to C$。

**Worked solution**

1. Given $\varepsilon>0$, take $N=1$. Then $|x_n-C|=0<\varepsilon$ whenever $n>N$.

**中文解析**

对任意 $\varepsilon>0$，任取 $N=1$，误差恒为0，小于 $\varepsilon$。

#### 01-09 · p57，例1③

**所属单元　§1.2 数列极限** · 课件原页　[p57](slides/p-057.webp)

**English prompt**

Use the definition to prove $\lim_{n\to\infty}q^{n-1}=0$ for $|q|<1$.

**中文题意**

证明 $q^{n-1}\to0$（$|q|<1$）。

**Worked solution**

1. If $q=0$, all terms with $n>1$ are zero. Otherwise set $r=|q|\in(0,1)$.
2. The target $r^{n-1}<\varepsilon$ is equivalent to $(n-1)\ln r<\ln\varepsilon$. Dividing by $\ln r<0$ reverses the inequality.
3. Take an integer $N>\max\{1,1+\ln\varepsilon/\ln r\}$. Then $|q^{n-1}|<\varepsilon$ for all $n>N$.

**中文解析**

若 $q=0$，从第二项起结论显然。

若 $0<|q|<1$，记 $r=|q|$。

要求 $r^{n-1}<\varepsilon$，取对数并注意 $\ln r<0$，得到 $n>1+\ln\varepsilon/\ln r$。

取大于这个数及1的整数 $N$ 即可。

负的 $q$ 通过绝对值一并处理。

#### 01-10 · p60，例2

**所属单元　§1.2 数列极限** · 课件原页　[p60](slides/p-060.webp)

**English prompt**

Show that $(-1)^n$ is divergent.

**中文题意**

证明数列 $(-1)^n$ 不收敛。

**Worked solution**

1. For $n=2k$, the subsequence equals $1$. For $n=2k+1$, it equals $-1$.
2. Every subsequence of a convergent sequence has the same limit, so the two values contradict convergence.

**中文解析**

偶数子列恒为1，奇数子列恒为 $-1$。

若原数列收敛，两子列必须趋于同一极限，矛盾。

#### 01-11 · p63，例3

**所属单元　§1.2 数列极限** · 课件原页　[p63](slides/p-063.webp)

**English prompt**

Find the limit of $P(n)/Q(n)$ for polynomials of degrees $m\le k$, with leading coefficients $a_m$ and $b_k\ne0$.

**中文题意**

两个多项式 $P(n),Q(n)$ 的次数分别为 $m,k$，其中 $m\le k$，首项系数分别为 $a_m,b_k$。求 $n\to\infty$ 时 $P(n)/Q(n)$ 的极限。

**Worked solution**

1. Divide numerator and denominator by $n^k$. The denominator converges to $b_k$.
2. If $m<k$, each numerator term contains a negative power of $n$, giving limit zero. If $m=k$, only the leading term survives, giving $a_m/b_k$.

**中文解析**

最高次分别为 $m,k$，首项系数非零且 $m\le k$。

分子分母同除 $n^k$，所有负幂趋0，得到 $m<k$ 时极限0，$m=k$ 时为首项系数之比。

若拓展到 $m>k$，应按系数与幂次判断符号，不能笼统写成 $+\infty$。

<a id="unit-1-3"></a>

### §1.3 函数的极限 / Limits of Functions

**课件范围　PDF p64–p76**

**知识点 / Key concepts**

**英文术语**　one-sided limit 单侧极限，horizontal asymptote 水平渐近线，sequential criterion 数列判据。

有限点定义把 $n>N$ 改成 $0<|x-x_0|<\delta$。去心条件排除了 $x=x_0$，因此极限与该点函数值无关。$x\to+\infty$ 用 $x>X$，$x\to-\infty$ 用 $x<-X$，$x\to\infty$（双向）用 $|x|>X$。左右极限都存在且相等，双侧极限才存在。

海涅定理：$f(x)\to A$ 当且仅当任意满足 $x_n\to x_0$、$x_n\ne x_0$ 的数列都有 $f(x_n)\to A$。它特别适合证明振荡函数极限不存在。

若 $\lim_{x\to+\infty}f(x)=L$ 或 $\lim_{x\to-\infty}f(x)=L$，则 $y=L$ 是对应方向的水平渐近线。判断左右极限时，始终使用该侧成立的公式。

**课件例题 / Worked examples**

#### 01-12 · p67，例1

**所属单元　§1.3 函数的极限** · 课件原页　[p67](slides/p-067.webp)

**English prompt**

Use the definition to prove $(x+1)/(2x+1)\to1/2$ as $|x|\to\infty$.

**中文题意**

定义证明 $(x+1)/(2x+1)\to1/2$（$|x|\to\infty$）。

**Worked solution**

1. Subtract $1/2$ to obtain absolute error $1/(2|2x+1|)$.
2. For $|x|>1$, the reverse triangle inequality bounds this by $1/[2(2|x|-1)]$.
3. Given $\varepsilon>0$, take $X>\max\{1,\frac12+\frac1{4\varepsilon}\}$. For $|x|>X$ the bound is less than $\varepsilon$.

**中文解析**

误差 $1/[2|2x+1|]\le1/[2(2|x|-1)]$。

先要求 $|x|>1$，再要求右侧小于 $\varepsilon$，取 $X>\max\{1,\frac12+\frac1{4\varepsilon}\}$。

对所有 $|x|>X$ 完成检验。

这一步用到了 $|2x+1|\ge2|x|-1$。

#### 01-13 · p68，例2

**所属单元　§1.3 函数的极限** · 课件原页　[p68](slides/p-068.webp)

**English prompt**

Find the horizontal asymptotes of $e^x$, $1/x$, and $(x+1)/(2x+1)$.

**中文题意**

求 $e^x$、$1/x$、$(x+1)/(2x+1)$ 的水平渐近线。

**Worked solution**

1. Check both infinite directions. For $e^x$, the left limit is zero and the right limit is $+\infty$, so $y=0$ is a left horizontal asymptote.
2. For $1/x$ both limits are zero. For the rational function divide top and bottom by $x$ to obtain limit $1/2$ on both ends.

**中文解析**

$e^x\to0$（$x\to-\infty$），故 $y=0$ 是左侧水平渐近线。

$(x+1)/(2x+1)$ 的水平渐近线为 $y=1/2$，$1/x$ 为 $y=0$。

应分别判断正、负无穷方向。

#### 01-14 · p71，例3

**所属单元　§1.3 函数的极限** · 课件原页　[p71](slides/p-071.webp)

**English prompt**

Prove that $2(x^2-1)/(x-1)\to4$ as $x\to1$ by the $\varepsilon$–$\delta$ definition.

**中文题意**

证明 $2(x^2-1)/(x-1)\to4$（$x\to1$）。

**Worked solution**

1. On the punctured neighborhood $x\ne1$, factor and cancel $x-1$ to get $2(x+1)$.
2. For each $\varepsilon>0$ let $\delta=\varepsilon/2$. When $0<|x-1|<\delta$, the error is $|2(x+1)-4|=2|x-1|<\varepsilon$.

**中文解析**

在 $x\ne1$ 时约成 $2(x+1)$，误差 $2|x-1|$。

取 $\delta=\varepsilon/2$ 即可。

原式在1处无定义，完全不妨碍极限存在。

#### 01-15 · p73，例4的各项

**所属单元　§1.3 函数的极限** · 课件原页　[p73](slides/p-073.webp)

**English prompt**

Find the limits in the six parts. At $x=0$ consider the piecewise function $f(x)=1+x$ for $x<0$, $f(0)=0$, $f(x)=x-1$ for $x>0$, and the functions $e^{-1/x^2}$, $\arctan(1/x)$ and $|x|/x$. At infinity consider $\arctan x$ and $e^x$.

**中文题意**

求六个极限。分段函数 $f(x)=1+x$（$x<0$）、$f(0)=0$、$f(x)=x-1$（$x>0$）在 $0$ 处的极限。另求 $\arctan x$ 和 $e^x$ 在两端无穷远时的极限，以及 $e^{-1/x^2}$、$\arctan(1/x)$、$|x|/x$ 在 $x\to0$ 时的极限。

**Worked solution**

1. For the piecewise function the left limit is $1$ and the right limit is $-1$, so the two-sided limit does not exist.
2. For $\arctan x$ the two infinite directions give $-\pi/2$ and $\pi/2$. For $e^x$ they give $0$ and $+\infty$. Neither has a common limit in both directions.
3. Since $-1/x^2\to-\infty$ on both sides, $e^{-1/x^2}\to0$.
4. For $\arctan(1/x)$ the left and right limits are $-\pi/2$ and $\pi/2$. For $|x|/x$ they are $-1$ and $1$. Both two-sided limits fail.

**中文解析**

分段函数左侧 $1+x$、右侧 $x-1$、点值0，在0的左右极限分别是1和 $-1$，所以双侧极限不存在。

$\arctan x$ 在正、负无穷分别趋 $\pi/2,-\pi/2$，双向极限不存在。

$e^x$ 在负无穷趋0、正无穷趋 $+\infty$，双向没有统一极限。

$e^{-1/x^2}\to0$，因为指数趋 $-\infty$。

$\arctan(1/x)$ 的左右极限分别为 $-\pi/2,\pi/2$。

$|x|/x$ 左侧为 $-1$、右侧为1。

后两项均没有双侧极限。

#### 01-16 · p76，例5

**所属单元　§1.3 函数的极限** · 课件原页　[p76](slides/p-076.webp)

**English prompt**

Prove that $\lim_{x\to0}\sin(1/x)$ does not exist.

**中文题意**

证明 $\lim_{x\to0}\sin(1/x)$ 不存在。

**Worked solution**

1. Take $x_n=(2n\pi+\pi/2)^{-1}$ and $z_n=(2n\pi+3\pi/2)^{-1}$. Both tend to $0$ through positive values.
2. The outputs are $1$ and $-1$ on the two sequences. The sequential criterion therefore rules out even a right-hand limit.

**中文解析**

取 $x_n=1/(2n\pi+\pi/2)$，$y_n=1/(2n\pi+3\pi/2)$。

两列均趋0且非零，但函数值分别恒为1和 $-1$。

用海涅定理得出不存在。

不能仅说“图像振荡”而不提供论证。

<a id="unit-1-4"></a>

### §1.4 无穷小与无穷大 / Infinitesimals and Infinite Quantities

**课件范围　PDF p77–p85**

**知识点 / Key concepts**

**英文术语**　infinitesimal 无穷小，unbounded 无界，vertical asymptote 竖直渐近线。

无穷小就是在指定趋向下极限为0的变量，不是“特别小的固定正数”。无穷大是绝对值最终超过任意给定正数，允许正负变化；$+\infty$ 和 $-\infty$ 则额外限制符号。无界只要求能找到任意大的值，无穷大要求趋向过程中最终一直很大，两者不能互换。非零无穷小的倒数是无穷大，反之亦然。

有限个无穷小的和、积仍是无穷小；有界量乘无穷小为无穷小。“两个无穷小相除”结果不确定，如 $x^2/x\to0$、$x/x\to1$、$x/x^2$ 无穷大。

若 $f$ 在 $x_0$ 的至少一侧趋于 $+\infty$ 或 $-\infty$，则 $x=x_0$ 是竖直渐近线。使用定义证明 $|f(x)|\to\infty$ 时，要从任意阈值 $M>0$ 出发，给出保证 $|f(x)|>M$ 的邻域。

**课件例题 / Worked examples**

#### 01-17 · p78，例1—3

**所属单元　§1.4 无穷小与无穷大** · 课件原页　[p78](slides/p-078.webp)

**English prompt**

State the condition for an infinitesimal at infinity. Decide whether $x-1$ and $1/x$ are infinitesimals at the approaches shown.

**中文题意**

写出无穷远处无穷小量的定义。判断 $x-1$ 在 $x\to1$ 与 $x\to0$ 时，以及 $1/x$ 在 $|x|\to\infty$ 与 $x\to0$ 时是否为无穷小。

**Worked solution**

1. By definition, for each $\varepsilon>0$ one can choose $X$ so that $|f(x)|<\varepsilon$ for $|x|>X$.
2. For $x-1$ the limits at $1$ and $0$ are respectively $0$ and $-1$. Only the first gives an infinitesimal.
3. For $1/x$, take $X>1/\varepsilon$ at infinity. At $0$ its magnitude diverges, so it is not an infinitesimal there.

**中文解析**

$x-1$ 在 $x\to1$ 是无穷小，在 $x\to0$ 则趋 $-1$；

$1/x$ 在 $|x|\to\infty$ 是无穷小，在 $x\to0$ 则是无穷大。

#### 01-18 · p81，例4

**所属单元　§1.4 无穷小与无穷大** · 课件原页　[p81](slides/p-081.webp)

**English prompt**

Evaluate $\lim_{x\to0}x\sin(1/x)$.

**中文题意**

计算 $\lim_{x\to0}x\sin(1/x)$。

**Worked solution**

1. From $|\sin(1/x)|\le1$, obtain $-|x|\le x\sin(1/x)\le|x|$.
2. Both outer functions tend to $0$, so the squeeze theorem gives $0$.

**中文解析**

$|x\sin(1/x)|\le|x|\to0$，夹逼得0。

这里不需要也不能要求 $\sin(1/x)$ 自身有极限。

#### 01-19 · p82—83，例5—8

**所属单元　§1.4 无穷小与无穷大** · 课件原页　[p82](slides/p-082.webp) · [p83](slides/p-083.webp)

**English prompt**

Compare $1/x$ at zero and infinity, prove the magnitude of $1/(1-x)$ diverges as $x\to1$, and identify its vertical asymptote.

**中文题意**

比较 $1/x$ 在无穷远与零附近的行为。用定义证明 $|1/(1-x)|$ 在 $x\to1$ 时趋向正无穷，并判断竖直渐近线。

**Worked solution**

1. For $1/x$, the magnitude tends to $0$ at infinity and to $+\infty$ at zero.
2. Given $M>0$, choose $\delta=1/M$. If $0<|x-1|<\delta$, then $|1/(1-x)|=1/|x-1|>M$.
3. The denominator is positive on the left and negative on the right. The respective signed limits are $+\infty$ and $-\infty$, and $x=1$ is the vertical asymptote.

**中文解析**

给定 $M>0$，取 $\delta=1/M$，则 $0<|x-1|<\delta$ 时 $|1/(x-1)|>M$。

若函数写成 $1/(1-x)$，左侧趋 $+\infty$、右侧趋 $-\infty$；

双侧只可说绝对值无穷大。

#### 01-20 · p85，例9

**所属单元　§1.4 无穷小与无穷大** · 课件原页　[p85](slides/p-085.webp)

**English prompt**

Explain why $x\cos x$ is unbounded but does not tend to infinity in magnitude as $x\to+\infty$.

**中文题意**

说明为什么 $x\cos x$ 无界，却不满足 $x\to+\infty$ 时绝对值趋于无穷大。

**Worked solution**

1. At $x=2n\pi$, its value is $2n\pi$, so the function is unbounded.
2. At $x=\pi/2+n\pi$, its value is zero for arbitrarily large $x$. Thus it cannot eventually exceed any fixed positive threshold in magnitude.

**中文解析**

取 $x_n=2n\pi$，函数值 $2n\pi$ 无界；

另取 $y_n=\pi/2+n\pi$，函数值恒为0。

趋于无穷的输入仍不断产生0，否定了“最终绝对值超过任意 $M$”。

<a id="unit-1-5"></a>

### §1.5 极限运算法则 / Rules for Finding Limits

**课件范围　PDF p86–p93**

**知识点 / Key concepts**

**英文术语**　limit laws 极限运算法则，quotient 商，indeterminate form 未定式，rationalize 有理化。

两个有限极限可以相加、相减、相乘；相除还要求分母极限非零。$0/0$ 是未定式，要先化简；$\infty-\infty$ 也不能直接相减。有限个项可逐项求极限，项数随 $n$ 增加时不可照搬。

内层函数 $g(x)\to a$、外层函数 $f(u)\to A$（$u\to a$）时，若 $g(x)$ 在所讨论的去心邻域中避开 $a$，就可以把外层极限代入复合。若 $f$ 在 $a$ 连续，则即使内层取到 $a$ 也可直接代入。

**课件例题 / Worked examples**

#### 01-21 · p88，例1—2

**所属单元　§1.5 极限运算法则** · 课件原页　[p88](slides/p-088.webp)

**English prompt**

Apply the limit laws to $f_1+f_2-f_3$ given $f_i\to A_i$, and find the limit of a polynomial $P(x)$ as $x\to x_0$.

**中文题意**

已知 $f_i(x)\to A_i$，求 $f_1(x)+f_2(x)-f_3(x)$ 的极限，并求多项式 $P(x)$ 在 $x\to x_0$ 时的极限。

**Worked solution**

1. Addition and scalar multiplication give $A_1+A_2-A_3$.
2. Each monomial $a_jx^j\to a_jx_0^j$ by the product law. Add the finitely many limits to obtain $P(x_0)$.

**中文解析**

若 $f_i\to A_i$，则 $f_1+f_2-f_3\to A_1+A_2-A_3$。

$p(x)=a_nx^n+\cdots+a_0$ 在 $x\to x_0$ 时逐项取极限，得到 $p(x_0)$。

这就是多项式可以直接代入的理由。

#### 01-22 · p89，例3

**所属单元　§1.5 极限运算法则** · 课件原页　[p89](slides/p-089.webp)

**English prompt**

Evaluate $\lim_{x\to3}(x-3)/(x^2-9)$.

**中文题意**

计算 $\lim_{x\to3}(x-3)/(x^2-9)$。

**Worked solution**

1. Direct substitution gives $0/0$. Factor $x^2-9=(x-3)(x+3)$.
2. For $x\ne3$ the quotient is $1/(x+3)$. Take the limit of that expression to get $1/6$.

**中文解析**

先分解 $x^2-9=(x-3)(x+3)$，在去心邻域约掉公共因子，变为 $1/(x+3)$，极限为 $1/6$。

不能对原式直接使用分母极限非零的商法则。

#### 01-23 · p89，例4

**所属单元　§1.5 极限运算法则** · 课件原页　[p89](slides/p-089.webp)

**English prompt**

Evaluate $\lim_{|x|\to\infty}\sin x/x$.

**中文题意**

计算 $\lim_{|x|\to\infty}\sin x/x$。

**Worked solution**

1. Bound $|\sin x/x|\le1/|x|$. The bound tends to zero in either direction, so the quotient tends to $0$.

**中文解析**

分子绝对值不超过1，故商的绝对值不超过 $1/|x|$。

不要与 $x\to0$ 时极限1混淆。

#### 01-24 · p89，例5

**所属单元　§1.5 极限运算法则** · 课件原页　[p89](slides/p-089.webp)

**English prompt**

Find the one-sided limits of $(2x-3)/(x^2-5x+4)$ at $x=1$ and decide if a two-sided limit exists.

**中文题意**

求极限 $\lim_{x\to1}(2x-3)/(x^2-5x+4)$。

**Worked solution**

1. Factor the denominator as $(x-1)(x-4)$. Near $1$, $2x-3<0$ and $x-4<0$, so their ratio is positive and tends to $1/3$.
2. Dividing by $x-1$ therefore gives $-\infty$ on the left and $+\infty$ on the right. There is no common signed limit.

**中文解析**

分子趋 $-1$，分母 $(x-1)(x-4)$ 趋0，所以绝对值趋无穷。

更精确地，左侧分母为正，极限 $-\infty$；

右侧分母为负，极限 $+\infty$。

没有同号的双侧无穷极限。

#### 01-25 · p90，例6

**所属单元　§1.5 极限运算法则** · 课件原页　[p90](slides/p-090.webp)

**English prompt**

Evaluate $\lim_{|x|\to\infty}(3x^3+4x^2+2)/(7x^3+5x-3)$.

**中文题意**

计算 $\lim_{|x|\to\infty}(3x^3+4x^2+2)/(7x^3+5x-3)$。

**Worked solution**

1. Divide by $x^3$ to obtain $(3+4/x+2/x^3)/(7+5/x^2-3/x^3)$.
2. The reciprocal powers vanish and the limiting denominator is nonzero, giving $3/7$.

**中文解析**

同除 $x^3$，得 $(3+4/x+2/x^3)/(7+5/x^2-3/x^3)\to3/7$。

一般有理式按最高次数比较。

#### 01-26 · p90，例7

**所属单元　§1.5 极限运算法则** · 课件原页　[p90](slides/p-090.webp)

**English prompt**

Evaluate $\lim_{x\to0}(\sqrt{1+x}-1)/(3x)$.

**中文题意**

计算 $\lim_{x\to0}(\sqrt{1+x}-1)/(3x)$。

**Worked solution**

1. Multiply by $(\sqrt{1+x}+1)/(\sqrt{1+x}+1)$. The resulting numerator is $x$.
2. Cancel $x\ne0$ and take the limit of $1/[3(\sqrt{1+x}+1)]$ to get $1/6$.

**中文解析**

乘共轭后变成 $1/[3(\sqrt{1+x}+1)]$，极限 $1/6$。

有根式差先考虑有理化。

#### 01-27 · p91，例8

**所属单元　§1.5 极限运算法则** · 课件原页　[p91](slides/p-091.webp)

**English prompt**

For a positive integer $n$, evaluate $\lim_{x\to0}[(1+x)^n-1]/x$.

**中文题意**

设 $n$ 为正整数，求 $\lim_{x\to0}[(1+x)^n-1]/x$。

**Worked solution**

1. Expand by the binomial theorem: $(1+x)^n-1=nx+\sum_{k=2}^n\binom nk x^k$.
2. Divide by $x$. All terms except $n$ contain positive powers of $x$ and tend to zero, so the limit is $n$.

**中文解析**

用二项式展开，分子 $nx+\binom n2x^2+\cdots+x^n$，除 $x$ 后只有常数 $n$ 留下。

#### 01-28 · p91，例9

**所属单元　§1.5 极限运算法则** · 课件原页　[p91](slides/p-091.webp)

**English prompt**

Evaluate $\lim_{x\to1}[1/(1-x)-2/(1-x^2)]$.

**中文题意**

计算 $\lim_{x\to1}[1/(1-x)-2/(1-x^2)]$。

**Worked solution**

1. Put both terms over $(1-x)(1+x)$. The numerator becomes $1+x-2=x-1$.
2. For $x\ne1$ the quotient reduces to $-1/(1+x)$, which tends to $-1/2$.

**中文解析**

通分成 $[(1+x)-2]/[(1-x)(1+x)]=-1/(1+x)$，极限 $-1/2$。

两个发散项不能分别取值再相减。

#### 01-29 · p92，例10

**所属单元　§1.5 极限运算法则** · 课件原页　[p92](slides/p-092.webp)

**English prompt**

Explain the failure of the composite limit rule when the inner function equals the limiting input of the outer function.

**中文题意**

构造一个反例，说明内层函数能取到外层函数的极限点时，为什么不能直接使用复合极限法则。

**Worked solution**

1. Take $g(x)=1$ for $x\ne0$ and $f(u)=2$ for $u\ne1$, $f(1)=3$. Then $g(x)\to1$ and $\lim_{u\to1}f(u)=2$.
2. But $f(g(x))=f(1)=3$ throughout the punctured neighborhood. Hence the composite limit is $3$.

**中文解析**

内层在 $x\ne0$ 时恒为1，而外层在 $u\ne1$ 时为2、在 $u=1$ 时为3。

虽然内层趋1，外层在 $u\to1$ 的去心极限是2，但复合函数恒取外层点值3。

原因是内层始终停在被外层极限排除的点上。

#### 01-30 · p93，例11

**所属单元　§1.5 极限运算法则** · 课件原页　[p93](slides/p-093.webp)

**English prompt**

Evaluate $\lim_{x\to a}(\sqrt[3]x-\sqrt[3]a)/\sqrt[3]{x-a}$ for $a\ne0$.

**中文题意**

设 $a\ne0$，求 $\lim_{x\to a}(\sqrt[3]x-\sqrt[3]a)/\sqrt[3]{x-a}$。

**Worked solution**

1. Factor $x-a=(\sqrt[3]x-\sqrt[3]a)(x^{2/3}+x^{1/3}a^{1/3}+a^{2/3})$.
2. The quotient becomes $(x-a)^{2/3}/(x^{2/3}+x^{1/3}a^{1/3}+a^{2/3})$. The numerator tends to zero and the denominator to $3a^{2/3}>0$, so the limit is $0$.

**中文解析**

利用立方差，分子等于 $(x-a)/(x^{2/3}+x^{1/3}a^{1/3}+a^{2/3})$。

再除 $\sqrt[3]{x-a}$，分子成为 $(x-a)^{2/3}\to0$，分母趋 $3a^{2/3}\ne0$，所以为0。

代入前先看分母。$x^{2/3}+x^{1/3}a^{1/3}+a^{2/3}\to3a^{2/3}>0$，所以剩下的分子 $(x-a)^{2/3}$ 趋零便足够。这也是题设要求 $a\ne0$ 的原因。

<a id="unit-1-6"></a>

### §1.6 极限存在准则 / Limit Existence Principles

**课件范围　PDF p94–p109**

**知识点 / Key concepts**

**英文术语**　squeeze theorem 夹逼定理，monotone convergence principle 单调收敛原理。

**夹逼定理。** 当 $g(x)\le f(x)\le h(x)$ 且两边都趋于同一有限值 $L$ 时，中间的 $f$ 也趋于 $L$。常用来处理有界振荡乘无穷小、$n$ 次根和最大项估计。

单调有界原理：递增且有上界、递减且有下界的数列收敛。递推题先证界和单调，再设极限代入递推式。只解不动点方程并没有证明数列收敛。

**2. 两个重要极限与等价无穷小**

$$\lim_{u\to0}\frac{\sin u}{u}=1,\qquad \lim_{u\to0}(1+u)^{1/u}=e.$$

第二个重要极限取自然对数后给出 $\lim_{u\to0}\ln(1+u)/u=1$。再令 $u=e^x-1$，可以得到 $\lim_{x\to0}(e^x-1)/x=1$。

**课件例题 / Worked examples**

#### 01-31 · p96—97，例1

**所属单元　§1.6 极限存在准则** · 课件原页　[p96](slides/p-096.webp) · [p97](slides/p-097.webp)

**English prompt**

Use the squeeze theorem to evaluate $\lim_{x\to0}x^2\sin(1/x)$.

**中文题意**

用夹逼定理求 $\lim_{x\to0}x^2\sin(1/x)$。

**Worked solution**

1. Multiply $-1\le\sin(1/x)\le1$ by the nonnegative $x^2$.
2. Both bounds $-x^2$ and $x^2$ tend to zero, so the limit is zero.

**中文解析**

$-x^2\le x^2\sin(1/x)\le x^2$，上下界均趋0。

比 $x\sin(1/x)$ 更快趋0，但仍不要求正弦项收敛。

#### 01-32 · p98，例2

**所属单元　§1.6 极限存在准则** · 课件原页　[p98](slides/p-098.webp)

**English prompt**

Evaluate $\lim_{n\to\infty}(1+2^n+3^n)^{1/n}$.

**中文题意**

计算 $\lim_{n\to\infty}(1+2^n+3^n)^{1/n}$。

**Worked solution**

1. Since $3^n\le1+2^n+3^n\le3\cdot3^n$, taking the positive $n$th root gives $3\le(1+2^n+3^n)^{1/n}\le 3\cdot3^{1/n}$.
2. Use $3^{1/n}=\exp((\ln3)/n)\to1$ and squeeze to get $3$.

**中文解析**

最大项为 $3^n$，所以 $3\le(1+2^n+3^n)^{1/n}\le3\,3^{1/n}$，而 $3^{1/n}\to1$，得3。

推广：有限个正数的 $n$ 次幂和的 $n$ 次根趋最大值。

#### 01-33 · p99—100

**所属单元　§1.6 极限存在准则** · 课件原页　[p99](slides/p-099.webp) · [p100](slides/p-100.webp)

**English prompt**

Prove $\lim_{u\to0}\sin u/u=1$ using the unit circle.

**中文题意**

用单位圆面积比较，证明 $\lim_{u\to0}\sin u/u=1$。

**Worked solution**

1. For $0<u<\pi/2$ in radians, compare the inner triangle, sector and outer triangle to obtain $\sin u/2<u/2<\tan u/2$.
2. Rearrange to $\cos u<\sin u/u<1$ and squeeze to get the right-hand limit $1$. The ratio is even, giving the left-hand limit as well.

**中文解析**

对 $0<u<\pi/2$，单位圆面积比较给出 $\sin u<u<\tan u$，于是 $\cos u<\sin u/u<1$。

夹逼得1；

再利用 $\sin(-u)/(-u)=\sin u/u$ 推广到两侧。

#### 01-34 · p101，例3—5

**所属单元　§1.6 极限存在准则** · 课件原页　[p101](slides/p-101.webp)

**English prompt**

Evaluate the limits at zero of $\sin(5x)/\sin x$, $\tan x/x$, and $(1-\cos x)/x^2$.

**中文题意**

分别求 $\sin(5x)/\sin x$、$\tan x/x$、$(1-\cos x)/x^2$ 在 $x\to0$ 时的极限。

**Worked solution**

1. Ex. 3. Write the first ratio as $5[\sin(5x)/(5x)]/[\sin x/x]$. This tends to $5$.
2. Ex. 4. Write $\tan x/x=(\sin x/x)/\cos x\to1$.
3. Ex. 5. Use $1-\cos x=2\sin^2(x/2)$ to get $\tfrac12[\sin(x/2)/(x/2)]^2\to1/2$.

**中文解析**

$\sin5x/\sin x=(\sin5x/5x)\cdot5\cdot(x/\sin x)\to5$；

$\tan x/x=(\sin x/x)/\cos x\to1$；

$(1-\cos x)/x^2=\frac12[\sin(x/2)/(x/2)]^2\to1/2$。

#### 01-35 · p104，例6

**所属单元　§1.6 极限存在准则** · 课件原页　[p104](slides/p-104.webp)

**English prompt**

Determine the limit of $x_1=\sqrt3$, $x_{n+1}=\sqrt{3+x_n}$.

**中文题意**

已知 $x_1=\sqrt3$，$x_{n+1}=\sqrt{3+x_n}$，证明数列收敛并求极限。

**Worked solution**

1. Inductively $0<x_n<3$: if this holds for $n$, the next term lies between $\sqrt3$ and $\sqrt6<3$.
2. The first step increases and the map $u\mapsto\sqrt{3+u}$ is increasing, so induction makes the sequence increasing. A finite limit $L$ exists.
3. Pass to the limit in the recurrence: $L^2-L-3=0$. Since $L\ge\sqrt3$, choose $(1+\sqrt{13})/2$.

**中文解析**

归纳证明 $x_n<3$：若 $x_n<3$，则 $x_{n+1}<\sqrt6<3$。

又 $x_2>x_1$，递推函数严格递增，故逐项传递得到数列递增。

单调有界保证极限 $L$ 存在。

代入得 $L^2-L-3=0$，因 $L>0$，取 $L=(1+\sqrt{13})/2$。

#### 01-36 · p105—107

**所属单元　§1.6 极限存在准则** · 课件原页　[p105](slides/p-105.webp) · [p106](slides/p-106.webp) · [p107](slides/p-107.webp)

**English prompt**

Show why $(1+1/n)^n$ converges and use it to obtain the exponential limit at zero.

**中文题意**

证明数列 $(1+1/n)^n$ 收敛，并用它得到 $\lim_{u\to0}(1+u)^{1/u}=e$。

**Worked solution**

1. In the binomial expansion, the $k$th term is $\frac1{k!}\prod_{j=0}^{k-1}(1-j/n)$. As $n$ increases, every old term is nondecreasing and a positive new term appears.
2. Each term is bounded above by $1/k!$. For $k\ge2$, $k!\ge2^{k-1}$, so the sums are bounded by $3$. The sequence therefore has a limit, denoted $e$.
3. For real $x\in[n,n+1]$, bound $(1+1/x)^x$ between $(1+1/(n+1))^n$ and $(1+1/n)^{n+1}$. Both bounds tend to $e$. Then set $u=1/x$ for $u\to0^+$. For $u\to0^-$ set $v=-u/(1+u)>0$ and use $(1+u)^{1/u}=[(1+v)^{1/v}]^{1+v}$.

**中文解析**

$(1+1/n)^n$ 可用二项式或比较证明递增并有上界，因此存在极限，定义为 $e$。

再用夹逼推广到连续变量和 $u\to0$ 的形式。

考试应用时应识别“底数趋1，指数无穷”的结构。

把二项式中第 $k$ 项写成 $\prod_{j=0}^{k-1}(1-j/n)/k!$。当 $n$ 增大时，每一个原有因子不减，还会新增正项，所以原数列递增。每项至多为 $1/k!$，而 $k!\ge2^{k-1}$（$k\ge2$），用等比级数可得总和不超过 $3$。单调有界保证极限存在。实变量 $x\in[n,n+1]$ 时，用 $(1+1/(n+1))^n$ 与 $(1+1/n)^{n+1}$ 夹住 $(1+1/x)^x$，两个界都趋于 $e$。

#### 01-37 · p108，例7

**所属单元　§1.6 极限存在准则** · 课件原页　[p108](slides/p-108.webp)

**English prompt**

Evaluate $\lim_{|x|\to\infty}(1-1/x)^x$.

**中文题意**

计算 $\lim_{|x|\to\infty}(1-1/x)^x$。

**Worked solution**

1. With $u=-1/x$, the base $1+u$ is eventually positive and $x=-1/u$.
2. Thus $(1-1/x)^x=[(1+u)^{1/u}]^{-1}\to e^{-1}$.

**中文解析**

令 $u=-1/x$，指数 $x=-1/u$，式子为 $[(1+u)^{1/u}]^{-1}\to e^{-1}$，注意趋向过程中底数应为正。

#### 01-38 · p108，例8

**所属单元　§1.6 极限存在准则** · 课件原页　[p108](slides/p-108.webp)

**English prompt**

Evaluate $\lim_{|x|\to\infty}[(x+3)/(x+2)]^{2x}$.

**中文题意**

计算 $\lim_{|x|\to\infty}[(x+3)/(x+2)]^{2x}$。

**Worked solution**

1. Set $u=1/(x+2)$. Then the base is $1+u$ and the expression is $[(1+u)^{1/u}]^{2x/(x+2)}$.
2. The inner power tends to $e$ and its outer exponent tends to $2$, so the limit is $e^2$.

**中文解析**

底数 $1+1/(x+2)$，令 $u=1/(x+2)$，指数与 $1/u$ 的比为 $2x/(x+2)\to2$，极限 $e^2$。

#### 01-39 · p109，例9—10

**所属单元　§1.6 极限存在准则** · 课件原页　[p109](slides/p-109.webp)

**English prompt**

Evaluate $\lim_{x\to0}\ln(1+x)/x$ and $\lim_{x\to0}(e^x-1)/x$.

**中文题意**

分别求 $\lim_{x\to0}\ln(1+x)/x$ 与 $\lim_{x\to0}(e^x-1)/x$。

**Worked solution**

1. Ex. 9. Take logarithms of $(1+x)^{1/x}\to e$. This gives $\ln(1+x)/x\to\ln e=1$.
2. Ex. 10. Let $u=e^x-1$, so $u\to0$ and $x=\ln(1+u)$. The quotient becomes $u/\ln(1+u)\to1$.

**中文解析**

$\ln(1+x)/x\to1$ 可由第二重要极限取对数。

$u=e^x-1$ 时 $x=\ln(1+u)$，于是 $(e^x-1)/x=u/\ln(1+u)\to1$。

<a id="unit-1-7"></a>

### §1.7 无穷小的比较 / Comparison between Infinitesimals

**课件范围　PDF p110–p119**

**知识点 / Key concepts**

**英文术语**　asymptotically equivalent 渐近等价，leading term 主项，higher-order infinitesimal 高阶无穷小。

由第二个得到 $\ln(1+u)\sim u$、$e^u-1\sim u$。若 $u\to0$，则

$$\sin u\sim\tan u\sim\arcsin u\sim\arctan u\sim u,$$
$$1-\cos u\sim u^2/2,\quad a^u-1\sim u\ln a,\quad(1+u)^\alpha-1\sim\alpha u\ (\alpha\ne0).$$

$\alpha=o(\beta)$ 表示 $\alpha/\beta\to0$；$\alpha\sim\beta$ 表示比值趋1；同阶但不等价时比值趋非零且非1常数。比较“$k$阶”要找到 $\alpha/\beta^k$ 的非零有限极限。等价替换最安全地用于乘除。和差出现首项抵消时必须保留高阶信息。课件p118中的和差规则应理解为首项不抵消的条件，应检查替换误差相对于结果确为高阶；只写两项“不等价”在一般情形并非充分条件，严格条件见[附录中的无穷小比较](#appendix-review)。

**课件例题 / Worked examples**

#### 01-40 · p113，例1—3

**所属单元　§1.7 无穷小的比较** · 课件原页　[p113](slides/p-113.webp)

**English prompt**

Compare the orders of $x^2$ and $3x$, of $\sin x$ and $x$, and of $\tan x-\sin x$ and $x^3$, all as $x\to0$.

**中文题意**

当 $x\to0$ 时，分别比较 $x^2$ 与 $3x$、$\sin x$ 与 $x$、$\tan x-\sin x$ 与 $x^3$ 的无穷小阶。

**Worked solution**

1. Ex. 1. $x^2/(3x)=x/3\to0$, so $x^2=o(3x)$.
2. Ex. 2. $\sin x/x\to1$, so $\sin x\sim x$.
3. Ex. 3. Divide the identity $\tan x-\sin x=\sin x(1-\cos x)/\cos x$ by $x^3$. The three factors $\sin x/x$, $(1-\cos x)/x^2$, and $1/\cos x$ tend to $1$, $1/2$, and $1$, respectively.

**中文解析**

$x^2/(3x)=x/3\to0$，故 $x^2=o(3x)$；

$\sin x/x\to1$，所以等价；

$\tan x-\sin x=\sin x(1-\cos x)/\cos x\sim x^3/2$，故它是关于 $x$ 的三阶无穷小，而非关于 $x^2$ 的三阶。

#### 01-41 · p115，例4

**所属单元　§1.7 无穷小的比较** · 课件原页　[p115](slides/p-115.webp)

**English prompt**

Express $\sin x\sim x$ and $1-\cos x\sim x^2/2$ in little-$o$ notation.

**中文题意**

把 $\sin x\sim x$ 与 $1-\cos x\sim x^2/2$ 写成带小 $o$ 余项的式子。

**Worked solution**

1. Subtract the leading term and divide by its scale. The first remainder satisfies $(\sin x-x)/x\to0$.
2. The second satisfies $[(1-\cos x)-x^2/2]/x^2\to0$. Hence the expansions are $\sin x=x+o(x)$ and $1-\cos x=x^2/2+o(x^2)$.

**中文解析**

$\sin x=x+o(x)$，$1-\cos x=x^2/2+o(x^2)$。

等价提供的是主项，并不意味着两个函数相等。

#### 01-42 · p117，例5

**所属单元　§1.7 无穷小的比较** · 课件原页　[p117](slides/p-117.webp)

**English prompt**

Evaluate $\lim_{x\to0}\tan^2(2x)/(1-\cos x)$.

**中文题意**

计算 $\lim_{x\to0}\tan^2(2x)/(1-\cos x)$。

**Worked solution**

1. $\tan(2x)/(2x)\to1$, so the numerator is asymptotic to $4x^2$.
2. The denominator is asymptotic to $x^2/2$, which gives limit $8$.

**中文解析**

分子 $\sim4x^2$，分母 $\sim x^2/2$，所以极限8。

括号含义是先取 $\tan(2x)$ 再平方。

#### 01-43 · p117，例6

**所属单元　§1.7 无穷小的比较** · 课件原页　[p117](slides/p-117.webp)

**English prompt**

Evaluate $\lim_{x\to0}(x+1)\sin x/\arcsin x$.

**中文题意**

计算 $\lim_{x\to0}(x+1)\sin x/\arcsin x$。

**Worked solution**

1. Factor as $(1+x)(\sin x/x)(x/\arcsin x)$.
2. In the last factor let $u=\arcsin x$, so $x/u=\sin u/u\to1$. All three factors tend to $1$.

**中文解析**

两个无穷小相除趋1，$x+1\to1$，答案1。

$x+1$ 自身不是无穷小，照常直接取极限即可。

#### 01-44 · p118，例7

**所属单元　§1.7 无穷小的比较** · 课件原页　[p118](slides/p-118.webp)

**English prompt**

Evaluate $\lim_{x\to0}\sin x/(x^3+3x)$.

**中文题意**

计算 $\lim_{x\to0}\sin x/(x^3+3x)$。

**Worked solution**

1. Factor $x^3+3x=x(x^2+3)$. Then the quotient is $(\sin x/x)/(x^2+3)$.
2. The two limits are $1$ and $3$, giving $1/3$.

**中文解析**

$x^3=o(x)$，分母主项 $3x$，分子 $\sim x$，答案 $1/3$。

#### 01-45 · p118，例8

**所属单元　§1.7 无穷小的比较** · 课件原页　[p118](slides/p-118.webp)

**English prompt**

Evaluate $\lim_{x\to0}(\tan(2x)-\sin x)/(\sqrt{1+x}-1)$.

**中文题意**

计算 $\lim_{x\to0}(\tan(2x)-\sin x)/(\sqrt{1+x}-1)$。

**Worked solution**

1. Divide numerator and denominator by $x$. The numerator becomes $2\tan(2x)/(2x)-\sin x/x\to2-1=1$.
2. Rationalization gives $(\sqrt{1+x}-1)/x=1/(\sqrt{1+x}+1)\to1/2$. The limit is $2$.

**中文解析**

分子的一阶主项 $2x-x=x$ 没有抵消，分母 $\sim x/2$，答案2。

若分子换成 $\tan x-\sin x$，一阶会抵消，不能照用这一替换。

#### 01-46 · p119，例9

**所属单元　§1.7 无穷小的比较** · 课件原页　[p119](slides/p-119.webp)

**English prompt**

Evaluate $\lim_{x\to0}(\tan x-\sin x)/\sin^3(2x)$.

**中文题意**

计算 $\lim_{x\to0}(\tan x-\sin x)/\sin^3(2x)$。

**Worked solution**

1. Factor the numerator as $\sin x(1-\cos x)/\cos x$ to expose its third-order term $x^3/2$.
2. The denominator is asymptotic to $(2x)^3=8x^3$. Their ratio tends to $1/16$.

**中文解析**

分子如前化为 $\sin x(1-\cos x)/\cos x\sim x^3/2$；

分母 $\sim8x^3$，得 $1/16$。

直接把两项都换成 $x$ 得0是错误的。

<a id="unit-1-8"></a>

### §1.8 连续与间断 / Continuity and Discontinuity

**课件范围　PDF p120–p144**

**知识点 / Key concepts**

**英文术语**　continuity 连续性，removable discontinuity 可去间断，jump discontinuity 跳跃间断。

连续的三个条件：点值有定义、极限存在、极限等于点值。等价写法为 $\Delta x\to0$ 时 $\Delta y\to0$。闭区间连续包括左端点右连续和右端点左连续。

间断分类先求左右极限：两者有限且相等但不等于点值（或无点值）为可去间断；两者有限不等为跳跃间断。这两类是第一类。至少一侧没有有限极限是第二类，包括无穷间断和振荡间断。重新定义一个点只能修补可去间断。

连续函数的有限次四则运算（分母非零）、连续复合保持连续。严格单调连续函数的反函数连续。初等函数在其定义区间内连续。应区分“有定义”和“有一整段邻域可讨论”，孤立定义点不适合直接套通常的去心邻域极限。

**课件例题 / Worked examples**

#### 01-47 · p125，例1

**所属单元　§1.8 连续与间断** · 课件原页　[p125](slides/p-125.webp)

**English prompt**

Let $f(x)=x\sin(1/x)$ for $x\ne0$ and $f(0)=0$. Show that $f$ is continuous at zero.

**中文题意**

令 $f(x)=x\sin(1/x)$（$x\ne0$），$f(0)=0$。证明 $f$ 在 $0$ 处连续。

**Worked solution**

1. From $|f(x)|\le|x|$ obtain $\lim_{x\to0}f(x)=0$.
2. This equals the defined value $f(0)$, establishing continuity.

**中文解析**

点值设为0，前面夹逼已得极限0，因此连续。

它说明振荡项与趋0因子相乘后可以消除函数值振荡。

#### 01-48 · p127，例2

**所属单元　§1.8 连续与间断** · 课件原页　[p127](slides/p-127.webp)

**English prompt**

For $f(x)=x-2$ when $x<0$ and $x+2$ when $x\ge0$, check left and right continuity at zero.

**中文题意**

$f(x)=x-2$（$x<0$），$f(x)=x+2$（$x\ge0$）。判断 $f$ 在 $0$ 处左连续、右连续或连续。

**Worked solution**

1. Compute $f(0)=2$, $f(0^-)=-2$, and $f(0^+)=2$, where the last two symbols denote one-sided limits.
2. The right limit equals the point value, so the function is right-continuous only. Its two-sided limit does not exist.

**中文解析**

点值2，右极限2，左极限 $-2$，故右连续、非左连续，整体在0不连续。

单侧连续必须与点值比较。

#### 01-49 · p129，例3

**所属单元　§1.8 连续与间断** · 课件原页　[p129](slides/p-129.webp)

**English prompt**

Prove that sine is continuous at every real $x$.

**中文题意**

证明 $\sin x$ 在每个实数点都连续。

**Worked solution**

1. Expand $\sin(x+h)-\sin x=2\cos(x+h/2)\sin(h/2)$.
2. Its magnitude is at most $2|\sin(h/2)|\le|h|$, hence the difference tends to zero. The same argument works for cosine.

**中文解析**

和差公式给出 $|\sin(x+h)-\sin x|=|2\cos(x+h/2)\sin(h/2)|\le|h|\to0$，所以每一点都连续。

余弦同理。

#### 01-50 · p131，例4

**所属单元　§1.8 连续与间断** · 课件原页　[p131](slides/p-131.webp)

**English prompt**

Classify the discontinuity at $x=1$ when the left branch is $2\sqrt x$, the right branch is $x+1$, and $f(1)=1$.

**中文题意**

分段函数在 $x<1$ 的一侧为 $2\sqrt x$，在 $x>1$ 的一侧为 $x+1$，且 $f(1)=1$。判断 $x=1$ 的间断类型。

**Worked solution**

1. Compute the limits $2\sqrt1=2$ and $1+1=2$. The two-sided limit exists.
2. Since $f(1)=1\ne2$, the discontinuity is removable. Redefining $f(1)=2$ restores continuity.

**中文解析**

左段为 $2\sqrt{x}$，右段为 $x+1$，点值为1。

左右极限均为2而点值1，所以是可去间断。

将点值改为2即可连续。

#### 01-51 · p133，例5

**所属单元　§1.8 连续与间断** · 课件原页　[p133](slides/p-133.webp)

**English prompt**

Classify the discontinuity at zero of $f(x)=-x$ for $x\le0$ and $f(x)=1+x$ for $x>0$.

**中文题意**

$f(x)=-x$（$x\le0$），$f(x)=1+x$（$x>0$）。判断 $x=0$ 的间断类型。

**Worked solution**

1. The left limit is $0$, while the right limit is $1$.
2. Both limits are finite but unequal, so the discontinuity is a jump of size $1$. A new point value cannot change either limit.

**中文解析**

左极限0、右极限1，是跳跃间断，改点值不能修复。

#### 01-52 · p134，例6

**所属单元　§1.8 连续与间断** · 课件原页　[p134](slides/p-134.webp)

**English prompt**

Classify the discontinuity at zero of $f(x)=x$ for $x\le0$ and $f(x)=1/x$ for $x>0$.

**中文题意**

$f(x)=x$（$x\le0$），$f(x)=1/x$（$x>0$）。判断 $x=0$ 的间断类型。

**Worked solution**

1. The left limit is $0$. For positive $x$ tending to zero, $1/x\to+\infty$.
2. An infinite one-sided limit makes this an infinite discontinuity at zero.

**中文解析**

左极限0，右极限 $+\infty$，是第二类中的无穷间断。

#### 01-53 · p135，例7

**所属单元　§1.8 连续与间断** · 课件原页　[p135](slides/p-135.webp)

**English prompt**

Classify the discontinuity of $\sin(1/x)$ at zero.

**中文题意**

判断 $\sin(1/x)$ 在 $x=0$ 的间断类型。

**Worked solution**

1. The positive sequences $1/(2n\pi+\pi/2)$ and $1/(2n\pi+3\pi/2)$ give values $1$ and $-1$ and tend to zero.
2. Negating the sequences gives the same failure on the other side. No choice of value at zero produces continuity, and the discontinuity is oscillatory.

**中文解析**

左右附近都振荡，是第二类中的振荡间断。

证明极限不存在的方法见p76。

#### 01-54 · p136，例8

**所属单元　§1.8 连续与间断** · 课件原页　[p136](slides/p-136.webp)

**English prompt**

Show that the Dirichlet function, equal to $1$ on rational inputs and $0$ on irrational inputs, is discontinuous everywhere.

**中文题意**

狄利克雷函数在有理点取 $1$、在无理点取 $0$。证明它处处不连续。

**Worked solution**

1. Fix an arbitrary point $a$. By density, choose rational and irrational points in $(a,a+1/n)$ for each $n$.
2. Both sequences tend to $a$ from the right, but their function values have distinct limits. The same construction works on the left, so the function is discontinuous at every $a$.

**中文解析**

任意邻域同时含两类数，可取趋于同一点的有理、无理数列，函数值分别为1、0，因此处处不连续且为第二类间断。

#### 01-55 · p136，例9

**所属单元　§1.8 连续与间断** · 课件原页　[p136](slides/p-136.webp)

**English prompt**

Find the points of continuity of $f(x)=x$ on rational inputs and $f(x)=-x$ on irrational inputs.

**中文题意**

设 $f$ 在有理点取 $x$、在无理点取 $-x$。求 $f$ 的所有连续点。

**Worked solution**

1. At zero, $|f(x)|=|x|\to0=f(0)$, so it is continuous.
2. At $a\ne0$, take rational and irrational sequences approaching $a$. Their outputs tend to $a$ and $-a$, which differ. Thus the sole point of continuity is zero.

**中文解析**

在0，$|f(x)|=|x|\to0=f(0)$，连续；

在 $a\ne0$，两类数列给出极限 $a$ 和 $-a$，不同，故不连续。

#### 01-56 · p137，例10

**所属单元　§1.8 连续与间断** · 课件原页　[p137](slides/p-137.webp)

**English prompt**

Find $a$ so that $f(x)=\cos x$ for $x<0$ and $a+x$ for $x\ge0$ is continuous.

**中文题意**

分段函数 $f(x)=\cos x$（$x<0$），$f(x)=a+x$（$x\ge0$）。求使它连续的 $a$。

**Worked solution**

1. Away from zero each branch is continuous. At zero the left limit is $1$, and both the right limit and point value equal $a$.
2. Equate the limits and point value to get the unique choice $a=1$.

**中文解析**

左极限1，右极限和点值均为 $a$，连续条件为 $a=1$。

#### 01-57 · p138—141，例11—14

**所属单元　§1.8 连续与间断** · 课件原页　[p138](slides/p-138.webp) · [p139](slides/p-139.webp) · [p140](slides/p-140.webp) · [p141](slides/p-141.webp)

**English prompt**

Justify continuity on the respective domains of trigonometric, inverse trigonometric, exponential, logarithmic and power functions.

**中文题意**

说明三角函数、反三角函数、指数函数、对数函数和幂函数为什么在各自定义域内连续。

**Worked solution**

1. Ex. 11. Express $\tan,\cot,\sec,\csc$ as quotients of continuous sine, cosine or $1$ and exclude all denominator zeros.
2. Ex. 12. Restrict sine to $[-\pi/2,\pi/2]$, cosine to $[0,\pi]$ and tangent to $(-\pi/2,\pi/2)$. Each is continuous and strictly monotone on its interval, so its inverse is continuous on the corresponding range. The same reasoning applies to the chosen inverse cotangent branch.
3. Ex. 13. For $a>0$, $a^{x_0+h}=a^{x_0}e^{h\ln a}\to a^{x_0}$. For $a\ne1$, the continuous monotone inverse $\log_a x$ is continuous for $x>0$.
4. Ex. 14. For a general real exponent $\alpha$ and $x>0$, use $x^\alpha=e^{\alpha\ln x}$ and continuity of composition. If a particular exponent allows additional inputs or endpoints, check them on its actual domain.

**中文解析**

正切等是连续函数的商，须排除分母零点；

反三角是限制区间后的连续严格单调函数的反函数；

$a^x=e^{x\ln a}$，$x^\alpha=e^{\alpha\ln x}$（$x>0$），由复合连续得到连续性。

这里的证明要注明底数与真数条件。

#### 01-58 · p142，例15

**所属单元　§1.8 连续与间断** · 课件原页　[p142](slides/p-142.webp)

**English prompt**

Find the real domain of $f(x)=\sqrt{\cos x-1}$ and discuss continuity on that domain.

**中文题意**

$\sqrt{\cos x-1}$ 的定义域。

**Worked solution**

1. The radicand must satisfy $\cos x\ge1$. Since $\cos x\le1$, equality forces $x=2k\pi$.
2. The function is zero at each of these isolated points, so it is continuous relative to its domain. Its domain contains no nonempty open interval.

**中文解析**

因 $\cos x\le1$，根号非负只能在 $x=2k\pi$ 成立，取值全为0。

它的定义域是孤立点集合，不能照搬“某开区间内连续”的表述。

相对定义域上的连续性与课件所用的通常区间连续概念要区分。

#### 01-59 · p143，例16

**所属单元　§1.8 连续与间断** · 课件原页　[p143](slides/p-143.webp)

**English prompt**

Evaluate $\lim_{x\to1}\sin\sqrt{e^x-1}$.

**中文题意**

计算 $\lim_{x\to1}\sin\sqrt{e^x-1}$。

**Worked solution**

1. The inner $e^x-1$ tends to the positive number $e-1$.
2. Continuity of square root there and of sine at $\sqrt{e-1}$ gives $\sin\sqrt{e-1}$.

**中文解析**

各层在该点均连续，先 $e^x-1\to e-1>0$，再开根再取正弦，得 $\sin\sqrt{e-1}$。

#### 01-60 · p143，例17

**所属单元　§1.8 连续与间断** · 课件原页　[p143](slides/p-143.webp)

**English prompt**

Evaluate $\lim_{x\to0}(\sqrt{1+x^2}-1)/x$.

**中文题意**

计算 $\lim_{x\to0}(\sqrt{1+x^2}-1)/x$。

**Worked solution**

1. Multiply by the conjugate to get $x^2/[x(\sqrt{1+x^2}+1)]$ for $x\ne0$.
2. Cancel $x$ and take the limit $0/2=0$.

**中文解析**

这是 $0/0$，用共轭有理化，得到 $x/(\sqrt{1+x^2}+1)$，分子趋0、分母趋2，答案0。

<a id="unit-1-9"></a>

### §1.9 闭区间上连续函数的性质 / Properties of Continuous Functions on Closed Intervals

**课件范围　PDF p145–p151**

**知识点 / Key concepts**

**英文术语**　extreme value theorem 最值定理，intermediate value theorem 介值定理，root 零点或方程的根。

闭区间连续函数有界并取得最大值和最小值。连续且端点异号，开区间内至少一个零点；介值定理保证取到端值之间的每个数。这些只保证存在，不保证唯一。证明唯一通常再用严格单调或罗尔定理。

用零点定理时，先写辅助函数，再验它在闭区间连续和两端异号。证明存在 $f(\xi)=c$ 或 $f(\xi)=\xi$ 时，可分别用 $f(x)-c$ 或 $f(x)-x$。

**课件例题 / Worked examples**

#### 01-61 · p146，例1—2

**所属单元　§1.9 闭区间上连续函数的性质** · 课件原页　[p146](slides/p-146.webp)

**English prompt**

Find the maximum and minimum of $1+\sin x$ on $[0,\pi]$, and of $\operatorname{sgn}x$ on $\mathbb R$ and on $(0,\infty)$.

**中文题意**

求 $1+\sin x$ 在 $[0,\pi]$ 上的最大值和最小值，再求 $\operatorname{sgn}x$ 在 $\mathbb R$ 与 $(0,\infty)$ 上的最大值和最小值。

**Worked solution**

1. Ex. 1. On $[0,\pi]$, sine ranges from $0$ at both endpoints to $1$ at $\pi/2$. Add $1$ to get minimum $1$ and maximum $2$.
2. Ex. 2. The sign function takes values $-1,0,1$ on $\mathbb R$, so its extrema are $-1$ and $1$. On the positive half-line it is constant $1$, so both extrema equal $1$.

**中文解析**

$1+\sin x$ 在 $[0,\pi]$ 的最大值2（$\pi/2$处），最小值1（两个端点）。

$\operatorname{sgn}x$ 在实轴的最大值1、最小值 $-1$，在 $(0,\infty)$ 上最大最小均为1。

后者说明闭区间连续是最值存在的充分条件，并非必要条件。

#### 01-62 · p151，例3

**所属单元　§1.9 闭区间上连续函数的性质** · 课件原页　[p151](slides/p-151.webp)

**English prompt**

Prove that $x^3-4x^2+1=0$ has a root in $(0,1)$.

**中文题意**

$x^3-4x^2+1=0$ 在 $(0,1)$ 有根。

**Worked solution**

1. Let $P(x)=x^3-4x^2+1$. It is continuous on $[0,1]$ and $P(0)=1$, $P(1)=-2$.
2. Apply the intermediate value theorem to the value $0$ between these signs. The root lies inside since neither endpoint gives zero.

**中文解析**

多项式在 $[0,1]$ 连续，端值1与 $-2$ 异号，零点定理给出至少一个根。

题目只要求存在，不必计算根的近似值。

#### 01-63 · p151，例4

**所属单元　§1.9 闭区间上连续函数的性质** · 课件原页　[p151](slides/p-151.webp)

**English prompt**

Let $f$ be continuous on $[a,b]$, with $f(a)<a$ and $f(b)>b$. Prove that $f(\xi)=\xi$ for some $\xi\in(a,b)$.

**中文题意**

设 $f$ 在 $[a,b]$ 上连续，且 $f(a)<a$、$f(b)>b$。证明存在 $\xi\in(a,b)$ 使 $f(\xi)=\xi$。

**Worked solution**

1. Let $G(x)=f(x)-x$. It is continuous, $G(a)<0$, and $G(b)>0$.
2. Apply the intermediate value theorem to obtain $G(\xi)=0$, equivalent to $f(\xi)=\xi$.

**中文解析**

构造 $F(x)=f(x)-x$，连续且 $F(a)<0<F(b)$。

由零点定理存在 $\xi\in(a,b)$ 满足 $F(\xi)=0$。

看到“函数值等于自变量”就把两边移到一侧。

<a id="section-02"></a>

## 第2章 · 导数与微分 / Derivatives and Differentials

原课件 PDF p152–238

<a id="unit-2-1"></a>

### §2.1 导数的概念 / The Concept of the Derivative

**课件范围　PDF p153–p170**

**知识点 / Key concepts**

**英文术语**　difference quotient 差商，tangent line 切线，normal line 法线，differentiable 可导。

平均变化率是两点之间的“输出差除输入差”，导数则让这两点无限接近：

$$f'(x_0)=\lim_{h\to0}\frac{f(x_0+h)-f(x_0)}h=\lim_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}.$$

导数是一个有限实数时，才称通常意义的可导。差商趋无穷可能对应竖直切线，但不称有限导数存在。左、右导数均存在且相等，函数才可导。左导数 $f'_-(x_0)$ 与导函数的左极限 $\lim_{x\to x_0^-}f'(x)$ 是两种概念，不能不加条件地替换。

可导必连续。证明：$\Delta y=(\Delta y/\Delta x)\Delta x$，第一因子趋有限导数，第二因子趋0，故增量趋0。连续未必可导，如 $|x|$ 在0。可导也未必导函数连续，补充例子 $f(x)=x^2\sin(1/x)$（0补0）在0可导，但导函数在0附近振荡。

曲线 $y=f(x)$ 在 $(x_0,y_0)$ 的切线为 $y-y_0=f'(x_0)(x-x_0)$。若斜率非零，法线斜率是 $-1/f'(x_0)$；水平切线的法线竖直。求“与直线平行的切线”，先把直线转成斜率，再令导数等于该斜率，找切点，最后写方程。

**课件例题 / Worked examples**

#### 02-01 · p154，例1

**所属单元　§2.1 导数的概念** · 课件原页　[p154](slides/p-154.webp)

**English prompt**

Given position $s(t)$, express the instantaneous velocity at time $t_0$ as a limit.

**中文题意**

已知物体的位置为 $s(t)$，用极限表示时刻 $t_0$ 的瞬时速度。

**Worked solution**

1. Average velocity over the time increment $h$ is $(s(t_0+h)-s(t_0))/h$.
2. Let $h\to0$ to obtain $v(t_0)=s'(t_0)$. With position in meters and time in seconds, the unit is $\mathrm{m/s}$.

**中文解析**

位置为 $s(t)$，在 $[t_0,t_0+h]$ 上平均速度 $[s(t_0+h)-s(t_0)]/h$。

取 $h\to0$ 得 $v(t_0)=s'(t_0)$。

如果位置单位m、时间单位s，导数单位是m/s。

#### 02-02 · p155，例2

**所属单元　§2.1 导数的概念** · 课件原页　[p155](slides/p-155.webp)

**English prompt**

Derive the slope of the tangent to $y=f(x)$ at $(x_0,f(x_0))$ from secant slopes.

**中文题意**

从割线斜率出发，推导 $y=f(x)$ 在点 $(x_0,f(x_0))$ 的切线斜率。

**Worked solution**

1. For $x\ne x_0$, the secant slope is $(f(x)-f(x_0))/(x-x_0)$.
2. Move the second point toward the first and take the limiting slope. If the limit is finite it is $f'(x_0)$, and the line is $y-f(x_0)=f'(x_0)(x-x_0)$.

**中文解析**

固定点 $M(x_0,f(x_0))$，动点 $N(x,f(x))$，割线斜率是差商。

$x\to x_0$ 时若趋有限数，得到切线斜率。

这解释了为何切线题与导数定义是同一个问题。

#### 02-03 · p162，例3

**所属单元　§2.1 导数的概念** · 课件原页　[p162](slides/p-162.webp)

**English prompt**

Differentiate a constant function by the definition of the derivative.

**中文题意**

用导数定义求常函数 $f(x)=C$ 的导数。

**Worked solution**

1. In the difference quotient the numerator is $C-C=0$ for every $h\ne0$. Its limit is $0$.

**中文解析**

差商 $(C-C)/h=0$，所以 $C'=0$。

无论常数多大，变化率都为0。

#### 02-04 · p162，例4

**所属单元　§2.1 导数的概念** · 课件原页　[p162](slides/p-162.webp)

**English prompt**

Differentiate $x^\mu$ and apply the result to $\sqrt x$ and $1/x$.

**中文题意**

推导 $x^\mu$ 的导数，并求 $\sqrt x$ 与 $1/x$ 的导数。

**Worked solution**

1. For general real $\mu$, work at $x>0$ and set $u=h/x$. Then $( (x+h)^\mu-x^\mu)/h=x^{\mu-1}[(1+u)^\mu-1]/u$.
2. Use the limit $\mu$ of the bracketed quotient to get $\mu x^{\mu-1}$. Thus $(\sqrt x)'=1/(2\sqrt x)$ and $(1/x)'=-1/x^2$. The latter follows on $x<0$ as well by directly subtracting the fractions.

**中文解析**

在实幂有定义且可导的区间，$(x^\mu)'=\mu x^{\mu-1}$。

定义推导可把 $x+h=x(1+h/x)$，使用 $[(1+u)^\mu-1]/u\to\mu$。

例如 $(\sqrt x)'=1/(2\sqrt x)$（$x>0$），$(1/x)'=-1/x^2$（$x\ne0$）。

端点0要另用差商检查。

#### 02-05 · p163，例5

**所属单元　§2.1 导数的概念** · 课件原页　[p163](slides/p-163.webp)

**English prompt**

Find the derivative of $a^x$ for $a>0$.

**中文题意**

求指数函数 $a^x$ 的导数，设 $a>0$。

**Worked solution**

1. Factor the difference quotient as $a^x(a^h-1)/h$.
2. Write $a^h=e^{h\ln a}$. The quotient tends to $\ln a$ by the exponential limit, including the constant case $a=1$. Thus the derivative is $a^x\ln a$.

**中文解析**

$(a^{x+h}-a^x)/h=a^x(a^h-1)/h\to a^x\ln a$，所以 $(a^x)'=a^x\ln a$。

$a=e$ 时系数恰好为1。

#### 02-06 · p163，例6

**所属单元　§2.1 导数的概念** · 课件原页　[p163](slides/p-163.webp)

**English prompt**

Derive the derivative of $\sin x$ and evaluate it at $x=\pi/4$.

**中文题意**

从差商推导 $\sin x$ 的导数，并求 $x=\pi/4$ 处的导数。

**Worked solution**

1. The difference formula rewrites the quotient as $\cos(x+h/2)\sin(h/2)/(h/2)$.
2. The two factors tend to $\cos x$ and $1$, respectively. At $\pi/4$ the slope is $\sqrt2/2$. Similarly the cosine difference quotient tends to $-\sin x$.

**中文解析**

和差公式把差商写成 $\cos(x+h/2)\cdot\sin(h/2)/(h/2)$，极限 $\cos x$。

所以 $(\sin x)'|_{x=\pi/4}=\sqrt2/2$。

同理 $(\cos x)'=-\sin x$。

#### 02-07 · p164，例7

**所属单元　§2.1 导数的概念** · 课件原页　[p164](slides/p-164.webp)

**English prompt**

Differentiate $\log_a x$ for $a>0$, $a\ne1$, $x>0$.

**中文题意**

求 $\log_a x$ 的导数，设 $a>0$、$a\ne1$、$x>0$。

**Worked solution**

1. Subtract logarithms and set $u=h/x$. The quotient becomes $\ln(1+u)/(xu\ln a)$.
2. Since $\ln(1+u)/u\to1$, the answer is $1/(x\ln a)$, which is $1/x$ when $a=e$.

**中文解析**

$[\log_a(x+h)-\log_a x]/h=\ln(1+h/x)/(h\ln a)\to1/(x\ln a)$。

特别地 $(\ln x)'=1/x$。

需 $x>0$、$a>0,a\ne1$。

#### 02-08 · p165，例8与p170，例11

**所属单元　§2.1 导数的概念** · 课件原页　[p165](slides/p-165.webp) · [p170](slides/p-170.webp)

**English prompt**

Determine whether $|x|$ is continuous and differentiable at zero.

**中文题意**

判断 $|x|$ 在 $x=0$ 是否连续、是否可导。

**Worked solution**

1. Continuity follows from $\lim_{x\to0}|x|=|0|=0$.
2. The right difference quotient is $|h|/h=1$, and the left one is $-1$. The two one-sided derivatives differ, so no derivative exists at zero.

**中文解析**

右差商 $|h|/h=1$，左差商为 $-1$，不相等，所以不可导；

但 $|x|\to0$，仍连续。

这是区分连续和可导的标准反例。

#### 02-09 · p166，例9

**所属单元　§2.1 导数的概念** · 课件原页　[p166](slides/p-166.webp)

**English prompt**

Check differentiability at zero of $f(x)=x^2$ for $x\ge0$ and $f(x)=\cos x-1$ for $x<0$.

**中文题意**

$f(x)=x^2$（$x\ge0$），$f(x)=\cos x-1$（$x<0$）。判断 $f$ 在 $0$ 是否可导，若可导则求 $f'(0)$。

**Worked solution**

1. Here $f(0)=0$. For $h>0$ the difference quotient is $h\to0$.
2. For $h<0$, $(\cos h-1)/h=-2\sin^2(h/2)/h\to0$. Since the one-sided limits agree, $f'(0)=0$.

**中文解析**

$f(0)=0$。

右差商为 $x\to0$；

左差商 $(\cos x-1)/x\sim-x/2\to0$。

故 $f'(0)=0$。

不能只把各段求导后在端点代入而省略可导性检验。

#### 02-10 · p168，例10

**所属单元　§2.1 导数的概念** · 课件原页　[p168](slides/p-168.webp)

**English prompt**

Find all tangents to $y=x^3$ parallel to $6x-2y+1=0$.

**中文题意**

求 $y=x^3$ 上所有与 $6x-2y+1=0$ 平行的切线。

**Worked solution**

1. Rearrange the given line as $y=3x+1/2$. Its slope is $3$.
2. At a contact point $x_0$, the derivative is $3x_0^2$. Equating to $3$ gives $x_0=\pm1$.
3. Use the points $(1,1)$ and $(-1,-1)$ in point-slope form. The lines are $y=3x-2$ and $y=3x+2$.

**中文解析**

已知直线斜率3，令 $3x_0^2=3$ 得 $x_0=\pm1$，切点 $(1,1),(-1,-1)$。

方程分别 $y-1=3(x-1)$、$y+1=3(x+1)$，即 $y=3x-2$、$y=3x+2$。

<a id="unit-2-2"></a>

### §2.2 求导法则 / Derivative Rules

**课件范围　PDF p171–p205**

**知识点 / Key concepts**

**英文术语**　product rule 积法则，quotient rule 商法则，chain rule 链式法则，implicit differentiation 隐函数求导。

$$ (u\pm v)'=u'\pm v',\quad(uv)'=u'v+uv',\quad \left(\frac uv\right)'=\frac{u'v-uv'}{v^2}.$$

积的导数每项只求导一个因子。商法则分子顺序是“上导下不导，减上不导下导”，分母平方。先化简再求导常能明显减少工作。

复合函数链式法则：$[f(g(x))]'=f'(g(x))g'(x)$。$f'(g(x))$ 只是外层导数代入，尚未乘内层导数。多层复合从最外层往里逐层相乘。

反函数导数 $dy/dx=1/(dx/dy)$，要求原函数相应导数不为0。基本导数表：

|函数|导数|函数|导数|
|---|---|---|---|
|$\sin x$|$\cos x$|$\cos x$|$-\sin x$|
|$\tan x$|$\sec^2x$|$\cot x$|$-\csc^2x$|
|$\sec x$|$\sec x\tan x$|$\csc x$|$-\csc x\cot x$|
|$\arcsin x$|$1/\sqrt{1-x^2}$|$\arccos x$|$-1/\sqrt{1-x^2}$|
|$\arctan x$|$1/(1+x^2)$|$\operatorname{arccot}x$|$-1/(1+x^2)$|
|$e^x$|$e^x$|$\ln\lvert x\rvert $|$1/x$（$x\ne0$）|

**隐函数、对数求导、参数和极坐标（PDF p191–p205）**

隐函数 $F(x,y)=0$ 中 $y$ 随 $x$ 变化，所以 $(y^m)'=my^{m-1}y'$、$(e^y)'=e^yy'$。两边对 $x$ 求导后，把含 $y'$ 的项集中求解。二阶求导时继续把 $y,y'$ 看成函数。可先代入已知点求 $y'$ 数值，再求第二次导数并代入，避免展开复杂商式。

多因子积商适合对数求导：$\ln|y|$ 把乘法变加法，指数变系数，左边导数为 $y'/y$。只在所讨论区间内相关因子不为0时这样写；被排除点需回到原式检查。

参数方程 $x=\phi(t),y=\psi(t)$：

$$\frac{dy}{dx}=\frac{\psi'(t)}{\phi'(t)},\qquad
\frac{d^2y}{dx^2}=\frac1{\phi'(t)}\frac d{dt}\left(\frac{\psi'(t)}{\phi'(t)}\right).$$

二阶导数不是 $y''(t)/x''(t)$。极坐标先改为 $x=\rho\cos\theta,y=\rho\sin\theta$，即得到参数方程。$\rho$ 可以作为带符号极径使用时，图像要结合相位处理；本课件的主要例子取非负极径。

**课件例题 / Worked examples**

#### 02-11 · p174，例1

**所属单元　§2.2 求导法则** · 课件原页　[p174](slides/p-174.webp)

**English prompt**

Differentiate the product $f_1(x)f_2(x)f_3(x)$.

**中文题意**

推导三个可导函数乘积 $f_1f_2f_3$ 的求导公式。

**Worked solution**

1. Treat $f_1f_2$ as one factor first: $(f_1f_2f_3)'=(f_1f_2)'f_3+f_1f_2f'_3$.
2. Expand the inner derivative to obtain $f'_1f_2f_3+f_1f'_2f_3+f_1f_2f'_3$.

**中文解析**

$(f_1f_2f_3)'=f'_1f_2f_3+f_1f'_2f_3+f_1f_2f'_3$。

三个加项对应选择哪一个因子求导，不要把三个导数乘起来。

#### 02-12 · p174，例2

**所属单元　§2.2 求导法则** · 课件原页　[p174](slides/p-174.webp)

**English prompt**

Differentiate $y=\sin(2x)\ln x$.

**中文题意**

求导 $y=\sin(2x)\ln x$。

**Worked solution**

1. By the product rule, $y'=(\sin(2x))'\ln x+\sin(2x)(\ln x)'$.
2. The chain rule gives $(\sin(2x))'=2\cos(2x)$, so $y'=2\cos(2x)\ln x+\sin(2x)/x$ for $x>0$.

**中文解析**

先积法则，再对 $\sin(2x)$ 用链式法则：$y'=2\cos(2x)\ln x+\sin(2x)/x$，$x>0$。

#### 02-13 · p175，例3—4

**所属单元　§2.2 求导法则** · 课件原页　[p175](slides/p-175.webp)

**English prompt**

Derive the derivatives of $\tan x$ and $\sec x$.

**中文题意**

利用商法则或链式法则求 $\tan x$ 与 $\sec x$ 的导数。

**Worked solution**

1. Ex. 3. Apply the quotient rule to $\sin x/\cos x$, giving $(\cos^2x+\sin^2x)/\cos^2x=\sec^2x$.
2. Ex. 4. Differentiate $(\cos x)^{-1}$ by the chain rule. The two negative signs cancel, giving $\sin x/\cos^2x=\sec x\tan x$.
3. These computations require $\cos x\ne0$. The corresponding differentiations of $\cos x/\sin x$ and $1/\sin x$ give $-\csc^2x$ and $-\csc x\cot x$ where defined.

**中文解析**

把 $\tan x=\sin x/\cos x$ 用商法则，分子化成 $\cos^2x+\sin^2x=1$，得 $\sec^2x$。

把 $\sec x=(\cos x)^{-1}$ 求导，得 $\sin x/\cos^2x=\sec x\tan x$。

余切、余割导数的负号由对应内层导数产生。

#### 02-14 · p176，例5

**所属单元　§2.2 求导法则** · 课件原页　[p176](slides/p-176.webp)

**English prompt**

Differentiate $x^3-2x^2+\sin x$.

**中文题意**

求导 $x^3-2x^2+\sin x$。

**Worked solution**

1. By linearity, differentiate one term at a time. The terms become $3x^2$, $-4x$, and $\cos x$. Their sum is $3x^2-4x+\cos x$.

**中文解析**

逐项求导 $3x^2-4x+\cos x$。

#### 02-15 · p176，例6

**所属单元　§2.2 求导法则** · 课件原页　[p176](slides/p-176.webp)

**English prompt**

Derive the derivatives of $\sinh x$, $\cosh x$, and $\tanh x$.

**中文题意**

推导 $\sinh x$、$\cosh x$、$\tanh x$ 的导数。

**Worked solution**

1. Differentiating $(e^x-e^{-x})/2$ gives $(e^x+e^{-x})/2=\cosh x$. Differentiating the latter gives $\sinh x$.
2. Apply the quotient rule to $\tanh x=\sinh x/\cosh x$ and use $\cosh^2x-\sinh^2x=1$. This gives $(\tanh x)'=1/\cosh^2x$.

**中文解析**

由指数定义得到 $(\sinh x)'=\cosh x$、$(\cosh x)'=\sinh x$；

商法则得到 $(\tanh x)'=(\cosh^2x-\sinh^2x)/\cosh^2x=1/\cosh^2x$。

#### 02-16 · p177，例7

**所属单元　§2.2 求导法则** · 课件原页　[p177](slides/p-177.webp)

**English prompt**

Find the derivative of $f(x)=x-1$ for $x<1$ and $f(x)=\ln x$ for $x\ge1$.

**中文题意**

设 $f(x)=x-1$（$x<1$），$f(x)=\ln x$（$x\ge1$）。求导函数，单独检查 $x=1$。

**Worked solution**

1. Away from $1$ differentiate the active branch to get $1$ on the left and $1/x$ on the right.
2. At $1$ the function value is $0$. The left difference quotient is $1$, and the right one is $\ln(1+h)/h\to1$. Hence $f'(1)=1$ also.

**中文解析**

在1点值0，两侧差商分别为1及 $\ln x/(x-1)\to1$，故可导。

导函数为 $1$（$x\le1$）、$1/x$（$x>1$）。

#### 02-17 · p179，例8

**所属单元　§2.2 求导法则** · 课件原页　[p179](slides/p-179.webp)

**English prompt**

Derive the formulas for the derivatives of $\arcsin x$, $\arccos x$, and $\arctan x$.

**中文题意**

用反函数求导推导 $\arcsin x$、$\arccos x$、$\arctan x$ 的导数。

**Worked solution**

1. If $y=\arcsin x$, then $\sin y=x$. Differentiate to get $\cos y\,y'=1$ and use the principal branch to identify $\cos y=+\sqrt{1-x^2}$ for $|x|<1$.
2. For $y=\arccos x$, differentiation of $\cos y=x$ gives $-\sin y\,y'=1$, where $\sin y=+\sqrt{1-x^2}$.
3. For $y=\arctan x$, $\sec^2 y\,y'=1$ and $\sec^2 y=1+x^2$. Thus the three derivatives are $1/\sqrt{1-x^2}$, $-1/\sqrt{1-x^2}$, and $1/(1+x^2)$.

**中文解析**

令 $y=\arcsin x$，则 $x=\sin y$，$dy/dx=1/\cos y=1/\sqrt{1-x^2}$，因为主值区间内 $\cos y>0$。

余弦反函数导数为负；

正切反函数则用 $1/\sec^2y=1/(1+x^2)$。

#### 02-18 · p183，例9

**所属单元　§2.2 求导法则** · 课件原页　[p183](slides/p-183.webp)

**English prompt**

Differentiate $y=\tan^2(\ln x)$.

**中文题意**

求导 $y=\tan^2(\ln x)$。

**Worked solution**

1. Write $u=\ln x$, $v=\tan u$, and $y=v^2$. Multiply $2v$, $\sec^2u$, and $1/x$.
2. The derivative is $2\tan(\ln x)\sec^2(\ln x)/x$ on the domain $x>0$, $\cos(\ln x)\ne0$.

**中文解析**

外层平方、中层正切、内层对数，共三层：$y'=2\tan(\ln x)\sec^2(\ln x)/x$。

除了 $x>0$，还应避开 $\cos(\ln x)=0$。

#### 02-19 · p183，例10

**所属单元　§2.2 求导法则** · 课件原页　[p183](slides/p-183.webp)

**English prompt**

Differentiate $y=(x^2+1)^{10}$.

**中文题意**

求导 $y=(x^2+1)^{10}$。

**Worked solution**

1. Set $u=x^2+1$. The outer derivative is $10u^9$ and $u'=2x$. Their product is $20x(x^2+1)^9$.

**中文解析**

外层导数 $10(x^2+1)^9$，乘内层 $2x$，得 $20x(x^2+1)^9$。

#### 02-20 · p184，例11

**所属单元　§2.2 求导法则** · 课件原页　[p184](slides/p-184.webp)

**English prompt**

Differentiate $\ln[\sqrt{x^2+1}/\sqrt[3]{x-2}]$ for $x>2$.

**中文题意**

求 $\ln[\sqrt{x^2+1}/\sqrt[3]{x-2}]$ 的导数，设 $x>2$。

**Worked solution**

1. By the quotient and power laws for logarithms, it equals $\frac12\ln(x^2+1)-\frac13\ln(x-2)$.
2. Apply the chain rule term by term to get $x/(x^2+1)-1/[3(x-2)]$.

**中文解析**

用对数恒等式拆成 $\frac12\ln(x^2+1)-\frac13\ln(x-2)$，得 $y'=x/(x^2+1)-1/[3(x-2)]$。

先拆对数更清楚。

#### 02-21 · p184，例12

**所属单元　§2.2 求导法则** · 课件原页　[p184](slides/p-184.webp)

**English prompt**

Differentiate $e^{\sin(1/x)}$.

**中文题意**

求导 $e^{\sin(1/x)}$。

**Worked solution**

1. The three successive factors in the chain rule are $e^{\sin(1/x)}$, $\cos(1/x)$, and $-1/x^2$.
2. Therefore the result is $-e^{\sin(1/x)}\cos(1/x)/x^2$ for $x\ne0$.

**中文解析**

指数、正弦、倒数三层，$y'=e^{\sin(1/x)}\cos(1/x)(-1/x^2)$，$x\ne0$。

#### 02-22 · p185，例13

**所属单元　§2.2 求导法则** · 课件原页　[p185](slides/p-185.webp)

**English prompt**

Differentiate $(x^3+x+1)/(1+x^2)$.

**中文题意**

求导 $(x^3+x+1)/(1+x^2)$。

**Worked solution**

1. Rewrite the numerator as $x(1+x^2)+1$, so the function equals $x+(1+x^2)^{-1}$.
2. The derivative of the second term is $-(1+x^2)^{-2}(2x)$, giving $1-2x/(1+x^2)^2$.

**中文解析**

分子改写为 $x(1+x^2)+1$，先约成 $x+1/(1+x^2)$。

所以 $y'=1-2x/(1+x^2)^2$。

商法则也可得到，但更繁琐。

#### 02-23 · p186，例14

**所属单元　§2.2 求导法则** · 课件原页　[p186](slides/p-186.webp)

**English prompt**

Find the derivative of $y=u(x)^{v(x)}$ where $u(x)>0$.

**中文题意**

对下式求导 $u(x)^{v(x)}$。

**Worked solution**

1. Since $y>0$, take $\ln y=v\ln u$. Differentiate to get $y'/y=v'\ln u+vu'/u$.
2. Multiply by $y=u^v$ to obtain $y'=u^v(v'\ln u+vu'/u)$.

**中文解析**

要求 $u>0$。

写成 $e^{v\ln u}$，得到 $y'=u^v[v'\ln u+vu'/u]$。

幂函数 $x^a$、指数函数 $a^x$ 和幂指函数 $x^x$ 应分别判断，不能套同一简化公式。

#### 02-24 · p187，例15①—③

**所属单元　§2.2 求导法则** · 课件原页　[p187](slides/p-187.webp)

**English prompt**

Differentiate $\ln(x+\sqrt{1+x^2})$, $\ln(x+\sqrt{x^2-1})$ on $x>1$, and $\tfrac12\ln[(1+x)/(1-x)]$ on $|x|<1$.

**中文题意**

分别求 $\ln(x+\sqrt{1+x^2})$、$\ln(x+\sqrt{x^2-1})$（$x>1$）和 $\tfrac12\ln[(1+x)/(1-x)]$（$|x|<1$）的导数。

**Worked solution**

1. In each of the first two cases set $s=\sqrt{x^2\pm1}$. Then $s'=x/s$, so $(\ln(x+s))'=(1+x/s)/(x+s)=1/s$.
2. In the third case split the logarithm and differentiate to get $\frac12(1/(1+x)+1/(1-x))=1/(1-x^2)$.

**中文解析**

由对数表达式直接求导：$[\ln(x+\sqrt{1+x^2})]'=1/\sqrt{1+x^2}$；

$[\ln(x+\sqrt{x^2-1})]'=1/\sqrt{x^2-1}$（$x>1$）；

$[\frac12\ln\frac{1+x}{1-x}]'=1/(1-x^2)$（$|x|<1$）。

前两题用分子分母约去共同的 $x+\sqrt{\cdots}$，第三题先拆成两个对数。

#### 02-25 · p193，例1

**所属单元　§2.2 求导法则** · 课件原页　[p193](slides/p-193.webp)

**English prompt**

For $xy-e^x+e^y=0$, find $dy/dx$ and evaluate it at $x=0$.

**中文题意**

$xy-e^x+e^y=0$ 求 $y'$ 与 $y'(0)$。

**Worked solution**

1. Treat $y$ as a function of $x$. Differentiating gives $y+xy'-e^x+e^yy'=0$.
2. Collect the terms to get $(x+e^y)y'=e^x-y$. At $x=0$ the original equation gives $e^y=1$, so $y=0$ and $y'(0)=1$.

**中文解析**

求导 $y+xy'-e^x+e^yy'=0$，所以 $y'=(e^x-y)/(x+e^y)$。

$x=0$ 时原方程给 $e^y=1$，所以 $y=0$，代入得1。

分母非零是公式的适用条件。

#### 02-26 · p195，例2

**所属单元　§2.2 求导法则** · 课件原页　[p195](slides/p-195.webp)

**English prompt**

Find the tangent and normal to $x^3+y^3=3xy$ at $(3/2,3/2)$.

**中文题意**

$x^3+y^3=3xy$ 在 $(3/2,3/2)$ 的切法线。

**Worked solution**

1. Differentiate to get $3x^2+3y^2y'=3y+3xy'$, hence $y'=(y-x^2)/(y^2-x)$.
2. At the point the slope is $-1$. The tangent is $y-3/2=-(x-3/2)$, and the normal has slope $1$, so $y-3/2=x-3/2$. The simplified equations are $x+y=3$ and $y=x$.

**中文解析**

求导 $3x^2+3y^2y'=3y+3xy'$，故 $y'=(y-x^2)/(y^2-x)$，代入得 $-1$。

切线 $x+y=3$，法线 $y=x$，后者通过原点。

#### 02-27 · p197，例3

**所属单元　§2.2 求导法则** · 课件原页　[p197](slides/p-197.webp)

**English prompt**

Use logarithmic differentiation on $y=\sqrt[3]{x-1}(x+1)/[e^x(x+4)^2]$.

**中文题意**

对下式求导 $y=\sqrt[3]{x-1}(x+1)/[e^x(x+4)^2]$。

**Worked solution**

1. Where $y\ne0$, take $\ln|y|=\frac13\ln|x-1|+\ln|x+1|-x-2\ln|x+4|$.
2. Differentiate and multiply back by $y$ to get $y'=y[1/(3(x-1))+1/(x+1)-1-2/(x+4)]$.
3. At $x=-1$ differentiate the single vanishing factor $x+1$, giving $e\sqrt[3]{-2}/9$. At $x=1$ the cube-root factor has an unbounded difference quotient. At $x=-4$ the function is undefined.

**中文解析**

对数求导给出 $y'/y=1/[3(x-1)]+1/(x+1)-1-2/(x+4)$，所以 $y'$ 等于原式乘该括号。

$x=-1$ 虽不能用这一步的 $\ln|y|$，原函数仍可直接求导，其导数为 $e\sqrt[3]{-2}/9$；

$x=1$ 的立方根使通常导数不有限；

$x=-4$ 原式无定义。

#### 02-28 · p198，例4

**所属单元　§2.2 求导法则** · 课件原页　[p198](slides/p-198.webp)

**English prompt**

Differentiate $y=x^{\sin x}$ for $x>0$.

**中文题意**

设 $x>0$，求 $y=x^{\sin x}$ 的导数。

**Worked solution**

1. Take $\ln y=\sin x\ln x$. The product rule gives $y'/y=\cos x\ln x+\sin x/x$.
2. Therefore $y'=x^{\sin x}(\cos x\ln x+\sin x/x)$.

**中文解析**

$\ln y=\sin x\ln x$，求导得 $y'/y=\cos x\ln x+\sin x/x$。

因此 $y'=x^{\sin x}(\cos x\ln x+\sin x/x)$。

#### 02-29 · p199，例5

**所属单元　§2.2 求导法则** · 课件原页　[p199](slides/p-199.webp)

**English prompt**

Find $dy/dx$ if $x=2t$ and $y=t^2$.

**中文题意**

已知 $x=2t$、$y=t^2$，求 $dy/dx$。

**Worked solution**

1. Compute $dx/dt=2$ and $dy/dt=2t$, so $dy/dx=(2t)/2=t$.
2. As a check, eliminate $t=x/2$ to get $y=x^2/4$, whose derivative is $x/2=t$.

**中文解析**

可消参得 $y=x^2/4$，导数 $x/2=t$；

参数法直接得 $2t/2=t$，两种方法相同。

这题用来解释参数求导公式。

#### 02-30 · p200—202，例6

**所属单元　§2.2 求导法则** · 课件原页　[p200](slides/p-200.webp) · [p201](slides/p-201.webp) · [p202](slides/p-202.webp)

**English prompt**

Find the tangent to the cycloid $x=a(t-\sin t)$, $y=a(1-\cos t)$ at $t=\pi/2$.

**中文题意**

摆线 $x=a(t-\sin t),y=a(1-\cos t)$ 在 $t=\pi/2$ 的切线。

**Worked solution**

1. Differentiate the parameter equations to get $x'=a(1-\cos t)$, $y'=a\sin t$. Their ratio at $\pi/2$ is $1$.
2. The point is $(a(\pi/2-1),a)$, so the tangent is $y-a=x-a(\pi/2-1)$.

**中文解析**

$x'=a(1-\cos t)$、$y'=a\sin t$，斜率1，切点 $(a(\pi/2-1),a)$。

切线 $y-a=x-a(\pi/2-1)$，即 $y=x+a(2-\pi/2)$。

摆线是圆无滑动滚动时圆周上一点的轨迹，一拱对应 $t\in[0,2\pi]$。

#### 02-31 · p204—205，例7

**所属单元　§2.2 求导法则** · 课件原页　[p204](slides/p-204.webp) · [p205](slides/p-205.webp)

**English prompt**

Find the tangent to the cardioid $\rho=a(1+\cos\theta)$ at $\theta=\pi/2$.

**中文题意**

心形线 $\rho=a(1+\cos\theta)$ 在 $\theta=\pi/2$ 的切线。

**Worked solution**

1. Convert via $x=\rho\cos\theta$, $y=\rho\sin\theta$. Thus $x'=\rho'\cos\theta-\rho\sin\theta$ and $y'=\rho'\sin\theta+\rho\cos\theta$.
2. At $\pi/2$, $\rho=a$, $\rho'=-a$, and both parameter derivatives are $-a$. The slope is $1$ through $(0,a)$, giving $y=x+a$.

**中文解析**

参数导数 $x'=-a(\sin\theta+\sin2\theta)$、$y'=a(\cos\theta+\cos2\theta)$，在指定角均为 $-a$，故斜率1。

点为 $(0,a)$，切线 $y=x+a$。

p204 的 $1-\cos\theta$ 是另一个朝向的心形线，不要和本题的加号混用。

<a id="unit-2-3"></a>

### §2.3 高阶导数与相关变化率 / Higher-Order Derivatives and Related Rates of Change

**课件范围　PDF p206–p225**

**知识点 / Key concepts**

**英文术语**　higher-order derivative 高阶导数，Leibniz rule 莱布尼茨公式，related rates 相关变化率。

高阶导数是反复对同一自变量求导。$f^{(n)}$ 是第 $n$ 阶导数，不是 $f$ 的 $n$ 次方。常用公式（$n\ge1$）：

$$D^ne^{kx}=k^ne^{kx},\quad D^n\sin(kx)=k^n\sin(kx+n\pi/2),$$
$$D^n\cos(kx)=k^n\cos(kx+n\pi/2),\quad D^n\ln x=(-1)^{n-1}(n-1)!/x^n,$$
$$D^nx^\alpha=\alpha(\alpha-1)\cdots(\alpha-n+1)x^{\alpha-n}.$$

莱布尼茨公式 $D^n(uv)=\sum_{k=0}^n\binom nk u^{(k)}v^{(n-k)}$。若一个因子是低次多项式，高阶导数为0，只留下少量项。三角高次幂先降幂，有理式先拆部分分式。

相关变化率：先建立各变量在所有时刻满足的关系，再对时间求导，最后才代入某一时刻的数值。若先把“此时半径20”当成恒量代进去，求导就会把真正的变化丢掉。

**课件例题 / Worked examples**

#### 02-32 · p209—210，例1

**所属单元　§2.3 高阶导数与相关变化率** · 课件原页　[p209](slides/p-209.webp) · [p210](slides/p-210.webp)

**English prompt**

Find the third derivative of $y=\ln(x+\sqrt{x^2+1})$.

**中文题意**

求三阶导数 $y=\ln(x+\sqrt{x^2+1})$。

**Worked solution**

1. Set $s=\sqrt{1+x^2}$. Then $y'=(1+x/s)/(x+s)=1/s$.
2. Differentiate to get $y''=-x(1+x^2)^{-3/2}$.
3. The product rule gives $y'''=-(1+x^2)^{-3/2}+3x^2(1+x^2)^{-5/2}=(2x^2-1)/(1+x^2)^{5/2}$.

**中文解析**

先化简第一阶为 $y'=(1+x^2)^{-1/2}$，第二阶 $y''=-x(1+x^2)^{-3/2}$，第三阶 $y'''=(2x^2-1)/(1+x^2)^{5/2}$。

每一步都先保留幂形式，最后合并。

#### 02-33 · p210—212，例2四小题

**所属单元　§2.3 高阶导数与相关变化率** · 课件原页　[p210](slides/p-210.webp) · [p211](slides/p-211.webp) · [p212](slides/p-212.webp)

**English prompt**

Find the $n$th derivatives of $e^x$, $\sin x$, $\ln(1+x)$, and $x^\alpha$.

**中文题意**

分别求 $e^x$、$\sin x$、$\ln(1+x)$、$x^\alpha$ 的 $n$ 阶导数。

**Worked solution**

1. For $e^x$, one differentiation returns $e^x$, so the result repeats. For sine, each differentiation adds phase $\pi/2$, giving $\sin(x+n\pi/2)$.
2. For $n\ge1$, start with $(\ln(1+x))'=(1+x)^{-1}$. Each further derivative multiplies by the current exponent and subtracts $1$ from it, giving $(-1)^{n-1}(n-1)!/(1+x)^n$.
3. The same iteration on $x^\alpha$ gives $\alpha(\alpha-1)\cdots(\alpha-n+1)x^{\alpha-n}$. For a nonnegative integer exponent $m$, the $m$th derivative is $m!$, followed by zero.

**中文解析**

$D^ne^x=e^x$；

$D^n\sin x=\sin(x+n\pi/2)$，周期每四阶循环；

$D^n\ln(1+x)=(-1)^{n-1}(n-1)!/(1+x)^n$；

$D^nx^\alpha=\alpha(\alpha-1)\cdots(\alpha-n+1)x^{\alpha-n}$。

当幂次是非负整数 $m$，第 $m$ 阶为 $m!$，更高阶为0。

#### 02-34 · p213，例3

**所属单元　§2.3 高阶导数与相关变化率** · 课件原页　[p213](slides/p-213.webp)

**English prompt**

Derive the second derivative of the inverse function $x=x(y)$ when $y=f(x)$ and $f'(x)\ne0$.

**中文题意**

若 $y=f(x)$ 且 $f'(x)\ne0$，推导其反函数 $x=x(y)$ 的二阶导数公式。

**Worked solution**

1. From $dx/dy=1/f'(x)$, apply $d/dy=(dx/dy)d/dx$.
2. This yields $d^2x/dy^2=[-f''(x)/(f'(x))^2]/f'(x)=-f''(x)/(f'(x))^3$.

**中文解析**

从 $dx/dy=1/y'$ 出发，$d/dy=(dx/dy)d/dx$，所以 $d^2x/dy^2=[-y''/(y')^2]\cdot1/y'=-y''/(y')^3$。

要求 $y'\ne0$。

#### 02-35 · p216，例4①

**所属单元　§2.3 高阶导数与相关变化率** · 课件原页　[p216](slides/p-216.webp)

**English prompt**

Find the $n$th derivative of $x^2\sin(3x)$.

**中文题意**

求 $n$ 阶导数 $x^2\sin(3x)$。

**Worked solution**

1. Leibniz's rule gives a sum indexed by the number of derivatives hitting $x^2$. Its derivatives above order $2$ vanish.
2. For $n\ge2$ the three terms are $x^2\,3^n\sin(3x+n\pi/2)$, $2nx\,3^{n-1}\sin(3x+(n-1)\pi/2)$, and $n(n-1)3^{n-2}\sin(3x+(n-2)\pi/2)$. For $n=1$ retain only the first two.

**中文解析**

只保留多项式求导0、1、2次的项：

$$\begin{aligned}D^n(x^2\sin3x)={}&3^nx^2\sin(3x+n\pi/2)\\&+2n3^{n-1}x\sin(3x+(n-1)\pi/2)\\&+n(n-1)3^{n-2}\sin(3x+(n-2)\pi/2).\end{aligned}$$

最后一项在 $n=1$ 时系数为0，可按不存在该项理解。

此题的关键是二项式系数与 $D^2x^2=2$ 抵消了 $2!$。

#### 02-36 · p217，例4②

**所属单元　§2.3 高阶导数与相关变化率** · 课件原页　[p217](slides/p-217.webp)

**English prompt**

Find the $n$th derivative of $\sin^6x+\cos^6x$.

**中文题意**

求 $n$ 阶导数 $\sin^6x+\cos^6x$。

**Worked solution**

1. Put $a=\sin^2x$, $b=\cos^2x$. Then $a^3+b^3=1-3ab$ and $ab=\sin^2(2x)/4=(1-\cos4x)/8$.
2. This reduces the function to $5/8+(3/8)\cos4x$. For $n\ge1$ the result is $(3/8)4^n\cos(4x+n\pi/2)$.

**中文解析**

先用 $a^3+b^3=(a+b)^3-3ab(a+b)$，得 $1-3\sin^2x\cos^2x=5/8+(3/8)\cos4x$。

$n\ge1$ 时 $y^{(n)}=(3/8)4^n\cos(4x+n\pi/2)$。

#### 02-37 · p218，例4③

**所属单元　§2.3 高阶导数与相关变化率** · 课件原页　[p218](slides/p-218.webp)

**English prompt**

Find the $n$th derivative of $(2x+1)/(x^2-x-2)$.

**中文题意**

求 $n$ 阶导数 $(2x+1)/(x^2-x-2)$。

**Worked solution**

1. Factor the denominator as $(x-2)(x+1)$. Solving $2x+1=A(x+1)+B(x-2)$ gives $A=5/3$, $B=1/3$.
2. Apply $D^n(x-a)^{-1}=(-1)^nn!(x-a)^{-n-1}$ to the two fractions. The result is $(-1)^nn![5/(3(x-2)^{n+1})+1/(3(x+1)^{n+1})]$.

**中文解析**

因式分解后为 $5/[3(x-2)]+1/[3(x+1)]$，所以 $y^{(n)}=(-1)^nn![5/(3(x-2)^{n+1})+1/(3(x+1)^{n+1})]$。

#### 02-38 · p219，例5

**所属单元　§2.3 高阶导数与相关变化率** · 课件原页　[p219](slides/p-219.webp)

**English prompt**

Find the second derivative of $y=x|x|$ and decide whether it exists at zero.

**中文题意**

$x|x|$ 求二阶导。

**Worked solution**

1. For $x<0$ the derivative is $-2x$, and for $x>0$ it is $2x$. At zero the difference quotient is $|h|\to0$, so $y'=2|x|$ everywhere.
2. The slopes of $2|x|$ are $-2$ on the left and $2$ on the right. These disagree at zero, so the second derivative exists only away from zero.

**中文解析**

一阶在两侧分别 $-2x,2x$，0处差商给0，因此 $y'=2|x|$。

再求导，左侧 $-2$、右侧2，0处二阶导不存在。

不能把 $y''(0)$ 填为0。

#### 02-39 · p220，例6

**所属单元　§2.3 高阶导数与相关变化率** · 课件原页　[p220](slides/p-220.webp)

**English prompt**

Find $d^2y/dx^2$ at $(0,1)$ on $x^4-xy+y^4=1$.

**中文题意**

$x^4-xy+y^4=1$ 在 $(0,1)$ 的二阶导。

**Worked solution**

1. Once differentiated, the equation is $4x^3-y-xy'+4y^3y'=0$. At the point this gives $-1+4y'=0$.
2. Differentiate again: $12x^2-2y'-xy''+12y^2(y')^2+4y^3y''=0$.
3. Substitute $x=0$, $y=1$, $y'=1/4$ to get $-1/2+3/4+4y''=0$, hence $y''=-1/16$.

**中文解析**

一次求导 $4x^3-y-xy'+4y^3y'=0$，代入得 $y'=1/4$。

再次求导 $12x^2-2y'-xy''+12y^2(y')^2+4y^3y''=0$。

在该点得到 $-1/2+3/4+4y''=0$，故 $y''=-1/16$。

#### 02-40 · p222，例7

**所属单元　§2.3 高阶导数与相关变化率** · 课件原页　[p222](slides/p-222.webp)

**English prompt**

Find the second derivative $d^2y/dx^2$ for $x=a(\theta-\sin\theta)$ and $y=a(1-\cos\theta)$.

**中文题意**

已知摆线 $x=a(\theta-\sin\theta)$、$y=a(1-\cos\theta)$，求 $d^2y/dx^2$。

**Worked solution**

1. The first derivative is $\sin\theta/(1-\cos\theta)$. Differentiate it with respect to $\theta$: the numerator is $\cos\theta(1-\cos\theta)-\sin^2\theta=\cos\theta-1$.
2. Thus $d(y_x)/d\theta=-1/(1-\cos\theta)$. Divide by $dx/d\theta=a(1-\cos\theta)$ to get $-1/[a(1-\cos\theta)^2]$ wherever $dx/d\theta\ne0$.

**中文解析**

一阶 $y_x=\sin\theta/(1-\cos\theta)$。

对 $\theta$ 求导为 $-1/(1-\cos\theta)$，再除 $x_\theta=a(1-\cos\theta)$，得 $y_{xx}=-1/[a(1-\cos\theta)^2]$，适用于非尖点处。

#### 02-41 · p224，例8

**所属单元　§2.3 高阶导数与相关变化率** · 课件原页　[p224](slides/p-224.webp)

**English prompt**

A sphere's radius increases at $10\,\mathrm{cm/s}$. Find the rates of change of its volume and surface area when $r=20\,\mathrm{cm}$.

**中文题意**

球半径以 $10\,\mathrm{cm/s}$ 增长，求半径为 $20\,\mathrm{cm}$ 时球的体积与表面积的变化率。

**Worked solution**

1. Differentiate $V=4\pi r^3/3$ and $S=4\pi r^2$ with respect to time, giving $dV/dt=4\pi r^2r'$ and $dS/dt=8\pi rr'$.
2. Substitute $r=20$ and $r'=10$ to get $16000\pi\,\mathrm{cm^3/s}$ and $1600\pi\,\mathrm{cm^2/s}$.

**中文解析**

$V=4\pi r^3/3$，$S=4\pi r^2$，对时间求导：$V'=4\pi r^2r'$、$S'=8\pi rr'$，代入得 $16000\pi$ cm³/s、$1600\pi$ cm²/s。

体积和面积的变化率单位不同。

#### 02-42 · p225，例9

**所属单元　§2.3 高阶导数与相关变化率** · 课件原页　[p225](slides/p-225.webp)

**English prompt**

Water enters a conical vessel at volumetric rate $A$. Its base radius is $R$, its height is $h$, and its tip is at the top. Find the rise rate when the water depth $x$ is $h/2$.

**中文题意**

圆锥形容器尖端向上，底半径为 $R$、高为 $h$。以体积流量 $A$ 注水，求水深为 $h/2$ 时的水面上升速率。

**Worked solution**

1. Similar triangles give the empty upper cone height $h-x$ and radius $R(h-x)/h$. Subtract its volume from $\pi R^2h/3$ to obtain $V=\pi R^2[h^3-(h-x)^3]/(3h^2)$.
2. Differentiate with respect to time: $A=dV/dt=\pi R^2(h-x)^2x'/h^2$.
3. Set $x=h/2$ to obtain $x'=4A/(\pi R^2)$.

**中文解析**

图示为下底半径 $R$、顶端尖点、总高 $h$ 的容器，水深为 $x$。

上方空锥高 $h-x$，相似得空锥半径 $R(h-x)/h$。

于是 $V=\pi R^2[h^3-(h-x)^3]/(3h^2)$。

求导 $A=V'=\pi R^2(h-x)^2x'/h^2$，当 $x=h/2$ 时 $x'=4A/(\pi R^2)$。

应依据原图建模，不能误用尖点朝下的 $V\propto x^3$ 作为全程关系。

因 $A$ 的单位是 $\mathrm{cm^3/s}$ 且 $R$ 用厘米，水面上升速率的单位为 $\mathrm{cm/s}$。

<a id="unit-2-4"></a>

### §2.4 微分 / Differentials

**课件范围　PDF p226–p238**

**知识点 / Key concepts**

**英文术语**　differential 微分，increment 增量，linear approximation 线性近似。

若 $\Delta y=A\Delta x+o(\Delta x)$，线性部分 $A\Delta x$ 就是微分。对一元函数，可微与可导等价，$A=f'(x)$，取 $dx=\Delta x$，得到 $dy=f'(x)dx$。$dy$ 是切线给出的增量，$\Delta y$ 是曲线真实增量，二者一般不相等。只有当 $f'(x_0)\ne0$ 时，才能由此推出 $\Delta y\sim dy$。

一阶微分形式不变性：$y=f(u)$ 时，无论 $u$ 是独立变量还是 $u=g(x)$，均写成 $dy=f'(u)du$。但若继续求二阶微分，还会出现 $d^2u$ 项，不能机械照搬。

**课件例题 / Worked examples**

#### 02-43 · p227，例1

**所属单元　§2.4 微分** · 课件原页　[p227](slides/p-227.webp)

**English prompt**

Find the actual change and differential of the area of a square when its side changes from $x_0$ to $x_0+h$.

**中文题意**

正方形边长从 $x_0$ 变为 $x_0+h$，求面积的实际增量与微分。

**Worked solution**

1. Expand $\Delta A=(x_0+h)^2-x_0^2=2x_0h+h^2$.
2. Since $dA=A'(x_0)h=2x_0h$, the omitted term in the linear approximation is $h^2$.

**中文解析**

边长从 $x_0$ 增加 $h$，真实增量 $\Delta A=(x_0+h)^2-x_0^2=2x_0h+h^2$，微分 $dA=2x_0h$，误差为 $h^2$。

当 $|h|$ 很小时，二次项比一次项小得多。

#### 02-44 · p228，例2

**所属单元　§2.4 微分** · 课件原页　[p228](slides/p-228.webp)

**English prompt**

Find the linear part of the change in $y=x^3$ when $x_0$ increases by $h$.

**中文题意**

令 $y=x^3$，自变量从 $x_0$ 增加 $h$。求因变量增量的线性主部。

**Worked solution**

1. The binomial expansion gives $\Delta y=3x_0^2h+3x_0h^2+h^3$.
2. The last two terms are $o(h)$ as $h\to0$. The differential is $dy=3x_0^2h$.

**中文解析**

$(x_0+h)^3-x_0^3=3x_0^2h+3x_0h^2+h^3$，线性主部 $dy=3x_0^2h$。

这就是线性近似 $f(x_0+h)\approx f(x_0)+f'(x_0)h$。

#### 02-45 · p233，例3

**所属单元　§2.4 微分** · 课件原页　[p233](slides/p-233.webp)

**English prompt**

For $y=x^3$, calculate $dy$ at $x=2$ when $dx=0.02$.

**中文题意**

对 $y=x^3$，求 $x=2$、$dx=0.02$ 时的 $dy$。

**Worked solution**

1. Use $dy=y'\,dx=3x^2dx=3\cdot4\cdot0.02=0.24$.
2. The actual increment is $(2.02)^3-8=0.242408$, illustrating the approximation error.

**中文解析**

$dy=3\cdot2^2\cdot0.02=0.24$。

真实增量 $2.02^3-2^3=0.242408$，差为0.002408；

补充这个数是为了说明微分不是精确增量。

#### 02-46 · p236，例4

**所属单元　§2.4 微分** · 课件原页　[p236](slides/p-236.webp)

**English prompt**

Find the differential of $y=\ln(x^2+e^x)$.

**中文题意**

求微分 $y=\ln(x^2+e^x)$。

**Worked solution**

1. Let $u=x^2+e^x>0$. Then $du=(2x+e^x)dx$ and $dy=du/u$.
2. Substitute for $u$ to obtain $dy=[(2x+e^x)/(x^2+e^x)]dx$.

**中文解析**

$dy=(2x+e^x)/(x^2+e^x)\,dx$。

先求外层对数导数，再乘内层导数。

#### 02-47 · p236，例5

**所属单元　§2.4 微分** · 课件原页　[p236](slides/p-236.webp)

**English prompt**

Find the differential of $y=e^{1-3x}\cos x$.

**中文题意**

求微分 $y=e^{1-3x}\cos x$。

**Worked solution**

1. By the product rule, $dy=e^{1-3x}d(\cos x)+\cos x\,d(e^{1-3x})$.
2. Substitute the differentials $-\sin x\,dx$ and $-3e^{1-3x}dx$. The result is $-e^{1-3x}(3\cos x+\sin x)dx$.

**中文解析**

积法则与链式法则给出 $dy=-e^{1-3x}(3\cos x+\sin x)dx$。

#### 02-48 · p237，例6

**所属单元　§2.4 微分** · 课件原页　[p237](slides/p-237.webp)

**English prompt**

Find the differential of $\sin(2x+1)$.

**中文题意**

求微分 $\sin(2x+1)$。

**Worked solution**

1. Put $u=2x+1$, so $du=2dx$. Then $d(\sin u)=\cos u\,du=2\cos(2x+1)dx$.

**中文解析**

$dy=\cos(2x+1)d(2x+1)=2\cos(2x+1)dx$。

#### 02-49 · p237，例7

**所属单元　§2.4 微分** · 课件原页　[p237](slides/p-237.webp)

**English prompt**

Find the differential of $e^{-ax}\sin(bx)$ for constants $a,b$.

**中文题意**

设 $a,b$ 为常数，求 $e^{-ax}\sin(bx)$ 的微分。

**Worked solution**

1. The two differential terms are $e^{-ax}b\cos(bx)dx$ and $-ae^{-ax}\sin(bx)dx$.
2. Factoring yields $e^{-ax}[b\cos(bx)-a\sin(bx)]dx$.

**中文解析**

$dy=e^{-ax}(b\cos bx-a\sin bx)dx$，其中 $a,b$ 为常数。

外层指数求导的 $-a$ 不能漏。

#### 02-50 · p238，例8①

**所属单元　§2.4 微分** · 课件原页　[p238](slides/p-238.webp)

**English prompt**

Fill the blank in $d(\underline{\qquad})=\cos(\omega t)\,dt$.

**中文题意**

填空，使 $d(\underline{\qquad})=\cos(\omega t)\,dt$。

**Worked solution**

1. For $\omega\ne0$, $d\sin(\omega t)=\omega\cos(\omega t)dt$. Divide by $\omega$, with any additive constant allowed.
2. If $\omega=0$, the right side is $dt$, so the blank is $t+C$.

**中文解析**

若 $\omega\ne0$，填 $\sin\omega t/\omega+C$；

如果 $\omega=0$，右侧为 $dt$，应填 $t+C$。

#### 02-51 · p238，例8②

**所属单元　§2.4 微分** · 课件原页　[p238](slides/p-238.webp)

**English prompt**

Find $A(x)$ such that $d(\sin(x^2))=A(x)d(\sqrt x)$.

**中文题意**

求系数 $A(x)$，使 $d(\sin(x^2))=A(x)\,d(\sqrt x)$。

**Worked solution**

1. On $x>0$, the two differentials have coefficients $2x\cos(x^2)$ and $1/(2\sqrt x)$ in front of $dx$.
2. Divide the coefficients to get $A(x)=4x\sqrt x\cos(x^2)$.

**中文解析**

$d(\sin x^2)=2x\cos x^2dx$，而 $d(\sqrt x)=dx/(2\sqrt x)$（$x>0$），两者相除得 $4x\sqrt x\cos x^2$。

这题中的 $\sin x^2$ 是 $\sin(x^2)$。

<a id="section-03"></a>

## 第3章 · 中值定理与导数应用 / Mean Value Theorems and Applications of Derivatives

原课件 PDF p239–344

<a id="unit-3-1"></a>

### §3.1 微分中值定理 / Mean Value Theorems

**课件范围　PDF p240–p257**

**知识点 / Key concepts**

**英文术语**　Rolle’s theorem 罗尔定理，mean value theorem 中值定理，auxiliary function 辅助函数。

**1. 费马引理与三个中值定理**

费马引理：在**内点**取得局部极值，并且该点可导，则导数为0。它只是必要条件：$x^3$ 在0的导数为0但没有极值；$|x|$ 在0有极小值但不可导。端点最值不需要导数为0。

罗尔定理条件为闭区间连续、开区间可导、端点值相等，结论为某个 $\xi\in(a,b)$ 有 $f'(\xi)=0$。几何上，起终点等高的光滑曲线至少一处有水平切线。任意一个条件缺少，都不能保证结论。课件p246的反例图可分别按“断开”“尖点”“端点不等高”理解。

拉格朗日定理去掉端值相等条件：$f(b)-f(a)=f'(\xi)(b-a)$。它表示平均变化率等于某处瞬时变化率。常见推论：导数恒0则函数在**一个区间**上为常数；导数有界 $|f'|\le M$ 则 $|f(b)-f(a)|\le M|b-a|$。

柯西定理给出 $[f(b)-f(a)]g'(\xi)=[g(b)-g(a)]f'(\xi)$。若要写成比值，必须确保有关分母非零。令 $g(x)=x$ 就回到拉格朗日。

**2. 证明题如何选择辅助函数**

看到 $f'(\xi)=0$，希望用罗尔；看到 $f'(\xi)=k$，考虑 $F(x)=f(x)-kx$。看到 $f'(\xi)+p(\xi)f(\xi)=0$，考虑乘积分因子，使其成为某个乘积的导数。出现函数差和自变量平方差的比，考虑柯西配 $g(x)=x^2$。写证明时必须交代在何区间连续、可导，不能只写“由中值定理”。

**课件例题 / Worked examples**

#### 03-01 · p248，例1

**所属单元　§3.1 微分中值定理** · 课件原页　[p248](slides/p-248.webp)

**English prompt**

Prove that $x^5-5x+1=0$ has exactly one root in $(0,1)$.

**中文题意**

证明方程 $x^5-5x+1=0$ 在 $(0,1)$ 内有且只有一个根。

**Worked solution**

1. For $F(x)=x^5-5x+1$, $F(0)=1$ and $F(1)=-3$. Continuity and the intermediate value theorem give one root in the interval.
2. If there were two, Rolle's theorem would give a point between them with $F'=0$. But $F'=5(x^4-1)<0$ throughout $(0,1)$, making a second root impossible.

**中文解析**

设 $F(x)=x^5-5x+1$，$F(0)=1,F(1)=-3$，连续性给出存在。

若有两个根 $u<v$，罗尔定理会给 $F'(\xi)=0$；

但 $(0,1)$ 内 $F'=5x^4-5<0$，矛盾。

也可直接用严格递减证明唯一。

这里不能说“只有一个正根”，因为题目限制了“小于1”。

#### 03-02 · p252，例2

**所属单元　§3.1 微分中值定理** · 课件原页　[p252](slides/p-252.webp)

**English prompt**

Show that $\arcsin x+\arccos x=\pi/2$ for $-1\le x\le1$.

**中文题意**

证明 $\arcsin x+\arccos x=\pi/2$，其中 $-1\le x\le1$。

**Worked solution**

1. The derivative on $(-1,1)$ is $1/\sqrt{1-x^2}-1/\sqrt{1-x^2}=0$. By the mean value theorem, the sum is constant.
2. At $0$ its value is $0+\pi/2$. Continuity extends the identity to both endpoints.

**中文解析**

内部 $(-1,1)$ 导数相加为0，所以和为常数，代 $x=0$ 得 $\pi/2$；

再用连续性扩展到端点 $\pm1$。

端点处各项导数无穷，不能直接在端点使用导数表达式。

#### 03-03 · p253，例3

**所属单元　§3.1 微分中值定理** · 课件原页　[p253](slides/p-253.webp)

**English prompt**

Prove $x/(1+x)<\ln(1+x)<x$ for $x>0$.

**中文题意**

设 $x>0$，证明 $x/(1+x)<\ln(1+x)<x$。

**Worked solution**

1. Apply the mean value theorem to $f(t)=\ln(1+t)$ on $[0,x]$. This gives $\ln(1+x)=x/(1+\xi)$ for $0<\xi<x$.
2. From $1<1+\xi<1+x$ take reciprocals and multiply by $x>0$ to get both inequalities.

**中文解析**

对 $f(t)=\ln(1+t)$ 在 $[0,x]$ 用拉格朗日，得到 $\ln(1+x)=x/(1+\xi)$，其中 $0<\xi<x$。

因为 $1/(1+x)<1/(1+\xi)<1$，乘正数 $x$ 完成证明。

#### 03-04 · p256，例4

**所属单元　§3.1 微分中值定理** · 课件原页　[p256](slides/p-256.webp)

**English prompt**

For $f$ continuous on $[0,1]$ and differentiable on $(0,1)$, prove there is $\xi\in(0,1)$ with $f'(\xi)=2\xi[f(1)-f(0)]$.

**中文题意**

设 $f$ 在 $[0,1]$ 连续，且在 $(0,1)$ 可导。证明存在 $\xi\in(0,1)$ 使 $f'(\xi)=2\xi[f(1)-f(0)]$。

**Worked solution**

1. Take $g(t)=t^2$. Cauchy's mean value theorem gives $[g(1)-g(0)]f'(\xi)=[f(1)-f(0)]g'(\xi)$.
2. Substitute $g(1)-g(0)=1$ and $g'(\xi)=2\xi$. No division by $f(1)-f(0)$ is required.

**中文解析**

在 $[0,1]$ 对 $f$ 和 $g(x)=x^2$ 用柯西，$g(1)-g(0)=1$，$g'(\xi)=2\xi$，直接得到等式。

该形式避免先除以 $f(1)-f(0)$，即使该差为0也成立。

<a id="unit-3-2"></a>

### §3.2 洛必达法则 / L’Hôpital’s Rule

**课件范围　PDF p258–p275**

**知识点 / Key concepts**

**英文术语**　indeterminate form 未定式，differentiate numerator and denominator 分子分母分别求导。

洛必达用于 $0/0$ 或 $\infty/\infty$ 的比值：在相应去心区间可导、分母导数非零，并且导数之比存在极限时，原比值趋同一极限。它把“分子分母分别求导”，绝不是对整个商求导。每求一次都重新判断未定式是否仍存在。

$0\cdot\infty$ 改为除法；$\infty-\infty$ 通分或有理化；$1^\infty,0^0,\infty^0$ 对正底数取对数，计算 $v\ln u$，最后还原指数。导数之比不收敛时，洛必达没有给出结论，原极限仍可能存在。能用等价无穷小或直接除最高次幂解决时，不必多次求导。

**课件例题 / Worked examples**

#### 03-05 · p262，例1

**所属单元　§3.2 洛必达法则** · 课件原页　[p262](slides/p-262.webp)

**English prompt**

Evaluate $\lim_{x\to0}\tan x/x$ by L'Hôpital's rule.

**中文题意**

用洛必达法则求 $\lim_{x\to0}\tan x/x$。

**Worked solution**

1. Both numerator and denominator tend to zero, and the denominator derivative is $1$.
2. The derivative quotient is $\sec^2x/1\to1$, so the original quotient tends to $1$.

**中文解析**

$0/0$，一次分别求导得 $\sec^2x\to1$。

与第1章重要极限一致。

#### 03-06 · p262，例2

**所属单元　§3.2 洛必达法则** · 课件原页　[p262](slides/p-262.webp)

**English prompt**

Evaluate $\lim_{x\to1}(x^3-3x+2)/(x^3-x^2-x+1)$.

**中文题意**

计算 $\lim_{x\to1}(x^3-3x+2)/(x^3-x^2-x+1)$。

**Worked solution**

1. Both values at $1$ vanish. The first derivative quotient is $(3x^2-3)/(3x^2-2x-1)$ and is still $0/0$.
2. Differentiate again to obtain $6x/(6x-2)$. Direct substitution now gives $6/4=3/2$.

**中文解析**

一次求导仍为 $0/0$，二次得 $6x/(6x-2)\to3/2$。

此时分母趋4，已不是未定式，必须停止；

继续求导会错误得到1。

#### 03-07 · p263，例3

**所属单元　§3.2 洛必达法则** · 课件原页　[p263](slides/p-263.webp)

**English prompt**

Evaluate $\lim_{x\to0}[(1+x)^\alpha-1]/x$.

**中文题意**

计算 $\lim_{x\to0}[(1+x)^\alpha-1]/x$。

**Worked solution**

1. Work near zero so $1+x>0$. The quotient is $0/0$.
2. Its derivative quotient is $\alpha(1+x)^{\alpha-1}$, tending to $\alpha$.

**中文解析**

一次求导得到 $\alpha(1+x)^{\alpha-1}\to\alpha$。

这是常用等价的来源之一。

#### 03-08 · p263，例4

**所属单元　§3.2 洛必达法则** · 课件原页　[p263](slides/p-263.webp)

**English prompt**

Evaluate $\lim_{x\to0}(a^x-b^x)/x$ for $a,b>0$.

**中文题意**

设 $a,b>0$，求 $\lim_{x\to0}(a^x-b^x)/x$。

**Worked solution**

1. Both numerator and denominator tend to zero. The derivative quotient is $a^x\ln a-b^x\ln b$.
2. It tends to $\ln a-\ln b=\ln(a/b)$.

**中文解析**

一次求导得 $a^x\ln a-b^x\ln b\to\ln(a/b)$，$a,b>0$。

#### 03-09 · p265，例5

**所属单元　§3.2 洛必达法则** · 课件原页　[p265](slides/p-265.webp)

**English prompt**

Evaluate $\lim_{x\to+\infty}(\pi/2-\arctan x)/(1/x)$.

**中文题意**

计算 $\lim_{x\to+\infty}(\pi/2-\arctan x)/(1/x)$。

**Worked solution**

1. Both numerator and denominator tend to zero. Apply L'Hôpital's rule with derivatives $-1/(1+x^2)$ and $-1/x^2$.
2. Their ratio is $x^2/(1+x^2)=1/(1+1/x^2)\to1$.

**中文解析**

这是 $0/0$，导数之比 $[-1/(1+x^2)]/[-1/x^2]=x^2/(1+x^2)\to1$。

分母虽然自变量无穷，函数值仍趋0。

#### 03-10 · p265，例6

**所属单元　§3.2 洛必达法则** · 课件原页　[p265](slides/p-265.webp)

**English prompt**

For $a,b>0$, evaluate $\lim_{x\to0^+}\ln(\sin ax)/\ln(\sin bx)$.

**中文题意**

设 $a,b>0$，求 $\lim_{x\to0^+}\ln(\sin ax)/\ln(\sin bx)$。

**Worked solution**

1. For sufficiently small $x>0$ the sine arguments are positive and both logarithms tend to $-\infty$.
2. The derivative quotient is $a\cot(ax)/(b\cot(bx))$. Since $t\cot t=\cos t/(\sin t/t)\to1$, the ratio tends to $1$.

**中文解析**

两者均趋 $-\infty$。

导数比 $a\cot(ax)/(b\cot(bx))$，用 $\sin(cx)\sim cx$、$\cos(cx)\to1$ 得1。

也可写 $\ln\sin(ax)=\ln x+\ln a+o(1)$，主导项同为 $\ln x$。

#### 03-11 · p266，例7

**所属单元　§3.2 洛必达法则** · 课件原页　[p266](slides/p-266.webp)

**English prompt**

Evaluate $\lim_{x\to\pi/2}\tan x/\tan(3x)$.

**中文题意**

计算 $\lim_{x\to\pi/2}\tan x/\tan(3x)$。

**Worked solution**

1. Set $h=x-\pi/2$. Then $\tan x=-\cot h$ and, by periodicity, $\tan(3x)=-\cot(3h)$.
2. The quotient equals $3(h\cot h)/(3h\cot(3h))$. Each parenthetical factor tends to $1$, giving $3$.

**中文解析**

令 $h=x-\pi/2$，$\tan x=-\cot h\sim-1/h$，$\tan3x=-\cot3h\sim-1/(3h)$，比值3。

课件用多次洛必达得到同一答案，移元更简洁。

#### 03-12 · p267，例8

**所属单元　§3.2 洛必达法则** · 课件原页　[p267](slides/p-267.webp)

**English prompt**

For $n>0$, evaluate $\lim_{x\to+\infty}\ln x/x^n$.

**中文题意**

设 $n>0$，求 $\lim_{x\to+\infty}\ln x/x^n$。

**Worked solution**

1. The form is $\infty/\infty$. The derivative quotient is $(1/x)/(nx^{n-1})=1/(nx^n)$.
2. Its limit is zero, so the original limit is zero.

**中文解析**

一次求导得 $1/(nx^n)\to0$，所以对数增长慢于任意正幂。

#### 03-13 · p267，例9

**所属单元　§3.2 洛必达法则** · 课件原页　[p267](slides/p-267.webp)

**English prompt**

For a positive integer $n$ and $\lambda>0$, evaluate $\lim_{x\to+\infty}x^n/e^{\lambda x}$.

**中文题意**

设 $n$ 为正整数、$\lambda>0$，求 $\lim_{x\to+\infty}x^n/e^{\lambda x}$。

**Worked solution**

1. For the first $n-1$ differentiations the numerator remains a positive-degree power times a constant and the denominator remains exponential.
2. On the $n$th differentiation the ratio becomes $n!/(\lambda^ne^{\lambda x})$, whose limit is zero.

**中文解析**

反复求导 $n$ 次，分子变成 $n!$，分母为 $\lambda^ne^{\lambda x}$，趋0。

指数增长快于任意固定多项式。

#### 03-14 · p268，洛必达形成循环的例子

**所属单元　§3.2 洛必达法则** · 课件原页　[p268](slides/p-268.webp)

**English prompt**

Evaluate $\lim_{x\to+\infty}x/\sqrt{1+x^2}$ and explain why repeated L'Hôpital differentiation cycles.

**中文题意**

求 $\lim_{x\to+\infty}x/\sqrt{1+x^2}$，并解释反复使用洛必达为什么会回到原式。

**Worked solution**

1. The derivative quotient is $\sqrt{1+x^2}/x$, and applying the rule again produces $x/\sqrt{1+x^2}$. These transformations alone do not establish convergence.
2. For $x>0$ divide the original numerator and denominator by $x$ to obtain $1/\sqrt{1+x^{-2}}\to1$.

**中文解析**

分别求导得到$\sqrt{1+x^2}/x$，再求导又回到原比值，循环不产生新信息。

直接同除$x>0$得到$1/\sqrt{1+x^{-2}}\to1$。

满足未定式条件不意味着洛必达一定是高效算法。

#### 03-15 · p269，例10

**所属单元　§3.2 洛必达法则** · 课件原页　[p269](slides/p-269.webp)

**English prompt**

Evaluate $\lim_{x\to0}(\tan x-x)/(x^2\tan x)$.

**中文题意**

计算 $\lim_{x\to0}(\tan x-x)/(x^2\tan x)$。

**Worked solution**

1. Write the quotient as $[(\tan x-x)/x^3][x/\tan x]$. The second factor tends to $1$.
2. Apply L'Hôpital's rule to the first factor. The derivative quotient is $(\sec^2x-1)/(3x^2)=\frac13(\tan x/x)^2\to1/3$. The product tends to $1/3$.

**中文解析**

先将分母等价成 $x^3$，再对 $(\tan x-x)/x^3$ 用洛必达：$(\sec^2x-1)/(3x^2)=\tan^2x/(3x^2)\to1/3$。

#### 03-16 · p270，例11

**所属单元　§3.2 洛必达法则** · 课件原页　[p270](slides/p-270.webp)

**English prompt**

Evaluate $\lim_{x\to+\infty}x^{-2}e^x$.

**中文题意**

计算 $\lim_{x\to+\infty}x^{-2}e^x$。

**Worked solution**

1. Rewrite the product as $e^x/x^2$ to get $\infty/\infty$.
2. The first derivative quotient is $e^x/(2x)$, still $\infty/\infty$. A second application gives $e^x/2\to+\infty$.

**中文解析**

改为 $e^x/x^2$，两次求导得 $e^x/2\to+\infty$，所以原式无穷大。

看到 $x^{-2}\to0$ 不能直接把整个积当成0。

#### 03-17 · p271，例12

**所属单元　§3.2 洛必达法则** · 课件原页　[p271](slides/p-271.webp)

**English prompt**

Evaluate $\lim_{x\to0}(1/x-1/\sin x)$.

**中文题意**

计算 $\lim_{x\to0}(1/x-1/\sin x)$。

**Worked solution**

1. Combine first to obtain $(\sin x-x)/(x\sin x)$.
2. With $\sin x=x-x^3/6+o(x^3)$, the ratio is $[-x/6+o(x)]/(\sin x/x)$, which tends to zero.

**中文解析**

通分得 $(\sin x-x)/(x\sin x)$。

分子为 $-x^3/6+o(x^3)$，分母 $\sim x^2$，故趋0。

两项分别发散但差有有限极限。

#### 03-18 · p272，例13

**所属单元　§3.2 洛必达法则** · 课件原页　[p272](slides/p-272.webp)

**English prompt**

Evaluate $\lim_{x\to0^+}x^x$.

**中文题意**

计算 $\lim_{x\to0^+}x^x$。

**Worked solution**

1. Take $\ln(x^x)=x\ln x=\ln x/(1/x)$. Its derivative quotient is $(1/x)/(-1/x^2)=-x\to0$.
2. Exponentiate the logarithmic limit to obtain $1$.

**中文解析**

设 $y=x^x$，$\ln y=x\ln x=\ln x/(1/x)$。

洛必达给 $-x\to0$，所以 $y\to e^0=1$。

这并不意味着数学运算 $0^0$ 已被定义为1。

#### 03-19 · p273，例14

**所属单元　§3.2 洛必达法则** · 课件原页　[p273](slides/p-273.webp)

**English prompt**

Evaluate $\lim_{x\to1}x^{1/(1-x)}$.

**中文题意**

计算 $\lim_{x\to1}x^{1/(1-x)}$。

**Worked solution**

1. For $x>0$ near $1$, the logarithm is $\ln x/(1-x)$. By L'Hôpital the limit is that of $-1/x$, namely $-1$.
2. Exponentiate to get $e^{-1}$.

**中文解析**

对数为 $\ln x/(1-x)\to-1$，原极限 $e^{-1}$。

#### 03-20 · p273，例15

**所属单元　§3.2 洛必达法则** · 课件原页　[p273](slides/p-273.webp)

**English prompt**

Evaluate $\lim_{x\to0^+}(\cot x)^{1/\ln x}$.

**中文题意**

计算 $\lim_{x\to0^+}(\cot x)^{1/\ln x}$。

**Worked solution**

1. Near $0^+$ the base is positive. Write $\ln\cot x=\ln(x\cot x)-\ln x$ and use $x\cot x\to1$.
2. Divide by $\ln x\to-\infty$ to find logarithmic limit $-1$. The power tends to $e^{-1}$.

**中文解析**

对数 $\ln\cot x/\ln x$。

因 $\cot x\sim1/x$，故 $\ln\cot x=-\ln x+o(1)$，对数极限 $-1$，原极限 $e^{-1}$。

#### 03-21 · p274，例16

**所属单元　§3.2 洛必达法则** · 课件原页　[p274](slides/p-274.webp)

**English prompt**

Evaluate $\lim_{|x|\to\infty}(x+\cos x)/x$.

**中文题意**

计算 $\lim_{|x|\to\infty}(x+\cos x)/x$。

**Worked solution**

1. Split the quotient as $1+\cos x/x$, with $|\cos x/x|\le1/|x|$. Squeezing gives $1$.
2. The derivative quotient $1-\sin x$ has no limit, so the sufficient condition of L'Hôpital's rule is not met.

**中文解析**

直接拆成 $1+\cos x/x\to1$。

导数比 $1-\sin x$ 不收敛，只能说明该次洛必达不适用，不能说明原极限不存在。

<a id="unit-3-3"></a>

### §3.3 泰勒公式 / Taylor’s Formula

**课件范围　PDF p276–p292**

**知识点 / Key concepts**

**英文术语**　expansion about a point 在某点展开，Maclaurin polynomial 麦克劳林多项式，remainder 余项。

泰勒多项式用一个多项式匹配函数在展开点的函数值、各阶导数。$n$ 阶公式：

$$f(x)=\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(x-a)^k+R_n(x).$$

拉格朗日余项 $R_n=f^{(n+1)}(\xi)(x-a)^{n+1}/(n+1)!$，$\xi$ 在 $a,x$ 之间，适合误差估计。佩亚诺余项 $o((x-a)^n)$ 适合极限。$a=0$ 称麦克劳林公式。分子低阶项抵消到几阶，就至少展开到第一个不抵消的阶；展开到不够的阶会错误得到0或无法判断。

常用到五阶附近：

$$e^x=1+x+x^2/2+x^3/6+x^4/24+x^5/120+o(x^5),$$
$$\sin x=x-x^3/6+x^5/120+o(x^5),\quad\cos x=1-x^2/2+x^4/24+o(x^4),$$
$$\ln(1+x)=x-x^2/2+x^3/3-x^4/4+o(x^4),$$
$$ (1+x)^\alpha=1+\alpha x+\alpha(\alpha-1)x^2/2+\cdots.$$

**课件例题 / Worked examples**

#### 03-22 · p284，例1

**所属单元　§3.3 泰勒公式** · 课件原页　[p284](slides/p-284.webp)

**English prompt**

Find the Maclaurin formula of degree $n$ for $e^x$, with its Lagrange remainder.

**中文题意**

求 $e^x$ 在零点的 $n$ 阶麦克劳林公式及拉格朗日余项。

**Worked solution**

1. Each derivative equals $e^x$ and takes value $1$ at zero, giving coefficient $1/k!$ at order $k$.
2. With $0<\theta<1$, the result is $\sum_{k=0}^n x^k/k!+e^{\theta x}x^{n+1}/(n+1)!$.

**中文解析**

所有阶导数仍为 $e^x$，在0均为1，所以 $e^x=\sum_{k=0}^nx^k/k!+e^{\theta x}x^{n+1}/(n+1)!$，$0<\theta<1$。

#### 03-23 · p285，例2

**所属单元　§3.3 泰勒公式** · 课件原页　[p285](slides/p-285.webp)

**English prompt**

Find the Maclaurin expansions for $\sin x$ and $\cos x$.

**中文题意**

分别写出 $\sin x$ 和 $\cos x$ 在零点的麦克劳林展开。

**Worked solution**

1. The $k$th derivatives at zero are $\sin(k\pi/2)$ and $\cos(k\pi/2)$, respectively. Divide each by $k!$ to obtain its coefficient.
2. Thus $\sin x=x-x^3/3!+x^5/5!+O(x^7)$ and $\cos x=1-x^2/2!+x^4/4!+O(x^6)$. At arbitrary order, retain only odd or even terms respectively, with alternating signs.
3. After retaining terms to degree $n$, the remainder is $x^{n+1}f^{(n+1)}(\theta x)/(n+1)!$ and its magnitude is at most $|x|^{n+1}/(n+1)!$.

**中文解析**

导数按四周期循环。

正弦的偶数次系数为0，奇数次交错；

余弦的奇数次系数为0，偶数次交错。

有限阶公式与无穷级数不同，本章用有限阶及其余项即可。

在零点，正弦、余弦的第 $k$ 阶导数分别为 $\sin(k\pi/2)$、$\cos(k\pi/2)$。将这两个值分别除以 $k!$ 就得到对应系数。比如 $\sin x=x-x^3/3!+x^5/5!+O(x^7)$，$\cos x=1-x^2/2!+x^4/4!+O(x^6)$。保留到 $n$ 阶时，拉格朗日余项的绝对值至多为 $|x|^{n+1}/(n+1)!$。

#### 03-24 · p286，例3

**所属单元　§3.3 泰勒公式** · 课件原页　[p286](slides/p-286.webp)

**English prompt**

Find the Maclaurin formula for $(1+x)^\alpha$ for $x>-1$.

**中文题意**

设 $x>-1$，写出 $(1+x)^\alpha$ 的麦克劳林公式。

**Worked solution**

1. Its $k$th derivative is $\alpha(\alpha-1)\cdots(\alpha-k+1)(1+x)^{\alpha-k}$. At zero the final factor is $1$.
2. The coefficient is $\binom\alpha k=\alpha(\alpha-1)\cdots(\alpha-k+1)/k!$, including $\binom\alpha0=1$.
3. The degree-$n$ remainder is $\binom{\alpha}{n+1}(1+\theta x)^{\alpha-n-1}x^{n+1}$ with $0<\theta<1$.

**中文解析**

第 $k$ 阶导数为下降阶乘 $\alpha(\alpha-1)\cdots(\alpha-k+1)(1+x)^{\alpha-k}$，代0再除 $k!$。

拉格朗日余项为 $\alpha(\alpha-1)\cdots(\alpha-n)(1+\theta x)^{\alpha-n-1}x^{n+1}/(n+1)!$，需 $x>-1$。

#### 03-25 · p287，例4

**所属单元　§3.3 泰勒公式** · 课件原页　[p287](slides/p-287.webp)

**English prompt**

Find the Maclaurin formula of degree $n$ for $\ln(1+x)$, for $x>-1$.

**中文题意**

设 $x>-1$，写出 $\ln(1+x)$ 的 $n$ 阶麦克劳林公式。

**Worked solution**

1. The constant term is zero. For $k\ge1$, the $k$th derivative is $(-1)^{k-1}(k-1)!/(1+x)^k$. At zero divide by $k!$ to get $(-1)^{k-1}/k$.
2. Add the terms $\sum_{k=1}^n(-1)^{k-1}x^k/k$ and the remainder $(-1)^n x^{n+1}/[(n+1)(1+\theta x)^{n+1}]$.

**中文解析**

第 $k$ 阶导数在0为 $(-1)^{k-1}(k-1)!$，除 $k!$ 后为 $(-1)^{k-1}/k$。

余项 $(-1)^nx^{n+1}/[(n+1)(1+\theta x)^{n+1}]$。

#### 03-26 · p288，例5

**所属单元　§3.3 泰勒公式** · 课件原页　[p288](slides/p-288.webp)

**English prompt**

Express $x^3-2x+5$ as a polynomial in $x-1$.

**中文题意**

把 $x^3-2x+5$ 写成 $x-1$ 的多项式。

**Worked solution**

1. Set $h=x-1$ and substitute $x=1+h$. The cube gives $1+3h+3h^2+h^3$, and the remaining terms give $-2-2h+5$.
2. Collect terms to get $4+h+3h^2+h^3$.

**中文解析**

令 $h=x-1$，代 $x=1+h$ 展开，得到 $4+h+3h^2+h^3$。

也可用在1的函数值4、一阶1、二阶6、三阶6分别除阶乘得到。

三次多项式的四阶以后为0，所以没有余项。

#### 03-27 · p289，例6

**所属单元　§3.3 泰勒公式** · 课件原页　[p289](slides/p-289.webp)

**English prompt**

Find the Taylor expansion of $\ln x$ about $x=1$.

**中文题意**

$\ln x$ 在1展开。

**Worked solution**

1. Set $h=x-1$, so $\ln x=\ln(1+h)$.
2. Substituting $h$ into the Maclaurin polynomial gives $\sum_{k=1}^n(-1)^{k-1}(x-1)^k/k+o((x-1)^n)$ as $x\to1$.

**中文解析**

令 $h=x-1$，直接使用 $\ln(1+h)$：$\ln x=\sum_{k=1}^n(-1)^{k-1}(x-1)^k/k+o((x-1)^n)$。

#### 03-28 · p290，例7

**所属单元　§3.3 泰勒公式** · 课件原页　[p290](slides/p-290.webp)

**English prompt**

Expand $e^{-x^2}$ at zero through order $2n$.

**中文题意**

将 $e^{-x^2}$ 在零点展开到 $2n$ 阶。

**Worked solution**

1. Begin with $e^u=\sum_{k=0}^nu^k/k!+o(u^n)$ as $u\to0$.
2. Put $u=-x^2$ to get $\sum_{k=0}^n(-1)^kx^{2k}/k!+o(x^{2n})$. The first terms are $1-x^2+x^4/2-x^6/6$.

**中文解析**

在 $e^u$ 的展开中代 $u=-x^2$，得 $1-x^2+x^4/2!-x^6/3!+\cdots+(-1)^nx^{2n}/n!+o(x^{2n})$。

复合代换会把阶数乘2。

#### 03-29 · p291，例8

**所属单元　§3.3 泰勒公式** · 课件原页　[p291](slides/p-291.webp)

**English prompt**

For what range of $x$ does the Taylor remainder bound guarantee that approximating $\cos x$ by $1-x^2/2$ incurs an error at most $0.005$?

**中文题意**

用 $1-x^2/2$ 近似 $\cos x$。利用泰勒余项估计，求能保证误差不超过 $0.005$ 的 $x$ 范围。

**Worked solution**

1. The third-degree Taylor polynomial is still $1-x^2/2$ since the odd derivatives at zero vanish. Its remainder is $\cos(\theta x)x^4/4!$.
2. Bound the magnitude by $x^4/24$. Require $x^4\le24(0.005)=0.12$, giving $|x|\le0.12^{1/4}\approx0.588566$.

**中文解析**

使用三阶泰勒式（立方项为0），余项绝对值不超过 $|x|^4/24$。

令该上界 $\le0.005$，得 $|x|\le(0.12)^{1/4}\approx0.588566$。

取 $|x|\le0.588$ 是保守保证范围，不意味着超过此值必定不满足精度。

#### 03-30 · p292，例9

**所属单元　§3.3 泰勒公式** · 课件原页　[p292](slides/p-292.webp)

**English prompt**

Evaluate $\lim_{x\to0}(e^{x^2}+2\cos x-3)/x^4$ using Taylor expansions.

**中文题意**

用泰勒展开求 $\lim_{x\to0}(e^{x^2}+2\cos x-3)/x^4$。

**Worked solution**

1. Expand $e^{x^2}=1+x^2+x^4/2+o(x^4)$ and $2\cos x=2-x^2+x^4/12+o(x^4)$.
2. After cancellation only $(7/12)x^4+o(x^4)$ remains. Divide by $x^4$ to get $7/12$.

**中文解析**

分别展开到四阶：$e^{x^2}=1+x^2+x^4/2+o(x^4)$，$2\cos x=2-x^2+x^4/12+o(x^4)$。

常数和二次项相消，四次系数 $1/2+1/12=7/12$，故极限 $7/12$。

<a id="unit-3-4"></a>

### §3.4 单调性与极值 / Monotonicity and Extrema

**课件范围　PDF p293–p315**

**知识点 / Key concepts**

**英文术语**　intervals of monotonicity 单调区间，local extremum 局部极值，absolute maximum 全局最大值。

在区间上 $f'>0$ 可推出严格递增，$f'<0$ 推出严格递减。严格递增不要求每一点导数都严格正，如 $x^3$ 在0的导数0。非负导数给不减，若不存在一整段导数恒0，常可进一步判断严格递增。

极值候选点：区间内驻点和不可导点。用一阶导变号判别最稳妥：正到负是极大，负到正是极小，同号则无极值。若 $f'=0,f''>0$，极小；$f''<0$，极大；$f''=0$ 时本判别法失效，需看更高阶或变号。

闭区间最大最小值：确认连续，列出全部内部候选点和两个端点，比较函数值。开区间或无穷区间需要同时研究端部趋势。应用最值题先确定变量范围、目标函数和约束，再求导，最后回到实际问题回答量及单位。

**课件例题 / Worked examples**

#### 03-31 · p297，例1及p301，例3

**所属单元　§3.4 单调性与极值** · 课件原页　[p297](slides/p-297.webp) · [p301](slides/p-301.webp)

**English prompt**

Find the intervals of monotonicity and local extrema of $f(x)=2x^3-9x^2+12x-3$.

**中文题意**

求 $f(x)=2x^3-9x^2+12x-3$ 的单调区间与局部极值。

**Worked solution**

1. Factor $f'(x)=6(x-1)(x-2)$. Its sign is positive for $x<1$, negative for $1<x<2$, and positive for $x>2$.
2. Thus $f$ increases on the outer intervals and decreases on the middle one. The sign changes give a local maximum $f(1)=2$ and a local minimum $f(2)=1$.

**中文解析**

导数 $6(x-1)(x-2)$，符号依次 $+,-,+$。

递增区间 $(-\infty,1),(2,\infty)$，递减 $(1,2)$；

极大点1，值2；

极小点2，值1。

极小值1大于某些区间外的值，并不矛盾，因为极值是局部概念。

#### 03-32 · p298的两例

**所属单元　§3.4 单调性与极值** · 课件原页　[p298](slides/p-298.webp)

**English prompt**

Decide whether $x^{2/3}$ and $x^3$ have a local extremum at zero.

**中文题意**

判断 $x^{2/3}$ 和 $x^3$ 在 $x=0$ 处分别是否有局部极值。

**Worked solution**

1. The first function is nonnegative and vanishes only at zero, so it has a strict minimum there even though the derivative fails to exist.
2. For $x^3$, values to the left are less than zero and values on the right are greater than zero. Its zero derivative at the origin does not yield an extremum.

**中文解析**

$x^{2/3}$ 在0不可导，左右导数符号负、正，0是极小点；

$x^3$ 在0导数0，但左右都递增，0不是极值点。

驻点和不可导点只是候选。

#### 03-33 · p300，例2

**所属单元　§3.4 单调性与极值** · 课件原页　[p300](slides/p-300.webp)

**English prompt**

Prove $1+x/2>\sqrt{1+x}$ for $x>0$.

**中文题意**

设 $x>0$，证明 $1+x/2>\sqrt{1+x}$。

**Worked solution**

1. Take $F(x)=1+x/2-\sqrt{1+x}$. Then $F(0)=0$ and $F'(x)=\frac12(1-1/\sqrt{1+x})>0$ for $x>0$.
2. Therefore $F(x)>F(0)=0$ on the required interval.

**中文解析**

作差 $F=1+x/2-\sqrt{1+x}$，$F(0)=0$，$F'=1/2-1/(2\sqrt{1+x})>0$，所以 $F(x)>0$。

这类不等式用“作差、求导、与端点比较”。

#### 03-34 · p304，例4

**所属单元　§3.4 单调性与极值** · 课件原页　[p304](slides/p-304.webp)

**English prompt**

Find the local extrema of $(x-1)x^{2/3}$.

**中文题意**

求局部极值 $(x-1)x^{2/3}$。

**Worked solution**

1. For $x\ne0$, use the product rule to get $f'=(5x-2)/(3\sqrt[3]x)$. Candidate points are $0$ and $2/5$.
2. The sign chart is positive, negative, positive on the three intervals cut by those points.
3. The local maximum is $f(0)=0$ and the local minimum is $f(2/5)=-(3/5)(2/5)^{2/3}$.

**中文解析**

导数 $(5x-2)/(3\sqrt[3]x)$，候选0和 $2/5$。

在 $(-\infty,0)$ 正、$(0,2/5)$ 负、$(2/5,\infty)$ 正。

故0处极大值0，$2/5$处极小值 $-(3/5)(2/5)^{2/3}$。

不可导点也可能取极值。

#### 03-35 · p306，例5

**所属单元　§3.4 单调性与极值** · 课件原页　[p306](slides/p-306.webp)

**English prompt**

Find the local extrema of $f(x)=(x^2-1)^3+1$.

**中文题意**

求局部极值 $(x^2-1)^3+1$。

**Worked solution**

1. Differentiate to get $6x(x^2-1)^2$, with zeros $-1,0,1$.
2. The squared factor cannot reverse the sign, so the derivative is negative on the negative half-line except at $-1$, and positive on the positive half-line except at $1$.
3. Only zero gives a change from decreasing to increasing, with minimum $f(0)=0$.

**中文解析**

$f'=6x(x^2-1)^2$，驻点 $-1,0,1$。

在0由负到正，极小值0；

在 $\pm1$ 两侧导数不变号，不是极值。

$f''(\pm1)=0$ 时不能作出极值结论。

#### 03-36 · p307，例6

**所属单元　§3.4 单调性与极值** · 课件原页　[p307](slides/p-307.webp)

**English prompt**

Determine $a$ so that $f(x)=a\sin x+\frac13\sin3x$ has a local extremum at $x=2\pi/3$, and classify it.

**中文题意**

$f(x)=a\sin x+\frac13\sin3x$ 在 $x=2\pi/3$ 处有极值。求 $a$，并判断其极值类型。

**Worked solution**

1. The necessary condition is $f'=a\cos x+\cos3x=0$ at $2\pi/3$, so $-a/2+1=0$ and $a=2$.
2. Then $f''=-2\sin x-3\sin3x$, taking value $-\sqrt3$ at the point. This gives a local maximum with value $\sqrt3$.

**中文解析**

必须有 $a\cos(2\pi/3)+\cos2\pi=0$，得 $a=2$。

再验 $f''=-2\sin x-3\sin3x$，该点为 $-\sqrt3<0$，所以极大值 $\sqrt3$。

先用必要条件求参数，再用充分条件验证。

#### 03-37 · p308，例7

**所属单元　§3.4 单调性与极值** · 课件原页　[p308](slides/p-308.webp)

**English prompt**

Find the local extremum on $x>0$ of the curve $x^3+y-3axy=0$, where $a>0$.

**中文题意**

在 $a>0,x>0$ 条件下，求隐函数 $x^3+y-3axy=0$ 的局部极值。

**Worked solution**

1. The equation gives $y=x^3/(3ax-1)$ away from $x=1/(3a)$. Differentiate implicitly: $(1-3ax)y'=3ay-3x^2$.
2. At a critical point $y=x^2/a$. Inserting this into the original equation gives $x^2(1/a-2x)=0$. The positive solution is $x=1/(2a)$ and $y=1/(4a^3)$.
3. Differentiating the implicit derivative relation gives $(1-3ax)y''=6ay'-6x$. At the critical point this yields $y''=6/a>0$, a local minimum.

**中文解析**

$y'=(3ay-3x^2)/(1-3ax)$。

令0得 $y=x^2/a$，代原式得到 $x=1/(2a)$，$y=1/(4a^3)$。

二次隐式求导并代 $y'=0$ 得 $y''=6/a>0$，所以是极小值。

函数在 $x=1/(3a)$ 无定义，不能跨此点合并单调区间。

#### 03-38 · p309，例8

**所属单元　§3.4 单调性与极值** · 课件原页　[p309](slides/p-309.webp)

**English prompt**

Find the local extremum of $y$ as a function of $x$ on the regular branches of $x=(t+1)^2/4$, $y=(t-1)^2/4$.

**中文题意**

对参数曲线 $x=(t+1)^2/4$、$y=(t-1)^2/4$，求正规分支上 $y$ 关于 $x$ 的局部极值。

**Worked solution**

1. Divide $dy/dt=(t-1)/2$ by $dx/dt=(t+1)/2$ to get $(t-1)/(t+1)$ for $t\ne-1$.
2. A horizontal tangent occurs at $t=1$, giving $(x,y)=(1,0)$. Divide the $t$-derivative of the slope by $dx/dt$ to get $4/(t+1)^3$, positive at $t=1$. Thus it is a local minimum on that branch.

**中文解析**

$dy/dx=(t-1)/(t+1)$，$d^2y/dx^2=4/(t+1)^3$。

驻点 $t=1$ 对应 $(1,0)$，二阶导 $1/2>0$，故这条分支上的局部极小值0。

参数式整体对同一 $x>0$ 可对应两条分支，结论应结合 $t$ 所在分支理解。

#### 03-39 · p311，例9

**所属单元　§3.4 单调性与极值** · 课件原页　[p311](slides/p-311.webp)

**English prompt**

Find the absolute extrema of $|2x^3-9x^2+12x|$ on $[-1/4,5/2]$.

**中文题意**

$|2x^3-9x^2+12x|$ 在 $[-1/4,5/2]$ 的最值。

**Worked solution**

1. The inner expression is $x(2x^2-9x+12)$ and the quadratic has negative discriminant and positive leading coefficient. The sign is therefore the sign of $x$.
2. Away from $0$, zero derivatives come from $6(x-1)(x-2)=0$. Evaluate at $-1/4,0,1,2,5/2$ to get $115/32,0,5,4,5$.
3. Hence the absolute minimum is $0$ at zero and the absolute maximum is $5$ at $1$ and $5/2$.

**中文解析**

绝对值内为 $x(2x^2-9x+12)$，二次因子恒正，故符号只由 $x$ 决定。

候选 $0,1,2$，加上端点。

函数值分别 $0,5,4,115/32,5$。

最大值5在 $x=1,5/2$；

最小值0在0。

$115/32=3+19/32$。

#### 03-40 · p312—313，例10

**所属单元　§3.4 单调性与极值** · 课件原页　[p312](slides/p-312.webp) · [p313](slides/p-313.webp)

**English prompt**

A rectangular beam is cut from a circular log of diameter $d$. If the section modulus is $W=bh^2/6$, choose width $b$ and height $h$ to maximize it.

**中文题意**

从直径为 $d$ 的圆木中切出矩形梁。若截面模量为 $W=bh^2/6$，求令 $W$ 最大的宽 $b$ 与高 $h$。

**Worked solution**

1. The diagonal constraint is $b^2+h^2=d^2$. Substitute $h^2=d^2-b^2$ to give $W(b)=b(d^2-b^2)/6$ on $0<b<d$.
2. Solve $W'=(d^2-3b^2)/6=0$ to get $b=d/\sqrt3$. The derivative changes from positive to negative, so this is the global maximum.
3. Back-substitute $h=d\sqrt{2/3}$ and $W_{\max}=d^3/(9\sqrt3)$.

**中文解析**

对角线约束 $b^2+h^2=d^2$，目标 $W=bh^2/6=b(d^2-b^2)/6$，$0<b<d$。

$W'=(d^2-3b^2)/6$，得 $b=d/\sqrt3$、$h=d\sqrt{2/3}$。

$W''=-b<0$ 且两端模量趋0，确为最大值，$W_{\max}=d^3/(9\sqrt3)$。

#### 03-41 · p314—315，例11

**所属单元　§3.4 单调性与极值** · 课件原页　[p314](slides/p-314.webp) · [p315](slides/p-315.webp)

**English prompt**

Find the point of $y^2=2px$, $p>0$, closest to $(p,p)$.

**中文题意**

抛物线 $y^2=2px$ 上到 $(p,p)$ 最近的点（$p>0$）。

**Worked solution**

1. Write $x=y^2/(2p)$ and minimize the squared distance $D(y)=(y^2/(2p)-p)^2+(y-p)^2$.
2. Expanding and differentiating gives $D'=y^3/p^2-2p$, which changes from negative to positive once, at $y=2^{1/3}p$.
3. Back-substitute to get the unique closest point $(2^{-1/3}p,2^{1/3}p)$.

**中文解析**

比较距离平方 $F(y)=(y^2/(2p)-p)^2+(y-p)^2$。

求导 $F'=y^3/p^2-2p$，唯一实零点 $y=2^{1/3}p$，对应 $x=2^{-1/3}p$。

$F'$ 随 $y$ 单调增加并从负变正，且 $F\to\infty$，因此为全局最近点。

答案 $(p/\sqrt[3]2,\sqrt[3]2\,p)$。

<a id="unit-3-5"></a>

### §3.5 函数图形 / Graphs of Functions

**课件范围　PDF p316–p335**

**知识点 / Key concepts**

**英文术语**　concave up 开口向上，concave down 开口向下，inflection point 拐点，oblique asymptote 斜渐近线。

$f''>0$ 表示切线斜率增加，图像开口向上（concave up）；$f''<0$ 表示开口向下。拐点要求函数在点处连续，且两侧凹凸改变。$f''=0$ 只提供候选，不保证拐点；二阶导不存在处也可能是拐点。

水平渐近线由 $\lim f=A$ 求，竖直渐近线由某侧函数值无穷求。斜渐近线 $y=kx+b$ 的系数是 $k=\lim f(x)/x$、$b=\lim[f(x)-kx]$，都要有限；正、负无穷可有不同直线。曲线可以穿过水平或斜渐近线。

作图顺序：定义域，奇偶周期，截距及端点趋势，一阶导符号，二阶导符号，渐近线，最后连成符合各项特征的图。只画几个散点不能代替性质判断。

**课件例题 / Worked examples**

#### 03-42 · p320，例1

**所属单元　§3.5 函数图形** · 课件原页　[p320](slides/p-320.webp)

**English prompt**

Describe the concavity of $|x|$, $x^2$, and $x^3$, and identify any inflection at zero.

**中文题意**

判断 $|x|$、$x^2$、$x^3$ 的凹凸性，说明原点是否为拐点。

**Worked solution**

1. The slopes for $|x|$ jump upward from $-1$ to $1$, so the graph is concave up in the convex-function sense. There is no change of concavity at zero.
2. For $x^2$ the second derivative is $2>0$ everywhere. For $x^3$ it is $6x$, switching from negative to positive at zero, so $(0,0)$ is an inflection point.

**中文解析**

$|x|$ 是开口向上的凸折线，但在0不可导，说明凸性不以二阶可导为必要条件；

$x^2$ 全程向上；

$x^3$ 在0左侧向下、右侧向上，有拐点。

定义与导数判别要区分。

#### 03-43 · p322，例2

**所属单元　§3.5 函数图形** · 课件原页　[p322](slides/p-322.webp)

**English prompt**

Does $x^4$ have an inflection point at zero?

**中文题意**

判断 $y=x^4$ 在原点是否有拐点。

**Worked solution**

1. Compute $f''=12x^2$, positive on both sides of zero.
2. Although $f''(0)=0$, concavity does not change, so zero is not an inflection point.

**中文解析**

二阶导 $12x^2$ 在除0外为正，0处为0但不变号，整条曲线仍开口向上，0不是拐点。

#### 03-44 · p324，例3

**所属单元　§3.5 函数图形** · 课件原页　[p324](slides/p-324.webp)

**English prompt**

Find the concavity intervals and inflection points of $3x^4-4x^3+1$.

**中文题意**

求 $3x^4-4x^3+1$ 的凹凸区间和拐点。

**Worked solution**

1. Factor $f''=12x(3x-2)$, which vanishes at $0,2/3$. Signs are positive on $(-\infty,0)$ and $(2/3,\infty)$ and negative on $(0,2/3)$.
2. Since the sign changes at both candidates and the polynomial is continuous, the inflection points are $(0,1)$ and $(2/3,11/27)$ after substitution.

**中文解析**

二阶导 $12x(3x-2)$，在 $(-\infty,0),(2/3,\infty)$ 正，在 $(0,2/3)$ 负。

拐点 $(0,1)$ 和 $(2/3,11/27)$。

#### 03-45 · p325，例4

**所属单元　§3.5 函数图形** · 课件原页　[p325](slides/p-325.webp)

**English prompt**

Determine whether $y=x|x|/2$ has an inflection point at zero.

**中文题意**

判断 $y=x|x|/2$ 在原点是否有拐点。

**Worked solution**

1. For $x<0$ write $y=-x^2/2$, giving $y''=-1$. For $x>0$ write $y=x^2/2$, giving $y''=1$.
2. The function is continuous at zero and the concavity changes there. The inflection point is $(0,0)$ even though $y''(0)$ does not exist.

**中文解析**

两侧二阶导分别 $-1,1$，0处二阶导不存在，但函数连续且凹凸改变，所以 $(0,0)$ 是拐点。

该点同时不是极值点，因为函数在两侧均递增。

#### 03-46 · p326的例子

**所属单元　§3.5 函数图形** · 课件原页　[p326](slides/p-326.webp)

**English prompt**

Find the horizontal asymptote of $y=\sin x\sin(1/x)$ and determine whether the graph crosses it.

**中文题意**

求 $\sin x\sin(1/x)$ 的水平渐近线，并说明曲线是否穿过它。

**Worked solution**

1. Use $|y|\le|\sin(1/x)|\to0$ in both infinite directions, giving $y=0$.
2. At $x=k\pi$, $k\ne0$, sine switches sign and $\sin(1/x)$ is nonzero, so the curve crosses its asymptote at infinitely many points.

**中文解析**

当 $|x|\to\infty$，$|\sin x\sin(1/x)|\le|\sin(1/x)|\to0$，水平渐近线为0。

函数还在无数 $k\pi$ 处穿过它，说明渐近线允许交叉。

#### 03-47 · p328，例5—6

**所属单元　§3.5 函数图形** · 课件原页　[p328](slides/p-328.webp)

**English prompt**

Find the asymptotes of $y=2+1/(x-1)$ and of $x^2/a^2-y^2/b^2=1$ for $a,b>0$.

**中文题意**

分别求 $y=2+1/(x-1)$ 和 $x^2/a^2-y^2/b^2=1$（$a,b>0$）的渐近线。

**Worked solution**

1. Ex. 5. The reciprocal term tends to zero at infinity and diverges in magnitude at $1$. The asymptotes are $y=2$ and $x=1$.
2. Ex. 6. On the right branch, $y=\pm(b/a)\sqrt{x^2-a^2}$. For $x\to+\infty$, $|\sqrt{x^2-a^2}-x|=a^2/(\sqrt{x^2-a^2}+x)\to0$. Symmetry gives the left-hand behavior. The lines are $y=\pm bx/a$.

**中文解析**

$y=2+1/(x-1)$ 有水平渐近线 $y=2$、竖直渐近线 $x=1$；

$x^2/a^2-y^2/b^2=1$ 有两条斜渐近线 $y=\pm bx/a$，因为远处的主要关系为 $y^2\approx b^2x^2/a^2$。

#### 03-48 · p330，例7

**所属单元　§3.5 函数图形** · 课件原页　[p330](slides/p-330.webp)

**English prompt**

Find all vertical and oblique asymptotes of $x^3/(x^2+2x-3)$.

**中文题意**

求 $x^3/(x^2+2x-3)$ 的竖直与斜渐近线。

**Worked solution**

1. Factor the denominator as $(x+3)(x-1)$. Neither root cancels, so $x=-3$ and $x=1$ are vertical asymptotes.
2. Polynomial division gives $x-2+(7x-6)/(x^2+2x-3)$. The remainder ratio tends to zero at both ends, so the oblique asymptote is $y=x-2$.

**中文解析**

分母 $(x+3)(x-1)$，分子在两零点不为0，因此竖直渐近线 $x=-3,1$。

长除或极限给 $k=1,b=-2$，斜渐近线 $y=x-2$。

#### 03-49 · p332，例8

**所属单元　§3.5 函数图形** · 课件原页　[p332](slides/p-332.webp)

**English prompt**

Sketch $y=x^3/3-x^2+2$ using monotonicity, extrema and concavity.

**中文题意**

$x^3/3-x^2+2$ 作图。

**Worked solution**

1. The derivative $x(x-2)$ has signs positive, negative, positive, cutting at $0,2$. The local maximum is $(0,2)$ and local minimum is $(2,2/3)$.
2. The second derivative $2(x-1)$ changes from negative to positive at $1$. The inflection point is $(1,4/3)$.
3. The cubic term determines the end behavior, down on the left and up on the right. There is no straight-line asymptote.

**中文解析**

一阶 $x(x-2)$，递增 $(-\infty,0),(2,\infty)$，递减 $(0,2)$；

极大 $(0,2)$，极小 $(2,2/3)$。

二阶 $2x-2$，在1变号，拐点 $(1,4/3)$。

无直线渐近线。

可再用课件辅助点 $(-1,2/3),(3,2)$ 定形。

#### 03-50 · p333—334，例9

**所属单元　§3.5 函数图形** · 课件原页　[p333](slides/p-333.webp) · [p334](slides/p-334.webp)

**English prompt**

Sketch the Gaussian curve $y=e^{-x^2/2}/\sqrt{2\pi}$.

**中文题意**

分析并画出 $y=e^{-x^2/2}/\sqrt{2\pi}$ 的大致图像。

**Worked solution**

1. The graph is even and strictly positive. Its derivative is $-xy$, so it increases for $x<0$ and decreases for $x>0$, with maximum $y(0)=1/\sqrt{2\pi}$.
2. The second derivative $(x^2-1)y$ is negative for $|x|<1$ and positive for $|x|>1$, giving inflection points $(\pm1,1/\sqrt{2\pi e})$.
3. The exponential tends to zero at both ends, giving horizontal asymptote $y=0$.

**中文解析**

偶函数；

$y'=-xy$，在负半轴递增、正半轴递减，0处最大 $1/\sqrt{2\pi}$。

$y''=(x^2-1)y$，$|x|>1$ 向上、$|x|<1$ 向下，拐点 $(\pm1,1/\sqrt{2\pi e})$。

两端趋0。

<a id="unit-3-6"></a>

### §3.6 曲率 / Curvature

**课件范围　PDF p336–p344**

**知识点 / Key concepts**

**英文术语**　curvature 曲率，radius of curvature 曲率半径，arc length 弧长。

弧长微分 $ds=\sqrt{1+(y')^2}|dx|$；参数形式 $ds=\sqrt{x'^2+y'^2}|dt|$。曲率是切向角随弧长的变化快慢，$K=|d\alpha/ds|$，

$$K=\frac{|y''|}{(1+(y')^2)^{3/2}},\qquad K=\frac{|x'y''-y'x''|}{(x'^2+y'^2)^{3/2}}.$$

曲率半径 $R_c=1/K$（$K>0$），不是曲线点到原点的距离。

**课件例题 / Worked examples**

#### 03-51 · p340，例1

**所属单元　§3.6 曲率** · 课件原页　[p340](slides/p-340.webp)

**English prompt**

Find the curvature of a straight line.

**中文题意**

求直线的曲率。

**Worked solution**

1. Its tangent direction is constant, so the angle change per unit arc length is zero. Thus $K=|d\alpha/ds|=0$.

**中文解析**

切向角不变，$d\alpha=0$，所以曲率0。

#### 03-52 · p341，例2

**所属单元　§3.6 曲率** · 课件原页　[p341](slides/p-341.webp)

**English prompt**

Find the curvature of a circle of radius $R$.

**中文题意**

求半径为 $R$ 的圆的曲率。

**Worked solution**

1. A tangent angle change of magnitude $|\Delta\alpha|$ corresponds to arc length $R|\Delta\alpha|$.
2. The quotient $|\Delta\alpha|/\Delta s$ is constantly $1/R$, giving curvature $1/R$ in the limit.

**中文解析**

弧长增量 $\Delta s=R|\Delta\alpha|$，故曲率恒为 $1/R$。

半径越小，弯曲越快。

#### 03-53 · p343—344，例3

**所属单元　§3.6 曲率** · 课件原页　[p343](slides/p-343.webp) · [p344](slides/p-344.webp)

**English prompt**

Find the maximum curvature of $x=a\cos t$, $y=b\sin t$, with $a>b>0$.

**中文题意**

椭圆 $x=a\cos t,y=b\sin t$（$a>b>0$）的最大曲率。

**Worked solution**

1. In the parametric curvature formula the cross product $x'y''-y'x''$ is $ab$ and speed squared is $a^2\sin^2t+b^2\cos^2t$.
2. Therefore $K=ab/(a^2\sin^2t+b^2\cos^2t)^{3/2}$. The denominator is smallest at $\sin t=0$, giving $K_{\max}=a/b^2$ at $(\pm a,0)$.
3. It is largest at $\cos t=0$, giving $K_{\min}=b/a^2$ at $(0,\pm b)$.

**中文解析**

代参数曲率得 $K=ab/(a^2\sin^2t+b^2\cos^2t)^{3/2}$。

分母括号最小为 $b^2$，在 $t=0,\pi$，故在 $(\pm a,0)$ 取得 $K_{\max}=a/b^2$。

最小曲率 $b/a^2$ 在短轴端点。

不要把最大曲率和最大曲率半径混为一谈。

<a id="section-04"></a>

## 第4章 · 不定积分 / Indefinite Integrals

原课件 PDF p345–434

<a id="unit-4-1"></a>

### §4.1 不定积分的概念与性质 / Concept and Properties of Indefinite Integrals

**课件范围　PDF p346–p361**

**知识点 / Key concepts**

**英文术语**　antiderivative 原函数，integrand 被积函数，constant of integration 积分常数。

$F'(x)=f(x)$ 时，$F$ 是 $f$ 的原函数。一个区间上任意两个原函数之差为常数，这是由“导数恒0则函数恒定”得到的。连续函数一定存在原函数，但“有原函数”不意味着一定能用有限个初等函数写出来。

不定积分 $\int f(x)dx=F(x)+C$ 是一族函数。$[\int f(x)dx]'=f(x)$，$\int F'(x)dx=F(x)+C$。积分的线性性质只允许拆加减、提常数，不能把乘积的积分写成积分之积。

常用表（条件按相应实区间）：

|被积函数|一个原函数|
|---|---|
|$x^\alpha,\alpha\ne-1$|$x^{\alpha+1}/(\alpha+1)$|
|$1/x$|$\ln\lvert x\rvert $|
|$e^{kx},k\ne0$|$e^{kx}/k$|
|$a^x,\ a>0,\ a\ne1$|$a^x/\ln a$|
|$\sin x,\cos x$|$-\cos x,\sin x$|
|$\sec^2x,\csc^2x$|$\tan x,-\cot x$|
|$\sec x\tan x,\csc x\cot x$|$\sec x,-\csc x$|
|$1/(a^2+x^2),a>0$|$\arctan(x/a)/a$|
|$1/\sqrt{a^2-x^2},a>0$|$\arcsin(x/a)$|
|$1/(x^2-a^2),a\ne0$|$\ln\lvert (x-a)/(x+a)\rvert /(2a)$|
|$1/\sqrt{x^2+a^2}$|$\ln(x+\sqrt{x^2+a^2})$|
|$1/\sqrt{x^2-a^2}$|$\ln\lvert x+\sqrt{x^2-a^2}\rvert $|

**课件例题 / Worked examples**

#### 04-01 · p347、350的引例

**所属单元　§4.1 不定积分的概念与性质** · 课件原页　[p347](slides/p-347.webp) · [p350](slides/p-350.webp)

**English prompt**

Find basic antiderivatives for $\cos x$, $e^x$, $\sin x$, and $x^m$.

**中文题意**

求 $\cos x$、$e^x$、$\sin x$、$x^m$ 的原函数。

**Worked solution**

1. Reverse the derivative identities: $\sin x$ differentiates to $\cos x$, $e^x$ to itself, and $-\cos x$ to $\sin x$. Add $C$ to each.
2. When $m\ne-1$, differentiating $x^{m+1}/(m+1)$ gives $x^m$. When $m=-1$ the primitive is $\ln|x|$, on intervals avoiding zero.

**中文解析**

$(\sin x)'=\cos x$，故 $\int\cos xdx=\sin x+C$；

$\int e^xdx=e^x+C$；

$\int\sin xdx=-\cos x+C$；

幂积分需单独排除指数 $-1$。

#### 04-02 · p351，例1

**所属单元　§4.1 不定积分的概念与性质** · 课件原页　[p351](slides/p-351.webp)

**English prompt**

Evaluate $\int dx/x$.

**中文题意**

计算 $\int dx/x$。

**Worked solution**

1. For $x>0$, differentiation of $\ln x$ gives $1/x$. For $x<0$, differentiation of $\ln(-x)$ gives $(-1)/(-x)=1/x$.
2. Hence the answer is $\ln|x|+C$, with an independent constant on each side of zero.

**中文解析**

$x>0$ 时是 $\ln x+C$，$x<0$ 时是 $\ln(-x)+C$，统一写 $\ln|x|+C$。

绝对值不能随意去掉。

#### 04-03 · p352，例2

**所属单元　§4.1 不定积分的概念与性质** · 课件原页　[p352](slides/p-352.webp)

**English prompt**

Find the curve through $(1,2)$ whose tangent slope at each point is twice its $x$-coordinate.

**中文题意**

过 $(1,2)$ 且切线斜率等于横坐标两倍的曲线。

**Worked solution**

1. Translate the slope condition into $dy/dx=2x$. Integrate to obtain $y=x^2+C$.
2. Use $y(1)=2$ to get $C=1$, hence $y=x^2+1$.

**中文解析**

建立 $y'=2x$，积分 $y=x^2+C$，代点得 $C=1$，曲线 $y=x^2+1$。

#### 04-04 · p355，例3

**所属单元　§4.1 不定积分的概念与性质** · 课件原页　[p355](slides/p-355.webp)

**English prompt**

If $\arctan x$ is an antiderivative of $f$, find $f(x)$, $\int f(x)\,dx$, and $\int f'(x)\,dx$.

**中文题意**

已知 $\arctan x$ 是 $f(x)$ 的一个原函数，求 $f(x)$、$\int f(x)\,dx$ 和 $\int f'(x)\,dx$。

**Worked solution**

1. Differentiate the given primitive to find $f(x)=1/(1+x^2)$.
2. The first integral is the given primitive plus a constant, $\arctan x+C$. The second is $f(x)+C=1/(1+x^2)+C$.

**中文解析**

所以 $f=1/(1+x^2)$，$\int fdx=\arctan x+C$，$\int f'dx=f+C=1/(1+x^2)+C$。

原函数、函数、导数各差一层，先画清求导方向。

#### 04-05 · p359，例4

**所属单元　§4.1 不定积分的概念与性质** · 课件原页　[p359](slides/p-359.webp)

**English prompt**

Evaluate $\int (x-2)^2/\sqrt x\,dx$.

**中文题意**

计算 $\int (x-2)^2/\sqrt x\,dx$。

**Worked solution**

1. Expand and divide each term by $x^{1/2}$, obtaining $x^{3/2}-4x^{1/2}+4x^{-1/2}$.
2. Integrate each power by raising the exponent by one and dividing by the new exponent. The result is $\frac25x^{5/2}-\frac83x^{3/2}+8\sqrt x+C$ for $x>0$.

**中文解析**

展开成 $x^{3/2}-4x^{1/2}+4x^{-1/2}$，逐项积分，得 $\frac25x^{5/2}-\frac83x^{3/2}+8\sqrt x+C$，$x>0$。

#### 04-06 · p360，例5

**所属单元　§4.1 不定积分的概念与性质** · 课件原页　[p360](slides/p-360.webp)

**English prompt**

Evaluate $\int(1+3x^2)/[x^2(1+x^2)]\,dx$.

**中文题意**

计算 $\int(1+3x^2)/[x^2(1+x^2)]\,dx$。

**Worked solution**

1. Write $1+3x^2=(1+x^2)+2x^2$. The integrand splits into $x^{-2}+2/(1+x^2)$.
2. Integrate the terms to obtain $-1/x+2\arctan x+C$ for $x\ne0$.

**中文解析**

分子写成 $(1+x^2)+2x^2$，拆为 $1/x^2+2/(1+x^2)$，得 $-1/x+2\arctan x+C$。

#### 04-07 · p360，例6

**所属单元　§4.1 不定积分的概念与性质** · 课件原页　[p360](slides/p-360.webp)

**English prompt**

Evaluate $\int(2^x+\tan^2x)\,dx$.

**中文题意**

计算 $\int(2^x+\tan^2x)\,dx$。

**Worked solution**

1. Use $\tan^2x=\sec^2x-1$ and note that $(2^x)'=2^x\ln2$.
2. Integrate the three terms to get $2^x/\ln2+\tan x-x+C$ on any interval avoiding poles.

**中文解析**

用 $\tan^2x=\sec^2x-1$，得 $2^x/\ln2+\tan x-x+C$。

#### 04-08 · p361，例7①

**所属单元　§4.1 不定积分的概念与性质** · 课件原页　[p361](slides/p-361.webp)

**English prompt**

Evaluate $\int dx/[\sin^2(x/2)\cos^2(x/2)]$.

**中文题意**

计算 $\int dx/[\sin^2(x/2)\cos^2(x/2)]$。

**Worked solution**

1. The double-angle formula gives $\sin^2(x/2)\cos^2(x/2)=\sin^2x/4$.
2. Hence the integral is $4\int\csc^2x\,dx=-4\cot x+C$.

**中文解析**

分母 $\sin^2x/4$，故为 $4\int\csc^2xdx=-4\cot x+C$。

#### 04-09 · p361，例7②

**所属单元　§4.1 不定积分的概念与性质** · 课件原页　[p361](slides/p-361.webp)

**English prompt**

Evaluate $\int dx/(\sin^2x\cos^2x)$.

**中文题意**

计算 $\int dx/(\sin^2x\cos^2x)$。

**Worked solution**

1. Replace the numerator $1$ by $\sin^2x+\cos^2x$ and split to obtain $\sec^2x+\csc^2x$.
2. Integration gives $\tan x-\cot x+C$. Equivalently use $4\csc^2(2x)$ and integrate to $-2\cot(2x)+C$.

**中文解析**

在分子写 $1=\sin^2x+\cos^2x$，拆成 $\sec^2x+\csc^2x$，得 $\tan x-\cot x+C=-2\cot2x+C$。

不同形式的答案可以完全等价。

<a id="unit-4-2"></a>

### §4.2 不定积分换元法 / Substitutions in Indefinite Integrals

**课件范围　PDF p362–p395**

**知识点 / Key concepts**

**英文术语**　substitution 换元，trigonometric substitution 三角换元，back-substitute 回代。

**第一类换元。** 识别内层函数及其导数（PDF p362–p381）。

若外层认识、内层的导数也在式子里，就令 $u=g(x)$：$\int f(g(x))g'(x)dx=\int f(u)du$。凑微分需要补上系数，例如 $d(x^2)=2x dx$，所以 $x dx=\frac12d(x^2)$。替换后所有 $x$ 都应转成 $u$，不能混用两套变量。

常用识别：$g'/g$ 对应对数；$g'e^g$ 对应指数；$g'/(1+g^2)$ 对应反正切；$g'/\sqrt{1-g^2}$ 对应反正弦。三角偶次幂用降幂，异角积用积化和差。看到多个函数相乘，先看是否恰好是一组乘积的导数，不要立即分部积分。

**第二类换元。** 主动选择新的自变量（PDF p382–p395）。

第一类是发现已有导数，第二类是主动令 $x=\phi(t)$ 改造整个被积式。$\sqrt{a^2-x^2}$ 常用 $x=a\sin t$，$\sqrt{a^2+x^2}$ 常用 $x=a\tan t$，$\sqrt{x^2-a^2}$ 常用 $x=a\sec t$。必须选择合适参数区间，使根号化简时符号正确，特别是 $\sqrt{t^2}=|t|$。

还可用双曲换元 $x=a\sinh t$、$x=a\cosh t$；含 $\sqrt[n]{ax+b}$ 时直接把根式设为 $t$；多个不同根次时用最小公倍数统一。

**课件例题 / Worked examples**

#### 04-10 · p365，例1

**所属单元　§4.2 不定积分换元法** · 课件原页　[p365](slides/p-365.webp)

**English prompt**

Evaluate $\int(ax+b)^m\,dx$ for $a\ne0$.

**中文题意**

设 $a\ne0$，计算 $\int(ax+b)^m\,dx$，区分 $m=-1$ 与其他情况。

**Worked solution**

1. Put $u=ax+b$, so $du=a\,dx$. Then the integral is $\frac1a\int u^mdu$.
2. For $m\ne-1$ the result is $(ax+b)^{m+1}/[a(m+1)]+C$. For $m=-1$ use $\ln|ax+b|/a+C$ on a connected interval of the domain.

**中文解析**

$u=ax+b$，$dx=du/a$，$m\ne-1$ 时得 $(ax+b)^{m+1}/[a(m+1)]+C$；

$m=-1$ 时为 $\ln|ax+b|/a+C$。

这里 $a\ne0$。

#### 04-11 · p366，例2

**所属单元　§4.2 不定积分换元法** · 课件原页　[p366](slides/p-366.webp)

**English prompt**

For $a>0$, evaluate $\int dx/(a^2+x^2)$.

**中文题意**

设 $a>0$，计算 $\int dx/(a^2+x^2)$。

**Worked solution**

1. With $u=x/a$, $dx=a\,du$ and the denominator becomes $a^2(1+u^2)$.
2. Thus the integral is $\frac1a\int du/(1+u^2)=\frac1a\arctan(x/a)+C$.

**中文解析**

$u=x/a$，连同 $dx=a du$，化为 $\frac1a\int du/(1+u^2)$，答案 $\arctan(x/a)/a+C$（$a>0$）。

#### 04-12 · p366，例3

**所属单元　§4.2 不定积分换元法** · 课件原页　[p366](slides/p-366.webp)

**English prompt**

For $a>0$, evaluate $\int dx/\sqrt{a^2-x^2}$.

**中文题意**

设 $a>0$，计算 $\int dx/\sqrt{a^2-x^2}$。

**Worked solution**

1. Set $u=x/a$, then $dx=a\,du$ and $\sqrt{a^2-x^2}=a\sqrt{1-u^2}$ on $|x|<a$.
2. The factors of $a$ cancel, leaving $\arcsin u+C=\arcsin(x/a)+C$.

**中文解析**

同样令 $u=x/a$，分母取出正的 $a$，得到 $\arcsin(x/a)+C$，$|x|<a$。

#### 04-13 · p367，例4

**所属单元　§4.2 不定积分换元法** · 课件原页　[p367](slides/p-367.webp)

**English prompt**

For $a\ne0$, evaluate $\int dx/(x^2-a^2)$.

**中文题意**

设 $a\ne0$，计算 $\int dx/(x^2-a^2)$。

**Worked solution**

1. Factor $(x-a)(x+a)$. The decomposition is $\frac1{2a}\{1/(x-a)-1/(x+a)\}$.
2. Integrate the two reciprocal terms and combine the logarithms to obtain $\frac1{2a}\ln|(x-a)/(x+a)|+C$.

**中文解析**

拆为 $[1/(x-a)-1/(x+a)]/(2a)$，分别积分，得 $\ln|(x-a)/(x+a)|/(2a)+C$。

#### 04-14 · p368，例5及类似项

**所属单元　§4.2 不定积分换元法** · 课件原页　[p368](slides/p-368.webp)

**English prompt**

Evaluate $\int\tan x\,dx$ and $\int\cot x\,dx$.

**中文题意**

分别计算 $\int\tan x\,dx$ 与 $\int\cot x\,dx$。

**Worked solution**

1. For tangent set $u=\cos x$, so $du=-\sin x\,dx$. The integral becomes $-\int du/u=-\ln|\cos x|+C$.
2. For cotangent set $u=\sin x$, $du=\cos x\,dx$, giving $\ln|\sin x|+C$.

**中文解析**

$\int\tan xdx=-\int d(\cos x)/\cos x=-\ln|\cos x|+C$；

$\int\cot xdx=\ln|\sin x|+C$。

#### 04-15 · p370，例6

**所属单元　§4.2 不定积分换元法** · 课件原页　[p370](slides/p-370.webp)

**English prompt**

Evaluate $\int dx/[x(1+2\ln x)]$.

**中文题意**

计算 $\int dx/[x(1+2\ln x)]$。

**Worked solution**

1. Put $u=1+2\ln x$ and replace $dx/x$ by $du/2$.
2. Integrate $\frac12\int du/u$ to obtain $\frac12\ln|1+2\ln x|+C$, for $x>0$ away from $e^{-1/2}$.

**中文解析**

令 $u=1+2\ln x$，$du=2dx/x$，得 $\frac12\ln|1+2\ln x|+C$，须 $x>0$ 并避开分母0。

#### 04-16 · p370，例7

**所属单元　§4.2 不定积分换元法** · 课件原页　[p370](slides/p-370.webp)

**English prompt**

Evaluate $\int e^{3\sqrt x}/\sqrt x\,dx$.

**中文题意**

计算 $\int e^{3\sqrt x}/\sqrt x\,dx$。

**Worked solution**

1. Put $u=3\sqrt x$ for $x>0$. Since $du=3\,dx/(2\sqrt x)$, substitute $dx/\sqrt x=(2/3)du$.
2. This gives $(2/3)e^u+C=(2/3)e^{3\sqrt x}+C$.

**中文解析**

$u=3\sqrt x$，$du=3dx/(2\sqrt x)$，所以为 $\frac23e^{3\sqrt x}+C$，$x>0$。

#### 04-17 · p370，例8

**所属单元　§4.2 不定积分换元法** · 课件原页　[p370](slides/p-370.webp)

**English prompt**

Evaluate $\int\sec^6x\,dx$.

**中文题意**

计算 $\int\sec^6x\,dx$。

**Worked solution**

1. Reserve $\sec^2x\,dx$ for $du$ with $u=\tan x$ and write the remainder as $\sec^4x=(1+u^2)^2$.
2. Integrate $1+2u^2+u^4$, obtaining $\tan x+\frac23\tan^3x+\frac15\tan^5x+C$.

**中文解析**

留出 $\sec^2xdx=d\tan x$，余下 $\sec^4x=(1+\tan^2x)^2$。

令 $u=\tan x$，得 $u+\frac23u^3+\frac15u^5+C$。

#### 04-18 · p371，例9

**所属单元　§4.2 不定积分换元法** · 课件原页　[p371](slides/p-371.webp)

**English prompt**

Evaluate $\int dx/(1+e^x)$.

**中文题意**

计算 $\int dx/(1+e^x)$。

**Worked solution**

1. Rewrite the integrand as $1-e^x/(1+e^x)$. In the second term the numerator is the derivative of the denominator.
2. The result is $x-\ln(1+e^x)+C$, also equal to $-\ln(1+e^{-x})+C$.

**中文解析**

写成 $1-e^x/(1+e^x)$，得 $x-\ln(1+e^x)+C$，也可写 $-\ln(1+e^{-x})+C$。

两者用对数恒等式一致。

#### 04-19 · p372，例10

**所属单元　§4.2 不定积分换元法** · 课件原页　[p372](slides/p-372.webp)

**English prompt**

Evaluate $\int\sec x\,dx$ and $\int\csc x\,dx$.

**中文题意**

分别计算 $\int\sec x\,dx$ 与 $\int\csc x\,dx$。

**Worked solution**

1. Multiply $\sec x$ by $(\sec x+\tan x)/(\sec x+\tan x)$. The numerator becomes $\sec^2x+\sec x\tan x=(\sec x+\tan x)'$, giving $\ln|\sec x+\tan x|+C$.
2. For cosecant use $(\csc x-\cot x)'=\csc x(\csc x-\cot x)$, giving $\ln|\csc x-\cot x|+C$.

**中文解析**

乘 $(\sec x+\tan x)/(\sec x+\tan x)$，分子成为 $d(\sec x+\tan x)$，答案 $\ln|\sec x+\tan x|+C$。

同理 $\int\csc xdx=\ln|\csc x-\cot x|+C$。

注意若用半角对数形式，要在对应区间理解符号。

#### 04-20 · p374，例11

**所属单元　§4.2 不定积分换元法** · 课件原页　[p374](slides/p-374.webp)

**English prompt**

Evaluate $\int x^3/(x^2+a^2)^{3/2}\,dx$.

**中文题意**

计算 $\int x^3/(x^2+a^2)^{3/2}\,dx$。

**Worked solution**

1. Set $u=x^2+a^2$, so $x\,dx=du/2$ and the remaining $x^2=u-a^2$.
2. The integral is $\frac12\int(u^{-1/2}-a^2u^{-3/2})du=u^{1/2}+a^2u^{-1/2}+C$. Substitute $u=x^2+a^2$.

**中文解析**

拆 $x^3dx=x^2(xdx)$，令 $u=x^2+a^2$，$x^2=u-a^2$，得到 $\frac12\int(u^{-1/2}-a^2u^{-3/2})du$，结果 $\sqrt{x^2+a^2}+a^2/\sqrt{x^2+a^2}+C$。

#### 04-21 · p375，例12

**所属单元　§4.2 不定积分换元法** · 课件原页　[p375](slides/p-375.webp)

**English prompt**

Evaluate $\int\cos^4x\,dx$.

**中文题意**

计算 $\int\cos^4x\,dx$。

**Worked solution**

1. Square $\cos^2x=(1+\cos2x)/2$, then reduce $\cos^2(2x)=(1+\cos4x)/2$.
2. This gives $(3+4\cos2x+\cos4x)/8$. Integrate to get $3x/8+\sin2x/4+\sin4x/32+C$.

**中文解析**

降幂 $\cos^4x=(3+4\cos2x+\cos4x)/8$，逐项得 $3x/8+\sin2x/4+\sin4x/32+C$。

#### 04-22 · p376，例13

**所属单元　§4.2 不定积分换元法** · 课件原页　[p376](slides/p-376.webp)

**English prompt**

Evaluate $\int\sin^2x\cos^2(3x)\,dx$.

**中文题意**

计算 $\int\sin^2x\cos^2(3x)\,dx$。

**Worked solution**

1. Use the double-angle formulas to expand the integrand as $(1+\cos6x-\cos2x-\cos2x\cos6x)/4$.
2. Apply $\cos2x\cos6x=(\cos4x+\cos8x)/2$. Integrating term by term gives $x/4+\sin6x/24-\sin2x/8-\sin4x/32-\sin8x/64+C$.
3. The relation $\sin6x=3\sin2x-4\sin^3(2x)$ turns the middle two terms involving $6x$ and $2x$ into $-\sin^3(2x)/6$.

**中文解析**

可先把 $\sin x\cos3x=(\sin4x-\sin2x)/2$ 再平方，也可逐项降幂。

课件形式为 $x/4-\sin8x/64-\sin^3(2x)/6-\sin4x/32+C$。

用 $\sin^3u=(3\sin u-\sin3u)/4$ 可验证与纯正弦和式相同。

降幂后得到 $\frac14(1+\cos6x-\cos2x-\cos2x\cos6x)$。最后一项用 $\cos2x\cos6x=(\cos4x+\cos8x)/2$ 展开，再逐项积分，所得正弦和式为 $x/4+\sin6x/24-\sin2x/8-\sin4x/32-\sin8x/64+C$。

#### 04-23 · p377，例14

**所属单元　§4.2 不定积分换元法** · 课件原页　[p377](slides/p-377.webp)

**English prompt**

Evaluate $\int(1+x)/[x(1+xe^x)]\,dx$.

**中文题意**

计算 $\int(1+x)/[x(1+xe^x)]\,dx$。

**Worked solution**

1. Let $u=xe^x$, so $du=(1+x)e^x\,dx$. Multiply numerator and denominator by $e^x$ to form $\int du/[u(1+u)]$.
2. Split as $1/u-1/(1+u)$ and integrate to get $\ln|u|-\ln|1+u|+C$. Back-substitution gives $x+\ln|x|-\ln|1+xe^x|+C$.

**中文解析**

注意 $(xe^x)'=(1+x)e^x$，补成 $\int d(xe^x)/[(xe^x)(1+xe^x)]$。

令 $u=xe^x$，拆成 $1/u-1/(1+u)$，得 $\ln|xe^x|-\ln|1+xe^x|+C=x+\ln|x|-\ln|1+xe^x|+C$。

#### 04-24 · p378，例15

**所属单元　§4.2 不定积分换元法** · 课件原页　[p378](slides/p-378.webp)

**English prompt**

Derive a reduction formula for $I_n=\int\tan^n x\,dx$ for integers $n\ge2$.

**中文题意**

推导 $I_n=\int\tan^n x\,dx$（整数 $n\ge2$）的递推公式。

**Worked solution**

1. Write $\tan^n x=\tan^{n-2}x(\sec^2x-1)$. The second integral is $-I_{n-2}$.
2. In the first integral set $u=\tan x$, $du=\sec^2x\,dx$, giving $u^{n-1}/(n-1)$.
3. Therefore $I_n=\tan^{n-1}x/(n-1)-I_{n-2}$ up to a constant, with bases $I_0=x$ and $I_1=-\ln|\cos x|$.

**中文解析**

$\tan^n=\tan^{n-2}(\sec^2-1)$，第一项令 $u=\tan x$ 积分，得 $I_n=\tan^{n-1}x/(n-1)-I_{n-2}$（$n\ge2$）。

起点 $I_0=x+C,I_1=-\ln|\cos x|+C$。

#### 04-25 · p379，例16①

**所属单元　§4.2 不定积分换元法** · 课件原页　[p379](slides/p-379.webp)

**English prompt**

Evaluate $\int\arctan\sqrt x/[(1+x)\sqrt x]\,dx$.

**中文题意**

计算 $\int\arctan\sqrt x/[(1+x)\sqrt x]\,dx$。

**Worked solution**

1. Put $u=\arctan\sqrt x$. Then $du=dx/[2\sqrt x(1+x)]$.
2. The integral becomes $2\int u\,du=u^2+C=(\arctan\sqrt x)^2+C$.

**中文解析**

$d(\arctan\sqrt x)=dx/[2\sqrt x(1+x)]$，所以积分为 $2\int udu=u^2+C=(\arctan\sqrt x)^2+C$。

#### 04-26 · p379，例16②

**所属单元　§4.2 不定积分换元法** · 课件原页　[p379](slides/p-379.webp)

**English prompt**

Evaluate $\int\sin x\cos x/(1+\sin^4x)\,dx$.

**中文题意**

计算 $\int\sin x\cos x/(1+\sin^4x)\,dx$。

**Worked solution**

1. Let $u=\sin^2x$. Then $du=2\sin x\cos x\,dx$ and $\sin^4x=u^2$.
2. Integrate $\frac12\int du/(1+u^2)=\frac12\arctan(\sin^2x)+C$.

**中文解析**

$u=\sin^2x$，$du=2\sin x\cos xdx$，得 $\frac12\arctan(\sin^2x)+C$。

#### 04-27 · p380，思考练习六题

**所属单元　§4.2 不定积分换元法** · 课件原页　[p380](slides/p-380.webp)

**English prompt**

Find antiderivatives of $1/(4+x)$, $1/(4+x^2)$, $x/(4+x^2)$, $x^2/(4+x^2)$, $1/(4-x^2)$, and $1/\sqrt{4x-x^2}$.

**中文题意**

逐一求 $1/(4+x)$、$1/(4+x^2)$、$x/(4+x^2)$、$x^2/(4+x^2)$、$1/(4-x^2)$、$1/\sqrt{4x-x^2}$ 的原函数。

**Worked solution**

1. (1) Set $u=x+4$, giving $\ln|x+4|+C$.
2. (2) Use $u=x/2$ to get $\frac12\arctan(x/2)+C$.
3. (3) Use $u=4+x^2$, $du=2x\,dx$, giving $\frac12\ln(4+x^2)+C$.
4. (4) Write $x^2/(4+x^2)=1-4/(4+x^2)$ and apply part (2), giving $x-2\arctan(x/2)+C$.
5. (5) Split into $\frac14[1/(2+x)+1/(2-x)]$. Integration yields $\frac14\ln|(2+x)/(2-x)|+C$.
6. (6) Complete the square, $4x-x^2=4-(x-2)^2$. With $u=(x-2)/2$, the integral is $\arcsin u+C$.

**中文解析**

①$\int dx/(4+x)=\ln|4+x|+C$。

②$\int dx/(4+x^2)=\frac12\arctan(x/2)+C$。

③$\int xdx/(4+x^2)=\frac12\ln(4+x^2)+C$。

④$\int x^2dx/(4+x^2)=x-2\arctan(x/2)+C$，先拆 $1-4/(4+x^2)$。

⑤$\int dx/(4-x^2)=\frac14\ln|(2+x)/(2-x)|+C$，先拆部分分式。

⑥$\int dx/\sqrt{4x-x^2}=\arcsin((x-2)/2)+C$，先配方 $4-(x-2)^2$。

#### 04-28 · p381，思考练习2

**所属单元　§4.2 不定积分换元法** · 课件原页　[p381](slides/p-381.webp)

**English prompt**

Evaluate $\int dx/[x(x^{10}+1)]$.

**中文题意**

计算 $\int dx/[x(x^{10}+1)]$。

**Worked solution**

1. Set $u=x^{10}>0$, giving $du/u=10\,dx/x$.
2. Split $\frac1{10}\int du/[u(u+1)]$ as $\frac1{10}\int(1/u-1/(u+1))du$. Then the result is $\ln|x|-\frac1{10}\ln(1+x^{10})+C$.

**中文解析**

令 $u=x^{10}$，$du/u=10dx/x$，得 $\frac1{10}\int[1/u-1/(u+1)]du=\ln|x|-\frac1{10}\ln(1+x^{10})+C$。

也可先在被积式中分离 $1/x-x^9/(1+x^{10})$。

#### 04-29 · p384，例17

**所属单元　§4.2 不定积分换元法** · 课件原页　[p384](slides/p-384.webp)

**English prompt**

For $a>0$, evaluate $\int\sqrt{a^2-x^2}\,dx$.

**中文题意**

设 $a>0$，计算 $\int\sqrt{a^2-x^2}\,dx$。

**Worked solution**

1. Let $x=a\sin t$ with $-\pi/2\le t\le\pi/2$. Then $\cos t\ge0$, so the root is $a\cos t$ and $dx=a\cos t\,dt$.
2. Integrate $a^2\cos^2t$: the primitive is $a^2t/2+a^2\sin2t/4$.
3. Return using $t=\arcsin(x/a)$ and $\sin2t=2x\sqrt{a^2-x^2}/a^2$. This gives $\frac x2\sqrt{a^2-x^2}+\frac{a^2}2\arcsin(x/a)+C$.

**中文解析**

令 $x=a\sin t$，$t\in[-\pi/2,\pi/2]$，根号 $a\cos t$，积分 $a^2\int\cos^2t dt$。

降幂并回代，得 $\frac x2\sqrt{a^2-x^2}+\frac{a^2}2\arcsin(x/a)+C$。

#### 04-30 · p385，例18

**所属单元　§4.2 不定积分换元法** · 课件原页　[p385](slides/p-385.webp)

**English prompt**

For $a>0$, evaluate $\int dx/\sqrt{x^2+a^2}$.

**中文题意**

设 $a>0$，计算 $\int dx/\sqrt{x^2+a^2}$。

**Worked solution**

1. Set $x=a\tan t$ with $t\in(-\pi/2,\pi/2)$. Then $dx=a\sec^2t\,dt$ and the root is $a\sec t$.
2. The integral is $\ln|\sec t+\tan t|+C$. Substitute $\sec t=\sqrt{x^2+a^2}/a$, $\tan t=x/a$, and absorb $-\ln a$ into $C$ to obtain $\ln(x+\sqrt{x^2+a^2})+C$.

**中文解析**

令 $x=a\tan t$，根号 $a\sec t$、$dx=a\sec^2t dt$，得 $\int\sec tdt$，回代为 $\ln(x+\sqrt{x^2+a^2})+C$。

#### 04-31 · p386—387，例19

**所属单元　§4.2 不定积分换元法** · 课件原页　[p386](slides/p-386.webp) · [p387](slides/p-387.webp)

**English prompt**

For $a>0$, evaluate $\int dx/\sqrt{x^2-a^2}$ on its real intervals of definition.

**中文题意**

设 $a>0$，在两个实数定义区间上分别计算 $\int dx/\sqrt{x^2-a^2}$。

**Worked solution**

1. For $x>a$ take $x=a\sec t$, $0<t<\pi/2$. Then $dx=a\sec t\tan t\,dt$ and the root is $a\tan t$, so the integral is $\ln|\sec t+\tan t|+C$.
2. This becomes $\ln(x+\sqrt{x^2-a^2})+C$. For $x<-a$, the same real formula with absolute value is verified by differentiation: if $s=\sqrt{x^2-a^2}$, then $(1+x/s)/(x+s)=1/s$.
3. Thus $\ln|x+\sqrt{x^2-a^2}|+C$ works on both intervals with separate constants.

**中文解析**

在 $x>a$ 令 $x=a\sec t$，得到 $\int\sec tdt$；

负区间可先令 $x=-u$。

统一写 $\ln|x+\sqrt{x^2-a^2}|+C$，两区间的常数独立。

#### 04-32 · p389，例20

**所属单元　§4.2 不定积分换元法** · 课件原页　[p389](slides/p-389.webp)

**English prompt**

For $a>0$, evaluate $\int\sqrt{a^2-x^2}/x^4\,dx$.

**中文题意**

设 $a>0$，计算 $\int\sqrt{a^2-x^2}/x^4\,dx$。

**Worked solution**

1. Use $x=a\sin t$ on the principal interval. The transformed integrand is $a^{-2}\cos^2t/\sin^4t=a^{-2}\cot^2t\csc^2t$.
2. With $u=\cot t$, $du=-\csc^2t\,dt$, the primitive is $-u^3/(3a^2)+C$. Substitute $\cot t=\sqrt{a^2-x^2}/x$ to get $-(a^2-x^2)^{3/2}/(3a^2x^3)+C$.

**中文解析**

更直接用 $x=a\sin t$，积分变为 $a^{-2}\int\cot^2t\csc^2t dt$，令 $u=\cot t$，得 $-u^3/(3a^2)$。

回代 $-(a^2-x^2)^{3/2}/(3a^2x^3)+C$，$0<|x|<a$。

#### 04-33 · p390，例21

**所属单元　§4.2 不定积分换元法** · 课件原页　[p390](slides/p-390.webp)

**English prompt**

Evaluate $\int dx/\sqrt{1+e^x}$.

**中文题意**

计算 $\int dx/\sqrt{1+e^x}$。

**Worked solution**

1. Set $t=\sqrt{1+e^x}>1$, so $e^x=t^2-1$ and $dx=2t\,dt/(t^2-1)$.
2. Thus the integral is $\int 2\,dt/(t^2-1)=\int[1/(t-1)-1/(t+1)]dt$. The answer is $\ln[(\sqrt{1+e^x}-1)/(\sqrt{1+e^x}+1)]+C$.

**中文解析**

令 $t=\sqrt{1+e^x}>1$，$dx=2t/(t^2-1)dt$，积分为 $\int2/(t^2-1)dt=\ln|(t-1)/(t+1)|+C$。

回代即可。

#### 04-34 · p392，例22

**所属单元　§4.2 不定积分换元法** · 课件原页　[p392](slides/p-392.webp)

**English prompt**

Evaluate $\int dx/\sqrt{4x^2+9}$.

**中文题意**

计算 $\int dx/\sqrt{4x^2+9}$。

**Worked solution**

1. Let $u=2x$, so $dx=du/2$. Apply the primitive of $1/\sqrt{u^2+3^2}$.
2. Back-substitute to obtain $\frac12\ln(2x+\sqrt{4x^2+9})+C$.

**中文解析**

取 $u=2x$，提出 $1/2$，得 $\frac12\ln(2x+\sqrt{4x^2+9})+C$。

比例系数是常见漏项。

#### 04-35 · p393，例23

**所属单元　§4.2 不定积分换元法** · 课件原页　[p393](slides/p-393.webp)

**English prompt**

Evaluate $\int dx/(x^2+2x+3)$.

**中文题意**

计算 $\int dx/(x^2+2x+3)$。

**Worked solution**

1. Complete the square to $(x+1)^2+2$. Put $u=(x+1)/\sqrt2$.
2. Then the integral is $\frac1{\sqrt2}\int du/(1+u^2)=\frac1{\sqrt2}\arctan((x+1)/\sqrt2)+C$.

**中文解析**

配成 $(x+1)^2+2$，得到 $\frac1{\sqrt2}\arctan((x+1)/\sqrt2)+C$。

#### 04-36 · p393，例24

**所属单元　§4.2 不定积分换元法** · 课件原页　[p393](slides/p-393.webp)

**English prompt**

Evaluate $\int dx/\sqrt{1+x-x^2}$.

**中文题意**

计算 $\int dx/\sqrt{1+x-x^2}$。

**Worked solution**

1. Write $1+x-x^2=\frac54-(x-\frac12)^2$. Let $u=(2x-1)/\sqrt5$.
2. The constant from $dx$ cancels that from the root. The resulting integral $\int du/\sqrt{1-u^2}$ gives $\arcsin((2x-1)/\sqrt5)+C$.

**中文解析**

配成 $5/4-(x-1/2)^2$，得 $\arcsin((2x-1)/\sqrt5)+C$，定义区间为两个根之间。

#### 04-37 · p393，例25

**所属单元　§4.2 不定积分换元法** · 课件原页　[p393](slides/p-393.webp)

**English prompt**

Evaluate $\int dx/\sqrt{e^{2x}-1}$ for $x>0$.

**中文题意**

设 $x>0$，计算 $\int dx/\sqrt{e^{2x}-1}$。

**Worked solution**

1. Factor $e^x$ out of the root to obtain $e^{-x}dx/\sqrt{1-e^{-2x}}$.
2. Use $u=e^{-x}$ and $du=-e^{-x}dx$. The result is $-\arcsin(e^{-x})+C$.

**中文解析**

在 $x>0$，分子分母乘 $e^{-x}$，化为 $\int e^{-x}dx/\sqrt{1-e^{-2x}}$，令 $u=e^{-x}$，得 $-\arcsin(e^{-x})+C$。

#### 04-38 · p394，例26

**所属单元　§4.2 不定积分换元法** · 课件原页　[p394](slides/p-394.webp)

**English prompt**

Evaluate $\int dx/[x^2\sqrt{x^2+a^2}]$ for $a\ne0$.

**中文题意**

设 $a\ne0$，计算 $\int dx/[x^2\sqrt{x^2+a^2}]$。

**Worked solution**

1. Let $s=\sqrt{x^2+a^2}$ and differentiate $s/x$: $(s/x)'=(x^2/s-s)/x^2=-a^2/(x^2s)$.
2. Divide by $-a^2$ to obtain the primitive $-\sqrt{x^2+a^2}/(a^2x)+C$ on each interval with $x\ne0$.

**中文解析**

可令 $t=1/x$ 并分正负区间处理绝对值，也可直接识别导数 $[\sqrt{x^2+a^2}/x]'=-a^2/[x^2\sqrt{x^2+a^2}]$。

答案 $-\sqrt{x^2+a^2}/(a^2x)+C$（$a\ne0,x\ne0$）。

#### 04-39 · p395，例27

**所属单元　§4.2 不定积分换元法** · 课件原页　[p395](slides/p-395.webp)

**English prompt**

Evaluate $\int dx/[(x+1)^3\sqrt{x^2+2x}]$.

**中文题意**

计算 $\int dx/[(x+1)^3\sqrt{x^2+2x}]$。

**Worked solution**

1. Set $u=x+1$, so $\sqrt{x^2+2x}=\sqrt{u^2-1}$ and $|u|>1$. Put $s=\sqrt{u^2-1}$ on either branch. Then $ds=u\,du/s$ and $du/(u^3s)=ds/(1+s^2)^2$.
2. Substitute $s=\tan t$ into the last integral to get $\int\cos^2t\,dt=t/2+\sin2t/4+C$.
3. Hence the answer is $\frac12\arctan s+s/[2(1+s^2)]+C$ with $s=\sqrt{(x+1)^2-1}$. On $u>1$, replacing $\arctan s$ with $-\arcsin(1/u)$ changes only the constant.

**中文解析**

先令 $u=x+1$，有 $|u|>1$。

再用 $u=\sec t$（正区间），化为 $\int\cos^2t dt$。

正区间答案与课件一致为 $\sqrt{u^2-1}/(2u^2)-\frac12\arcsin(1/u)+C$。

若希望同时适用于负区间，可统一写成

$$\frac{\sqrt{u^2-1}}{2u^2}+\frac12\arctan\sqrt{u^2-1}+C,\qquad u=x+1.$$

后一式直接求导可验证在两个区间均成立。

第二类换元的分支条件不能省略。

<a id="unit-4-3"></a>

### §4.3 分部积分法 / Integration by Parts

**课件范围　PDF p396–p413**

**知识点 / Key concepts**

**英文术语**　integration by parts 分部积分，reduction formula 递推公式。

乘积求导倒过来即 $\int u\,dv=uv-\int v\,du$。选择 $u$ 的原则是求导后更简单，$dv$ 则应容易积分。多项式乘指数／三角通常令多项式为 $u$，对数或反三角常令它们为 $u$。若两次分部后出现原积分，用代数移项求它，而不是无限循环。

**课件例题 / Worked examples**

#### 04-40 · p398，例1

**所属单元　§4.3 分部积分法** · 课件原页　[p398](slides/p-398.webp)

**English prompt**

Evaluate $\int x\cos x\,dx$. As a follow-up, evaluate $\int x^2\sin x\,dx$.

**中文题意**

计算 $\int x\cos x\,dx$。追问：计算 $\int x^2\sin x\,dx$。

**Worked solution**

1. For the first use $u=x$, $dv=\cos x\,dx$, giving $x\sin x-\int\sin x\,dx=x\sin x+\cos x+C$.
2. For the second use $u=x^2$, $dv=\sin x\,dx$, giving $-x^2\cos x+2\int x\cos x\,dx$. Substitute the first result to obtain $-x^2\cos x+2x\sin x+2\cos x+C$.

**中文解析**

$u=x,dv=\cos xdx$，得 $x\sin x-\int\sin xdx=x\sin x+\cos x+C$。

课件追问 $\int x^2\sin xdx$：连续两次分部，得 $-x^2\cos x+2x\sin x+2\cos x+C$。

#### 04-41 · p399，例2

**所属单元　§4.3 分部积分法** · 课件原页　[p399](slides/p-399.webp)

**English prompt**

Evaluate $\int\ln(1+x^2)\,dx$.

**中文题意**

计算 $\int\ln(1+x^2)\,dx$。

**Worked solution**

1. Take $u=\ln(1+x^2)$, $dv=dx$. Then $du=2x\,dx/(1+x^2)$ and $v=x$.
2. Integration by parts gives $x\ln(1+x^2)-2\int[1-1/(1+x^2)]dx$. Thus the answer is $x\ln(1+x^2)-2x+2\arctan x+C$.

**中文解析**

令 $u=\ln(1+x^2),dv=dx$，得 $x\ln(1+x^2)-2\int x^2/(1+x^2)dx$，拆成 $1-1/(1+x^2)$，答案 $x\ln(1+x^2)-2x+2\arctan x+C$。

#### 04-42 · p400，例3

**所属单元　§4.3 分部积分法** · 课件原页　[p400](slides/p-400.webp)

**English prompt**

Evaluate $\int x\arctan x\,dx$.

**中文题意**

计算 $\int x\arctan x\,dx$。

**Worked solution**

1. Take $u=\arctan x$, $dv=x\,dx$. Then $du=dx/(1+x^2)$ and $v=x^2/2$.
2. The remaining integral in $x^2\arctan x/2-\frac12\int x^2/(1+x^2)dx$ equals $x-\arctan x$ up to a constant. Combine to get $[(x^2+1)\arctan x-x]/2+C$.

**中文解析**

令 $u=\arctan x,dv=xdx$，得 $x^2\arctan x/2-\frac12\int x^2/(1+x^2)dx$，结果 $[(x^2+1)\arctan x-x]/2+C$。

#### 04-43 · p401，例4

**所属单元　§4.3 分部积分法** · 课件原页　[p401](slides/p-401.webp)

**English prompt**

Evaluate $\int e^x\sin x\,dx$ and $\int e^x\cos x\,dx$.

**中文题意**

分别计算 $\int e^x\sin x\,dx$ 与 $\int e^x\cos x\,dx$。

**Worked solution**

1. Write $I=\int e^x\sin x\,dx$ and $J=\int e^x\cos x\,dx$, suppressing constants while solving. By parts, $I=e^x\sin x-J$ and $J=e^x\cos x+I$.
2. Substitute and solve to get $I=e^x(\sin x-\cos x)/2+C$. Then $J=e^x(\sin x+\cos x)/2+C$ with its own arbitrary constant.

**中文解析**

分部得 $I=e^x\sin x-\int e^x\cos xdx$，再分部后 $I=e^x(\sin x-\cos x)-I$，移项得 $I=e^x(\sin x-\cos x)/2+C$。

追问余弦积分为 $e^x(\sin x+\cos x)/2+C$。

#### 04-44 · p403，例5

**所属单元　§4.3 分部积分法** · 课件原页　[p403](slides/p-403.webp)

**English prompt**

Evaluate $\int\arccos x\,dx$ and the analogous $\int\arcsin x\,dx$.

**中文题意**

分别计算 $\int\arccos x\,dx$ 与 $\int\arcsin x\,dx$。

**Worked solution**

1. For arccosine take $u=\arccos x$, $dv=dx$. This gives $x\arccos x+\int x/\sqrt{1-x^2}\,dx$.
2. Put $w=1-x^2$, $dw=-2x\,dx$, giving $x\arccos x-\sqrt{1-x^2}+C$.
3. For arcsine the derivative has the opposite sign, so the result is $x\arcsin x+\sqrt{1-x^2}+C$.

**中文解析**

$u=\arccos x,dv=dx$，得 $x\arccos x+\int x/\sqrt{1-x^2}dx=x\arccos x-\sqrt{1-x^2}+C$。

追问反正弦为 $x\arcsin x+\sqrt{1-x^2}+C$。

#### 04-45 · p404，例6

**所属单元　§4.3 分部积分法** · 课件原页　[p404](slides/p-404.webp)

**English prompt**

Evaluate $\int\sin(\ln x)\,dx$ for $x>0$, and compute the cosine analogue.

**中文题意**

设 $x>0$，分别计算 $\int\sin(\ln x)\,dx$ 和 $\int\cos(\ln x)\,dx$。

**Worked solution**

1. Put $t=\ln x$, so $dx=e^tdt$. The two integrals become $\int e^t\sin t\,dt$ and $\int e^t\cos t\,dt$.
2. The pair of integration-by-parts equations from p401 gives $e^t(\sin t-\cos t)/2$ and $e^t(\sin t+\cos t)/2$. Substitute to obtain $x(\sin\ln x-\cos\ln x)/2+C$ and $x(\sin\ln x+\cos\ln x)/2+C$.

**中文解析**

两次分部形成循环，或令 $t=\ln x$ 化为 $\int e^t\sin tdt$。

结果 $x[\sin\ln x-\cos\ln x]/2+C$；

余弦对应 $x[\sin\ln x+\cos\ln x]/2+C$。

#### 04-46 · p405，例7

**所属单元　§4.3 分部积分法** · 课件原页　[p405](slides/p-405.webp)

**English prompt**

Evaluate $\int\ln|\cos x|\sec^2x\,dx$.

**中文题意**

计算 $\int\ln|\cos x|\sec^2x\,dx$。

**Worked solution**

1. Choose $u=\ln|\cos x|$, $dv=\sec^2x\,dx$. Then $du=-\tan x\,dx$ and $v=\tan x$.
2. Thus the result is $\tan x\ln|\cos x|+\int\tan^2x\,dx$. Replace $\tan^2x$ by $\sec^2x-1$ to obtain $\tan x\ln|\cos x|+\tan x-x+C$.

**中文解析**

令 $u=\ln|\cos x|,dv=\sec^2xdx$，得到 $\tan x\ln|\cos x|+\int\tan^2xdx$，所以答案 $\tan x\ln|\cos x|+\tan x-x+C$。

课件写 $\ln\cos x$ 时还需 $\cos x>0$。

#### 04-47 · p406，例8

**所属单元　§4.3 分部积分法** · 课件原页　[p406](slides/p-406.webp)

**English prompt**

Evaluate $\int x\arctan x/\sqrt{1+x^2}\,dx$.

**中文题意**

计算 $\int x\arctan x/\sqrt{1+x^2}\,dx$。

**Worked solution**

1. Use $u=\arctan x$ and $dv=x\,dx/\sqrt{1+x^2}$. Then $v=\sqrt{1+x^2}$ and $du=dx/(1+x^2)$.
2. The remaining integrand is $1/\sqrt{1+x^2}$. Hence the result is $\sqrt{1+x^2}\arctan x-\ln(x+\sqrt{1+x^2})+C$.

**中文解析**

$dv=x dx/\sqrt{1+x^2}=d\sqrt{1+x^2}$，得到 $\sqrt{1+x^2}\arctan x-\int dx/\sqrt{1+x^2}$，答案 $\sqrt{1+x^2}\arctan x-\ln(x+\sqrt{1+x^2})+C$。

#### 04-48 · p407，例9

**所属单元　§4.3 分部积分法** · 课件原页　[p407](slides/p-407.webp)

**English prompt**

Evaluate $\int\sec^3x\,dx$, and find its cosecant analogue.

**中文题意**

分别计算 $\int\sec^3 x\,dx$ 和 $\int\csc^3 x\,dx$。

**Worked solution**

1. With $u=\sec x$, $dv=\sec^2x\,dx$, get $I=\sec x\tan x-\int\sec x\tan^2x\,dx$. Use $\tan^2x=\sec^2x-1$ to write $2I=\sec x\tan x+\int\sec x\,dx$.
2. This gives $[\sec x\tan x+\ln|\sec x+\tan x|]/2+C$.
3. For $J=\int\csc^3x\,dx$, use $u=\csc x$, $v=-\cot x$. Then $2J=-\csc x\cot x+\int\csc x\,dx$, giving $[-\csc x\cot x+\ln|\csc x-\cot x|]/2+C$.

**中文解析**

令 $u=\sec x,dv=\sec^2xdx$，得 $I=\sec x\tan x-\int\sec x\tan^2xdx=\sec x\tan x-I+\int\sec xdx$，所以 $I=[\sec x\tan x+\ln|\sec x+\tan x|]/2+C$。

追问 $\int\csc^3xdx=[-\csc x\cot x+\ln|\csc x-\cot x|]/2+C$。

#### 04-49 · p408，例10

**所属单元　§4.3 分部积分法** · 课件原页　[p408](slides/p-408.webp)

**English prompt**

Evaluate $\int\sqrt{x^2+a^2}\,dx$ and $\int\sqrt{x^2-a^2}\,dx$ on their real intervals for $a>0$.

**中文题意**

设 $a>0$，在相应的实数定义区间上分别计算 $\int\sqrt{x^2+a^2}\,dx$ 与 $\int\sqrt{x^2-a^2}\,dx$。

**Worked solution**

1. Write $s=\sqrt{x^2\pm a^2}$ and take $u=s$, $dv=dx$. Then $I=xs-\int x^2/s\,dx$.
2. Since $x^2=s^2\mp a^2$, rearrange to $2I=xs\pm a^2\int dx/s$.
3. Substitute the logarithmic primitive to obtain $\frac12[xs\pm a^2\ln|x+s|]+C$ with matching signs.

**中文解析**

分部得到 $I=x\sqrt{x^2+a^2}-\int x^2/\sqrt{x^2+a^2}dx$，再把 $x^2=(x^2+a^2)-a^2$，原积分返回，故 $I=[x\sqrt{x^2+a^2}+a^2\ln(x+\sqrt{x^2+a^2})]/2+C$。

减号型同理：$\int\sqrt{x^2-a^2}dx=[x\sqrt{x^2-a^2}-a^2\ln|x+\sqrt{x^2-a^2}|]/2+C$。

#### 04-50 · p410—411，例11

**所属单元　§4.3 分部积分法** · 课件原页　[p410](slides/p-410.webp) · [p411](slides/p-411.webp)

**English prompt**

Derive the reduction formula for $I_n=\int dx/(x^2+a^2)^n$ with $a\ne0$.

**中文题意**

设 $a\ne0$，推导 $I_n=\int dx/(x^2+a^2)^n$ 的递推公式。

**Worked solution**

1. Differentiate $x/(x^2+a^2)^n$ to get $(x^2+a^2)^{-n}-2nx^2(x^2+a^2)^{-n-1}$.
2. Replace $x^2$ by $(x^2+a^2)-a^2$ and integrate. This gives $x/(x^2+a^2)^n=-(2n-1)I_n+2na^2I_{n+1}$ up to a constant.
3. Solve for $I_{n+1}$ and start the recursion with $I_1=\arctan(x/a)/a$.

**中文解析**

对 $x/(x^2+a^2)^n$ 求导并整理可得

$$I_{n+1}=\frac{x}{2na^2(x^2+a^2)^n}+\frac{2n-1}{2na^2}I_n.$$

从 $I_1=\arctan(x/a)/a$ 开始，得到 $I_3=x/[4a^2(x^2+a^2)^2]+3x/[8a^4(x^2+a^2)]+3\arctan(x/a)/(8a^5)+C$。

递推式的下标和分母幂要对应。

乘积求导给出 $(x/(x^2+a^2)^n)'=(x^2+a^2)^{-n}-2nx^2(x^2+a^2)^{-n-1}$。把 $x^2$ 换成 $(x^2+a^2)-a^2$ 后积分，右边正好变成 $-(2n-1)I_n+2na^2I_{n+1}$。最后解出 $I_{n+1}$。

#### 04-51 · p412，例12

**所属单元　§4.3 分部积分法** · 课件原页　[p412](slides/p-412.webp)

**English prompt**

Given that $\cos x/x$ is an antiderivative of $f(x)$, find $\int xf'(x)\,dx$.

**中文题意**

$\cos x/x$ 是 $f$ 的一个原函数，求 $\int xf'(x)dx$。

**Worked solution**

1. By parts take $u=x$ and $dv=f'(x)\,dx$, yielding $xf(x)-\int f(x)\,dx$.
2. Differentiate the supplied primitive: $f(x)=-\sin x/x-\cos x/x^2$. Substitute both expressions to obtain $-\sin x-2\cos x/x+C$.

**中文解析**

分部为 $xf-\int fdx=xf-\cos x/x+C$。

又 $f=(\cos x/x)'=-\sin x/x-\cos x/x^2$，故答案 $-\sin x-2\cos x/x+C$，$x\ne0$。

先利用已知原函数，避免先求复杂的 $f'$。

<a id="unit-4-4"></a>

### §4.4 有理函数的积分 / Integrals of Rational Functions

**课件范围　PDF p414–p434**

**知识点 / Key concepts**

**英文术语**　partial fraction decomposition 部分分式分解，irreducible quadratic 不可约二次因子。

有理函数先长除变真分式，再分母实因式分解。线性因子 $(x-a)^k$ 要列出 $A_1/(x-a)+\cdots+A_k/(x-a)^k$；不可约二次因子分子设一次式 $Bx+C$，有重数时各幂都要列全。通分后比较系数求常数。

三角有理式可用万能代换 $t=\tan(x/2)$：$\sin x=2t/(1+t^2)$，$\cos x=(1-t^2)/(1+t^2)$，$dx=2dt/(1+t^2)$。但有更简单结构时优先用 $t=\sin x,\cos x,\tan x$。根式有理化后往往变为普通有理积分。

**课件例题 / Worked examples**

#### 04-52 · p419，例1①

**所属单元　§4.4 有理函数的积分** · 课件原页　[p419](slides/p-419.webp)

**English prompt**

Decompose $1/[x(x-1)^2]$ into partial fractions.

**中文题意**

将 $1/[x(x-1)^2]$ 分解成部分分式。

**Worked solution**

1. Set it equal to $A/x+B/(x-1)+C/(x-1)^2$. Clearing denominators gives $1=A(x-1)^2+Bx(x-1)+Cx$.
2. Substituting $x=0$ and $x=1$ gives $A=C=1$. Matching the $x^2$ coefficient gives $B=-1$. The decomposition is $1/x-1/(x-1)+1/(x-1)^2$.

**中文解析**

设 $A/x+B/(x-1)+C/(x-1)^2$，通分得 $1=A(x-1)^2+Bx(x-1)+Cx$，比较系数解得 $A=1,B=-1,C=1$。

#### 04-53 · p420，例1②

**所属单元　§4.4 有理函数的积分** · 课件原页　[p420](slides/p-420.webp)

**English prompt**

Decompose $(x-2)/[(x+1)(x^2+2)]$ into partial fractions.

**中文题意**

将 $(x-2)/[(x+1)(x^2+2)]$ 分解成部分分式。

**Worked solution**

1. Use $A/(x+1)+(Bx+C)/(x^2+2)$ and clear denominators. At $x=-1$ get $-3=3A$, hence $A=-1$.
2. Compare the $x^2$ and $x$ coefficients to get $B=1$ and $C=0$. The result is $-1/(x+1)+x/(x^2+2)$.

**中文解析**

设 $A/(x+1)+(Bx+C)/(x^2+2)$，解得 $A=-1,B=1,C=0$，即 $-1/(x+1)+x/(x^2+2)$。

#### 04-54 · p421，例1③与p423，例2

**所属单元　§4.4 有理函数的积分** · 课件原页　[p421](slides/p-421.webp) · [p423](slides/p-423.webp)

**English prompt**

Decompose and integrate $1/[(1+2x)(1+x^2)]$.

**中文题意**

将 $1/[(1+2x)(1+x^2)]$ 分解成部分分式，再求其不定积分。

**Worked solution**

1. Set $1=A(1+x^2)+(Bx+C)(1+2x)$. At $x=-1/2$ obtain $A=4/5$. Then $A+C=1$ gives $C=1/5$, and $A+2B=0$ gives $B=-2/5$.
2. Integrate $4/[5(1+2x)]+(-2x+1)/[5(1+x^2)]$ to get $\frac25\ln|1+2x|-\frac15\ln(1+x^2)+\frac15\arctan x+C$.

**中文解析**

分解为 $4/[5(1+2x)]+(-2x+1)/[5(1+x^2)]$。

积分得 $\frac25\ln|1+2x|-\frac15\ln(1+x^2)+\frac15\arctan x+C$。

#### 04-55 · p424，例3

**所属单元　§4.4 有理函数的积分** · 课件原页　[p424](slides/p-424.webp)

**English prompt**

Evaluate $\int(x-2)/(x^2+2x+3)\,dx$.

**中文题意**

计算 $\int(x-2)/(x^2+2x+3)\,dx$。

**Worked solution**

1. Split $x-2=(2x+2)/2-3$. The first portion integrates to $\frac12\ln(x^2+2x+3)$.
2. Complete the square $(x+1)^2+2$ in the other portion. Its integral is $-(3/\sqrt2)\arctan((x+1)/\sqrt2)$. Add the parts and $C$.

**中文解析**

分子写成 $\frac12(2x+2)-3$，第一项凑对数，第二项配方，结果 $\frac12\ln(x^2+2x+3)-\frac3{\sqrt2}\arctan((x+1)/\sqrt2)+C$。

#### 04-56 · p426，例4

**所属单元　§4.4 有理函数的积分** · 课件原页　[p426](slides/p-426.webp)

**English prompt**

Evaluate $\int(1+\sin x)/[\sin x(1+\cos x)]\,dx$.

**中文题意**

计算 $\int(1+\sin x)/[\sin x(1+\cos x)]\,dx$。

**Worked solution**

1. With $t=\tan(x/2)$, substitute $\sin x=2t/(1+t^2)$, $1+\cos x=2/(1+t^2)$ and $dx=2dt/(1+t^2)$.
2. Cancellation leaves $(t+1)^2/(2t)\,dt=(t+2+t^{-1})dt/2$. Integrate to obtain $t^2/4+t+\frac12\ln|t|+C$ and substitute back.

**中文解析**

万能代换后化成 $\frac12\int(t+2+1/t)dt$，得到 $t^2/4+t+\frac12\ln|t|+C$，回代 $t=\tan(x/2)$。

换元只在不跨越其奇点的区间使用。

#### 04-57 · p427，例5

**所属单元　§4.4 有理函数的积分** · 课件原页　[p427](slides/p-427.webp)

**English prompt**

Evaluate $\int dx/(a^2\sin^2x+b^2\cos^2x)$ for $ab\ne0$.

**中文题意**

设 $ab\ne0$，计算 $\int dx/(a^2\sin^2x+b^2\cos^2x)$。

**Worked solution**

1. On an interval with $\cos x\ne0$, divide by $\cos^2x$ and let $t=\tan x$, $dt=\sec^2x\,dx$. This gives $\int dt/(a^2t^2+b^2)$.
2. Rescale with $u=at/b$ to obtain $\arctan((a/b)\tan x)/(ab)+C$. Across a tangent pole, choose the inverse tangent branch or constant to keep the primitive continuous.

**中文解析**

分子分母除 $\cos^2x$，令 $t=\tan x$，变成 $\int dt/(a^2t^2+b^2)$，结果 $\frac1{ab}\arctan((a/b)\tan x)+C$（$ab\ne0$，分段理解）。

#### 04-58 · p428，例6

**所属单元　§4.4 有理函数的积分** · 课件原页　[p428](slides/p-428.webp)

**English prompt**

Evaluate $\int(\cos^3x-2\cos x)/(1+\sin^2x+\sin^4x)\,dx$.

**中文题意**

计算 $\int(\cos^3x-2\cos x)/(1+\sin^2x+\sin^4x)\,dx$。

**Worked solution**

1. Set $t=\sin x$ and use $\cos^2x-2=-1-\sin^2x$. The integral becomes $-\int(1+t^2)/(1+t^2+t^4)\,dt$.
2. For $t\ne0$ take $z=(1/t-t)/\sqrt3$. Then $z'=-(1+t^2)/(\sqrt3t^2)$ and $1+z^2=(1+t^2+t^4)/(3t^2)$, so the integrand is $(1/\sqrt3)dz/(1+z^2)$.
3. The answer is $\arctan[\cos^2x/(\sqrt3\sin x)]/\sqrt3+C$ locally. Adjust the branch across zeros of sine because the original integrand is continuous there.

**中文解析**

令 $t=\sin x$，$\cos^3x-2\cos x=-(1+\sin^2x)\cos x$，得到 $-\int(1+t^2)/(1+t^2+t^4)dt$。

再识别 $u=(1/t-t)/\sqrt3$，可写成 $\frac1{\sqrt3}\arctan[\cos^2x/(\sqrt3\sin x)]+C$。

这一表达式在 $\sin x=0$ 处要按原被积函数连续性选择分支和常数，不能凭新公式制造原式不存在的奇点。

#### 04-59 · p429，例7

**所属单元　§4.4 有理函数的积分** · 课件原页　[p429](slides/p-429.webp)

**English prompt**

Evaluate $\int dx/[(2+\cos x)\sin x]$.

**中文题意**

计算 $\int dx/[(2+\cos x)\sin x]$。

**Worked solution**

1. Put $u=\cos x$, $du=-\sin x\,dx$. Then $dx/\sin x=-du/(1-u^2)$, yielding $\int du/[(u+2)(u-1)(u+1)]$.
2. Evaluate the partial fraction coefficients at $u=-2,1,-1$ to obtain $1/3,1/6,-1/2$.
3. Integrate to obtain $\frac13\ln(2+\cos x)+\frac16\ln|1-\cos x|-\frac12\ln|1+\cos x|+C$.

**中文解析**

令 $u=\cos x$，得到 $\int du/[(u+2)(u^2-1)]$，分解系数为 $1/3,1/6,-1/2$，故答案 $\frac13\ln(2+\cos x)+\frac16\ln|1-\cos x|-\frac12\ln|1+\cos x|+C$。

#### 04-60 · p431，例8

**所属单元　§4.4 有理函数的积分** · 课件原页　[p431](slides/p-431.webp)

**English prompt**

Evaluate $\int dx/(1+\sqrt[3]{x+2})$.

**中文题意**

计算 $\int dx/(1+\sqrt[3]{x+2})$。

**Worked solution**

1. Set $t=\sqrt[3]{x+2}$, so $x=t^3-2$ and $dx=3t^2dt$.
2. Divide $t^2/(1+t)=t-1+1/(1+t)$. Integrate to get $\frac32t^2-3t+3\ln|1+t|+C$ and replace $t$ by the original cube root.

**中文解析**

$t=\sqrt[3]{x+2}$，$dx=3t^2dt$，长除 $t^2/(1+t)=t-1+1/(1+t)$。

得 $\frac32t^2-3t+3\ln|1+t|+C$ 后回代。

#### 04-61 · p432，例9

**所属单元　§4.4 有理函数的积分** · 课件原页　[p432](slides/p-432.webp)

**English prompt**

Evaluate $\int x^{-1}\sqrt{(1+x)/x}\,dx$ on intervals where it is real.

**中文题意**

在有实数定义的区间上计算 $\int x^{-1}\sqrt{(1+x)/x}\,dx$。

**Worked solution**

1. Let $t=\sqrt{1+1/x}$. Then $x=1/(t^2-1)$ and $dx=-2t\,dt/(t^2-1)^2$.
2. The transformed integrand is $-2t^2/(t^2-1)=-2-1/(t-1)+1/(t+1)$. Integrate to obtain $-2t-\ln|(t-1)/(t+1)|+C$, then substitute back on $x>0$ or $x<-1$.

**中文解析**

令 $t=\sqrt{(1+x)/x}$，则 $x=1/(t^2-1)$。

代入化为 $-2t^2/(t^2-1)dt$，积分 $-2t-\ln|(t-1)/(t+1)|+C$。

$t\ge0$，原式在 $x>0$ 或 $x\le-1$ 有实定义，区间端点另行理解。

#### 04-62 · p433，例10

**所属单元　§4.4 有理函数的积分** · 课件原页　[p433](slides/p-433.webp)

**English prompt**

Evaluate $\int dx/(\sqrt x+\sqrt[3]x)$ for $x>0$.

**中文题意**

设 $x>0$，计算 $\int dx/(\sqrt x+\sqrt[3]x)$。

**Worked solution**

1. Set $t=x^{1/6}$ so that $dx=6t^5\,dt$ and the denominator is $t^3+t^2$.
2. Divide $t^3/(1+t)=t^2-t+1-1/(1+t)$. Integrate with the factor $6$ to get $2t^3-3t^2+6t-6\ln(1+t)+C$.
3. Substitute $t=x^{1/6}$ to obtain $2\sqrt x-3\sqrt[3]x+6x^{1/6}-6\ln(1+x^{1/6})+C$.

**中文解析**

取 $t=x^{1/6}$，$dx=6t^5dt$，分母 $t^3+t^2$，变为 $6\int t^3/(1+t)dt$。

长除得 $2t^3-3t^2+6t-6\ln|1+t|+C$。

回代为 $2\sqrt x-3\sqrt[3]x+6x^{1/6}-6\ln(1+x^{1/6})+C$（$x>0$）。

<a id="section-05"></a>

## 第5章上 · 定积分与反常积分 / Definite and Improper Integrals

原课件 PDF p435–522

<a id="unit-5-1"></a>

### §5.1 定积分的概念 / The Concept of the Definite Integral

**课件范围　PDF p436–p448**

**知识点 / Key concepts**

**英文术语**　definite integral 定积分，partition 分割，Riemann sum 黎曼和，displacement 位移。

不定积分求一个原函数族；定积分求区间上的累积量，是一个数。把区间分成许多小段，在每段上以“函数值×小段长度”近似，再把它们相加，最后使最大小段长度趋于0：
$$\int_a^b f(x)\,dx=\lim_{\max\Delta x_i\to0}\sum_{i=1}^n f(\xi_i)\Delta x_i.$$
这里不是只要求分段数趋于无穷；还必须保证没有某一段始终很长。积分变量是哑变量，$\int_a^bf(x)dx=\int_a^bf(t)dt$。

**可积性。** 连续函数在闭区间可积；有界、仅有有限个第一类间断点的函数可积；有界单调函数可积。黎曼可积必有界，有界却不一定可积。有限个点的函数值改变不影响积分。

**几何含义。** $\int_a^bf$是带符号的面积，横轴上方为正、下方为负。总面积是$\int_a^b|f|$。速度积分为位移$\int vdt$，路程为$\int|v|dt$，必须区分。

**课件例题 / Worked examples**

#### 05-01 · p436—438 例1

**所属单元　§5.1 定积分的概念** · 课件原页　[p436](slides/p-436.webp) · [p437](slides/p-437.webp) · [p438](slides/p-438.webp)

**English prompt**

Derive a definite integral for the area under $y=f(x)\ge0$ from $x=a$ to $x=b$.

**中文题意**

对非负连续函数 $f$，用黎曼和推导 $[a,b]$ 上曲线下方的面积公式。

**Worked solution**

1. Partition $[a,b]$ into intervals of lengths $\Delta x_i$. In each use the rectangle of height $f(\xi_i)$, with $\xi_i$ in that interval.
2. The rectangle sum is $\sum f(\xi_i)\Delta x_i$. Let the mesh tend to zero to obtain $A=\int_a^b f(x)\,dx$.

**中文解析**

$f\ge0$时，分割$[a,b]$，小矩形面积近似$f(\xi_i)\Delta x_i$，总和极限就是$A=\int_a^bf$。

思路是“分割—近似—求和—取极限”，也是所有微元法的共同来源。

#### 05-02 · p439 例2

**所属单元　§5.1 定积分的概念** · 课件原页　[p439](slides/p-439.webp)

**English prompt**

Express the displacement of a particle with velocity $v(t)$ between times $a$ and $b$ as a definite integral.

**中文题意**

已知直线运动的速度 $v(t)$，用积分表示从 $a$ 到 $b$ 的位移。

**Worked solution**

1. On each short time interval approximate the displacement by $v(\xi_i)\Delta t_i$. Add the contributions and let the mesh go to zero.
2. The result is $s(b)-s(a)=\int_a^b v(t)\,dt$. If asked for total distance, accumulate speed instead, using $\int_a^b|v(t)|\,dt$.

**中文解析**

小时间段内$\Delta s_i\approx v(\xi_i)\Delta t_i$，故位移$s(b)-s(a)=\int_a^bv(t)dt$。

若速度可能变号，课件的运动量解释必须按位移理解，求路程另加绝对值。

#### 05-03 · p444 例3

**所属单元　§5.1 定积分的概念** · 课件原页　[p444](slides/p-444.webp)

**English prompt**

Prove that the Dirichlet function $f(x)=1$ for rational $x$ and $0$ otherwise is not Riemann integrable on $[a,b]$ with $a<b$.

**中文题意**

证明狄利克雷函数在非退化区间 $[a,b]$ 上不可黎曼积分。

**Worked solution**

1. Each subinterval of every partition contains both rational and irrational numbers. Choose rational tags to get sum $b-a$ for every partition.
2. Choose irrational tags to get sum $0$ for the same partitions. Even as the mesh tends to zero these limits differ, violating independence of tags.

**中文解析**

在非退化区间上，有理点取1、无理点取0。

每段都能选有理点，使和等于$b-a$；

也能全选无理点，使和等于0。

极限不能与取点无关，故不可积。

它说明“有界”远不足以推出可积。

#### 05-04 · p446 例4

**所属单元　§5.1 定积分的概念** · 课件原页　[p446](slides/p-446.webp)

**English prompt**

Use the definition of a definite integral to evaluate $\int_0^a x^2\,dx$ for $a>0$.

**中文题意**

用定义算$\int_0^a x^2dx$（$a>0$）。

**Worked solution**

1. Divide into $n$ equal widths $a/n$ and use right endpoints $x_i=ia/n$.
2. The sum equals $(a^3/n^3)\sum_{i=1}^n i^2=a^3n(n+1)(2n+1)/(6n^3)$.
3. As $n\to\infty$, the last expression tends to $a^3/3$.

**中文解析**

等分，取右端点：

$$\sum_{i=1}^n\left(\frac{ia}{n}\right)^2\frac an
=\frac{a^3}{n^3}\frac{n(n+1)(2n+1)}6\longrightarrow\frac{a^3}3.$$

#### 05-05 · p447—448 例5

**所属单元　§5.1 定积分的概念** · 课件原页　[p447](slides/p-447.webp) · [p448](slides/p-448.webp)

**English prompt**

Use Riemann sums to find the limits of $\sum_{i=1}^n n/(n^2+i^2)$, $(1^p+\dots+n^p)/n^{p+1}$, and $\sum_{i=1}^n1/(n+i)$.

**中文题意**

把下列数列写成黎曼和并求极限。① $\sum_{i=1}^n n/(n^2+i^2)$。② $(1^p+\cdots+n^p)/n^{p+1}$。③ $\sum_{i=1}^n 1/(n+i)$。

**Worked solution**

1. (1) Divide by $n^2$ inside each term and factor out $1/n$. The sum tends to $\int_0^1(1+x^2)^{-1}dx=[\arctan x]_0^1=\pi/4$.
2. (2) For $p\ge0$, write the sum as $(1/n)\sum(i/n)^p$, which tends to $\int_0^1x^pdx=1/(p+1)$. If $-1<p<0$, decreasing $x^p$ gives $\int_{1/n}^1x^pdx\le (1/n)\sum(i/n)^p\le\int_0^1x^pdx$, so the same limit follows.
3. (3) Write $1/(n+i)=(1/n)/(1+i/n)$. The limit is $\int_0^1(1+x)^{-1}dx=\ln2$.

**中文解析**

关键是凑出$\frac1n\sum f(i/n)$。

1. $\sum_{i=1}^n\frac n{n^2+i^2}=\frac1n\sum\frac1{1+(i/n)^2}\to\int_0^1\frac{dx}{1+x^2}=\pi/4$。
2. $\frac{1^p+\cdots+n^p}{n^{p+1}}=\frac1n\sum(i/n)^p\to\int_0^1x^pdx=1/(p+1)$。用本节普通黎曼和的直接论证可取$p\ge0$；扩展到$-1<p<0$需要处理0端点的无界性，不能直接套连续函数版本。
3. $\sum_{i=1}^n\frac1{n+i}=\frac1n\sum\frac1{1+i/n}\to\int_0^1\frac{dx}{1+x}=\ln2$。

对扩展情形 $-1<p<0$，$x^p$ 在 $0$ 附近无界，但在每个小区间上递减。以左右矩形分别估计，可得 $\int_{1/n}^1x^p\,dx\le\frac1n\sum_{i=1}^n(i/n)^p\le\int_0^1x^p\,dx$。两边趋于同一个反常积分，仍得 $1/(p+1)$。

<a id="unit-5-2"></a>

### §5.2 定积分的性质 / Properties of Definite Integrals

**课件范围　PDF p449–p461**

**知识点 / Key concepts**

**英文术语**　linearity 线性，bounds 上下界，integral mean value theorem 积分中值定理。

|性质|公式或用法|
|---|---|
|反向|$\int_b^af=-\int_a^bf$，$\int_a^af=0$|
|线性|$\int(\alpha f+\beta g)=\alpha\int f+\beta\int g$|
|区间可加|$\int_a^bf=\int_a^cf+\int_c^bf$；即使$c$不在中间，带方向也成立|
|保序|$a<b$且$f\le g$，则$\int_a^bf\le\int_a^bg$|
|估值|$m\le f\le M\Rightarrow m(b-a)\le\int_a^bf\le M(b-a)$|
|绝对值|$\lvert \int_a^bf\rvert \le\int_a^b\lvert f\rvert $|
|积分中值定理|$f$连续时，存在$\xi\in[a,b]$使$\int_a^bf=f(\xi)(b-a)$|
|加权中值定理|$f$连续、$g$可积且不变号，则$\int fg=f(\xi)\int g$|

最后一个定理不能随意去掉权函数不变号的条件。证明题中，若积分等于某个端点的函数值，常先用积分中值定理得到另一点的相同函数值，再用罗尔定理。

**课件例题 / Worked examples**

#### 05-06 · p457 例1

**所属单元　§5.2 定积分的性质** · 课件原页　[p457](slides/p-457.webp)

**English prompt**

Let $f$ be nonnegative and continuous on $[a,b]$, $a<b$, and suppose $\int_a^b f(x)\,dx=0$. Prove that $f$ is identically zero.

**中文题意**

设 $a<b$，$f$ 在 $[a,b]$ 上连续且非负。若 $\int_a^b f(x)\,dx=0$，证明 $f$ 在该区间上恒等于零。

**Worked solution**

1. If $f(x_0)>0$, continuity gives an interval of positive length inside $[a,b]$ on which $f(x)\ge f(x_0)/2$. This works at endpoints using a one-sided interval.
2. Its integral is strictly positive and the rest is nonnegative, contradicting zero. Thus no such $x_0$ exists.

**中文解析**

若有$f(x_0)>0$，连续性保证附近一段$f\ge f(x_0)/2>0$；

这段的正面积使总积分大于0，矛盾。

非负与连续性都在证明中起作用。

#### 05-07 · p458 例2

**所属单元　§5.2 定积分的性质** · 课件原页　[p458](slides/p-458.webp)

**English prompt**

Compare $\int_0^1 e^x\,dx$ and $\int_0^1(1+x)\,dx$.

**中文题意**

比较$\int_0^1e^xdx$与$\int_0^1(1+x)dx$。

**Worked solution**

1. Let $g(x)=e^x-1-x$. Then $g(0)=0$ and $g'(x)=e^x-1>0$ for $x>0$.
2. The difference of the integrals is the integral of $g$, continuous and positive on $(0,1]$. Thus the exponential integral is larger.

**中文解析**

因$e^x\ge1+x$且在$x>0$严格大，前者严格大。

无需先算出两个积分。

#### 05-08 · p459 例3

**所属单元　§5.2 定积分的性质** · 课件原页　[p459](slides/p-459.webp)

**English prompt**

Estimate $\int_{-\pi/3}^{\pi/2}(1+\sin^2x)\,dx$ using bounds on the integrand.

**中文题意**

估计$\int_{-\pi/3}^{\pi/2}(1+\sin^2x)dx$。

**Worked solution**

1. Since $0\le\sin^2x\le1$, we have $1\le1+\sin^2x\le2$.
2. Integrate both bounds over the interval of length $5\pi/6$. This gives lower bound $5\pi/6$ and upper bound $5\pi/3$.

**中文解析**

区间长$5\pi/6$，被积函数在1与2之间，故积分在$5\pi/6$与$5\pi/3$之间。

积分估值要同时乘区间长度。

#### 05-09 · p460 例4

**所属单元　§5.2 定积分的性质** · 课件原页　[p460](slides/p-460.webp)

**English prompt**

Prove $1\le\int_0^{\pi/2}(\sin x/x)\,dx\le\pi/2$.

**中文题意**

证明 $1\le\int_0^{\pi/2}(\sin x/x)\,dx\le\pi/2$。

**Worked solution**

1. On $[0,\pi/2]$, $\sin x$ is concave down, so it lies above the chord $2x/\pi$. Also $\sin x\le x$ as the derivative $\cos x\le1$.
2. Divide by $x>0$ and extend to zero by the limit $1$. Integrating $2/\pi\le\sin x/x\le1$ gives the required bounds.

**中文解析**

在此区间$2/\pi\le\sin x/x\le1$，0处作连续延拓，积分即得。

下界的函数不等式来自正弦曲线在弦之上。

#### 05-10 · p461 例5

**所属单元　§5.2 定积分的性质** · 课件原页　[p461](slides/p-461.webp)

**English prompt**

Suppose $f$ is continuous on $[0,1]$, differentiable on $(0,1)$, and $f(1)=2\int_0^{1/2}xf(x)\,dx$. Prove $f'(\eta)=-f(\eta)/\eta$ for some $\eta\in(0,1)$.

**中文题意**

设 $f$ 在 $[0,1]$ 上连续、在 $(0,1)$ 内可导，且 $f(1)=2\int_0^{1/2}xf(x)\,dx$。证明存在 $\eta\in(0,1)$ 使 $f'(\eta)=-f(\eta)/\eta$。

**Worked solution**

1. Put $F(x)=xf(x)$. By the integral mean value theorem, $2\int_0^{1/2}F(x)\,dx=F(\xi)$ for a $\xi\in[0,1/2]$. The hypothesis makes this $F(1)$.
2. Rolle's theorem on $[\xi,1]$ gives $0=F'(\eta)=f(\eta)+\eta f'(\eta)$. Since $\eta>0$, divide by $\eta$.

**中文解析**

令$F(x)=xf(x)$。

积分中值定理给出$\xi\in[0,1/2]$，使$2\int_0^{1/2}F=F(\xi)$，而$F(1)=f(1)$，故$F(\xi)=F(1)$。

在$[\xi,1]$用罗尔得$F'(\eta)=f(\eta)+\eta f'(\eta)=0$；

$\eta>0$，可除以$\eta$。

<a id="unit-5-3"></a>

### §5.3 微积分基本定理 / Fundamental Theorem of Calculus

**课件范围　PDF p462–p480**

**知识点 / Key concepts**

**英文术语**　fundamental theorem of calculus 微积分基本定理，upper/lower limit 上/下限。

若$f$连续，$\Phi(x)=\int_a^xf(t)dt$满足$\Phi'=f$。它解决了“连续函数一定有原函数”的存在性问题，即使原函数写不成初等函数也成立。

必须熟记：
$$\frac d{dx}\int_{u(x)}^{v(x)}f(t)dt=f(v(x))v'(x)-f(u(x))u'(x).$$
先代入端点，再乘端点导数。若被积函数还显含$x$，这条简单公式不能直接照搬。

若$F'=f$且$F$是整个积分区间上的同一个原函数，
$$\int_a^bf(x)dx=F(b)-F(a).$$
不能用在区间内部发生跳跃的“原函数表达式”跨过跳点相减；也不能把内部无界的反常积分当普通定积分。

**课件例题 / Worked examples**

#### 05-11 · p467 例1

**所属单元　§5.3 微积分基本定理** · 课件原页　[p467](slides/p-467.webp)

**English prompt**

Evaluate $\lim_{x\to0}\frac{\int_0^x(e^{t^2}-1)\,dt}{\int_0^x(1-\cos t)\,dt}$.

**中文题意**

求 $\lim_{x\to0}\frac{\int_0^x(e^{t^2}-1)\,dt}{\int_0^x(1-\cos t)\,dt}$。

**Worked solution**

1. Both integrals vanish at zero. By the fundamental theorem their derivatives are $e^{x^2}-1$ and $1-\cos x$.
2. L'Hôpital's rule reduces the limit to their ratio. Near zero the numerator is asymptotic to $x^2$ and denominator to $x^2/2$, giving $2$.

**中文解析**

$$\lim_{x\to0}\frac{\int_0^x(e^{t^2}-1)dt}{\int_0^x(1-\cos t)dt}
=\lim\frac{e^{x^2}-1}{1-\cos x}=\frac{x^2}{x^2/2}=2.$$
这里先用洛必达与变限求导，再做等价替换；不是分别把积分直接替换成端点值。

#### 05-12 · p467 例2

**所属单元　§5.3 微积分基本定理** · 课件原页　[p467](slides/p-467.webp)

**English prompt**

Evaluate $\lim_{x\to0}\frac{\int_{\cos x}^1 e^{-t^2}\,dt}{x^2}$.

**中文题意**

求 $\lim_{x\to0}\frac{\int_{\cos x}^1 e^{-t^2}\,dt}{x^2}$。

**Worked solution**

1. The form is $0/0$. Differentiate the numerator with respect to the lower endpoint to get $-e^{-\cos^2 x}(-\sin x)=e^{-\cos^2x}\sin x$.
2. Divide by the derivative $2x$ and use $\sin x/x\to1$, $\cos^2x\to1$. The result is $1/(2e)$.

**中文解析**

$$\lim_{x\to0}\frac{\int_{\cos x}^1e^{-t^2}dt}{x^2}
=\lim\frac{e^{-\cos^2x}\sin x}{2x}=\frac1{2e}.$$
下限求导有负号，下限$\cos x$自身导数又有负号，最后为正。

#### 05-13 · p467 例3

**所属单元　§5.3 微积分基本定理** · 课件原页　[p467](slides/p-467.webp)

**English prompt**

Differentiate $\int_{2x}^{\sin x}u^2e^{-u}\,du$ with respect to $x$.

**中文题意**

对 $\int_{2x}^{\sin x}u^2e^{-u}\,du$ 关于 $x$ 求导。

**Worked solution**

1. The upper contribution is $(\sin x)^2 e^{-\sin x}(\sin x)'$, and the lower one is $(2x)^2e^{-2x}(2x)'$.
2. Subtract to obtain $\sin^2x\,e^{-\sin x}\cos x-8x^2e^{-2x}$.

**中文解析**

$$\left(\int_{2x}^{\sin x}u^2e^{-u}du\right)'
=\sin^2x\,e^{-\sin x}\cos x-8x^2e^{-2x}.$$
特别注意原题下限是$2x$，不是$x^2$。

#### 05-14 · p468 例4

**所属单元　§5.3 微积分基本定理** · 课件原页　[p468](slides/p-468.webp)

**English prompt**

Determine $a,b,c$ with $c\ne0$ so that $\lim_{x\to0}\frac{ax-\sin x}{\int_b^x\ln(1+t^2)\,dt}=c$.

**中文题意**

确定$a,b,c$（其中$c\ne0$），使$\lim_{x\to0}(ax-\sin x)/\int_b^x\ln(1+t^2)dt=c\ne0$。

**Worked solution**

1. The numerator tends to zero, so for a nonzero finite limit the denominator must tend to zero. The integral $\int_b^0\ln(1+t^2)\,dt$ is zero only for $b=0$, since its integrand is positive off $0$.
2. With $b=0$, integrate $\ln(1+t^2)=t^2+O(t^4)$ to obtain $x^3/3+O(x^5)$. The numerator is $(a-1)x+x^3/6+O(x^5)$.
3. A finite limit forces $a=1$. The leading cubic terms then give $c=1/2$.

**中文解析**

分子趋0而比值非零，分母必须趋0。

$\ln(1+t^2)\ge0$仅在0为0，故$b=0$。

分母为三阶小量，分子$(a-1)x+x^3/6+o(x^3)$，于是$a=1$。

分母$\sim x^3/3$，所以$c=1/2$。

#### 05-15 · p468 例5

**所属单元　§5.3 微积分基本定理** · 课件原页　[p468](slides/p-468.webp)

**English prompt**

Evaluate $\lim_{x\to1}\frac{\int_1^x [\int_t^1 e^{-u^2}\,du]\,dt}{(x-1)^2}$.

**中文题意**

求 $\lim_{x\to1}\frac{\int_1^x[\int_t^1 e^{-u^2}\,du]\,dt}{(x-1)^2}$。

**Worked solution**

1. Both top and bottom vanish at $1$. Differentiating once by the fundamental theorem reduces the quotient to $\int_x^1e^{-u^2}du/[2(x-1)]$.
2. It is still $0/0$. Differentiate the lower limit with its minus sign, giving $-e^{-x^2}/2$. The answer is $-1/(2e)$.

**中文解析**

原题内层上限为1、下限为$t$：

$$\lim_{x\to1}\frac{\int_1^x\left[\int_t^1e^{-u^2}du\right]dt}{(x-1)^2}
=\lim\frac{\int_x^1e^{-u^2}du}{2(x-1)}=-\frac1{2e}.$$
内外积分方向不能看反。也可局部展开：内层$\sim-e^{-1}(t-1)$，外层$\sim-(x-1)^2/(2e)$。

第一次求导后仍为 $0/0$。再次求导时，内积分下限 $x$ 的贡献是 $-e^{-x^2}$，分母的导数是 $2$。最后代入 $x=1$，得 $-1/(2e)$。

#### 05-16 · p469 例6

**所属单元　§5.3 微积分基本定理** · 课件原页　[p469](slides/p-469.webp)

**English prompt**

Prove the integral Cauchy–Schwarz inequality for continuous $f$ and $g$ on $[a,b]$.

**中文题意**

证明积分形式的柯西–施瓦茨不等式 $(\int_a^b f^2)(\int_a^b g^2)\ge(\int_a^b fg)^2$，其中 $f,g$ 连续。

**Worked solution**

1. Write $A=\int_a^b f^2$, $B=\int_a^b fg$ and $C=\int_a^b g^2$. If $C=0$, then $g=0$ by nonnegativity and continuity and the inequality holds.
2. For $C>0$, $A-2\lambda B+\lambda^2 C=\int_a^b(f-\lambda g)^2\ge0$. Plug in $\lambda=B/C$ to get $AC\ge B^2$. Equality for $C>0$ means $f=(B/C)g$ everywhere.

**中文解析**

$$\left(\int_a^bf^2\right)\left(\int_a^bg^2\right)\ge\left(\int_a^bfg\right)^2.$$
对任意实数$\lambda$，$\int_a^b(f-\lambda g)^2\ge0$。若$\int g^2>0$，这是关于$\lambda$的非负二次式，判别式不大于0即结论；若$\int g^2=0$，连续性使$g\equiv0$，结论显然。等号对应两函数成比例（包括零函数情况）。

#### 05-17 · p472 例7

**所属单元　§5.3 微积分基本定理** · 课件原页　[p472](slides/p-472.webp)

**English prompt**

Evaluate $\int_{-1}^{\sqrt3}dx/(1+x^2)$.

**中文题意**

计算 $\int_{-1}^{\sqrt3}dx/(1+x^2)$。

**Worked solution**

1. The primitive $\arctan x$ is valid throughout the interval. Evaluate it at $\sqrt3$ and at $-1$.
2. The difference is $\pi/3-(-\pi/4)=7\pi/12$.

**中文解析**

$\int_{-1}^{\sqrt3}\frac{dx}{1+x^2}=\arctan\sqrt3-\arctan(-1)=7\pi/12$。

#### 05-18 · p472 例8

**所属单元　§5.3 微积分基本定理** · 课件原页　[p472](slides/p-472.webp)

**English prompt**

Evaluate $\int_{-2}^{-\sqrt2}dx/[x\sqrt{x^2-1}]$.

**中文题意**

计算 $\int_{-2}^{-\sqrt2}dx/[x\sqrt{x^2-1}]$。

**Worked solution**

1. For negative $x$, $\sqrt{x^2-1}=-x\sqrt{1-1/x^2}$. Set $t=1/x$, $dt=-dx/x^2$.
2. The limits become $-1/2$ and $-1/\sqrt2$. Integrate to get $\arcsin(-1/\sqrt2)-\arcsin(-1/2)=-\pi/12$.

**中文解析**

$\int_{-2}^{-\sqrt2}\frac{dx}{x\sqrt{x^2-1}}$。

因$x<0$，$\sqrt{x^2-1}=-x\sqrt{1-x^{-2}}$，被积式为$d(x^{-1})/\sqrt{1-x^{-2}}$，故结果$\arcsin(-1/\sqrt2)-\arcsin(-1/2)=-\pi/12$。

被积函数为负，结果为负是很有用的检查。

#### 05-19 · p473 例9

**所属单元　§5.3 微积分基本定理** · 课件原页　[p473](slides/p-473.webp)

**English prompt**

Let $f(x)=\cos x$ for $x<0$ and $e^x$ for $x\ge0$. Evaluate $\int_{-\pi/2}^1 f(x)\,dx$.

**中文题意**

设 $f(x)=\cos x$（$x<0$），$f(x)=e^x$（$x\ge0$）。计算 $\int_{-\pi/2}^1f(x)\,dx$。

**Worked solution**

1. Split at zero. The first integral is $[\sin x]_{-\pi/2}^0=1$. The second is $[e^x]_0^1=e-1$.
2. Add the two to get $e$.

**中文解析**

$f=\cos x$（$x<0$）、$e^x$（$x\ge0$），$\int_{-\pi/2}^1f=\int_{-\pi/2}^0\cos x+\int_0^1e^x=1+(e-1)=e$。

#### 05-20 · p473 例10

**所属单元　§5.3 微积分基本定理** · 课件原页　[p473](slides/p-473.webp)

**English prompt**

For $f(x)=2x$ on $[0,1]$ and $f(x)=5$ on $(1,2]$, evaluate $\int_0^2f(x)\,dx$.

**中文题意**

设 $f(x)=2x$（$0\le x\le1$），$f(x)=5$（$1<x\le2$）。计算 $\int_0^2 f(x)\,dx$。

**Worked solution**

1. Split where the formula changes. The first piece is $[x^2]_0^1=1$ and the second is $5(2-1)=5$.
2. The integral is $6$. The value assigned at the joint does not affect it.

**中文解析**

$f=2x$于$[0,1]$，$f=5$于$(1,2]$，$\int_0^2f=[x^2]_0^1+5(2-1)=6$。

分界点单点取值无影响。

#### 05-21 · p474—475 例11

**所属单元　§5.3 微积分基本定理** · 课件原页　[p474](slides/p-474.webp) · [p475](slides/p-475.webp)

**English prompt**

Evaluate $\int_{-1}^1 (1+x^2)/(1+x^4)\,dx$ and explain the issue with using one arctangent expression over the full interval.

**中文题意**

计算 $\int_{-1}^1(1+x^2)/(1+x^4)\,dx$，并说明使用含 $x-1/x$ 的反正切原函数直接代入两端会遇到什么问题。

**Worked solution**

1. The integrand is even, so take twice the integral from $0$ to $1$. For $x>0$ set $t=x-1/x$, $dt=(1+x^{-2})dx$.
2. Since $1+x^4=x^2(t^2+2)$, the new integral is $2\int_{-\infty}^0dt/(t^2+2)=2[\arctan(t/\sqrt2)/\sqrt2]_{-\infty}^0=\pi/\sqrt2$.
3. The substitution tends to opposite infinities on opposite sides of zero. Using its principal arctangent without a branch correction would produce a jump at zero and an invalid endpoint subtraction.

**中文解析**

$I=\int_{-1}^1\frac{1+x^2}{1+x^4}dx$。

偶性给$I=2\int_0^1$。

在$(0,1]$令$t=x-1/x$，有$dt=(1+x^{-2})dx$，$x^4+1=x^2(t^2+2)$，故

$$I=2\int_{-\infty}^0\frac{dt}{t^2+2}=\frac\pi{\sqrt2}.$$
不能对含$x-1/x$的反正切原函数直接代$x=-1,1$，因为该表达式在0两侧相差一个分支常数。课件专门用此题提醒原函数跨区间的陷阱。

#### 05-22 · p476 例12

**所属单元　§5.3 微积分基本定理** · 课件原页　[p476](slides/p-476.webp)

**English prompt**

Let $f(t)=t$ for $t<0$ and $f(t)=\cos t$ for $t\ge0$. Find $\int_0^xf(t)\,dt$ and $\int_{-1}^xf(t)\,dt$.

**中文题意**

令 $f(t)=t$（$t<0$），$f(t)=\cos t$（$t\ge0$）。分别求 $\int_0^x f(t)\,dt$ 和 $\int_{-1}^x f(t)\,dt$。

**Worked solution**

1. For $x<0$, the first is the oriented integral $[t^2/2]_0^x=x^2/2$. For $x\ge0$, it equals $\sin x$.
2. The second integral is the first plus $\int_{-1}^0t\,dt=-1/2$, so subtract $1/2$ from either branch.

**中文解析**

$f(t)=t$（$t<0$）、$\cos t$（$t\ge0$）。

$F(x)=\int_0^xf(t)dt$为$x^2/2$（$x<0$）、$\sin x$（$x\ge0$）。

而$\int_{-1}^xf=F(x)+\int_{-1}^0t\,dt=F(x)-1/2$。

负向积分不等于“负面积”一概而论，需同时看函数符号。

#### 05-23 · p477 例13

**所属单元　§5.3 微积分基本定理** · 课件原页　[p477](slides/p-477.webp)

**English prompt**

Find $\lim_{n\to\infty}\int_0^1 x^n/(1+x)\,dx$.

**中文题意**

计算 $\lim_{n\to\infty}\int_0^1 x^n/(1+x)\,dx$。

**Worked solution**

1. For $0\le x\le1$, use $0\le x^n/(1+x)\le x^n$. Integrate to get an upper bound $1/(n+1)$.
2. This tends to zero, so the desired limit is zero by squeezing.

**中文解析**

$0\le\int_0^1x^n/(1+x)dx\le\int_0^1x^ndx=1/(n+1)\to0$。

不必求复杂原函数。

#### 05-24 · p478 例14

**所属单元　§5.3 微积分基本定理** · 课件原页　[p478](slides/p-478.webp)

**English prompt**

Find $f$ if $f(x)=x^2-x\int_0^2 f(t)\,dt+2\int_0^1 f(t)\,dt$.

**中文题意**

若 $f(x)=x^2-x\int_0^2 f(t)\,dt+2\int_0^1 f(t)\,dt$，求 $f(x)$。

**Worked solution**

1. Set $A=\int_0^2 f$ and $B=\int_0^1 f$. They are constants, so $f(x)=x^2-Ax+2B$.
2. Integrating on $[0,2]$ gives $A=8/3-2A+4B$. On $[0,1]$ it gives $B=1/3-A/2+2B$.
3. Solving yields $A=4/3$ and $B=1/3$. Thus $f(x)=x^2-(4/3)x+2/3$.

**中文解析**

$f(x)=x^2-x\int_0^2f(t)dt+2\int_0^1f(t)dt$。

设两积分依次为$A,B$，则$f=x^2-Ax+2B$。

积分得到$3A-4B=8/3$、$A/2-B=1/3$，解$A=4/3,B=1/3$，所以$f=x^2-4x/3+2/3$。

看到“积分是常数”，先设字母，问题就化为线性方程组。

#### 05-25 · p479 例15

**所属单元　§5.3 微积分基本定理** · 课件原页　[p479](slides/p-479.webp)

**English prompt**

Given $\int_0^{x^3-1}f(t)\,dt=x$ near $x=2$, find $f(7)$.

**中文题意**

已知在 $x=2$ 附近有 $\int_0^{x^3-1}f(t)\,dt=x$，求 $f(7)$。

**Worked solution**

1. To reach the input $7$, solve $x^3-1=7$, giving $x=2$.
2. Differentiate the given relation to get $3x^2 f(x^3-1)=1$ where the fundamental theorem applies. At $2$, $12f(7)=1$, so $f(7)=1/12$.

**中文解析**

$\int_0^{x^3-1}f(t)dt=x$，求$f(7)$。

在关系成立且可求导的$x=2$附近，$3x^2f(x^3-1)=1$，故$f(7)=1/12$。

若把题式理解为对所有实数$x$、且$f$处处连续，则$x=0$处会矛盾；

本题求值只需$x=2$附近关系，不能额外宣称存在全实轴连续解。

#### 05-26 · p479 例16

**所属单元　§5.3 微积分基本定理** · 课件原页　[p479](slides/p-479.webp)

**English prompt**

Given $x=\int_0^t\sin u\,du$ and $y=\int_0^t\cos u\,du$, find $dy/dx$.

**中文题意**

已知 $x=\int_0^t\sin u\,du$，$y=\int_0^t\cos u\,du$，求 $dy/dx$。

**Worked solution**

1. The derivatives with respect to $t$ are $\sin t$ and $\cos t$.
2. For $\sin t\ne0$, divide $dy/dt$ by $dx/dt$ to get $\cot t$.

**中文解析**

$x=\int_0^t\sin udu,y=\int_0^t\cos udu$，$dy/dx=\cos t/\sin t=\cot t$，要求$\sin t\ne0$。

#### 05-27 · p480 例17

**所属单元　§5.3 微积分基本定理** · 课件原页　[p480](slides/p-480.webp)

**English prompt**

Find the tangent at the origin to $y=\int_0^x(t-1)(t-2)\,dt$.

**中文题意**

求 $y=\int_0^x(t-1)(t-2)\,dt$ 在原点的切线方程。

**Worked solution**

1. The zero-length integral gives $y(0)=0$. By the fundamental theorem $y'=(x-1)(x-2)$, so $y'(0)=2$.
2. The tangent passing through $(0,0)$ is $y=2x$.

**中文解析**

$y=\int_0^x(t-1)(t-2)dt$在原点切线：$y(0)=0,y'(0)=2$，故$y=2x$。

#### 05-28 · p480 例18

**所属单元　§5.3 微积分基本定理** · 课件原页　[p480](slides/p-480.webp)

**English prompt**

Find $dy/dx$ given $\int_0^ye^t\,dt+\int_0^x\cos t\,dt=0$.

**中文题意**

已知 $\int_0^y e^t\,dt+\int_0^x\cos t\,dt=0$，求 $dy/dx$。

**Worked solution**

1. Differentiate to get $e^y y'+\cos x=0$. Hence $y'=-e^{-y}\cos x$.
2. The original equation evaluates to $e^y-1+\sin x=0$. Substitute $e^y=1-\sin x>0$ to write $y'=\cos x/(\sin x-1)$.

**中文解析**

$\int_0^ye^tdt+\int_0^x\cos tdt=0$。

求导$e^yy'+\cos x=0$，故$y'=-e^{-y}\cos x=\cos x/(\sin x-1)$。

显式形式$y=\ln(1-\sin x)$仅在$1-\sin x>0$处成立。

<a id="unit-5-4"></a>

### §5.4 定积分的换元与分部积分 / Integration by Substitution and by Parts for Definite Integrals

**课件范围　PDF p481–p501**

**知识点 / Key concepts**

**英文术语**　change the limits of integration 改换积分上下限，even/odd function 偶/奇函数，boundary term 边界项。

换元$ x=\varphi(t)$时，$dx=\varphi'(t)dt$，上下限也都换成$t$的端点。新旧变量不能混用。所选换元应覆盖原区间并满足相应可微条件；例如用$x=\sin t$覆盖$[0,3]$根本不可能，用$x=1/t$跨过$x=0$也不合法。

分部积分：$\int_a^bu\,dv=[uv]_a^b-\int_a^bv\,du$。变限积分本身是一个可求导函数，适合取为$u$；多项式适合微分。

在 $[-a,a]$ 上，偶函数积分等于右半段的两倍，奇函数积分为零。在 $[a,b]$ 上，换元 $x=a+b-t$ 可以对照积分区间中点两侧。周期函数在任意长度恰为一周期的区间上，积分相同。使用这些化简前，先确认积分存在。

**课件例题 / Worked examples**

#### 05-29 · p485 例1

**所属单元　§5.4 定积分的换元与分部积分** · 课件原页　[p485](slides/p-485.webp)

**English prompt**

For $a>0$, evaluate $\int_0^a\sqrt{a^2-x^2}\,dx$ by substitution.

**中文题意**

设 $a>0$，用换元法计算 $\int_0^a\sqrt{a^2-x^2}\,dx$。

**Worked solution**

1. Set $x=a\sin t$ with $t$ from $0$ to $\pi/2$. Both $dx$ and the radical contribute a factor $a\cos t$.
2. The integral becomes $a^2\int_0^{\pi/2}(1+\cos2t)dt/2=\pi a^2/4$.

**中文解析**

$\int_0^a\sqrt{a^2-x^2}dx$，$a>0$。

令$x=a\sin t,t:0\to\pi/2$，积分为$a^2\int_0^{\pi/2}\cos^2tdt=\pi a^2/4$，也就是四分之一圆面积。

#### 05-30 · p486 例2

**所属单元　§5.4 定积分的换元与分部积分** · 课件原页　[p486](slides/p-486.webp)

**English prompt**

Evaluate $\int_0^4 (x+2)/\sqrt{2x+1}\,dx$.

**中文题意**

计算 $\int_0^4 (x+2)/\sqrt{2x+1}\,dx$。

**Worked solution**

1. Put $t=\sqrt{2x+1}$. Then $x=(t^2-1)/2$, $dx=t\,dt$, and the limits are $1,3$.
2. Cancel the denominator $t$ to get $\frac12\int_1^3(t^2+3)dt=\frac12[t^3/3+3t]_1^3=22/3$.

**中文解析**

$\int_0^4\frac{x+2}{\sqrt{2x+1}}dx$，令$t=\sqrt{2x+1}$，$x=(t^2-1)/2,dx=t\,dt,t:1\to3$，变成$\frac12\int_1^3(t^2+3)dt=22/3$。

#### 05-31 · p487 例3

**所属单元　§5.4 定积分的换元与分部积分** · 课件原页　[p487](slides/p-487.webp)

**English prompt**

Evaluate $\int_{-3}^{-2}dx/[x^2\sqrt{x^2-1}]$.

**中文题意**

计算 $\int_{-3}^{-2}dx/[x^2\sqrt{x^2-1}]$。

**Worked solution**

1. For $s=\sqrt{x^2-1}$, differentiate $s/x$ to get $(x^2/s-s)/x^2=1/(x^2s)$, valid also on the negative branch.
2. The definite integral is $s(-2)/(-2)-s(-3)/(-3)=-\sqrt3/2+2\sqrt2/3$. It is positive, as the integrand is positive.

**中文解析**

$\int_{-3}^{-2}\frac{dx}{x^2\sqrt{x^2-1}}$。

直接求导核对：

$$\left(\frac{\sqrt{x^2-1}}x\right)'=\frac1{x^2\sqrt{x^2-1}}.$$
因此原函数在正负两支都成立，代值得$-\sqrt3/2+2\sqrt2/3>0$。不要因$x<0$凭直觉多加一个负号。

#### 05-32 · p488 例4

**所属单元　§5.4 定积分的换元与分部积分** · 课件原页　[p488](slides/p-488.webp)

**English prompt**

Evaluate $\int_1^4 f(x-2)\,dx$ where $f(t)=1/(1+\cos t)$ on $[-1,0)$ and $f(t)=te^{-t^2}$ for $t\ge0$.

**中文题意**

设 $f(t)=1/(1+\cos t)$（$-1\le t<0$），$f(t)=te^{-t^2}$（$t\ge0$）。求 $\int_1^4 f(x-2)\,dx$。

**Worked solution**

1. Set $t=x-2$, so the limits become $-1,2$. Split at $0$.
2. On the first part use $1+\cos t=2\cos^2(t/2)$, giving primitive $\tan(t/2)$. On the second use $d(e^{-t^2})=-2te^{-t^2}dt$.
3. Evaluating yields $\tan(1/2)+(1-e^{-4})/2$.

**中文解析**

求$\int_1^4f(x-2)dx$，其中$f(t)=1/(1+\cos t)$（$-1\le t<0$）、$te^{-t^2}$（$t\ge0$）。

令$t=x-2$，区间变$[-1,2]$，在0拆开：

$$I=\left[\tan(t/2)\right]_{-1}^0+\left[-\tfrac12e^{-t^2}\right]_0^2=\tan\tfrac12+\tfrac12(1-e^{-4}).$$

#### 05-33 · p489—490 例5

**所属单元　§5.4 定积分的换元与分部积分** · 课件原页　[p489](slides/p-489.webp) · [p490](slides/p-490.webp)

**English prompt**

Prove that a $T$-periodic integrable function has the same integral over every interval of length $T$. When is its running integral also periodic?

**中文题意**

证明以 $T$ 为周期的可积函数在任一长度为 $T$ 的区间上积分相同。进一步判断什么条件下 $F(x)=\int_0^x f(t)\,dt$ 也以 $T$ 为周期。

**Worked solution**

1. Reduce $a$ modulo $T$ by periodicity to $a\in[0,T)$. Split at $T$, then substitute $x=t+T$ in the part from $T$ to $a+T$.
2. This gives $\int_a^T f+\int_0^a f=\int_0^T f$. For $F(x)=\int_0^x f$, the difference $F(x+T)-F(x)$ equals this one-period integral.
3. Therefore $F$ has period $T$ exactly when $\int_0^T f=0$.

**中文解析**

$f$以$T$为周期，证明$\int_a^{a+T}f=\int_0^Tf$。

可把区间拆开并用$x=t+T$移动，也可对$H(a)=\int_a^{a+T}f$求导：$H'=f(a+T)-f(a)=0$。

连续情形下，$F(x)=\int_0^xf$满足$F(x+T)-F(x)=\int_0^Tf$，因此$F$以$T$为周期当且仅当一周期积分为0。

#### 05-34 · p491 例6

**所属单元　§5.4 定积分的换元与分部积分** · 课件原页　[p491](slides/p-491.webp)

**English prompt**

Prove the symmetry rules for the integral of an odd or even integrable function on $[-a,a]$.

**中文题意**

证明奇函数及偶函数在对称区间 $[-a,a]$ 上的积分规则。

**Worked solution**

1. Substitute $x=-t$ in $\int_{-a}^0 f(x)\,dx$ to get $\int_0^a f(-t)\,dt$.
2. Adding the positive half yields $\int_0^a[f(t)+f(-t)]dt$. This is twice the half-integral for even $f$ and zero for odd $f$.

**中文解析**

用$x=-t$证明：偶函数$\int_{-a}^af=2\int_0^af$；

奇函数积分为0。

前提是积分确实存在，不能拿来“算”发散的反常积分。

#### 05-35 · p492 例7

**所属单元　§5.4 定积分的换元与分部积分** · 课件原页　[p492](slides/p-492.webp)

**English prompt**

Evaluate $\int_{-\pi/4}^{\pi/4}dx/(1-\sin x)$.

**中文题意**

计算 $\int_{-\pi/4}^{\pi/4}dx/(1-\sin x)$。

**Worked solution**

1. Let the integral be $I$. Replacing $x$ by $-x$ gives another expression with denominator $1+\sin x$.
2. Sum the integrands, obtaining $2/(1-\sin^2x)=2\sec^2x$. Thus $2I=[2\tan x]_{-\pi/4}^{\pi/4}=4$, so $I=2$.

**中文解析**

$I=\int_{-\pi/4}^{\pi/4}\frac{dx}{1-\sin x}$。

对称换元给另一表达$1/(1+\sin x)$，两式相加得$2I=\int2\sec^2x dx=4$，故$I=2$。

#### 05-36 · p493 例8

**所属单元　§5.4 定积分的换元与分部积分** · 课件原页　[p493](slides/p-493.webp)

**English prompt**

Evaluate $\int_{-\pi}^{\pi}[\sqrt{1+\cos2x}+|x|\sin x]\,dx$.

**中文题意**

计算 $\int_{-\pi}^{\pi}[\sqrt{1+\cos2x}+|x|\sin x]\,dx$。

**Worked solution**

1. The $|x|\sin x$ term is odd and integrates to zero. The other term equals $\sqrt2|\cos x|$ by the double-angle identity.
2. On $[0,\pi/2]$ the integral of $|\cos x|$ is $1$, and on $[\pi/2,\pi]$ it is $1$ again. Double for evenness to get $4\sqrt2$.

**中文解析**

$$\int_{-\pi}^{\pi}\bigl(\sqrt{1+\cos2x}+|x|\sin x\bigr)dx.$$
第二项为奇函数积分0，第一项$=\sqrt2|\cos x|$，于是$2\sqrt2\int_0^\pi|\cos x|dx=4\sqrt2$。一定保留绝对值：$\sqrt{\cos^2x}=|\cos x|$。

#### 05-37 · p494—495 例9及练习

**所属单元　§5.4 定积分的换元与分部积分** · 课件原页　[p494](slides/p-494.webp) · [p495](slides/p-495.webp)

**English prompt**

Establish the reflection identities on $[0,\pi/2]$ and $[0,\pi]$. Use the latter to evaluate $\int_0^\pi x\sin x/(1+\cos^2x)\,dx$.

**中文题意**

推导 $[0,\pi/2]$ 和 $[0,\pi]$ 上关于中点对称的换元恒等式，并计算 $\int_0^\pi x\sin x/(1+\cos^2x)\,dx$。

**Worked solution**

1. With $x=\pi/2-t$, the sine and cosine swap, so $\int_0^{\pi/2}F(\sin x,\cos x)dx=\int_0^{\pi/2}F(\cos x,\sin x)dx$.
2. For $g(\pi-x)=g(x)$, write $I=\int_0^\pi xg(x)dx$ and substitute $x=\pi-t$ to get $I=\int_0^\pi(\pi-t)g(t)dt$. Adding gives $I=(\pi/2)\int_0^\pi g$.
3. Take $g(x)=\sin x/(1+\cos^2x)$ and put $u=\cos x$. Then $\int_0^\pi g(x)dx=\int_{-1}^1du/(1+u^2)=\pi/2$, giving $\pi^2/4$.

**中文解析**

在$[0,\pi/2]$用$x=\pi/2-t$，得$\int F(\sin x,\cos x)=\int F(\cos x,\sin x)$。

在$[0,\pi]$用$x=\pi-t$，得

$$\int_0^\pi x f(\sin x)dx=\frac\pi2\int_0^\pi f(\sin x)dx.$$
课件练习$\int_0^\pi\frac{x\sin x}{1+\cos^2x}dx$中的非$x$部分也关于$\pi/2$对称，故积分$=\frac\pi2\int_0^\pi\frac{\sin x}{1+\cos^2x}dx=\pi^2/4$。原理是$I$与换元后的$I$相加，$x+(\pi-x)=\pi$。

#### 05-38 · p496 例10

**所属单元　§5.4 定积分的换元与分部积分** · 课件原页　[p496](slides/p-496.webp)

**English prompt**

Evaluate $\int_0^{\pi/2}\sin x/(\sin x+\cos x)\,dx$.

**中文题意**

计算 $\int_0^{\pi/2}\sin x/(\sin x+\cos x)\,dx$。

**Worked solution**

1. Reflect the variable about $\pi/4$. The new expression has numerator $\cos x$ and the same denominator.
2. Add both expressions to get $2I=\int_0^{\pi/2}1\,dx=\pi/2$. Hence $I=\pi/4$.

**中文解析**

$I=\int_0^{\pi/2}\frac{\sin x}{\sin x+\cos x}dx$。

对称后分子成$\cos x$，相加$2I=\pi/2$，故$I=\pi/4$。

#### 05-39 · p497 例11

**所属单元　§5.4 定积分的换元与分部积分** · 课件原页　[p497](slides/p-497.webp)

**English prompt**

Evaluate $\int_0^{\pi/4} x/(1+\cos2x)\,dx$.

**中文题意**

计算 $\int_0^{\pi/4} x/(1+\cos2x)\,dx$。

**Worked solution**

1. Replace the denominator by $2\cos^2x$. Use parts with $u=x$, $dv=\sec^2x\,dx/2$ and $v=\tan x/2$.
2. This gives $\frac12[x\tan x]_0^{\pi/4}-\frac12[-\ln(\cos x)]_0^{\pi/4}=\pi/8-\ln2/4$.

**中文解析**

$I=\int_0^{\pi/4}\frac{x}{1+\cos2x}dx=\frac12\int x\sec^2x dx$，分部得

$$I=\frac12[x\tan x]_0^{\pi/4}-\frac12\int_0^{\pi/4}\tan xdx=\frac\pi8-\frac{\ln2}4.$$

#### 05-40 · p498 例12

**所属单元　§5.4 定积分的换元与分部积分** · 课件原页　[p498](slides/p-498.webp)

**English prompt**

Evaluate $\int_0^1 x[\int_1^{x^2}(\sin t/t)\,dt]\,dx$.

**中文题意**

计算 $\int_0^1 x[\int_1^{x^2}(\sin t/t)\,dt]\,dx$。

**Worked solution**

1. Extend $\sin t/t$ continuously at zero. Set $u=\int_1^{x^2}(\sin t/t)dt$ and $dv=x\,dx$. Then $v=x^2/2$ and $du=2x\sin(x^2)/x^2\,dx$.
2. The boundary product is zero at $x=1$ because $u=0$, and at $x=0$ because $v=0$ and $u$ is finite.
3. The remaining integral is $-\int_0^1x\sin(x^2)\,dx=[\cos(x^2)/2]_0^1=(\cos1-1)/2$.

**中文解析**

$$I=\int_0^1x\left(\int_1^{x^2}\frac{\sin t}{t}dt\right)dx.$$
内层在0处可连续延拓。取$u$为内层，$dv=x dx$；边界项为0，$u'=2x\sin(x^2)/x^2$，故$I=-\int_0^1x\sin x^2dx=(\cos1-1)/2$。

#### 05-41 · p499 例13

**所属单元　§5.4 定积分的换元与分部积分** · 课件原页　[p499](slides/p-499.webp)

**English prompt**

Given $f(0)=1$, $f(2)=3$ and $f'(2)=5$, find $\int_0^1 x f''(2x)\,dx$.

**中文题意**

已知 $f(0)=1$、$f(2)=3$、$f'(2)=5$，求 $\int_0^1 x f''(2x)\,dx$。

**Worked solution**

1. Choose $u=x$, $dv=f''(2x)\,dx$, so $v=f'(2x)/2$. The boundary term is $f'(2)/2=5/2$.
2. The integral to subtract is $\frac12\int_0^1 f'(2x)\,dx=\frac14[f(2)-f(0)]=1/2$. Thus the result is $2$.

**中文解析**

已知$f(0)=1,f(2)=3,f'(2)=5$，求$\int_0^1xf''(2x)dx$。

因$d[f'(2x)]=2f''(2x)dx$，

$$I=\tfrac12[xf'(2x)]_0^1-\tfrac12\int_0^1f'(2x)dx=\tfrac52-\tfrac14(f(2)-f(0))=2.$$
链式因子2必须处理两次。

#### 05-42 · p500—501 例14

**所属单元　§5.4 定积分的换元与分部积分** · 课件原页　[p500](slides/p-500.webp) · [p501](slides/p-501.webp)

**English prompt**

Derive Wallis's reduction formula for $I_n=\int_0^{\pi/2}\sin^n x\,dx$.

**中文题意**

推导华里士递推公式，其中 $I_n=\int_0^{\pi/2}\sin^n x\,dx$。

**Worked solution**

1. For $n\ge2$, use $u=\sin^{n-1}x$, $dv=\sin x\,dx$, $v=-\cos x$. The endpoint terms vanish and $I_n=(n-1)\int_0^{\pi/2}\sin^{n-2}x\cos^2x\,dx$.
2. Replace $\cos^2x$ by $1-\sin^2x$ and solve for $I_n=(n-1)I_{n-2}/n$.
3. Repeated substitution ends at $I_0=\pi/2$ for even $n$ and $I_1=1$ for odd $n$, giving the double-factorial formula. By reflection the same holds for $\cos^n x$.

**中文解析**

$I_n=\int_0^{\pi/2}\sin^nx dx$，对一份$\sin xdx$分部：$I_n=(n-1)(I_{n-2}-I_n)$，故$I_n=(n-1)I_{n-2}/n$。

初值$I_0=\pi/2,I_1=1$，于是

$$I_n=\begin{cases}\dfrac{(n-1)!!}{n!!}\dfrac\pi2,&n\text{为偶数},\\[2pt]\dfrac{(n-1)!!}{n!!},&n\text{为奇数}.\end{cases}$$
同区间余弦$n$次幂积分相同。双阶乘隔一个乘：$6!!=6\cdot4\cdot2$，不是$6!$。

<a id="unit-5-5"></a>

### §5.5 反常积分 / Improper Integrals

**课件范围　PDF p502–p522**

**知识点 / Key concepts**

**英文术语**　improper integral 反常积分，singular endpoint 奇异端点，principal value 主值。

**无限区间：** $\int_a^\infty f=\lim_{R\to\infty}\int_a^Rf$。$\int_{-\infty}^{\infty}f$必须在固定$c$处拆成两项，两个极限都有限才收敛。只让左右端点对称趋向无穷得到的是柯西主值，不能代替普通反常积分。

**无界函数：** 若$b$为瑕点，$\int_a^bf=\lim_{t\to b^-}\int_a^tf$；若$c$是内部瑕点，左右必须独立收敛。有几个瑕点就分别处理几个。

两条最重要的门槛：
$$\int_A^\infty x^{-p}dx\text{收敛}\iff p>1\quad(A>0),$$
$$\int_0^A x^{-q}dx\text{收敛}\iff q<1.$$
无穷远要求衰减足够快，有限瑕点要求爆炸不太快。相同指数，条件方向相反。非负函数可用比较判别；“被积函数趋0”不是充分条件，$1/x$就是反例。

**课件例题 / Worked examples**

#### 05-43 · p504 例1

**所属单元　§5.5 反常积分** · 课件原页　[p504](slides/p-504.webp)

**English prompt**

Evaluate the improper integral $\int_{1/2}^\infty x^{-2}\,dx$.

**中文题意**

计算 $\int_{1/2}^\infty x^{-2}\,dx$。

**Worked solution**

1. Truncate at $R>1/2$. The finite integral is $[-1/x]_{1/2}^R=2-1/R$.
2. Let $R\to\infty$ to obtain $2$.

**中文解析**

$\int_{1/2}^\infty x^{-2}dx=\lim_R[-1/x]_{1/2}^R=2$。

#### 05-44 · p507 例2

**所属单元　§5.5 反常积分** · 课件原页　[p507](slides/p-507.webp)

**English prompt**

Determine whether $\int_{-\infty}^{\infty} x\,dx$ converges.

**中文题意**

判断 $\int_{-\infty}^{\infty}x\,dx$ 是否收敛，并区分通常积分与对称主值。

**Worked solution**

1. Split at zero. The integral over $[0,R]$ is $R^2/2\to+\infty$. The integral over $[-S,0]$ is $-S^2/2\to-\infty$.
2. The two separate finite limits required for convergence do not exist. The symmetric principal value happens to be zero.

**中文解析**

$\int_{-\infty}^{\infty}x dx$发散。

正半轴积分趋$+\infty$，负半轴趋$-\infty$；

$\int_{-R}^Rx dx=0$只说明对称主值为0。

#### 05-45 · p508 例3

**所属单元　§5.5 反常积分** · 课件原页　[p508](slides/p-508.webp)

**English prompt**

Evaluate $\int_{2/\pi}^\infty \sin(1/x)x^{-2}\,dx$.

**中文题意**

计算 $\int_{2/\pi}^\infty \sin(1/x)x^{-2}\,dx$。

**Worked solution**

1. Truncate at $R$ and set $t=1/x$, with $dt=-dx/x^2$. Reverse the transformed limits to get $\int_{1/R}^{\pi/2}\sin t\,dt=\cos(1/R)$.
2. Taking $R\to\infty$ gives $1$.

**中文解析**

$\int_{2/\pi}^{\infty}\frac{\sin(1/x)}{x^2}dx$，令$t=1/x$，上下限$\pi/2\to0$且$dt=-dx/x^2$，得$\int_0^{\pi/2}\sin tdt=1$。

#### 05-46 · p508 例4

**所属单元　§5.5 反常积分** · 课件原页　[p508](slides/p-508.webp)

**English prompt**

Evaluate $\int_0^\infty x/(1+x)^3\,dx$.

**中文题意**

计算 $\int_0^\infty x/(1+x)^3\,dx$。

**Worked solution**

1. Split $x=(1+x)-1$ to get $(1+x)^{-2}-(1+x)^{-3}$. The primitive is $-1/(1+x)+1/[2(1+x)^2]$.
2. It tends to zero at infinity and equals $-1/2$ at zero, giving integral $1/2$.

**中文解析**

$\int_0^\infty x/(1+x)^3dx$。

写$x=(1+x)-1$，原函数$-1/(1+x)+1/[2(1+x)^2]$，代极限得$1/2$。

#### 05-47 · p509 例5

**所属单元　§5.5 反常积分** · 课件原页　[p509](slides/p-509.webp)

**English prompt**

For $a>0$, determine when $\int_a^\infty x^{-p}\,dx$ converges and find its value when finite.

**中文题意**

设 $a>0$，判断 $\int_a^\infty x^{-p}\,dx$ 在什么条件下收敛，并求收敛时的值。

**Worked solution**

1. For $p\ne1$, use $[x^{1-p}/(1-p)]_a^R$. The upper term tends to zero exactly for $p>1$, yielding $a^{1-p}/(p-1)$. For $p<1$ it grows without bound.
2. For $p=1$ the truncated integral is $\ln R-\ln a\to+\infty$.

**中文解析**

$\int_a^\infty x^{-p}dx$：$p\ne1$时原函数$x^{1-p}/(1-p)$，仅$p>1$收敛，值$a^{1-p}/(p-1)$；

$p=1$为对数发散。

#### 05-48 · p510 例6及思考

**所属单元　§5.5 反常积分** · 课件原页　[p510](slides/p-510.webp)

**English prompt**

Determine the integrals of $1/(1+x^2)$ and $x/(1+x^2)$ over $(-\infty,\infty)$.

**中文题意**

分别判断 $1/(1+x^2)$ 与 $x/(1+x^2)$ 在 $(-\infty,\infty)$ 上的反常积分是否收敛，收敛时求值。

**Worked solution**

1. Split both at zero. The first primitive is $\arctan x$, and each half gives $\pi/2$. Its total is $\pi$.
2. The second primitive is $\frac12\ln(1+x^2)$. From zero to $+\infty$ the integral diverges to $+\infty$, and the negative half diverges to $-\infty$. Its ordinary integral diverges, though the symmetric principal value is zero.

**中文解析**

$\int_{-\infty}^{\infty}dx/(1+x^2)=\pi$，两边各$\pi/2$。

但$\int_{-\infty}^{\infty}x/(1+x^2)dx$两边对数发散，奇性只给主值0。

#### 05-49 · p511 例7

**所属单元　§5.5 反常积分** · 课件原页　[p511](slides/p-511.webp)

**English prompt**

Solve $\lim_{x\to\infty}[(x-a)/(x+a)]^x=4\int_a^\infty x^2e^{-2x}\,dx$ for real $a$.

**中文题意**

求满足 $\lim_{x\to\infty}[(x-a)/(x+a)]^x=4\int_a^\infty x^2e^{-2x}\,dx$ 的实数 $a$。

**Worked solution**

1. For large $x$, the log of the left side is $x\ln(1-2a/(x+a))\to-2a$. Exponentiating gives $e^{-2a}$.
2. Integrate by parts twice to get primitive $-e^{-2x}(x^2/2+x/2+1/4)$. It vanishes at infinity, giving right side $(2a^2+2a+1)e^{-2a}$.
3. Cancel the positive exponential and solve $2a(a+1)=0$. Both $a=0$ and $a=-1$ satisfy the equation.

**中文解析**

解

$$\lim_{x\to\infty}\left(\frac{x-a}{x+a}\right)^x=4\int_a^\infty x^2e^{-2x}dx.$$
左边取对数得$e^{-2a}$；右边分部两次得$(2a^2+2a+1)e^{-2a}$。约去正数，$2a(a+1)=0$，所以$a=0$或$-1$。积分下限允许为负，不能无故舍掉$-1$。

#### 05-50 · p512 例8

**所属单元　§5.5 反常积分** · 课件原页　[p512](slides/p-512.webp)

**English prompt**

Evaluate $\int_0^1dx/\sqrt x$.

**中文题意**

计算 $\int_0^1dx/\sqrt x$。

**Worked solution**

1. Replace the singular endpoint by $\varepsilon>0$. The integral is $[2\sqrt x]_\varepsilon^1=2-2\sqrt\varepsilon$.
2. The one-sided limit at $\varepsilon=0$ is $2$, so the integral converges.

**中文解析**

$\int_0^1x^{-1/2}dx=\lim_{\varepsilon\downarrow0}[2\sqrt x]_\varepsilon^1=2$。

函数无界但仍可反常可积。

#### 05-51 · p516 例9

**所属单元　§5.5 反常积分** · 课件原页　[p516](slides/p-516.webp)

**English prompt**

For $a>0$, evaluate $\int_0^a dx/\sqrt{a^2-x^2}$.

**中文题意**

设 $a>0$，计算反常积分 $\int_0^a dx/\sqrt{a^2-x^2}$。

**Worked solution**

1. Truncate the upper endpoint at $b<a$. The integral equals $[\arcsin(x/a)]_0^b=\arcsin(b/a)$.
2. Let $b\uparrow a$ to get $\pi/2$.

**中文解析**

$a>0$时$\int_0^a dx/\sqrt{a^2-x^2}=\lim_{b\uparrow a}\arcsin(b/a)=\pi/2$。

#### 05-52 · p517 例10

**所属单元　§5.5 反常积分** · 课件原页　[p517](slides/p-517.webp)

**English prompt**

For $a<b$, determine when $\int_a^b (x-a)^{-q}\,dx$ converges and evaluate it when finite.

**中文题意**

设 $a<b$，判断 $\int_a^b(x-a)^{-q}\,dx$ 在什么条件下收敛，并求收敛时的值。

**Worked solution**

1. Set $u=x-a$ and truncate at $u=\varepsilon>0$. For $q\ne1$ the expression is $((b-a)^{1-q}-\varepsilon^{1-q})/(1-q)$.
2. If $q<1$ it tends to $(b-a)^{1-q}/(1-q)$. If $q>1$ it diverges. For $q=1$ the logarithm $\ln(b-a)-\ln\varepsilon$ diverges as well.

**中文解析**

$\int_a^b(x-a)^{-q}dx$仅$q<1$收敛，值$(b-a)^{1-q}/(1-q)$；

$q\ge1$发散。

#### 05-53 · p518 例11

**所属单元　§5.5 反常积分** · 课件原页　[p518](slides/p-518.webp)

**English prompt**

Evaluate $\int_0^2 dx/(x-1)^{2/3}$. Compare with $\int_{-1}^1dx/x^2$.

**中文题意**

计算 $\int_0^2 dx/(x-1)^{2/3}$，并判断 $\int_{-1}^1 dx/x^2$ 是否收敛。

**Worked solution**

1. In the first integral split at $1$. On each side use distance $u=|x-1|$ to get $\int_0^1u^{-2/3}du=[3u^{1/3}]_0^1=3$. The total is $6$.
2. In the second integral each side gives an endpoint exponent $2\ge1$, and in particular $\int_\varepsilon^1 x^{-2}dx=1/\varepsilon-1$ diverges. Hence the ordinary integral diverges.

**中文解析**

$\int_0^2dx/(x-1)^{2/3}$在1两侧均为$q=2/3<1$，两边各3，共6。

对照$\int_{-1}^1x^{-2}dx$两边均发散；

形式原函数跨0相减给负数是错误做法。

#### 05-54 · p519 例12

**所属单元　§5.5 反常积分** · 课件原页　[p519](slides/p-519.webp)

**English prompt**

Evaluate $\int_1^\infty dx/[x\sqrt{x^2-1}]$.

**中文题意**

计算 $\int_1^\infty dx/[x\sqrt{x^2-1}]$。

**Worked solution**

1. There are two improper endpoints. Split at any $b>1$. For $x>1$ the primitive $\arccos(1/x)$ differentiates to the integrand.
2. The lower-end primitive tends to $0$ and the upper-end primitive to $\pi/2$. Both pieces converge and their sum is $\pi/2$.

**中文解析**

$\int_1^\infty dx/[x\sqrt{x^2-1}]$既在1无界又区间无穷。

在正支原函数$\arccos(1/x)$，1处极限0、无穷处$\pi/2$，两个部分均收敛，值$\pi/2$。

#### 05-55 · p520 例13

**所属单元　§5.5 反常积分** · 课件原页　[p520](slides/p-520.webp)

**English prompt**

Given $\int_0^\infty\sin x/x\,dx=\pi/2$, find $\int_0^\infty \sin^2x/x^2\,dx$.

**中文题意**

已知 $\int_0^\infty(\sin x/x)\,dx=\pi/2$，求 $\int_0^\infty \sin^2x/x^2\,dx$。

**Worked solution**

1. Integrate by parts on $[\varepsilon,R]$ with $u=\sin^2x$, $v=-1/x$. The result is $[-\sin^2x/x]_\varepsilon^R+\int_\varepsilon^R\sin(2x)/x\,dx$.
2. The endpoint terms vanish since $\sin^2\varepsilon/\varepsilon\sim\varepsilon$ and $\sin^2R/R\le1/R$.
3. With $t=2x$, the remaining integral tends to the given sine integral. The answer is $\pi/2$.

**中文解析**

已知$\int_0^\infty\sin x/x\,dx=\pi/2$，求$\int_0^\infty\sin^2x/x^2dx$。

截断后分部：

$$\int_\varepsilon^R\frac{\sin^2x}{x^2}dx=\left[-\frac{\sin^2x}x\right]_\varepsilon^R+\int_\varepsilon^R\frac{\sin2x}{x}dx.$$
边界项两端都趋0；令$t=2x$，余项仍是狄利克雷积分，值$\pi/2$。先截断再分部比直接对无穷限操作更严谨。

#### 05-56 · p521 例14

**所属单元　§5.5 反常积分** · 课件原页　[p521](slides/p-521.webp)

**English prompt**

Evaluate $\int_0^\infty \ln x/(1+x^2)\,dx$.

**中文题意**

计算 $\int_0^\infty \ln x/(1+x^2)\,dx$。

**Worked solution**

1. Near zero the absolute value is bounded by $|\ln x|$, which is integrable. At infinity it is bounded by $\ln x/x^2$, integrable by parts.
2. Thus substitution $x=1/t$ is legitimate on the split improper integrals. It takes $\ln x$ to $-\ln t$ and $dx/(1+x^2)$ to $-dt/(1+t^2)$. Reversing endpoints gives $I=-I$, so $I=0$.

**中文解析**

$I=\int_0^\infty\ln x/(1+x^2)dx$。

0附近按$|\ln x|$可积，无穷附近按$\ln x/x^2$可积，因此可合法拆分换元。

令$x=1/t$得$I=-I$，所以$I=0$。

这里成立依赖收敛，不是“正负无穷抵消”。

#### 05-57 · p522 例15

**所属单元　§5.5 反常积分** · 课件原页　[p522](slides/p-522.webp)

**English prompt**

Reevaluate $\int_{-1}^1(1+x^2)/(1+x^4)\,dx$ by a substitution that produces an improper integral.

**中文题意**

计算 $\int_{-1}^1(1+x^2)/(1+x^4)\,dx$。

**Worked solution**

1. Use evenness. On $[\varepsilon,1]$, $t=x-1/x$ transforms the half-integral to $\int_{\varepsilon-1/\varepsilon}^0dt/(t^2+2)$.
2. The lower limit tends to $-\infty$. Evaluate using $\arctan(t/\sqrt2)/\sqrt2$ to obtain $\pi/(2\sqrt2)$. Double it to get $\pi/\sqrt2$.

**中文解析**

再算$\int_{-1}^1(1+x^2)/(1+x^4)dx=\pi/\sqrt2$，方法同p474—475。

课件重复此题是为了强调：换元后区间可能变为无限区间，需要按反常积分理解，并检查反正切分支。

<a id="section-05b"></a>

## 第5章下 · 定积分的几何与物理应用 / Applications of Definite Integrals

原课件 PDF p523–566

<a id="unit-5-6"></a>

### §5.6 定积分的几何应用 / Geometric Applications

**课件范围　PDF p523–p556**

**知识点 / Key concepts**

**英文术语**　area enclosed by 围成的面积，solid of revolution 旋转体，cylindrical shell 柱壳。

课件p524—526的微元法：选变量$x$，在一个很小的区间$[x,x+dx]$上，把所求量近似成$dQ=q(x)dx$，再写$Q=\int q(x)dx$。考场上应把积分变量、范围和微元的几何或物理意义说清楚。

|所求量|微元|关键检查|
|---|---|---|
|平面面积|$dA=(y_{上}-y_{下})dx$或$(x_{右}-x_{左})dy$|交点、上下关系是否变化|
|极坐标面积|$dA=\frac12\rho^2d\theta$|角度是否把区域恰好扫一遍|
|旋转体体积|$dV=\pi(R^2-r^2)dx$|距离旋转轴的半径，不能用直径|
|柱壳体积|$dV=2\pi\,半径\cdot高度\,dx$|壳是否重叠、半径是否非负|
|已知截面体积|$dV=A(x)dx$|截面形状和面积公式|
|弧长|$ds=\sqrt{1+y'^2}dx$|曲线是否需要分段|

**体积的截面怎么选。**

围绕$x$轴旋转，圆盘截面$A(x)=\pi y^2$；两条边界都离轴有距离时为垫片$\pi(R^2-r^2)$。围绕$y$轴若用水平切片，体积$\pi\int x(y)^2dy$；若用竖条旋转成柱壳，体积$2\pi\int x\,h(x)dx$（$x\ge0$且壳不重叠时）。

**弧长公式。**

弧长来自小直角三角形$ds=\sqrt{dx^2+dy^2}$。

|表示方法|弧长公式|
|---|---|
|$y=f(x)$|$L=\int_a^b\sqrt{1+[f'(x)]^2}dx$|
|$x=\varphi(t),y=\psi(t)$|$L=\int_\alpha^\beta\sqrt{\varphi'^2+\psi'^2}dt$|
|$\rho=\rho(\theta)$|$L=\int_\alpha^\beta\sqrt{\rho^2+\rho'^2}d\theta$|

弧长没有“带符号的负长度”；参数方向反向时仍须取非负速度。

**课件例题 / Worked examples**

#### 05B-01 · p528 例1

**所属单元　§5.6 定积分的几何应用** · 课件原页　[p528](slides/p-528.webp)

**English prompt**

Find the area enclosed by $y=x^2$ and $y^2=x$.

**中文题意**

$y=x^2$与$y^2=x$围成的面积。

**Worked solution**

1. The parabola $y^2=x$ has upper branch $y=\sqrt x$. Substituting $y=x^2$ gives $x^4=x$, hence intersections at $(0,0)$ and $(1,1)$.
2. For $0<x<1$, $\sqrt x>x^2$. Integrate top minus bottom: $A=[\frac23x^{3/2}-\frac13x^3]_0^1=1/3$.

**中文解析**

联立得交点$(0,0),(1,1)$。

在$0<x<1$，上方是$y=\sqrt x$，下方是$x^2$，

$$A=\int_0^1(\sqrt x-x^2)dx=\frac23-\frac13=\frac13.$$
也可按$y$积分。不能把$x^2-\sqrt x$直接作为面积而保留负结果。

#### 05B-02 · p529 例2

**所属单元　§5.6 定积分的几何应用** · 课件原页　[p529](slides/p-529.webp)

**English prompt**

Find the total area between $y=\sin x$ and $y=\sin2x$ on $[0,\pi]$.

**中文题意**

$y=\sin x,y=\sin2x$在$[0,\pi]$间面积。

**Worked solution**

1. Solve $\sin2x-\sin x=\sin x(2\cos x-1)=0$. This gives $0,\pi/3,\pi$, with the difference positive before $\pi/3$ and negative after it.
2. On the first interval integrate $\sin2x-\sin x$ using $\cos x-\frac12\cos2x$ to obtain $1/4$. On the second, reverse signs and evaluate to get $9/4$.
3. The total area is $1/4+9/4=5/2$.

**中文解析**

交点满足$\sin x(1-2\cos x)=0$，得$0,\pi/3,\pi$。

前段$\sin2x$在上，后段$\sin x$在上：

$$A=\int_0^{\pi/3}(\sin2x-\sin x)dx+\int_{\pi/3}^\pi(\sin x-\sin2x)dx=\frac14+\frac94=\frac52.$$
本题不是两函数积分相减一次就结束，需要在交换上下位置的交点拆开。

#### 05B-03 · p530 例3

**所属单元　§5.6 定积分的几何应用** · 课件原页　[p530](slides/p-530.webp)

**English prompt**

Draw the two tangents from the origin to $y=x^2+2x+4$ and find the area bounded by the parabola and the two tangents.

**中文题意**

从原点向$y=x^2+2x+4$作两条切线，求围成面积。

**Worked solution**

1. A tangent at abscissa $t$ has slope $2t+2$ and equation $y=(2t+2)x+4-t^2$. Its intercept is zero when $t=\pm2$, giving $y=-2x$ and $y=6x$.
2. Subtract the left tangent from the parabola on $[-2,0]$ and the right tangent on $[0,2]$. The differences are $(x+2)^2$ and $(x-2)^2$.
3. Each integrates to $8/3$, giving a total area $16/3$.

**中文解析**

设切点横坐标$t$，切线$y=(2t+2)x+4-t^2$；

过原点给$t=\pm2$，两切线为$y=-2x$、$y=6x$。

两条线与抛物线围成的区域横跨$[-2,2]$，

$$A=\int_{-2}^0(x^2+4x+4)dx+\int_0^2(x^2-4x+4)dx=\frac{16}3.$$
设切点比设切线斜率更直接。

#### 05B-04 · p532 例4

**所属单元　§5.6 定积分的几何应用** · 课件原页　[p532](slides/p-532.webp)

**English prompt**

Find the area enclosed by $x^2/a^2+y^2/b^2=1$ for $a,b>0$.

**中文题意**

椭圆$x^2/a^2+y^2/b^2=1$的面积。

**Worked solution**

1. In the first quadrant the upper edge is $y=b\sqrt{1-x^2/a^2}$ for $0\le x\le a$. Multiply its area by four.
2. Set $x=a\sin t$ so $dx=a\cos t\,dt$ and the root is $\cos t$. Then $A=4ab\int_0^{\pi/2}\cos^2t\,dt=\pi ab$.

**中文解析**

用第一象限乘4：

$$A=4b\int_0^a\sqrt{1-x^2/a^2}dx.$$
令$x=a\sin t$，得$4ab\int_0^{\pi/2}\cos^2tdt=\pi ab$。圆是$a=b$的特例。

#### 05B-05 · p533 例5

**所属单元　§5.6 定积分的几何应用** · 课件原页　[p533](slides/p-533.webp)

**English prompt**

Find the area under one arch of $x=a(t-\sin t)$, $y=a(1-\cos t)$ for $0\le t\le2\pi$.

**中文题意**

求摆线 $x=a(t-\sin t)$、$y=a(1-\cos t)$（$0\le t\le2\pi$）的一拱与横轴围成的面积。

**Worked solution**

1. Since $x'(t)=a(1-\cos t)\ge0$, the vertical area element is $y(t)x'(t)dt=a^2(1-\cos t)^2dt$.
2. Over a full period, $\int\cos t\,dt=0$ and $\int\cos^2t\,dt=\pi$. Expanding the square gives area $a^2(2\pi+\pi)=3\pi a^2$.

**中文解析**

参数$x=a(t-\sin t),y=a(1-\cos t)$，$0\le t\le2\pi$。

因$dx=a(1-\cos t)dt\ge0$，

$$A=\int ydx=a^2\int_0^{2\pi}(1-\cos t)^2dt=3\pi a^2.$$
参数面积公式中的$dx$必须换成$x'(t)dt$，不能直接积$y(t)dt$。

#### 05B-06 · p536 例6

**所属单元　§5.6 定积分的几何应用** · 课件原页　[p536](slides/p-536.webp)

**English prompt**

Find the total area enclosed by the two loops of $\rho^2=a^2\cos2\theta$.

**中文题意**

求双纽线 $\rho^2=a^2\cos2\theta$ 两个叶瓣的总面积。

**Worked solution**

1. The right loop is traced for $-\pi/4\le\theta\le\pi/4$, where $\cos2\theta\ge0$. Its area is $\frac12\int a^2\cos2\theta\,d\theta$.
2. The integral of $\cos2\theta$ over these angles is $1$. The left loop has the same area by symmetry, so the total is $a^2$.

**中文解析**

右叶对应$-\pi/4\le\theta\le\pi/4$，左叶与之相同，

$$A=2\cdot\frac12\int_{-\pi/4}^{\pi/4}a^2\cos2\theta\,d\theta=a^2.$$
先由$\cos2\theta\ge0$找允许的角度，不能积分到根本没有实半径的角区间。

#### 05B-07 · p537 例7

**所属单元　§5.6 定积分的几何应用** · 课件原页　[p537](slides/p-537.webp)

**English prompt**

Find the area enclosed by the cardioid $\rho=a(1+\cos\theta)$.

**中文题意**

心形线$\rho=a(1+\cos\theta)$面积。

**Worked solution**

1. Use polar sector area $dA=\rho^2d\theta/2$ and integrate over $[0,2\pi]$.
2. Expand $(1+\cos\theta)^2=1+2\cos\theta+\cos^2\theta$. The integrals of these terms are $2\pi,0,\pi$. Therefore $A=3\pi a^2/2$.

**中文解析**

$0\le\theta\le2\pi$扫一周，

$$A=\frac{a^2}2\int_0^{2\pi}(1+\cos\theta)^2d\theta=\frac32\pi a^2.$$

#### 05B-08 · p538 例8

**所属单元　§5.6 定积分的几何应用** · 课件原页　[p538](slides/p-538.webp)

**English prompt**

Find the common area inside the cardioid $\rho=a(1+\cos\theta)$ and the circle $\rho=a$ shown in the figure.

**中文题意**

求课件图中心形线 $\rho=a(1+\cos\theta)$ 与圆 $\rho=a$ 内部的公共面积。

**Worked solution**

1. The radii agree when $\cos\theta=0$. In the right half-plane the circle is the smaller radius, giving half the disk area $\pi a^2/2$.
2. On the left the cardioid is smaller. Reflect the upper-left contribution, giving $a^2\int_{\pi/2}^{\pi}(1+\cos\theta)^2d\theta$.
3. The primitive of the square is $3\theta/2+2\sin\theta+\sin2\theta/4$, giving $3\pi/4-2$ on this interval. The total is $5\pi a^2/4-2a^2$.

**中文解析**

以课件图中阴影和解式为准，所求是交集。

右半平面$\cos\theta\ge0$时圆半径较小，左半平面心形线半径较小。

所以

$$A=\frac12\pi a^2+a^2\int_{\pi/2}^{\pi}(1+\cos\theta)^2d\theta
=\frac54\pi a^2-2a^2.$$
理解“公共部分”就是每个方向取较小半径；如果另问两曲线之间的差集，积分设置会不同，不能只记这个数。

#### 05B-09 · p542—543 例9

**所属单元　§5.6 定积分的几何应用** · 课件原页　[p542](slides/p-542.webp) · [p543](slides/p-543.webp)

**English prompt**

Find the volumes obtained by revolving the region inside $x^2/a^2+y^2/b^2=1$ about the $x$-axis and the $y$-axis.

**中文题意**

椭圆 $x^2/a^2+y^2/b^2=1$ 围成的区域分别绕 $x$ 轴和 $y$ 轴旋转，求所得体积。

**Worked solution**

1. About the $x$-axis, the disk has radius $b\sqrt{1-x^2/a^2}$. Integrate $\pi b^2(1-x^2/a^2)$ from $-a$ to $a$ to obtain $4\pi ab^2/3$.
2. About the $y$-axis, slice horizontally with radius $a\sqrt{1-y^2/b^2}$. Integrate $\pi a^2(1-y^2/b^2)$ from $-b$ to $b$ to obtain $4\pi a^2b/3$.

**中文解析**

绕$x$轴：

$$V_x=\pi\int_{-a}^ab^2(1-x^2/a^2)dx=\frac43\pi ab^2.$$
绕$y$轴：$V_y=\frac43\pi a^2b$。结果与椭球公式一致，但考场推导应说明截面是圆。

#### 05B-10 · p544—545 例10

**所属单元　§5.6 定积分的几何应用** · 课件原页　[p544](slides/p-544.webp) · [p545](slides/p-545.webp)

**English prompt**

Find the volume obtained by revolving the region inside $x^{2/3}+y^{2/3}=a^{2/3}$ about the $x$-axis.

**中文题意**

求星形线 $x^{2/3}+y^{2/3}=a^{2/3}$ 围成区域绕 $x$ 轴旋转所得的体积。

**Worked solution**

1. Use disks of radius $y$ and double the positive-$x$ half only. In the first quadrant set $x=a\cos^3t$, $y=a\sin^3t$, with $t$ from $\pi/2$ to $0$ as $x$ goes from $0$ to $a$.
2. Since $dx=-3a\cos^2t\sin t\,dt$, the volume becomes $6\pi a^3\int_0^{\pi/2}\sin^7t\cos^2t\,dt$.
3. Use $u=\cos t$: the integral is $\int_0^1(u^2-3u^4+3u^6-u^8)du=1/3-3/5+3/7-1/9=16/315$. Hence $V=32\pi a^3/105$.

**中文解析**

第一象限可设$x=a\cos^3t,y=a\sin^3t$，$t:0\to\pi/2$时$x:a\to0$。

上下对称的整个平面区域旋转后不是再乘上下两份；

截面圆盘已经包含上下两半。

只需按左右对称：

$$V=2\pi\int_0^ay^2dx=6\pi a^3\int_0^{\pi/2}\sin^7t\cos^2t\,dt=\frac{32}{105}\pi a^3.$$
可把$\sin^7t=(1-\cos^2t)^3\sin t$，令$u=\cos t$求最后积分。

最后一步令 $u=\cos t$，把剩下的积分化成 $\int_0^1u^2(1-u^2)^3\,du=1/3-3/5+3/7-1/9=16/315$。乘回 $6\pi a^3$ 就得题中体积。

#### 05B-11 · p546—547 例11

**所属单元　§5.6 定积分的几何应用** · 课件原页　[p546](slides/p-546.webp) · [p547](slides/p-547.webp)

**English prompt**

Revolve the region under one arch of the cycloid $x=a(t-\sin t)$, $y=a(1-\cos t)$ about each coordinate axis. Find both volumes.

**中文题意**

将摆线 $x=a(t-\sin t)$、$y=a(1-\cos t)$ 的一拱和横轴围成的区域分别绕两条坐标轴旋转，求体积。

**Worked solution**

1. About the $x$-axis use disks, so $V_x=\pi a^3\int_0^{2\pi}(1-\cos t)^3dt$. Expand the cube. The odd cosine powers integrate to zero and $\int\cos^2t\,dt=\pi$, yielding $5\pi^2a^3$.
2. About the $y$-axis use shells of radius $x$ and height $y(x)$. The identity $y(2\pi a-x)=y(x)$ shows that $2\int xy\,dx=2\pi a\int y\,dx$ on $[0,2\pi a]$.
3. The area $\int y\,dx$ is $3\pi a^2$, so $V_y=2\pi\cdot\pi a\cdot3\pi a^2=6\pi^3a^3$.

**中文解析**

参数同面积例5。

绕$x$轴：
$$V_x=\pi\int y^2dx=\pi a^3\int_0^{2\pi}(1-\cos t)^3dt=5\pi^2a^3.$$
绕$y$轴用柱壳：$V_y=2\pi\int_0^{2\pi a}xy(x)dx$。区域关于$x=\pi a$对称，故$\int xy dx=\pi a\int ydx=\pi a\cdot3\pi a^2$，所以$V_y=6\pi^3a^3$。也可直接代参数积分；对称法解释了为什么复杂的$t\sin t$项可以避免。

#### 05B-12 · p548 例12

**所属单元　§5.6 定积分的几何应用** · 课件原页　[p548](slides/p-548.webp)

**English prompt**

Derive the cylindrical-shell formula for revolving $0\le y\le f(x)$, $a\le x\le b$ with $0\le a<b$, about the $y$-axis.

**中文题意**

设 $0\le a<b$，推导区域 $a\le x\le b$、$0\le y\le f(x)$ 绕 $y$ 轴旋转的柱壳公式。

**Worked solution**

1. A strip at radius $x$ and width $\Delta x$ has annular area $\pi[(x+\Delta x)^2-x^2]=2\pi x\Delta x+O((\Delta x)^2)$. Its height is approximately $f(x)$.
2. Summing and taking the limit yields $V=2\pi\int_a^b xf(x)\,dx$. The assumption $x\ge0$ keeps shells from opposite sides from overlapping.

**中文解析**

在$0\le a<b$且区域为$0\le y\le f(x)$、$f\ge0$时，竖条绕$y$轴形成薄壳，半径$x$、周长$2\pi x$、高$f(x)$、厚$dx$，故$V=2\pi\int_a^bxf(x)dx$。

若函数在轴下但区域到轴的高度为$|f|$，换成$|f|$。

跨过旋转轴时左右壳可能重复，不能简单把半径改成$|x|$后全加，需按实际不重叠区域处理。

#### 05B-13 · p549—551 例13

**所属单元　§5.6 定积分的几何应用** · 课件原页　[p549](slides/p-549.webp) · [p550](slides/p-550.webp) · [p551](slides/p-551.webp)

**English prompt**

A plane crosses the center of a cylinder's base of radius $R$ and meets the base at angle $\alpha$. Find the volume of the wedge shown.

**中文题意**

平面过圆柱底面圆心，与底面成 $\alpha$ 角。底面半径为 $R$，求图中楔体体积。

**Worked solution**

1. Take the $x$-axis along the line where the cutting plane meets the base disk. At a fixed $x$, the positive transverse width is $s=\sqrt{R^2-x^2}$.
2. The slice is a right triangle with base $s$ and height $s\tan\alpha$, hence area $(R^2-x^2)\tan\alpha/2$.
3. Integrate for $-R\le x\le R$ to obtain $(\tan\alpha/2)[R^2x-x^3/3]_{-R}^R=2R^3\tan\alpha/3$.

**中文解析**

底面半径$R$。

在底面取$x$方向截面，楔体截面是直角三角形，其底$\sqrt{R^2-x^2}$，高$\sqrt{R^2-x^2}\tan\alpha$，

$$A(x)=\frac12(R^2-x^2)\tan\alpha,\quad -R\le x\le R.$$
$$V=\frac{\tan\alpha}2\int_{-R}^R(R^2-x^2)dx=\frac23R^3\tan\alpha.$$
换一个切片方向也可得到$A(y)=2y\sqrt{R^2-y^2}\tan\alpha$，$0\le y\le R$，同一结果。截面选得好，计算量会明显减少。

#### 05B-14 · p555 例14

**所属单元　§5.6 定积分的几何应用** · 课件原页　[p555](slides/p-555.webp)

**English prompt**

Find the length of the arc of $y=x^2/2$ inside $x^2+y^2=3$.

**中文题意**

求抛物线 $y=x^2/2$ 位于圆 $x^2+y^2=3$ 内的弧长。

**Worked solution**

1. Substitution yields $x^4/4+x^2-3=0$. With $u=x^2$ the nonnegative root is $u=2$, giving endpoints $(\pm\sqrt2,1)$.
2. Since $y'=x$, $L=2\int_0^{\sqrt2}\sqrt{1+x^2}\,dx$ by symmetry.
3. The primitive times two is $x\sqrt{1+x^2}+\ln(x+\sqrt{1+x^2})$. At $\sqrt2$ minus its value at zero this gives $\sqrt6+\ln(\sqrt2+\sqrt3)$.

**中文解析**

代入得$x^4/4+x^2-3=0$，所以交点$x=\pm\sqrt2,y=1$。

$y'=x$，

$$L=2\int_0^{\sqrt2}\sqrt{1+x^2}dx
=\left[x\sqrt{1+x^2}+\ln(x+\sqrt{1+x^2})\right]_0^{\sqrt2}
=\sqrt6+\ln(\sqrt2+\sqrt3).$$

#### 05B-15 · p556 例15

**所属单元　§5.6 定积分的几何应用** · 课件原页　[p556](slides/p-556.webp)

**English prompt**

Find the length of the cardioid $\rho=a(1+\cos\theta)$ for $a>0$.

**中文题意**

求心形线 $\rho=a(1+\cos\theta)$（$a>0$）的全长。

**Worked solution**

1. Its polar speed is $\sqrt{\rho^2+\rho'^2}=a\sqrt{2+2\cos\theta}=2a|\cos(\theta/2)|$.
2. On $0\le\theta\le\pi$, the cosine is nonnegative. Reflect the other half to get $L=2\int_0^\pi 2a\cos(\theta/2)d\theta=8a$.

**中文解析**

$\rho=a(1+\cos\theta),\rho'=-a\sin\theta$，故

$$\sqrt{\rho^2+\rho'^2}=a\sqrt{2+2\cos\theta}=2a|\cos(\theta/2)|.$$
利用上下对称，$L=2\int_0^\pi2a\cos(\theta/2)d\theta=8a$。再次出现根号平方要加绝对值的问题。

<a id="unit-5-7"></a>

### §5.7 定积分的物理应用 / Physical Applications

**课件范围　PDF p557–p566**

**知识点 / Key concepts**

**英文术语**　work 做功，lift distance 提升距离，buoyant force 浮力，hydrostatic force 静水压力合力。

统一取$\rho$为质量密度，SI单位$\mathrm{kg/m^3}$；$g$为$\mathrm{m/s^2}$。则$\rho g$为重度，$\mathrm{N/m^3}$。长度全部转米，功用焦耳、力用牛顿。原课件部分式子保留厘米或直接标kJ，以下明确换算，不把单位标签照抄。

做功用 $dW=F(x)\,dx$，先明确力与位移的方向。抽水问题取水平薄层，写成 $dW=\rho g\,dV\cdot\text{提升距离}$。静水压力对每个小面元用 $dF=\rho gh\,dA$，$h$ 从水面量起。

**应用题卷面步骤。**

1. 画简图或标明区间端点、交点和坐标方向。
2. 写“取位于……处、厚度为……的一小片”，说明它的宽、高、半径或深度。
3. 写出$dA,dV,ds,dW,dF$之一，每个因子都有来源。
4. 写积分及正确上下限；先分段再运算。
5. 算结果并带单位，检查数量纲和正负号。模型是否合理通常比最后一步积分技巧更重要。

**课件例题 / Worked examples**

#### 05B-16 · p559 物理例1

**所属单元　§5.7 定积分的物理应用** · 课件原页　[p559](slides/p-559.webp)

**English prompt**

A cylinder of diameter $20\,\mathrm{cm}$ holds an $80\,\mathrm{cm}$ gas column at $10\,\mathrm{N/cm^2}$. Find the work required to compress it isothermally to half its initial volume.

**中文题意**

直径 $20\,\mathrm{cm}$ 的圆筒中，气柱高 $80\,\mathrm{cm}$，初始压强为 $10\,\mathrm{N/cm^2}$。等温压缩到初始体积的一半，求外力做功。

**Worked solution**

1. The cross-sectional area is $S=100\pi\,\mathrm{cm^2}$. At height $x$, Boyle's law gives $p(x)Sx=p_0S(80)$, hence $p(x)=800/x$ in $\mathrm{N/cm^2}$.
2. Force magnitude is $p(x)S=80000\pi/x$ newtons. Height decreases from $80$ to $40$, and force points toward decreasing height.
3. Therefore $W=\int_{40}^{80}(80000\pi/x)dx=80000\pi\ln2\,\mathrm{N\,cm}=800\pi\ln2\,\mathrm J$.

**中文解析**

圆筒直径20cm，气柱高80cm，初始压强$10\mathrm{N/cm^2}$，缓慢等温压至一半体积。

截面积$S=100\pi\mathrm{cm^2}$，$pV$不变，故气柱高为$x$时$p(x)x=p_0h_0=800\mathrm{N/cm}$。

施加压力大小$F(x)=p(x)S=80000\pi/x$牛顿。

外力做正功：
$$W=\int_{40}^{80}\frac{80000\pi}x dx=80000\pi\ln2\ \mathrm{N\,cm}=800\pi\ln2\ \mathrm J.$$
上下限这样写是把压缩位移的正向取为高度减小的方向。若直接用高度$x:80\to40$，外力与$x$正向相反，应写$-F(x)dx$。

#### 05B-17 · p560 物理例2

**所属单元　§5.7 定积分的物理应用** · 课件原页　[p560](slides/p-560.webp)

**English prompt**

A cylindrical tank of radius $3\,\mathrm m$ contains water to a depth of $5\,\mathrm m$. Find the work needed to pump the water to the top at height $5\,\mathrm m$.

**中文题意**

圆柱水池半径 $3\,\mathrm m$、水深 $5\,\mathrm m$。求把水抽到池顶所需的功。

**Worked solution**

1. A layer at height $z$ above the bottom has volume $9\pi dz$, weight $\rho g\,9\pi dz$, and lift distance $5-z$.
2. Integrate $W=9\pi\rho g\int_0^5(5-z)dz=(225\pi/2)\rho g\,\mathrm J$.
3. With $\rho=1000\,\mathrm{kg/m^3}$ and $g=9.8\,\mathrm{m/s^2}$, this equals $1{,}102{,}500\pi\,\mathrm J$.

**中文解析**

圆柱半径3m、水深5m，将水抽到池顶。令$z$为距底高度，薄层体积$9\pi dz$，提升距离$5-z$：
$$W=\rho g\int_0^59\pi(5-z)dz=\frac{225\pi}2\rho g\ \mathrm J.$$
若$\rho=1000,g=9.8$，则$W=1{,}102{,}500\pi\mathrm J=1102.5\pi\mathrm{kJ}$。公式中$112.5\pi\rho g$在SI制下单位为J；不能数值不变直接写kJ。

#### 05B-18 · p561 物理例3

**所属单元　§5.7 定积分的物理应用** · 课件原页　[p561](slides/p-561.webp)

**English prompt**

A hemispherical tank of radius $4\,\mathrm m$ is full of water. Find the work to pump it to the rim.

**中文题意**

半径 $4\,\mathrm m$ 的半球水池装满水。求抽到池口所做的功。

**Worked solution**

1. Let $z$ be depth below the rim plane. A level slice has radius $\sqrt{16-z^2}$, so its volume is $\pi(16-z^2)dz$.
2. Multiply slice weight by the lift distance $z$ and integrate: $W=\pi\rho g[8z^2-z^4/4]_0^4=64\pi\rho g\,\mathrm J$.

**中文解析**

半径4m的下半球水池装满水，抽到顶部平面。以顶面圆心为原点、向下深度$z\in[0,4]$，薄层面积$\pi(16-z^2)$，需升高$z$：
$$W=\rho g\pi\int_0^4z(16-z^2)dz=64\pi\rho g\ \mathrm J.$$
最容易错的是用球的截面积$\pi R^2$代替随深度变化的圆截面。

#### 05B-19 · p562 物理例4

**所属单元　§5.7 定积分的物理应用** · 课件原页　[p562](slides/p-562.webp)

**English prompt**

A sphere of radius $R$ and the same density as water starts fully submerged with its top touching the water surface. Find the work needed to lift it slowly until it is completely out.

**中文题意**

半径为 $R$ 的球与水等密度，起初全浸没且球顶与水面相切。求将它缓慢提出水面直至完全离水所做的功。

**Worked solution**

1. After lifting by $h$, a cap of height $h$ is exposed. Its volume follows from slices: $\int_0^h\pi(2Rz-z^2)dz=\pi(Rh^2-h^3/3)$.
2. The sphere's weight is unchanged. Its buoyant force is the weight of the submerged volume, so the upward applied force equals $\rho g$ times the cap volume.
3. Integrate from $h=0$ to $h=2R$: $W=\pi\rho g[Rh^3/3-h^4/12]_0^{2R}=(4/3)\pi\rho gR^4$.

**中文解析**

球半径$R$，初始完全浸没、球顶与水面相切，缓慢提升至完全离水。

球重等于初始浮力，所以刚开始所需外力为0，随后随露出体积增大。

球上升$h\in[0,2R]$时，露出的是球冠，体积$V_{露}(h)=\pi h^2(R-h/3)$。外力等于减少的浮力：$F(h)=\rho gV_{露}(h)$。
$$W=\rho g\pi\int_0^{2R}(Rh^2-h^3/3)dh=\frac43\pi\rho gR^4.$$
不能把整个过程中外力都当作球重；浮力持续变化。该推导也说明结果只依赖密度相等和准静态提升等题设。

#### 05B-20 · p563 物理例5

**所属单元　§5.7 定积分的物理应用** · 课件原页　[p563](slides/p-563.webp)

**English prompt**

Find the hydrostatic force on a vertical circular end of a horizontal cylindrical tank of radius $R$ when it is half full.

**中文题意**

半径 $R$ 的卧式圆柱水箱半满。求水对竖直圆形端面的静水压力合力。

**Worked solution**

1. At depth $y$ below the diameter through the center, pressure is $\rho gy$ and strip width is $2\sqrt{R^2-y^2}$.
2. Integrate $F=2\rho g\int_0^R y\sqrt{R^2-y^2}\,dy$. Set $u=R^2-y^2$, $du=-2y\,dy$, obtaining $\rho g\int_0^{R^2}u^{1/2}du=2\rho gR^3/3$.

**中文解析**

半径$R$，水面过圆心。以向下深度$y\in[0,R]$，水平条宽$2\sqrt{R^2-y^2}$，
$$dF=\rho gy\,2\sqrt{R^2-y^2}dy.$$
$$F=2\rho g\int_0^Ry\sqrt{R^2-y^2}dy=\frac23\rho gR^3.$$
压力随深度线性增加，不能简单用底部压强乘全部面积。

#### 05B-21 · p564 课件补充

**所属单元　§5.7 定积分的物理应用** · 课件原页　[p564](slides/p-564.webp)

**English prompt**

Find the hydrostatic force on the full circular end of the tank when the water surface touches the top of the circle.

**中文题意**

若上一题水箱装满至水面与圆顶齐平，求静水压力合力。

**Worked solution**

1. Measure $y$ down from the center. The depth is $R+y$, while strip width $2\sqrt{R^2-y^2}$ is even in $y$.
2. The weight of the $y$ term integrates to zero by oddness. The remaining pressure factor is $\rho gR$ times the disk area $\pi R^2$. Thus $F=\pi\rho gR^3$.

**中文解析**

水面位于圆顶时，圆面形心深度$R$，总力$F=\rho gR\cdot\pi R^2=\pi\rho gR^3$。

一般平面静水压力合力大小等于“形心深度处压强×面积”，但作用点通常不是形心；

课件此处只求大小。

#### 05B-22 · p565 物理例6

**所属单元　§5.7 定积分的物理应用** · 课件原页　[p565](slides/p-565.webp)

**English prompt**

A vertical triangular plate has a horizontal bottom edge of length $10\,\mathrm{cm}$ and height $6\,\mathrm{cm}$. Its top vertex is $3\,\mathrm{cm}$ below the water surface. Find the hydrostatic force.

**中文题意**

竖直三角形板的水平底边长 $10\,\mathrm{cm}$、高 $6\,\mathrm{cm}$，顶点在水面以下 $3\,\mathrm{cm}$。求静水压力合力。

**Worked solution**

1. Take $z$ in centimeters below the vertex. Similar triangles give strip width $(10/6)z$, and its depth is $3+z$.
2. The depth-area integral is $\int_0^6(3+z)(10/6)z\,dz=(10/6)[3z^2/2+z^3/3]_0^6=210\,\mathrm{cm^3}$.
3. Convert to $210\times10^{-6}\,\mathrm{m^3}$ before multiplying by $\rho g$. Using water density $1000$ and $g=9.8$ gives $F=2.058\,\mathrm N$.

**中文解析**

底边10cm、高6cm，顶点在水下3cm、底边水平且在下方。以顶点为$z=0$，条宽由相似三角形为$(10/6)z$cm，水深为$3+z$cm。
$$\int_0^6(3+z)\frac{10}6z\,dz=210\ \mathrm{cm^3}.$$
所以$F=\rho g\cdot210\times10^{-6}\mathrm{m^3}$；水的$\rho=1000,g=9.8$时为$2.058$N。形心法复核：面积30cm²，形心深度$3+2\cdot6/3=7$cm，乘积仍是210cm³。

#### 05B-23 · p566 物理例7

**所属单元　§5.7 定积分的物理应用** · 课件原页　[p566](slides/p-566.webp)

**English prompt**

A vertical elliptic plate has horizontal semiaxis $a$, vertical semiaxis $b$, and center at depth $h>b$. Find the total hydrostatic force.

**中文题意**

竖直椭圆板的水平半轴为 $a$、竖直半轴为 $b$，中心在水下 $h>b$ 处。求静水压力合力。

**Worked solution**

1. Let $y$ measure depth relative to the center. Strip width is $2a\sqrt{1-y^2/b^2}$ and water depth is $h+y$.
2. Integrate $\rho g(h+y)2a\sqrt{1-y^2/b^2}$ on $[-b,b]$. The $y$ term is odd and integrates to zero.
3. The remaining width integral is the ellipse area $\pi ab$. Thus $F=\rho g\pi abh$.

**中文解析**

水平半轴$a$、竖直半轴$b$，中心深度$h>b$。以椭圆中心为$y=0$，向下为正，宽度$2a\sqrt{1-y^2/b^2}$，深度$h+y$。
$$F=\rho g\int_{-b}^b(h+y)2a\sqrt{1-y^2/b^2}dy.$$
含$y$的一项为奇函数积分0，其余是$\rho gh$乘椭圆面积，故$F=\rho g\pi abh$。本题把奇偶积分性质与物理应用联系起来。

<a id="section-06"></a>

## 第6章 · 微分方程 / Differential Equations

原课件 PDF p567–628

<a id="unit-6-1"></a>

### §6.1 微分方程的基本概念 / Basic Concepts of Differential Equations

**课件范围　PDF p568–p577**

**知识点 / Key concepts**

**英文术语**　order 阶数，initial condition 初值条件，general solution 通解，particular solution 特解。

积分是“知道导数，求函数”；微分方程把问题推广到“知道未知函数及其各阶导数间的关系，求函数”。

|术语|含义与辨认方法|
|---|---|
|常微分方程 ODE|未知函数只有一个自变量，出现普通导数|
|偏微分方程 PDE|未知函数有多个自变量，出现偏导数；本章主要学ODE|
|阶 order|方程中出现的最高阶导数的阶数；不是最高次幂|
|线性 linear|$y,y',\dots,y^{(n)}$只以一次线性组合出现，系数只能依赖自变量|
|齐次线性方程 homogeneous|右端为0；如$y''+py'+qy=0$|
|非齐次线性方程|右端不恒为0；如$y''+py'+qy=f(x)$|
|解 solution|代入方程后在所讨论区间恒成立的函数|
|通解 general solution|含有与阶数相同个数的独立任意常数的解族（本课程常规表述）|
|特解 particular solution|任意常数已确定的一个解|
|初值条件 initial conditions|如$y(x_0)=y_0,y'(x_0)=y_1$，用来确定常数|
|积分曲线|解函数的图像，通解对应一族曲线|

注意：一阶“齐次型”$y'=f(y/x)$中的齐次，与“齐次线性方程右端为0”不是同一个分类标准。课件p589、598、606、617中非齐次条件应读为右端**不恒等于0**，扫描文本有时会漏掉不等号。

**课件例题 / Worked examples**

#### 06-01 · p569 引例1

**所属单元　§6.1 微分方程的基本概念** · 课件原页　[p569](slides/p-569.webp) · [p576](slides/p-576.webp)

**English prompt**

Find the curve through $(1,2)$ whose tangent slope at every point is twice its abscissa.

**中文题意**

求过 $(1,2)$ 且在每一点的切线斜率等于该点横坐标两倍的曲线。

**Worked solution**

1. The slope condition is $y'=2x$ and the point gives $y(1)=2$. Integrating gives $y=x^2+C$.
2. Substitute $x=1$, $y=2$ to find $C=1$, hence $y=x^2+1$.

**中文解析**

曲线过$(1,2)$，任一点切线斜率为横坐标两倍。

设$y=f(x)$，建立$y'=2x,y(1)=2$。

积分$y=x^2+C$，初值给$C=1$，故$y=x^2+1$。

把文字“斜率”翻译成导数就是建模关键。

#### 06-02 · p570—571 引例2

**所属单元　§6.1 微分方程的基本概念** · 课件原页　[p570](slides/p-570.webp) · [p571](slides/p-571.webp) · [p576](slides/p-576.webp)

**English prompt**

A train brakes from $20\,\mathrm{m/s}$ at constant acceleration $-0.4\,\mathrm{m/s^2}$. Find the stopping time and the distance traveled before stopping.

**中文题意**

列车以 $20\,\mathrm{m/s}$ 开始刹车，匀减速加速度为 $-0.4\,\mathrm{m/s^2}$。求停车时间与刹车距离。

**Worked solution**

1. Take $t=0$ and $s(0)=0$ when braking starts. Integrate $s''=-0.4$ and use $v(0)=20$, giving $v=20-0.4t$.
2. Integrate again to get $s=20t-0.2t^2$. The first zero of $v$ is at $t=50\,\mathrm s$.
3. The stopping distance is $s(50)=1000-500=500\,\mathrm m$.

**中文解析**

列车初速20m/s，刹车加速度$-0.4$m/s²，取$s(0)=0$。

$s''=-0.4$，两次积分得$v=20-0.4t,s=20t-0.2t^2$。

由$v=0$得停车时间50s；

代入$s$得500m。

物理模型只用于刹车至停车这段，不能继续延伸成倒车运动。

#### 06-03 · p577 例3

**所属单元　§6.1 微分方程的基本概念** · 课件原页　[p577](slides/p-577.webp)

**English prompt**

Verify that $x(t)=C_1\cos kt+C_2\sin kt$ is the general solution of $x''+k^2x=0$ for $k\ne0$, then impose $x(0)=A$, $x'(0)=0$.

**中文题意**

验证 $x=C_1\cos kt+C_2\sin kt$ 是 $x''+k^2x=0$（$k\ne0$）的通解，再求满足 $x(0)=A$、$x'(0)=0$ 的特解。

**Worked solution**

1. Two derivatives send both basis functions to $-k^2$ times themselves, so every linear combination solves the equation. The Wronskian at zero is $k\ne0$, giving two independent solutions for a second-order equation.
2. The conditions give $C_1=A$, $kC_2=0$. The resulting solution is $x=A\cos kt$.

**中文解析**

验证$x=C_1\cos kt+C_2\sin kt$是$x''+k^2x=0$的通解（$k\ne0$）。

二次求导$x''=-k^2x$，两函数线性无关；

$x(0)=A,x'(0)=0$给$C_1=A,C_2=0$，特解$x=A\cos kt$。

既要验证满足方程，也要说明两个常数独立。

<a id="unit-6-2"></a>

### §6.2 一阶常微分方程 / First-Order Ordinary Differential Equations

**课件范围　PDF p578–p596**

**知识点 / Key concepts**

**英文术语**　separation of variables 分离变量，integrating factor 积分因子，Bernoulli equation 伯努利方程。

|看到的形式|采用的方法|操作|
|---|---|---|
|$y'=f(x)g(y)$|分离变量|$dy/g(y)=f(x)dx$后积分，同时检查$g(y)=0$的常值解|
|$y'=f(y/x)$|一阶齐次型换元|令$u=y/x,y=xu,y'=u+xu'$|
|$y'+P(x)y=Q(x)$|一阶线性|积分因子$\mu=e^{\int Pdx}$，使$(\mu y)'=\mu Q$|
|$y'+Py=Qy^n$，$n\ne0,1$|伯努利|令$z=y^{1-n}$化为线性；检查$y=0$是否为解|
|$y$作自变量后变线性|交换自变量|写成$dx/dy+P(y)x=Q(y)$|

**2.1 可分离变量：p580—584**

本质是把所有$y$项放在$dy$一边、所有$x$项放在$dx$一边。除以含$y$的因子会丢掉该因子为0的解，最后一定代回原方程检查。

**2.2 一阶齐次型：p585—588**

令$u=y/x$（要求$x\ne0$），$y'=u+xu'$。方程变$x u'=f(u)-u$，可分离。除以$f(u)-u$前要检查平衡值，它对应直线解$y=u_0x$。

**2.3 一阶线性：p589—594**

对$y'+Py=Q$，乘$\mu=e^{\int Pdx}$后左边成为$(\mu y)'$，所以
$$y=e^{-\int Pdx}\left(C+\int Qe^{\int Pdx}dx\right).$$
不必死背内外多个指数，只需理解“乘积分因子后凑成乘积导数”。常数变易法令$y=u(x)e^{-\int Pdx}$，同样得到$u'=Qe^{\int Pdx}$。

**2.4 伯努利方程：p595—596**

$y'+Py=Qy^n$，$n\ne0,1$。先在$y\ne0$处除以$y^n$，再令$z=y^{1-n}$，因$z'=(1-n)y^{-n}y'$，得到
$$z'+(1-n)Pz=(1-n)Q.$$
所以指数$1-n$不是凭空规定，而是恰好使第一项成为导数。解完要回代并检查零解和实数幂的定义域。

**课件例题 / Worked examples**

#### 06-04 · p581 例1

**所属单元　§6.2 一阶常微分方程** · 课件原页　[p581](slides/p-581.webp)

**English prompt**

Find the general solution of $y'=3x^2y$.

**中文题意**

求通解 $y'=3x^2y$。

**Worked solution**

1. For $y\ne0$, separate to $dy/y=3x^2\,dx$, then integrate to get $\ln|y|=x^3+C_0$.
2. Exponentiating and absorbing the sign gives $y=Ce^{x^3}$ for $C\ne0$. Direct substitution confirms the zero solution, included by allowing $C=0$.

**中文解析**

$y\ne0$时$dy/y=3x^2dx$，积分$\ln|y|=x^3+C_0$，整理$y=Ce^{x^3}$。

原方程还有$y=0$，它已被最后的$C=0$包括。

绝对值的正负号可以并入任意非零常数，但从指数常数推广到$C=0$必须经原方程验证。

#### 06-05 · p582 例2

**所属单元　§6.2 一阶常微分方程** · 课件原页　[p582](slides/p-582.webp)

**English prompt**

Solve $xy\,dx+(x^2+1)dy=0$ with $y(0)=1$.

**中文题意**

求解 $xy\,dx+(x^2+1)dy=0,y(0)=1$。

**Worked solution**

1. Write $y'=-xy/(x^2+1)$. Because the initial value is nonzero, separate near zero to get $dy/y=-x\,dx/(x^2+1)$.
2. Integration gives $\ln|y|=-\frac12\ln(1+x^2)+C_0$, hence $y=C(1+x^2)^{-1/2}$.
3. Imposing $y(0)=1$ yields $C=1$. The resulting formula is defined on all of $\mathbb R$ and satisfies the equation throughout.

**中文解析**

$$\frac{dy}y=-\frac{x}{1+x^2}dx\Rightarrow \ln|y|=-\tfrac12\ln(1+x^2)+C.$$
故$y=C/\sqrt{1+x^2}$，初值给$C=1$，解$y=(1+x^2)^{-1/2}$。分离后的$x^2+1$恒正，因此无需绝对值。

#### 06-06 · p583 例3

**所属单元　§6.2 一阶常微分方程** · 课件原页　[p583](slides/p-583.webp)

**English prompt**

A radioactive substance decays at a rate proportional to its remaining mass. Find the mass at time $t$ if the initial mass is $M_0$.

**中文题意**

放射性物质的衰变速率与现存质量成正比，初始质量为 $M_0$。求 $t$ 时刻的质量。

**Worked solution**

1. With positive decay constant $\lambda$, the model is $M'=-\lambda M$. Dividing by $M$ for $M_0>0$ and integrating gives $\ln M=-\lambda t+C$.
2. At $t=0$, $C=\ln M_0$, so $M=M_0e^{-\lambda t}$. For the half-life, set $M/M_0=1/2$ to obtain $t=\ln2/\lambda$.

**中文解析**

变化率与现存量成正比且减少，$M'=-\lambda M,\lambda>0,M(0)=M_0$。

分离得$M=M_0e^{-\lambda t}$。

半衰期由$e^{-\lambda T}=1/2$得$T=\ln2/\lambda$（这是对课件模型的补充解释）。

负号体现衰变，不能写成正指数增长。

#### 06-07 · p584 例4

**所属单元　§6.2 一阶常微分方程** · 课件原页　[p584](slides/p-584.webp)

**English prompt**

A body of mass $m$ falls from rest under gravity and linear drag of magnitude $kv$. Find its downward velocity.

**中文题意**

质量为 $m$ 的物体从静止开始下落，所受空气阻力大小为 $kv$。求下落速度。

**Worked solution**

1. Take downward as positive. Newton's law is $mv'=mg-kv$. Put $w=mg-kv$ so $w'=-(k/m)w$, with $w(0)=mg$.
2. Separating gives $w=mg e^{-kt/m}$. Back-substitute to obtain $v=(mg/k)(1-e^{-kt/m})$.
3. The initial velocity is zero and the terminal velocity is $mg/k$.

**中文解析**

向下为正，牛顿第二定律$mv'=mg-kv,v(0)=0$，$k>0$。

$$\frac{dv}{mg-kv}=\frac{dt}m\Rightarrow v(t)=\frac{mg}k(1-e^{-kt/m}).$$
检验：$v(0)=0,v'(0)=g$，速度递增，极限$mg/k$是终端速度。$mg>kv$是该初值解在有限$t\ge0$上的结果，不应当作任意运动状态都必须满足的额外定律。

#### 06-08 · p586 例5

**所属单元　§6.2 一阶常微分方程** · 课件原页　[p586](slides/p-586.webp)

**English prompt**

Solve $y'=y/x+\tan(y/x)$.

**中文题意**

求解 $y'=y/x+\tan(y/x)$。

**Worked solution**

1. Put $u=y/x$ for $x\ne0$. Then $y'=u+xu'$ and the equation reduces to $x u'=\tan u$.
2. Where $\tan u\ne0$, separate $\cot u\,du=dx/x$, giving $\ln|\sin u|=\ln|x|+C_0$. Thus $\sin(y/x)=Cx$.
3. The excluded constant ratios $u=k\pi$ give $y=k\pi x$, already described by the separate branches when $C=0$. Use only intervals with $\cos(y/x)\ne0$.

**中文解析**

代$u$得$xu'=\tan u$，分离$\cot udu=dx/x$，积分$\ln|\sin u|=\ln|x|+C$，故

$$\sin(y/x)=Cx.$$
分离时除掉$\tan u=0$，对应$u=k\pi$；这些直线解$y=k\pi x$包含在$C=0$的各连续分支中。还需避开$\cos(y/x)=0$，原方程在那里无定义。

#### 06-09 · p587 例6

**所属单元　§6.2 一阶常微分方程** · 课件原页　[p587](slides/p-587.webp)

**English prompt**

Solve $(x-y\cos(y/x))dx+x\cos(y/x)dy=0$.

**中文题意**

求解 $(x-y\cos(y/x))dx+x\cos(y/x)dy=0$。

**Worked solution**

1. For $x\ne0$, a differentiable solution cannot pass through $\cos(y/x)=0$, since the equation would then force $x=0$. Divide to get $y'=y/x-\sec(y/x)$.
2. With $u=y/x$, $xu'=-\sec u$. Multiply by $\cos u$ and integrate $\cos u\,du=-dx/x$.
3. The implicit solution is $\sin(y/x)=-\ln|x|+C$, on branches where the derivative is defined.

**中文解析**

在可除以$x\cos(y/x)$的区间，$y'=y/x-1/\cos(y/x)$。

代$u$得$xu'=-\sec u$，于是$\cos udu=-dx/x$：

$$\sin(y/x)=-\ln|x|+C.$$
保留隐式解通常比强行用反正弦求$y$更自然；反正弦只表示其中部分分支。

#### 06-10 · p588 例7

**所属单元　§6.2 一阶常微分方程** · 课件原页　[p588](slides/p-588.webp)

**English prompt**

Solve $(y^2-2xy)dx+x^2dy=0$.

**中文题意**

求解 $(y^2-2xy)dx+x^2dy=0$。

**Worked solution**

1. For $x\ne0$, put $u=y/x$. Substituting $y'=u+xu'$ yields $xu'=u(1-u)$.
2. On nonconstant branches split $1/[u(1-u)]=1/u+1/(1-u)$. Integrating gives $\ln|u/(1-u)|=\ln|x|+C_0$, or $u/(1-u)=Kx$.
3. Solving and renaming the nonzero constant gives $y=x^2/(x-C)$. The equilibrium $u=1$ is $y=x$ and is included with $C=0$. Add the other equilibrium $y=0$ separately.

**中文解析**

$y'=2y/x-(y/x)^2$。

代$u$得$xu'=u-u^2$，

$$\int\frac{du}{u(1-u)}=\int\frac{dx}x\Rightarrow\ln\left|\frac u{1-u}\right|=\ln|x|+C.$$
可整理为$x(y-x)=Cy$，因此非零解为
$$y=\frac{x^2}{x-C}.$$
分离时除掉的$u=1$对应$y=x$，已包括在$C=0$内；$u=0$对应$y=0$，须另外补上。要求$x\ne0$并避开分母为0的点。课件隐式通解加上零解，才把分离时可能遗漏的分支交代完整。

#### 06-11 · p592 例8

**所属单元　§6.2 一阶常微分方程** · 课件原页　[p592](slides/p-592.webp)

**English prompt**

Solve $y'-2y/(1+x)=(1+x)^{5/2}$ on $x>-1$.

**中文题意**

在 $x>-1$ 上求解 $y'-2y/(1+x)=(1+x)^{5/2}$。

**Worked solution**

1. The integrating factor is $\mu=e^{\int-2/(1+x)\,dx}=(1+x)^{-2}$. Multiplying gives $[(1+x)^{-2}y]'=(1+x)^{1/2}$.
2. Integrate to get $(1+x)^{-2}y=\frac23(1+x)^{3/2}+C$. Thus $y=(1+x)^2[\frac23(1+x)^{3/2}+C]$.

**中文解析**

在$x>-1$，$\mu=(1+x)^{-2}$，

$$\left(\frac y{(1+x)^2}\right)'=(1+x)^{1/2}.$$
故$y=(1+x)^2[\frac23(1+x)^{3/2}+C]$。不要先把$P$看成正的$2/(1+x)$；标准形式里的符号决定积分因子。

#### 06-12 · p593 例9

**所属单元　§6.2 一阶常微分方程** · 课件原页　[p593](slides/p-593.webp)

**English prompt**

Solve $2y^2dy-y\,dx=-y\,dy+x\,dy$.

**中文题意**

求解 $2y^2dy-y\,dx=-y\,dy+x\,dy$。

**Worked solution**

1. Rearrange to $y\,dx=(2y^2+y-x)dy$. For $y\ne0$, treat $x$ as a function of $y$ and write $dx/dy+x/y=2y+1$.
2. Multiplying by $y$ gives $(yx)'=2y^2+y$, with the derivative now in $y$. Integrate: $yx=\frac23y^3+\frac12y^2+C$.
3. Therefore $x=\frac23y^2+\frac12y+C/y$ on a regular branch. The curve $y=0$ also solves the original differential form.

**中文解析**

移项得$y\,dx=(2y^2+y-x)dy$。

把$y$当自变量：

$$\frac{dx}{dy}+\frac xy=2y+1\quad(y\ne0).$$
乘积分因子$y$，$\frac d{dy}(yx)=2y^2+y$，于是
$$x=\frac23y^2+\frac12y+\frac Cy.$$
原方程另有$y=0$这一常值解，应补上。课件运算行中混写的$dx$应理解为$dy$，因为此时积分变量是$y$。本题说明有些方程对$y(x)$非线性，却对$x(y)$是线性的。

#### 06-13 · p594 例10

**所属单元　§6.2 一阶常微分方程** · 课件原页　[p594](slides/p-594.webp)

**English prompt**

In the figure, the vertical segment from $y=f(x)$ to $y=x^3$ has length equal to the area under $f$ from $0$ to $x$. Find $f(x)$.

**中文题意**

如图，$y=f(x)$ 与 $y=x^3$ 之间的竖直线段长度等于从 $0$ 到 $x$ 曲线 $f$ 下的面积。求 $f(x)$。

**Worked solution**

1. The condition is $x^3-f(x)=\int_0^x f(t)\,dt$. At $0$ it gives $f(0)=0$. Differentiate to obtain $f'+f=3x^2$.
2. Multiply by $e^x$ to get $(e^xf)'=3x^2e^x$. Two integrations by parts give $\int3x^2e^x\,dx=e^x(3x^2-6x+6)+C$.
3. Therefore $f=3x^2-6x+6+Ce^{-x}$. Using $f(0)=0$ gives $C=-6$, so $f=3x^2-6x+6-6e^{-x}$.

**中文解析**

图中上边界$x^3$、下边界$y=f(x)$，条件为$\int_0^xf(t)dt=x^3-f(x)$，即$f'+f=3x^2,f(0)=0$。

乘$e^x$后积分得

$$f=e^{-x}\left[\int3x^2e^xdx+C\right]=3x^2-6x+6+Ce^{-x}.$$
初值给$C=-6$，故$f=3x^2-6x+6-6e^{-x}$。原积分关系代$x=0$提供初值，不能只求导后忘掉它。

#### 06-14 · p596 例11

**所属单元　§6.2 一阶常微分方程** · 课件原页　[p596](slides/p-596.webp)

**English prompt**

Solve $y'+y/x=(a\ln x)y^2$ on $x>0$.

**中文题意**

在 $x>0$ 上求解 $y'+y/x=(a\ln x)y^2$。

**Worked solution**

1. The zero solution satisfies the equation. On a nonzero branch put $z=1/y$, so $z'=-y'/y^2$. Dividing by $y^2$ gives $z'-z/x=-a\ln x$.
2. Multiply by $1/x$ to obtain $(z/x)'=-a\ln x/x$. Integrate to get $z/x=C-\frac a2(\ln x)^2$.
3. Invert to find $y=1/[x(C-\frac a2(\ln x)^2)]$ where the denominator is nonzero, in addition to $y=0$.

**中文解析**

令$z=1/y$，得$z'-z/x=-a\ln x$，积分因子$1/x$，

$$\left(\frac zx\right)'=-a\frac{\ln x}x\Rightarrow z=x\left[C-\frac a2(\ln x)^2\right].$$
故
$$y=\frac1{x[C-\frac a2(\ln x)^2]}.$$
还应补$y=0$。非零解只能定义在分母不为0的连通区间上。

<a id="unit-6-3"></a>

### §6.3 高阶线性微分方程 / Higher-Order Linear Differential Equations

**课件范围　PDF p597–p628**

**知识点 / Key concepts**

**英文术语**　characteristic equation 特征方程，repeated root 重根，method of undetermined coefficients 待定系数法。

**线性方程的解结构（PDF p598–p605）**

把线性微分算子记作$L[y]=y''+P(x)y'+Q(x)y$，线性意味着$L[ay_1+by_2]=aL[y_1]+bL[y_2]$。

1. 齐次方程$L[y]=0$的解可线性叠加。但两解如果成常数倍，只有一个自由方向，不能组成二阶通解。
2. 两个线性无关的齐次解$y_1,y_2$给出$Y=C_1y_1+C_2y_2$。在标准连续系数条件下，朗斯基行列式$W=y_1y_2'-y_1'y_2$在一点非零可用于检验。
3. 非齐次方程$L[y]=f$的通解是$y=Y+y^*$，其中$Y$为对应齐次通解，$y^*$为任意一个特解。
4. 若$L[y_1^*]=f_1,L[y_2^*]=f_2$，则$L[y_1^*+y_2^*]=f_1+f_2$。同一非齐次方程两个解相减则是齐次解。

**常系数齐次方程（PDF p606–p615）**

对$y''+py'+qy=0$试$y=e^{rx}$，代入后约去非零$e^{rx}$，得到特征方程$r^2+pr+q=0$。

|特征根|实数通解|
|---|---|
|两不同实根$r_1,r_2$|$C_1e^{r_1x}+C_2e^{r_2x}$|
|二重实根$r$|$(C_1+C_2x)e^{rx}$|
|共轭根$\alpha\pm i\beta$|$e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$|

重根时两个相同指数不能独立，所以第二个解要乘$x$。复根借欧拉公式$e^{i\theta}=\cos\theta+i\sin\theta$转成实函数。

高阶推广：$k$重实根$r$给$e^{rx},xe^{rx},\dots,x^{k-1}e^{rx}$；一对$k$重复根$\alpha\pm i\beta$给$x^je^{\alpha x}\cos\beta x,x^je^{\alpha x}\sin\beta x$，$j=0,\dots,k-1$。最后独立常数的个数要等于方程阶数。

**常系数非齐次方程与待定系数法（PDF p616–p628）**

先求齐次通解$Y$，再按右端选一个足够一般的特解形式$y^*$，代入比较系数，最后$y=Y+y^*$。

**右端$e^{\lambda x}P_m(x)$。** 设$y^*=x^ke^{\lambda x}Q_m(x)$，$Q_m$为各次项系数都待定的$m$次多项式；$k$是$\lambda$作为特征根的重数，不是根则$k=0$。例如右端只有$x^2$，通常仍需设$Ax^2+Bx+C$，不能漏低次项。

**右端$e^{\lambda x}[P_l(x)\cos\omega x+P_n(x)\sin\omega x]$。** 设
$$y^*=x^ke^{\lambda x}[R_m(x)\cos\omega x+S_m(x)\sin\omega x],\quad m=\max(l,n).$$
$k$为$\lambda+i\omega$的特征根重数。即使右端只有余弦，也通常要把正弦一并设入，因为求导会混合两者。乘$x^k$是为了避免与齐次解重合，俗称共振修正。

**课件例题 / Worked examples**

#### 06-15 · p600—602 示范

**所属单元　§6.3 高阶线性微分方程** · 课件原页　[p600](slides/p-600.webp) · [p601](slides/p-601.webp) · [p602](slides/p-602.webp)

**English prompt**

Test linear dependence of $1,\sin^2x,\cos^2x$ and of $e^x,e^{-x},e^{2x}$. Explain why $\cos x,\sin x$ form a basis for $y''+y=0$.

**中文题意**

判断 $1,\sin^2x,\cos^2x$ 和 $e^x,e^{-x},e^{2x}$ 是否线性无关，并说明 $\cos x,\sin x$ 为什么能组成 $y''+y=0$ 的基础解系。

**Worked solution**

1. The trigonometric identity gives the nontrivial relation $1-\sin^2x-\cos^2x=0$.
2. For the exponentials, if $Ae^x+Be^{-x}+Ce^{2x}=0$, multiply by $e^x$ and set $t=e^x>0$, obtaining $Ct^3+At^2+B=0$ on an interval. Thus $A=B=C=0$.
3. Both sine and cosine solve $y''+y=0$ and the Wronskian equals $1$. Hence $C_1\cos x+C_2\sin x$ is the general solution.

**中文解析**

$1,\sin^2x,\cos^2x$线性相关，因为$1-\sin^2x-\cos^2x=0$；

$e^x,e^{-x},e^{2x}$线性无关。

$\cos x,\sin x$不是常数倍，给$y''+y=0$通解。

用函数比值辨别时需避开分母零点，严谨定义仍是线性组合恒等为0是否只有全零系数。

核验三个指数函数时，先假设 $Ae^x+Be^{-x}+Ce^{2x}=0$ 恒成立。乘以 $e^x$，再设 $t=e^x$，得到 $Ct^3+At^2+B=0$ 对所有 $t>0$ 成立。因此系数必须全为零。

#### 06-16 · p604 例1

**所属单元　§6.3 高阶线性微分方程** · 课件原页　[p604](slides/p-604.webp)

**English prompt**

Find the general solution of $y''+y=x$.

**中文题意**

求微分方程 $y''+y=x$ 的通解。

**Worked solution**

1. The homogeneous characteristic equation $r^2+1=0$ gives $C_1\cos x+C_2\sin x$.
2. The function $y_p=x$ gives $y_p''+y_p=x$. Add it to the homogeneous solution to obtain $y=x+C_1\cos x+C_2\sin x$.

**中文解析**

$y''+y=x$有特解$x$，对应齐次通解$C_1\cos x+C_2\sin x$，所以通解$C_1\cos x+C_2\sin x+x$。

#### 06-17 · p604 例2

**所属单元　§6.3 高阶线性微分方程** · 课件原页　[p604](slides/p-604.webp)

**English prompt**

Given three linearly independent solutions $y_1,y_2,y_3$ of the same nonhomogeneous second-order linear equation, express its general solution in terms of them.

**中文题意**

已知 $y_1,y_2,y_3$ 是同一个二阶非齐次线性微分方程的三个线性无关的解。用它们写出通解。

**Worked solution**

1. If the operator is $L$, then $L[y_j]$ is the same forcing for each $j$. Thus $y_1-y_3$ and $y_2-y_3$ solve the homogeneous equation.
2. If a linear combination of these differences vanished, it would give a linear relation between the three original solutions, so the two differences are independent.
3. Add the particular solution $y_3$ to their general combination. The result is $C_1y_1+C_2y_2+(1-C_1-C_2)y_3$.

**中文解析**

正确D：

$$y=C_1y_1+C_2y_2+(1-C_1-C_2)y_3.$$
理由：$y_1-y_3,y_2-y_3$是齐次解。若它们线性相关，将得到$y_1,y_2,y_3$的非平凡线性关系，矛盾，因此构成齐次基础解系。再加$y_3$即可。系数和为1是满足原非齐次右端的必要结构。

#### 06-18 · p605 例3

**所属单元　§6.3 高阶线性微分方程** · 课件原页　[p605](slides/p-605.webp)

**English prompt**

The functions $x,e^x,e^{2x}$ solve the same nonhomogeneous second-order linear equation. Find the solution with $y(0)=1$ and $y'(0)=3$.

**中文题意**

$x,e^x,e^{2x}$为同一二阶非齐次方程的解，求$y(0)=1,y'(0)=3$的解。

**Worked solution**

1. Use $x$ as a particular solution. The differences $e^x-x$ and $e^{2x}-x$ are homogeneous solutions, independent since at zero their values are both $1$ and their derivatives are $0$ and $1$.
2. Set $y=x+C_1(e^x-x)+C_2(e^{2x}-x)$. The initial data give $C_1+C_2=1$ and $1+C_2=3$.
3. Hence $C_2=2$, $C_1=-1$, and $y=2e^{2x}-e^x$.

**中文解析**

$$y=C_1(e^x-x)+C_2(e^{2x}-x)+x.$$
初值给$C_1+C_2=1,C_2+1=3$，所以$C_2=2,C_1=-1$，
$$y=2e^{2x}-e^x.$$
不需要先反求$p(x),q(x),f(x)$。

#### 06-19 · p611 例4

**所属单元　§6.3 高阶线性微分方程** · 课件原页　[p611](slides/p-611.webp)

**English prompt**

Solve $y''-2y'-3y=0$.

**中文题意**

求微分方程 $y''-2y'-3y=0$ 的通解。

**Worked solution**

1. Substitution of $e^{rx}$ gives $r^2-2r-3=(r-3)(r+1)=0$.
2. With distinct real roots $-1,3$, the homogeneous solution is $C_1e^{-x}+C_2e^{3x}$.

**中文解析**

$y''-2y'-3y=0$，特征$(r-3)(r+1)=0$，$y=C_1e^{-x}+C_2e^{3x}$。

#### 06-20 · p611 例5

**所属单元　§6.3 高阶线性微分方程** · 课件原页　[p611](slides/p-611.webp)

**English prompt**

Solve $y''+4y'+4y=0$.

**中文题意**

求微分方程 $y''+4y'+4y=0$ 的通解。

**Worked solution**

1. The characteristic polynomial is $(r+2)^2$, with double root $-2$.
2. For a double root use both $e^{-2x}$ and $xe^{-2x}$. Thus $y=(C_1+C_2x)e^{-2x}$.

**中文解析**

$y''+4y'+4y=0$，$(r+2)^2=0$，$y=(C_1+C_2x)e^{-2x}$。

#### 06-21 · p611 例6

**所属单元　§6.3 高阶线性微分方程** · 课件原页　[p611](slides/p-611.webp)

**English prompt**

Solve $y''+2y'+5y=0$ with real-valued solutions.

**中文题意**

求微分方程 $y''+2y'+5y=0$ 的通解。

**Worked solution**

1. Completing the characteristic square gives $(r+1)^2+4=0$, so $r=-1\pm2i$.
2. The real and imaginary parts of $e^{(-1+2i)x}$ supply the two independent real solutions. Therefore $y=e^{-x}(C_1\cos2x+C_2\sin2x)$.

**中文解析**

$y''+2y'+5y=0$，$r=-1\pm2i$，$y=e^{-x}(C_1\cos2x+C_2\sin2x)$。

#### 06-22 · p613 例7

**所属单元　§6.3 高阶线性微分方程** · 课件原页　[p613](slides/p-613.webp)

**English prompt**

Solve $y^{(5)}+y^{(4)}+2y'''+2y''+y'+y=0$.

**中文题意**

求微分方程 $y^{(5)}+y^{(4)}+2y'''+2y''+y'+y=0$ 的通解。

**Worked solution**

1. Group the characteristic polynomial into $(r+1)(r^4+2r^2+1)=(r+1)(r^2+1)^2$.
2. The simple real root gives $e^{-x}$. The pair $\pm i$ has multiplicity two, giving $\cos x,\sin x,x\cos x,x\sin x$.
3. Thus $y=C_1e^{-x}+(C_2+C_3x)\cos x+(C_4+C_5x)\sin x$.

**中文解析**

$y^{(5)}+y^{(4)}+2y'''+2y''+y'+y=0$。

特征式$(r+1)(r^2+1)^2=0$，一单实根$-1$及两对重复的$\pm i$：

$$y=C_1e^{-x}+(C_2+C_3x)\cos x+(C_4+C_5x)\sin x.$$

#### 06-23 · p614 例8

**所属单元　§6.3 高阶线性微分方程** · 课件原页　[p614](slides/p-614.webp)

**English prompt**

Solve $y^{(4)}-2y'''+5y''=0$.

**中文题意**

求微分方程 $y^{(4)}-2y'''+5y''=0$ 的通解。

**Worked solution**

1. The characteristic polynomial is $r^2(r^2-2r+5)=r^2[(r-1)^2+4]$. Its roots are $0$ twice and $1\pm2i$ once each.
2. Root zero gives $1,x$ and the pair gives $e^x\cos2x,e^x\sin2x$. Hence $y=C_1+C_2x+e^x(C_3\cos2x+C_4\sin2x)$.

**中文解析**

$y^{(4)}-2y'''+5y''=0$，特征$r^2[(r-1)^2+4]=0$，

$$y=C_1+C_2x+e^x(C_3\cos2x+C_4\sin2x).$$
根0对应$e^{0x}=1$，二重0还给$x$，不能忽略。

#### 06-24 · p614 例9

**所属单元　§6.3 高阶线性微分方程** · 课件原页　[p614](slides/p-614.webp)

**English prompt**

Solve $y^{(5)}-y^{(4)}=0$.

**中文题意**

求微分方程 $y^{(5)}-y^{(4)}=0$ 的通解。

**Worked solution**

1. The characteristic polynomial is $r^4(r-1)$. The fourfold zero gives $1,x,x^2,x^3$.
2. The simple root $1$ gives $e^x$. Combining, $y=C_1+C_2x+C_3x^2+C_4x^3+C_5e^x$.

**中文解析**

$y^{(5)}-y^{(4)}=0$，$r^4(r-1)=0$，

$$y=C_1+C_2x+C_3x^2+C_4x^3+C_5e^x.$$

#### 06-25 · p615 例10

**所属单元　§6.3 高阶线性微分方程** · 课件原页　[p615](slides/p-615.webp)

**English prompt**

Solve $y^{(4)}+2y''+y=0$.

**中文题意**

求微分方程 $y^{(4)}+2y''+y=0$ 的通解。

**Worked solution**

1. Its characteristic polynomial is $(r^2+1)^2$. Both $i$ and $-i$ have multiplicity two.
2. The real solution combines $\cos x,\sin x$ and their products with $x$. Thus $y=(C_1+C_3x)\cos x+(C_2+C_4x)\sin x$.

**中文解析**

$y^{(4)}+2y''+y=0$，$(r^2+1)^2=0$，

$$y=(C_1+C_3x)\cos x+(C_2+C_4x)\sin x.$$

#### 06-26 · p621 例1

**所属单元　§6.3 高阶线性微分方程** · 课件原页　[p621](slides/p-621.webp)

**English prompt**

Find a particular solution of $y''-2y'-3y=3x+1$.

**中文题意**

求一个特解 $y''-2y'-3y=3x+1$。

**Worked solution**

1. The characteristic roots are $3,-1$, so zero is not a root and a linear trial $y_p=Ax+B$ is enough.
2. Substituting gives $-3Ax-3B-2A=3x+1$. Match $-3A=3$ and $-3B-2A=1$ to get $A=-1$, $B=1/3$.
3. The particular solution is $-x+1/3$. For the general solution add $C_1e^{-x}+C_2e^{3x}$.

**中文解析**

$\lambda=0$不是特征根，设$y^*=ax+b$。

代入$-3ax-3b-2a=3x+1$，得$a=-1,b=1/3$，所以$y^*=-x+1/3$。

题目只问特解，若要通解再加$C_1e^{-x}+C_2e^{3x}$。

#### 06-27 · p622 例2

**所属单元　§6.3 高阶线性微分方程** · 课件原页　[p622](slides/p-622.webp)

**English prompt**

Solve $y''-5y'+6y=xe^{2x}$.

**中文题意**

求解 $y''-5y'+6y=xe^{2x}$。

**Worked solution**

1. The homogeneous roots are $2,3$. Because the forcing exponent $2$ is a simple root, set $y_p=e^{2x}v$ with $v=x(Ax+B)$.
2. Differentiate using $D(e^{2x}v)=e^{2x}(D+2)v$. The left side becomes $e^{2x}(v''-v')$, and $v''-v'=-2Ax+2A-B$.
3. Match $-2A=1$, $2A-B=0$, so $A=-1/2$, $B=-1$. The general solution is $C_1e^{2x}+C_2e^{3x}-(x^2/2+x)e^{2x}$.

**中文解析**

根2、3，$\lambda=2$为单根，设$y^*=x(ax+b)e^{2x}$。

用移位计算：若$y=e^{2x}v$，左边变$e^{2x}(v''-v')$。

取$v=ax^2+bx$，得$-2ax+2a-b=x$，所以$a=-1/2,b=-1$。

$$y=C_1e^{2x}+C_2e^{3x}-(x^2/2+x)e^{2x}.$$

#### 06-28 · p623 例3

**所属单元　§6.3 高阶线性微分方程** · 课件原页　[p623](slides/p-623.webp)

**English prompt**

Solve $y''-2y'+y=4xe^x$.

**中文题意**

求解 $y''-2y'+y=4xe^x$。

**Worked solution**

1. The characteristic equation is $(r-1)^2=0$, so $y_h=(C_1+C_2x)e^x$. For the forcing use $y_p=e^xv$ with $v=x^2(Ax+B)$ because $1$ is a double root.
2. Substitution reduces the left side to $e^xv''$, so $6Ax+2B=4x$. This gives $A=2/3$, $B=0$.
3. Add the homogeneous solution to $\frac23x^3e^x$.

**中文解析**

根1为二重，设$y^*=x^2(ax+b)e^x$。

移位后左边$e^xv''$，故$6ax+2b=4x$，$a=2/3,b=0$。

$$y=(C_1+C_2x)e^x+\frac23x^3e^x.$$

#### 06-29 · p624 例4

**所属单元　§6.3 高阶线性微分方程** · 课件原页　[p624](slides/p-624.webp)

**English prompt**

Solve $y'''+3y''+2y'=1$ with $y(0)=y'(0)=y''(0)=0$.

**中文题意**

求解初值问题 $y'''+3y''+2y'=1$，其中 $y(0)=y'(0)=y''(0)=0$。

**Worked solution**

1. The characteristic polynomial $r(r+1)(r+2)$ gives $y_h=C_1+C_2e^{-x}+C_3e^{-2x}$. Zero is simple, so try $y_p=Ax$. Its left side is $2A$ and $A=1/2$.
2. Apply the initial conditions to get $C_1+C_2+C_3=0$, $-C_2-2C_3+1/2=0$, and $C_2+4C_3=0$.
3. The last equation gives $C_2=-4C_3$. The second then gives $C_3=-1/4$, hence $C_2=1$, $C_1=-3/4$. The final solution is $-\frac34+e^{-x}-\frac14e^{-2x}+x/2$.

**中文解析**

根0、$-1$、$-2$。

右端常数对应$\lambda=0$单根，设$y^*=bx$，$2b=1$。

通解$C_1+C_2e^{-x}+C_3e^{-2x}+x/2$，初值给

$$C_1+C_2+C_3=0,\quad-C_2-2C_3+1/2=0,\quad C_2+4C_3=0.$$
解得$C_1=-3/4,C_2=1,C_3=-1/4$：
$$y=-\frac34+e^{-x}-\frac14e^{-2x}+\frac x2.$$

#### 06-30 · p626 例5

**所属单元　§6.3 高阶线性微分方程** · 课件原页　[p626](slides/p-626.webp)

**English prompt**

Find a particular solution of $y''+y=x\cos2x$.

**中文题意**

求一个特解 $y''+y=x\cos2x$。

**Worked solution**

1. The roots are $\pm i$, so there is no resonance at $2i$. Try $y_p=(Ax+B)\cos2x+(Cx+D)\sin2x$.
2. The cosine coefficient in $y_p''+y_p$ is $-3Ax-3B+4C$. The sine coefficient is $-3Cx-3D-4A$.
3. Matching the $x$ terms gives $A=-1/3$ and $C=0$. Then $B=0$ and $D=4/9$, yielding $y_p=-x\cos2x/3+4\sin2x/9$.

**中文解析**

$\pm2i$不是根，设$y^*=(ax+b)\cos2x+(cx+d)\sin2x$。

代入比较$x\cos2x,\cos2x,x\sin2x,\sin2x$系数，得$a=-1/3,b=c=0,d=4/9$，

$$y^*=-\frac x3\cos2x+\frac49\sin2x.$$

代入后，余弦前的系数是 $-3ax-3b+4c$，正弦前的系数是 $-3cx-3d-4a$。比较含 $x$ 的项得到 $a=-1/3,c=0$，再比较常数项得到 $b=0,d=4/9$。

#### 06-31 · p627 例6

**所属单元　§6.3 高阶线性微分方程** · 课件原页　[p627](slides/p-627.webp)

**English prompt**

Solve $y''+9y=18\cos3x-30\sin3x$.

**中文题意**

求解 $y''+9y=18\cos3x-30\sin3x$。

**Worked solution**

1. The characteristic roots are $\pm3i$. Use $y_p=xu$ where $u=A\cos3x+B\sin3x$ solves the homogeneous equation.
2. Since $(xu)''+9xu=2u'$ for such $u$, the coefficients are $6B$ for cosine and $-6A$ for sine. Matching gives $B=3$, $A=5$.
3. The general solution is $C_1\cos3x+C_2\sin3x+x(5\cos3x+3\sin3x)$.

**中文解析**

$\pm3i$为单根，设$y^*=x(a\cos3x+b\sin3x)$。

代入左边为$6b\cos3x-6a\sin3x$，故$a=5,b=3$：

$$y=C_1\cos3x+C_2\sin3x+x(5\cos3x+3\sin3x).$$

#### 06-32 · p628 例7

**所属单元　§6.3 高阶线性微分方程** · 课件原页　[p628](slides/p-628.webp)

**English prompt**

Give the trial forms of particular solutions for (1) $y^{(4)}+2y''+y=\sin x$ and (2) $y^{(4)}+y''=x+e^x+3\sin x$.

**中文题意**

只写特解的待定形式。① $y^{(4)}+2y''+y=\sin x$。② $y^{(4)}+y''=x+e^x+3\sin x$。

**Worked solution**

1. (1) The characteristic polynomial is $(r^2+1)^2$. At $\pm i$ the multiplicity is two, so the trial is $x^2(A\cos x+B\sin x)$.
2. (2) The characteristic polynomial is $r^2(r^2+1)$. The polynomial forcing has exponent zero of multiplicity two and degree one, so choose $x^2(Ax+B)$. The exponential exponent $1$ is not a root, giving $Ce^x$. The sine uses the simple pair $\pm i$, giving $x(D\cos x+E\sin x)$.
3. Add the three trials to obtain $x^2(Ax+B)+Ce^x+x(D\cos x+E\sin x)$. Coefficient matching is unnecessary when only the form is requested.

**中文解析**

1. $y^{(4)}+2y''+y=\sin x$。特征$(r^2+1)^2$，$\pm i$为二重，故$y^*=x^2(a\cos x+b\sin x)$。
2. $y^{(4)}+y''=x+e^x+3\sin x$。特征$r^2(r^2+1)$。多项式右端对应二重0、$e^x$对应非根1、正弦对应单根$\pm i$，分别设后相加：
$$y^*=x^2(ax+b)+ce^x+x(d\cos x+k\sin x).$$
题目要求形式时，列出合理待定式即可；本题不必再求所有系数。

<a id="homework-a"></a>

## 作业“1.10 总习题”逐题详解

来源：作业照片中的印刷页9—11；只采用“总习题”，不把前面的各节练习混入本题单。照片上手写内容仅供核对，下面给出独立推导。按印刷小问统计，本组28题。

### 1. 填空题（印刷p9）

**(1)** $\lim_{x\to\infty}[(x+a)/(x-a)]^x=e^4$，求$a$。

取对数：$x\ln[1+2a/(x-a)]\to2a$，原极限$e^{2a}$，所以$a=2$。这类题的标准动作是幂指形式先取对数，不能直接把底数极限1代入。

**(2)** 正数$a,b,c,d$，求$\lim_n\sqrt[n]{a^n+b^n+c^n+d^n}$。

令$M=\max(a,b,c,d)$，$M^n\le a^n+b^n+c^n+d^n\le4M^n$，开$n$次方得$M\le\cdots\le4^{1/n}M$，夹逼得$M$。最大指数项控制增长速度。

**(3)** $\lim_n\sum_{k=1}^n k/(n^2+n+k)$。

因为$n^2+n+1\le n^2+n+k\le n^2+2n$，
$$\frac{n(n+1)/2}{n^2+2n}\le\sum_{k=1}^n\frac{k}{n^2+n+k}\le\frac{n(n+1)/2}{n^2+n+1}.$$
两端均趋$1/2$，故答案$1/2$。用同阶主项估计可以猜答案，夹逼则给出完整依据。

**(4)** 若$\lim_{x\to\infty}x^k\arctan(2/x^2)=2$，求$k$。

$\arctan u\sim u$，原式$\sim2x^{k-2}$。有限非零要求指数0，所以$k=2$。

**(5)** 若$\lim_{x\to2}(x^2+ax+b)/(x^2-x-2)=2$，求$a,b$。

分母$(x-2)(x+1)$，分子必须在2为0：$4+2a+b=0$。分子有因子$x-2$，写成$(x-2)(x+a+2)$，约分后的极限$(a+4)/3=2$，所以$a=2,b=-8$。

**(6)** $f(x)=(\cos x-\cos2x)/x^2$（$x\ne0$），$f(0)=k$，连续求$k$。

$\cos x=1-x^2/2+o(x^2)$，$\cos2x=1-2x^2+o(x^2)$，相减$3x^2/2+o(x^2)$，故$k=3/2$。也可用和差化积$2\sin(3x/2)\sin(x/2)$。

**(7)** $f(x)=x/[1-e^{x/(1-x)}]$在$x=1,0$的间断类型。

$x\to1^-$时指数趋$+\infty$，$f\to0$；$x\to1^+$时指数趋$-\infty$，$f\to1$，所以1是跳跃间断点。$x\to0$时$1-e^{x/(1-x)}\sim-x/(1-x)$，$f\to-1$，但原式在0无定义，因此0是可去间断点。判断类型必须算左右极限，而不是看表达式有没有指数。

**(8)** $e^{x^2}-\cos x$关于$x$是几阶无穷小？

$e^{x^2}=1+x^2+o(x^2)$，相减得$3x^2/2+o(x^2)$，所以是2阶。

### 2. 选择题（印刷p9—10）

**(1)** $f(x)=\sin(x^3+1)/(x^2+1)$，选D：有界函数。因为$|f|\le1/(1+x^2)\le1$；一般既非奇也非偶，且不具有所列周期性质。不要因分子是正弦就认为整个复合商函数周期。

**(2)** 已知$\alpha(x)/\beta(x)\to0$，选D：比值本身是无穷小。题目没有说$\alpha,\beta$各为无穷小，不能无条件说$\alpha$是比$\beta$高阶的无穷小。例如$\alpha=1,\beta=1/x$在$x\to0^+$时满足比值趋0，但$\alpha$不是无穷小。

**(3)** 哪个在指定过程中是无穷小？选D：$e^{1/x}$在$x\to0^-$时趋0。A的$|x|/x-1$左右分别0与$-2$；B在$x\to1$无界；C在$x\to0^+$趋无穷大。

**(4)** $x\to0^+$时阶数最高者选C：$x\sin\sqrt x\sim x^{3/2}$。其余：A $1-\cos\sqrt x\sim x/2$，B $\sqrt x+x^4\sim x^{1/2}$，D $x\sqrt{x+\sqrt x}\sim x^{5/4}$。趋0最快对应指数最大。

**(5)** $\lim_{x\to1}\frac{x^2-1}{x-1}e^{1/(x-1)}$，选B：不存在。前因子趋2，指数因子左趋0右趋$+\infty$。两侧不同，不能只算右侧并选无穷大。

**(6)** $\lim_{t\to0}t/\sqrt{1-\cos t}$，选D：不存在。分母$\sim|t|/\sqrt2$，右极限$\sqrt2$、左极限$-\sqrt2$。最关键是$\sqrt{t^2}=|t|$。

**(7)** $f(x)=2^x+3^x-2$，选B：与$x$同阶但不等价。展开$f=(\ln2+\ln3)x+o(x)=(\ln6)x+o(x)$，比值趋$\ln6\ne1$。

**(8)** $\ln\cos x^3$关于$x^2$的阶数，选B：3阶。因$\ln(1+u)\sim u$，$\cos x^3-1\sim-x^6/2$，所以$\ln\cos x^3\sim-(x^2)^3/2$。负系数不影响“几阶”的判断。

**(9)** 正确选B：初等函数在其定义区间内连续。A反向命题不成立，例如非初等函数也可能连续；C复合函数可能把内层不连续“抹平”（如外层常函数）；D连续函数乘不连续函数可能连续（如连续因子恒0）。

### 3. 极限计算（印刷p10—11）

**(1)** $\lim_{n\to\infty}(n^x-n^{-x})/(n^x+n^{-x})$。

参数$x$固定。$x>0$时除以$n^x$得$(1-n^{-2x})/(1+n^{-2x})\to1$；$x=0$恒0；$x<0$时除以$n^{-x}$得$(n^{2x}-1)/(n^{2x}+1)\to-1$。答案分三种情况，不能默认为$x>0$。

**(2)** $\lim_n\sin(\pi\sqrt{n^2+1})$。

令$\delta_n=\pi(\sqrt{n^2+1}-n)=\pi/(\sqrt{n^2+1}+n)\to0$。原式$=(-1)^n\sin\delta_n$，绝对值$\le|\delta_n|\to0$，故极限0。不能把$(-1)^n$单独当作有极限；应整体夹逼。

**(3)** $\lim_{x\to0}(e^x-\sqrt{1+x})/x$。

拆成$(e^x-1)/x-(\sqrt{1+x}-1)/x$，第二项有理化为$1/(\sqrt{1+x}+1)$，得$1-1/2=1/2$。

**(4)** $\lim_{x\to\pi}\sin(mx)/\sin(nx)$（整数$m,n$，$n\ne0$）。

令$t=x-\pi$，$\sin(mx)=(-1)^m\sin mt$，故极限$(-1)^{m-n}m/n$。若$m=0$结果也为0。

**(5)** $\lim_{x\to3}[1/(x-2)]^{1/(x-3)}$。

取对数$L=-\lim_{x\to3}\ln(x-2)/(x-3)=-1$，故原极限$e^{-1}$。在3附近底数为正，取对数合法。

**(6)** $\lim_n n^2(a^{1/n}-a^{1/(n+1)})$，$a>0$。

提取$a^{1/(n+1)}$，得$n^2a^{1/(n+1)}[e^{\ln a/[n(n+1)]}-1]$，括号$\sim\ln a/[n(n+1)]$，结果$\ln a$；$a=1$时原式恒0，也吻合。$0<a<1$结果为负，符合两项大小。

**(7)** 正数$a_i$，求$\lim_{x\to0}[(a_1^x+\cdots+a_n^x)/n]^{1/x}$。

设$A(x)=\frac1n\sum a_i^x$，$A(0)=1$。原极限为$\exp[\lim\ln A(x)/x]=\exp[A'(0)]$，而$A'(0)=\frac1n\sum\ln a_i$，故答案$(a_1\cdots a_n)^{1/n}$。这是幂平均在指数0处趋向几何平均的具体计算。

**(8)**
$$\lim_{x\to0}\frac{\ln(1+x+x^2)+\ln(1-x+x^2)}{\sec x-\cos x}.$$
先合并对数，乘积$(1+x+x^2)(1-x+x^2)=1+x^2+x^4$，分子$\sim x^2$。分母$\sec x-\cos x=\sin^2x/\cos x\sim x^2$，故结果1。相加的两个对数各有一阶项并发生抵消，先合并能避免低阶近似失效。

### 4. 求多项式

已知$\lim_{x\to\infty}[f(x)-x^3]/x^2=2$，$\lim_{x\to0}f(x)/x=1$。第一条件排除所有高于三次项，并给三次系数1、二次系数2，故$f=x^3+2x^2+cx+d$。第二条件给$d=0,c=1$，所以$f=x^3+2x^2+x$。必须用到$f$是多项式；对一般函数不能这样确定所有项。

### 5. 根式的线性渐近表达

若$\sqrt{x^2-x+1}-ax-b\to0$（$x\to+\infty$），先除以$x$得$a=1$。再有理化：
$$\sqrt{x^2-x+1}-x=\frac{-x+1}{\sqrt{x^2-x+1}+x}\to-\frac12,$$
故$b=-1/2$。这也说明曲线在正无穷的斜渐近线为$y=x-1/2$。

### 6. 递推数列收敛

$x_1=1,x_{n+1}=3(x_n+1)/(x_n+3)$。令$T(t)=3(t+1)/(t+3)$，$T'(t)=6/(t+3)^2>0$，且$T(\sqrt3)=\sqrt3$。归纳：$1\le x_n<\sqrt3$，因为$T$递增。并且
$$x_{n+1}-x_n=\frac{3-x_n^2}{x_n+3}>0.$$
数列单调递增且有上界，故极限存在。设$L\ge1$，递推取极限得$L=3(L+1)/(L+3)$，即$L^2=3$，由正性得$L=\sqrt3$。

必须先证明收敛，再把极限代进递推式；只解不动点方程不能证明原数列会收敛。

<a id="homework-b"></a>

## 作业“2.5 总习题”逐题详解

来源：作业照片印刷页18—20。本组按印刷小问统计27题。下面的推导独立于照片手写答案，涉及分段点时均用定义检查。

### 1. 填空题

**(1)** $f'(3)=2$，求$\lim_{h\to0}[f(3-h)-f(3)]/(2h)$。

令$k=-h$，原式$=-\frac12[f(3+k)-f(3)]/k\to-1$。导数定义中分母必须与自变量增量一致，不能直接填$f'(3)/2$。

**(2)** $f'(x_0)$存在，求$\lim_{x\to x_0}[f(x)-f(x_0)]/(\sqrt x-\sqrt{x_0})$。

有理化分母后为$[f(x)-f(x_0)]/(x-x_0)\cdot(\sqrt x+\sqrt{x_0})$，故为$2\sqrt{x_0}f'(x_0)$。根号要求$x_0\ge0$；$x_0=0$时按定义域右极限理解，结果为0。

**(3)** $f=x^n\sin(1/x)$（$x\ne0$）、$f(0)=0$，$n$正整数，问连续、可导、导数连续的范围。

连续：$|f(x)|\le|x|^n\to0$，故所有$n\ge1$成立。

可导：$f'(0)=\lim x^{n-1}\sin(1/x)$，$n\ge2$时为0，$n=1$时振荡不存在。

导数连续：非零点$f'=nx^{n-1}\sin(1/x)-x^{n-2}\cos(1/x)$。$n\ge3$时两项均趋0；$n=2$第二项振荡。故依次为$n\ge1,n\ge2,n\ge3$。

**(4)** $y=x^2+ax+b$与$2y=xy^3-1$在$(1,-1)$相切，求$a,b$。

经过该点给$1+a+b=-1$，即$a+b=-2$。隐式求导$2y'=y^3+3xy^2y'$，在点上$2y'=-1+3y'$，所以$y'=1$。抛物线导数$2+a=1$，得$a=-1,b=-1$。

**(5)** $d(\sin x/x)=\underline{\qquad}\,d(x^2)$。

左边$[(x\cos x-\sin x)/x^2]dx$，右边$d(x^2)=2x dx$，故系数$(x\cos x-\sin x)/(2x^3)$（$x\ne0$）。不要只求普通导数就停止。

### 2. 选择题

**(1)** 奇函数$f$在0可导，$F(x)=f(x)/x$在0是什么点？选B：可去间断点。奇函数给$f(0)=0$，故$\lim_{x\to0}F(x)=f'(0)$有限，但商函数在0未定义。

**(2)** $f(x)=x$（$x\le0$）、$(a+b\cos x)/x$（$x>0$），要求0处可导，选B：$a=2,b=-2$。先连续要求$a+b=0$；此时右导数
$$\lim_{x\downarrow0}\frac{a+b\cos x}{x^2}= -b/2.$$
与左导数1相等，故$b=-2,a=2$。连续条件不能跳过。

**(3)** $f=3x^3+x^2|x|$，$f^{(n)}(0)$存在的最高阶，选C：2阶。$x>0$时$f=4x^3$，$x<0$时$f=2x^3$；$f'(0)=f''(0)=0$。非零点$f''=24x$或$12x$，故$f'''(0)$右、左分别24、12，不存在。

**(4)** $f'=f^2$且任意阶可导，求$n\ge2$时$f^{(n)}$，选A：$n!f^{n+1}$。归纳：$f''=2ff'=2f^3$；若$n$阶公式成立，下一阶$=n!(n+1)f^nf'=(n+1)!f^{n+2}$。这里并不需要先解微分方程。

### 3. 计算题

**(1)** $y=\sin(mx)\cos^nx$。
$$y'=m\cos(mx)\cos^nx-n\sin(mx)\cos^{n-1}x\sin x.$$
第一项来自第一个因子求导，第二项同时用幂函数和复合函数链式法则。

**(2)** $y=\frac16\ln\frac{(x+1)^2}{x^2-x+1}+\frac1{\sqrt3}\arctan\frac{2x-1}{\sqrt3}$。

设$q=x^2-x+1$。分别求导并合并：
$$y'=\frac1{3(x+1)}-\frac{2x-1}{6q}+\frac1{2q}
=\frac1{3(x+1)}+\frac{2-x}{3q}=\frac1{x^3+1}.$$
定义域$x\ne-1$，$q>0$。反正切内层导数$2/\sqrt3$不可漏。

**(3)** $y=\sin^2[(1-\ln x)/x]$，$x>0$。令$u=(1-\ln x)/x$，$u'=(\ln x-2)/x^2$，故
$$y'=\sin\left(\frac{2(1-\ln x)}x\right)\frac{\ln x-2}{x^2}.$$

**(4)** $y=\ln(1+x)$（$x>0$）、0（$x=0$）、$\sin^2x/x$（$x<0$）。非零点直接求导；0处右差商$\ln(1+h)/h\to1$，左差商$\sin^2h/h^2\to1$，故
$$y'=\begin{cases}1/(1+x),&x>0,\\1,&x=0,\\\sin2x/x-\sin^2x/x^2,&x<0.\end{cases}$$

**(5)** $y=\sqrt{x\sin x\sqrt{1-e^x}}$。

在表达式为正、可求导的开区间作对数求导：$\ln y=\frac12\ln|x|+\frac12\ln|\sin x|+\frac14\ln(1-e^x)$，所以
$$y'=\sqrt{x\sin x\sqrt{1-e^x}}\left(\frac1{2x}+\frac12\cot x-\frac{e^x}{4(1-e^x)}\right).$$
实数根号要求$x\le0$及$x\sin x\ge0$；公式含分母，不能直接用于各个零点，需要另外检查。定义域为$\bigcup_{k=0}^{\infty}[-(2k+1)\pi,-2k\pi]$。特别是0是定义域边界，通常两侧导数不适用；若按左导数理解，因$y(x)\sim(-x)^{5/4}$，故$y'_-(0)=0$。其他非零端点处根式呈平方根型，单侧斜率不有限。

**(6)** $y=\sqrt[\varphi(x)]{\psi(x)}=\psi^{1/\varphi}$。在$\psi>0,\varphi\ne0$的区间，取对数$\ln y=\ln\psi/\varphi$：
$$y'=\psi^{1/\varphi}\left(\frac{\psi'}{\varphi\psi}-\frac{\varphi'\ln\psi}{\varphi^2}\right).$$
底数与指数都变化，不能只用常指数幂函数公式。

**(7)** $x^y=y^x$确定$y(x)$。在$x,y>0$时$y\ln x=x\ln y$，求导
$$y'\ln x+y/x=\ln y+(x/y)y'.$$
故
$$y'=\frac{\ln y-y/x}{\ln x-x/y}=\frac{xy\ln y-y^2}{xy\ln x-x^2},$$
要求分母非零。分母为0时不能用该商式判断导数，需进一步研究分支。

**(8)** $e^y+xy=e$，求$y''(0)$。

先$x=0$得$y(0)=1$。一次求导$e^yy'+y+xy'=0$，给$y'(0)=-1/e$。再次求导：
$$e^y(y')^2+e^yy''+2y'+xy''=0.$$
代入0：$1/e+ey''(0)-2/e=0$，所以$y''(0)=1/e^2$。

**(9)** $x=2te^t+1,y=t^3-3t$，求$t=1$时一、二阶导数。

$x_t=2e^t(1+t),y_t=3(t^2-1)$，所以$y_x=3(t-1)/(2e^t)$（约去$t+1$时原参数点要求$x_t\ne0$）。$t=1$给0。
$$y_{xx}=\frac{d[y_x]/dt}{x_t}=\frac{3e^{-t}(2-t)/2}{2e^t(1+t)}=\frac{3(2-t)}{4e^{2t}(1+t)}.$$
故$t=1$时$3/(8e^2)$。二阶导不是$y_{tt}/x_{tt}$。

**(10)** $x=\ln(1+t^2),y=t-\arctan t$。$y_x=t/2$，故
$$y_{xx}=\frac{1/2}{2t/(1+t^2)}=\frac{1+t^2}{4t}\quad(t\ne0).$$
$t=0$时$x_t=0$，参数公式不能直接使用；左右参数分支在$x\ge0$对应不同$y$，题式需要按分支理解。

**(11)** $y=(5-x^2)/(x^2-1)$，求$n$阶导数（$n\ge1$）。拆为$-1+2/(x-1)-2/(x+1)$，使用$(1/(x-a))^{(n)}=(-1)^nn!/(x-a)^{n+1}$：
$$y^{(n)}=2(-1)^nn!\left[\frac1{(x-1)^{n+1}}-\frac1{(x+1)^{n+1}}\right].$$

**(12)** $y=\sin^4x+\cos^4x=3/4+(1/4)\cos4x$，所以对$n\ge1$：
$$y^{(n)}=4^{n-1}\cos(4x+n\pi/2).$$
先降幂再求高阶导，比连续做乘积求导简洁得多。

**(13)** $y=a+\ln(xy)+e^{x+y}$，求$dy$。

两边取微分：$dy=dx/x+dy/y+e^{x+y}(dx+dy)$。移项得
$$dy=\frac{1/x+e^{x+y}}{1-1/y-e^{x+y}}dx.$$
要求$xy>0$且分母不为0。$a$是常数，微分为0。

### 4. 反函数二阶导公式

已知$dx/dy=1/y'$，注意对$y$求导要再乘$dx/dy$：
$$\frac{d^2x}{dy^2}=\frac d{dy}\frac1{y'}=\frac d{dx}\frac1{y'}\cdot\frac{dx}{dy}=-\frac{y''}{(y')^3}.$$
局部反函数需$y'\ne0$。分母是三次幂，不是二次幂。

### 5. 切线在两轴截距之和

曲线$\sqrt x+\sqrt y=\sqrt a$，$a>0$。在$x,y>0$的点，$y'=-\sqrt{y/x}$，切线$Y-y=-\sqrt{y/x}(X-x)$。

令$Y=0$，横截距$X_0=x+\sqrt{xy}$；令$X=0$，纵截距$Y_0=y+\sqrt{xy}$。所以
$$X_0+Y_0=x+y+2\sqrt{xy}=(\sqrt x+\sqrt y)^2=a.$$
端点为水平或竖直切线，“两有限截距”的说法应按内点情形理解，端点可取极限延续其关系。

### 6. 拼接函数在1处有二阶导数

$F=f(x)$（$x\le1$），$F=a(x-1)^2+b(x-1)+c$（$x>1$），已知$f$在左侧有相应二阶导数。先连续给$c=f(1)$；一阶左右导数相等给$b=f'(1)$；再用$F'$的左右差商：右边为$2a$，左边为$f''(1)$，所以
$$a=\frac12f''(1),\quad b=f'(1),\quad c=f(1).$$
这里要求$f''(1)$按题目给定的左侧端点导数理解，不是额外假设整个左邻域二阶导数连续。

### 7. 与$\sin x$在原点相切的极限

$f(0)=0,f'(0)=1$，所以$f(x)/x\to1$。于是
$$\sqrt n\sqrt{f(2/n)}=\sqrt{nf(2/n)}=\sqrt{2\frac{f(2/n)}{2/n}}\to\sqrt2.$$
因为$f(2/n)/(2/n)\to1>0$，根号对充分大的$n$有意义。

### 8. 漏斗流入圆柱：相关变化率

圆锥漏斗深18cm、顶部直径12cm，故溶液深$h$时由相似三角形$r/h=6/18=1/3$，$V_{锥}=\pi h^3/27$。圆柱直径10cm，$V_{柱}=25\pi H$。液体总量守恒：
$$\frac\pi{27}h^3+25\pi H=常数.$$
对时间求导：$\pi h^2h'/9+25\pi H'=0$。$h=12,h'=-1$时
$$H'=\frac{144}{225}=\frac{16}{25}=0.64\ \mathrm{cm/min}.$$
圆柱液面应上升，所以必须为正。照片中的手写计算结果为负，不符合圆柱液面上升的方向，不能采用。圆锥公式$V=\frac13\pi r^2h$中的$1/3$不可漏。

<a id="homework-c"></a>

## 作业“3.6 总习题”逐题详解

来源：作业照片印刷页27—30。本组按印刷小问统计28题。第10题的三个不等式、第14题的两个问题分别计数。中值定理证明题保留构造函数与条件检查。

### 1. 填空题（p27）

**(1)** $\lim_{x\to0}(1+a\cos x-b\sin x)/x^2=1/2$。

分子展开$(1+a)-bx-ax^2/2+o(x^2)$。有限极限先要求常数、一阶项都为0，故$a=-1,b=0$，二阶系数恰为$1/2$。不能只匹配二阶系数而漏掉低阶项。

**(2)** $y=(ax)^3-(ax)^2-ax-a$在$x=1$取极小值。

$y'(1)=3a^3-2a^2-a=a(3a+1)(a-1)=0$。候选$a=0,-1/3,1$。$a=0$为常函数，不是本题通常所指严格极小；$y''(1)=6a^3-2a^2$，$a=-1/3$时小于0为极大，$a=1$时等于4大于0为极小，所以通常答案$a=1$。

**定义提醒：** 若老师把非严格局部极值也计入“取极小值”，常函数处处既为局部极大也为局部极小，则$a=0$也满足该宽定义。作业期望答案1采用通常考题的非平凡/严格极小理解，不能把定义差异藏起来。

### 2. 选择题（p27）

**(1)** 求$\lim_{h\to0}\{[f(a+h)-f(a)]/h-f'(a)\}/h$。二阶泰勒$f(a+h)=f(a)+f'(a)h+f''(a)h^2/2+o(h^2)$，结果$f''(a)/2$，选A。

**(2)** $y=6x+3/x-x^3$在$x=1$，选C：拐点。$y'=-3(x-1/x)^2\le0$，1两侧均递减，故不是极值；$y''=6/x^3-6x$在1两侧由正变负，故$(1,8)$是拐点。导数为0不能直接等同于极值。

**(3)** $f(0)=0,f(x)/(1-\cos x)\to a>0$，选D：在0取极小值。因$f(x)\sim ax^2/2$，非零且充分小的$x$有$f(x)>0=f(0)$。同时$f(x)/x\to0$，所以$f'(0)=0$，选项B“导数非零”错误。

**(4)** $x^2y^2+y=1,y>0$，选B：有极大值，无极小值。求导
$$y'=-\frac{2xy^2}{1+2x^2y}.$$
分母为正，故$x<0$时递增、$x>0$时递减；$x=0,y=1$为唯一极大点。$|x|\to\infty$时$y\to0$但始终正，0不被取得。

**(5)** $f''>0$于$[0,1]$，选B：$f'(1)>f(1)-f(0)>f'(0)$。拉格朗日定理使割线斜率等于某个$f'(\xi)$，而$f'$严格递增。

**(6)** $f$在0邻域二阶连续可导，$f'(0)=0$，$f''(x)/\sqrt[3]x\to a<0$，选C：$(0,f(0))$是拐点。因为$x<0$时$f''>0$，$x>0$时$f''<0$，凹凸改变。事实上$f'(x)=\frac{3a}4|x|^{4/3}+o(|x|^{4/3})<0$于两侧，函数两侧同为递减，不是极值点。

**(7)** $y=(1+e^{-x^2})/(1-e^{-x^2})$，选D：有水平与铅直渐近线。$|x|\to\infty$时$y\to1$，水平$y=1$；$x\to0$时分母$\sim x^2$、分子趋2，所以$y\to+\infty$，铅直$x=0$。

### 3. 四个极限（p27—28）

**(1)** $\lim_{x\to0}[(1+x)^{1/x}-e]/x$。

$\ln(1+x)/x=1-x/2+O(x^2)$，所以$(1+x)^{1/x}=e[1-x/2+O(x^2)]$，结果$-e/2$。本题必须保留指数的一阶修正，光知道极限是$e$不够。

**(2)** $\lim_{x\to\infty}[(2/\pi)\arctan x]^x$。

用$\arctan x=\pi/2-\arctan(1/x)$，底数$=1-2/(\pi x)+o(1/x)$。取对数极限$-2/\pi$，原极限$e^{-2/\pi}$。

**(3)**
$$\lim_{x\to0}\frac{1+x^2/2-\sqrt{1+x^2}}{(\cos x-e^{x^2})\sin x^2}.$$
根号展开到四阶：$\sqrt{1+x^2}=1+x^2/2-x^4/8+o(x^4)$，故分子$\sim x^4/8$。分母第一因子$\sim-3x^2/2$、第二因子$\sim x^2$，所以答案$-1/12$。

**(4)** $f$二阶可导，$f(x)/x\to1,f''(0)=2$，求$\lim(f(x)-x)/x^2$。

由连续性$f(0)=0$，由定义$f'(0)=1$。二阶泰勒$f=x+x^2+o(x^2)$，答案1。或者洛必达一次后用$f''(0)$的定义：$\lim[f'(x)-f'(0)]/(2x)=1$，不需要假设$f''$连续。

### 4. 配系数使其为五阶无穷小（p28）

$f=x-(a+b\cos x)\sin x=x-a\sin x-(b/2)\sin2x$。展开：
$$f=(1-a-b)x+(a/6+2b/3)x^3-(a/120+2b/15)x^5+o(x^5).$$
令一、三阶项为0，$a+b=1,a+4b=0$，解$a=4/3,b=-1/3$。五阶系数$1/30\ne0$，所以确为五阶无穷小，而不只是“至少五阶”。

### 5. 存在一点$f'(\xi)=1$（p28）

$f$在$[0,1]$连续、$(0,1)$可导，$f(0)=f(1)=0,f(1/2)=1$。

令$F=f-x$，$F(1/2)=1/2>0,F(1)=-1<0$。介值定理给$\eta\in(1/2,1)$使$F(\eta)=0$；又$F(0)=0$。在$[0,\eta]$上$F$连续、内点可导，两端相等，罗尔定理给$F'(\xi)=0$，所以$f'(\xi)=1$。

如果分别求出导数值2和$-2$后想直接用“导函数连续”，会多加题设没有的条件。导数有介值性可以另证，但这里的辅助函数法最直接。

### 6. 行列式中值定理（p29）

证明
$$\begin{vmatrix}f(a)&f(b)\\g(a)&g(b)\end{vmatrix}
=(b-a)\begin{vmatrix}f(a)&f'(\xi)\\g(a)&g'(\xi)\end{vmatrix}.$$
令$H(x)=f(a)g(x)-g(a)f(x)$，则$H(a)=0$，$H(b)$恰为左侧。$H$在闭区间连续、开区间可导，拉格朗日定理给$H(b)-H(a)=H'(\xi)(b-a)$。展开$H'$就是右侧。行列式形式看似特殊，实质是一个线性组合的普通中值定理。

### 7. 两个中间点的等式（p29）

$0\le a<b$，证明存在$\xi,\eta\in(a,b)$使$f'(\xi)=(a+b)f'(\eta)/(2\eta)$。

拉格朗日：$[f(b)-f(a)]/(b-a)=f'(\xi)$。

对$f(x)$与$g(x)=x^2$用柯西中值定理：$[f(b)-f(a)]/(b^2-a^2)=f'(\eta)/(2\eta)$。因为$\eta>a\ge0$，$2\eta\ne0$，可写商式。两式合并即得。无需除以$f'(\eta)$，因此即使它为0证明仍有效。

### 8. 二阶导数界控制端点斜率（p29）

$|f''|\le M$于$[0,1]$，$f$在内点$c$取得最大值。费马定理$f'(c)=0$。分别对$f'$在$[0,c]$、$[c,1]$用拉格朗日定理：
$$|f'(0)|=|f''(\xi_1)|c\le Mc,\quad |f'(1)|=|f''(\xi_2)|(1-c)\le M(1-c).$$
相加得$|f'(0)|+|f'(1)|\le M$。两段长度之和为1，是最终常数恰为$M$的原因。

### 9. 零点个数（p29）

$f(x)=\ln x-x/e+k,k>0,x>0$。$f'=1/x-1/e$，在$(0,e)$递增、$(e,\infty)$递减；$f(e)=k>0$。两端$x\downarrow0$与$x\to\infty$均趋$-\infty$。所以由介值定理左右各至少一个零点，再由严格单调性左右各至多一个，共**两个**。

### 10. 三个不等式（p29—30）

**(1)** $\tan x+2\sin x>3x$，$0<x<\pi/2$。

令$F=\tan x+2\sin x-3x$，$F(0)=F'(0)=0$，
$$F''=2\sin x(\cos^{-3}x-1)>0.$$
因此$F'$从0严格增加，$F'>0$；再得$F$从0严格增加，所以$F>0$。这是“差函数二阶导易判号”时的典型证明。

**(2)** 正可导函数$f,g$满足$f'g-fg'<0$，证明$x<b$时$f(x)g(b)>f(b)g(x)$。

设$H=f/g$，因$g>0$，$H'=(f'g-fg')/g^2<0$，严格递减。因此$H(x)>H(b)$，再乘正数$g(x)g(b)$即得。

**(3)** 全体实数上$1+x\ln(x+\sqrt{1+x^2})\ge\sqrt{1+x^2}$。

令$F$为左减右，注意$x+\sqrt{1+x^2}>0$，全实轴对数有意义。求导后中间项抵消：
$$F'(x)=\ln(x+\sqrt{1+x^2}).$$
$x<0$时为负，$x>0$时为正，故0是全局最小点，$F(0)=0$，结论成立，等号仅$x=0$。

### 11. 从极限反求函数的导数（p30）

$f$在0邻域二阶可导，$[\sin x+xf(x)]/x^3\to1$。写
$$f=f(0)+f'(0)x+\tfrac12f''(0)x^2+o(x^2).$$
则分子$[1+f(0)]x+f'(0)x^2+[f''(0)/2-1/6]x^3+o(x^3)$。要使商有有限极限1，依次要求
$$f(0)=-1,\quad f'(0)=0,\quad f''(0)/2-1/6=1.$$
所以$f''(0)=7/3$。展开阶数根据分母$x^3$来定。

### 12. 分段且不连续函数的极值（p30）

$f=x^{2x}$（$x>0$）、$x+2$（$x\le0$）。在$x<0$严格递增；$f(0)=2$，右极限$\lim e^{2x\ln x}=1$，所以0是跳跃间断点。

但间断并不妨碍极值：充分靠近0时，左侧$x+2<2$，右侧$x^{2x}$靠近1也小于2，所以$x=0$是严格局部极大点，极大值2。

$x>0$时$f'=2x^{2x}(\ln x+1)$，在$e^{-1}$左负右正，因此局部极小点$x=e^{-1}$，极小值$e^{-2/e}$。两侧分段均无其他极值。不能只搜$f'=0$而漏掉不可导或不连续的候选点。

### 13. 数列$n^{1/n}$的最大项（p30）

连续化$F(x)=x^{1/x}$，$F'=x^{1/x}(1-\ln x)/x^2$，于$(0,e)$递增、$(e,\infty)$递减。所以整数只需比较2、3，并考虑首项1。$2^{1/2}$与$3^{1/3}$取6次幂，分别8与9，故最大项为$3^{1/3}$，在$n=3$取得。

### 14. 射箭的两个优化问题（p30）

轨迹$y=kx-(k^3+2)x^2/300$，$k>0$，长度单位m。

**(1) 最大水平射程。** 落地点除$x=0$外为$R(k)=300k/(k^3+2)$。求导
$$R'=\frac{600(1-k^3)}{(k^3+2)^2}.$$
$k<1$正、$k>1$负，所以$k=1$给最大射程100m。

**(2) 距原点30m处墙上的最大高度。** 代$x=30$：$H(k)=30k-3(k^3+2)$，$H'=30-9k^2$。正根$k=\sqrt{10/3}$，二阶导$-18k<0$，是唯一最大值点；高度$20\sqrt{10/3}-6$米。此时高度为正，箭能在落地前到墙面。

两个问题优化的目标函数不同，不能把最大射程对应的$k=1$套到第二问。

### 15. 凹凸、拐点和渐近线（p30）

$y=x+2x/(x^2-1)$，定义域排除$\pm1$。
$$y'=1-\frac{2(x^2+1)}{(x^2-1)^2},\quad y''=\frac{4x(x^2+3)}{(x^2-1)^3}.$$

|区间|$y''$|形状说明|
|---|---|---|
|$(-\infty,-1)$|负|向下弯（$y''<0$）|
|$(-1,0)$|正|向上弯（$y''>0$）|
|$(0,1)$|负|向下弯|
|$(1,\infty)$|正|向上弯|

不同教材“凹”“凸”的中文叫法可能不一致，答题建议同时写二阶导符号。0处连续且凹凸改变，唯一拐点$(0,0)$；$\pm1$虽然也分隔凹凸区间，但曲线在那里没有点，不能称拐点。

$x\to\pm1$时函数无界，铅直渐近线$x=\pm1$。$x\to\pm\infty$时$y-x=2x/(x^2-1)\to0$，斜渐近线$y=x$。没有水平渐近线。

<a id="appendix-review"></a>

## 附录 · 定理推导、英文题干与考前速查

这篇是对课件知识点的补充解释与复习建议，不是老师另行指定的考试范围，也不是额外布置的作业。例题本身见各章；本篇帮助理解为什么能使用那些方法。

## 1. 六章之间的关系

函数说明变量怎样对应；极限研究“无限接近”时的趋势；导数把极限用于瞬时变化；中值定理把某一点的导数与整个区间的变化联系起来；积分把许多小变化累加；微分方程则从变化规律反过来求函数。

例如位置$s(t)$、速度$v(t)$、加速度$a(t)$的关系是$s'=v,v'=a$。已知位置求速度，用导数；已知速度求位移，用定积分；已知$a$与$s,v$的关系并给初值，解微分方程。不要把这些章节看成彼此无关的公式集合。

## 2. 第一章几个容易被跳过的细节

**取整函数。** $[x]=\lfloor x\rfloor$是“不超过$x$的最大整数”。例如$[2.8]=2,[-0.2]=-1$；负数不是直接去掉小数部分。在整数$k$处，左极限$k-1$、右极限及点值$k$，因此跳跃且右连续。在非整数处附近为常数，连续。来源为课件p15—16的分段与取整示例。

**奇偶、周期、反函数都先看定义域。** 写出$f(-x)$之前要确认$-x$也允许输入。三角函数虽周期，乘以$x$后通常不再周期。反函数需要一一对应；正弦在全实轴不是一一对应，只在限制的主值区间上取反函数。$\arcsin(\sin x)=x$只在$[-\pi/2,\pi/2]$成立。

**无穷小是变化过程中的量。** “$10^{-100}$是无穷小”不对，它是固定正数。固定常数中只有0能在某趋向下极限为0。无穷小与无穷大的比较必须说清楚$x$趋向哪里。

**有界性与保号性是局部/最终性质。** 函数在某点有有限极限，只保证在去心邻域有界，不保证全定义域有界。若极限$A>0$，取误差$\varepsilon=A/2$，最终$A/2<f<3A/2$，故为正；这不说明$f$在远处也为正。

**等价的严格误差解释。** $\alpha\sim\alpha_0$意味着$\alpha=\alpha_0+o(\alpha_0)$。对差式若想替换成$\alpha_0-\beta_0$，真正需要的是
$$\frac{(\alpha-\alpha_0)-(\beta-\beta_0)}{\alpha_0-\beta_0}\to0.$$
一个常用充分情形是$\alpha_0/\beta_0\to c\ne1$且$c$有限非零，这时差的主项不抵消。若只知道“$\alpha$与$\beta$不等价”，但比值振荡并不断靠近1，仍不能无条件替换。课件p118的简写应在主项稳定且不抵消的语境中使用。考场上对于和差，先合并、通分或展开到首个非零项最稳妥。

## 3. 三个基础极限性质怎样证明

**唯一性。** 若同一数列既趋$A$又趋$B$且$A\ne B$，取$\varepsilon=|A-B|/3$。充分大时两种误差都小于它，但三角不等式给$|A-B|\le|A-x_n|+|x_n-B|<2|A-B|/3$，矛盾。

**收敛数列有界。** 对$\varepsilon=1$，尾部所有项满足$|x_n|<|A|+1$。前面只有有限项，取它们绝对值和$|A|+1$中的最大值就是全列上界。不能把“尾部有界”直接当全列有界而不处理有限项，但这一步很容易补齐。

**夹逼。** 若$g\le f\le h$且$g,h\to A$，给定任意误差$\varepsilon$，当输入足够接近时两侧都落在$(A-\varepsilon,A+\varepsilon)$内，中间$f$也只能在里面。形式上来自极限定义，没有额外计算技巧。

## 4. 从导数定义理解求导法则

**积法则为什么有两项？**
$$u(x+h)v(x+h)-u(x)v(x)
=[u(x+h)-u(x)]v(x+h)+u(x)[v(x+h)-v(x)].$$
除以$h$并取极限，第一项给$u'v$，第二项给$uv'$。两个因子都在变化，故各贡献一项；$u'v'$对应的是两个增量相乘，属于更高阶，不能作导数。

**链式法则的变化率解释。** $x$改变一点，先造成$u$的变化，再造成$y$变化；整体比例约为$(\Delta y/\Delta u)(\Delta u/\Delta x)$，极限给$dy/dx=(dy/du)(du/dx)$。当$\Delta u=0$时形式商不能直接约，严谨证明使用可微展开$\Delta y=f'(u)\Delta u+o(\Delta u)$。

**可导为什么必连续？** $f(x_0+h)-f(x_0)=[(f(x_0+h)-f(x_0))/h]h$。差商趋有限数，乘$h\to0$得增量趋0。反过来增量趋0不保证“除以$h$之后”仍有极限，所以连续不能推出可导。

**参数二阶导为什么要再除$x_t$？** 第一阶$y_x$已是关于$t$的函数。要对$x$再求导，算子是$d/dx=(1/x_t)d/dt$，因此$y_{xx}=(d y_x/dt)/x_t$。直接用$y_{tt}/x_{tt}$没有这样的链式关系。

## 5. 中值定理的证明骨架

**费马。** 若内点$x_0$可导且取局部极大，右差商不大于0，左差商不小于0；两者极限相等，只能为0。极小同理。尖点不可导时，两侧差商可以不同，故不能使用费马结论。

**罗尔。** 连续闭区间保证最大最小值存在。若函数为常数，任何内点导数都是0；若不是常数且两端同值，最大值或最小值至少有一个在内点取得，再用费马。

**拉格朗日。** 把原函数减去连接端点的直线：
$$F(x)=f(x)-f(a)-\frac{f(b)-f(a)}{b-a}(x-a).$$
$F(a)=F(b)=0$，罗尔给$F'(\xi)=0$，整理即割线斜率等于$f'(\xi)$。这就是证明题中“减一条直线”的来源。

**柯西。** 构造
$$H(x)=[f(b)-f(a)][g(x)-g(a)]-[g(b)-g(a)][f(x)-f(a)].$$
两端都是0，用罗尔，再整理导数，得到无须除法的柯西等式。当分母可能为0时保留交叉乘积形式更稳。

## 6. 泰勒公式不是随意截断

在$a$附近，先用常数$f(a)$匹配高度，用$f'(a)(x-a)$匹配斜率，再用$f''(a)(x-a)^2/2$匹配二阶变化。分母$2!$来自$(x-a)^2$二阶导为2；一般分母是$k!$。

做极限时，分母为$x^m$且低阶抵消，必须保留到$m$阶。误差写$o(x^m)$后除以$x^m$才趋0。若只写$O(x^m)$，除完只知有界，不一定趋0。算近似精度时应用拉格朗日余项的导数界，而不只写一个没有明确数值上界的$o$。

## 7. 为什么积分与导数互为逆过程

令$\Phi(x)=\int_a^xf(t)dt$，则
$$\frac{\Phi(x+h)-\Phi(x)}h=\frac1h\int_x^{x+h}f(t)dt.$$
$f$连续时，小区间上$f(t)$接近$f(x)$，所以右侧是$f$在小区间的平均值，趋$f(x)$。更严谨地，用积分中值定理写成$f(\xi_h)$且$\xi_h$在$x,x+h$之间；$h\to0$时$\xi_h\to x$，由连续性得到$\Phi'=f$。

若另有$F'=f$，则$(F-\Phi)'=0$，故差为常数。代$x=a$得$F(x)-\Phi(x)=F(a)$，于是$\int_a^bf=F(b)-F(a)$。这就是牛顿—莱布尼茨公式，核心是“两个原函数在一个区间上只差常数”。

## 8. 积分方法的决策顺序

第一步化简：能否展开、拆项、约分、降幂、配方？第二步找内层导数：若出现$g'/g$、$g'e^g$、$g'/(1+g^2)$等，直接凑微分。第三步看是否适合分部：多项式与指数/三角、对数、反三角的乘积。第四步处理特殊结构：根号换元、有理式部分分式、三角有理式万能代换。

定积分还应更早检查奇偶、周期和区间对称，因为它们可能让原函数计算完全省掉。反常积分则必须在所有这些操作前先标出瑕点，并分别检查收敛。

不定积分求完后对答案求导；定积分另做符号、界和几何检查；应用题做单位检查。这些检查针对不同错误，不能相互替代。

## 9. 一阶线性方程的积分因子推导

$y'+Py=Q$。希望乘某个$\mu$，使左边为$(\mu y)'=\mu y'+\mu'y$，因此需要$\mu'=P\mu$。分离得到$\mu=e^{\int Pdx}$（取一个非零因子即可）。乘入原式后积分：$\mu y=\int\mu Qdx+C$。所以公式内外的指数和正负号都是由乘积求导决定的。

待定系数法中乘$x^k$也有类似逻辑：齐次方程已有的函数会被算子消成0，不能用它去产生非零右端；乘$x$或$x^2$后才脱离重复解空间。

## 10. 常见英文题干对应动作

|课件英文|中文|应该写什么|
|---|---|---|
|Evaluate / Find the limit|求极限|先判类型，再化简或用定理|
|Use the definition to prove|用定义证明|写任意误差、选择$N$或$\delta$并检验|
|Discuss continuity / differentiability|讨论连续/可导|点值、左右极限或左右差商|
|Tangent / normal line|切线/法线|点坐标、斜率、直线方程|
|General / particular solution|通解/特解|任意常数是否保留，是否用初值确定|
|Increasing / decreasing interval|增/减区间|定义域分段与一阶导符号表|
|Local / absolute extrema|极值/最值|局部变号，或候选加端点比较|
|Inflection point|拐点|坐标且两侧凹凸变化|
|Convergent / divergent integral|积分收敛/发散|瑕点或无限端的独立极限|
|Area / volume / arc length / work|面积/体积/弧长/功|先写对应微元再积分|

## 11. 学习顺序与自测（建议）

若基础薄弱，每一章按“概念—课件例题—遮住解答重做—作业总习题”的顺序。看到解答后觉得懂，不等于能独立做；重做时至少写出选择方法的理由。

可分成八次完整复习：函数与极限；连续与定义证明；求导与微分；中值定理与泰勒；导数应用；不定积分；定积分与应用；微分方程与综合回顾。第1—3章配合本资料83个作业小问；第4—6章照片没有总习题，直接重做对应课件例题。此顺序是学习建议，不代表老师的考试权重。

每题自测四件事：我能否复述题意？能否独立说出选法理由？能否写出关键步骤而不看答案？能否解释定理条件、定义域、单位或漏解检查？四项都能完成，才算掌握。

## 12. 考前最需要防的错误

|错误|正确检查|
|---|---|
|把两个发散项分别求值再相减|先通分、有理化或合并对数|
|等价替换用于抵消的加减项|展开到首个不抵消项|
|看到$0/0$就不停洛必达|每一步重查类型与条件|
|分段点代入各段导数判断可导|先连续，再算左右差商|
|$f'=0$就宣布极值|看变号；最值还要比较端点|
|$f''=0$就宣布拐点|检查连续和凹凸改变|
|参数二阶导写成二阶导数之比|对一阶导再按链式法则求导|
|换元后仍用旧上下限|变量、微分、端点一起换|
|根号平方直接去根号|先写绝对值再判符号|
|对称反常积分两边抵消|左右独立收敛后才可相加|
|积分面积保留负值|用上减下或绝对值并分段|
|微分方程分离后漏零解|所有除掉的因子为0时回原式检查|
|非齐次特解与齐次解重复|按特征根重数乘$x^k$|
|会背公式但解释不出变量|写清每个量的含义、区间和单位|

### 各章解题自查

**第1章自查**

1. 每个极限都写清趋向，尤其是0、无穷、左侧、右侧。
2. 先直接代入判断是否为未定式，再决定因式分解、有理化、等价或夹逼。
3. 求递推极限前先证单调有界，选根时用原数列的范围。
4. 连续性比较点值，间断分类比较左右极限。
5. 存在性证明写出连续区间及端点符号；“至少一个”不能写成“唯一”。

**第2章自查**

分段点用定义；复合函数逐层乘；隐函数每次碰到 $y$ 都考虑 $y'$；参数二阶导再除一次 $x'(t)$；幂指先取对数；相关变化率先建模再代数值；微分结果带上 $dx$。

**第4章自查**

先化简、拆项和查表；有内层导数就凑微分；根号阻碍就换元；积中一项求导会简化就分部；有理式做长除和部分分式。最后把答案求导，能恢复被积函数才是有效检验。

**第5章自查**

1. 先看区间内有没有分段点、无定义点、变号点、瑕点。
2. 看是否能用奇偶、周期、端点对称，常比找原函数更快。
3. 变限求导先写“上代乘上导、下代乘下导后相减”。
4. 换元同时处理积分变量、微分、两端点，根号平方先写绝对值。
5. 反常积分先判收敛；内部瑕点两侧各算，不把$+\infty$和$-\infty$相加。
6. 答案做符号检查：正函数在正向区间积分不应为负；面积、路程不应为负。

**第6章自查**

1. 原方程几阶？最后有几个独立常数？
2. 解是在什么区间上？是否除过$x,y,\cos(y/x)$等可能为0的量？
3. 分离变量、伯努利换元后，是否漏了零解或平衡解？
4. 待定特解是否和齐次解重合？应乘$x$还是$x^2$？
5. 求导代回原方程，右端是否完全吻合？有初值时再检查初值。代回是微分方程最可靠的最后验证。
