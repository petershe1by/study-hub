# 期末冲刺 · 高频简答24题

★ 是按录音、板书和手稿交叉整理的优先练习，英文题干与短答为整理版。P 扫描稿，W 微信照片，N 手写页，B 黑板或投影。

## 磁场与静电

05:28–06:32 追问材料磁性。先分清一般磁场的来源与材料内部的磁矩，再做计算。

### ★ 01　磁场从哪里来？永磁体为什么不用接电？

What produces a magnetic field? Why does a permanent magnet need no supply?

电流和变化的电场都能产生磁场。电子轨道与自旋贡献磁矩，核自旋贡献较小。铁磁体磁畴在外场撤去后仍可部分同向，留下净磁化。

Currents and changing electric fields produce magnetic fields. Aligned domains can retain magnetization after the applied field is removed.

05:28、05:39、06:20 · P4 第5项 · 第5章手稿 p.14–15 · 主讲义 12

### 02　有磁矩为什么可能没有明显磁性？

Why can a material with atomic moments appear unmagnetized?

磁矩按矢量相加。原子内成对抵消，或不同磁畴取向不同，都可能使单位体积净磁矩 M 近零。抗磁弱反向，顺磁弱同向，铁磁可饱和、有磁滞。

Individual moments or domains may cancel, leaving nearly zero net magnetization.

延伸 · 05:39 · 第5章手稿 p.14–15 · 教材 §5-5 · 主讲义 12

### 03　电子方向和磁矩方向怎么判？

How is the orbital magnetic moment related to electron motion?

一圈 T＝2πr/v，常规电流 I＝e/T 与电子反向，右手沿电流弯曲，拇指指磁矩。电子逆时针，磁矩入纸面。m＝Iπr²＝evr/2。自旋是内禀性质。

The electron is negative. Its conventional current is opposite to its motion, so its orbital moment opposes its angular momentum.

P4 氢原子 · 第5章手稿 p.5、14 · 05:28 主题 · 主讲义 12

### 04　高斯定律总成立，为什么不能总用它直接求 E？

When can Gauss’s law directly determine the electric field?

要靠对称性先定方向，并让有效面上法向分量恒定。零净通量只说明包围净电荷为零。球内先算包围电荷；单电荷片两底面贡献，异号双板间场相加。

Symmetry must make the normal field known or constant on each useful part of the surface. Zero net flux does not imply zero field.

00:29、03:34–04:36 · P2 · 第4章手稿 p.1–2 · 主讲义 9

### ★ 05　已知电场，怎么得到电压、电容和电导？

How do you obtain voltage, capacitance and conductance from E?

静电场沿正板到负板积分得电势降 V＝∫E·dl。由 D 通量求 Q，由 J＝σE 的通量求漏电流 I。C＝Q/V，G＝I/V。均匀介质 G/C＝σ/ε。

Integrate E for the voltage drop, D for free charge and conduction current density for leakage current. Then divide Q and I by V.

01:07、02:12、08:10 · P2 · 公式纸1 · 主讲义 9

### ★ 06　两种介质放进电容器，何时串联、何时并联？

When do dielectric regions act in series or in parallel?

沿电场分层且界面无自由电荷，法向 D 连续，电压分段相加。并排共用两极板，电压相同，电荷相加。同轴按角度分区也可并联，按半径分层则串联。

Layers along the field share normal D and their voltage drops add. Side-by-side regions share voltage and their charges add.

01:49、02:12 · 对照作业3第4.58、4.60题 · 主讲义 9

## 场、线参数与守恒

08:10–10:14 把第2章的线参数和第6章的场方程连起来。证明题先写积分对象和方向。

### 07　安培定律和毕奥–萨伐尔定律怎么选？

When would you choose Ampère’s law over Biot–Savart?

稳恒电流且环路上 H 的切向分量容易确定，用安培。有限圆弧用电流元积分。指向场点的径向边叉乘为零，弧场正比于角度、反比于半径。

Use Ampère’s law when symmetry simplifies the circulation. Otherwise integrate the current elements using Biot–Savart.

00:09、04:36 · P1 · W6–7 · 主讲义 2

### 08　反向电流的场为何相加？怎么从 B 求 L？

Why do opposite currents reinforce the field between wires? How is L found?

P 在两线间，电流与相对位置同时反向，故叉乘同向。沿两导线之间的纵向面算磁通，单匝 L＝Φ/I，多匝 L＝Λ/I。同轴线用 ℓdr，不能用端面圆盘。

Both current and radial direction reverse, so the fields add between the wires. Integrate B over the linking surface and divide flux linkage by current.

05:03、06:32 · W1–2、W6–7 · P2 · 主讲义 7

