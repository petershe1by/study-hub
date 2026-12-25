## 标记地图｜先看原笔迹，再看该练哪一步

**期末冲刺 · Given Equation(2) 专题**　原件共 3 页。这里按笔迹位置分成四组。图中的红色标题和印刷箭头属于原表排版。下表里「直接」指能看见笔迹，「配套」指为了会算、会证明而补的式子。复习优先级来自你的标记，不代表老师公布的分值。

|原页与标记|看到它应该会做什么|本册 / 38 页主讲义|
|---|---|---|
|P1 黑笔补写、两处波浪线|区分电通量密度、传导和位移电流密度|02–03 / 09–11|
|P1 右下红色波浪线|从电荷守恒恢复安培–麦克斯韦方程，解释电容跨面|04–05 / 10–13|
|P2 上表左上红勾|会在四列中选公式，正算和反算材料|06–09 / 14、17|
|P2 正入射栏红勾和 Proof|从三列波证明反射、透射系数，再算功率|10–12 / 15、18–21|
|P3 左上极化图红勾|按行列读图、算两角、判旋向，也能从图反推|13–15 / 22–23|

### 怎样在考场使用这份表

1. **先判对象。** 题干写 current density 就先算 A/m²，写 total current 才对面积分。写 electric field reflection coefficient 要保留符号和相位，写 reflectivity 才取模平方。
2. **再判条件。** 波沿哪个方向走？材料是否有损？角度是从法线还是界面量？场幅给的是峰值还是有效值？
3. **最后反查。** 介质表用 $\alpha,\beta$ 回代平方关系，界面用切向场连续，极化用两个时刻的电场验方向。第 16 页可闭卷自测。

> **统一约定**　采用 $e^{j\omega t}$、峰值相量，$\omega=2\pi f$。介质默认线性、各向同性，$\mu$ 为实正数。$\gamma_p$ 表示传播常数，$\gamma$ 表示椭圆倾角，$\Gamma$ 表示反射系数。三个量不能互换。原公式纸用的同一字母在不同表中会换含义。

## 黑笔补写｜为什么 D 和 E 之间还差一个 ε

**直接标记 · P1 中部**　黑笔补在电感公式旁边，内容是介质本构关系。不要把旁边的电感 $L$ 并进公式。

![P1 原笔迹 · 两行连读](images/mark-D.png)

$$\boxed{\mathbf D=\epsilon\mathbf E=\epsilon_r\epsilon_0\mathbf E}$$

|符号|物理意义|单位|
|---|---|---|
|$\mathbf E$|单位正电荷受的电场力，决定电压积分|V/m|
|$\mathbf D$|电通量密度，穿过闭合面的净通量对应自由电荷|C/m²|
|$\epsilon_0$|真空介电常数，约 $8.854\times10^{-12}$|F/m|
|$\epsilon_r$|材料介电常数与真空值之比|无量纲|

### 这条式子从哪里来

介质极化后，单位体积的电偶极矩记为 $\mathbf P$。定义 $\mathbf D=\epsilon_0\mathbf E+\mathbf P$。线性各向同性介质中 $\mathbf P=\epsilon_0\chi_e\mathbf E$，所以

$$\mathbf D=\epsilon_0(1+\chi_e)\mathbf E,\qquad \epsilon_r=1+\chi_e.$$

$\chi_e$ 是电极化率，别与第 13 页的椭圆率角 $\chi$ 混用。单位也能验算，$(\mathrm{F/m})(\mathrm{V/m})=\mathrm{C/m^2}$。

### 遇到平行板题，是先求 D 还是先求 E

给电荷 $Q$，先用包住一侧极板的高斯面。忽略边缘场，金属内部场为零，于是 $DA=Q$，$E=Q/(\epsilon A)$。给电压 $V$，先用均匀场 $E=V/h$，再得 $Q=\epsilon AV/h$，因而 $C=Q/V=\epsilon A/h$。

**辨析**　把板间填满 $\epsilon_r=4$ 的介质。断电且电荷固定时，$D$ 不变，$E,V$ 变为四分之一。接理想电压源时，$E$ 不变，$D,Q$ 变为四倍。两种题里 $C$ 都变为四倍。

## 两条黑线｜电场本身与电场变化率

**直接标记 · P1 Current Density**　上面是传导电流密度，下面是位移电流密度。两条都要会写时域和相量形式。

![P1 · 黑色波浪线分别在两条式子下方](images/mark-J.png)

