## 磁场从哪里来｜静电与静磁

> **必会简答 · 录音 05:28–06:32**　电流和随时间变化的电场都能产生磁场。若问**材料为什么有磁性**，要答电子轨道运动与电子自旋产生磁矩，原子核自旋也有较小贡献。各磁矩按矢量相加，相互抵消时净磁化很小。铁磁体内磁矩分区有序形成磁畴，磁畴取向不一时整体可近乎无磁性。外场使有利磁畴扩大或转向，撤场后仍可保留磁化，所以永久磁铁无需接电也有磁场。

**磁化强度**　$\mathbf M=\sum_i\mathbf m_i/\Delta V$，$\mathbf B=\mu_0(\mathbf H+\mathbf M)$。线性各向同性时 $\mathbf M=\chi_m\mathbf H$，$\mu_r=1+\chi_m$。抗磁反向弱，顺磁同向弱，铁磁强且有磁滞。自旋是内禀量子性质。

**计分 · 22:06**　7 道取最高 6 道，3 道取最高 2 道。证明先写定律、对称性、积分限，再代数。

**问：零净通量说明没有场吗？** 不说明。闭面可有等量场线穿入、穿出。高斯面内净电荷为零，仍需对称性才能据此判断场处处为零。

### 04　高斯面选得对，积分才能变乘法

$\oint_S\mathbf D\cdot d\mathbf S=Q_{\rm 包}$，$\mathbf D=\epsilon\mathbf E$，$\epsilon=\epsilon_0\epsilon_r$。场与法线平行且等大才直接写 $DS$。$V_a-V_b=\int_a^b\mathbf E\cdot d\mathbf l$，$C=Q/V$，$G=I/V$。

|几何|积分起手式 → 结果|
|---|---|
|点电荷、均匀球外|$4\pi r^2\epsilon E=Q$。实心球内换 $Q\to Q(r/a)^3$，球壳内场为零|
|无限线电荷|$2\pi r\ell\epsilon E=\lambda_q\ell$，故 $E=\lambda_q/(2\pi\epsilon r)$|
|单电荷片 → 双板|$2ES=\rho_s S/\epsilon$。异号两板间相加得 $E=\rho_s/\epsilon$，外部抵消|

真空常数　$\epsilon_0=8.854\times10^{-12}$ F/m，$\mu_0\approx4\pi\times10^{-7}$ H/m。高斯定律总成立，对称性不足时用库仑积分 $d\mathbf E=\hat R\,dq/(4\pi\epsilon R^2)$。

**两种介质 · 01:49**　沿场叠层，无自由界面电荷，法向 D 相同，电压相加，$C=A/(d_1/\epsilon_1+d_2/\epsilon_2)$。左右并排同电压，电荷相加，$C=(\epsilon_1 A_1+\epsilon_2 A_2)/h$。对应作业 3 的 4.58、4.60。固定 Q 时填介质使 E 减小，固定 V 时 Q 增大。

### 05　同一根无限直线，两种求 B 的方法

**安培**　$\oint\mathbf H\cdot d\mathbf l=I_{\rm 包}\Rightarrow 2\pi rH=I$，$\mathbf B=\hat\phi\mu I/(2\pi r)$。右手拇指指电流，四指指 B。

**毕奥–萨伐尔**　$d\mathbf B=\mu I\,d\mathbf l\times\hat R/(4\pi R^2)$。$R^2=r^2+z^2$，$\sin\theta=r/R$。令 $z=r\tan u$，则

$$B=\frac{\mu Ir}{4\pi}\int_{-\infty}^\infty\frac{dz}{(r^2+z^2)^{3/2}}
=\frac{\mu I}{4\pi r}\int_{-\pi/2}^{\pi/2}\cos u\,du=\frac{\mu I}{2\pi r}.$$

**W6 扇环**　径向边叉乘为零，弧长 $R\theta$，弧场 $\mu I\theta/(4\pi R)$。内弧强，按图净场 $\mu_0 I\theta(1/a-1/b)/(4\pi)$ **出纸面**，与手写末句相反。$\theta$ 用弧度。

**W6–7 双线**　反向各 6 A，P 在两线间，距 0.5、1.5 m。右手分别判，两场同向，$2.4+0.8=3.2$ μT **入纸面**。移到外侧才相减。

**轨道磁矩计算**　氢原子 $r=5.29\times10^{-11}$ m，$k_e e^2/r^2=m_ev^2/r$ 得 $v=2.19\times10^6$ m/s。$T=2\pi r/v$，$I=e/T$，$m=I\pi r^2=evr/2\approx9.27\times10^{-24}$ A·m²。常规电流反电子运动，磁矩反轨道角动量。

