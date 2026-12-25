## 期末冲刺｜先认题，再动笔

**电磁场理论 · 12 月 23 日新增资料独立册**　P1–P4 是扫描全能王 PDF 的页码，W1–W10 是新增微信照片按文件名排序的编号。末尾逐页附底稿。英文标「整理」的题目由标题、图和已有算式补全，原始照片有完整题干的则按原文排版，补标单位、标点和省略词。以下顺序是复习建议，不能据此认定考试分值。

|扫描稿清单|对应内容|从哪里练|
|---|---|---|
|1 Ampere / Biot–Savart|磁静场与方向|02–04，W6–7|
|2 Find R, L, G, C|传输线的单位长度参数|05–09，W1–2|
|3 Find τ|连续性与弛豫|10，W3|
|4 Displacement current|充电电容与全电流|11，W3|
|5 Dipole moment|磁性来源与氢原子|12，P4|
|6 Maxwell equations|从积分式到波动方程|13–14，W3–4|
|7 Polarization|极化角、旋向|22–23，W10|
|8 Reflection coefficient|正入射、斜入射|15，18–21，W4–5、W8–9|
|9 Find E, H|空气波、有损波及界面|16–21，W5–9|

### 先做六题，再补推导

闭卷先做 03、04、16、17、18、22 的题干。做不下去，写出卡在哪一步。例如看到 $e^{-30x}$ 却把阻抗写成 $377\,\Omega$，应回 14 和 17 查传播常数。做完再回 24 对照检查。

> **全册约定**　时间因子 $e^{j\omega t}$，相量取峰值，空间坐标用 m，时间用 s。$\hat x,\hat y,\hat z$ 为右手坐标轴。空气按真空，$c\simeq3\times10^8$ m/s，$\eta_0\simeq120\pi\,\Omega$。带撇号的线参数表示每米。印刷页码与网页节号一致。

## 直导线｜同一个场为什么能算两遍

**P1 · Ampere Theorem and Biot–Savart–Laplace Theorem · 整理**

> **EN** An infinitely long straight wire in free space carries a steady current $I$. Find the magnetic flux density at perpendicular distance $r$ using both Ampère’s law and the Biot–Savart law. Evaluate the integral explicitly.
>
> **中** 真空中无限长直导线通恒流，分别用安培环路定律和毕奥–萨伐尔定律求距轴 $r$ 处的磁感应强度，并算出辅助积分。

### ① 环路法的关键在于对称性

取电流沿 $+z$。绕轴旋转、沿轴平移，源都不变。磁场沿同心圆切线，同一半径上大小相同。于是 $\mathbf B\cdot d\boldsymbol\ell=B\,d\ell$，且 $B$ 能提出积分号。

$$\oint\mathbf B\cdot d\boldsymbol\ell=B(2\pi r)=\mu_0 I,\qquad \mathbf B=\hat\phi\,\frac{\mu_0 I}{2\pi r}.$$

### ② 电流元法的关键在于区分两段距离

令场点为 $(r,0,0)$，源点为 $(0,0,z')$。斜距 $R=\sqrt{r^2+z'^2}$。叉乘 $d\boldsymbol\ell\times\mathbf R=\hat z\,dz'\times(r\hat x-z'\hat z)=r\,dz'\hat y$，所以各元同向。若用单位矢量，分母是 $R^2$，再乘 $\sin\theta=r/R$ 才出现三次方。

$$B=\frac{\mu_0 Ir}{4\pi}\int_{-\infty}^{\infty}\frac{dz'}{(r^2+z'^2)^{3/2}}.$$

令 $z'=r\tan u$，则 $dz'=r\sec^2u\,du$，分母为 $r^3\sec^3u$。上下限变为 $\pm\pi/2$。这里 $u$ 是换元角，别和原图电流元夹角混用。

$$\int_{-\pi/2}^{\pi/2}\frac{\cos u}{r^2}\,du=\frac{2}{r^2},\qquad B=\frac{\mu_0 Ir}{4\pi}\frac{2}{r^2}=\frac{\mu_0 I}{2\pi r}.$$

**迁移**　直线有足够对称性才方便用第一法。下一题的有限圆弧缺少整圈对称性，直接从第二法开始。

## 原题 1｜扇环中心的磁场到底朝哪边

**W6 · Problem 1 · 原文末句缺少动词，方括号按解答补出。**

> **EN** The loop shown in the figure consists of radial lines and segments of circles whose centers are at point P. [Find the magnetic flux density at P] in terms of $a,b,\theta$ and $I$.
>
> **中** 导线由以 P 为圆心的两段圆弧和径向直线组成。内半径 $a$，外半径 $b>a$，张角 $\theta$，电流沿外弧顺时针，沿内弧逆时针。求 P 点磁感应强度的大小和方向。

![W6 · 原图箭头与题干，P 在右侧](images/arc.jpg)

### ① 先划掉两条径向边

从电流元指向 P 的矢量与径向边平行或反平行，所以 $\sin 0=\sin\pi=0$。图中若有沿同一直线伸出的引线，也作相同处理。圆弧上则始终垂直，且半径固定。

$$B_R=\frac{\mu_0 I}{4\pi R^2}\int_0^{R\theta}d\ell
=\frac{\mu_0 I\theta}{4\pi R}.$$

弧长 $R\theta$ 要用弧度。整圈令 $\theta=2\pi$ 就回到 $\mu_0 I/(2R)$，可以检查有没有漏掉 $2\pi$。

### ② 用同一个正方向做带符号加法

取出纸面为 $+\hat n$。沿外弧电流弯曲右手四指，拇指入纸面。内弧相反，且半径小，所以贡献更强。

$$\mathbf B_P=\hat n\frac{\mu_0 I\theta}{4\pi}\left(\frac1a-\frac1b\right)\quad\text{（出纸面）}.$$

> **原稿核对**　若选入纸面为正，照片的 $1/b-1/a$ 为负，实际仍然出纸面。末句 pointing inward 与图示箭头冲突。若试卷把箭头反过来，结果整体反号。令 $a\to b$，两项相消。

## 原题 2｜两根反向电流为什么相加

**W6 题干 → W7 顶部答案 · Problem 2**

> **EN** Two infinitely long parallel wires are carrying 6 A currents in opposite directions. Determine the magnetic flux density at point P. From the figure, the wires are 2 m apart and P is between them, 0.5 m from the left wire.
>
> **中** 两根无限长平行导线相距 2 m，电流均为 6 A，左线向上，右线向下。P 在中间，距左线 0.5 m。求 P 处的磁感应强度。

![W6 · 两根线的箭头、间距和 P 点](images/pair.jpg)

### ① 两次独立使用右手定则

令纸面向右为 $+\hat x$，向上为 $+\hat y$，出纸面为 $+\hat z$。左线看 P 在右边，右线看 P 在左边。

$$\hat y\times\hat x=-\hat z,\qquad (-\hat y)\times(-\hat x)=-\hat z.$$

电流和相对位置同时反向，叉乘方向保持不变。所以这里两个场都入纸面。若 P 移到两线外侧，两次相对位置同向，两个场才相减。