$$\boxed{\mathbf J_c=\sigma\mathbf E},\qquad
\boxed{\mathbf J_d=\frac{\partial\mathbf D}{\partial t}
=\epsilon\frac{\partial\mathbf E}{\partial t}}.$$

第一条描述自由载流子定向运动。第二条来自随时间变化的电通量密度，真空也能有这一项。最后一个等号要求 $\epsilon$ 不随时间变化且可用瞬时本构关系。两项单位都是 A/m²。总电流需要再做 $\int_S\mathbf J\cdot d\mathbf S$。

### 只用一条余弦就能看清两者相位

设 $\mathbf E=\hat xE_0\cos\omega t$。代入再微分，

$$J_{cx}=\sigma E_0\cos\omega t,\quad
J_{dx}=-\omega\epsilon E_0\sin\omega t
=\omega\epsilon E_0\cos(\omega t+90^\circ).$$

电场达正峰值，传导项最大，位移项恰为零。电场向下过零，位移项取负峰。对应的相量为

$$\tilde{\mathbf J}_c=\sigma\tilde{\mathbf E},\quad
\tilde{\mathbf J}_d=j\omega\epsilon\tilde{\mathbf E},\quad
\tilde{\mathbf J}_{\rm total}=(\sigma+j\omega\epsilon)\tilde{\mathbf E}.$$

### 为什么这两条黑线会通向第二页整张表

$$p=\frac{|\tilde J_c|}{|\tilde J_d|}=\frac{\sigma}{\omega\epsilon},\qquad
f_{\rm equal}=\frac{\sigma}{2\pi\epsilon}.$$

$p$ 比较峰值，不能拿某一瞬间的两个值相除。固定材料参数时，升频会增强位移项的相对作用。$p=1$ 时两项正交，合成幅值是单项的 $\sqrt2$ 倍，绝不能直接把两个峰值相加。

## 红色波浪线｜安培环路为什么多出一项

**直接标记 · P1 右下式 (6.4)**　红线靠近面积分中的位移项。复习时把积分式、微分式及方向一并掌握。

![P1 · 红线在全电流的面积分下方](images/mark-A.png)

$$\boxed{\oint_C\mathbf H\cdot d\boldsymbol\ell=
\int_S\left(\mathbf J_c+\frac{\partial\mathbf D}{\partial t}\right)\cdot d\mathbf S}.$$

$C=\partial S$。右手四指沿环路积分方向，拇指给出跨面正法线。左边单位 $(\mathrm{A/m})\mathrm m=\mathrm A$。这里积分的是 $H$，若在均匀介质中改用 $B$，左边换成 $\oint\mathbf B\cdot d\boldsymbol\ell$ 时右边还要乘 $\mu$。

### 第一步：只保留传导项会在哪里出问题

若把静磁式 $\nabla\times\mathbf H=\mathbf J_c$ 直接用于充电过程，两边取散度会强制 $\nabla\cdot\mathbf J_c=0$，因为任意旋度的散度为零。但电荷守恒给出 $\nabla\cdot\mathbf J_c=-\partial_t\rho_v$。极板上正在积累电荷，这两式无法同时成立。

### 第二步：用高斯定律找到缺的那项

$$\nabla\cdot\mathbf J_c=-\partial_t(\nabla\cdot\mathbf D)
\Rightarrow\nabla\cdot(\mathbf J_c+\partial_t\mathbf D)=0.$$

因此加入位移项使方程符合电荷守恒。安培–麦克斯韦定律给出 $\nabla\times\mathbf H=\mathbf J_c+\partial_t\mathbf D$。守恒说明这一修正的必要性，单凭散度为零不能唯一推出完整的场定律。

### 第三步：从局部式回到红线所标的积分式

对微分式两侧取跨面通量，用斯托克斯定理把左侧的旋度面积分变成边界线积分，就回到页首。若同一环路选两张跨面，将第二张反向拼合，闭合面的总电流通量由散度定理得零。因此两张跨面给出相同环量。

## 电容例题｜从黑线一路算到红线

**配套练习 · 对应主讲义 09–11 · 自拟数值**

> **EN** A parallel-plate capacitor has area 100 cm², gap 1 mm and relative permittivity 4. The dielectric conductivity is 2 μS/m. If $v(t)=10\cos(2\pi10^4t)$ V, find the conduction, displacement and total currents.
>
> **中** 平行板面积 100 cm²、间距 1 mm，介质相对介电常数 4、电导率 2 μS/m。施加上式电压，忽略边缘场，求传导、位移和总电流。