### ★ 09　为什么 G 不能直接写成 1/R？

Why is the line’s shunt conductance not the reciprocal of its series resistance?

R 是沿金属去回路径的损耗，G 是横跨介质的泄漏。L 来自磁链，C 来自电荷。平行板磁通面积 hℓ，电通量面积 wℓ。高频金属用表面电阻，直流用体电阻。

R describes longitudinal conductor loss. G describes transverse leakage through the dielectric. They refer to different paths.

01:39、08:10、08:27 · P2 · W1–2 · 主讲义 5

### ★ 10　理想电容间隙没有电子通过，为什么有磁场？

Why is there a magnetic field in a charging capacitor gap?

充电时 Q＝DA 在变，故位移电流 A∂D/∂t＝dQ/dt＝C dV/dt。围住同一导线的跨面无论切过导线还是穿过间隙，磁场环量相同。不要把两张面的电流相加。

A changing electric flux produces displacement current. It equals the lead current for an ideal capacitor, giving the same circulation for either surface.

08:40、08:55–09:12 · P3 第4项 · W3 · 公式纸1红线 · 主讲义 11

### ★ 11　电荷连续性方程为什么有负号？体电荷去哪了？

Why is there a minus sign in charge continuity? Where does excess charge go?

外流为正，体内电荷就减少。∇·J＝−∂ρ/∂t。均匀欧姆介质中代 J＝σE、∇·E＝ρ/ε，得指数衰减，时间常数 ε/σ。电荷可迁移至边界，总电荷守恒。

Outward current reduces enclosed charge. Excess volume charge redistributes with relaxation time ε/σ. Charge is conserved.

09:35、09:45、10:03 · P3 第3项 · W3 · 主讲义 10

### ★ 12　麦克斯韦四式各说什么？波动方程怎么来？

What do Maxwell’s equations say? How do they yield a wave equation?

自由电荷是 D 的源；B 的闭面净通量为零；变化的 B 产生环形 E；传导和位移电流产生环形 H。均匀无源区再取旋度，代另一旋度式，散度项为零。

Charge sources electric flux. Magnetic flux has no net source. The two curl laws couple E and H. Taking another curl yields the wave equation.

10:03、11:26、13:29 · W3–4 · P4 第6项 · 主讲义 14

## 行波、损耗与极化

13:29 问场量关系的来源，16:14–17:13 连续提醒画极化图和判介质。按本课峰值相量与旋向约定回答。

### 13　怎样从表达式读传播方向和初相？

How do you determine propagation direction and initial phase?

固定总相位。ωt−βz＝常数表示沿正 z，正号则反向。电场单位矢量只表示振动方向。给某时某处正峰，令该点总相位为 2nπ。λ＝2π/β，v＝ω/β。

Track a point of constant phase. At a positive peak the total phase is an integer multiple of 2π. The field direction describes oscillation.

11:51、12:05–13:18 · N1 · W5–7 · 主讲义 16

### ★ 14　已知 E 怎么求 H？这条式子从哪里来？

How does Faraday’s law give the magnetic field of a plane wave?

相量下 ∇×E＝−jωμH，单列波空间求导带来 −γ，故 H＝k̂×E/η，η＝jωμ/γ。反推 E＝−η k̂×H。除阻抗减相角，乘阻抗加相角。叠加波须分列求。

Apply Faraday’s law to each traveling wave. The cross product gives direction. Dividing by the complex impedance subtracts its phase.

13:29、13:50、14:22、20:40 · P4 第9项 · W5–9 · 主讲义 17

### ★ 15　为什么不能一看是土壤或海水就套公式？

Why check the loss tangent before choosing propagation formulas?

先比传导与位移电流幅值，p＝σ/(ωε)＝ε″/ε′（仅电导损耗）。随频率改变分类可能变。按表 p＝0 无损，0＜p＜0.01 低损，p＞100 良导，其余用精确式。

The conduction-to-displacement current ratio depends on frequency. Use it to select the appropriate approximation or the exact formulas.

16:39、16:55、17:00 · N2 · B1–2 · 公式纸2红勾 · 主讲义 17

### 16　场幅剩 1% 和功率剩 1%，深度为什么差一倍？

Why does power reach 1% at half the field-amplitude depth?

场幅按 exp(−αz) 衰减，平均功率正比于幅值平方，故按 exp(−2αz) 衰减。场幅深度 ln100/α。若题给水面下的场，不再乘一次透射系数。

Power is proportional to squared field amplitude. At one skin depth the amplitude is 1/e and the power is 1/e² of its initial value.

配套 · N2–3 · B1–2 · 公式纸2–3 · 主讲义 21