### ② 距离必须分别从导线量起

$r_1=0.5$ m，$r_2=2-0.5=1.5$ m。第 02 节已推出 $\mu_0/(2\pi)\simeq2\times10^{-7}$（SI）。

$$B_1=2\times10^{-7}\frac{6}{0.5}=2.4\times10^{-6}\ \mathrm T,$$
$$B_2=2\times10^{-7}\frac{6}{1.5}=0.8\times10^{-6}\ \mathrm T.$$
$$\boxed{\mathbf B_P=-3.2\,\hat z\ \mathrm{\mu T}}$$

**检查**　近线距离是远线的三分之一，所以贡献恰好是三倍。W7 的数值正确，答题时再补方向。若两电流改成同向向上，P 点变成入纸面 $1.6\,\mathrm{\mu T}$。

## 四个线参数｜先分清两条电流路径

**P2 · Find R, L, G, C；W1–W2 · 几种模型的 R 和 L · 整理**

> **EN** For a coaxial line, a two-wire line and a parallel-plate line, derive the series resistance and external inductance per unit length. For parallel plates, also derive the shunt conductance and capacitance from the fields.
>
> **中** 分别推导同轴、平行双线、平行板的单位长度串联电阻和外电感。再从场出发求平行板的单位长度漏电导与电容。

|量|物理路径|先求什么|最后除什么|
|---|---|---|---|
|$R'$，Ω/m|金属上去、回两路|沿线切向电场的压降|电流和长度|
|$L'$，H/m|回路夹住的磁场|穿过两导体之间的磁通|电流和长度|
|$G'$，S/m|介质中横跨间隙漏电|穿过介质的传导电流|板间电压和长度|
|$C'$，F/m|间隙电场储能|一侧导体所带正电荷|板间电压和长度|

### 先把照片中省去的表面电阻模型写明

金属电导率记 $\sigma_c$，介质电导率记 $\sigma_d$。高频良导体中电流集中在表层，趋肤深度 $\delta_s=\sqrt{2/(\omega\mu_c\sigma_c)}$。导体厚度远大于 $\delta_s$ 时，

$$R_s=\frac{1}{\sigma_c\delta_s}=\sqrt{\frac{\pi f\mu_c}{\sigma_c}},\quad K=\frac I p,\quad E_{t,\mathrm{loss}}=R_sK.$$

$p$ 是电流分布的有效周长或宽度。把同相压降沿长 $\ell$ 积分，一根导体 $V_R=R_sI\ell/p$，故 $R'_{\rm one}=R_s/p$。回路把两根相加。完整表面阻抗还有虚部，照片只取实部算损耗。

> **适用边界**　下文忽略内部电感、边缘场和明显邻近效应，介质均匀。若题目写 DC 且给金属横截面积，应改用 $R=\ell/(\sigma_c A_c)$。$G'$ 走另一条路径，不等于 $1/R'$。

## 同轴线｜为什么是对数，又为什么有两项电阻

**W1 上半 · 整理 / Coaxial line**

> **EN** A coaxial line of length $\ell$ has inner conductor radius $a$ and outer conductor inner radius $b$. Find $L,L',R,R'$ for equal surface resistance $R_s$.
>
> **中** 同轴线长 $\ell$，内导体半径 $a$，外导体内壁半径 $b$。两表面电阻相同，求整段及单位长度的外电感和电阻。

### ① 安培圆只包住内导体

半径 $a<r<b$ 时，回流在环路外。故 $2\pi rH_\phi=I$，$B_\phi=\mu I/(2\pi r)$。在外屏蔽层以外，理想等大反向电流的总和为零。

### ② 为什么不用圆截面积

磁场绕轴转，垂直于轴的圆盘法线沿轴，点乘为零。取 W1 画的纵向窄条，沿轴长 $\ell$，径向宽 $dr$，法线沿 $\hat\phi$。把所有窄条拼起来。