### ① 先把压差变成场，再把密度变成电流

$A=10^{-2}\ \mathrm{m^2}$，$h=10^{-3}$ m，$\epsilon=4\epsilon_0=3.542\times10^{-11}$ F/m。取从正参考极板指向另一极板为正，$\tilde E=10/h=10^4$ V/m。

$$\tilde I_c=A\sigma\tilde E=10^{-2}(2\times10^{-6})10^4=0.200\ \mathrm{mA},$$
$$\tilde I_d=Aj\omega\epsilon\tilde E=j0.2225\ \mathrm{mA}.$$

### ② 正交叠加，恢复时域

$$\tilde I=0.200+j0.2225\ \mathrm{mA},\quad
|\tilde I|=\sqrt{0.200^2+0.2225^2}=0.2992\ \mathrm{mA}.$$
$$i(t)=0.2992\cos(2\pi10^4t+48.05^\circ)\ \mathrm{mA}.$$

代回 $t=0$，总电流约 $0.200$ mA，恰好等于传导项。用 $\oint_C\mathbf H\cdot d\boldsymbol\ell$ 围住整股电流，环量就是这个 $i(t)$。

### ③ 反向用电路验算

$G=\sigma A/h=20$ μS，$C=\epsilon A/h=354.2$ pF。电流相量 $(G+j\omega C)\tilde V$ 与场法一致。理想绝缘时取 $G=0$，跨间隙只剩 $C\,dv/dt$。跨过外接导线测到的电流与板间总电流相等，不能把两个跨面的答案累加。

> P1 右侧还印有 $I_d=\epsilon_0\,d\Phi_E/dt$。这是固定真空跨面的写法。均匀介质要用 $\epsilon$，更一般用 $\int_S\partial_t\mathbf D\cdot d\mathbf S$。

## 红勾整表｜先用损耗比选列，再从上到下算

**直接标记 · P2 上表**　勾在左上角，覆盖范围按整张表处理。原表给出任意介质、无损、低损耗、良导体四列和五行物理量。

![P2 · Any Medium 到 Good Conductor，底部小字是选列提示](images/mark-table.png)

### 先找题目里出现的三个材料参数

采用复介电常数 $\epsilon_c=\epsilon'-j\epsilon''$。若损耗仅来自电导，$\epsilon'=\epsilon_0\epsilon_r$，$\epsilon''=\sigma/\omega$，所以 $p=\epsilon''/\epsilon'=\sigma/(\omega\epsilon')$。若题目已给包含损耗的 $\epsilon_c$，直接取比值，不要重复加电导损耗。

|题目数据|该看哪列|判断依据|
|---|---|---|
|$p=0$|Lossless|无损耗，$\alpha=0$|
|$0<p<0.01$|Low-loss|位移电流占优|
|$0.01\le p\le100$|Any Medium|按原表提示，保守使用精确式|
|$p>100$|Good Conductor|传导电流占优|

原表小字给的是实用近似标准。若题目要求精确结果，全范围都可用 Any Medium。$p=1$ 是两种电流幅值相等的位置，不能当成低损耗或良导体。

### 五行分别在回答什么问题

对 $\tilde E=E_0e^{-\alpha z}e^{-j\beta z}$，$\alpha$ 控制振幅下降速度，$\beta$ 控制每米积累多少相位。$\eta_c$ 决定电场与磁场的幅度比和相位差。$u_p=\omega/\beta$ 给等相位面的速度，$\lambda=2\pi/\beta=u_p/f$ 给一个周期的空间长度。注意频率用 Hz，角频率用 rad/s。

## 任意介质｜根号里为什么一减一加

**P2 红勾表第一列 · 配套推导用 P1 的 Lossy Medium Parameter**

### ① 从传播常数的平方开始

沿 $+z$ 用 $e^{-\gamma_p z}$，$\gamma_p=\alpha+j\beta$。无外源均匀介质中，波动方程 $\partial_z^2\tilde E+\omega^2\mu\epsilon_c\tilde E=0$ 给出