## 线参数与麦克斯韦｜四条推导链

> **08:10–10:14**　R 看沿线压降，L 看穿过回路的磁通，G 看横向漏电，C 看储存电荷。电容间隙靠位移电流；连续性推出弛豫时间；两次旋度推出波动方程。

**问：电容间隙为何有磁场？** 充电使 D 随时间变。同一环路选两种跨面，理想间隙的位移电流等于引线传导电流，两者不能重复相加。**G 不等于 1/R**，两者走不同路径。

### 02 × 04–06　每米参数，整段值再乘长度 ℓ

高频良导体，忽略边缘、内部电感和明显邻近效应。$R_s=1/(\sigma_c\delta_s)=\sqrt{\pi f\mu_c/\sigma_c}$，$Z_s=(1+j)R_s$。下表 $\sigma$ 是**介质**电导率。$G'=\sigma C'/\epsilon$，$L'C'=\mu\epsilon$。

|几何|$R'$　Ω/m|$L'$　H/m|$C'$　F/m|
|---|---|---|---|
|同轴 $a,b$，$u=\ln(b/a)$|$\frac{R_s}{2\pi}(1/a+1/b)$|$\mu u/(2\pi)$|$2\pi\epsilon/u$|
|双线半径 a，中心距 D|$R_s/(\pi a)$|$\mu u/\pi$|$\pi\epsilon/u$|
|宽板 w，间距 h|$2R_s/w$|$\mu h/w$|$\epsilon w/h$|

**双线的 u**　W1–2 用轴线近似 $u=\ln[(D-a)/a]$，理想圆柱精确外场用 $\operatorname{arcosh}(D/2a)$，远距都趋于 $\ln(D/a)$。不要把两个几何的 u 混用。

**R、L 怎么推**　表面电流 $K=I/p$，有效周长 p。$E_t=R_sK$ 取同相分量，沿线积分，去回两导体的 $R_s/p$ 相加。直流改用 $\ell/(\sigma_c A_c)$。$L=\Lambda/I$，单匝 $\Lambda=\Phi$。

- 同轴 $B=\mu I/(2\pi r)$，纵向面积 $\ell\,dr$，$\Phi=\ell\int_a^b B\,dr$。双线把 $1/r$ 换为 $1/x+1/(D-x)$，积分 $a\to D-a$，两项相加出因子 2。
- 单板 $2H=K$，双板间 $B=\mu I/w$。磁通面积 $h\ell$，电通量面积 $w\ell$。$V=Eh,\ Q=\epsilon Ew\ell,\ I_{\rm 漏}=\sigma Ew\ell$。

### 06　四式、两种电流与波动方程

$$\nabla\cdot\mathbf D=\rho_v,\quad\nabla\cdot\mathbf B=0,\quad
\nabla\times\mathbf E=-\partial_t\mathbf B,\quad \nabla\times\mathbf H=\mathbf J_c+\partial_t\mathbf D.$$

**积分互换**　散度用闭面通量，旋度用边界环量。$\oint E\cdot dl=-d\Phi_B/dt$，$\oint H\cdot dl=\int_S(J_c+\partial_t D)\cdot dS$。同一环路不同跨面结果一致，不能重复加。

**为什么要加位移项**　$\nabla\cdot(\nabla\times H)=0$，但充电时 $\nabla\cdot J_c=-\partial_t\rho_v$。用 $\nabla\cdot D=\rho_v$ 得 $\nabla\cdot(J_c+\partial_tD)=0$，保证电荷守恒。

**黑线和红线**　$J_c=\sigma E$，$J_d=\partial_tD$。$Q=DA$ 得 $I_d=\epsilon A\,dE/dt=C\,dV/dt$。相量总电流密度 $(\sigma+j\omega\epsilon)\tilde E$，两项正交，位移项超前 90°。

**弛豫**　$\oint J\cdot dS=-dQ_{\rm 包}/dt\Rightarrow \nabla\cdot J=-\partial_t\rho_v=\sigma\rho_v/\epsilon$。故 $\rho_v=\rho_{v0}e^{-(t-t_0)/\tau_c}$，$\tau_c=\epsilon/\sigma=C'/G'$。剩 1% 需 $4.605\tau_c$。

**波动**　均匀无源区，$F=E,H$，$\partial_t\to j\omega$。旋度再取旋度，$\nabla\nabla\cdot F-\nabla^2F=-\nabla^2F$。代另一旋度式得 $\nabla^2\tilde F+\omega^2\mu\epsilon_c\tilde F=0$，时域 $\nabla^2F=\mu\sigma F_t+\mu\epsilon F_{tt}$。