### ★ 17　极化的三个角分别表示什么？

What do the amplitude-ratio, tilt and ellipticity angles describe?

ψ₀ 看两分量幅值比，γ 是椭圆长轴倾角，χ 的大小给扁圆程度、符号给旋向。先化正幅余弦，δ＝δy−δx。χ＝0 为线，绝对值 45° 为圆。等幅还须正交相位才是圆。

The amplitude ratio fixes ψ₀. Tilt locates the major axis. Ellipticity gives the axis ratio and handedness. Equal amplitudes alone do not imply a circle.

16:04、16:14、16:23 · P4 第7项 · N1 · W10 · 公式纸3 · 主讲义 22

### 18　只有椭圆形状能判左右旋吗？

Can an unmarked ellipse determine handedness?

不能。相位差 δ 与 −δ 给相同轨迹、相反时间顺序。固定位置，画相隔四分之一周期的两个点再连箭头。本课沿正 z 传播，从正 z 端迎波看，逆时针为右旋。

No. Opposite relative phases trace the same ellipse in opposite directions. Mark two successive points and state the viewing direction.

16:23 · N1 轨迹图 · W10 · 公式纸3红勾 · 主讲义 23

## 反射、透射与功率

20:29–21:40 强调按条件选式。正入射保留证明，斜入射优先练计算。不能把局部口述外推为整章不考证明。

### 19　界面上为什么会有反射？何时不反射？

Why does reflection occur? When does it vanish at normal incidence?

正入射时若波阻抗不同，仅一列透射波不能同时满足切向 E、H 连续，需反射波补足。Γ＝(η₂−η₁)/(η₂＋η₁)，阻抗相同则 Γ＝0。不同材料也可阻抗匹配。

An impedance mismatch generally requires a reflected wave to satisfy both tangential boundary conditions. Equal impedances eliminate normal reflection.

18:15、18:41、20:29 · P4 第8项 · W4–5 · B4–6 · 主讲义 15

### ★ 20　反射磁场为什么多一个负号？

Why does the reflected magnetic field have an extra minus sign?

正入射取同一电场参考轴，反射后传播方向反转，k̂×E 改号。界面列 A＋B＝C 和 (A−B)/η₁＝C/η₂。这个负号与反射电场振幅 B 自身的正负分开算。

Reversing propagation reverses the cross product for the same electric reference axis. This sign is separate from the phase of the reflection coefficient.

13:29、20:40 · W4–5 · B4–6 · 公式纸2 Proof · 主讲义 15

### 21　电场透射系数能大于 1 吗？

Can the electric-field transmission coefficient exceed one?

能。场幅比不是功率比。无损正入射 η₂＝2η₁ 时，Γ＝1/3，τ＝4/3，但 R＝1/9，T＝(η₁/η₂)｜τ｜²＝8/9。只知 R 不能还原反射相位。

Yes. Power depends on impedance as well as amplitude. A larger transmitted electric field does not imply a gain of power.

延伸 · 20:29 · W5 · B4–6 · 公式纸2 · 主讲义 15

### 22　跨界面哪些量不变？为什么折射角会变？

What is conserved across a stationary planar interface?

边界条件对所有位置、时刻成立，故频率与切向波数相同。波数大小随介质变，法向分量调整，得到 n₁sinθi＝n₂sinθt。角从法线量，波矢垂直等相位面。

Phase matching preserves frequency and tangential wave number. The normal component adjusts to the new medium, giving Snell’s law.

18:03、19:24 · B3、B5 · W8–9 · 主讲义 18

### ★ 23　斜入射怎样选 TE、TM？六个场从哪来？

How do you select TE or TM and construct all six fields?

入射波矢与法线张成入射面，E 垂直为 TE，平行为 TM。求入、反、透三个波矢与电场，再各用自己的方向和阻抗算 H。W8 的 E 沿 y、波矢在 xz 面，因此为 TE。

Use the plane defined by the incident wave vector and the normal. Select the matching Fresnel coefficients and find H separately for each wave.

18:41、20:40、21:14–21:40 · W8–9 · 公式纸2 · 主讲义 19

### 24　沿波功率与穿过界面的功率有什么区别？

Why is a cosine needed for power crossing an interface?

坡印廷矢量沿能流方向。穿过单位界面面积取法向分量 S cosθ，穿面积 A 再乘 A。W9 的 0.3704 W/m² 是沿波大小，0.3534 W/m² 是法向分量。守恒比较法向分量。

Only the normal component of the average Poynting vector crosses the interface. Compare normal fluxes when checking energy conservation.

配套 · W9 第e问 · B3 · 公式纸2–3 · 主讲义 21