$$(\alpha+j\beta)^2=-\omega^2\mu(\epsilon'-j\epsilon'').$$

分别比较实部、虚部。为缩短式子，记 $A=\omega^2\mu\epsilon'$，$p=\epsilon''/\epsilon'$。

$$\beta^2-\alpha^2=A,\qquad 2\alpha\beta=Ap.$$

### ② 两式平方相加，得到另一个方程

$$(\beta^2-\alpha^2)^2+(2\alpha\beta)^2=(\beta^2+\alpha^2)^2=A^2(1+p^2).$$

由于平方和非负，$\beta^2+\alpha^2=A\sqrt{1+p^2}$。现在有和与差，做加减法即可分别求出两项，取被动介质中沿正向衰减的根。

$$\boxed{\alpha=\omega\sqrt{\frac{\mu\epsilon'}2(\sqrt{1+p^2}-1)}},\quad
\boxed{\beta=\omega\sqrt{\frac{\mu\epsilon'}2(\sqrt{1+p^2}+1)}}.$$

**验号**　令 $p=0$，振幅不衰减，故带减号的必为 $\alpha$。很小的 $p$ 可能让计算器把根号算成 1，可用 $\sqrt{1+p^2}-1=p^2/(\sqrt{1+p^2}+1)$ 避免相消。

### ③ 第三行的复阻抗怎样读

$$\eta_c=\frac{j\omega\mu}{\alpha+j\beta}=\sqrt{\frac{\mu}{\epsilon'}}(1-jp)^{-1/2}.$$
$$|\eta_c|=\sqrt{\mu/\epsilon'}(1+p^2)^{-1/4},\qquad
\angle\eta_c=\tfrac12\arctan p.$$

$\tilde{\mathbf H}=\hat k\times\tilde{\mathbf E}/\eta_c$，所以磁场相对对应的电场分量**减去**阻抗角。只用阻抗的模会漏掉相位。该关系用于单列均匀平面行波。

## 三种特例｜不背表也能还原近似式

**P2 红勾表后三列**　此页写 $\epsilon=\epsilon'$，假定 $\epsilon''=\sigma/\omega$。直接从上一页两条根式推。

### ① 无损，p = 0

$$\alpha=0,\quad \beta=k=\omega\sqrt{\mu\epsilon},\quad
\eta=\sqrt{\mu/\epsilon},\quad u_p=\frac1{\sqrt{\mu\epsilon}},\quad\lambda=\frac{u_p}f.$$

此时阻抗为实数，电场和磁场同相。无损介质也可以比空气传播得慢，例如 $\mu_r=1,\epsilon_r=4$ 给出速度 $c/2$，阻抗 $\eta_0/2$。

### ② 低损耗，p 很小

$\sqrt{1+p^2}\simeq1+p^2/2$。计算 $\alpha$ 时原来的 1 被减掉，所以 $p^2/2$ 是首个非零项。计算 $\beta$ 时两个 1 相加为 2，最低阶已足够。

$$\alpha\simeq\omega\sqrt{\mu\epsilon}\frac p2=\frac{\sigma}{2}\sqrt{\frac\mu\epsilon},\qquad
\beta\simeq\omega\sqrt{\mu\epsilon}.$$
$$\eta_c\simeq\sqrt{\mu/\epsilon},\quad u_p\simeq1/\sqrt{\mu\epsilon},\quad\lambda\simeq u_p/f.$$

原表只保留阻抗零阶项。若要求小相位差，用 $(1-jp)^{-1/2}\simeq1+jp/2$，或直接用精确式。低损耗不代表传播很远时能把 $e^{-\alpha z}$ 删掉。

### ③ 良导体，p 很大

$\sqrt{1+p^2}\simeq p$，相对 $p$ 可忽略外面的 $\pm1$。两根式趋同。再代入 $\eta_c=j\omega\mu/[(1+j)\alpha]$。

$$\alpha\simeq\beta\simeq\sqrt{\omega\mu\sigma/2}=\sqrt{\pi f\mu\sigma},\quad
\eta_c\simeq(1+j)\alpha/\sigma.$$
$$u_p\simeq\sqrt{4\pi f/(\mu\sigma)},\qquad\lambda\simeq u_p/f,\qquad\delta_s=1/\alpha.$$

一个趋肤深度后，场幅剩 $e^{-1}$，功率密度剩 $e^{-2}$。将频率变为四倍，若仍在良导体范围，$\alpha,\beta$ 翻倍，趋肤深度和波长减半。

## W7 反查｜从场表达式把整张介质表填回来

**原题复做 · 主讲义 17 · 增加反推参数的练习**

> **EN** The electric field of a plane wave propagating in a medium is given by $\mathbf E=\hat z\,25e^{-30x}\cos(2\pi\times10^9t-40x)$ V/m. Obtain the corresponding expression for $\mathbf H$.
>
> **中** 由上式求磁场。原解用 $\mu=\mu_0$，下文沿用该假设。反推电导率时假定损耗均来自传导。

### ① 先不用表，直接读出四个量

包络给 $\alpha=30$ Np/m，余弦里的空间系数给 $\beta=40$ rad/m。频率 $f=10^9$ Hz，传播方向为 $+\hat x$。于是

$$u_p=\frac{2\pi10^9}{40}=1.571\times10^8\ \mathrm{m/s},\quad
\lambda=\frac{2\pi}{40}=0.1571\ \mathrm m.$$

### ② 反解第一列，判断能不能近似

$$\epsilon'=\frac{\beta^2-\alpha^2}{\omega^2\mu_0}=1.411\times10^{-11}\ \mathrm{F/m},\quad
\sigma=\frac{2\alpha\beta}{\omega\mu_0}=0.304\ \mathrm{S/m}.$$
$$p=\frac{2\alpha\beta}{\beta^2-\alpha^2}=\frac{2400}{700}=\frac{24}{7}.$$

虽然 $p>1$，它离表中建议的 100 很远。若强行套良导体就会得到 $\alpha\simeq\beta$，但原式一个是 30、另一个是 40，明显不合。

### ③ 复阻抗传递两个信息

$$\eta_c=\frac{j\omega\mu_0}{30+j40}
=\frac{\omega\mu_0(40+j30)}{2500}=157.91\angle36.87^\circ\ \Omega.$$

方向 $\hat x\times\hat z=-\hat y$。用 $25/157.91=0.1583$，相位要减去 $36.87^\circ$。

$$\boxed{\mathbf H=-\hat y\,0.1583e^{-30x}\cos(2\pi10^9t-40x-36.87^\circ)\ \mathrm{A/m}}.$$

**再验一次**　$(-\hat y)$ 是几何方向，不能再往余弦里多加一次 $180^\circ$。$\hat z\times(-\hat y)=+\hat x$。当 $x=1/30$ m，两场振幅都剩起始值的 $1/e$。

## Proof｜正入射反射、透射系数逐行证明

**直接标记 · P2 下表 Normal Incidence 列**　勾划经过透射系数，列标题旁有红色 Proof。先练最上面三行，再练第 11 页功率三行。

![P2 · 标题与六行原表](images/mark-proof.png)

### ① 画方向，给三个复幅值命名

界面 $z=0$。介质 1 在左侧 $z<0$，介质 2 在右侧 $z>0$。设平面波从左向右，介质 2 无返回波，无自由面电流。

三列电场都取 $\hat x$ 作为参考正方向，入射、反射、透射电场的带符号复振幅依次为 $A,B,C$。定义 $\Gamma=B/A$，$\tau=C/A$。

由 $\tilde{\mathbf H}=\hat k\times\tilde{\mathbf E}/\eta$，入射和透射用 $\hat z\times\hat x=\hat y$。反射改用 $(-\hat z)\times\hat x=-\hat y$。所以反射磁场要先写一个几何负号。

### ② 写两侧总场，把 z = 0 代进去

$$\tilde E_{1x}=Ae^{-jk_1z}+Be^{jk_1z},\quad
\tilde H_{1y}=(Ae^{-jk_1z}-Be^{jk_1z})/\eta_1,$$
$$\tilde E_{2x}=Ce^{-jk_2z},\qquad \tilde H_{2y}=Ce^{-jk_2z}/\eta_2.$$

界面处各指数都等于 1。切向电场、磁场分别连续，因此

$$A+B=C,\quad\frac{A-B}{\eta_1}=\frac{C}{\eta_2}
\Rightarrow1+\Gamma=\tau,\quad\eta_2(1-\Gamma)=\eta_1\tau.$$

### ③ 消去 τ，再回代

$$\eta_2-\eta_2\Gamma=\eta_1+\eta_1\Gamma
\Rightarrow (\eta_1+\eta_2)\Gamma=\eta_2-\eta_1.$$
$$\boxed{\Gamma=\frac{\eta_2-\eta_1}{\eta_2+\eta_1}},\qquad
\boxed{\tau=1+\Gamma=\frac{2\eta_2}{\eta_2+\eta_1}}.$$

若题目改问磁场，按同一固定 y 轴取比，$\Gamma_H=-\Gamma$，$\tau_H=(\eta_1/\eta_2)\tau=1-\Gamma$。先写边界式即可避免背错分子。

## 功率三行｜为什么透射率不能只算 τ 的平方

**P2 正入射栏下半 · 配套 P3 Average Power Density**

### ① 振幅系数和能量比例先分开

在无损介质中，单列行波满足 $H_0=E_0/\eta$ 且同相。由周期平均 $\langle\cos^2\omega t\rangle=1/2$，峰值相量下的平均功率密度大小为

$$S_i=\frac{|A|^2}{2\eta_1},\quad S_r=\frac{|B|^2}{2\eta_1},\quad
S_t=\frac{|C|^2}{2\eta_2}.$$

反射波走向 $-z$，这里 $S_r$ 用正的大小。界面净输入是 $S_i-S_r$。正入射时方向与法线平行，计算穿过同一面积的功率比无需再投影。

### ② 各自除以入射功率

$$\boxed{R=\frac{S_r}{S_i}=|\Gamma|^2},\qquad
\boxed{T=\frac{S_t}{S_i}=\frac{\eta_1}{\eta_2}|\tau|^2}.$$

反射与入射在同一侧，所以阻抗约掉了。透射在另一侧，场幅相同也可能对应不同功率，因此阻抗比必须保留。原表中小写 $\tau$ 为场系数，大写 $T$ 是功率比例。

### ③ 把两式通分，直接证明守恒

两侧阻抗为正实数时，代上一页的结果，

$$R+T=\frac{(\eta_2-\eta_1)^2+4\eta_1\eta_2}{(\eta_2+\eta_1)^2}
=\frac{(\eta_2+\eta_1)^2}{(\eta_2+\eta_1)^2}=1.$$

所以 $\boxed{T=1-R}$。大写功率比例非负。场系数可以有负号，也可大于 1。

### ④ 第二侧有损怎么办

若第一侧无损，第二侧阻抗复数，且界面本身无耗散，取 $\langle\mathbf S\rangle=\frac12\operatorname{Re}(\tilde{\mathbf E}\times\tilde{\mathbf H}^{*})$。在界面 $T(0)=\eta_1\operatorname{Re}(1/\eta_2)|\tau|^2=1-R$。深入距离 $z$ 后还要乘 $e^{-2\alpha_2z}$。不要把复阻抗比直接当实功率比例。

## 正入射算例｜从正算到反推材料

**配套练习 · 用主讲义 W8 的材料，把角度改成正入射**

> **EN** A 20 V/m peak plane wave is normally incident from air on a lossless nonmagnetic dielectric with $\epsilon_r=4$. Find the field coefficients, the three field amplitudes and the reflected and transmitted power fractions. Recover $\epsilon_r$ from the reflection coefficient.
>
> **中** 空气中电场峰值 20 V/m 的平面波正入射至无损非磁性介质，相对介电常数 4。求两场系数、三列波的电场振幅、反射率和透射率，再由反射系数反求介电常数。

### ① 先把介电常数翻译成阻抗

$\eta_1=\eta_0$，$\eta_2=\eta_0\sqrt{\mu_r/\epsilon_r}=\eta_0/2$。除去公共因子 $\eta_0$ 得

$$\Gamma=\frac{1/2-1}{1/2+1}=-\frac13,\qquad\tau=1-\frac13=\frac23.$$

$A=20$，$B=-20/3$，$C=40/3$，单位 V/m。负号表示界面反射电场相差 $\pi$。检查 $20-20/3=40/3$，且 $(20+20/3)/\eta_0=(40/3)/(\eta_0/2)$。

### ② 功率和场幅的分数不同

$$R=1/9,\qquad T=2(2/3)^2=8/9.$$

$S_i=400/(240\pi)=0.5305$ W/m²，反射 $0.05895$ W/m²，透射 $0.4716$ W/m²。反向从介质射入空气时 $\Gamma=+1/3$、$\tau=4/3$，仍然只有 $8/9$ 的功率透过。

### ③ 若考试只给反射系数

$$\Gamma(\eta_2+\eta_1)=\eta_2-\eta_1
\Rightarrow \frac{\eta_2}{\eta_1}=\frac{1+\Gamma}{1-\Gamma}.$$
$$\epsilon_{r2}=\left(\frac{1-\Gamma}{1+\Gamma}\right)^2=4
\quad\text{（空气入射、两侧非磁性）}.$$

若只给 $R=1/9$，无法确定 $\Gamma$ 的正负，需另给相位或材料条件。原 W8 含 $3x+4z$，有切向波数，属于斜入射，不能直接拿本页 $-1/3$ 替代那题的 $-0.4091$。

## 红勾极化图｜五行五列怎样读

**直接标记 · P3 左上**　这张图用行表示椭圆率角 $\chi$，用列表示倾角 $\gamma$。先读行判形状和旋向，再读列判长轴朝向。

![P3 · 左上红勾与完整 5 × 5 极化图](images/mark-grid.png)

|$\chi$ 所在行|图形和原表英文|需要从图里认出的事|
|---|---|---|
|$+45^\circ$|左旋圆 Left circular|半轴相等，倾角无唯一值|
|$+22.5^\circ$|左旋椭圆 Left elliptical|短长轴比约 0.414|
|$0^\circ$|线极化 Linear|短轴为零，来回振动|
|$-22.5^\circ$|右旋椭圆 Right elliptical|与第二行同形、时间箭头反向|
|$-45^\circ$|右旋圆 Right circular|不能由圆形本身识别旋向|

### 从左到右读五列

$-90^\circ,-45^\circ,0^\circ,45^\circ,90^\circ$ 分别对应竖直、右下斜、水平、右上斜、竖直的长轴。椭圆长轴是一条直线，转 $180^\circ$ 后仍是同一条轴。因此两端竖直列等价。原表公式取 $-90^\circ\le\gamma<90^\circ$，报答案只写其中一种。

### 怎样在没有图的时候复原

例如 $\chi=-22.5^\circ,\gamma=45^\circ$，先画从左下到右上的长轴，再画垂直短轴，短长轴比 $\tan22.5^\circ\approx0.414$。在纸上 x 向右、y 向上，从 $+z$ 端迎波看，右旋那一行按逆时针画。改成顺着传播方向观察，看到的旋转方向会反过来。

**易错点**　表格仅画了代表值。$\chi=-8.73^\circ$ 落在 0 和 $-22.5^\circ$ 之间，是更扁的右旋椭圆，无须四舍五入到某一行。

## 角度互推｜从两个分量画图，也能从图还原分量

**配套公式 · P3 右侧 Wave Polarization**　红勾在左侧图上。右侧三式给出怎么找到对应行列。

![P3 · 三条计算式与取值范围](images/mark-angle.png)

### ① 先统一相位基准

令 $E_x=a_x\cos(u+\delta_x)$，$E_y=a_y\cos(u+\delta_y)$，$a_x,a_y\ge0$，$u=\omega t-kz$。负幅值加 $180^\circ$，正弦变余弦减 $90^\circ$，随后按 $\delta=\delta_y-\delta_x$ 取相位差。原纸写

$$\tan\psi_0=\frac{a_y}{a_x},\quad
\tan2\gamma=\tan2\psi_0\cos\delta,\quad
\sin2\chi=\sin2\psi_0\sin\delta.$$

### ② 为什么用两倍角，怎样保住象限

记 $S=a_x^2+a_y^2,\ X=a_x^2-a_y^2,\ Y=2a_xa_y\cos\delta,\ Z=2a_xa_y\sin\delta$。将两分量投影到角度 $\theta$，平方后取两倍周期平均，得到 $(S+X\cos2\theta+Y\sin2\theta)/2$。长轴对应最大值，故

$$\gamma=\tfrac12\operatorname{atan2}(Y,X),\qquad \chi=\tfrac12\arcsin(Z/S).$$

第二式来自 $\sin2\psi_0=2a_xa_y/S$。先判 $S>0$。若 $X=Y=0$，是圆极化，不能用 atan2 求倾角。若只有一个分量，直接判线极化，另一个分量的相位无意义。

### ③ 已知图形，怎样反推

$X^2+Y^2+Z^2=S^2$，所以 $X/S=\cos2\chi\cos2\gamma$，$Y/S=\cos2\chi\sin2\gamma$，$Z/S=\sin2\chi$。解出

$$\frac{a_y}{a_x}=\sqrt{\frac{S-X}{S+X}},\qquad
\delta=\operatorname{atan2}(Z,Y).$$

两分量都非零才有可测相位差。只有图形和旋向能确定幅值比与相位差，不能给出绝对场强或共同初相。没有时间箭头，还会丢失 $\chi$ 的符号。

## W10 极化原题｜负号漏掉，旋向就会翻转

**原题复做 · 主讲义 22–23 · 与红勾图交叉核对**

> **EN** The electric field of a plane wave propagating in a nonmagnetic medium is given by $\mathbf E(z,t)=[-\hat x\,10\sin(\omega t-kz-60^\circ)+\hat y\,30\cos(\omega t-kz)]$ V/m. Determine the polarization angles and the direction of rotation.
>
> **中** 非磁性介质中有上述平面波，求倾角、椭圆率角及旋向。

### ① 先检查原式第一个负号

令 $u=\omega t-kz$。$-\sin v=\cos(v+90^\circ)$，所以

$$E_x=10\cos(u+30^\circ),\quad E_y=30\cos u,\quad \delta=0-30^\circ=-30^\circ.$$

若误写为 $10\cos(u-150^\circ)$，那是原式少了最前面负号的结果。在 $u=0$ 代数值，正确的 $E_x$ 应为 $+8.66$ V/m。

### ② 逐个数代入，先不按反正切

$$\psi_0=\arctan(30/10)=71.565^\circ,\quad S=1000,\quad X=-800,$$
$$Y=600\cos(-30^\circ)=519.615,\qquad Z=600\sin(-30^\circ)=-300.$$

$X<0$、$Y>0$，所以 $2\gamma$ 在第二象限。普通反正切只给出约 $-33.00^\circ$，要加 $180^\circ$ 再除 2。

$$\boxed{\gamma=73.50^\circ,\quad\chi=\tfrac12\arcsin(-0.3)=-8.73^\circ}.$$

### ③ 把结果放回图里，再用时间核对

长轴接近竖直并向右上倾，短长轴比 $\tan8.73^\circ=0.154$。在 P3 图的线极化行下方、右椭圆示例行上方，处于 $45^\circ$ 与 $90^\circ$ 两列之间。故为**右旋椭圆极化**。

固定 $z$，令 $u$ 依次为 $0^\circ,90^\circ,180^\circ,270^\circ$，端点依次经过 $(8.66,30),(-5,0),(-8.66,-30),(5,0)$。从 $+z$ 端看是逆时针，沿传播方向看是顺时针。该结论与原表箭头一致。

## 闭卷自测｜四处标记能不能自己用出来

**以下四题为本专题自拟练习。** 先遮住下半页，写出用到的公式、单位、方向或适用条件，再核对。

### A　电流密度与跨面

**EN** In an ideal dielectric, $D_z=3\sin(200t)$ μC/m² is uniform over an area of 0.02 m². Find the total current through the surface oriented along +z and the corresponding magnetic field circulation.

**中** 理想绝缘介质中给定上式，求沿正 z 法线穿面的总电流及对应磁场强度环量。

### B　介质判别

**EN** For $f=1$ MHz, $\epsilon_r=4$, $\mu_r=1$ and $\sigma=10^{-6}$ S/m, choose the appropriate column and estimate $\alpha,\beta,\eta,\lambda$.

**中** 按上列参数选介质表的一列并求衰减、相位常数、波阻抗及波长。

### C　正入射反推

**EN** A normally incident wave has $\Gamma=-0.2$. Both media are lossless. Find $\eta_2/\eta_1,\tau,R,T$ and the magnetic reflection coefficient.

**中** 无损正入射，已知电场反射系数，求阻抗比、场透射系数、两个功率比例与磁场反射系数。

### D　极化图反读

**EN** Let $E_x=5\cos u$ and $E_y=5\sin u$, with $u=\omega t-kz$. Locate the wave on the marked chart. What changes if the sign of $E_y$ is reversed?

**中** 根据两分量定位红勾图的行列。将 y 分量反号后会怎样？

### 对答案时检查第一处错误

**A**　无传导电流，$I=A\,dD_z/dt=12\cos(200t)$ μA。$\oint\mathbf H\cdot d\boldsymbol\ell$ 就是这一电流。已经给出 $D$，无需再乘 $\epsilon$。

**B**　$p=0.00449$，低损耗。$\eta\simeq188.5\ \Omega$，$\alpha\simeq\sigma\eta/2=9.42\times10^{-5}$ Np/m，$\lambda\simeq150$ m，$\beta=2\pi/\lambda\simeq0.0419$ rad/m。

**C**　阻抗比 $0.8/1.2=2/3$，$\tau=0.8$，$R=0.04$，$T=0.96$，$\Gamma_H=+0.2$。

**D**　$\sin u=\cos(u-90^\circ)$，故 $\delta=-90^\circ$，等幅右旋圆，$\chi=-45^\circ$，最下行且没有唯一倾角。反号后 $\delta=+90^\circ$，移到最上行左旋圆。