## 行波与介质｜先判损耗，再求两个场

> **11:37、13:29、16:39**　传输线看 V、I，空间波看 E、H。先读方向、幅值、衰减、相位、频率。算损耗比选列，最后用叉乘定方向、复阻抗定相位。

**问：为什么先算损耗比？** p 比较传导和位移电流幅值。材料参数不变时升频使 p 变小，不能只凭材料名称选列。**总场能直接除以阻抗吗？** 反射使传播方向改变，须先对每列波分别求 H 再相加。

### 读式子　峰值相量，时间因子 $e^{j\omega t}$

$E=E_0e^{-\alpha z}\cos(\omega t-\beta z+\phi)$ 沿 $+z$，若相位为 $+\beta z$ 则沿 $-z$。$\omega=2\pi f$，$\lambda=2\pi/\beta$，$v_p=\omega/\beta=f\lambda$。峰值点令总相位 $=2n\pi$。

**由法拉第互推**　$\nabla\times\tilde E=-j\omega\mu\tilde H$。沿传播方向求导产生 $-\gamma_p$，故 $\eta_c=j\omega\mu/\gamma_p$。单列波 $\tilde H=\hat k\times\tilde E/\eta_c$，$\tilde E=-\eta_c\hat k\times\tilde H$。E 求 H 减阻抗角，H 求 E 加。验 $\mathbf E\times\mathbf H$ 的平均方向。

### 公式纸 P2　$p=\epsilon''/\epsilon'=\sigma/(\omega\epsilon)$，下式 $\epsilon=\epsilon'$

$\epsilon_c=\epsilon-j\sigma/\omega$，$\gamma_p=\alpha+j\beta$。由 $\gamma_p^2=-\omega^2\mu\epsilon_c$ 比较实虚部，得 $\beta^2-\alpha^2=\omega^2\mu\epsilon$，$2\alpha\beta=\omega\mu\sigma$。已知 $\mu$ 即可反算 $\epsilon,\sigma$。

$$\alpha,\beta=\omega\sqrt{\tfrac{\mu\epsilon}{2}(\sqrt{1+p^2}\mp1)}
\quad(\alpha\text{ 减，}\beta\text{ 加}),\qquad\eta_c=\sqrt{\mu/\epsilon}(1-jp)^{-1/2}.$$

|选列|$\alpha$　Np/m|$\beta$　rad/m|$\eta_c$　Ω|
|---|---|---|---|
|无损 $p=0$|0|$\omega\sqrt{\mu\epsilon}$|$\sqrt{\mu/\epsilon}$|
|低损 $0<p<0.01$|$\frac\sigma2\sqrt{\mu/\epsilon}$|约同无损|约同无损|
|良导体 $p>100$|$\sqrt{\pi f\mu\sigma}$|$\approx\alpha$|$(1+j)\alpha/\sigma$|

中间区用精确式。低损用 $\sqrt{1+p^2}\approx1+p^2/2$，良导用 $\approx p$。只知速度只能定乘积。空气 $c\approx3\times10^8$，$\eta_0\approx120\pi$ Ω。

**快速反算**　$\mu=\eta/v_p,\ \epsilon=1/(\eta v_p)$ 仅用于无损介质。有损时 $|\eta_c|=\omega\mu/\sqrt{\alpha^2+\beta^2}$，$\angle\eta_c=\tfrac12\arctan p$。两电流等幅在 $f=\sigma/(2\pi\epsilon)$。良导 $v_p\simeq\sqrt{4\pi f/(\mu\sigma)}$。

### 三道原题　先看条件，遮住箭头右边

**N1 · 7.3**　$\tilde E=10\hat y e^{j0.2z}$，$v_p=1.5\times10^8$，$\mu_r=2.4$ → 沿 $-z$，$\lambda=10\pi$ m，$f=4.775$ MHz，$\epsilon_r=(c/v_p)^2/\mu_r=5/3$，$\eta=144\pi$ Ω。$H=22.10\hat x\cos(3\times10^7t+0.2z)$ mA/m。

**W5–6**　空气沿 $+z$，1 MHz，50 m 处零时刻达正峰 → $u=2\pi10^6t-\pi z/150+\pi/3$。$E=1.2\pi\hat x\cos u$ mV/m，$H=0.010\hat y\cos u$ mA/m。

**W7**　$E=25\hat z e^{-30x}\cos(2\pi10^9t-40x)$ V/m。取 $\mu_0$，$p=24/7$，$\eta_c=157.91\angle36.87^\circ$ Ω → $H=-0.1583\hat y e^{-30x}\cos(2\pi10^9t-40x-36.87^\circ)$ A/m。