$$\Phi=\int_a^b\int_0^\ell\frac{\mu I}{2\pi r}\,dz\,dr
=\frac{\mu I\ell}{2\pi}[\ln r]_a^b=\frac{\mu I\ell}{2\pi}\ln\frac ba.$$
$$L=\frac{\Phi}{I},\qquad \boxed{L'=\frac L\ell=\frac{\mu}{2\pi}\ln\frac ba}.$$

### ③ 两个表面通过同一个电流

$$K_a=\frac{I}{2\pi a},\quad K_b=\frac{I}{2\pi b},\quad
V_a=R_sK_a\ell,\quad V_b=R_sK_b\ell.$$
$$R=\frac{V_a+V_b}{I},\qquad
\boxed{R'=\frac{R_s}{2\pi}\left(\frac1a+\frac1b\right)}.$$

沿闭合电流方向走，回程压降仍消耗能量。半径越小，电流挤在越窄的表面，损耗越大。若两种金属不同，两项要分别乘自己的 $R_s$。

**补全 P2 的其余参数**　线电荷 $\lambda_q$ 给出 $E_r=\lambda_q/(2\pi\epsilon r)$，故 $V=\lambda_q\ln(b/a)/(2\pi\epsilon)$。得到 $C'=2\pi\epsilon/\ln(b/a)$，把 $\epsilon$ 换成 $\sigma_d$ 得 $G'$，理由见 09。

## 平行双线｜把 W1 末行接到 W2 首行

**W1 下半 + W2 上半 · 整理 / Two-wire line**

> **EN** Two parallel wires of radius $a$, center spacing $D>2a$ and length $\ell$ carry opposite currents. Use the filament approximation to find $L'$ and $R'$.
>
> **中** 两根半径相同的导线中心距为 $D$，长度 $\ell$，电流等大反向。按笔记的轴线电流近似求单位长度外电感和交流电阻。

### ① 先写两个场，通分后才出现分子 D

从左轴量 $x$，距右轴就是 $D-x$。同第 04 节，两场在间隙内同向。积分从左导体表面 $a$ 到右导体表面 $D-a$。

$$B(x)=\frac{\mu I}{2\pi}\left(\frac1x+\frac1{D-x}\right)
=\frac{\mu ID}{2\pi x(D-x)}.$$

### ② 照片中的对数来自部分分式

$$\Phi=\ell\int_a^{D-a}B(x)\,dx
=\frac{\mu I\ell}{2\pi}\left[\ln x-\ln(D-x)\right]_a^{D-a}.$$

上限给 $\ln[(D-a)/a]$，下限给相反数。两者相减产生因子 2。对 $-\ln(D-x)$ 求导恰好是 $+1/(D-x)$。

$$L=\frac{\Phi}I,\quad L'_{\rm 笔记}=\frac{\mu}{\pi}\ln\frac{D-a}{a},\qquad
R'_{\rm 笔记}=2\frac{R_s}{2\pi a}=\frac{R_s}{\pi a}.$$

### ③ 为什么课本另一条式子长得不同

理想圆柱双线的精确外场解用 $u=\operatorname{arcosh}(D/2a)=\ln[(D+\sqrt{D^2-4a^2})/(2a)]$。等势圆柱对应的等效线源偏离轴心。于是 $L'=\mu u/\pi$，$C'=\pi\epsilon/u$，$G'=\pi\sigma_d/u$。

当 $D\gg a$，两种对数都近似 $\ln(D/a)$。距离很近时不能把照片的轴线近似当作精确解，表面电流也不再均匀。考试按题设模型写清近似。


## 平行板｜磁场叠加和沿线压降

**W2 下半 · 整理 / Parallel plates**

> **EN** Two wide parallel plates of width $w$, separation $h\ll w$ and length $\ell$ carry currents $+I$ and $-I$. Neglect fringing. Derive the external inductance and series resistance per unit length.
>
> **中** 两块宽 $w$、长 $\ell$ 的平行板间距为 $h$，电流大小相同、方向相反。忽略边缘效应，求每米外电感和串联电阻。

### ① 单板为什么有一个 2

面电流密度 $K=I/w$，单位 A/m。取矩形安培回路跨过单张无限电流片，上下两条长边各长 $s$。两侧磁场反向，积分路径也反向，两项同号。短边与场垂直。

$$2Hs=Ks,\qquad B_{\rm one}=\frac{\mu K}{2}=\frac{\mu I}{2w}.$$

两片电流方向相反，间隙内的场同向，外侧相消。因此 $B_{\rm gap}=\mu I/w$。W2 的 $2Bw$ 只用于单板，不能在叠加后再除以 2。

### ② 选垂直磁场的截面

沿电流方向走 $\ell$，再跨越板间距 $h$，围成磁通面积 $\ell h$。换成 $\ell w$ 就成了电通量面积。

$$\Phi=\int_0^\ell\int_0^h\frac{\mu I}{w}\,dy\,dx
=\frac{\mu I\ell h}{w},\qquad L=\frac{\mu\ell h}{w},\qquad \boxed{L'=\frac{\mu h}{w}}.$$

### ③ 表面电阻按两张板相加

$$E_{t,\mathrm{loss}}=R_sI/w,\quad
V_{\rm one}=R_sI\ell/w,\quad R_{\rm one}=R_s\ell/w.$$
$$R_{\rm loop}=2R_s\ell/w,\qquad\boxed{R'=2R_s/w}.$$

**看懂趋势**　加宽板，电流分散，$R'$ 变小。固定总电流时磁场也减弱，因此 $L'$ 变小。若只改变板距，理想模型中的 $R'$ 不变，但磁通面积随 $h$ 增大。

## 平行板｜从高斯柱到 C′、G′

**P2 · Firstly we consider one plate · 整理**

> **EN** Use Gauss’s law and the voltage integral to derive $C'$ and $G'$ of a parallel-plate line. Explain the single-sheet and two-sheet fields.
>
> **中** 用高斯定律和电压积分求平行板线单位长度电容、漏电导，并解释单张带电面和双板之间电场的关系。

### ① 用小柱子穿过一张均匀带电面

整板面积 $A=w\ell$，面电荷密度 $\rho_s=Q/A$。高斯柱底面积 $S$ 可以很小。侧面没有通量，两底面上的场和外法线同时反向。

$$2ES=\rho_s S/\epsilon,\qquad E_{\rm one}=\rho_s/(2\epsilon).$$

正板场向外、负板场向内。间隙内相加，得 $E=Q/(\epsilon A)$。这里先拆成两张理想电荷片。若高斯柱的一端在金属内部，那里 $E=0$，则直接有 $E_{\rm out}=\rho_s/\epsilon$，不能再乘二。

### ② 正板减负板的电势差

沿电场从正板到负板积分，得到电势降。若问终点减起点则取负号。

$$V=V_+-V_-=\int_+^-\mathbf E\cdot d\boldsymbol\ell=Eh=\frac{Qh}{\epsilon w\ell},$$
$$C=Q/V=\epsilon w\ell/h,\qquad\boxed{C'=\epsilon w/h}.$$

### ③ 相同的场换成漏电流

介质满足 $J=\sigma_d E$，穿过整板的电流 $I_d=JA$。因此 $E=I_d/(\sigma_d A)$，$V=I_d h/(\sigma_d A)$。

$$G=\frac{I_d}{V}=\frac{\sigma_d w\ell}{h},\qquad\boxed{G'=\sigma_d w/h}.$$

对于同一均匀介质，$\mathbf J=(\sigma_d/\epsilon)\mathbf D$，对同一截面求通量就有 $I_d=(\sigma_d/\epsilon)Q$。所以 $G'/C'=\sigma_d/\epsilon$。这说明第 06、07 节为什么能直接替换材料常数。P2 写 $\epsilon_0$ 是真空介电常数的特例。

## 电荷弛豫｜为什么多余体电荷指数消失

**P3 第 3 项 Find τ · W3 连续性方程 · 整理**

> **EN** Derive the continuity equation and the charge relaxation time of a homogeneous Ohmic medium. If $\rho_v(t_0)=\rho_{v0}$, find $\rho_v(t)$.
>
> **中** 由电荷守恒推出连续性方程。均匀欧姆介质在 $t_0$ 时自由体电荷密度为 $\rho_{v0}$，求之后的密度及弛豫时间。

### ① 负号由外法线决定

取固定体积 $V$，封闭面为 $S$。流出为正，内部剩余电荷就减少。用散度定理把左侧改成体积分，固定体积允许右侧微分进入积分号。

$$I_{\rm out}=\oint_S\mathbf J\cdot d\mathbf S=-\frac d{dt}\int_V\rho_v\,dV,$$
$$\int_V\left(\nabla\cdot\mathbf J+\frac{\partial\rho_v}{\partial t}\right)dV=0
\ \Rightarrow\ \nabla\cdot\mathbf J=-\frac{\partial\rho_v}{\partial t}.$$

最后一步依靠体积可任取。若某小区间内被积函数恒正，就无法对这个体积积分为零。

### ② 用两个材料关系消去场

$$\nabla\cdot\mathbf J=\nabla\cdot(\sigma\mathbf E)
=\sigma\nabla\cdot\mathbf E=\frac{\sigma}{\epsilon}\rho_v.$$

这里 $\epsilon,\sigma$ 是空间常数。若电导率随位置变，乘积求导还会出现 $\nabla\sigma\cdot\mathbf E$。

### ③ 分离变量并代初值

$$\frac{d\rho_v}{dt}=-\frac\sigma\epsilon\rho_v
\Rightarrow \ln\left|\frac{\rho_v(t)}{\rho_{v0}}\right|
=-\frac\sigma\epsilon(t-t_0).$$
$$\boxed{\rho_v(t)=\rho_{v0}e^{-(t-t_0)/\tau_c}},\qquad
\tau_c=\epsilon/\sigma=C'/G'.$$

P3 直接写 $t$ 等于选 $t_0=0$。一个时间常数后剩 $1/e=36.8\%$，剩 1% 需 $4.605\tau_c$。F/S 即秒。$\sigma=0$ 时无欧姆弛豫。多余体电荷向边界迁移，总电荷仍守恒。

## 位移电流｜电容中间没有导线，磁场从哪来

**P3 第 4 项 The derivation of displacement current · W3 · 整理**

> **EN** Derive the displacement current in a charging parallel-plate capacitor. Show why the Ampère–Maxwell law gives a consistent result for different surfaces bounded by one contour.
>
> **中** 推导充电平行板电容器中的位移电流。解释以同一闭合回路为边界，选不同跨面为什么应得到相同结果。

### ① 先想一根接到电容的导线

围绕导线画闭合圈。平坦跨面切过导线，传导电流为 $I$。把跨面鼓进理想绝缘间隙，传导电流为零。若两次只算传导电流，同一圈的磁场环量会有两个答案。

### ② 用极板电荷改写导线电流

由第 09 节，忽略边缘场，板间 $D=\epsilon E=Q/A$。当 $A,\epsilon$ 固定，

$$I=\frac{dQ}{dt}=\frac{d}{dt}\int_S\mathbf D\cdot d\mathbf S
=\epsilon A\frac{dE}{dt}=I_D.$$

又因 $E=V/h$，故 $I_D=(\epsilon A/h)dV/dt=C\,dV/dt$。电场变化就有这一项，不要求电子穿过绝缘层。

### ③ 从电荷守恒推到一般形式

$$\nabla\cdot\mathbf J_c=-\partial_t\rho_v=-\partial_t(\nabla\cdot\mathbf D)
\Rightarrow\nabla\cdot(\mathbf J_c+\partial_t\mathbf D)=0.$$

将两跨面反向拼成闭合面，总电流净通量为零，因此两跨面取一致朝向时结果相同。安培–麦克斯韦方程写成

$$\oint_C\mathbf H\cdot d\boldsymbol\ell
=\int_S(\mathbf J_c+\partial_t\mathbf D)\cdot d\mathbf S.$$

若间隙同处还有漏电，均匀时 $\oint\mathbf B\cdot d\boldsymbol\ell=\mu A(\sigma E+\epsilon\,dE/dt)$。P3 的加法限于**同一跨面**，不能把导线电流和另一跨面的理想位移电流又加一遍。正弦稳态两项比值 $|J_c|/|J_D|=\sigma/(\omega\epsilon)$，正好连接有损波。

## 磁场从哪里来｜材料磁性与氢原子磁矩

**录音 05:28–06:32 · 扫描稿 P4 第 5 项 · 第五章手稿 14–15 页 · 教材 §5-5**

> **How is a magnetic field generated? Why can a permanent magnet produce a field without an external current?** 磁场怎样产生？永磁体没有外接电流，为什么仍有磁场？

### ① 问一般磁场，答电流和变化的电场

真空中 $\nabla\times\mathbf B=\mu_0\mathbf J+\mu_0\epsilon_0\,\partial_t\mathbf E$。通电直导线周围有环形磁场。充电电容的真空间隙没有传导电流，但有变化的电场，也有磁场。若问材料，还应继续解释磁矩。

### ② 问材料磁性，答微观磁矩怎样变成宏观磁场

电子轨道运动可等效为电流环，电子自旋也有内禀磁矩，核自旋贡献通常较小。一个原子的磁矩是各项的矢量和。自旋不是小球自转。手稿中的斯特恩–盖拉赫实验用非均匀磁场分开原子束，离散束斑说明磁矩投影量子化。

$$\mathbf M=\frac{\sum_i\mathbf m_i}{\Delta V}\ (\mathrm{A/m}),\quad
\mathbf B=\mu_0(\mathbf H+\mathbf M),\quad
\mathbf M=\chi_m\mathbf H\ \text{（线性各向同性）}.$$

**为什么有的材料看不出磁性？** 原子内磁矩可能互相抵消，原子间也可能取向杂乱。铁磁体中相邻磁矩因交换作用倾向同向排列，形成磁畴。未磁化时各畴可互相抵消。加场后有利磁畴长大、磁矩转向，趋于饱和。撤场后若仍部分有序，就有剩磁，外部仍能测到磁场。

**分类速记**　抗磁（铜）感应磁矩反向，$\chi_m<0$。顺磁（铝）沿场弱取向，$\chi_m>0$ 且小。铁磁（铁、钴、镍）强、非线性、有磁滞。B–H 回线上 $H=0$ 的截距为剩磁，反向加场使 B 回零所需的场强大小为矫顽力。

### ③ 问氢原子怎样算，才用经典圆轨道模型

**EN** Estimate the orbital magnetic moment of a hydrogen electron at radius $5.29\times10^{-11}$ m. **中** 求电子速度、等效电流和轨道磁矩。

$$\frac{k_e e^2}{r^2}=\frac{m_ev^2}{r}\Rightarrow v=\sqrt{\frac{k_e e^2}{m_er}}\approx2.19\times10^6\ \mathrm{m/s}.$$

$T=2\pi r/v=1.52\times10^{-16}$ s，$I=e/T\approx1.05$ mA，$A=\pi r^2=8.79\times10^{-21}$ m²。

$$|\mathbf m|=IA=\frac{evr}{2}\approx9.27\times10^{-24}\ \mathrm{A\,m^2},\qquad \mathbf m=-\frac{e}{2m_e}\mathbf L.$$

常规电流与电子绕行反向。电子逆时针时，电流顺时针，磁矩入纸面。该模型只估算轨道贡献，不能用它推导自旋。

## 麦克斯韦方程｜先认源，再换成相量

**P4 第 6 项 Maxwell eqs (find wave equations) · W3 下半 · 整理**

> **EN** Write the four Maxwell equations in integral, differential and phasor forms. Combine conduction and displacement currents using complex permittivity.
>
> **中** 写出四条麦克斯韦方程的积分式、微分式及相量式，并用复介电常数合并传导电流和位移电流。

### ① 两个闭合面、两个有边界的面

$$\oint_{\partial V}\mathbf D\cdot d\mathbf S=\int_V\rho_v\,dV,\qquad
\oint_{\partial V}\mathbf B\cdot d\mathbf S=0.$$
$$\oint_{\partial S}\mathbf E\cdot d\boldsymbol\ell=-\int_S\partial_t\mathbf B\cdot d\mathbf S,\quad
\oint_{\partial S}\mathbf H\cdot d\boldsymbol\ell=\int_S(\mathbf J+\partial_t\mathbf D)\cdot d\mathbf S.$$

固定曲面上，第一行用散度定理，第二行用斯托克斯定理。由体积和曲面可任取，得到局部式。

$$\nabla\cdot\mathbf D=\rho_v,\quad\nabla\cdot\mathbf B=0,\quad
\nabla\times\mathbf E=-\partial_t\mathbf B,\quad
\nabla\times\mathbf H=\mathbf J+\partial_t\mathbf D.$$

### ② 均匀、线性、各向同性介质

代 $\mathbf D=\epsilon\mathbf E,\ \mathbf B=\mu\mathbf H,\ \mathbf J=\sigma\mathbf E$。因 $\partial_t e^{j\omega t}=j\omega e^{j\omega t}$，时间导数换成 $j\omega$，空间导数仍保留。

$$\nabla\cdot\tilde{\mathbf E}=\tilde\rho_v/\epsilon,\quad
\nabla\cdot\tilde{\mathbf H}=0,\quad\nabla\times\tilde{\mathbf E}=-j\omega\mu\tilde{\mathbf H},$$
$$\nabla\times\tilde{\mathbf H}=(\sigma+j\omega\epsilon)\tilde{\mathbf E}
=j\omega\underbrace{(\epsilon-j\sigma/\omega)}_{\epsilon_c}\tilde{\mathbf E}.$$

**验号**　$j\omega(-j\sigma/\omega)=+\sigma$。采用其他时间约定须成套改符号。若另有外加电流源，应在最后一式再加 $\tilde{\mathbf J}_{\rm ext}$。下一节取无外源、无自由体电荷区域。

## 波动方程｜两次旋度消去另一个场

**W4 上半 · In the free space / take curl of both sides · 整理**

> **EN** Derive the wave equations for both electric and magnetic fields. State the conditions under which the divergence terms vanish.
>
> **中** 分别推出电场和磁场的波动方程，说明何时能删掉散度项。

### ① 从法拉第定律出发消去 H

在均匀、无自由体电荷、无外加电流源的区域，$\nabla\cdot\tilde{\mathbf E}=\nabla\cdot\tilde{\mathbf H}=0$。系数与位置无关，可提出旋度。

$$\nabla\times(\nabla\times\tilde{\mathbf E})
=-j\omega\mu\,\nabla\times\tilde{\mathbf H}
=(-j\omega\mu)(j\omega\epsilon_c)\tilde{\mathbf E}
=\omega^2\mu\epsilon_c\tilde{\mathbf E}.$$

用恒等式 $\nabla\times(\nabla\times\mathbf F)=\nabla(\nabla\cdot\mathbf F)-\nabla^2\mathbf F$，左侧只剩负拉普拉斯项。两边移项得到

$$\boxed{\nabla^2\tilde{\mathbf E}+\omega^2\mu\epsilon_c\tilde{\mathbf E}=0}.$$

### ② 从安培–麦克斯韦定律消去 E

$$-\nabla^2\tilde{\mathbf H}=j\omega\epsilon_c\nabla\times\tilde{\mathbf E}
=j\omega\epsilon_c(-j\omega\mu)\tilde{\mathbf H}
\Rightarrow\nabla^2\tilde{\mathbf H}+\omega^2\mu\epsilon_c\tilde{\mathbf H}=0.$$

### ③ 回到时域，再读出传播常数

展开 $\omega^2\mu\epsilon_c=\omega^2\mu\epsilon-j\omega\mu\sigma$。因为 $(j\omega)^2=-\omega^2$，对 $\mathbf F=\mathbf E$ 或 $\mathbf H$ 都有

$$\nabla^2\mathbf F-\mu\sigma\,\partial_t\mathbf F-\mu\epsilon\,\partial_t^2\mathbf F=0.$$

W4 标题为自由空间，此时令 $\sigma=0,\epsilon=\epsilon_0,\mu=\mu_0$。若沿 $+x$ 传播，令相量正比 $e^{-\gamma x}$，两次空间微分产生 $\gamma^2$，于是 $\gamma^2=-\omega^2\mu\epsilon_c$。这就是第 17 节反推材料的起点。


## 正入射｜反射电场和磁场为什么差一个负号

**P4 第 8 项 Proof of reflection coefficient · W4 末 → W5 首 · 整理**

> **EN** A uniform plane wave in medium 1 is normally incident on medium 2 at $z=0$. Derive the electric-field reflection and transmission coefficients, assuming no surface current.
>
> **中** 均匀平面波从介质 1 沿 $+z$ 正入射到介质 2，界面无自由面电流。由边界条件推导电场反射和透射系数。

### ① 先给三列波选同一个电场参考轴

取电场沿 $\hat x$，设 $A,B,C$ 分别为入、反、透电场的复幅度。W4 的圆点、叉号表示垂直纸面的两种磁场方向。对每一列行波单独使用 $\tilde{\mathbf H}=\hat k\times\tilde{\mathbf E}/\eta$。

$$\tilde{\mathbf E}_1=\hat x(Ae^{-jk_1z}+Be^{+jk_1z}),\quad
\tilde{\mathbf H}_1=\frac{\hat y}{\eta_1}(Ae^{-jk_1z}-Be^{+jk_1z}),$$
$$\tilde{\mathbf E}_2=\hat xCe^{-jk_2z},\qquad\tilde{\mathbf H}_2=\hat y(C/\eta_2)e^{-jk_2z}.$$

反射的传播轴变成 $-\hat z$，所以 $(-\hat z)\times\hat x=-\hat y$。这是几何负号，与 $B$ 自己的相位分开算。

### ② 在 z = 0 消元

切向电场连续，切向磁场在无面电流时连续。指数在界面都等于 1。

$$A+B=C,\qquad (A-B)/\eta_1=C/\eta_2.$$
$$\eta_2(A-B)=\eta_1(A+B)\Rightarrow
(\eta_2-\eta_1)A=(\eta_2+\eta_1)B.$$
$$\boxed{\Gamma=B/A=\frac{\eta_2-\eta_1}{\eta_2+\eta_1}},\qquad
\boxed{T_E=C/A=1+\Gamma=\frac{2\eta_2}{\eta_2+\eta_1}}.$$

**反算与验算**　$\eta_2=\eta_1(1+\Gamma)/(1-\Gamma)$。同阻抗时 $\Gamma=0$，理想导体极限 $\Gamma=-1$。两侧无损时功率比 $\mathcal R=|\Gamma|^2,\ \mathcal T=(\eta_1/\eta_2)|T_E|^2$，公分母展开得 $\mathcal R+\mathcal T=1$。

## 原题 3｜已知某处正峰值，怎样定初相

**W5 Quiz → W6 首 · P4 第 9 项 Find E, H**

> **EN** The electric field of a 1 MHz plane wave travelling in the +z direction in air points along the x direction. If the field reaches a peak value of $1.2\pi$ mV/m at $t=0$ and $z=50$ m, obtain $\mathbf E$ and $\mathbf H$ as functions of time and position.
>
> **中** 空气中 1 MHz 平面波沿 $+z$ 传播，电场沿 x。在 $t=0,z=50$ m 处电场达到正峰值 $1.2\pi$ mV/m，求电场、磁场的时空表达式。

![W5 · 峰值条件与所求量](images/quiz.jpg)

### ① 先写骨架，别把峰值位置当原点

$$\omega=2\pi f=2\pi\times10^6,\quad
\lambda=c/f=300\ \mathrm m,\quad k=2\pi/\lambda=\pi/150\ \mathrm{rad/m}.$$

设 $E_x=E_0\cos(\omega t-kz+\varphi)$。固定相位时 $z$ 随时间增加，故空间项为负。代入峰值点，$E_0=1.2\pi$ mV/m 且

$$\cos(\varphi-50\pi/150)=1
\Rightarrow \varphi=\pi/3+2n\pi.$$

### ② 用相量求磁场

$$\tilde{\mathbf E}=\hat x\,1.2\pi e^{-j\pi z/150}e^{j\pi/3}\ \mathrm{mV/m},\quad
\tilde{\mathbf H}=\frac{\hat z\times\tilde{\mathbf E}}{120\pi}.$$

$\hat z\times\hat x=\hat y$。毫伏除以欧姆得到毫安，$1.2\pi/(120\pi)=0.010$。空气阻抗为实数，两场同相。

$$u=2\pi\times10^6t-\frac{\pi}{150}z+\frac{\pi}{3},$$
$$\boxed{\mathbf E=\hat x\,1.2\pi\cos u\ \mathrm{mV/m},\quad
\mathbf H=\hat y\,0.010\cos u\ \mathrm{mA/m}}.$$

**自检**　代 $z=50$ 后 $u=\omega t$。$\hat x\times\hat y=\hat z$ 符合传播方向。W6 最后一行磁场单位应为 mA/m。若只问该位置的波形，代完位置再写答案。

## 原题 4｜有损波的磁场为什么滞后 36.87°

**W7 · Problem 1 · 原文未给磁导率，按原解取非磁性 $\mu=\mu_0$。**

> **EN** The electric field of a plane wave propagating in a medium is given by $\mathbf E=\hat z\,25e^{-30x}\cos(2\pi\times10^9t-40x)$ V/m. Obtain the corresponding expression for $\mathbf H$.
>
> **中** 已知介质中的平面波电场如上，求磁场。幅值手写按 25 读取，与原解的 0.158 A/m 相符。

![W7 · 有损波电场原式](images/loss.jpg)

### ① 从两个不同的位置读出 α 和 β

$\tilde{\mathbf E}=\hat z25e^{-30x}e^{-j40x}$，所以 $\gamma=30+j40$，衰减常数 $30$ Np/m，相位常数 $40$ rad/m。沿 $+x$ 传播，磁场方向 $\hat x\times\hat z=-\hat y$。

### ② 按照片长路线求复介电常数

令 $\epsilon_c=\epsilon'-j\epsilon''$。第 14 节的 $\gamma^2=-\omega^2\mu\epsilon_c$ 展开为

$$\alpha^2-\beta^2+j2\alpha\beta=-\omega^2\mu\epsilon'+j\omega^2\mu\epsilon''.$$
$$\epsilon'=\frac{1600-900}{\omega^2\mu_0}=1.411\times10^{-11}\ \mathrm{F/m},\qquad
\frac{\epsilon''}{\epsilon'}=\frac{2400}{700}=\frac{24}{7}.$$

$1-j24/7$ 的模是 $25/7$，辐角 $-73.74^\circ$。负二分之一次幂使模变为 $\sqrt{7/25}$，角度变成正的一半。

$$\eta=\sqrt{\mu_0/\epsilon'}(1-j24/7)^{-1/2}
=157.91\angle36.87^\circ\ \Omega.$$

### ③ 用旋度式走捷径，核对相位

对指数求导产生 $-\gamma\hat x$，代法拉第定律得 $\eta=j\omega\mu/\gamma$。所以 $|\eta|=\omega\mu_0/50$，角度 $90^\circ-\arctan(40/30)$。除以阻抗时减去该角度。

$$\boxed{\mathbf H=-\hat y\,0.1583e^{-30x}\cos(2\pi10^9t-40x-36.87^\circ)\ \mathrm{A/m}}.$$

若不指定 $\mu$，幅度应保留 $25|\gamma|/(\omega\mu)$（实正 $\mu$）。不要用空气阻抗代替介质阻抗。

## 原题 5｜斜入射五问，先从指数画出三支箭头

**W8–W9 · 完整综合题 · (a)(b) 在本页，(c) 见 19，(d) 见 20，(e) 见 21。**

> **EN** A plane wave in the air with $\tilde{\mathbf E}_i=\hat y\,20e^{-j(3x+4z)}$ V/m is incident upon the planar surface of a dielectric material with $\epsilon_r=4$, and it occupies the half-space $z\ge0$. Determine (a) the polarization of the incident wave, (b) the angle of incidence, (c) the time-domain expressions for reflected electric and magnetic fields, (d) the time-domain expressions for transmitted electric and magnetic fields, and (e) the average power density carried by the wave in the dielectric medium.
>
> **中** 空气中的平面波电场相量如上，入射到占据 $z\ge0$ 的介质平面，$\epsilon_r=4$。求 (a) 入射波极化，(b) 入射角，(c) 反射电场和磁场的时域式，(d) 透射电场和磁场的时域式，(e) 介质内平均功率密度。按 W8 解法取无损、非磁性。

![界面沿 x，法线沿 z。箭头仅示方向，角度均从法线量起。](images/rays.png)

### (a) 先用波矢和法线确定入射面

指数给 $\mathbf k_i=3\hat x+4\hat z$，法线为 $\hat z$，二者张成 xz 面。电场只沿 $\hat y$，故是**线极化且为 TE（垂直极化）**。沿 y 的是电场，波沿 $\mathbf k_i$ 传播。W8 的文字方向要分清。

### (b) 分量比给角度，模长给频率

$$k_1=\sqrt{3^2+4^2}=5,\qquad\theta_i=\arctan(3/4)=36.87^\circ,\qquad\omega=ck_1=1.5\times10^9.$$

在 $z=0$ 处，三列波要对任意 $x,t$ 满足边界条件，因此频率和 $k_x$ 相同。反射只翻转法向分量，$\mathbf k_r=3\hat x-4\hat z$。透射侧 $k_2=5\sqrt4=10$，所以 $\sin\theta_t=3/10$，$\theta_t=17.46^\circ$。这就是 $k_1\sin\theta_i=k_2\sin\theta_t$。

## 斜入射 (c)｜从两条边界式求出反射场

**W8 末行 → W9 上半 · Reflected electric and magnetic fields**

### ① 写出磁场的切向分量

$\hat k_i=0.6\hat x+0.8\hat z$，$\hat k_r=0.6\hat x-0.8\hat z$。对任意 $\hat k=s\hat x+c\hat z$，有 $\hat k\times\hat y=s\hat z-c\hat x$。因此入射磁场的 x 分量为负，反射磁场的 x 系数相对其电场为正。

令 $A=20,\ B=E_{r0},\ C=E_{t0}$ 为带符号的 y 分量。在界面消去共同的 $e^{-j3x}$，用 $E_y,H_x$ 连续写出

$$A+B=C,\qquad
-\frac{\cos\theta_i}{\eta_1}A+\frac{\cos\theta_i}{\eta_1}B
=-\frac{\cos\theta_t}{\eta_2}C.$$

### ② 消元得到 TE 菲涅耳系数

把第二式乘 $-\eta_1\eta_2$，再代 $C=A+B$。把含 $B$ 的项移到右边。

$$\Gamma_\perp=\frac BA=
\frac{\eta_2\cos\theta_i-\eta_1\cos\theta_t}
{\eta_2\cos\theta_i+\eta_1\cos\theta_t}
=\frac{4-\sqrt{91}}{4+\sqrt{91}}=-0.40913.$$

这里 $\eta_1=120\pi,\ \eta_2=60\pi$，$\cos\theta_t=\sqrt{91}/10$。$B=20\Gamma_\perp=-8.1826$ V/m。负号表示电场在界面反相，不能只保留模。

### ③ 恢复反射波的时域场

令 $u_r=1.5\times10^9t-3x+4z$。$\mathbf H_r$ 先用 $(0.8\hat x+0.6\hat z)B/\eta_1$，再把 A/m 乘 1000。

$$\mathbf E_r=-8.183\hat y\cos u_r\ \mathrm{V/m},$$
$$\boxed{\mathbf H_r=-(17.36\hat x+13.02\hat z)\cos u_r\ \mathrm{mA/m}}.$$

**验方向**　$\mathbf E_r\times\mathbf H_r$ 的 x 分量为正、z 分量为负，确实离开界面。若用 $|B|$，必须在相位里补 $\pi$，不能既丢负号又不改相位。

## 斜入射 (d)｜透射波的两个磁场分量

**W9 中段 · Transmitted electric and magnetic fields**

### ① 为什么不能把 3 和 4 同时乘 2

透射波数大小翻倍，切向分量仍为 3。若写成 $6x+8z$，在 $z=0$ 会留下 $e^{-j6x}$，无法与 $e^{-j3x}$ 在整张界面匹配。法向分量取正根，让能量沿 $+z$ 进入介质。

$$k_{tz}=\sqrt{k_2^2-k_x^2}=\sqrt{100-9}=\sqrt{91}\simeq9.5394,$$
$$\hat k_t=0.3\hat x+0.95394\hat z,\qquad
u_t=1.5\times10^9t-3x-\sqrt{91}\,z.$$

### ② 由切向电场连续求透射电场

$$T_\perp=1+\Gamma_\perp=0.5908685,\quad C=20T_\perp=11.8174\ \mathrm{V/m}.$$
$$\tilde{\mathbf E}_t=11.8174\hat y e^{-j(3x+\sqrt{91}z)},\qquad
\mathbf E_t=11.8174\hat y\cos u_t\ \mathrm{V/m}.$$

### ③ 磁场先算模，再投影

$$H_{t0}=\frac{11.8174}{60\pi}=0.062693\ \mathrm{A/m}=62.693\ \mathrm{mA/m},$$
$$\hat k_t\times\hat y=0.3\hat z-0.95394\hat x.$$
$$\boxed{\mathbf H_t=(-59.81\hat x+18.81\hat z)\cos u_t\ \mathrm{mA/m}}.$$

**照片复核**　W9 先把 $0.06269$ 取成 $0.06$，所以末行约为 $18\hat z-57\hat x$。这里保留中间精度。若把 x 分量误读为 5，场就无法与波矢垂直。

### ④ 一个不用再做叉乘的检查

在界面，$E_y$ 有 $20-8.1826=11.8174$。$H_x$ 有 $-20(0.8)1000/(120\pi)-17.36\simeq-59.80$ mA/m，与透射侧一致。应匹配的是切向分量，不能把三列磁场的模直接相加。

## 斜入射 (e)｜沿波方向的功率和穿过界面的功率

**W9 末行 · Average power density in the dielectric**

### ① 时间平均为什么多一个二分之一

无损介质的行波中，电场与磁场同相。瞬时坡印廷矢量 $\mathbf S=\mathbf E\times\mathbf H$，含 $\cos^2u_t$。用 $\cos^2u=(1+\cos2u)/2$ 对一周期取平均，振荡项消失。峰值相量的一般写法为

$$\langle\mathbf S_t\rangle=\frac12\operatorname{Re}(\tilde{\mathbf E}_t\times\tilde{\mathbf H}_t^*)
=\hat k_t\frac{|C|^2}{2\eta_2}.$$

### ② 原题问介质内携带的平均功率密度

$$|\langle\mathbf S_t\rangle|=\frac{11.8174^2}{2(60\pi)}
=0.37043\ \mathrm{W/m^2},$$
$$\boxed{\langle\mathbf S_t\rangle=(0.11113\hat x+0.35337\hat z)\ \mathrm{W/m^2}}.$$

W9 用 $11.8^2/(120\pi)$ 得约 $0.369$，是提前舍入造成的差异。若问 through the interface 或 normal component，答案取 z 分量 $0.35337$ W/m²。若给的是有效值，不能再重复除 2。

### ③ 以界面为基准验算守恒

$$S_{i,n}=\frac{20^2}{2(120\pi)}\cdot0.8=0.42441\ \mathrm{W/m^2},$$
$$|S_{r,n}|=|\Gamma_\perp|^2S_{i,n}\simeq0.07104,\quad
S_{i,n}-|S_{r,n}|=0.35337\ \mathrm{W/m^2}.$$

两侧方向不同，所以比较的是法向通量。功率反射率 $\mathcal R=0.16739$，透射率 $\mathcal T=0.83261$。用场透射系数也可得到

$$\mathcal T=\frac{\eta_1}{\eta_2}\frac{\cos\theta_t}{\cos\theta_i}|T_\perp|^2.$$

**判断题**　$1+\Gamma=T_E$ 是本题切向电场的关系。$\mathcal R+\mathcal T=1$ 才是无损界面的功率关系，两套符号不可混用。


## 原题 6｜极化角计算，先处理负号和正弦

**W10 · P4 第 7 项 Polarization**

> **EN** The electric field of a plane wave propagating in a nonmagnetic medium is given by $\mathbf E(z,t)=[-\hat x\,10\sin(\omega t-kz-60^\circ)+\hat y\,30\cos(\omega t-kz)]$ V/m. Determine the polarization angles $(\gamma,\chi)$ and the direction of rotation.
>
> **中** 非磁性介质中的平面波电场如上，求极化椭圆倾角、椭圆率角及旋向。取 $+z$ 为传播方向，按课程的右旋约定回答。

![W10 · 原始题干，方括号后第一个符号是负号](images/pol.jpg)

### ① 必须把两个分量写成正幅值、同一三角函数

设 $u=\omega t-kz$。$\cos(v+90^\circ)=-\sin v$，故

$$-10\sin(u-60^\circ)=10\cos(u-60^\circ+90^\circ)=10\cos(u+30^\circ).$$

现在 $a_x=10,\ a_y=30$，$\delta_x=30^\circ,\ \delta_y=0$。按 y 减 x 得 $\delta=-30^\circ$。代 $u=0$，原式和改写式的 x 分量都为 $+8.660$，能立刻查出漏负号。

### ② 幅值比角和椭圆倾角不是同一个角

$$\psi=\arctan(a_y/a_x)=\arctan 3=71.565^\circ.$$
$$\tan 2\gamma=\tan2\psi\cos\delta,\qquad
\sin2\chi=\sin2\psi\sin\delta.$$

用 $X=a_x^2-a_y^2=-800$，$Y=2a_xa_y\cos\delta=519.615$，可避免普通反正切丢掉象限。$X<0,Y>0$，所以 $2\gamma$ 在第二象限。

$$\gamma=\tfrac12\operatorname{atan2}(Y,X)=73.498^\circ,\qquad
\chi=\tfrac12\arcsin\left(\frac{600}{1000}\sin(-30^\circ)\right)=-8.729^\circ.$$

$\chi$ 的范围为 $[-45^\circ,45^\circ]$。本题不为 0，也不为 $\pm45^\circ$，是椭圆极化。旋向及公式来由见下一页。

## 极化复核｜从轨迹推出角度，再看旋向

**W10 · Why is the wave right elliptically polarized? · 推导补充**

![固定 z，横轴 Ex，纵轴 Ey。点 0 到点 1 相隔四分之一周期，箭头表示时间增加。](images/ellipse.png)

### ① 把时间消掉，看到椭圆

令 $v=u+\delta_x$，$p=E_x/a_x=\cos v$，$q=E_y/a_y=\cos(v+\delta)$。由 $q-p\cos\delta=-\sin v\sin\delta$，平方后用 $\sin^2v=1-p^2$ 得

$$p^2+q^2-2pq\cos\delta=\sin^2\delta.$$

它对 $\delta$ 和 $-\delta$ 完全一样，所以没有时间箭头的椭圆不能唯一说明旋向。

### ② 两条极化公式怎么来

把电场投影到与 x 轴夹角为 $\gamma$ 的方向，分量为 $E_x\cos\gamma+E_y\sin\gamma$。其平方的周期平均乘 2 为

$$F=a_x^2\cos^2\gamma+a_y^2\sin^2\gamma+
2a_xa_y\cos\delta\sin\gamma\cos\gamma.$$

长轴使它最大，故 $F'=-X\sin2\gamma+Y\cos2\gamma=0$，得到上一页的 atan2 写法。设半轴长 $A\ge B$，旋转不改平方和及面积，故 $A^2+B^2=a_x^2+a_y^2$，$AB=a_xa_y|\sin\delta|$（参数矩阵行列式的绝对值）。由 $|\tan\chi|=B/A$，代入二倍角公式并按 $\sin\delta$ 赋号，即得上一页的 $\sin2\chi$。

### ③ 用时间前进一步来判方向

$u=0$ 时 $(E_x,E_y)=(8.66,30)$，$u=90^\circ$ 时为 $(-5,0)$。从 $+z$ 端迎波看是逆时针，沿 $+z$ 顺着传播方向看是顺时针。按 W10 的约定为**右旋椭圆极化**。长短轴比 $1/|\tan\chi|\approx6.51$。

## 闭卷复盘｜写完后用这张表查错

**第一轮遮住右栏，复述每一行的依据。第二轮限时独立写出六题。** 页号对应本册，点击网页侧栏即可跳页。

|题干信号|第一行写什么|核对应得结果|
|---|---|---|
|02 无限直线|安培圆或 $R^2=r^2+z'^2$|两法均为 $\mu I/(2\pi r)$|
|03 径向线和弧|径向叉积为零|按图内弧胜，出纸面|
|04 两根反向线|分别标 0.5、1.5 m|入纸面 3.2 μT|
|06 同轴|沿轴开一条径向面|磁通对数，电阻倒半径相加|
|07 双线|两段距离为 $x,D-x$|对数上下限相减有因子 2|
|08–09 平行板|磁通 $\ell h$，电通量 $\ell w$|$L'C'=\mu\epsilon$|
|10 弛豫|净流出等于内部减少|$\tau_c=\epsilon/\sigma$|
|11 位移电流|两跨面同一边界|$I_D=d\Phi_D/dt$|
|12 氢原子|库仑力提供向心力|$evr/2$，方向反轨道角动量|
|13–14 波动方程|取两次旋度|$\gamma^2=-\omega^2\mu\epsilon_c$|
|15 正入射|$A+B=C$ 和磁场连续|反射磁场多一个负号|
|16 正峰值|令总相位为 $2n\pi$|初相 $+\pi/3$|
|17 有损波|$\gamma=30+j40$|负 y，滞后 36.87°|
|18–21 斜入射|$k_x$ 不变、$k_{rz}$ 翻转|TE，透射法向 0.3534 W/m²|
|22–23 极化|先消去 x 项前的负号|73.50°、−8.73°、右旋|

> **原件索引**　25–28 是 P1–P4。29–38 是 W1–W10。照片上若只列了标题，本册的英文完整设问按相应推导整理。P4 第 9 项只提示看笔记，具体题目以 W5–W9 为准。此册限本次新增资料，原 12.23 复习课精讲仍单独保留。



## P1 原稿｜直线电流与积分换元 · 02

![P1 · 扫描全能王 2026-12-23 01.01.pdf 第 1 页](images/P1.png)


## P2 原稿｜四参数与平行板 · 05、09

![P2 · 扫描全能王 2026-12-23 01.01.pdf 第 2 页](images/P2.png)


## P3 原稿｜弛豫与位移电流 · 10–11

![P3 · 扫描全能王 2026-12-23 01.01.pdf 第 3 页](images/P3.png)


## P4 原稿｜氢原子与后四项 · 12–23

![P4 · 扫描全能王 2026-12-23 01.01.pdf 第 4 页](images/P4.png)


## W1 原稿｜同轴与双线 · 05–07

![W1 · 微信图片_2026-12-23_145418_341.jpg](images/W1.jpg)


## W2 原稿｜双线与平行板 · 07–08

![W2 · 微信图片_2026-12-23_145441_577.jpg](images/W2.jpg)


## W3 原稿｜连续性、位移与相量 · 10–13

![W3 · 微信图片_2026-12-23_145447_345.jpg](images/W3.jpg)


## W4 原稿｜双旋度与反射 · 14–15

![W4 · 微信图片_2026-12-23_145451_899.jpg](images/W4.jpg)


## W5 原稿｜界面消元与 Quiz · 15–16

![W5 · 微信图片_2026-12-23_145455_970.jpg](images/W5.jpg)


## W6 原稿｜空气波与两道磁场题 · 03–04、16

![W6 · 微信图片_2026-12-23_145501_132.jpg](images/W6.jpg)


## W7 原稿｜双线磁场与有损波 · 04、17

![W7 · 微信图片_2026-12-23_145505_533.jpg](images/W7.jpg)


## W8 原稿｜斜入射题干及系数 · 18–19

![W8 · 微信图片_2026-12-23_145509_703.jpg](images/W8.jpg)


## W9 原稿｜反射、透射与功率 · 19–21

![W9 · 微信图片_2026-12-23_145514_285.jpg](images/W9.jpg)


## W10 原稿｜极化角与旋向 · 22–23

![W10 · 微信图片_2026-12-23_145518_605.jpg](images/W10.jpg)