## 衰减与极化｜场幅别当功率，倾角别丢象限

> **16:14–17:13**　场幅用 $\alpha$，功率用 $2\alpha$。极化先化正幅余弦，取 y 相位减 x 相位。用 atan2 判长轴，用 $\chi$ 判旋向，最后画时间箭头。

**问：等幅一定是圆吗？** 还需相差 ±90°。没有时间箭头不能从椭圆判旋向。**功率为何多一个 2？** 场幅平方决定功率；余弦平方的周期平均值是 1/2。

### 湿土和海水　先问百分数是谁的

$\langle\mathbf S\rangle=\tfrac12\operatorname{Re}(\tilde{\mathbf E}\times\tilde{\mathbf H}^*)$。沿传播方向的大小为 $E_0^2e^{-2\alpha z}\cos(\angle\eta_c)/(2|\eta_c|)$。正交分量用 $E_0^2=a_x^2+a_y^2$。有效值不用再除 2。

$$d_{\rm 场}=\frac{\ln(E_0/E)}{\alpha},\qquad d_{\rm 功率}=\frac{\ln(S_0/S)}{2\alpha},\qquad \delta_s=1/\alpha.$$

一个趋肤深度后场剩 36.8%，功率剩 13.5%，良导体相位再滞后约 1 rad。反求 $\alpha=\ln(E_0/E)/d$；低损 $\sigma\approx2\alpha\sqrt{\epsilon/\mu}$，良导 $\sigma\approx\alpha^2/(\pi f\mu)$。

**N2、B1 · 7.21 湿土**　3 GHz，$\epsilon_r=9,\mu_r=1,\sigma=5\times10^{-4}$ S/m。忽略反射，10 V/m 到 1 mV/m → $p=3.33\times10^{-4}$，低损 $\alpha=0.03142$，$d=\ln10^4/\alpha\approx293$ m。

**N2–3、B2 · 海水**　1 kHz，$\epsilon_r=80,\mu_r=1,\sigma=4$ S/m，已给水内 H，不再乘透射系数。良导 $\alpha\simeq\beta=0.12566$，$\eta_c=0.04443\angle45^\circ$ Ω。记 $u=2\pi10^3t-0.12566z$。

$H=100\hat y e^{-0.12566z}\cos(u+15^\circ)$ mA/m → $E=4.443\hat x e^{-0.12566z}\cos(u+60^\circ)$ mV/m。**场剩 1% 深 36.65 m，功率剩 1% 深 18.32 m。**

### 极化图　列看倾角，行看椭圆率角

写 $E_x=a\cos u,\ E_y=b\cos(u+\delta)$。记 $S=a^2+b^2,\ X=a^2-b^2,\ Y=2ab\cos\delta,\ Z=2ab\sin\delta$。

$$\psi_0=\arctan(b/a),\quad\gamma=\tfrac12\operatorname{atan2}(Y,X),\quad\chi=\tfrac12\arcsin(Z/S).$$

$\chi=0$ 线偏振；$\pm45^\circ$ 圆，倾角无唯一值；其余椭圆。按课表正左负右。短长轴比 $|\tan\chi|$。固定 z，画 $(a,b\cos\delta)\to(0,-b\sin\delta)$ 及其反点。从 $+z$ 端迎波看，右旋逆时针。无箭头不能定左右。

|N1 · 7.10　$(a,b,\delta)$|$(\gamma,\chi)$，单位 °|形状|
|---|---|---|
|3，4，0° / 180°|$(53.13,0)$ / $(-53.13,0)$|正斜 / 负斜直线|
|3，3，45° / 3，4，−135°|$(45,22.50)$ / $(-56.21,-21.38)$|左椭圆 / 右椭圆|

**W10**　$-10\sin(u-60^\circ)=10\cos(u+30^\circ)$，$E_y=30\cos u$ → $\delta=-30^\circ$，$\psi_0=71.57^\circ$，$\gamma=73.50^\circ$，$\chi=-8.73^\circ$，右旋椭圆。

**轨迹**　令 $x=E_x/a,\ y=E_y/b$，消去时间得 $x^2+y^2-2xy\cos\delta=\sin^2\delta$。$\tan2\gamma=\tan2\psi_0\cos\delta$，$\sin2\chi=\sin2\psi_0\sin\delta$，普通反正切易错象限。

**反推**　$X/S=\cos2\chi\cos2\gamma,\ Y/S=\cos2\chi\sin2\gamma,\ Z/S=\sin2\chi$。两分量非零时 $b/a=\sqrt{(S-X)/(S+X)}$，$\delta=\operatorname{atan2}(Z,Y)$。绝对幅值和共同初相另需条件。

## 反射透射｜三列波，六个场

> **18:03–21:40**　先定入射面和极化，再算波矢、场系数、六个场，最后验法向功率。正入射栏有 Proof，保留证明。录音中“不出证明”的指代不够清楚，斜入射重点练选式计算。

**问：为什么会反射？** 正入射阻抗不匹配时，仅透射波无法同时满足两条切向边界条件。反射使传播方向反转，故 H 多一个负号。透射电场可大于入射场，功率仍守恒。

### B3–6、W4–5　正入射证明，三行拿下

界面 $z=0$，入、反、透电场取同一参考轴，带符号振幅 A、B、C，空间因子分别 $e^{-jk_1z},e^{+jk_1z},e^{-jk_2z}$。无自由面电流，切向 E、H 连续。反射改向，H 多负号。

$$A+B=C,\quad (A-B)/\eta_1=C/\eta_2\Rightarrow\eta_2(A-B)=\eta_1(A+B).$$
$$\Gamma=B/A=\frac{\eta_2-\eta_1}{\eta_2+\eta_1},\quad\tau=C/A=1+\Gamma,\quad \eta_2=\eta_1\frac{1+\Gamma}{1-\Gamma}.$$

磁场系数 $-\Gamma,1-\Gamma$。两侧无损，$R=|\Gamma|^2,\ T=|\tau|^2\eta_1/\eta_2$。通分分子 $(\eta_2-\eta_1)^2+4\eta_1\eta_2=(\eta_2+\eta_1)^2$，故 $R+T=1$。只给 R 无法定相位。

入射侧无损、第二侧有损且界面无耗散，$T(0)=\eta_1\operatorname{Re}(1/\eta_2)|\tau|^2=1-R$。深入 z 再乘 $e^{-2\alpha_2z}$。同阻抗无反射，理想导体 $\Gamma=-1$。空气正入射 $\epsilon_r=4,\mu_r=1$ 得 $\Gamma=-1/3,\tau=2/3,T=8/9$。

### 斜入射　角从法线量，波矢垂直波面

界面对任意 x、t 相位匹配 → 频率和切向波数不变。$\theta_r=\theta_i$，$n_1\sin\theta_i=n_2\sin\theta_t$，$n=c/v_p=\sqrt{\epsilon_r\mu_r}$。高折射率到低折射率，若 $\theta_i>\arcsin(n_2/n_1)$，全反射，第二侧有倏逝场，无损半空间的法向平均透射功率为零。

反求 $n_2/n_1=\sin\theta_i/\sin\theta_t$。空气入玻璃 $n_2=1.5$，45° 入射得 28.13°；反向临界角 41.81°，45° 已全反射。

设 $c_i=\cos\theta_i,c_t=\cos\theta_t$。**TE** 电场垂直入射面，**TM** 电场平行入射面。按本课公式纸：

$$\Gamma_\perp=\frac{\eta_2 c_i-\eta_1 c_t}{\eta_2 c_i+\eta_1 c_t},\quad \tau_\perp=1+\Gamma_\perp,\qquad
\Gamma_\parallel=\frac{\eta_2 c_t-\eta_1 c_i}{\eta_2 c_t+\eta_1 c_i},\quad \tau_\parallel=(1+\Gamma_\parallel)c_i/c_t.$$

无损传播时 $T=|\tau|^2\eta_1 c_t/(\eta_2 c_i)$，穿面功率 $P=SA\cos\theta$。非磁介质 TM 零反射角 $\tan\theta_B=n_2/n_1$。

### W8–9　空气入射 εᵣ＝4，五问一次核完

$\tilde E_i=20\hat y e^{-j(3x+4z)}$ V/m → xz 面、TE，$\theta_i=36.87^\circ$，$k_1=5,k_2=10,\theta_t=17.46^\circ$。$\Gamma=-0.40913,\tau=0.59087$。设 $u=1.5\times10^9t-3x$，每行 E、H 同乘最后一列。

|波|E　V/m|H　mA/m|时空因子|
|---|---|---|---|
|入|$20\hat y$|$-42.44\hat x+31.83\hat z$|$\cos(u-4z)$|
|反|$-8.183\hat y$|$-17.36\hat x-13.02\hat z$|$\cos(u+4z)$|
|透|$11.817\hat y$|$-59.81\hat x+18.81\hat z$|$\cos(u-\sqrt{91}z)$|

**功率密度**　沿透射波 $11.817^2/(120\pi)=0.3704$ W/m²；穿界面再乘 $c_t$ 得 **0.3534 W/m²**。验 $0.4244-0.0710=0.3534$。

