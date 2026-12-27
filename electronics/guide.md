# 电子电路应用中英双语学习讲义

*Electronics and Labs · 中英双语基础详解版 / Illustrated Study Guide*

按 11 份课件的 371 页编排。先读中文，再用英文核对术语。每节页码按原课件 PDF 的实际页序标注，原始 PDF 未随讲义分发。标为“补充”或“变化题”的内容用于练习，遇到课件数值与代入结果不一致时，会分开列出。

The eleven slide sets span 371 pages. Page references follow the original PDF order. The source PDFs are not included. Supplementary problems and variants offer extra practice. Where a printed value differs from the calculation, both are identified.

> **第一次学 · First pass**  
> 从[分压例题](#notation-practice)开始。先遮住解答，给电路标上输入、输出和地。再写一条节点方程，最后检查电流方向和单位。  
> Start with the divider. Mark the input, output and ground. Write one node equation, then check the current signs and units.

<a id="final-exam"></a>

## 期末考试范围 · Final Exam

**[作业重点 · 4 份中英题目与解析](#homework)**

[直达 8 项复习重点](#priorities)

> **Canvas 已确认 · 第 6–11 章**  
> Final Exam 公告（12 月 6 日）规定从 Slide Pack #6 开始，涵盖期中之后一直到课程结束的全部授课内容。课程单元的 Final Exam Content 分界线下依次列出第 6–11 份课件。第 1–5 章可用于回查先修知识。  
> **2026 年 12 月 28 日，星期一，18:30–20:30**。以解题为主，包含电路绘图。适用时须写出过程。只可带基本文具和计算器。试卷随附公式表，不提前发放，可能不覆盖全部所需公式。老师要求提前掌握基本方程，并复习所有课堂笔记、课堂讨论和作业。

**Official guidance**　Monday, 28 December 2026, 18:30–20:30. All material taught from Slide Pack 6 through the end of the course is in scope. Expect problem solving and circuit drawing. Show your working. Bring only basic stationery and a calculator. A formula sheet is supplied with the paper, may be incomplete and will not be circulated beforehand. Learn basic equations and revisit notes, discussions and homework.


<a id="priorities"></a>

### 期末复习重点 · Practice priorities

老师确认的范围是第 6–11 章。下列编号用于定位练习，考前一天请按小节标签安排时间，不代表官方划重点或分值分配。

1. [尾电流源差分对](#practice-7-13)　第 7 章 · 40–43 页　**专项练习**
2. [跨接电阻差分对](#practice-7-15)　第 7 章 · 45–47 页　**专项练习**
3. [三级运放例 15.4](#practice-8-5)　第 8 章 · 25–29 页　**专项练习**
4. [米勒效应与上截止频率](#practice-11-5)　第 11 章 · 13–20 页　**专项练习**
5. [低频电容设计](#practice-11-3)　第 11 章 · 11–12 页　**专项练习**
6. [三种 MOS 电流镜](#practice-9-4)　第 9 章 · 23 页　**专项练习**
7. [有源负载与带载增益](#practice-10-2)　第 10 章 · 10–14 页　**专项练习**
8. [多级放大器的级间加载](#practice-6-2)　第 6 章 · 6.2–6.3 节　**专项练习**

### 按章练画和计算 · Drawing and calculation checklist

下表是依据课件编写的自测建议。公告没有指定各章分值、必出题目或免考小节。先遮住图重画，再遮住解答算一次。  
These are practice targets, not an official weighting or a prediction of specific questions.

|范围 / Scope|先画 / Draw|再算 / Solve|
|---|---|---|
|[6 多级放大器](#chapter-06) · 33 页|三级交流等效图，标出每级输入电阻|6.2–6.4 带载电压增益、电流与功率增益、低频截止点|
|[7 差分放大器](#chapter-07) · 47 页|直流、差模、共模三张半电路|7.7、7.11–7.15 工作点、输入范围、端口电阻、CMRR 和反向设计|
|[8 运放内部电路](#chapter-08) · 33 页|差分级、共射级、跟随级及各级负载|8.2–8.5 基极分流、三级增益和输出电阻|
|[9 电流镜](#chapter-09) · 25 页|参考管短接、上下镜、不同尺寸 MOS 镜|9.1–9.5 设定电阻、镜比与非理想误差|
|[10 有源负载](#chapter-10) · 15 页|在同一输出节点画两只管的输出电阻|10.2–10.3 用 KCL 求空载和带载增益|
|[11 频率响应](#chapter-11) · 21 页|三只外接电容的测试电路和高频模型|11.2–11.6 下限设计、中频增益、米勒电容、上限与带宽|

**两小时考试的练习方法**　拿到电路先写清输出取哪两个点，画出参考方向。直流先标 Q 点并检查工作区，交流再换模型。计算保留符号和单位，最后检查反相次数、数量级和适用条件。公式表内容尚未公布，可先默写 $g_m=I_C/V_T$、$r_\pi=\beta/g_m$、$r_o\approx V_A/I_C$、$20\log_{10}|A|$ 和 $1/(2\pi RC)$，再用节点方程推导其余关系。

**Practice tip**　Label output polarity, solve the bias point, verify the device region and draw the incremental circuit. Show units and check gain signs. The suggested equations above are study aids.

---


<a id="homework"></a>
### 作业重点与章末解析 · Homework review

老师要求复习所有作业。第 6–11 章是公告划定的期末范围。先练作业 3、4，再用作业 1、2 检查基础。以下解答按原题逐步推导，供独立验算，未标作教师标准答案。

**期末应用 / Exam practice**

- [作业 3 · 共射电路的三个电容](#hw3)　原题见第 5 章末。另见[第 6 章末的截止频率检查](#hw3-sctc)与[第 11 章末的整机设计](#hw3-freq)。
- [作业 4 · 三组 MOS 电流镜](#hw4)　第 9 章末。分别练习理想镜比和沟道长度调制。

**先修回顾 / Foundations**

- [作业 1 · Z、Y、h、g 四组矩阵](#hw1)　第 2 章末。用开路、短路和互易性检查符号。
- [作业 2 · NPN 管两道计算](#hw2)　第 3 章末。识别结电压的方向，分清基极、集电极与发射极电流。

**Study tip**　Solve each circuit on paper before checking the worked solution. Homework 3 connects single-stage design with frequency response. Homework 4 revisits the three mirrors in §9.4.

---

<a id="toc"></a>

## 目录 Contents

- [期末考试范围与自测表 · Final Exam](#final-exam)

- **先修回顾** [1 模拟信号与运算放大器 · Analog Signals and Operational Amplifiers](#chapter-01)
- **先修回顾** [2 二端口网络 · Two Port Networks](#chapter-02)
- **先修回顾** [3 二极管与双极型晶体管 · Diodes and Bipolar Junction Transistors](#chapter-03)
- **先修回顾** [4 交直流等效与小信号模型 · DC and AC Equivalents and Small Signal Models](#chapter-04)
- **先修回顾** [5 单管放大器 · Single Transistor Amplifiers](#chapter-05)
- **期末范围** [6 多级放大器 · Multistage Amplifiers](#chapter-06)
- **期末范围** [7 差分放大器 · Differential Amplifiers](#chapter-07)
- **期末范围** [8 运放内部电路的演进 · Evolution of Operational Amplifiers](#chapter-08)
- **期末范围** [9 电流镜 · Current Mirrors](#chapter-09)
- **期末范围** [10 有源负载 · Active Loads](#chapter-10)
- **期末范围** [11 放大器的频率响应 · Frequency Response](#chapter-11)
- [附录 公式与解题步骤 · Appendix Problem Solving and Formula Reference](#chapter-appendix)

### 重点例题与变化图 · Worked Problems and Circuit Variants

- [分压、开路和短路 · Divider, open and short](#notation-practice)
- [四种运放接线 · Four op amp connections](#opamp-variants)
- [二端口从 Z 换到 h · Converting Z to h](#convert-h)
- [5.26 从曲线读电流 · Reading a transistor curve](#read-526)
- [共射的六种电路图 · Six CE circuit views](#amplifier-equivalents)
- [从原图算 Q 点 · Complete Q-point calculation](#bias-worked-example)
- [共射例题及旁路比较 · CE bypass comparison](#ce-example)
- [共源例题及旁路比较 · CS bypass comparison](#cs-example)
- [逐只电容求下截止频率 · Capacitor-by-capacitor cutoff estimate](#cascade-design)
- [511 Hz 和 505 Hz 的差别 · Checking the C4 calculation](#c4-check)
- [从仿真曲线读 −3 dB · Reading the simulated cutoff](#sweep)
- [差分对 BJT 直流 Q 点 · BJT differential-pair bias](#diff-pair-bias)
- [差模与共模的半电路 · Differential and common-mode half-circuits](#diff-mode-halves)
- [两输出之间接负载 · Bridged differential load](#bridge)
- [差分放大器 46 dB 设计题 · 46 dB differential-amplifier design](#diff-pair-design)
- [先做题再对答案 · Self-test](#self-test)

## 符号约定 Notation

V、I 的大写字母配大写下标通常表示直流偏置，小写 v、i 常表示交流增量或随时间变化的总量，以各节定义为准。∥ 表示并联，矩阵写法 [a, b / c, d] 表示两行。课件图和题号沿用原标注，引用页码以 PDF 阅读器的页序为准。

Uppercase V and I with uppercase subscripts generally denote bias values. Lowercase v and i denote increments or time-dependent totals as defined in context. The symbol ∥ means a parallel combination. Matrix notation [a, b / c, d] lists two rows. Figure and problem numbers follow the slides, while source page numbers follow PDF order.

**计算前先统一单位 · Units before substitution**

| 手边的量 · Given | 直接组合 · Shortcut | 实例 · Check |
| --- | --- | --- |
| 电流与电阻 Current × resistance | mA × kΩ = V | $0.25\,\mathrm{mA}\times 12\,\mathrm{k\Omega}=3\,\mathrm V$ |
| 电压与电阻 Voltage ÷ resistance | mV ÷ kΩ = μA | $5\,\mathrm{mV}/10\,\mathrm{k\Omega}=0.5\,\mathrm{\mu A}$ |
| 跨导与电阻 Transconductance × resistance | mS × kΩ = 1 | $2\,\mathrm{mS}\times20\,\mathrm{k\Omega}=40$ |
| 电阻与电容 Resistance × capacitance | kΩ × μF = ms | $2\,\mathrm{k\Omega}\times10\,\mathrm{\mu F}=20\,\mathrm{ms}$ |

**为什么要换单位？** $1\,\mathrm{mA}=10^{-3}\,\mathrm A$，$1\,\mathrm{k\Omega}=10^3\,\Omega$，两者相乘时指数相消。再小的量按 $1\,\mathrm{\mu A}=10^{-6}\,\mathrm A$、$1\,\mathrm{nA}=10^{-9}\,\mathrm A$、$1\,\mathrm{pA}=10^{-12}\,\mathrm A$、$1\,\mathrm{fA}=10^{-15}\,\mathrm A$ 换算。

The milli and kilo factors cancel in a product. In a ratio, divide the powers of ten first. A millivolt divided by a kilohm gives a microamp.

<a id="notation-practice"></a>

### 预备课 从一条支路读起 · Reading a branch

图中的黑点表示导线连接。同一条理想导线上的点有相同电位。$v_{ab}=v_a-v_b$ 表示把 A 当正端、B 当负端。$v_o$ 常表示输出对地电压。先任选一个电流箭头，若算得负值，实际电流反向。

A filled dot marks a junction. Points on one ideal wire have the same potential. In $v_{ab}=v_a-v_b$, A is the positive reference and B the negative reference. The symbol $v_o$ usually means output voltage relative to ground. Choose a current arrow first. A negative result means the actual current flows the other way.

![分压、负载、开路、短路 / Division, load, open circuit, and short circuit](figures/fig-01.png)

**入门例题 · Warm-up.** $V_s=6\ \mathrm V$，$R_1=2\ \mathrm{k\Omega}$，$R_2=4\ \mathrm{k\Omega}$。求各图 $v_x$，图 B 中另接 $R_L=4\ \mathrm{k\Omega}$。 Find $v_x$ in each panel, using a 4 kΩ load in B.

1. **A 串联分压 · Series divider.** 两个电阻流过同一电流。先求 $i=6/(2+4)=1\ \mathrm{mA}$，再求 $v_x=iR_2=4\ \mathrm V$。 Both resistors carry 1 mA, giving 4 V across the lower resistor.
2. **B 加载 · Loaded divider.** $R_L$ 与 $R_2$ 的两端接在同一对节点，故下臂变为 $4\parallel4=2\ \mathrm{k\Omega}$，$v_x=6(2/(2+2))=3\ \mathrm V$。验算：流入节点的 1.5 mA 分为两路，各 0.75 mA。 Both resistors share the same endpoints. The parallel leg is 2 kΩ, giving 3 V. The entering 1.5 mA splits evenly.
3. **C、D 开路和短路 · Open and short.** C 中断开的支路无电流，$R_1$ 上无压降，$v_x=6\ \mathrm V$。D 中导线把节点接地，$v_x=0$，但 $R_1$ 中仍流过 3 mA。 The open leaves the output at 6 V with zero current. The short forces 0 V while 3 mA still flows through $R_1$。

> KCL 在一个节点上写总流入等于总流出。KVL 沿一圈写有符号电压变化之和为零。  
> KCL balances currents at one node. KVL sums signed voltage changes around a loop to zero.

**回到图 B · Check panel B.** 取地电位为零。用 V、kΩ、mA 写 KCL，左边是流入，右边是两条流出支路的电流大小。

$$
\frac{6-v_x}{2}=\frac{v_x}{4}+\frac{v_x}{4}
\quad\Rightarrow\quad 12-2v_x=2v_x
\quad\Rightarrow\quad v_x=3\ \mathrm V .
$$

沿电源、$R_1$、$R_2$ 绕回地，KVL 给 $+6-1.5\times2-0.75\times4=0$ V。并联分流后，$R_2$ 上的电流只有 $R_1$ 的一半。

The incoming current equals the sum in both lower branches. Multiply the node equation by four to recover 3 V. Following the source and the two resistors around a loop gives a 6 V rise and two 3 V drops.

<a id="chapter-01"></a>

## 1 模拟信号与运算放大器 · Analog Signals and Operational Amplifiers

> **[先修回顾 · Prerequisites](#final-exam)**　本章在第 6 份课件之前，可按需回查。

原课件 / Source PDF · 1_Introduction_v2.pdf · 40 页 / pages

### 1.1 模拟信号与放大的能量来源 · Analog signals and amplifier power

*课件 PDF 页 / Source PDF pp. 1–9*

模拟信号能在一定范围内连续取值。温度、电压或声压可用随时间变化的波形表示。模拟处理直接作用于这些波形。放大提高幅度，滤波选择频率，调制把信息加载到载波上，混频利用乘积产生和频与差频。广播与电视、音频设备、测量仪器、生理信号采集都会用到这些操作。

An analog signal can take continuously varying values. Temperature, voltage, and sound pressure can be represented by time-dependent waveforms. Amplification changes amplitude, filtering selects frequencies, modulation puts information on a carrier, and mixing produces sum and difference frequencies. Applications include broadcasting, audio, instrumentation, and physiological signal acquisition.

传感器的原始信号可能太弱，信号也可能在传输后衰减。在线性工作范围内，放大器保持基本波形并按比例放大电压、电流或功率。输入控制输出，负载获得的附加能量来自供电。电压放大器的负载阻抗越高，给定输出电压所需的电流越小。

A transducer may produce a weak signal, and transmission can attenuate it further. A linear amplifier scales voltage, current, or power while preserving the basic waveform. The signal controls the output, and the power supply provides energy delivered to the load. A higher load impedance draws less current at the same output voltage.

#### 补充例题 · Supplementary example

**题目 / Problem**　传感器输出正弦峰值 10 mV，放大器电压增益 50，负载 1 kΩ。先取理想信号源，求输出峰值、电流峰值及平均负载功率。

Find peak voltage, peak current and average load power for an ideal source.

![题图 1 / Figure 1](figures/question-ampl.png)

**分步解析 / Worked solution**

传感器给出 10 mV 峰值，线性电压增益为 50。输出为 0.50 V 峰值。如果负载为 1 kΩ，输出电流峰值为 0.50 mA。对正弦波，平均负载功率为 (0.50/√2)²/1000 = 0.125 mW。

A sensor produces 10 mV peak and the voltage gain is 50. The output is 0.50 V peak. A 1 kΩ load draws 0.50 mA peak. For a sine wave, the average load power is (0.50/√2)²/1000 = 0.125 mW.



#### 先算源分压再算增益 · Source Division Before Gain

**题目 / Problem**　信号源开路峰值 10 mV，内阻 9 kΩ。放大器输入电阻 1 kΩ，带载增益 50，负载 1 kΩ。求实际输入、输出峰值、总增益和平均负载功率。

Include the input divider and find the overall gain and load power.

![题图 1 / Figure 1](figures/question-ampl.png)

**分步解析 / Worked solution**

若传感器开路电压为 10 mV，内阻 9 kΩ，接入输入电阻为 1 kΩ 的放大器，实际输入只有 $10(1/(9+1))=1$ mV。内部电压增益 50 给出 50 mV 峰值。接 1 kΩ 负载时，正弦平均功率为 $(50\ \mathrm{mV}/\sqrt2)^2/(1\ \mathrm{k\Omega})=1.25$ μW。此时源到输出的电压增益为 $50/10=5$。

A sensor with 10 mV open-circuit amplitude and 9 kΩ source resistance drives only 1 mV into a 1 kΩ input. A stage gain of 50 gives 50 mV peak, or 1.25 μW of average sine-wave power into 1 kΩ. The source-to-output gain is 5.



### 1.2 运放的差分输入与负反馈 · Differential inputs and negative feedback

*课件 PDF 页 / Source PDF pp. 10–17*

运放是直流耦合、高开环电压增益的放大器。直流耦合允许放大恒定差分信号。输入端 $v_{+}$、$v_{-}$ 分别为同相和反相端。常见运放的单端输出相对于电路参考点测量，全差分放大器则用两输出端的电压差。电源端决定可用的输出摆幅。

An operational amplifier is a DC-coupled voltage amplifier with high open-loop gain. DC coupling allows amplification of a steady differential input. The noninverting and inverting inputs are $v_{+}$ and $v_{-}$. A conventional single-ended output is measured against the circuit reference. A fully differential amplifier uses the voltage difference between two output terminals. The supply rails constrain the available output swing.

$$
v_o = A_{\mathrm{OL}}(v_+-v_-)
$$

若输出上升经反馈使 $v_{-}$ 上升，而 $v_{+}$ 保持不变，则差分电压变小，输出变化受到抑制。稳定负反馈、输出在线性范围且环路增益很大时，$v_{+}\approx v_{-}$，即虚短。理想输入阻抗无穷大，所以 $i_{+}=i_{-}$=0，即虚断。$v_{+}$ 接地时，$v_{-}$ 近似虚地，仍需用 KCL 求其电流路径。开环时微小差分输入就可能令输出触及电源限制。

If an output rise feeds back to raise $v_{-}$ while $v_{+}$ stays fixed, it reduces the differential input and opposes the change. With stable negative feedback, linear operation, and large loop gain, $v_{+}\approx v_{-}$. This is the virtual short. Infinite ideal input impedance gives $i_{+}=i_{-}$=0. Grounding $v_{+}$ makes $v_{-}$ a virtual ground, and KCL still governs currents in the connected network. Open-loop operation can drive the output to a rail for a very small differential input.

#### 虚短的使用顺序 · When the Virtual Short Applies

1. **跟反馈线。** 固定输入，假设 $v_o$ 略升。如果 $v_+-v_-$ 随之下降，反馈对抗原变化。 Hold the input and imagine that the output rises. A decrease in $v_+-v_-$ identifies negative feedback.
2. **查输出范围。** 先用线性模型算所需输出，然后和供电下的可用摆幅比较。若输出已贴到某个极限，固定这个输出值并重新列输入节点 KCL。 Compute the output requested by the linear model. When it exceeds the available swing, use the limiting output and write a new node equation.
3. **区分两条近似。** 理想输入不吸电流，表示输入引脚支路电流为零。虚短表示输入端电压近似相同，外部电阻仍可能有电流。 Zero input current is a statement about the pins. A virtual short is a statement about their voltages. Currents through the surrounding resistors can be nonzero.

### 1.3 三种闭环电路及设计例题 · Three closed-loop circuits and design examples

*课件 PDF 页 / Source PDF pp. 18–24*

![反相运放的输入和反馈路径（课件第 18 页） / Input and feedback paths of the inverting amplifier (slide p. 18)](figures/fig-02.png)

*反相运放的输入和反馈路径（课件第 18 页） / Input and feedback paths of the inverting amplifier (slide p. 18)*

反相电路中，输入经 $R_{1}$ 到反相节点，$R_{2}$ 从输出回到该节点，同相端接地。虚地使输入电阻电流为 $v_{i}/R_{1}$。运放输入不取电流，所以该电流全经 $R_{2}$ 返回输出，按节点方程得到负号。

In the inverting circuit, $R_{1}$ feeds the summing node, $R_{2}$ connects the output back to it, and $v_{+}$ is grounded. The virtual ground sets the input-resistor current to $v_{i}/R_{1}$. The ideal amplifier draws no input current, so the same current flows toward the output through $R_{2}$ and KCL gives the minus sign.

$$
\frac{v_i-0}{R_1}=\frac{0-v_o}{R_2}\quad\Longrightarrow\quad\frac{v_o}{v_i}=-\frac{R_2}{R_1}
$$

同相电路把 $v_{i}$ 加在 $v_{+}$。反相端接输出分压器，$R_{1}$ 到地、$R_{2}$ 到输出，由 $v_{-}=v_{o}\,R_{1}$/($R_{1}+R_{2}$) 与 $v_{-}\approx v_{i}$ 得到增益。直接把输出接反相端可得电压跟随器。求和电路让各输入电阻接到同一个虚地点，各支路电流相加后流过反馈电阻，因此能做加权求和。

The noninverting circuit applies $v_{i}$ to $v_{+}$. Its feedback divider has $R_{1}$ to ground and $R_{2}$ to the output. Equating $v_{i}$ to $v_{o}\,R_{1}$/($R_{1}+R_{2}$) gives the gain. Direct feedback to the inverting input gives a follower. A summing amplifier feeds all input resistors into one virtual-ground node. Their currents add and flow through the feedback resistor, giving a weighted sum.

$$
A_{\mathrm{noninv}}=1+\frac{R_2}{R_1},\qquad v_{o,\mathrm{sum}}=-R_f\sum_j\frac{v_j}{R_j}
$$

#### 课件例题 1–3 · Slide examples 1–3

**题目 / Problem**　图 A、B 的输入电阻 R₁ 均为 1 kΩ，输入 0.5 V。分别设计增益 −5、+6，求反馈电阻与输出。图 C 输入 0.5 V、负载 1 kΩ，求输出电流。图 D 中 1 V 经 2 kΩ、2 V 经 5 kΩ 输入，反馈 10 kΩ。求理想输出，再对 −5 V 下限检查虚地。

Design A and B, find the load current in C and test the clipping limit in D.

![题图 1 / Figure 1](figures/fig-03.png)

**分步解析 / Worked solution**

**A–D 核对**　A 的反馈电阻为 5×1 kΩ＝5 kΩ，输出 −2.5 V。B 的反馈电阻为 (6−1)×1 kΩ＝5 kΩ，输出 +3 V。C 输出 0.5 V，电流为 0.5 mA。D 理想输出为 −10×(1/2+2/5) V＝−9 V，触及 −5 V 限幅后反相节点电压变为 0.5 V。

Both designs use 5 kΩ. The summer clips at −5 V, so its inverting terminal is no longer at virtual ground.

第 24 页 LTspice 活动可用理想或近理想运放、输入电源与电阻，给运放正确供电后运行 `.op`。比较 V(out) 和预期值，再检查 V($v_{+}$) 与 V($v_{-}$)。这是直流工作点检查。

For the page 24 LTspice activity, wire an ideal or near-ideal op amp, resistors, signal source, and supply rails. Run `.op`. Compare V(out) with the predicted value and inspect the two input node voltages. This is a DC operating-point check.



<a id="opamp-variants"></a>

#### 四种接线的逐步例题 · Worked Problems for Four Connections

图 A、B 的 $R_f$ 是课件中称作 $R_2$ 的反馈电阻。图 D 的 $R_2$ 专指第二路输入电阻。图中省略运放供电引脚。 The feedback resistor $R_f$ in A and B is called $R_2$ on the slides. In D, $R_2$ is the second input resistor. The supply pins are omitted.

**题目 / Problem**　A、B 均取 R₁＝1 kΩ、输入 0.5 V，目标增益 −5 与 +6。C 取 0.5 V 输入、1 kΩ 负载。D 的两路输入为 1 V / 2 kΩ 和 2 V / 5 kΩ，反馈 10 kΩ，输出下限 −5 V。求 A、B 的反馈阻值和输出，C 的负载电流，D 限幅前后的输出与反相端电位。

Calculate the four outputs, the feedback resistors, the follower current and the clipped summing-node voltage.

![题图 1 / Figure 1](figures/fig-03.png)

**分步解析 / Worked solution**

**A 反相设计 · Inverting design.** 给定 $R_1=1$ kΩ、$A_v=-5$、$v_i=0.5$ V，求反馈电阻和输出。 Find the feedback resistance and output.

1. 同相端接地，所以在线性负反馈中 $v_-\approx0$。输入支路流入 $i_1=(0.5-0)/(1\ \mathrm{k\Omega})=0.50$ mA。 The plus terminal is grounded. At the virtual-ground node, the input branch supplies 0.50 mA.
2. 节点电流只能经反馈电阻流向输出，故 $(v_i-0)/R_1=(0-v_o)/R_f$。移项得 $A_v=-R_f/R_1$，因此 $R_f=5$ kΩ。 KCL sends that current through feedback. Rearranging gives $A_v=-R_f/R_1$, hence 5 kΩ.
3. $v_o=-2.50$ V。从 0 V 到 −2.50 V，5 kΩ 中确实流过 0.50 mA，方向一致。 The output is −2.50 V, giving the expected current and direction through feedback.

**B 同相设计 · Noninverting design.** 给定增益 6、$R_1=1$ kΩ、$v_i=0.5$ V。 The target gain is 6.

1. $v_+=0.5$ V，由图找出 $v_-=v_oR_1/(R_1+R_f)$。 The feedback divider gives this expression for $v_-$.
2. 令 $v_-=0.5$ V，则 $6=1+R_f/R_1$，所以 $R_f=5$ kΩ、$v_o=3.0$ V。 Equating the two input voltages gives 5 kΩ and 3.0 V.
3. 回代：$3\times1/(5+1)=0.5$ V。此处反相输入节点的电位为 0.5 V。 Back substitution gives 0.5 V at the inverting node.

**C 接负载的跟随器 · Loaded follower.** $v_i=0.5$ V，输出接 1 kΩ。反馈导线把 $v_o$ 直接送到 - 端，因此 $v_o\approx0.5$ V，输出供给负载 0.5 mA。真实器件还受输出电流限制。 With the feedback wire connecting output to the minus input, the output follows the 0.5 V input and supplies 0.5 mA to the load. Check the device's output-current limit.

**D 求和 · Weighted summer.** $R_f=10$ kΩ，两路分别为 (1 V, 2 kΩ) 和 (2 V, 5 kΩ)。

1. 在虚地求和点，两路流入电流分别为 0.50 和 0.40 mA。 The two branches supply 0.50 and 0.40 mA to the summing node.
2. 两路相加，0.90 mA 必须流过反馈电阻。因此 $v_o=0-(0.90\ \mathrm{mA})(10\ \mathrm{k\Omega})=-9$ V。 The feedback path carries 0.90 mA and gives −9 V.
3. **饱和变化题 · Clipping variant.** 若给定理想化输出下限 −5 V，则保持原电阻接线，令 $v_o=-5$ V。重写 $\frac{1-v_-}{2\,\mathrm{k\Omega}}+\frac{2-v_-}{5\,\mathrm{k\Omega}}=\frac{v_-+5}{10\,\mathrm{k\Omega}}$，解得 $v_-=+0.50$ V。此时 $v_+-v_-<0$，与输出贴负限一致。 With a hard −5 V output limit, substitute that output in KCL. The summing node rises to +0.50 V. The differential input is negative, consistent with the lower limit.

**限幅后怎样验算 · Check after clipping.** 将上式同乘 10 kΩ，可得 $5(1-v_-)+2(2-v_-)=v_-+5$，即 $4=8v_-$。此时两路流入分别是 $(1-0.5)/2=0.25$ mA 和 $(2-0.5)/5=0.30$ mA。反馈支路流出 $(0.5+5)/10=0.55$ mA，电流正好守恒。

Multiplying by 10 kΩ gives $4=8v_-$. At 0.50 V, the incoming currents add to 0.55 mA, exactly the feedback current. The ideal input still draws zero current even though the input voltages differ.



### 1.4 八项理想特性与真实限制 · Eight ideal properties and real limits

*课件 PDF 页 / Source PDF pp. 25–36*

| 理想特性 Ideal property | 分析含义与实际偏差 Interpretation and practical limit |
| --- | --- |
| $A_{\mathrm{OL}}$ → ∞ | 在线性负反馈下趋近虚短。有限 $A_{\mathrm{OL}}$ 产生闭环增益误差。 Large loop gain gives a virtual short. Finite open-loop gain introduces closed-loop gain error. |
| $R_{\mathrm{in}}$ → ∞ | 理想输入不取电流。实际输入偏置电流经过源阻会产生压降。 Ideal inputs draw no current. Real bias currents can develop voltage across source resistance. |
| $R_{\mathrm{out}}$ → 0 | 理想输出是刚性的电压源。实际有输出阻抗与电流上限。 The ideal output is a stiff voltage source. Real outputs have impedance and current limits. |
| 无限带宽 Infinite bandwidth | 理想增益无高频下降。单主极点运放常用 $f_{\mathrm{CL}}$≈GBW/噪声增益估算。 Ideal gain has no roll-off. For a dominant-pole op amp, $f_{\mathrm{CL}}$≈GBW/noise gain. |
| 完全线性 Perfect linearity | 线性区输出与输入成比例，实际摆幅限制会导致削顶。 Output scales with input in the linear region. Real swing limits lead to clipping. |
| 零失调 Zero offset | 输入等效偏移为零。实际失调可按输入串联的微小直流电压建模。 The input-referred offset is zero. A small series DC voltage models real offset. |
| 零噪声 Zero noise | 理想运放无内部随机扰动，实际器件存在热噪声及低频闪烁噪声。 The ideal op amp adds no random disturbance. Real devices exhibit thermal and flicker noise. |
| 无限压摆率 Infinite slew rate | 实际输出有最大斜率 SR。正弦输出的峰值斜率为 2πf$V_{p}$。 Real outputs have a slope limit SR. A sine wave demands peak slope 2πf$V_{p}$. |

#### 补充例题 · Supplementary example

**题目 / Problem**　图 B 的噪声增益为 11，GBW＝1 MHz，SR＝0.5 V/μs。输出正弦峰值 2 V，分别求压摆率上限和小信号带宽，判断哪一项先限制频率。

Compare the slew-rate limit with the closed-loop bandwidth in B.

![题图 1 / Figure 1](figures/fig-03.png)

**分步解析 / Worked solution**

输出为 2 V 峰值正弦，SR=0.5 V/μs 时，按 2πf$V_{p}$≤SR 得 f≤39.8 kHz。若 GBW=1 MHz、噪声增益 11，估计小信号 −3 dB 带宽约 90.9 kHz。对这个幅度，压摆率约束先到。

A 2 V peak sine and SR=0.5 V/μs give f≤39.8 kHz from 2πf$V_{p}$≤SR. With a 1 MHz GBW and noise gain 11, the estimated small-signal bandwidth is about 90.9 kHz. The slope limit comes first at the stated amplitude.



#### 带宽和压摆率怎样做两次检查 · Separate Bandwidth and Slew Checks

**题目 / Problem**　图 B 的噪声增益 11，GBW＝1 MHz，SR＝0.5 V/μs。50 kHz 时分别要求 2 V、0.2 V 峰值，能否跟上？按单极点模型估算小信号实际峰值。

Check both amplitudes at 50 kHz and estimate the small-signal output.

![题图 1 / Figure 1](figures/fig-03.png)

**分步解析 / Worked solution**

接上一题的假设，$GBW=1$ MHz、噪声增益 11，估算闭环小信号带宽为 90.9 kHz。若希望输出为 2 V 峰值、50 kHz 的正弦，先算斜率峰值 $2\pi(50000)(2)=0.628$ V/μs。这个值大于给定的 0.5 V/μs，波形会受压摆率限制。把输出幅度减为 0.2 V 后，斜率降到 0.0628 V/μs，再按 90.9 kHz 带宽估计幅度衰减。有限带宽影响小信号幅频响应，压摆率还要代入幅值检查。

For a 1 MHz GBW and noise gain of 11, the small-signal closed-loop bandwidth is about 90.9 kHz. A 50 kHz sine with 2 V peak requires 0.628 V/μs, exceeding a specified 0.5 V/μs slew rate. At 0.2 V peak, the requirement drops to 0.0628 V/μs. Then use the bandwidth to estimate gain roll-off. The slew check depends on both frequency and amplitude.

**补完幅度检查 · Finish the amplitude check.** 假定是单主极点响应，0.2 V 为低频输出峰值。50 kHz 时，幅值比例为 $1/\sqrt{1+(50/90.9)^2}=0.876$，所以实际小信号峰值约 0.175 V。检查斜率时用的是峰值，若题目写 0.4 V 峰峰值，先除以 2。

For a single dominant pole, the response at 50 kHz is 87.6% of the low-frequency value. A low-frequency 0.2 V peak therefore becomes about 0.175 V peak. Halve a peak-to-peak specification before using the slew-rate formula.



### 1.5 有限增益与输入失调 · Finite open-loop gain and offset

*课件 PDF 页 / Source PDF pp. 37–40*

取 k=$R_{f}/R_{1}$，令失调 $V_{\mathrm{OS}}$ 等效加在同相端。反相节点仍不吸电流。由 KCL 得 $v_{o}$=(1+k)$v_{-}$−k$v_{i}$，而运放方程给 $v_{-}=V_{\mathrm{OS}}-v_{o}/A_{\mathrm{OL}}$。联立后同一个有限增益因子会同时修正信号项和失调项。失调乘的是噪声增益 1+k，失调的极性由模型约定决定。

Set k=$R_{f}/R_{1}$ and place the offset $V_{\mathrm{OS}}$ at the noninverting terminal. The inverting node still draws no input current. KCL gives $v_{o}$=(1+k)$v_{-}$−k$v_{i}$, and the amplifier equation gives $v_{-}=V_{\mathrm{OS}}-v_{o}/A_{\mathrm{OL}}$. Solving applies the same finite-gain factor to the signal and offset terms. The offset is weighted by noise gain 1+k, with its polarity set by the model convention.

$$
v_o=\frac{-kv_i+(1+k)V_{\mathrm{OS}}}{1+(1+k)/A_{\mathrm{OL}}}
$$

#### 课件题 · Slide problems

**题目 / Problem**　反相运放 Rf/R₁＝10。① 开环增益 10⁵，输入 0.1 V，无失调。求输出及理想值减实际值。② 开环增益 10⁴，输入 0.05 V，同相端等效加 +1 mV，求输出并讨论失调反向。

Find output and error with finite open-loop gain, then include the signed offset.

![题图 1 / Figure 1](figures/fig-02.png)

**分步解析 / Worked solution**

第 38 页 k=10，$A_{\mathrm{OL}}$=100,000，$v_{i}$=0.1 V，且仅计有限增益。输出 −1/1.00011 = −0.999890 V。理想输出是 −1.000000 V，按课件的“理想减实际”定义，误差约 −110 μV。第 40 页 k=10、$A_{\mathrm{OL}}$=10,000、$v_{i}$=0.05 V、$V_{\mathrm{OS}}$=+1 mV，得到 (−0.5+0.011)/1.0011 = −0.488463 V。若失调极性反向，把 +0.011 V 换成 −0.011 V。

Page 38 uses k=10, $A_{\mathrm{OL}}$=100,000 and $v_{i}$=0.1 V, with offset omitted. The result is −1/1.00011 = −0.999890 V. The ideal result is −1.000000 V, so ideal minus actual is about −110 μV. Page 40 uses k=10, $A_{\mathrm{OL}}$=10,000, $v_{i}$=0.05 V and $V_{\mathrm{OS}}$=+1 mV. The output is (−0.5+0.011)/1.0011 = −0.488463 V. Reverse the offset contribution if the modeled polarity reverses.



#### 有限增益和失调逐项回代 · Back Substitution for Gain and Offset

**题目 / Problem**　反相级反馈比 Rf/R₁＝10。分别取 (开环增益，输入，等效同相端失调)＝(100000，0.1 V，0) 与 (10000，0.05 V，+1 mV)。求反相节点电位、输出和误差，并检查失调反向的影响。

Solve for the summing node, output and error for both bias conditions.

![题图 1 / Figure 1](figures/fig-02.png)

**分步解析 / Worked solution**

第 38 页先保留 $v_-$。当 $R_f/R_1=10$，反相节点 KCL 化为 $v_o=11v_--10v_i$。有限开环模型给 $v_-=-v_o/100000$，代入 $v_i=0.1$ V 得 $(1+11/100000)v_o=-1$ V。因此 $v_o=-0.999890$ V，$v_-\approx10.0$ μV。按题页用理想值减实际值，误差约 −110 μV。

Keep the actual summing voltage. KCL gives $v_o=11v_--10v_i$, and the amplifier gives $v_-=-v_o/100000$. Substitution gives −0.999890 V and, on back substitution, approximately 10.0 μV at the inverting node. The slide's ideal-minus-actual error is about −110 μV.

第 40 页信号项是 $-0.50/1.0011$ V。单独把信号源置零后，正端 +1 mV 失调由同相增益 11 放大，有限增益使其贡献为 $+0.011/1.0011$ V。相加得 **−0.488463 V**。失调极性反向时改成负的失调项。

On p. 40 the signal term is $-0.50/1.0011$ V. With the signal source zeroed, the +1 mV offset sees a noninverting noise gain of 11 and contributes $+0.011/1.0011$ V. Their sum is −0.488463 V. Reverse the offset term if the offset polarity reverses.

![有限开环与限幅时的节点等效图 / Node equivalents for finite gain and clipping](figures/fig-04.png)

左图用关系 $v_o=A_{\mathrm{OL}}(V_{\mathrm{OS}}-v_-)$ 决定输出端的电压源；右图已知输出被钳在 −5 V，因此直接用固定值。两个圆圈表示可测量的输入节点，理想输入引脚不从节点抽取电流。这两张等效图分别对应 1.5 的有限增益题和 1.3 的求和限幅变化题。

In the left equivalent, $v_o=A_{\mathrm{OL}}(V_{\mathrm{OS}}-v_-)$ determines the output source. In the right equivalent, the output is fixed at the −5 V clipping limit. The open ends show observable node connections that carry zero ideal op amp input current. These are the equivalents used for the finite-gain problem and the clipped summer.



[↑ 返回目录 · Contents](#toc)

---

<a id="chapter-02"></a>

## 2 二端口网络 · Two Port Networks

> **[先修回顾 · Prerequisites](#final-exam)**　本章在第 6 份课件之前，可按需回查。

原课件 / Source PDF · Two_Ports_III.pdf · 36 页 / pages

### 2.1 端口约定与模型选择 · Port convention and model choice

*课件 PDF 页 / Source PDF pp. 1–8*

**先数端口 · Count ports.** 电阻只有一对接线端，属于一端口。放大器可把信号输入和输出各看作一对端子。即使两个下端共地，仍可分别测量两组电压和电流，构成二端口。

A resistor has one terminal pair. An amplifier can have an input pair and an output pair sharing one ground. The shared return still allows two port voltages and two port currents.

端口是一对端子，流入其中一个端子的电流等于从另一个端子流出的电流。线性二端口只描述外部四个量之间的两条独立关系。统一采用 $V_{1}$、$V_{2}$ 为上端对下端的电压，$I_{1}$、$I_{2}$ 都流入网络的正电压端。接纯电阻负载时 $I_{2}=-V_{2}/R_{L}$。小信号晶体管模型须围绕给定 Q 点使用。

A port consists of two terminals with equal and opposite terminal currents. A linear two-port gives two independent relations among four external quantities. $V_{1}$ and $V_{2}$ are measured from the upper terminal to the lower one, and $I_{1}$ and $I_{2}$ both enter the positive-voltage terminals. A resistive load gives $I_{2}=-V_{2}/R_{L}$. A transistor small-signal two-port applies around a specified bias point.

开路设 I=0，短路设 V=0。二端口参数的每一列都对应一个输入变量单独变化，其余独立变量为零。选择容易激励和测量的变量组，可以化简端口连接与计算。

An open circuit sets I=0 and a short circuit sets V=0. Each matrix column is measured by varying one independent variable with the other held at zero. Choose the representation that gives convenient excitation and termination conditions.

#### 端口电流的正方向与接线 · Current References and Test Connections

![Z 和 Y 的四种测试接线 / Four connections for Z and Y measurements](figures/fig-05.png)

两组电流箭头都指向二端口。开路是把端口的外部支路断开，令 $I=0$，端电压由网络决定。短路是用导线连接端子的两端，令 $V=0$，电流由网络决定。接输出负载之后，从网络流入负载的电流方向与 $I_2$ 相反。做题先写负载关系 $I_2=-V_2/R_L$，再代入二端口方程。

Both current arrows point into the two-port. An open sets $I=0$ and allows the terminal voltage to develop. A short sets $V=0$ and allows current to flow. Current delivered to a load is opposite the $I_2$ arrow, giving $I_2=-V_2/R_L$.

### 2.2 阻抗参数与 T 网络 · Impedance parameters and T networks

*课件 PDF 页 / Source PDF pp. 9–13*

$$
\begin{bmatrix}V_1\\V_2\end{bmatrix}=Z\begin{bmatrix}I_1\\I_2\end{bmatrix}
$$

输出开路 $I_{2}$=0 时，$z_{11}=V_{1}/I_{1}$、$z_{21}=V_{2}/I_{1}$。输入开路 $I_{1}$=0 时，$z_{12}=V_{1}/I_{2}$、$z_{22}=V_{2}/I_{2}$。四项均为 Ω。一般等效图每端由串联阻抗与电流控制电压源表达。互易时 $z_{12}=z_{21}$，可用 T 网络实现其端口关系，左串联为 $z_{11}-z_{12}$，中支路为 $z_{12}$，右串联为 $z_{22}-z_{12}$。端口对称还要求 $z_{11}=z_{22}$。

With $I_{2}$=0, $z_{11}=V_{1}/I_{1}$ and $z_{21}=V_{2}/I_{1}$. With $I_{1}$=0, $z_{12}=V_{1}/I_{2}$ and $z_{22}=V_{2}/I_{2}$. All entries have units of ohms. The general equivalent uses series impedances and current-controlled voltage sources. Reciprocity gives $z_{12}=z_{21}$. The reciprocal T has series arms $z_{11}-z_{12}$ and $z_{22}-z_{12}$ and a middle shunt impedance $z_{12}$. Port symmetry also requires $z_{11}=z_{22}$.

![T 形电阻网络（课件第 11 页） / T resistor network (slide p. 11)](figures/fig-06.png)

*T 形电阻网络（课件第 11 页） / T resistor network (slide p. 11)*

#### 课件第 11 和 13 页 · Slide problems on pp. 11 and 13

**题目 / Problem**　左右端口电流都流入网络。图一 T 形网络左右串联 20、30 Ω，中间对地 40 Ω。图二左臂 4 Ω、中臂 3 Ω、右臂为导线。分别用两次开路实验求 Z 矩阵。

Find both impedance matrices with two open-circuit tests per network.

![题图 1 / Figure 1](figures/fig-06.png)

![题图 2 / Figure 2](figures/question-L.png)

**分步解析 / Worked solution**

第 11 页 T 网络左 20 Ω、中间对地 40 Ω、右 30 Ω。输出开路时右臂无压降，所以 $V_{1}$=60$I_{1}$、$V_{2}$=40$I_{1}$。交换开路端后 $V_{1}$=40$I_{2}$、$V_{2}$=70$I_{2}$。第 13 页左臂 4 Ω、中臂 3 Ω、右臂为导线，对应 Z=[7, 3 / 3, 3] Ω。

In the p. 11 T network, the left arm is 20 Ω, the shunt 40 Ω, and the right arm 30 Ω. With the output open, its arm has no voltage drop and $V_{1}$=60$I_{1}$, $V_{2}$=40$I_{1}$. Opening the input gives $V_{1}$=40$I_{2}$ and $V_{2}$=70$I_{2}$. The p. 13 L network has 4 Ω on the left, 3 Ω to ground, and a wire on the right, so Z=[7, 3 / 3, 3] Ω.

$$
Z=\begin{bmatrix}60&40\\40&70\end{bmatrix}\,\Omega
$$



#### T 网络的两次测试和带载变化 · T Network Tests and Load Variant

**题目 / Problem**　左臂 20 Ω、右臂 30 Ω、中臂 40 Ω。依次从两侧注入 1 A，另一侧开路，求两端电压。再在端口 2 接 20 Ω，求输入电阻。

Apply 1 A to each port in turn. Then find the input resistance with a 20 Ω termination.

![题图 1 / Figure 1](figures/fig-06.png)

**分步解析 / Worked solution**

1. 第 11 页的左、右串联臂为 20 Ω、30 Ω，中央对地 40 Ω。**端口 2 开路、端口 1 注入 1 A。** 右臂无电流，中央节点与输出都是 40 V。左臂另掉 20 V，因此 $V_1=60$ V。Z 的第一列为 (60, 40) Ω。 Open port 2 and inject 1 A into port 1. The 30 Ω arm has no drop. Port 2 is at 40 V and port 1 is at 60 V.
2. **端口 1 开路、端口 2 注入 1 A。** 左臂无压降，$V_1=40$ V。$V_2=40+30=70$ V。第二列为 (40, 70) Ω。 Open port 1 and inject 1 A into port 2. The 20 Ω arm has no drop. The measurements are 40 V and 70 V.
3. **改接 20 Ω 负载。** 输入见 $20+[40\parallel(30+20)]=42.22\ \Omega$。用 Z 验算：由 $20I_2=-V_2$ 得 $90I_2=-40I_1$，故 $V_1/I_1=60-40(40/90)=42.22\ \Omega$。 With a 20 Ω load, direct reduction gives 42.22 Ω. Substituting the load constraint into the Z equations gives the same value.

第 13 页的 L 网络以导线替代右臂，中央与端口 2 同电位。重复两次开路测试，第一列为 (7, 3) Ω，第二列为 (3, 3) Ω。 The L network on p. 13 replaces the right arm with a wire. Repeat the two tests to obtain columns (7, 3) Ω and (3, 3) Ω.



### 2.3 导纳参数与 π 网络 · Admittance parameters and pi networks

*课件 PDF 页 / Source PDF pp. 14–17*

$$
\begin{bmatrix}I_1\\I_2\end{bmatrix}=Y\begin{bmatrix}V_1\\V_2\end{bmatrix}
$$

令 $V_{2}$=0 测 $y_{11}=I_{1}/V_{1}$、$y_{21}=I_{2}/V_{1}$。令 $V_{1}$=0 测 $y_{12}=I_{1}/V_{2}$、$y_{22}=I_{2}/V_{2}$。单位均为 S。一般等效图用并联导纳与电压控制电流源。互易时 $y_{12}=y_{21}$，π 等效的左对地、跨接、右对地导纳依次为 $y_{11}+y_{12}$、−$y_{12}$、$y_{22}+y_{12}$。

Set $V_{2}$=0 to obtain $y_{11}=I_{1}/V_{1}$ and $y_{21}=I_{2}/V_{1}$. Set $V_{1}$=0 to obtain $y_{12}=I_{1}/V_{2}$ and $y_{22}=I_{2}/V_{2}$. Units are siemens. The general equivalent uses shunt admittances and voltage-controlled current sources. For reciprocal $y_{12}=y_{21}$, the left shunt, bridge, and right shunt admittances are $y_{11}+y_{12}$, −$y_{12}$, and $y_{22}+y_{12}$.

#### 课件第 16 页 · Slide problem on p. 16

**题目 / Problem**　左、右对地电阻 4 Ω、8 Ω，上端跨接 2 Ω。取两端电流均流入，求 Y 矩阵，解释非对角元的符号。

Use nodal equations to find Y and explain the transfer signs.

![题图 1 / Figure 1](figures/question-pi.png)

**分步解析 / Worked solution**

输入与输出分别经 4 Ω 和 8 Ω 对地，端口上端用 2 Ω 相连。写 KCL，$I_{1}=V_{1}$/4+($V_{1}-V_{2}$)/2，$I_{2}=V_{2}$/8+($V_{2}-V_{1}$)/2。跨接支路流入短路端口的外部电流为负，因此非对角项为负。Y=[0.75, −0.50 / −0.50, 0.625] S。

The input and output shunts are 4 Ω and 8 Ω, and the bridge is 2 Ω. KCL gives $I_{1}=V_{1}$/4+($V_{1}-V_{2}$)/2 and $I_{2}=V_{2}$/8+($V_{2}-V_{1}$)/2. The bridge current exits the shorted port, so the off-diagonal coefficients are negative. Y=[0.75, −0.50 / −0.50, 0.625] S.



#### π 网络的短路电流方向 · Short Circuit Current in a Pi Network

**题目 / Problem**　图中 4 Ω 与 8 Ω 分别接地，中间跨接 2 Ω。将端口 2 短路，端口 1 加 1 V，再交换端口。求两次测试的端口电流。

Short one port and apply 1 V to the other. Find both current columns.

![题图 1 / Figure 1](figures/question-pi.png)

**分步解析 / Worked solution**

![课件第 16 页 π 网络 / Pi network from PDF p. 16](figures/fig-07.png)

1. 令 $V_2=0$、$V_1=1$ V。4 Ω 支路流 0.25 A，跨接 2 Ω 流 0.50 A，$I_1=0.75$ A。跨接电流经右端短路线流出，故 $I_2=-0.50$ A。 Short port 2 and drive port 1 with 1 V. The input supplies 0.75 A, and 0.50 A leaves through the short, giving a negative $I_2$.
2. 令 $V_1=0$、$V_2=1$ V。右侧 8 Ω 流 0.125 A，跨接流 0.50 A，$I_2=0.625$ A，$I_1=-0.50$ A。 Reverse the setup. The right source supplies 0.625 A and 0.50 A leaves the left terminal.
3. 所测电流各除以 1 V。交叉项相同且为负，单位都是 S。 Divide all measurements by 1 V to obtain Y in siemens.



### 2.4 混合参数与逆混合参数 · Hybrid and inverse hybrid parameters

*课件 PDF 页 / Source PDF pp. 18–22*

$$
\begin{bmatrix}V_1\\I_2\end{bmatrix}=h\begin{bmatrix}I_1\\V_2\end{bmatrix},\qquad \begin{bmatrix}I_1\\V_2\end{bmatrix}=g\begin{bmatrix}V_1\\I_2\end{bmatrix}
$$

| 参数 Entry | 测试方式 Measurement | 物理量 Quantity |
| --- | --- | --- |
| $h_{11}$, $h_{21}$ | $V_{2}$=0，$V_{1}/I_{1}$ 与 $I_{2}/I_{1}$ | 输入阻抗 Ω 与正向电流增益。 Input impedance and forward current gain. |
| $h_{12}$, $h_{22}$ | $I_{1}$=0，$V_{1}/V_{2}$ 与 $I_{2}/V_{2}$ | 反向电压增益与输出导纳 S。 Reverse voltage gain and output admittance. |
| $g_{11}$, $g_{21}$ | $I_{2}$=0，$I_{1}/V_{1}$ 与 $V_{2}/V_{1}$ | 输入导纳 S 与正向电压增益。 Input admittance and forward voltage gain. |
| $g_{12}$, $g_{22}$ | $V_{1}$=0，$I_{1}/I_{2}$ 与 $V_{2}/I_{2}$ | 反向电流增益与输出阻抗 Ω。 Reverse current gain and output impedance. |

h 的输入支路是 $h_{11}$ 串联受控电压源 $h_{12}\,V_{2}$，输出是受控电流源 $h_{21}\,I_{1}$ 并联 $h_{22}$ 导纳。g 将这两种支路对换，两矩阵可在可逆时互求。互易条件为 $h_{12}=-h_{21}$ 或 $g_{12}=-g_{21}$。

The h representation uses $h_{11}$ in series with a controlled voltage source $h_{12}\,V_{2}$ at the input. The output uses a current source $h_{21}\,I_{1}$ in parallel with admittance $h_{22}$. The g form swaps the branch types. The matrices are inverses when nonsingular. Reciprocity gives $h_{12}=-h_{21}$ or $g_{12}=-g_{21}$.

#### 课件第 20 页 · Slide problem on p. 20

**题目 / Problem**　T 网络左臂 2 Ω，右臂 3 Ω，中臂 6 Ω。取输入电流和输出电压为自变量，求 h 的四个元素。

Determine the hybrid matrix from a short and an open test.

![题图 1 / Figure 1](figures/question-t.png)

**分步解析 / Worked solution**

T 网络左臂 2 Ω、中央 6 Ω、右臂 3 Ω。输出短路时输入见 2+(6∥3)=4 Ω。并联部分分到 3 Ω 的电流为 (2/3)$I_{1}$，方向流出端口 2，故 $h_{21}$=−2/3。输入开路时左臂无电流，$V_{1}/V_{2}$=6/(3+6)=2/3，$h_{22}$=1/(9 Ω)。

The T has a 2 Ω left arm, 6 Ω shunt, and 3 Ω right arm. Shorting the output gives 2+(6∥3)=4 Ω at the input. The 3 Ω branch carries (2/3)$I_{1}$ outward from port 2, so $h_{21}$=−2/3. Opening the input removes current from the left arm. The divider gives $V_{1}/V_{2}$=6/(3+6)=2/3 and $h_{22}$=1/(9 Ω).



#### h 参数的两列和逆混合计算 · The Two h Columns and the Inverse

**题目 / Problem**　左 2 Ω、中 6 Ω、右 3 Ω。分别令输出短路、输入开路，求 h，再求逆混合参数 g。

Find h from the two tests and invert it to obtain g.

![题图 1 / Figure 1](figures/question-t.png)

**分步解析 / Worked solution**

![课件第 20 页 h 参数的开短路 / The h-parameter tests on PDF p. 20](figures/fig-08.png)

1. **$V_2=0$、$I_1=1$ A。** 中央看到 $6\parallel3=2$ Ω，所以电位为 2 V。左臂 2 Ω 再产生 2 V 压降，$V_1=4$ V。右臂有 $2/3$ A 流出端口，因此 $h_{11}=4$ Ω，$h_{21}=-2/3$。 Short port 2 and inject 1 A at port 1. The center sits at 2 V and the left terminal at 4 V. The right branch current leaves the network.
2. **$I_1=0$、$V_2=1$ V。** 右臂 3 Ω 与中支路 6 Ω 成串联，故 $I_2=1/9$ A。中央与输入都为 $2/3$ V，得到 $h_{12}=2/3$，$h_{22}=1/9$ S。 Open port 1 and drive port 2 with 1 V. Current is 1/9 A, and the center and left terminal are both at 2/3 V.
3. **改求 g。** $\det h=4/9+4/9=8/9$。求逆得 $g_{11}=0.125$ S、$g_{12}=-0.75$、$g_{21}=+0.75$、$g_{22}=4.50$ Ω。输出开路时左端见 $2+6=8$ Ω，和 $g_{11}=1/8$ S 相符。 Invert h using determinant 8/9. An independent check opens the output and finds 8 Ω at the input, confirming the first entry.



### 2.5 传输矩阵与参数转换 · Transmission matrices and parameter conversion

*课件 PDF 页 / Source PDF pp. 23–26*

$$
\begin{bmatrix}V_1\\I_1\end{bmatrix}=T\begin{bmatrix}V_2\\-I_2\end{bmatrix},\qquad T=\begin{bmatrix}A&B\\C&D\end{bmatrix}
$$

输出开路时 A=$V_{1}/V_{2}$、C=$I_{1}/V_{2}$。输出短路时 B=$V_{1}$/(−$I_{2}$)、D=$I_{1}$/(−$I_{2}$)。A、D 无量纲，B 单位 Ω，C 单位 S。因 −$I_{2}$ 是流向下一级的电流，级联矩阵从输入往输出按 T₁T₂… 相乘。串联阻抗给 [1, $Z_{s}$ / 0, 1]，并联导纳给 [1, 0 / $Y_{p}$, 1]。互易时 AD−BC=1，对称时另有 A=D。

With the output open, A=$V_{1}/V_{2}$ and C=$I_{1}/V_{2}$. With it shorted, B=$V_{1}$/(−$I_{2}$) and D=$I_{1}$/(−$I_{2}$). A and D are dimensionless, B is in ohms, and C is in siemens. Since −$I_{2}$ flows into the next stage, cascade matrices multiply in signal order T₁T₂…. A series impedance gives [1, $Z_{s}$ / 0, 1] and a shunt admittance gives [1, 0 / $Y_{p}$, 1]. Reciprocity gives AD−BC=1. Port symmetry also gives A=D.

<a id="convert-h"></a>

#### 二端口从 Z 换到 h · Converting Z to h

转换时要消去不需要的变量。例如，$V_{2}=z_{21}\,I_{1}+z_{22}\,I_{2}$，若 $z_{22}$≠0，解出 $I_{2}$=($V_{2}-z_{21}\,I_{1}$)/$z_{22}$，再代回 $V_{1}$ 式，即得 h 的四个系数。$\Delta_{Z}$、$\Delta_{Y}$、$\Delta_{h}$、$\Delta_{g}$、$\Delta_{T}$ 分别是矩阵行列式。任一公式的分母都须非零。下面按已知参数组分列。

Conversion is variable elimination. From $V_{2}=z_{21}\,I_{1}+z_{22}\,I_{2}$, solve for $I_{2}$ when $z_{22}$≠0 and substitute into $V_{1}$ to get all four h entries. The symbols $\Delta_{Z}$, $\Delta_{Y}$, $\Delta_{h}$, $\Delta_{g}$, and $\Delta_{T}$ are the corresponding determinants. Use each conversion only with a nonzero denominator. Start with the known parameter set below.

**先做一次消元 · Work one conversion first**

1. **定目标。** 已知第 11 页的 Z 矩阵。h 模型右边应为 $I_1,V_2$，所以必须先把多余的 $I_2$ 消去。 The h model must express both outputs in terms of $I_1$ and $V_2$.
2. **解第二行。** 用 Ω、V、A 代入，$V_2=40I_1+70I_2$，移项再除以 70，得 $I_2=-(4/7)I_1+V_2/70$。这就是 h 的第二行。 Solve for $I_2$ to read off the second row directly.
3. **代入第一行。** $V_1=60I_1+40I_2=(60-160/7)I_1+(4/7)V_2$。因此第一行是 $260/7$ Ω 和 $4/7$。 Substitute into the first equation to obtain the input resistance and reverse voltage ratio.
4. **查错。** $h_{12}=-h_{21}$ 满足互易性，$h_{22}=1/70$ S 是导纳。若分母为零，回到原方程判断是否能独立指定所需的两个量。 Opposite transfer signs confirm reciprocity. If a denominator vanishes, inspect the original constraints.

#### 五组参数互换速查 · Parameter conversions

**已知 Z · Given Z**

$$
\begin{aligned}
Y&=Z^{-1},\qquad &h&=\frac1{z_{22}}\begin{bmatrix}\Delta_Z&z_{12}\\-z_{21}&1\end{bmatrix}\\[6pt]
g&=\frac1{z_{11}}\begin{bmatrix}1&-z_{12}\\z_{21}&\Delta_Z\end{bmatrix}, &T&=\frac1{z_{21}}\begin{bmatrix}z_{11}&\Delta_Z\\1&z_{22}\end{bmatrix}
\end{aligned}
$$

**已知 Y · Given Y**

$$
\begin{aligned}
Z&=Y^{-1},\qquad &h&=\frac1{y_{11}}\begin{bmatrix}1&-y_{12}\\y_{21}&\Delta_Y\end{bmatrix}\\[6pt]
g&=\frac1{y_{22}}\begin{bmatrix}\Delta_Y&y_{12}\\-y_{21}&1\end{bmatrix}, &T&=\frac1{y_{21}}\begin{bmatrix}-y_{22}&-1\\-\Delta_Y&-y_{11}\end{bmatrix}
\end{aligned}
$$

**已知 h · Given h**

$$
\begin{aligned}
g&=h^{-1},\qquad &Z&=\frac1{h_{22}}\begin{bmatrix}\Delta_h&h_{12}\\-h_{21}&1\end{bmatrix}\\[6pt]
Y&=\frac1{h_{11}}\begin{bmatrix}1&-h_{12}\\h_{21}&\Delta_h\end{bmatrix}, &T&=-\frac1{h_{21}}\begin{bmatrix}\Delta_h&h_{11}\\h_{22}&1\end{bmatrix}
\end{aligned}
$$

**已知 g · Given g**

$$
\begin{aligned}
h&=g^{-1},\qquad &Z&=\frac1{g_{11}}\begin{bmatrix}1&-g_{12}\\g_{21}&\Delta_g\end{bmatrix}\\[6pt]
Y&=\frac1{g_{22}}\begin{bmatrix}\Delta_g&g_{12}\\-g_{21}&1\end{bmatrix}, &T&=\frac1{g_{21}}\begin{bmatrix}1&g_{22}\\g_{11}&\Delta_g\end{bmatrix}
\end{aligned}
$$

**已知 T · Given T**

$$
\begin{aligned}
Z&=\frac1C\begin{bmatrix}A&\Delta_T\\1&D\end{bmatrix},\qquad &Y&=\frac1B\begin{bmatrix}D&-\Delta_T\\-1&A\end{bmatrix}\\[6pt]
h&=\frac1D\begin{bmatrix}B&\Delta_T\\-1&C\end{bmatrix}, &g&=\frac1A\begin{bmatrix}C&-\Delta_T\\1&B\end{bmatrix}
\end{aligned}
$$

#### 课件第 24–25 页 · Slide activities on pp. 24–25

**题目 / Problem**　20 Ω、40 Ω 对地、30 Ω 的 T 网络，两端电流均取流入。先求正、反向开路传输比及输入电阻，再据此求 Z 并换算其他参数矩阵。

Find both open-circuit transfer ratios and convert the impedance matrix.

![题图 1 / Figure 1](figures/fig-06.png)

**分步解析 / Worked solution**

沿用第 11 页 T 网络。输出开路时 `.tf V(V2) V1` 返回 H₂₁=2/3 与输入电阻 60 Ω，乘积给 $z_{21}$=40 Ω。交换后 `.tf V(V1) V2` 返回 H₁₂=4/7 与 70 Ω，乘积给 $z_{12}$=40 Ω。行列式为 $60\times70-40^2=2600\,\Omega^2$。用上面的转换式复核，得到下列矩阵。

Reuse the T network on p. 11. With the output open, `.tf V(V2) V1` gives transfer ratio 2/3 and input resistance 60 Ω. Their product gives $z_{21}$=40 Ω. Reverse the setup and `.tf V(V1) V2` gives 4/7 and 70 Ω, so $z_{12}$=40 Ω. The determinant is 2600 Ω². Substitution gives the following three matrices.

$$
Y=\frac{1}{2600}\begin{bmatrix}70&-40\\-40&60\end{bmatrix}\mathrm S,\qquad
h=\begin{bmatrix}(260/7)\,\Omega&4/7\\-4/7&(1/70)\,\mathrm S\end{bmatrix}
$$

$$
T=\begin{bmatrix}1.5&65\,\Omega\\0.025\,\mathrm S&1.75\end{bmatrix}
$$



#### 从串并联支路写传输矩阵 · Building ABCD from Series and Shunt Elements

**题目 / Problem**　20 Ω 串联、40 Ω 对地、30 Ω 串联。按输出电流取 −I₂ 的约定，写出三个单元的传输矩阵，依次相乘并检查行列式。

Cascade the three transmission matrices and check the determinant.

![题图 1 / Figure 1](figures/fig-06.png)

**分步解析 / Worked solution**

以 20 Ω 串联、40 Ω 并联、30 Ω 串联为例。串联支路电流相同，$V_1=V_2+Z_s(-I_2)$。并联支路两端口同电压，$I_1=-I_2+Y_pV_2$。按信号从左到右乘：

$$
T=\begin{bmatrix}1&20\\0&1\end{bmatrix}
\begin{bmatrix}1&0\\1/40&1\end{bmatrix}
\begin{bmatrix}1&30\\0&1\end{bmatrix}
=\begin{bmatrix}1.5&65\\0.025&1.75\end{bmatrix}
$$

检查：$I_2=0$ 时 $V_1/V_2=A=1.5$，与 T 网络的 $60/40$ 相同。$B=65\ \Omega$，$C=0.025\ \mathrm S$。 A series element carries the same through current at both ends. A shunt shares the port voltage and adds current through its branch. Cascade the element matrices in physical order. With the output open, the voltage ratio is 1.5, agreeing with the earlier test.

![课件第 24 页 Z 参数仿真接线 / Z-parameter simulation connections on PDF p. 24](figures/fig-09.png)

图 (a) 把激励放在端口 1，端口 2 开路。测量比值 $V_2/V_1$ 后，先乘输入阻抗 $V_1/I_1$，两者的乘积就是 $V_2/I_1=z_{21}$。图 (b) 换方向做同一动作。这一步能由量纲自检：V/V 的传输比要乘 Ω 才是 Z 参数。

In (a), drive port 1 and open port 2. Multiply the measured voltage transfer $V_2/V_1$ by the driving-point resistance $V_1/I_1$. The product is $V_2/I_1=z_{21}$. Repeat in reverse for (b). The units show why a voltage ratio alone cannot give an impedance.



### 2.6 理想运放二端口的退化情况 · Singular ideal op amp two ports

*课件 PDF 页 / Source PDF pp. 27–29*

**题目 / Problem**　两图均用理想运放。图一同相级经 R₃ 接输出端口，图二为反相级。对图一求 Y 并判断 Z 是否存在；对图二求 Z 并判断 Y 是否存在。

Find Y for the first network and Z for the second. Explain which inverse fails.

![题图 1 / Figure 1](figures/fig-10.png)

![题图 2 / Figure 2](figures/fig-11.png)

**分步解析 / Worked solution**

第 28 页同相输入不取电流，$I_{1}$=0。运放内部输出 $V_{x}$=K $V_{1}$，K=1+$R_{2}/R_{1}$，端口 2 经 $R_{3}$ 接到 $V_{x}$，所以 $I_{2}$=($V_{2}$−K $V_{1}$)/$R_{3}$。Y 存在且首行全零，次行为 [−K/$R_{3}$, 1/$R_{3}$]。任意给一个非零 $I_{1}$ 会违背理想输入条件，因此不存在完整的有限 Z 表示。

On p. 28 the noninverting input draws no current, so $I_{1}$=0. The internal output is $V_{x}$=K $V_{1}$ with K=1+$R_{2}/R_{1}$. Therefore $I_{2}$=($V_{2}$−K $V_{1}$)/$R_{3}$. Y exists with a zero first row and second row [−K/$R_{3}$, 1/$R_{3}$]. Arbitrary nonzero input-current drive conflicts with the ideal input constraint, so a full finite Z representation does not exist.

第 29 页反相虚地给 $V_{1}=R_{1}\,I_{1}$、$V_{2}=-R_{2}\,I_{1}$。输出理想电压源对 $I_{2}$ 敏感度为零，Z 的第二列全零。两个端口电压受 $V_{2}$=−($R_{2}/R_{1}$)$V_{1}$ 约束，且给定它们仍无法唯一确定 $I_{2}$，因此 Y 不存在。

On p. 29 the virtual ground gives $V_{1}=R_{1}\,I_{1}$ and $V_{2}=-R_{2}\,I_{1}$. The ideal output voltage is independent of $I_{2}$, so the second column of Z is zero. The port voltages obey $V_{2}$=−($R_{2}/R_{1}$)$V_{1}$ and do not determine $I_{2}$ uniquely. A full finite Y representation therefore does not exist.

![同相运放带串联输出电阻 / Noninverting op amp with series output resistor](figures/fig-10.png)

![反相运放二端口 / Inverting op amp as a two-port](figures/fig-11.png)

上图先找反馈取样点。反馈采的是 $R_3$ 左侧内部输出 $V_x$，外端 $V_2$ 与它可相差 $I_2R_3$。下图反馈取样与输出端口相同，理想受控电压由 $I_1$ 确定，改变 $I_2$ 可由运放输出端供给额外电流，不改变 $V_2$。

Locate the feedback pickoff in each figure. The upper circuit senses the internal voltage on the left side of $R_3$, so $V_2$ can differ by $I_2R_3$. In the lower circuit the ideal output directly drives port 2. Changing the load current leaves the output voltage fixed for a fixed input current.



### 2.7 晶体管 h 模型及负载 · Transistor h model and loading

*课件 PDF 页 / Source PDF pp. 30–36*

共发射极模型以发射极为两端口公共参考。$h_{11}=h_{ie}$ 表示输入阻抗，$h_{12}=h_{re}$ 表示反向电压反馈，$h_{21}=h_{fe}$ 表示正向小信号电流增益，$h_{22}=h_{oe}$ 表示输出导纳。尾标 e、c、b 对应共射、共集、共基。小信号 $h_{fe}$ 是斜率，直流 $h_{FE}=I_{C}/I_{B}$ 是比值。数据须连同偏置、频率及温度解读。课件 P2N2222A 截图条件为 10 V、1 kHz，表头 $T_{A}$=25 °C（未另注明时）。

In the common-emitter model the emitter is the reference for both ports. $h_{ie}$ is input impedance, $h_{re}$ reverse voltage feedback, $h_{fe}$ forward incremental current gain, and $h_{oe}$ output admittance. The final subscripts e, c, and b denote common emitter, collector, and base. The incremental $h_{fe}$ is a slope, while the DC $h_{FE}=I_{C}/I_{B}$ is a ratio. Read values with their bias, frequency, and temperature. The P2N2222A slide excerpt specifies 10 V, 1 kHz, and $T_{A}$=25 °C unless noted.

| $I_{C}$ | $h_{ie}$ | $h_{re}$ max | $h_{fe}$ | $h_{oe}$ |
| --- | --- | --- | --- | --- |
| 1 mA | 2–8 kΩ | 8×10⁻⁴ | 50–300 | 5–35 μS |
| 10 mA | 0.25–1.25 kΩ | 4×10⁻⁴ | 75–375 | 25–200 μS |

接负载 $R_{L}$，联立 $i_{2}=-v_{2}/R_{L}$ 与 $i_{2}=h_{21}\,i_{1}+h_{22}\,v_{2}$，得 $v_{2}/i_{1}=-h_{21}\,R_{L}$/(1+$h_{22}\,R_{L}$)。代回 $v_{1}=h_{11}\,i_{1}+h_{12}\,v_{2}$ 即得输入阻抗。端口电压增益为 ($v_{2}/i_{1}$)/$Z_{\mathrm{in}}$，源到输出还需乘 $Z_{\mathrm{in}}$/($R_{s}+Z_{\mathrm{in}}$)。负载正向电流增益 $i_{L}/i_{1}=-h_{21}$/(1+$h_{22}\,R_{L}$)，因为 $i_{L}=-i_{2}$。

With load $R_{L}$, combine $i_{2}=-v_{2}/R_{L}$ with the second h equation to get $v_{2}/i_{1}=-h_{21}\,R_{L}$/(1+$h_{22}\,R_{L}$). Substitute this into $v_{1}=h_{11}\,i_{1}+h_{12}\,v_{2}$ for the input impedance. Port voltage gain is ($v_{2}/i_{1}$)/$Z_{\mathrm{in}}$. Multiply by $Z_{\mathrm{in}}$/($R_{s}+Z_{\mathrm{in}}$) for source-to-output gain. Since $i_{L}=-i_{2}$, the load-current gain is −$h_{21}$/(1+$h_{22}\,R_{L}$).

$$
Z_{\mathrm{in}}=h_{11}-\frac{h_{12}h_{21}R_L}{1+h_{22}R_L}
$$

测输出阻抗时移除负载，并将源电压置零而保留 $R_{s}$。输入有 $v_{1}=-R_{s}\,i_{1}$，从第一式求 $i_{1}$ 再代入输出电流。若 $h_{re}$≈0，$Z_{\mathrm{in}}\approx h_{ie}$、$Z_{\mathrm{out}}$≈1/$h_{oe}$。

For output impedance, remove the load and zero the independent source voltage while retaining $R_{s}$. The input condition is $v_{1}=-R_{s}\,i_{1}$. Eliminate $i_{1}$ from the two equations. If $h_{re}$≈0, $Z_{\mathrm{in}}\approx h_{ie}$ and $Z_{\mathrm{out}}$≈1/$h_{oe}$.

$$
Z_{\mathrm{out}}=\left(h_{22}-\frac{h_{21}h_{12}}{h_{11}+R_s}\right)^{-1}
$$

第 36 页按图让 2N2222 的 $V_{CE}$=10 V，调整 I1 得 $I_{C}$≈1 mA。分别执行 `.tf V(Vi) I1`、`.tf I(Vce) Vce`、`.tf I(Vce) I1`、`.tf V(Vi) Vce`，依次对应 $h_{ie}$、−$h_{oe}$、−$h_{fe}$、$h_{re}$。负号来自电压源电流正方向与进入集电极的电流相反。小信号 $v_{ce}$=0 表示直流值固定在 10 V。

For p. 36, set $V_{CE}$=10 V for the 2N2222 and adjust I1 for $I_{C}$≈1 mA. The four `.tf` measurements `.tf V(Vi) I1`, `.tf I(Vce) Vce`, `.tf I(Vce) I1`, and `.tf V(Vi) Vce` yield $h_{ie}$, −$h_{oe}$, −$h_{fe}$, and $h_{re}$, respectively. The source-current sign is opposite to current entering the collector. Zero incremental $v_{ce}$ means that its DC value stays at 10 V.

#### 带载 h 模型逐步计算 · Worked Loaded h Model

![带源和负载的 h 模型 / h equivalent with source and load](figures/fig-12.png)

**题目 / Problem**　给 h₁₁＝4 kΩ、h₁₂＝0.0002、h₂₁＝100、h₂₂＝20 μS、RL＝5 kΩ、Rs＝1 kΩ。求源到负载电压增益；再移除负载求输出电阻，比较保留和忽略反向反馈的结果。

Calculate the loaded source gain and the unloaded output resistance with and without reverse feedback.

![题图 1 / Figure 1](figures/fig-12.png)

**分步解析 / Worked solution**

**补充例题 · Supplement.** 给 $h_{11}=4$ kΩ、$h_{12}=2\times10^{-4}$、$h_{21}=100$、$h_{22}=20$ μS、$R_L=5$ kΩ、$R_s=1$ kΩ，求 $v_2/v_s$。 Find the gain from the ideal source to the load.

1. **先解输出。** $i_2=-v_2/R_L$，因此 $-v_2/(5\ \mathrm{k\Omega})=100i_1+20\ \mathrm{\mu S}\,v_2$。整理得 $v_2/i_1=-454.5$ kΩ。 Solve the load condition together with the output equation to obtain the negative transresistance.
2. **再求输入。** $v_1/i_1=h_{11}+h_{12}v_2/i_1$，所以 $Z_{\mathrm{in}}=4000-90.9=3909.1$ Ω。 The reverse-voltage term subtracts 90.9 Ω from the input resistance.
3. **最后把源接进来。** $v_s=(R_s+Z_{\mathrm{in}})i_1$。总增益为 $(-454.5\ \mathrm{k\Omega})/(4.909\ \mathrm{k\Omega})=-92.6$。单位相消，负号来自共射的反相输出。 Divide the transresistance by the total source-side resistance. The units cancel, and the sign denotes inversion.

4. **换一个未知量 · Change the unknown.** 保留同一电路，移去负载求输出阻抗。令 $v_s=0$，输入回路给 $i_1=-h_{12}v_2/(R_s+h_{11})$。代入 $i_2$ 后，$i_2/v_2=20\,\mathrm{\mu S}-100(0.0002)/(5000\,\Omega)=16\,\mathrm{\mu S}$，所以 **$Z_{\mathrm{out}}=62.5$ kΩ**。若忽略反向反馈，结果为 50 kΩ。 Remove the load and zero the source. The reverse path subtracts 4 μS from 20 μS. The reciprocal of the remaining 16 μS is 62.5 kΩ.



[↑ 返回目录 · Contents](#toc)

---

<a id="hw1"></a>
### 作业重点 1　双端口电阻网络 · Homework 1 — Two-port matrices

**English**　Obtain the following parameters for the network shown in figure below. Write the calculated parameters in matrix form at the end of each part. (a) Impedance, (b) Admittance, (c) Hybrid, (d) Inverse-Hybrid.

**中文**　求下图网络的（a）阻抗参数、（b）导纳参数、（c）混合参数和（d）逆混合参数。每一问最后都要写成矩阵。图中 11 个电阻均为 1 Ω。

![作业 1 双线梯形网络 / Two-wire ladder](figures/hw1.png)

**下笔前**　端口电压一律上正下负，两个端口电流均从上端流入网络。右端电流的参考箭头向左。试着先写出开路时的约束。

**分步解析 / Worked solution**

**(a) 阻抗 Z / Open-circuit impedance**

1. 求第一列，令右端开路 $I_2=0$，从左端送入 1 A。最右侧两只横电阻无电流，所以端口 2 电压等于最后一只竖电阻的电压。下方四只电阻也有压降，不能把整条下线短接到地。
2. 从右向左，记三根竖支路所在位置为 A、B、C。以 Ω 为单位，$R_C=1$。从 B 看，电流既可直接穿过竖电阻，也可走上横、右竖、下横三个 1 Ω，故 $R_B=1\parallel(1+1+1)=3/4$。同理 $R_A=1\parallel(1+3/4+1)=11/15$。
3. 左端两只串联电阻各有 1 V 压降，故 $V_1=1+11/15+1=41/15$ V。A 处向右的电流为 $(11/15)/(1+3/4+1)=4/15$ A。于是 $V_B=(4/15)(3/4)=1/5$ V。再向右的电流为 $(1/5)/3=1/15$ A，故 $V_2=1/15$ V。
4. 除以测试电流 1 A 得第一列。交换左右端口，电路结构不变，所以第二列是第一列上下互换。

$$
\begin{bmatrix}V_1\\V_2\end{bmatrix}=Z\begin{bmatrix}I_1\\I_2\end{bmatrix},\qquad
Z=\frac1{15}\begin{bmatrix}41&1\\1&41\end{bmatrix}\,\Omega.
$$

**English**　Open port 2 and inject 1 A at port 1. Reduce the ladder from right to left, including both horizontal resistors in each return path. Work back towards the output by current division. Symmetry gives the second column.

**(b) 导纳 Y / Short-circuit admittance**

导纳以电压为自变量，故对整个矩阵求逆。$41^2-1^2=1680$，逆矩阵的系数为 $15/1680=1/112$。交叉项变负。

$$
\begin{bmatrix}I_1\\I_2\end{bmatrix}=Y\begin{bmatrix}V_1\\V_2\end{bmatrix},\qquad
Y=\frac1{112}\begin{bmatrix}41&-1\\-1&41\end{bmatrix}\,\mathrm S.
$$

**English**　Invert the matrix as a whole. For a 1 V input and a shorted output, $I_2=-1/112$ A. Current leaves the output terminal, opposite to its reference arrow.

**(c) 混合 h / Hybrid**

保留 $I_1,V_2$。采用 V、A 代入，由 $15V_2=I_1+41I_2$ 解出 $I_2=(15V_2-I_1)/41$。代回 $15V_1=41I_1+I_2$，得 $V_1=(112I_1+V_2)/41$。按自变量顺序逐行取系数。

$$
\begin{bmatrix}V_1\\I_2\end{bmatrix}=h\begin{bmatrix}I_1\\V_2\end{bmatrix},\qquad
h=\frac1{41}\begin{bmatrix}112\,\Omega&1\\-1&15\,\mathrm S\end{bmatrix}.
$$

**English**　Solve the second impedance equation for output current. Substitute it into the first equation. The diagonal entries are an impedance and an admittance. The transfer ratios have no units.

**(d) 逆混合 g / Inverse hybrid**

这次保留 $V_1,I_2$。先由第一式得到 $I_1=(15V_1-I_2)/41$，再代入第二式得到 $V_2=(V_1+112I_2)/41$。

$$
\begin{bmatrix}I_1\\V_2\end{bmatrix}=g\begin{bmatrix}V_1\\I_2\end{bmatrix},\qquad
g=\frac1{41}\begin{bmatrix}15\,\mathrm S&-1\\1&112\,\Omega\end{bmatrix}.
$$

**English**　Solve for input current first, then output voltage. Check that $hg=I$. The top-left entry of the product is $(112\times15+1)/41^2=1$ and the off-diagonal entries cancel.

**自检**　若得到两个正的转移导纳，先查电流方向。若 $z_{11}$ 小于 2 Ω，先查是否漏掉端口上下的两个串联电阻。



[↑ 作业索引 · Homework](#homework)　·　[返回目录 · Contents](#toc)

---

<a id="chapter-03"></a>

## 3 二极管与双极型晶体管 · Diodes and Bipolar Junction Transistors

> **[先修回顾 · Prerequisites](#final-exam)**　本章在第 6 份课件之前，可按需回查。

原课件 / Source PDF · 3_D&T_II.pdf · 40 页 / pages

### 3.1 PN 结与偏置 · PN junction and bias

*课件 PDF 页 / Source PDF pp. 1–6*

N 区电子及 P 区空穴因浓度梯度扩散并复合，在结附近留下不能自由移动的离化施主和受主。这个空间电荷区又叫耗尽区。固定电荷建立由 N 区指向 P 区的内建电场，由电场产生的漂移与扩散在热平衡时抵消，外端净电流为零。

Electrons from the N side and holes from the P side diffuse and recombine, leaving fixed ionized donors and acceptors near the junction. This space-charge region is the depletion region. The built-in electric field points from N to P. At thermal equilibrium, drift balances diffusion and the net terminal current is zero.

令 $v_{D}=V_{P}-V_{N}$，$i_{D}$ 正方向从 P 端流入。正偏降低势垒并缩窄耗尽区，多数载流子注入使电流迅速增加。反偏提高势垒并展宽耗尽区，未击穿时只有很小的反向电流。I–V 曲线在正、反两侧的差异来自同一个结的势垒变化。

Let $v_{D}=V_{P}-V_{N}$ and take $i_{D}$ positive into the P terminal. Forward bias lowers the barrier and narrows the depletion region, and majority-carrier injection makes the current rise rapidly. Reverse bias raises the barrier and widens the depletion region, leaving a small reverse current before breakdown.

#### 从外部电源判断结偏置 · Reading Junction Bias from a Supply

![二极管正反偏和 NPN 的两种偏置 / Diode bias and two NPN bias cases](figures/fig-13.png)

二极管符号的竖线端是阴极 K，另一端是阳极 A。先标 $v_D=V_A-V_K$，再比较正负。在图 A 的串联支路，电源把阳极拉向正端，形成正偏；在图 B 中 $V_s<0$，估计反向电流很小，$R$ 上几乎无压降，绝大多数电源电压落在二极管上。

The diode bar marks the cathode K. Measure $v_D=V_A-V_K$. In A the source drives the anode positive through the resistor. In B the source is negative. With only leakage flowing, the resistor drops very little voltage and nearly the whole source voltage appears in reverse across the diode.

**题目 / Problem**　5 V 直流电源串联 1 kΩ 与硅二极管，导通压降取 0.7 V。分别在正接和反接时求电流、二极管两端电压并核对导通假设。

Solve both diode orientations using a 0.7 V constant-drop model.

![题图 1 / Figure 1](figures/question-diode.png)

**分步解析 / Worked solution**

**补充例题 · Supplement.** 给一只硅二极管与 1 kΩ 串联，接 5 V。用固定压降模型近似，导通时 $v_D=0.7$ V。

1. 先假设导通，由 KVL 得 $5=i_D(1\ \mathrm{k\Omega})+0.7$，所以 $i_D=4.3$ mA。正电流和假设一致。 Assume forward conduction. KVL gives 4.3 mA, consistent with the assumed direction.
2. 改为 −5 V。若仍套 $v_D=0.7$ V，会算出 −5.7 mA，与正向导通假设冲突。改用反偏开路近似，$i_D\approx0$、$v_D\approx-5$ V，前提是未击穿。 Reverse the source. The former assumption would imply a negative forward current. The reverse-bias model gives nearly zero current and −5 V across the diode before breakdown.
3. 固定压降模型用于快速估算。若题目给 $I_S,n,T$ 并要求精确值，可联立 $i_D=(V_s-v_D)/R$ 与二极管指数式。 Use the fixed drop for a quick estimate. For the detailed model, solve the resistor load line and diode exponential together.

![课件第 5 页势垒随偏置的变化 / Junction barrier under three biases on PDF p. 5](figures/fig-14.png)

右下图横轴是结内位置 $x$，纵轴是静电势 $\phi(x)$，用来对照正偏、零偏和反偏时的势垒，并未在这张图上画电流随外加电压变化。读二极管 I–V 时，改以 $v_D$ 为横轴、$i_D$ 为纵轴。

In the lower-right drawing, the horizontal axis is position inside the junction and the vertical axis is electrostatic potential. It illustrates barrier changes with bias. In a diode I–V plot the axes instead show terminal voltage and current.



### 3.2 二极管方程与精确求解 · Diode equation and exact calculations

*课件 PDF 页 / Source PDF pp. 7–11*

$$
i_D=I_S\left[\exp\left(\frac{v_D}{nV_T}\right)-1\right],\qquad V_T=\frac{kT}{q},\quad T\ \text{in kelvins}
$$

$I_{S}$ 是反向饱和电流的尺度，随器件与温度而变。理想因子 n 反映实际电流机制。扩散主导时常近似取 1，复合贡献较大时可接近 2。课件室温习题常取 $V_{T}$=25 mV。零偏代入得 $i_{D}$=0。强正偏可去掉 −1，较强反偏且未击穿时可取 $i_{D}\approx -I_{S}$。接近零偏要保留完整指数式。

$I_{S}$ sets the reverse-saturation scale and varies with device and temperature. The ideality factor n represents the conduction mechanism. Diffusion-dominated conduction often gives n near 1, while substantial recombination can bring it toward 2. The slides often use $V_{T}$=25 mV at room temperature. Zero bias gives $i_{D}$=0. Drop the −1 at strong forward bias. Reverse bias gives about −$I_{S}$ before breakdown. Keep the full expression near zero bias.

#### 课件 Example 3.3 · Slide Example 3.3

**题目 / Problem**　① n＝1，VT＝25 mV，ID＝300 μA，IS 分别为 0.1、10 fA，求 VD；再用 0.1 fA、1 mA 重算。② n＝2，IS＝10 nA，ID＝10 A，求 VD。③ 50 °C，VT＝27.9 mV，n＝1，VD＝0.736 V，ID＝2.50 mA，反求 IS。

Find the forward drops in cases 1–2 and the saturation current in case 3.

![题图 1 / Figure 1](figures/question-diodeI.png)

**分步解析 / Worked solution**

(a) 用 $V_{D}$=n$V_{T}$ ln(1+$I_{D}/I_{S}$)。取 n=1、$V_{T}$=25 mV，$I_{D}$=300 μA，$I_{S}$=0.1 fA 时得 0.718 V，$I_{S}$ 改为 10 fA 得 0.603 V。再取 $I_{S}$=0.1 fA 与 $I_{D}$=1 mA，得 0.748 V。电流每增十倍，强正偏电压增量为 n$V_{T}$ ln10≈57.6n mV。

(a) Use $V_{D}$=n$V_{T}$ ln(1+$I_{D}/I_{S}$). At n=1 and $V_{T}$=25 mV, 300 μA gives 0.718 V with $I_{S}$=0.1 fA and 0.603 V with $I_{S}$=10 fA. Returning to $I_{S}$=0.1 fA and raising the current to 1 mA gives 0.748 V. At strong forward bias a tenfold current increase adds n$V_{T}$ ln10≈57.6n mV.

(b) 功率二极管 $I_{S}$=10 nA、n=2、$I_{D}$=10 A，得 0.050 ln(1+10⁹)≈1.04 V。(c) 50 °C 时按课件取 $V_{T}$=27.9 mV、n=1，给 $V_{D}$=0.736 V、$I_{D}$=2.50 mA，反算 $I_{S}=I_{D}$/[exp($V_{D}/V_{T}$)−1]≈8.74 fA。指数结果对热电压的舍入较敏感。

(b) For a power diode with $I_{S}$=10 nA, n=2, and $I_{D}$=10 A, the result is 0.050 ln(1+10⁹)≈1.04 V. (c) At 50 °C, use the slide values $V_{T}$=27.9 mV and n=1. With $V_{D}$=0.736 V and $I_{D}$=2.50 mA, solve $I_{S}=I_{D}$/[exp($V_{D}/V_{T}$)−1]≈8.74 fA. Exponential results are sensitive to rounding $V_{T}$.



#### 指数题逐行代单位 · Exponential Calculation with Units

**题目 / Problem**　n＝1。室温 VT＝25 mV、ID＝300 μA 时把 IS 从 0.1 fA 增到 10 fA，压降改变多少？50 °C 时取 VT＝27.9 mV、VD＝0.736 V、ID＝2.50 mA，反推 IS。

Evaluate the voltage change and solve the temperature case in amperes.

![题图 1 / Figure 1](figures/question-diodeI.png)

**分步解析 / Worked solution**

以 Example 3.3(a) 第一问为例，先写 $I_D/I_S=(300\times10^{-6})/(0.1\times10^{-15})=3\times10^{12}$。取 $n=1$、$V_T=0.025$ V，代入 $V_D=0.025\ln(1+3\times10^{12})=0.718$ V。把 $I_S$ 增大 100 倍且保持 $I_D$ 时，对数中的量变小 100 倍，压降约少 $0.025\ln100=0.115$ V，得到 0.603 V，与直接重算一致。用这一步检查数量级，比只背一个 0.7 V 更可靠。

For the first part of Example 3.3, convert both currents to amperes before dividing. The ratio is $3\times10^{12}$. With $n=1$ and $V_T=0.025$ V, the logarithm gives 0.718 V. A hundredfold increase in $I_S$ at fixed $I_D$ reduces the forward voltage by approximately $0.025\ln100=0.115$ V, giving 0.603 V. This checks the scale independently.

第 10 页的温度题先换成 323 K，得到课件用的 $V_T\approx27.9$ mV。式子移项时，$I_S$ 是 $I_D$ 除以 $\exp(V_D/(nV_T))-1$。指数的分子、分母都用 V，得到 $0.736/0.0279\approx26.38$，所以反算的是约 $8.74\times10^{-15}$ A。

For the temperature problem, convert to 323 K and use the slide's $V_T\approx27.9$ mV. Divide $I_D$ by $\exp(V_D/(nV_T))-1$. Express both voltages in volts to get the dimensionless exponent 26.38 and the saturation current about $8.74\times10^{-15}$ A.



### 3.3 BJT 结构和完整传输模型 · BJT structure and full transport model

*课件 PDF 页 / Source PDF pp. 12–23*

BJT 的发射极 E、基极 B、集电极 C 构成两个 PN 结。以 NPN 正向工作为例，发射极向薄基区注入电子。少量电子在基区复合，对应基极电流。其余大部分被反偏 BC 结收集，对应集电极电流。正向与反向增益通常不同，因为发射极和集电极的掺杂与结构不同。

The emitter E, base B, and collector C form two PN junctions. In forward operation an NPN emitter injects electrons into the thin base. A small fraction recombines and contributes base current. The reverse-biased base–collector junction collects most of the injected electrons. Forward and reverse gains usually differ because the emitter and collector differ in doping and geometry.

NPN 约定 $i_{B}$、$i_{C}$ 流入，$i_{E}$ 流出，故 $i_{E}=i_{C}+i_{B}$。$v_{BE}=V_{B}-V_{E}$，$v_{BC}=V_{B}-V_{C}$，$v_{CE}=v_{BE}-v_{BC}$。只激励 BE 结且 $v_{BC}$=0 时，$i_{C}=i_{F}$，$i_{B}=i_{F}/\beta_{F}$，$i_{E}=i_{F}/\alpha_{F}$。只激励 BC 结且 $v_{BE}$=0 时，$i_{E}=-i_{R}$，$i_{B}=i_{R}/\beta_{R}$，$i_{C}=-i_{R}/\alpha_{R}$。两方向均有 α=β/(1+β)，β=α/(1−α)。

For the NPN, $i_{B}$ and $i_{C}$ point inward and $i_{E}$ outward, so $i_{E}=i_{C}+i_{B}$. Define $v_{BE}=V_{B}-V_{E}$ and $v_{BC}=V_{B}-V_{C}$, with $v_{CE}=v_{BE}-v_{BC}$. Driving only BE with $v_{BC}$=0 gives $i_{C}=i_{F}$, $i_{B}=i_{F}/\beta_{F}$, and $i_{E}=i_{F}/\alpha_{F}$. Driving only BC gives $i_{E}=-i_{R}$, $i_{B}=i_{R}/\beta_{R}$, and $i_{C}=-i_{R}/\alpha_{R}$. In either direction α=β/(1+β) and β=α/(1−α).

$$
i_F=I_S\left[\exp(v_{BE}/V_T)-1\right],\qquad i_R=I_S\left[\exp(v_{BC}/V_T)-1\right]
$$

$$
i_T=i_F-i_R,\qquad i_C=i_T-\frac{i_R}{\beta_R},\qquad i_E=i_T+\frac{i_F}{\beta_F}
$$

$$
i_B=\frac{i_F}{\beta_F}+\frac{i_R}{\beta_R}
$$

PNP 定义用 $v_{EB}$、$v_{CB}$，三端电流箭头相对于 NPN 全部反向。沿各自图的参考箭头读数时，同样的代数式与 $i_{E}=i_{C}+i_{B}$ 成立。等效两二极管的分支电流是 $i_{F}/\beta_{F}$ 与 $i_{R}/\beta_{R}$，受控电流源在 C、E 之间传输 $i_{T}$。孤立结饱和电流 $I_{ES}$、$I_{CS}$ 则满足 $\alpha_{F} I_{ES}=\alpha_{R} I_{CS}=I_{S}$。

For the PNP, use $v_{EB}$ and $v_{CB}$ and reverse all three terminal arrows relative to the NPN. With those references, the same algebra and $i_{E}=i_{C}+i_{B}$ apply. The equivalent diode branches carry $i_{F}/\beta_{F}$ and $i_{R}/\beta_{R}$, and the controlled source between C and E carries $i_{T}$. The isolated junction saturation currents obey $\alpha_{F} I_{ES}=\alpha_{R} I_{CS}=I_{S}$.

#### 课件 Example 5.1 · Slide Example 5.1

**题目 / Problem**　NPN 的 E、B、C 分别为 0、0.75、5 V。IS＝10⁻¹⁶ A，βF＝50，βR＝1，VT＝25 mV。求两结电压、双向传输分量及三端电流，检查 KCL。

Calculate both junction voltages and all terminal currents.

![题图 1 / Figure 1](figures/fig-16.png)

**分步解析 / Worked solution**

NPN 的 $V_{E}$=0、$V_{B}$=0.75 V、$V_{C}$=5 V，得到 $V_{BE}$=+0.75 V、$V_{BC}$=−4.25 V。给 $I_{S}$=10⁻¹⁶ A、$\beta_{F}$=50、$\beta_{R}$=1，$i_{F}$≈10⁻¹⁶e³⁰=1.06865 mA，$i_{R}$≈−10⁻¹⁶ A。代入可得 $I_{C}$≈1.069 mA、$I_{B}$≈21.37 μA、$I_{E}$≈1.090 mA。用 $I_{E}-I_{C}$ 检查 $I_{B}$。

With $V_{E}$=0, $V_{B}$=0.75 V, and $V_{C}$=5 V, the junction voltages are +0.75 V and −4.25 V. For $I_{S}$=10⁻¹⁶ A, $\beta_{F}$=50, and $\beta_{R}$=1, use $i_{F}$≈10⁻¹⁶e³⁰=1.06865 mA and $i_{R}$≈−10⁻¹⁶ A. The terminal currents are $I_{C}$≈1.069 mA, $I_{B}$≈21.37 μA, and $I_{E}$≈1.090 mA. Check the base current using $I_{E}-I_{C}$.

![两二极管和传输受控源的等效图 / Two junctions and a transport source](figures/fig-15.png)

![课件 Example 5.1 的端口电压 / Terminal voltages in Example 5.1](figures/fig-16.png)



#### 三个节点怎样变成两只结的电压 · From Three Node Voltages to Two Junction Voltages

**题目 / Problem**　设 VE＝0、VB＝0.75 V、VC＝5 V，IS＝10⁻¹⁶ A，βF＝50，βR＝1，VT＝25 mV。由节点电位判断工作区，计算 IC、IB、IE。

Identify the region and obtain all three currents from node potentials.

![题图 1 / Figure 1](figures/fig-16.png)

**分步解析 / Worked solution**

1. **找参考端。** 图中发射极是两电源的公共节点，取 0 V。$V_B=0.75$ V、$V_C=5$ V，因此两个结电压分别为 $0.75-0=0.75$ V、$0.75-5=-4.25$ V。 The emitter is the common reference. Subtract node potentials to obtain one forward-biased junction and one reverse-biased junction.
2. **先计算两指数支路。** $i_F=10^{-16}(e^{30}-1)\approx1.06865$ mA，$i_R=10^{-16}(e^{-170}-1)\approx-10^{-16}$ A。前向电流比反向项大很多。 Evaluate the forward and reverse currents separately. The forward term is about 1.069 mA and the reverse term is approximately leakage.
3. **按箭头分配到三端。** $i_C\approx i_F$，$i_B\approx i_F/50=21.37$ μA，$i_E\approx i_F+i_B=1.090$ mA。把 21.37 μA 先换成 0.02137 mA 再做 KCL 检查。 Apply the transport-model equations to each referenced current. Convert microamps to milliamps before verifying $i_E=i_C+i_B$.



### 3.4 传输模型与电流增益练习 · Transport model and current gain exercises

*课件 PDF 页 / Source PDF pp. 24*

#### 课件 5.21 · Slide exercise 5.21

**题目 / Problem**　NPN 的 IS＝2.5×10⁻¹⁶ A，βF＝80，βR＝2，VT＝25 mV。先取 (VBE,VBC)＝(0.73,−3) V，再交换两电压。分别求净传输电流和两个二极管支路电流。

Compute transport and diode-branch currents before and after interchanging the biases.

![题图 1 / Figure 1](figures/fig-15.png)

**分步解析 / Worked solution**

取 $I_{S}$=2.5×10⁻¹⁶ A、$\beta_{F}$=80、$\beta_{R}$=2、$V_{T}$=25 mV。(a) BE=0.73 V、BC=−3 V 时 $i_{F}$≈1.20044 mA，$i_{R}\approx -I_{S}$，因此 $i_{T}$≈+1.20044 mA，二极管支路依次为 +15.0 μA、−1.25×10⁻¹⁶ A。(b) 交换两结电压得 $i_{T}$≈−1.20044 mA，支路依次为 −3.125×10⁻¹⁸ A、+0.60022 mA。图中 ±19.2 mA 与题面参数代入的结果有出入。

Use $I_{S}$=2.5×10⁻¹⁶ A, $\beta_{F}$=80, $\beta_{R}$=2, and $V_{T}$=25 mV. (a) With BE=0.73 V and BC=−3 V, $i_{F}$≈1.20044 mA and $i_{R}\approx -I_{S}$. This gives $i_{T}$≈+1.20044 mA and diode branch currents +15.0 μA and −1.25×10⁻¹⁶ A. (b) Swapping the junction voltages gives $i_{T}$≈−1.20044 mA and branch currents −3.125×10⁻¹⁸ A and +0.60022 mA. The printed ±19.2 mA differs from the result using the stated parameters.



#### 课件 5.24 与 5.4 · Slide exercises 5.24 and 5.4

**题目 / Problem**　5.24 给 IS＝4 fA，βF＝100，βR＝0.5。求 αF、αR、IES、ICS。5.4 依次给 β＝0.200、α＝0.400、α＝0.750、β＝10、α＝0.980、β＝200、β＝1000、α＝0.9998，每行补出另一电流增益。

Find both saturation currents and complete the eight α–β conversions.

![题图 1 / Figure 1](figures/fig-15.png)

**分步解析 / Worked solution**

5.24 给 $I_{S}$=4 fA、$\beta_{F}$=100、$\beta_{R}$=0.5，得到 $\alpha_{F}$=100/101≈0.9901、$\alpha_{R}$=1/3。故 $I_{ES}$=4/0.9901≈4.04 fA，$I_{CS}$=4/(1/3)=12 fA，分别乘 α 后都回到 4 fA。

For 5.24, $I_{S}$=4 fA, $\beta_{F}$=100, and $\beta_{R}$=0.5 give $\alpha_{F}$=100/101≈0.9901 and $\alpha_{R}$=1/3. Thus $I_{ES}$≈4.04 fA and $I_{CS}$=12 fA. Multiplying by the corresponding α returns 4 fA.

**5.4 填表 · Complete the table.** 已知 $\beta$ 时用 $\alpha=\beta/(1+\beta)$。反过来，由 $\alpha(1+\beta)=\beta$ 移项得到 $\beta=\alpha/(1-\alpha)$。表中保留题给值，补出另一列。

Given beta, divide it by one plus beta. Given alpha, divide it by one minus alpha. Keep the given value at full precision.

| 行 Row | 题给 Given | 代入 Substitution | 所求 Result |
| --- | --- | --- | --- |
| 1 | $\beta=0.200$ | $0.2/1.2$ | $\alpha\approx0.166667$ |
| 2 | $\alpha=0.400$ | $0.4/0.6$ | $\beta\approx0.666667$ |
| 3 | $\alpha=0.750$ | $0.75/0.25$ | $\beta=3$ |
| 4 | $\beta=10.0$ | $10/11$ | $\alpha\approx0.909091$ |
| 5 | $\alpha=0.980$ | $0.98/0.02$ | $\beta=49$ |
| 6 | $\beta=200$ | $200/201$ | $\alpha\approx0.995025$ |
| 7 | $\beta=1000$ | $1000/1001$ | $\alpha\approx0.999001$ |
| 8 | $\alpha=0.9998$ | $0.9998/0.0002$ | $\beta=4999$ |

最后一行如果先把 0.9998 四舍五入到 1，分母就会变成零。 Rounding 0.9998 to 1 before division would make the denominator vanish.



#### 交换两结电压时分母怎样变 · Swapping Junction Voltages

课件 5.21 中 $0.73/0.025=29.2$，先统一算 $I_S(e^{29.2}-1)\approx1.20044$ mA。反偏支路约 $-I_S$。当 BE 正偏时，前向基极支路应除以 $\beta_F=80$，得到 15.0 μA。当 BC 正偏时，后向基极支路应除以 $\beta_R=2$，得到 0.60022 mA。$i_T=i_F-i_R$ 随换边翻转符号，$\beta_F,\beta_R$ 则始终属于各自支路。

For 5.21 evaluate the forward exponential once. It gives 1.20044 mA, while the reverse-biased branch contributes approximately $-I_S$. If BE is forward biased, divide the large current by $\beta_F=80$ for the forward base branch. If BC is forward biased, use $\beta_R=2$ for its branch. The sign of $i_T=i_F-i_R$ changes. The divisors stay with their physical branches.

### 3.5 输出特性与工作区判别 · Output characteristics and operating regions

*课件 PDF 页 / Source PDF pp. 25–30*

![BJT 输出特性曲线（课件第 26 页） / BJT output characteristics (slide p. 26)](figures/fig-17.png)

*BJT 输出特性曲线（课件第 26 页） / BJT output characteristics (slide p. 26)*

输出特性以 $v_{CE}$ 为横坐标、$i_{C}$ 为纵坐标，每条曲线固定一个 $i_{B}$。正向有源区的实际曲线略上倾。转移特性考察 $i_{C}$ 随 $v_{BE}$ 的变化。课件固定 $v_{BC}$=0 时有 $i_{C}=I_{S}$[exp($v_{BE}/V_{T}$)−1]，典型十倍电流步长约 60 mV。

The output characteristic plots $i_{C}$ versus $v_{CE}$ for fixed values of $i_{B}$. Real forward-active curves have a small positive slope. The transfer characteristic plots $i_{C}$ versus $v_{BE}$. With $v_{BC}$=0, $i_{C}=I_{S}$[exp($v_{BE}/V_{T}$)−1]. About 60 mV changes forward current by a decade near room temperature.

<a id="read-526"></a>

#### 课件 5.26 · Slide exercise 5.26

**题目 · Problem.** 给定 $(V_{CE},I_C)$ 分别为 (5 V, 5 mA)、(7.5 V, 7 mA)、(14 V, 10 mA)，在下图求各点的直流电流增益 $\beta_F$。上方第 26 页的图用于认工作区，量程只有 3 mA。本题要用第 27 页的 10 mA 图。

Find the DC current gain at (5 V, 5 mA), (7.5 V, 7 mA) and (14 V, 10 mA). Use the 10 mA plot from p. 27. The preceding 3 mA plot illustrates operating regions.

![题 5.26 的实际输出特性曲线，横轴 VCE，纵轴 IC / Actual characteristics for 5.26, PDF p. 27](figures/fig-18.png)

**分步解析 / Worked solution**

1. **先找横坐标。** 以 (b) 为例，在 5 V 和 10 V 正中找到 7.5 V，向上找到 7 mA 高度。 Locate 7.5 V halfway between 5 and 10 V. Move up to 7 mA.
2. **沿曲线向右读。** 交点靠近标有 $I_B=80\,\mathrm{\mu A}$ 的曲线。它的标签表示整条曲线共用的基极电流。 Trace the curve to its label. It gives the base current for the entire curve.
3. **统一单位。** $7\,\mathrm{mA}=7000\,\mathrm{\mu A}$。同一种单位相除后没有量纲。 Convert the collector current to microamps before division.

| 小题 | 横轴 $V_{CE}$ | 纵轴 $I_C$ | 曲线 $I_B$ | $\beta_F=I_C/I_B$ |
| --- | --- | --- | --- | --- |
| (a) | 5 V | 5 mA | 60 μA | $5000/60\approx83.3$ |
| (b) | 7.5 V | 7 mA | 80 μA | $7000/80=87.5$ |
| (c) | 14 V | 10 mA | 100 μA | $10000/100=100$ |

| 工作区 Region | BE 结 BE junction | BC 结 BC junction | 主要特征 Main feature |
| --- | --- | --- | --- |
| 截止 Cutoff | 反偏 Reverse | 反偏 Reverse | 漏电量级。 Leakage scale. |
| 正向有源 Forward active | 正偏 Forward | 反偏 Reverse | BJT 线性放大常用。 Typical BJT amplification region. |
| 反向有源 Reverse active | 反偏 Reverse | 正偏 Forward | E/C 功能互换且增益常较小。 Swapped E/C roles, usually lower gain. |
| 饱和 Saturation | 正偏 Forward | 正偏 Forward | BJT 开关导通，C–E 压降通常较小。 BJT switch on, small C–E drop. |



#### 课件第 30 页与 5.36 · Slide p. 30 and exercise 5.36

**题目 / Problem**　判断工作区。① NPN 的 VBE＝0.75 V、VBC＝−0.70 V。② PNP 的 VCB＝0.70 V、VEB＝0.75 V。③ NPN 的 VBE 取 −5 或 +0.7 V，VBC 取 +0.7 或 −5 V，列出四种组合，忽略击穿。

Classify the two transistors and the four NPN bias combinations.

![题图 1 / Figure 1](figures/fig-15.png)

**分步解析 / Worked solution**

NPN 的 $V_{BE}$=0.75 V、$V_{BC}$=−0.70 V，判为正向有源。PNP 的 $V_{CB}$=0.70 V、$V_{EB}$=0.75 V，两结都正偏，判为饱和。下方 5.36 题面是 NPN，列为 $V_{BC}$=(+0.7,−5.0) V，行 $V_{BE}$=−5.0 V 的答案为反向有源、截止，行 $V_{BE}$=+0.7 V 的答案为饱和、正向有源。按题设的未击穿模型分类。

The NPN with $V_{BE}$=0.75 V and $V_{BC}$=−0.70 V is forward active. The PNP with $V_{CB}$=0.70 V and $V_{EB}$=0.75 V is saturated. Exercise 5.36 below specifies an NPN. For columns $V_{BC}$=(+0.7,−5.0) V, the $V_{BE}$=−5.0 V row is reverse active then cutoff, while the $V_{BE}$=+0.7 V row is saturation then forward active. The classification assumes no breakdown.



#### 只改一个节点就可能换工作区 · One Node Can Change the Operating Region

**题目 / Problem**　图 C、D 中 VE＝0、VB＝0.75 V，VC 分别为 2 V、0.10 V。比较两结偏置并判断工作区。再按图 E、F 的电位判断截止与反向有源。

Determine the region of each NPN in panels C–F.

![题图 1 / Figure 1](figures/fig-13.png)

![题图 2 / Figure 2](figures/fig-19.png)

**分步解析 / Worked solution**

回看 3.1 图 C、D，两图的 $V_E=0$、$V_B=0.75$ V 完全相同。C 中 $V_C=2$ V，所以 $V_{BC}=0.75-2=-1.25$ V，处于正向有源。D 中 $V_C=0.10$ V，于是 $V_{BC}=+0.65$ V，两结均正偏而饱和。画图时比较的是每个 PN 结两端的电压，单独给一个 $V_{BE}$ 无法区分这两种状态。若 PNP，把判断电压定义改为 $V_{EB}$ 和 $V_{CB}$。

In panels C and D of the earlier bias drawing, $V_E$ and $V_B$ are identical. In C the higher collector voltage makes $V_{BC}=-1.25$ V, so the device is forward active. In D it is +0.65 V and both junctions are forward biased, so the device is saturated. Inspect both junctions. For a PNP, use $V_{EB}$ and $V_{CB}$ to judge forward bias.



**读图题 / Graph**　VCE＝7.5 V、IC＝7 mA，读出基流并求 β。 / Read the base current and calculate beta.

![题图 1 / Figure 1](figures/fig-18.png)

**分步解析 / Worked solution**

**读输出特性图 · Reading output characteristics.** 先在横轴找 $V_{CE}$，在纵轴找 $I_C$，然后看交点落在哪一条标着 $I_B$ 的曲线上。如题 5.26 的 (7.5 V, 7 mA) 读得 80 μA，算 $\beta_F=7000/80=87.5$。$I_B$ 是一条曲线的标签，$I_C$ 才是纵轴。

Locate $V_{CE}$ on the horizontal axis and $I_C$ on the vertical axis. At their intersection, read the curve's $I_B$ label. The p. 27 point (7.5 V, 7 mA) gives about 80 μA and a gain of 87.5. The base current labels the curve rather than either axis.



![补充画法 截止和反向有源 / Cutoff and reverse-active bias drawings](figures/fig-19.png)

**判断 / Classify**　按图 E、F 的节点电位判断工作区。 / Determine each operating region.

**分步解析 / Worked solution**

再看图 E、F：都令 $V_E=0$、$V_B=-0.20$ V，所以 BE 结反偏。E 中 $V_C=+2$ V，$V_{BC}=-2.20$ V，BC 也反偏，对应截止。F 中 $V_C=-0.95$ V，$V_{BC}=+0.75$ V，BC 正偏，对应反向有源。这样四种状态可由同一个 NPN 符号和两只结的极性得到。

In E and F, the base is −0.20 V and the emitter is at 0 V, so BE is reverse biased. E has $V_{BC}=-2.20$ V and both junctions are reverse biased. F has $V_{BC}=+0.75$ V and BC is forward biased, giving reverse active operation. Together with C and D, the diagrams cover the four junction combinations.



### 3.6 四种近似模型与相应练习 · Four regional approximations and exercises

*课件 PDF 页 / Source PDF pp. 31–40*

![5.44 左 PNP、右 NPN / PNP on the left and NPN on the right, PDF p. 33](figures/fig-20.png)

**题目 / Problem**　图左 PNP、图右 NPN，均取 IS＝2×10⁻¹⁶ A、βF＝75、βR＝4、VT＝25 mV。以基极为局部零点，先读电源极性，再求工作区和三端电流。

Read the source polarities, classify each device and find the terminal currents.

![题图 1 / Figure 1](figures/fig-20.png)

**分步解析 / Worked solution**

**5.44 先定电位 · Read source polarity first.** 两图分别把基极选作局部 0 V。左图两个电源的正端都朝基极，故 $V_E=V_C=-3$ V，PNP 的 $V_{EB}=V_{CB}=-3$ V。右图的负端都朝基极，故 $V_E=V_C=+5$ V，NPN 的 $V_{BE}=V_{BC}=-5$ V。按课件忽略击穿，两图均截止。

Choose the base as zero in each circuit. Both positive terminals face the base on the left, placing E and C at −3 V. On the right both negative terminals face the base, placing E and C at +5 V. Each pair of junctions is reverse biased in the slide model.

两结明显反偏时 $i_{F}\approx i_{R}\approx -I_{S}$，$i_{T}$≈0，故 $i_{C}\approx I_{S}/\beta_{R}$，$i_{E}\approx -I_{S}/\beta_{F}$，$i_{B}\approx -I_{S}$(1/$\beta_{F}$+1/$\beta_{R}$)。5.44 的两管都截止，$I_{S}$=2×10⁻¹⁶ A、$\beta_{F}$=75、$\beta_{R}$=4，代得 $I_{C}$≈5.00×10⁻¹⁷ A、$I_{E}$≈−2.67×10⁻¹⁸ A、$I_{B}$≈−5.27×10⁻¹⁷ A，参考方向按各自管型约定。

With both junctions sufficiently reverse biased, $i_{F}\approx i_{R}\approx -I_{S}$ and $i_{T}$≈0. Then $i_{C}\approx I_{S}/\beta_{R}$, $i_{E}\approx -I_{S}/\beta_{F}$, and $i_{B}\approx -I_{S}$(1/$\beta_{F}$+1/$\beta_{R}$). Both devices in 5.44 are cut off. With $I_{S}$=2×10⁻¹⁶ A, $\beta_{F}$=75, and $\beta_{R}$=4, their reference currents are $I_{C}$≈5.00×10⁻¹⁷ A, $I_{E}$≈−2.67×10⁻¹⁸ A, and $I_{B}$≈−5.27×10⁻¹⁷ A.



**题目 / Problem**　5.46、5.47 的正偏结均为 0.7 V，VT＝25 mV。左图 IE＝10 mA、IB＝0.125 mA，右图集电极电流幅值 2.50 mA、基流幅值 30 μA。求各管 βF 和 IS。

Find forward gain and saturation current from each pair of measured currents.

![题图 1 / Figure 1](figures/question-fwd.png)

**分步解析 / Worked solution**

正向有源区让 $i_{F}$ 主导，$I_{C}\approx I_{S}$ exp($V_{BE}/V_{T}$)、$I_{B}\approx I_{C}/\beta_{F}$、$I_{E}\approx I_{C}/\alpha_{F}$。PNP 用 $V_{EB}$。5.46 中 10 mA 是 $I_{E}$，从中减去 $I_{B}$=0.125 mA 后 $I_{C}$=9.875 mA，$\beta_{F}$=79，$I_{S}\approx I_{C}$e⁻²⁸=6.83 fA。5.47 的 2.5 mA 是 PNP 的 $I_{C}$，$I_{B}$=30 μA，则 $\beta_{F}$≈83.3，$I_{S}$≈1.73 fA。

In forward active operation $i_{F}$ dominates: $I_{C}\approx I_{S}$ exp($V_{BE}/V_{T}$), $I_{B}\approx I_{C}/\beta_{F}$, and $I_{E}\approx I_{C}/\alpha_{F}$. Use $V_{EB}$ for PNP. In 5.46 the 10 mA is $I_{E}$. Subtract $I_{B}$=0.125 mA to obtain $I_{C}$=9.875 mA, $\beta_{F}$=79, and $I_{S}\approx I_{C}$e⁻²⁸=6.83 fA. In 5.47 the PNP value 2.5 mA is $I_{C}$. With $I_{B}$=30 μA, $\beta_{F}$≈83.3 and $I_{S}$≈1.73 fA.



**题目 / Problem**　5.51、5.52 的正偏结均为 0.7 V，VT＝25 mV。按图示箭头读 75 μA、30 μA 和 0.100 mA、0.125 mA，写出带符号电流，求 βR 与 IS。

Use the arrows to determine signed currents, reverse gain and saturation current.

![题图 1 / Figure 1](figures/question-rev.png)

**分步解析 / Worked solution**

反向有源区让 $i_{R}$ 主导，$I_{E}\approx -I_{S}$ exp($V_{BC}/V_{T}$)，$I_{B}\approx -I_{E}/\beta_{R}$，$I_{C}\approx I_{E}/\alpha_{R}$。PNP 用 $V_{CB}$。5.51 中 $I_{C}$=−75 μA、$I_{B}$=30 μA，得 $I_{E}$=−45 μA，$\beta_{R}$=1.5，$I_{S}$≈3.11×10⁻¹⁷ A。5.52 中 $I_{E}$=−0.100 mA、$I_{B}$=+0.125 mA，故 $\beta_{R}$=0.8，$I_{S}$≈6.91×10⁻¹⁷ A。两题由正偏结的 0.7 V 用 e⁻²⁸ 回推 $I_{S}$。

In reverse active operation $i_{R}$ dominates: $I_{E}\approx -I_{S}$ exp($V_{BC}/V_{T}$), $I_{B}\approx -I_{E}/\beta_{R}$, and $I_{C}\approx I_{E}/\alpha_{R}$. Use $V_{CB}$ for PNP. In 5.51, $I_{C}$=−75 μA and $I_{B}$=30 μA give $I_{E}$=−45 μA, $\beta_{R}$=1.5, and $I_{S}$≈3.11×10⁻¹⁷ A. In 5.52, $I_{E}$=−0.100 mA and $I_{B}$=+0.125 mA give $\beta_{R}$=0.8 and $I_{S}$≈6.91×10⁻¹⁷ A. Both use e⁻²⁸ to infer $I_{S}$ from the 0.7 V forward junction.



饱和时两结均明显正偏。令强迫 β 为 $q_{f}=I_{C}/I_{B}$，保留两路指数而省略 −1。由 $I_{C}=i_{F}-i_{R}/\alpha_{R}$、$I_{B}=i_{F}/\beta_{F}+i_{R}/\beta_{R}$ 解出 $i_{F}/i_{R}$，再用 $V_{CE}=V_{T}$ ln($i_{F}/i_{R}$)。公式要求 $I_{B}$>$I_{C}/\beta_{F}$，并以两结强正偏近似为前提。PNP 用 $V_{EC,\mathrm{sat}}$。

In saturation both junctions are substantially forward biased. Define forced beta $q_{f}=I_{C}/I_{B}$ and drop the −1 in both exponentials. Solve $I_{C}=i_{F}-i_{R}/\alpha_{R}$ and $I_{B}=i_{F}/\beta_{F}+i_{R}/\beta_{R}$ for $i_{F}/i_{R}$, then use $V_{CE}=V_{T}$ ln($i_{F}/i_{R}$). The formula requires $I_{B}$>$I_{C}/\beta_{F}$ and assumes strong forward bias at both junctions. Use $V_{EC,\mathrm{sat}}$ for PNP.

$$
V_{CE,\mathrm{sat}}\approx V_T\ln\!\left[\frac{1+q_f/(\beta_R+1)}{\alpha_R(1-q_f/\beta_F)}\right]
$$

#### 课件 Example 5.7 · Slide Example 5.7

**题目 / Problem**　NPN 饱和，IC＝1 mA、IB＝0.1 mA、βF＝50、βR＝1、VT＝25 mV。求强迫 β 和饱和压降 VCE。

Find forced beta and saturation voltage using the transport model.

![题图 1 / Figure 1](figures/fig-15.png)

**分步解析 / Worked solution**

$I_{C}$=1 mA、$I_{B}$=0.1 mA，$q_{f}$=10，$\beta_{F}$=50、$\beta_{R}$=1，故 $\alpha_{R}$=0.5。代入 25 mV×ln[(1+10/2)/(0.5(1−10/50))]=25 mV×ln15≈67.7 mV。此压降随偏置与器件改变。

$I_{C}$=1 mA and $I_{B}$=0.1 mA give $q_{f}$=10. With $\beta_{F}$=50 and $\beta_{R}$=1, $\alpha_{R}$=0.5. Substitution gives 25 mV×ln[(1+10/2)/(0.5(1−10/50))]=25 mV×ln15≈67.7 mV. This drop varies with the bias and device.

![正向有源练习的电流箭头 / Forward-active exercise arrows](figures/fig-21.png)

![反向有源练习的电流箭头 / Reverse-active exercise arrows](figures/fig-22.png)



#### 先识别端子再用电流增益 · Identify the Terminals Before Using Beta

**题目 / Problem**　图一、二的两组晶体管均按图给电流，正偏压 0.7 V，VT＝25 mV。分别识别发射极，求未知支路电流与正向或反向 β。图三取 IC＝1 mA、IB＝0.1 mA、βF＝50、βR＝1，推导 VCE。

Recover missing currents and gains in all four circuits. Derive the saturation voltage in the last model.

![题图 1 / Figure 1](figures/question-fwd.png)

![题图 2 / Figure 2](figures/question-rev.png)

![题图 3 / Figure 3](figures/fig-15.png)

**分步解析 / Worked solution**

| 课件题 · Slide problem | 读图步骤 · Reading the drawing | 方程与检查 · Equation and check |
| --- | --- | --- |
| 5.46 NPN | 箭头在发射极，10 mA 是 $I_E$，基极流入 0.125 mA。 The arrow identifies the emitter. | $I_C=10-0.125=9.875$ mA，除以基流才得 $\beta_F=79$。 Subtract the base current before finding beta. |
| 5.47 PNP | 2.50 mA 标在集电极支路，30 μA 为基极电流。 The labeled 2.50 mA is collector current. | $\beta_F=2.50/0.030=83.3$，$I_E=2.53$ mA。 The emitter carries the sum. |
| 5.51 NPN | 反向有源。集端标出的 75 μA 方向与参考 $I_C$ 相反。 The measured collector current opposes the reference arrow. | $I_C=-75$ μA、$I_B=+30$ μA，所以 $I_E=-45$ μA，$\beta_R=-I_E/I_B=1.5$。 |
| 5.52 PNP | 0.100 mA 与 PNP 正常的流入发射极方向相反。 The emitter current opposes the PNP reference. | $I_E=-0.100$ mA、$I_B=+0.125$ mA，所以 $\beta_R=0.8$，$I_C=-0.225$ mA。 |

**饱和题推导 · Saturation derivation.** 忽略两处指数后的 −1，令 $x=i_F$、$y=i_R$。用 $I_C=x-y/\alpha_R$ 得 $x=I_C+y/\alpha_R$。代入 $I_B=x/\beta_F+y/\beta_R$，解出 $y$。再次代回，整理得 $x/y=[1+(I_C/I_B)/(\beta_R+1)]/[\alpha_R(1-I_C/(\beta_F I_B))]$。二者均近似为正偏的指数电流，所以 $V_{CE}=V_T\ln(x/y)$。Example 5.7 中强迫 $\beta=10<50$，代得 $x/y=15$，再取对数得到约 68 mV。

Drop the −1 terms once both junctions are strongly forward biased. Write $x=i_F$ and $y=i_R$. Solve the collector equation for $x$, substitute into the base equation, solve for $y$, then form the ratio shown. The log of that ratio gives $V_{CE}$ because both currents use the same $I_S$. In Example 5.7, forced beta is 10, the ratio is 15, and the saturation drop is about 68 mV.



[↑ 返回目录 · Contents](#toc)

---

<a id="hw2"></a>
### 作业重点 2　NPN 电流与参数反推 · Homework 2 — NPN currents

**两问共用 / Both questions**　室温热电压取 $V_T=0.025\,\mathrm V$。

**Q1 · English**　Calculate the total current for NPN transistor with $I_S=10^{-16}\,\mathrm A$, $V_{BE}=0.75\,\mathrm V$ and $V_{BC}=-3\,\mathrm V$.

**第 1 题 · 中文**　已知 NPN 管饱和电流为 $10^{-16}$ A，基射电压为 0.75 V，基集电压为 −3 V。求总电流。

**按题设补画 / Bias sketch**　电源上正下负。上支路标注 VBC＝−3 V，即从 B 向 C 量得负电压。图中未另给 β。

![题图 1 / Figure 1](figures/question-npn.png)

**分步解析 / Worked solution**

**① 判区 / Check the bias.**　以发射极作零电位，则基极为 +0.75 V。因 $V_{BC}=V_B-V_C=-3$ V，集电极为 +3.75 V。基射结正偏、基集结反偏，忽略击穿时处于正向有源区。

**② 选模型 / Choose the model.**　按双向传输模型，把题目的 total current 理解为净传输电流。正向注入和反向注入方向相反。两项中相同的常数项相消。

$$
I_T=I_S\left(e^{V_{BE}/V_T}-e^{V_{BC}/V_T}\right)
=10^{-16}(e^{30}-e^{-120})\,\mathrm A.
$$

**③ 代数值 / Evaluate.**　$e^{30}\approx1.06865\times10^{13}$，$e^{-120}\approx7.67\times10^{-53}$。所以 $I_T\approx1.06865\times10^{-3}\,\mathrm A$，即 **1.069 mA**。负号在指数里，不能把 −3 V 改成 +3 V。

**English**　The base–emitter junction is forward biased and the base–collector junction is reverse biased. Subtract the reverse transport term from the forward term. The result is approximately the active-region collector current. An exact emitter current would additionally require base-current information.

**术语辨析**　若把“总电流”理解为发射极电流，必须另知 β 或基极电流，才能用 $I_E=I_C+I_B$。两道题独立，不能把第 2 题的 β 搬到这里。



---

**Q2 · English**　Calculate the values of $\beta$ and $I_S$ for the transistor in Figure #1.

**第 2 题 · 中文**　求图 1 中晶体管的电流放大倍数 β 与饱和电流。图中两只电源均为 0.7 V，基极支路电流为 0.125 mA，发射极支路电流为 10 mA。

![作业 2 图 1 基极和发射极电流方向 / Base and emitter currents](figures/hw2.png)

**分步解析 / Worked solution**

1. **读箭头。** 0.125 mA 流进基极，10 mA 从带箭头的发射极流出。上方电源给出 $V_{CB}=+0.7$ V，下方电源给出 $V_{BE}=+0.7$ V。两者相加才是 $V_{CE}=1.4$ V。
2. **用 KCL。** $I_C=I_E-I_B=10-0.125=9.875\,\mathrm{mA}$。
3. **求 β。** $\beta=I_C/I_B=9.875/0.125=\boxed{79}$。直接用 $10/0.125=80$ 算到的是 $\beta+1$。
4. **反推饱和电流。** 在正向有源区，$I_C\approx I_S e^{V_{BE}/V_T}$。先把 mA 化为 A，$I_S=9.875\times10^{-3}e^{-0.7/0.025}\approx\boxed{6.83\times10^{-15}\,\mathrm A}$。
5. **验算。** $(79+1)\times0.125=10$ mA。将饱和电流乘以 $e^{28}$，回到 9.875 mA。

**English**　Identify the 10 mA arrow as emitter current. Subtract the base current before computing the gain. Use only the lower 0.7 V source for the base–emitter voltage. Dividing collector current in amperes by $e^{28}$ gives the saturation current.



[↑ 作业索引 · Homework](#homework)　·　[返回目录 · Contents](#toc)

---

<a id="chapter-04"></a>

## 4 交直流等效与小信号模型 · DC and AC Equivalents and Small Signal Models

> **[先修回顾 · Prerequisites](#final-exam)**　本章在第 6 份课件之前，可按需回查。

原课件 / Source PDF · 4_SSM_II.pdf · 39 页 / pages

### 4.1 工作点与负载线 · Bias point and load line

*课件 PDF 页 / Source PDF pp. 1–9*

总量等于直流偏置加交流增量，例如 $v_{BE}$(t)=$V_{BE}+v_{be}$(t)。先解非线性直流电路，取得静态 Q 点，再在该点求导以计算交流响应。BJT 放大通常选正向有源区，MOSFET 通常选饱和区。信号摆幅须让器件持续留在相应工作区，同时保持局部线性。

A total quantity is its bias plus a signal increment, for example $v_{BE}$(t)=$V_{BE}+v_{be}$(t). Solve the nonlinear DC circuit first, then differentiate around the resulting quiescent point for AC analysis. BJT amplification typically uses forward active operation and MOSFET amplification uses saturation. The signal must remain in the intended region and within the local linear approximation.

![BJT 负载线与信号摆动（课件第 6 页） / BJT load line and signal swing (slide p. 6)](figures/fig-23.png)

*BJT 负载线与信号摆动（课件第 6 页） / BJT load line and signal swing (slide p. 6)*

发射极接地且只有 $R_{C}$ 的直流负载时，$I_{C}$=($V_{CC}-V_{CE}$)/$R_{C}$。横轴为 $V_{CE}$、纵轴为 $I_{C}$，负载线斜率为 −1/$R_{C}$。图上截止端约 (10 V, 0)，饱和端约 (0, 3.03 mA)，Q 点由负载线与器件曲线交点给出。输出若过早碰到某个端点，就会削顶。若输出采用交流耦合，接上负载后的交流负载线会变陡，仍通过 Q 点。

With a grounded emitter and $R_{C}$ as the only DC load, $I_{C}$=($V_{CC}-V_{CE}$)/$R_{C}$. On axes $V_{CE}$ and $I_{C}$ the slope is −1/$R_{C}$. The approximate cutoff and saturation intercepts are (10 V, 0) and (0, 3.03 mA). The Q point is the intersection with the device characteristic. Reaching either endpoint clips the output. An AC-coupled load can make the AC load line steeper while it still passes through Q.

#### 课件第 8–9 页 · Slide exercises and plot on pp. 8–9

**题目 / Problem**　按图中负载线和波形读取两管 Q 点及输入、输出峰值，估算带符号增益。BJT 给 IB＝15 μA、VBE＝0.700 V、VT＝25 mV，再估算 β、IS、gm 和切线增益；MOS 取 VGS＝3.5 V。

Read both operating points and gains. For the BJT also estimate beta, saturation current and transconductance.

![题图 1 / Figure 1](figures/fig-23.png)

![题图 2 / Figure 2](figures/fig-24.png)

**分步解析 / Worked solution**

BJT 的 Q 点为 $I_{C}$≈1.5 mA、$I_{B}$=15 μA、$V_{BE}$=0.700 V。得到 $\beta_{F}$=100、$I_{S}$≈1.5 mA×e⁻²⁸≈1.04 fA。图上输入峰值约 8 mV、输出约 1.7 V，读图增益约 −213（46.5 dB）。用局部切线则 $g_{m}$=60 mS、$A_{v}=-g_{m}$×3.3 kΩ=−198（45.9 dB）。两者分别对应波形读数和 Q 点线性化。

At the BJT bias point $I_{C}$≈1.5 mA, $I_{B}$=15 μA, and $V_{BE}$=0.700 V. Thus $\beta_{F}$=100 and $I_{S}$≈1.5 mA×e⁻²⁸≈1.04 fA. The plotted amplitudes are about 8 mV in and 1.7 V out, for a graphical gain of −213 (46.5 dB). The local model gives $g_{m}$=60 mS and $A_{v}=-g_{m}$×3.3 kΩ=−198 (45.9 dB). The methods use waveform readings and a tangent at Q, respectively.

![第 9 页 MOSFET 负载线与反相波形 / MOSFET load line and signal swing, p. 9](figures/fig-24.png)

第 9 页 FET 图中 $V_{GS}$=3.5 V 的曲线与负载线相交，Q 点约 4.8 V、1.6 mA。小信号 $v_{gs}$ 升高使 $i_{d}$ 上升、$v_{ds}$ 下降，输出反相。按图上 0.50 V 输入峰值与约 2 V 输出峰值，幅值增益约 4，且上下输出摆幅略不对称。

In the p. 9 FET plot, the $V_{GS}$=3.5 V curve meets the load line near 4.8 V and 1.6 mA. An increase in $v_{gs}$ raises $i_{d}$ and lowers $v_{ds}$, giving inversion. The figure shows approximately 0.50 V input and 2 V output peak, for a gain magnitude near 4 with slightly unequal swings.

**回代与读图 · Cross-check.** 用直流负载线求 $I_D=(10-4.8)/3.3=1.58$ mA，和图上约 1.6 mA 相符。输出峰峰值为 $6.7-2.7=4.0$ V，输入峰峰值为 $4.0-3.0=1.0$ V。两者用相同口径相除得到 4。由输入升高时输出下降，写出带符号的估计 **$A_v\approx-4$**。

The load line gives 1.58 mA, close to the graphical reading. Divide the 4 V output swing by the 1 V input swing, both peak to peak. The opposite directions give a gain near −4.



#### 直流工作点和交流摆幅是两个问题 · Bias and Signal Swing

**题目 / Problem**　图示共射电路静态 VCE 约 5 V。区分总电压、直流量与小信号。若把 Q 点移向截止或饱和，哪一侧先削顶？

Separate DC and AC quantities and identify the clipping side.

![题图 1 / Figure 1](figures/fig-23.png)

**分步解析 / Worked solution**

用 $v_{CE}(t)=V_{CE}+v_{ce}(t)$ 区分总波形、平均值、扰动。图中的工作点约 5 V，是零输入时的平均值；小信号的 $v_{ce}$ 在其上下变动。偏置设得太靠近截止，输出一侧先接近供电端而削顶；太靠近饱和，另一侧先触及饱和端。接上交流耦合负载后，该负载在 DC 开路，但 AC 要分走信号电流。新的交流负载线经过相同 Q 点并变陡。正弦不削顶还需要峰值摆幅留在工作区内。

Use $v_{CE}(t)=V_{CE}+v_{ce}(t)$ to separate total waveform, bias, and signal. The plotted Q point near 5 V sets the center of the swing. Near cutoff, one excursion reaches the supply end first. Near saturation, the opposite excursion reaches the low-voltage end first. An AC-coupled load draws signal current while leaving the DC point unchanged. The AC load line is steeper and passes through the same Q point.



### 4.2 耦合与旁路电容 · Coupling and bypass capacitors

*课件 PDF 页 / Source PDF pp. 10–13*

串联耦合电容阻断直流，使外接信号源和负载可与偏置分开。并联旁路电容在信号频段提供低阻通路，使一段发射极或源极电阻不再产生相同幅度的交流反馈。以无 $r_{o}$ 的 BJT 为例，未旁路时 $v_{be}=v_{b}-v_{e}$，$v_{e}$=($\beta_0$+1)$i_{b}R_{E}$，因此相对于基极的增益幅度变小。

Series coupling capacitors block DC, isolating the bias from the source and load. A parallel bypass capacitor supplies a low-impedance path in the signal band, reducing AC feedback from an emitter or source resistor. For a BJT with $r_{o}$ neglected, $v_{be}=v_{b}-v_{e}$ and $v_{e}$=($\beta_0$+1)$i_{b}R_{E}$ without bypass, so gain from the base is reduced.

$$
A_{v,b}=-\frac{\beta_0(R_C\parallel R_{\mathrm{load}})}{r_\pi+(\beta_0+1)R_E}
$$

第 11–12 页仿真用 12 V 供电，基极上、下分压电阻 30 kΩ 和 10 kΩ，$R_{C}$=4.3 kΩ，发射极 R4=1.5 kΩ，负载 100 kΩ，C1=C2=10 μF。对同一 10 mV 峰值、10 kHz 正弦运行 `.tran 0 5m`，先省略 C3，再加入并联 100 μF。比较稳态输出幅度，并检查 Q 点及波形削顶。也可用 `.ac` 与 AC 1 直接测量 Q 点附近的线性增益。

The simulation on pp. 11–12 uses 12 V, base-divider resistors 30 kΩ and 10 kΩ, $R_{C}$=4.3 kΩ, emitter resistor R4=1.5 kΩ, a 100 kΩ load, and C1=C2=10 μF. Run `.tran 0 5m` with the same 10 mV peak, 10 kHz sine, first without C3 and then with 100 μF across R4. Compare settled amplitudes and check bias and clipping. An `.ac` run with AC 1 measures gain linearized at Q.

#### 课件 13.3 和 13.5 · Slide exercises 13.3 and 13.5

**题目 / Problem**　逐个判断 13.3 和 13.5 中各只电容起耦合还是旁路作用。中频下哪个节点接交流地？哪些电阻仍参与交流反馈？

Classify every capacitor and mark the AC grounds and remaining degeneration.

![题图 1 / Figure 1](figures/fig-25.png)

**分步解析 / Worked solution**

![13.3 与 13.5 耦合、旁路对照 / Coupling and bypass paths, PDF p. 13](figures/fig-25.png)

**先按接线分类 · Trace the connections.** 先把电容暂时断开。若外部信号源或负载被隔离，这只电容起耦合作用。若直流支路仍连着，再把电容换成导线，看它跨过了哪一段电阻。两题中编号相同的 C2 接在不同位置。

Open each capacitor in turn and check whether the signal source or load is disconnected. For a bypass, replace it with a wire and trace which resistance is shorted. Compare where C2 connects in these two drawings.

13.3 的 C1 和 C2 分别为输入、输出耦合，C3 仅旁路 R4。理想中频下 C3 上端交流电压约为零，发射极上还有 $R_{E}$，交流电压可非零。13.5 的 C1、C3 是耦合，C2 直接旁路 R4，源极交流电压约为零。

In 13.3, C1 and C2 are input and output coupling capacitors. C3 bypasses only R4, so its upper terminal is near AC ground while the emitter can swing across $R_{E}$. In 13.5, C1 and C3 are coupling capacitors and C2 bypasses R4 directly, making the source an AC ground.



<a id="amplifier-equivalents"></a>

#### 同一电路的六张图 · Six Views of the Same Amplifier

![共射原图、直流、中频旁路与低频 / CE original, DC, three bypass variants, and low-frequency circuit](figures/fig-26.png)

图以第 20 页 P13.3 为模板。$R_I$ 是信号源串联电阻，$R_3$ 是外接负载，$R_E$ 与 $R_4$ 都在直流发射极支路。图 D 表示把 $C_3$ 改接到发射极与地之间，图 E 表示移除 $C_3$，图 F 为在原接法下保留三个有限电容。交流图仍画晶体管符号，计算增量时再换混合 π 模型。

The panels use the P13.3 topology on p. 20. $R_I$ is the source resistance and $R_3$ the external load. Both $R_E$ and $R_4$ lie in the DC emitter branch. D moves $C_3$ across the whole emitter branch. E removes it. F retains all three finite capacitors as originally connected. The AC drawings retain a transistor symbol. Substitute the hybrid-pi model before solving for increments.

| 图 · Panel | 可沿导线确认的变化 · What the wiring shows |
| --- | --- |
| A 原图 Original | C1 位于源与基极之间，C2 位于集电极与负载之间，C3 只跨 $R_4$。 C1 and C2 are in series with the external connections. C3 is across $R_4$. |
| B DC | 三只电容开路，源与负载隔离。发射极直流回路经过 $R_E+R_4$。 Opening the capacitors isolates both external ports. The DC emitter path includes both resistors. |
| C 部分旁路 Partial | C3 短接 $R_4$，发射极仍有 $R_E$。集电极两电阻都以交流地为参考。 Shorting C3 removes $R_4$ from the AC path and leaves $R_E$. |
| D 完全旁路 Full | 电容跨过整个发射极支路，发射极增量约为零，$v_{be}\approx v_b$。 The bypass holds the emitter at AC ground. |
| E 无旁路 None | C1、C2 仍近似短路，发射极交流电流流过 $R_E+R_4$。 The coupling caps still act as shorts. The incremental emitter current flows through both emitter resistors. |
| F 有限电容 Finite | 随频率降低，$Z_C=1/(j\omega C)$ 的模变大。发射极看到 $R_E+(R_4\parallel Z_{C3})$，集电极经 $Z_{C2}+R_3$ 接到地。 The emitter sees a frequency-dependent series-plus-parallel combination. The output load is reached through C2. |

**题目 / Problem**　取左图 13.3 的 C₃＝100 μF，分别在 1 Hz、10 kHz 算容抗。要判断是否可视为短路，应同哪个电阻比较？

Compute both reactances and identify the relevant comparison resistance.

![题图 1 / Figure 1](figures/fig-25.png)

**分步解析 / Worked solution**

**判断旁路程度 · How strong is the bypass.** 例如 $C_3=100$ μF，10 kHz 时 $|Z_{C3}|=0.159$ Ω，1 Hz 时约 1.59 kΩ。做增益或截止频率估算时，把这个容抗与电容**两端**看入的全部等效电阻比较，包含经发射极往晶体管和信号源的路径。只有当 $|Z_C|\ll R_{\mathrm{seen}}$ 时，把电容画成导线才合适。

A 100 μF capacitor has about 0.159 Ω of reactance at 10 kHz and 1.59 kΩ at 1 Hz. Compare the reactance to the full resistance seen across the cap, including the path back into the transistor and source. A short is appropriate when the reactance is much smaller than that resistance.



### 4.3 交直流等效图的画法 · Constructing DC and AC equivalents

*课件 PDF 页 / Source PDF pp. 14–20*

**题目 / Problem**　用图 A 的 12 V 共射电路。上分压 300 kΩ，下分压 160 kΩ，RC＝22 kΩ，RE＝3 kΩ，R₄＝10 kΩ。画直流与中频等效，求基极戴维南电源及内阻，写出 IB 的表达式。

Draw the DC and midband equivalents and derive the base bias equation.

![题图 1 / Figure 1](figures/hw3.png)

**分步解析 / Worked solution**

直流稳态把理想电容开路、理想电感短路，保留直流供电及偏置网络，移除被耦合电容隔开的源和负载。以第 16 页 BJT 为例，基极分压网络先取戴维南等效，$V_{TH}$=12×160/(300+160)=4.17 V，$R_{TH}$=300∥160≈104 kΩ。假设正向有源，$I_{B}$=($V_{TH}-V_{BE}$)/[$R_{TH}$+($\beta_{F}$+1)$R_{E}$]，再由 $I_{C}=\beta_{F} I_{B}$、$V_{CE}=V_{CC}-I_{C} R_{C}-I_{E} R_{E}$ 求 Q 点并验区。

At DC steady state, open ideal capacitors, short ideal inductors, keep bias supplies and networks, and remove the source and load isolated by coupling capacitors. For the BJT on p. 16, reduce the divider to $V_{TH}$=12×160/(300+160)=4.17 V and $R_{TH}$=300∥160≈104 kΩ. Assuming forward active operation, find $I_{B}$=($V_{TH}-V_{BE}$)/[$R_{TH}$+($\beta_{F}$+1)$R_{E}$], then $I_{C}=\beta_{F} I_{B}$ and $V_{CE}=V_{CC}-I_{C} R_{C}-I_{E} R_{E}$. Verify the operating region.

中频小信号中，置零独立 DC 源的增量，理想直流电压源成为交流地，理想直流电流源成为开路。保留交流激励和受控源。只有当 |1/(ωC)| 很小、|ωL| 很大时，才分别用短路和开路近似。第 17 页把 $R_{1}$、$R_{2}$ 并为 $R_{B}$，把 $R_{C}$、$R_{3}$ 并为交流负载，C3 使发射极交流接地。

At midband, zero the incremental values of independent DC sources, giving AC ground for an ideal DC voltage source and an open circuit for an ideal DC current source. Keep signal sources and dependent sources. Use short or open approximations for capacitors or inductors only when |1/(ωC)| is sufficiently small or |ωL| sufficiently large. On p. 17, $R_{1}$ and $R_{2}$ combine into $R_{B}$, $R_{C}$ and $R_{3}$ form the AC load, and C3 grounds the emitter for AC.

第 18–19 页双电源 MOSFET 的扼流电感直流近似短路，把漏极连到 $V_{DD}$。门极经 $R_{G}$ 得 $V_{G}$≈0，源极通过 $R_{S}$ 到 −$V_{SS}$，故 $V_{GS}\approx V_{SS}-I_{D} R_{S}$。中频时扼流电感近似开路，输出耦合电容将 $R_{3}$ 接到漏极，C3 旁路源极，门端经 $R_{G}$ 对地。

In the dual-supply MOSFET of pp. 18–19, the DC choke connects the drain to $V_{DD}$. The gate is near 0 V through $R_{G}$ and the source connects to −$V_{SS}$ through $R_{S}$, so $V_{GS}\approx V_{SS}-I_{D} R_{S}$. At midband the choke is approximately open, the output capacitor connects $R_{3}$ to the drain, C3 bypasses the source, and $R_{G}$ shunts the gate.



#### 课件第 20 页 · Slide exercise on p. 20

**题目 / Problem**　对图 13.3 将三只电容视为短路，画交流等效和混合 π 模型，标出输入输出以及仍在发射极的电阻。图 13.5 的源极有什么区别？

Draw the small-signal model and compare the emitter and source paths.

![题图 1 / Figure 1](figures/fig-25.png)

**分步解析 / Worked solution**

Fig. P13.3 中 C1、C2、C3 按短路处理后，信号源经 $R_{I}$ 接基极，基极以 $R_{1}\parallel R_{2}$ 对地，集电极以 $R_{C}\parallel R_{3}$ 对地，发射极经 $R_{E}$ 对地。将混合 π 模型接入三端。求相对于基极的增益可用 4.2 式，再乘输入分压得到源到输出增益。

Treat C1, C2, and C3 as shorts in Fig. P13.3. The source reaches the base through $R_{I}$, the base sees $R_{1}\parallel R_{2}$, the collector sees $R_{C}\parallel R_{3}$, and the emitter sees $R_{E}$ to ground. Insert the hybrid-pi device model at the three terminals. Use the gain from section 4.2 and multiply by the input-divider factor for source-to-output gain.

![课件的 BJT 原图和直流等效 / Original BJT circuit and DC equivalent](figures/fig-27.png)

![课件的 BJT 交流等效逐步重画 / Successive redraws of the BJT AC equivalent](figures/fig-28.png)

![课件的双电源 MOSFET 原图和直流等效 / Dual-supply MOSFET original and DC equivalent](figures/fig-29.png)

![课件的双电源 MOSFET 交流等效 / AC equivalent of the dual-supply MOSFET](figures/fig-30.png)



<a id="bias-worked-example"></a>

#### 一道完整的偏置计算 · A Complete Bias Calculation

**题目 / Problem**　图 A 采用 12 V，β＝100、VBE＝0.70 V。上、下分压分别为 300、160 kΩ，RC＝22 kΩ，发射极两个电阻为 3、10 kΩ。求 IC、VCE 并检验放大区。

Use figure A to obtain the bias current and collector–emitter voltage.

![题图 1 / Figure 1](figures/hw3.png)

**分步解析 / Worked solution**

取课件 BJT 图的 12 V 电源，$R_2=300$ kΩ 接电源、$R_1=160$ kΩ 接地，$R_C=22$ kΩ、发射极总电阻 13 kΩ。设 $\beta_F=100$、$V_{BE}=0.70$ V，求 $I_C,V_{CE}$。Use these values to find the DC operating point.

1. **断开电容。** 输入、100 kΩ 负载从偏置电路隔离，发射极总电阻保留 13 kΩ。 Open the caps. Remove the signal source and load from the DC network.
2. **求基极偏置的戴维南等效。** 先不接基极，分压点 $V_{\mathrm{TH}}=12(160/460)=4.174$ V。再将理想 12 V 电源置零，从分压点看向地，$R_{\mathrm{TH}}=160\parallel300=104.35$ kΩ。 Find the open-circuit bias voltage, then zero the ideal supply to find the divider resistance seen at the base.
3. **沿基极和发射极回路写 KVL。** $V_{\mathrm{TH}}=I_B R_{\mathrm{TH}}+0.70+I_E(13\ \mathrm{k\Omega})$。因为 $I_E=101I_B$，所以 $I_B=3.474/(104.35\,\mathrm{k\Omega}+101\times13\,\mathrm{k\Omega})=2.451$ μA。 The base loop includes the divider drop, the BE drop, and the emitter drop. Refer the emitter branch to the base with the factor 101.
4. **求节点和验区。** $I_C=100I_B=0.2451$ mA，$I_E=0.2476$ mA。$V_C=12-0.2451\times22\approx6.608$ V。$V_E=0.2476\times13\approx3.218$ V。$V_{CE}=3.390$ V，且 $V_C>V_B=3.918$ V，BC 反偏，和正向有源假设相符。 The collector is near 6.608 V and the emitter near 3.218 V. Their difference is 3.390 V. The collector is above the base, so BC is reverse biased.

双电源 MOSFET 图再练一次找路径：直流中扼流电感把漏极接到正电源，$R_S$ 有通向负电源的路径。中频下直流电源的**增量**置零，扼流电感若呈高阻需开路，于是漏极的信号负载来自输出耦合后的 $R_3$。理想电源置零的规则适用于独立源的增量，不能用来删除晶体管内部的受控源。

Trace the MOSFET as a second exercise. At DC, the choke connects the drain to the positive rail and $R_S$ returns to the negative rail. At midband a high-impedance choke opens for signal analysis, so $R_3$ loads the drain through the coupling capacitor. Zeroing an independent source's incremental voltage leaves the transistor's dependent source in the circuit.



### 4.4 二极管小信号电阻 · Diode incremental resistance

*课件 PDF 页 / Source PDF pp. 21–28*

非线性曲线在 Q 点附近可用切线近似。写 $v_{D}$(t)=$V_{D}+v_{d}$，$i_{D}$(t)=$I_{D}+i_{d}$，代入指数式并用 exp(x)≈1+x，其中 x=$v_{d}$/(n$V_{T}$)。去掉直流项后，$i_{d}$≈[($I_{D}+I_{S}$)/(n$V_{T}$)]$v_{d}$。也可直接对 $i_{D}$ 求导。$v_{d}$ 应足够小，使被略去的二阶项相对一阶项可以接受。

Approximate the nonlinear curve by its tangent at Q. Substitute $v_{D}$(t)=$V_{D}+v_{d}$ and $i_{D}$(t)=$I_{D}+i_{d}$, then use exp(x)≈1+x with x=$v_{d}$/(n$V_{T}$). Removing the DC term leaves $i_{d}$≈[($I_{D}+I_{S}$)/(n$V_{T}$)]$v_{d}$. Direct differentiation gives the same result. Choose a sufficiently small $v_{d}$ so the omitted second-order term is acceptable.

$$
g_d=\frac{I_D+I_S}{nV_T},\qquad r_d=\frac{nV_T}{I_D+I_S}
$$

强正偏 $I_{D}$≫$I_{S}$ 时才用 $r_{d}$≈n$V_{T}/I_{D}$。零偏 $I_{D}$=0，完整表达式仍给有限斜率。小信号电阻 $r_{d}$ 是切线斜率的倒数，而静态电阻 $V_{D}/I_{D}$ 是原点到 Q 点的割线斜率的倒数。

Use $r_{d}$≈n$V_{T}/I_{D}$ when $I_{D}$≫$I_{S}$ in strong forward bias. At zero bias the full expression gives a finite slope. Incremental resistance is the reciprocal tangent slope. Static resistance $V_{D}/I_{D}$ is the reciprocal slope of the line from the origin to Q.

#### 课件 13.45 和 13.46 · Slide exercises 13.45 and 13.46

**题目 / Problem**　13.45 在图 A 中给 n＝1、VT＝25 mV、IS＝8 fA。求 VD＝0.6 V 和零偏时的动态电阻，以及 rd 大于 1 TΩ 的范围。13.46 取 ID＝2 mA，强正偏，VT＝8.63×10⁻⁵ T V，求 75、100、200、300、400 K 时的 rd。

Evaluate the incremental resistance at both biases, then vary temperature at fixed current.

![题图 1 / Figure 1](figures/fig-31.png)

**分步解析 / Worked solution**

13.45 取 n=1、$V_{T}$=25 mV、$I_{S}$=8 fA，故 $r_{d}$=3.125×10¹² exp(−$V_{D}$/0.025) Ω。$V_{D}$=0.6 V 得 118 Ω，零偏得 3.125 TΩ。要求 $r_{d}$>10¹² Ω 时，exp(−$V_{D}$/0.025)>0.32，解得 $V_{D}$<28.5 mV。

For 13.45, n=1, $V_{T}$=25 mV, and $I_{S}$=8 fA give $r_{d}$=3.125×10¹² exp(−$V_{D}$/0.025) Ω. At 0.6 V the result is 118 Ω, and at zero bias 3.125 TΩ. Requiring $r_{d}$>10¹² Ω gives exp(−$V_{D}$/0.025)>0.32, so $V_{D}$<28.5 mV.

13.46 固定 $I_{D}$=2 mA 并按题用强正偏近似。$V_{T}$≈8.63×10⁻⁵T，故 $r_{d}$≈0.04315T Ω。在 75、100、200、300、400 K 时分别为 3.24、4.32、8.63、12.9、17.3 Ω。这个温度关系的前提是电流固定。

For 13.46 the current stays at 2 mA and the forward-bias approximation is specified. Since $V_{T}$≈8.63×10⁻⁵T, $r_{d}$≈0.04315T Ω. At 75, 100, 200, 300, and 400 K this gives 3.24, 4.32, 8.63, 12.9, and 17.3 Ω. The temperature trend assumes fixed current.



#### 用两个电压看懂切线电阻 · Incremental Resistance at Two Bias Voltages

**题目 / Problem**　图 A 的二极管 n＝1、VT＝25 mV、IS＝8 fA，比较 VD＝0.6 V 与 0 V 时的微分电导和电阻，并求 rd 超过 1 TΩ 的电压条件。

Find both slopes, resistances and the voltage threshold.

![题图 1 / Figure 1](figures/fig-31.png)

**分步解析 / Worked solution**

题 13.45 给 $I_S=8$ fA。$V_D=0.6$ V 时，先把指数写成 $0.6/0.025=24$，有 $I_D+I_S=8\times10^{-15}e^{24}\approx2.119\times10^{-4}$ A。斜率 $g_d=(I_D+I_S)/0.025\approx8.48$ mS，倒数为 118 Ω。若交流扰动 1 mV，电流扰动约 $8.48$ μA。这个增量不等于把 DC 电压除以 118 Ω。

With $I_S=8$ fA and $V_D=0.6$ V, the exponent is 24. The current scale $I_D+I_S$ is about 212 μA, and the slope is 8.48 mS. The resistance seen by a small perturbation is its reciprocal, about 118 Ω. A 1 mV perturbation changes current by approximately 8.48 μA.

改到 $V_D=0$ 时，$I_D=0$ 且 $I_D+I_S=I_S$。$r_d=0.025/(8\times10^{-15})=3.125\times10^{12}$ Ω。要找 $r_d>10^{12}$ Ω 的区域，先除以 $3.125\times10^{12}$，再取自然对数得 $-V_D/0.025>\ln0.32$，乘负数时翻转不等号，得 $V_D<28.5$ mV。

At zero bias the DC current is zero while the derivative contains $I_S$. This gives 3.125 TΩ. Taking logs in the threshold inequality gives $-V_D/0.025>\ln0.32$. Multiplication by a negative number reverses the sign, giving $V_D<28.5$ mV.

![直流二极管、小信号电阻与晶体管增量模型 / DC diode, incremental resistance, and transistor models](figures/fig-31.png)



**题目 / Problem**　图 B 给 rd＝118 Ω、串联电阻 1 kΩ。叠加 10 mV 峰值的小信号，求二极管增量电压与电流峰值。

Find the incremental diode voltage and current in B.

![题图 1 / Figure 1](figures/fig-31.png)

**分步解析 / Worked solution**

**补充变化题 · Small perturbation with series resistance.** 比较图 A 和 B。已知工作点给 $r_d=118$ Ω，$R=1$ kΩ。若源附加 10 mV 峰值的低频小信号，图 B 给 $v_d=10(118/(1000+118))=1.06$ mV，支路增量约 $8.94$ μA。要做线性检查，比较的是二极管实际收到的 1.06 mV 和 $nV_T$，而不是直接用源的 10 mV。图 C、D 仍用受控电流源来表达器件的跨导。

Compare A and B. At a bias with $r_d=118$ Ω and series resistance 1 kΩ, a 10 mV small-signal source gives about 1.06 mV across the diode and 8.94 μA of incremental branch current. Check the local linear approximation with the diode's 1.06 mV relative to $nV_T$. C and D retain the controlled current sources for transistor transconductance.



### 4.5 混合 π 模型与 Early 效应 · Hybrid pi model and the Early effect

*课件 PDF 页 / Source PDF pp. 29–37*

![BJT 低频混合 π 模型（课件 PDF 第 30 页） / Low-frequency BJT hybrid-pi model (PDF p. 30)](figures/fig-32.png)

*BJT 低频混合 π 模型（课件 PDF 第 30 页） / Low-frequency BJT hybrid-pi model (PDF p. 30)*

模型由基极到发射极 $r_{\pi}$、集电极到发射极受控电流源 $g_{m}v_{be}$ 和并联 $r_{o}$ 组成。端口式为 $i_{b}=v_{be}/r_{\pi}$，$i_{c}=g_{m}v_{be}+v_{ce}/r_{o}$。和上一讲比较，有 $h_{ie}\approx r_{\pi}$、$h_{fe}\approx g_{m}r_{\pi}=\beta_0$、$h_{oe}$≈1/$r_{o}$、$h_{re}$≈0。参数由直流 Q 点决定。$\beta_0$是在固定 $V_{CE}$ 时的小信号 d$I_{C}$/d$I_{B}$，常用 $\beta_{F}$ 估算。

The model has $r_{\pi}$ from base to emitter, a current source $g_{m}v_{be}$ from collector to emitter, and $r_{o}$ across that source. Hence $i_{b}=v_{be}/r_{\pi}$ and $i_{c}=g_{m}v_{be}+v_{ce}/r_{o}$. Comparing with the previous chapter gives $h_{ie}\approx r_{\pi}$, $h_{fe}\approx g_{m}r_{\pi}=\beta_0$, $h_{oe}$≈1/$r_{o}$, and $h_{re}$≈0. The DC operating point sets these parameters. $\beta_0$ is d$I_{C}$/d$I_{B}$ at fixed $V_{CE}$ and is often estimated by $\beta_{F}$.

$V_{CE}$ 上升可提高 BC 结反偏，减小有效基区宽度和复合，导致集电极电流在相同 $V_{BE}$ 下略升。将近似直线外推到横轴 −$V_{A}$ 定义 Early 电压。在 $I_{C}\approx I_{S}$ exp($V_{BE}/V_{T}$)(1+$V_{CE}/V_{A}$) 模型中，按 $V_{CE}$ 求导得 $g_{o}=I_{C}$/($V_{A}+V_{CE}$)，按 $V_{BE}$ 求导得 $g_{m}=I_{C}/V_{T}$。

Increasing $V_{CE}$ can increase reverse bias at the BC junction, narrow the effective base, and reduce recombination. Collector current then rises slightly at a fixed $V_{BE}$. Extrapolating the nearly straight line to the voltage axis at −$V_{A}$ defines the Early voltage. Differentiating $I_{C}\approx I_{S}$ exp($V_{BE}/V_{T}$)(1+$V_{CE}/V_{A}$) yields $g_{o}=I_{C}$/($V_{A}+V_{CE}$) and $g_{m}=I_{C}/V_{T}$.

$$
g_m=\frac{I_C}{V_T},\qquad r_\pi=\frac{\beta_0}{g_m},\qquad r_o=\frac{V_A+V_{CE}}{I_C}
$$

$$
\mu_f=g_mr_o=\frac{V_A+V_{CE}}{V_T}
$$

$\mu_{f}$ 给出共射管在发射极交流接地、外部输出无额外负载时的本征电压增益幅值，电压传输本身带负号。在 $V_{A}$≫$V_{CE}$ 时可取 $r_{o}\approx V_{A}/I_{C}$、$\mu_{f}\approx V_{A}/V_{T}$。

$\mu_{f}$ is the magnitude of intrinsic CE voltage gain with the emitter at AC ground and no extra collector load. The voltage transfer itself is inverting. If $V_{A}$≫$V_{CE}$, use $r_{o}\approx V_{A}/I_{C}$ and $\mu_{f}\approx V_{A}/V_{T}$.

#### 混合 π 电流怎样从图读出 · Reading the Currents in the Hybrid-Pi Model

**题目 / Problem**　发射极交流接地，IC＝1 mA、β＝100、VA＝100 V、VCE＝5 V、VT＝25 mV。输入 vb＝1 mV。求 gm、rπ、ro、基极电流及集电极受控源电流。

Determine all hybrid-π elements and the two signal currents.

![题图 1 / Figure 1](figures/fig-32.png)

**分步解析 / Worked solution**

以 $I_C=1$ mA、$\beta_0=100$、$V_A=100$ V、$V_{CE}=5$ V 为例。$g_m=40$ mS，$r_\pi=2.5$ kΩ，$r_o=105$ kΩ。令发射极交流接地、$v_b=1$ mV。基极电阻流 $i_b=1\ \mathrm{mV}/2.5\ \mathrm{k\Omega}=0.4$ μA。集电极受控支路流 $g_mv_{be}=40$ μA。若集电极用 5 kΩ 对交流地，输出节点 5 kΩ 与 $r_o$ 都接到地，故 $v_o=-40\ \mathrm{\mu A}(5\parallel105)\mathrm{k\Omega}\approx-0.191$ V；去掉 $r_o$ 会得到 −0.200 V。

At the given bias, $g_m=40$ mS, $r_\pi=2.5$ kΩ, and $r_o=105$ kΩ. With the emitter grounded and the base at 1 mV, the input current through $r_\pi$ is 0.4 μA. The dependent source draws 40 μA from the output node. Its return path is through 5 kΩ in parallel with 105 kΩ, producing about −0.191 V. Ignoring $r_o$ gives −0.200 V.



### 4.6 由 Q 点求参数及 MOSFET 模型 · Parameter calculations and MOSFET model

*课件 PDF 页 / Source PDF pp. 38–39*

#### 课件 13.48 及 13.49 · Slide exercises 13.48 and 13.49

**题目 / Problem**　VT＝25 mV。13.48 分别给 gm＝40 mS、200 μS、40 μS，反推 IC。13.49 给 rπ＝10 kΩ、β＝75、VA＝100 V，求 gm、IC 和近似 ro。

Recover the bias currents, then compute the missing small-signal parameters.

![题图 1 / Figure 1](figures/fig-32.png)

**分步解析 / Worked solution**

取 $V_{T}$=25 mV。13.48 用 $I_{C}=g_{m}V_{T}$，把 40 mS、200 μS、40 μS 分别乘 25 mV，得 1 mA、5 μA、1 μA。13.49 给 $r_{\pi}$=10 kΩ、$\beta_0$=75、$V_{A}$=100 V，有 $g_{m}$=75/10 kΩ=7.5 mS、$I_{C}$=187.5 μA、$r_{o}$≈533 kΩ。

At $V_{T}$=25 mV, 13.48 uses $I_{C}=g_{m}V_{T}$ for 40 mS, 200 μS, and 40 μS, giving 1 mA, 5 μA, and 1 μA. In 13.49, $r_{\pi}$=10 kΩ, $\beta_0$=75, and $V_{A}$=100 V give $g_{m}$=75/10 kΩ=7.5 mS, $I_{C}$=187.5 μA, and $r_{o}$≈533 kΩ.



#### 课件第 39 页 · Slide exercise on p. 39

**题目 / Problem**　IC＝50 μA，VCE＝5 V，β＝75，VA＝60 V，VT＝25 mV。求 gm、rπ、ro、gm ro，并比较忽略 VCE 的近似。

Calculate all four parameters with and without the output-voltage correction.

![题图 1 / Figure 1](figures/fig-32.png)

**分步解析 / Worked solution**

给 $I_{C}$=50 μA、$V_{CE}$=5 V、$\beta_0$=75、$V_{A}$=60 V。依次算 $g_{m}$=2 mS、$r_{\pi}$=37.5 kΩ、$r_{o}$=65 V/50 μA=1.30 MΩ、$\mu_{f}$=2600。若采用 $V_{A}$≫$V_{CE}$ 近似，后两项变为 1.20 MΩ、2400。

With $I_{C}$=50 μA, $V_{CE}$=5 V, $\beta_0$=75, and $V_{A}$=60 V, obtain $g_{m}$=2 mS, $r_{\pi}$=37.5 kΩ, $r_{o}$=65 V/50 μA=1.30 MΩ, and $\mu_{f}$=2600. Using $V_{A}$≫$V_{CE}$ gives the approximate 1.20 MΩ and 2400 for the last two quantities.



#### 补充讲解并衔接第五讲 · Supplement connecting to Chapter 5

第四讲目录还列出共射应用、FET 模型与比较，第五讲用于具体计算。中频 MOSFET 忽略栅漏电、体效应与内部电容时，门电流近零，漏源间有 $g_{m}v_{gs}$ 受控源和 $r_{o}$。若饱和区采用 $I_D=(k/2)V_{\mathrm{OV}}^2(1+\lambda V_{DS})$，$V_{\mathrm{OV}}=V_{GS}-V_{TH}$，固定 $V_{DS}$ 求导得 $g_m=2I_D/V_{\mathrm{OV}}$，固定 $V_{GS}$ 求导得 $r_o=(1/\lambda+V_{DS})/I_D\approx1/(\lambda I_D)$。BJT 的 $r_{\pi}$ 使基极取电流，MOSFET 输入主要由外部栅极偏置电阻决定。

Pack 4 lists common-emitter application, FET models, and comparison, which feed into the calculations in Pack 5. At midband, with gate leakage, body effect, and device capacitances neglected, the MOSFET gate draws virtually zero current. The drain-to-source branch has $g_{m}v_{gs}$ and $r_{o}$ in parallel. For saturation $I_D=(k/2)V_{\mathrm{OV}}^2(1+\lambda V_{DS})$, where $V_{\mathrm{OV}}=V_{GS}-V_{TH}$, the derivatives give $g_m=2I_D/V_{\mathrm{OV}}$ and $r_o=(1/\lambda+V_{DS})/I_D\approx1/(\lambda I_D)$. A BJT draws base current through $r_{\pi}$, while MOSFET input resistance is usually set by gate bias resistors.

#### 四个参数用同一个工作点 · Four Parameters at One Bias Point

**题目 / Problem**　IC＝50 μA、β＝75、VA＝60 V、VCE＝5 V、VT＝25 mV。填出混合 π 模型参数并算本征增益。

Label the model and find the intrinsic gain.

![题图 1 / Figure 1](figures/fig-32.png)

**分步解析 / Worked solution**

第 39 页例题先把 50 μA 换成 $50\times10^{-6}$ A。$g_m=50\times10^{-6}/0.025=0.002$ S。用电流增益换回输入电阻，$r_\pi=\beta_0/g_m=75/0.002=37500$ Ω。由 $V_A+V_{CE}=65$ V 求 $r_o=65/(50\times10^{-6})=1.30$ MΩ。最后相乘求本征增益 $\mu_f=0.002\times1.30\times10^6=2600$，用另一式 $65/0.025$ 可以独立验算。

Convert 50 μA to amperes. Divide by 0.025 V to obtain 2 mS. Divide $\beta_0=75$ by that transconductance to get 37.5 kΩ. Divide $V_A+V_{CE}=65$ V by the bias current to get 1.30 MΩ. Their product gives 2600. The direct ratio $65/0.025$ verifies it.



[↑ 返回目录 · Contents](#toc)

---

<a id="chapter-05"></a>

## 5 单管放大器 · Single Transistor Amplifiers

> **[先修回顾 · Prerequisites](#final-exam)**　本章在第 6 份课件之前，可按需回查。

原课件 / Source PDF · 5_STA_III.pdf · 42 页 / pages

### 5.1 六种组态与端口辨认 · Six configurations and port identification

*课件 PDF 页 / Source PDF pp. 1–12*

组态由输入、输出以及二者共享的器件端子确定。先画中频等效，再沿耦合电容追踪各端口。共端通常对交流接地，也可能经未旁路电阻接到交流地。第 5 页的共射、共源保留 $R_{E}$、$R_{S}$，仍是对应的反相组态。表中的阻抗描述以常用偏置和小信号模型为前提。

Determine a configuration from the input, output, and shared device terminal. Draw the midband equivalent and trace ports through their coupling capacitors. The common terminal is usually AC grounded, or connected to AC ground through an unbypassed resistor. The p. 5 CE and CS drawings retain $R_{E}$ and $R_{S}$ and still use the same inverting configurations. The impedance descriptions assume typical bias and small-signal models.

![六种组态的端口接法（课件第 5 页） / Port connections of the six configurations (slide p. 5)](figures/fig-33.png)

*六种组态的端口接法（课件第 5 页） / Port connections of the six configurations (slide p. 5)*

| 组态 Configuration | 输入及输出 Input and output | 中频特征 Midband response |
| --- | --- | --- |
| 共射 CE | 基极至集电极。 Base to collector. | 反相，常作电压增益级。 Inverting voltage-gain stage. |
| 共源 CS | 栅极至漏极。 Gate to drain. | 反相，栅极取电流很小。 Inverting, with negligible gate current. |
| 共集 CC | 基极至发射极。 Base to emitter. | 同相跟随，输出阻抗低。 Noninverting follower with low output resistance. |
| 共漏 CD | 栅极至源极。 Gate to source. | 同相跟随，栅端输入阻抗高。 Noninverting follower with high gate input resistance. |
| 共基 CB | 发射极至集电极。 Emitter to collector. | 同相，输入阻抗低。 Noninverting with low input resistance. |
| 共栅 CG | 源极至漏极。 Source to drain. | 同相，输入阻抗约 1/$g_{m}$。 Noninverting, input resistance near 1/$g_{m}$. |

#### 六种中频连接从哪里进从哪里出 · Six Midband Connections

**图号提示 · Two sets of letters.** 本页先看讲义绘制的六种标准接法。下一组是课件第 7–12 页的独立识图题。请按端子判断，两个图组的字母只在各自图内有效。

The first set shows the six standard AC connections. The slides label their identification problems independently. Use the terminals to classify each circuit.

![六种单管放大器的交流接线 / AC wiring of the six single-transistor stages](figures/fig-34.png)

图 A、B 保留未旁路的发射极或源极电阻。图 C、D 把输出处的偏置电阻和负载合成 $R_L'$。图 E、F 输入端还有发射极或源极偏置电阻接地，测整级输入阻抗时与器件看入阻抗并联。图中 $v_i$ 在源串联电阻之前，$v_o$ 对交流地。

A and B retain unbypassed degeneration. In C and D, $R_L'$ combines the output bias resistor and external load. In E and F, an emitter or source bias resistor shunts the intrinsic input resistance. The ideal source is measured before $R_I$, and $v_o$ is relative to AC ground.

#### 课件 A–F 识图 · Slide identification exercise A–F

**题目 / Problem**　依次判断 A–F 的放大组态。每图标清输入、输出与交流公共端，说明自举或旁路支路会不会改变判定。

Classify A–F by input, output and common terminal.

![题图 1 / Figure 1](figures/fig-35.png)

![题图 2 / Figure 2](figures/fig-36.png)

![题图 3 / Figure 3](figures/fig-37.png)

**分步解析 / Worked solution**

识图题优先追信号线。先看输入耦合电容后连 B、E、G 还是 S，再从负载逆追输出端。最后用公共端校验。图 C 的自举电容把偏置分压的一个节点跟随到发射极，但输入依然是基极、输出依然是发射极，所以判为共集。

For identification problems, trace the input through its coupling capacitor to the device terminal. Trace the load backward to locate the output. Confirm with the common terminal. The bootstrapped divider in slide circuit C follows the emitter, while the base remains the input and the emitter remains the output.

**核对顺序 · Check your classification.** 标准图 D 是共漏，课件题 D 是 PNP 共基。标准图 F 是共栅，课件题 F 是共漏。

Panel D in the AC summary is CD, while slide D is PNP CB. Summary F is CG, while slide F is CD.

| 练习 · Circuit | 按接线判断 · Trace the Wiring |
| --- | --- |
| A | 源经 C1 进基极，负载经 C2 接集电极，C3 使发射极交流接地，所以是 PNP 共射。 Base input, collector output, AC-grounded emitter. PNP CE. |
| B | 经 C1 进栅、经 C2 从漏极出，源极的偏置电阻被 C3 旁路，所以是共源。 Gate input, drain output, bypassed source. CS. |
| C | 输入接基极，输出来自发射极，集电极直接接电源。分压中点经 C3 自举，仍按共集判断。 Base input, emitter output, collector at the supply. CC with a bootstrapped divider. |
| D | 基极被 C1 接到交流地。输入走 C2 到发射极，输出经 C3 从集电极取出。 C1 grounds the base, C2 feeds the emitter, and C3 couples the collector output. PNP CB. |
| E | 门极接地，沿 C1 看见源极输入，沿 C2 找到漏极输出，所以是共栅。 Grounded gate with source input and drain output. CG. |
| F | 栅极输入，源极输出，漏极接电源。源极电感给直流电流提供回路，读信号仍是共漏。 Gate input, source output, drain at the supply. The source inductor carries DC. CD. |



### 5.2 信号注入与提取 · Signal injection and extraction

*课件 PDF 页 / Source PDF pp. 13–18*

有源区 BJT 的输出电流主要受 $v_{be}=v_{b}-v_{e}$ 控制，输入可加在基极或发射极，输出常在集电极或发射极取。MOSFET 对应 $v_{gs}=v_{g}-v_{s}$，输入为门极或源极，输出常从漏极或源极取得。基极电流远小于集电极电流，理想栅极几乎无导电电流，因此基、栅通常用作控制端。

Forward-active BJT current is controlled mainly by $v_{be}=v_{b}-v_{e}$. Drive the base or emitter and usually take the output from collector or emitter. A MOSFET similarly uses $v_{gs}=v_{g}-v_{s}$, with gate or source drive and drain or source output. The base current is smaller than collector current, and an ideal gate carries negligible conduction current, so base and gate normally serve as control terminals.

#### 课件第 16–17 页反例 · Slide counterexamples on pp. 16–17

**题目 / Problem**　两图电容均视为交流短路，忽略 ro 和寄生电容。分别标出被驱动端和取样端，列节点方程判断是否有信号增益。

Trace both unconventional connections and determine whether a signal can reach the output.

![题图 1 / Figure 1](figures/fig-38.png)

![题图 2 / Figure 2](figures/fig-39.png)

**分步解析 / Worked solution**

![反例 A，输入接漏，输出接源 / Counterexample A, drain drive, PDF p. 16](figures/fig-38.png)

**A 从漏极输入 · Drive the drain.** 先把 C1、C2 当导线，栅极交流接地，$v_{gs}=-v_s$。信号注入漏极。忽略 $r_o$ 和寄生电容，漏端没有把信号传回源极的通道。源节点 KCL 为 $(1/R_1+1/R_3+g_m)v_s=0$，故 $v_o=v_s=0$。考虑有限 $r_o$ 才会出现漏源间的信号传递。

Short the coupling capacitors at midband. The gate is grounded, so the controlled current depends on the source voltage alone. With infinite output resistance the source equation contains no drive term, and the output is zero. A finite output resistance permits feedthrough.

![反例 B，输入接发射极，输出接基极 / Counterexample B, emitter drive, PDF p. 17](figures/fig-39.png)

**B 从基极取出 · Observe the base.** C1 把集电极交流接地，输入经 C2 到发射极，输出经 C3 取自基极。基极对地为 $R_B'=R_B\parallel R_3$，它和 $r_\pi$ 构成分压，所以 $v_o/v_e=R_B'/(r_\pi+R_B')$。即使忽略源内阻，这个比值也小于 1。若把负载接到集电极并将基极交流接地，才回到 5.7 的共基接法。

C1 grounds the collector for AC. The emitter drives the base through the incremental junction resistance. The base load forms a divider, so its voltage is smaller than the emitter drive. Section 5.7 shows how the common-base connection develops voltage gain at the collector.



#### 先问输入能改变哪个控制电压 · Which Voltage Does the Input Control

在正常 CE / CS 中，基极或栅极升高会使 $v_{be}$ 或 $v_{gs}$ 增大。发射极或源极如果也跟着升高，就抵消一部分驱动，这就是退化的由来。在 CB / CG 中，基极或门极固定，输入反而加到 E / S，输入升高让控制电压下降。若从漏极注入，在忽略 $r_o$ 时漏端没有控制 $g_mv_{gs}$ 的路径。这样可以在列式以前判断增益的正负或是否近零。

In CE and CS, a rising base or gate voltage increases the control voltage. A simultaneous rise at the emitter or source subtracts from that drive. This is degeneration. In CB and CG, the base or gate is fixed and the input raises the emitter or source, reducing the control voltage. With $r_o$ omitted, driving the drain alone provides no path to control $g_mv_{gs}$.

### 5.3 共射与退化反馈 · Common emitter and emitter degeneration

*课件 PDF 页 / Source PDF pp. 19–23*

C1、C2 短路，C3 仅旁路 10 kΩ 的 $R_{4}$。故 $R_{E}$=3 kΩ 保留，$R_{B}$=160∥300≈104 kΩ，交流集电极总负载 $R_{L}'$=22∥100≈18.0 kΩ。由 $v_b=i_b r_\pi+(\beta_0+1)i_bR_E$ 得 $R_{iB}$，基极外部见 $R_{\mathrm{in}}=R_{B}\parallel R_{iB}$。输出 $v_{o}\approx -\beta_0\,i_{b}R_{L}'$，乘上输入分压后得到源到输出增益。

Short C1 and C2. C3 bypasses only the 10 kΩ $R_{4}$, leaving $R_{E}$=3 kΩ. Then $R_{B}$=160∥300≈104 kΩ and the collector load is $R_{L}'$=22∥100≈18.0 kΩ. From $v_b=i_b r_\pi+(\beta_0+1)i_bR_E$, obtain $R_{iB}$, and the amplifier input is $R_{\mathrm{in}}=R_{B}\parallel R_{iB}$. The output is $v_{o}\approx -\beta_0\,i_{b}R_{L}'$. Include the divider to get source-to-output gain.

$$
R_{iB}=r_\pi+(\beta_0+1)R_E,\qquad D_{\mathrm{in}}=\frac{R_{\mathrm{in}}}{R_I+R_{\mathrm{in}}}
$$

$$
A_v\approx-\frac{\beta_0R_L^\prime}{R_{iB}}D_{\mathrm{in}},\qquad\frac{v_{be}}{v_i}=\frac{r_\pi}{R_{iB}}D_{\mathrm{in}}
$$

#### 课件 Example 14.1 · Slide Example 14.1

**题目 / Problem**　图 A 的拓扑按例 14.1 改用 1 kΩ 源阻，其他阻值照图。IC＝0.245 mA、VCE＝3.39 V、β＝100、VA＝75 V、VT＝25 mV。中频三只电容短路，求小信号参数、输入输出电阻、源到负载增益，以及基射电压峰值不超过 5 mV 时的最大输入。

Override the illustrated source resistance with 1 kΩ. Determine the model, port resistances, gain and linear input limit.

![题图 1 / Figure 1](figures/hw3.png)

**分步解析 / Worked solution**

$I_{C}$=0.245 mA、$V_{CE}$=3.39 V、$\beta_0$=100、$V_{A}$=75 V、$V_{T}$=25 mV。得到 $g_{m}$=9.80 mS、$r_{\pi}$=10.20 kΩ、$r_{o}$≈320 kΩ、$R_{iB}$≈313 kΩ、$R_{\mathrm{in}}$≈78.3 kΩ。按例题 $R_{I}$=1 kΩ，$D_{\mathrm{in}}$≈0.9874，保留 $\beta_0$+1 得 $A_{v}$≈−5.68（15.1 dB）。课件用 $\beta_0$+1≈$\beta_0$ 的增益近似得 −5.72。第 19 页图若取 $R_{I}$=2 kΩ，则用同一模型算得 −5.61。

The given bias and parameters yield $g_{m}$=9.80 mS, $r_{\pi}$=10.20 kΩ, $r_{o}$≈320 kΩ, $R_{iB}$≈313 kΩ, and $R_{\mathrm{in}}$≈78.3 kΩ. With the example’s $R_{I}$=1 kΩ, $D_{\mathrm{in}}$≈0.9874 and $A_{v}$≈−5.68 (15.1 dB), keeping $\beta_0$+1. The slide’s gain approximation $\beta_0$+1≈$\beta_0$ gives −5.72. Using the p. 19 diagram’s $R_{I}$=2 kΩ gives −5.61 with the former model.

求输出电阻时移除 100 kΩ 负载，源置零并保留 $R_{I}$。令 $R_{\mathrm{th}}=R_{I}\parallel R_{B}$，向集电极看入晶体管的电阻为 $r_o[1+\beta_0 R_E/(R_{\mathrm{th}}+r_\pi+R_E)]+[R_E\parallel(R_{\mathrm{th}}+r_\pi)]$。它远大于 $R_{C}$，故与 22 kΩ 并联后 $R_{\mathrm{out}}$≈21.9 kΩ。

For output resistance, remove the 100 kΩ load, zero the source, and keep $R_{I}$. Let $R_{\mathrm{th}}=R_{I}\parallel R_{B}$. The resistance looking into the collector is $r_o[1+\beta_0 R_E/(R_{\mathrm{th}}+r_\pi+R_E)]+[R_E\parallel(R_{\mathrm{th}}+r_\pi)]$. It is much larger than $R_{C}$, so the parallel combination gives $R_{\mathrm{out}}$≈21.9 kΩ.

用课件 $\lvert v_{be}\rvert$≤5 mV 作局部线性条件，$v_{i,\max}$=5 mV×$R_{iB}$/($r_{\pi}D_{\mathrm{in}}$)≈155 mV（$R_{I}$=1 kΩ）。发射极的电压随基极同向变化并抵消部分输入，使 $v_{be}$ 的变化变小，代价是增益幅值下降。

With the slide criterion $\lvert v_{be}\rvert$≤5 mV, $v_{i,\max}$=5 mV×$R_{iB}$/($r_{\pi}D_{\mathrm{in}}$)≈155 mV at $R_{I}$=1 kΩ. The emitter follows part of the base motion and subtracts it from $v_{be}$, allowing a larger source signal at the cost of reduced gain.

![课件 Example 14.1 原图、交流等效和混合 π / Original, AC, and hybrid-pi circuits for Example 14.1](figures/fig-40.png)



<a id="ce-example"></a>

#### Example 14.1 从偏置算到输出 · Example 14.1 from Bias to Output

**题目 / Problem**　图 A 中改用 1 kΩ 源阻。给 IC＝0.245 mA、β＝100、VT＝25 mV，增益计算忽略 ro。中频输入 10 mV，求输入分压、ib、vbe、vo，并以 5 mV 为 vbe 峰值上限反推允许输入。

Trace a 10 mV signal through the CE stage and find the allowed source amplitude.

![题图 1 / Figure 1](figures/hw3.png)

**分步解析 / Worked solution**

1. **定输入和负载。** 信号源在 $R_I=1$ kΩ 左边，基极是 $v_b$，集电极交流负载为 $22\parallel100=18.03$ kΩ。偏置分压电阻合并为 $R_B=104.35$ kΩ。 Identify the source and base as different nodes. Combine the two bias resistors, and combine the collector resistor with the externally coupled load.
2. **工作点给小信号参数。** 4.3 已算出 $I_C\approx0.245$ mA，$g_m=0.245\,\mathrm{mA}/25\,\mathrm{mV}=9.80$ mS，$r_\pi=100/0.0098=10.204$ kΩ。分析增益按题忽略 $r_o$。 The Q point gives 9.80 mS and 10.204 kΩ. Neglect $r_o$ for this gain calculation.
3. **列基极回路。** 部分旁路只去掉 $R_4=10$ kΩ，保留 $R_E=3$ kΩ。因为发射极电流为 $101i_b$，$v_b=i_b(10.204+101\times3)$ kΩ，于是 $R_{iB}=313.2$ kΩ。 The unbypassed resistor carries $101i_b$. Its voltage drop adds to the drop across $r_\pi$.
4. **先源分压，再算集电极。** $R_{\mathrm{in}}=104.35\parallel313.2=78.27$ kΩ。$v_b/v_i=78.27/(78.27+1)=0.9874$。$i_c=100i_b$ 在 $18.03$ kΩ 上产生反相输出，所以 $v_o/v_i=-100(18.03)(0.9874)/313.2=-5.685$。 The source first divides into the 78.27 kΩ input. The collector current then produces an inverted output on 18.03 kΩ.
5. **检查允许输入。** 例如 $v_i=10$ mV，$v_b=9.87$ mV，$i_b=31.5$ nA，$v_{be}=0.322$ mV，输出约 −56.8 mV。按题用 $|v_{be}|\le5$ mV，得到 $|v_i|_{\max}=5/0.03217\approx155$ mV。这个结果还需要与摆幅限制比较。 For a 10 mV source, the junction sees about 0.322 mV and the output is about −56.8 mV. The stated junction criterion permits about 155 mV at the source. Also check usable output swing.



**题目 / Problem**　图 C、D、E 分别对应三种旁路状态。取源阻 1 kΩ，RB＝104.35 kΩ、RC＝22 kΩ、负载 100 kΩ、发射极电阻 3 kΩ 与 10 kΩ，IC＝0.245 mA、β＝100、VT＝25 mV。忽略 ro。比较输入电阻、增益、使 vbe 峰值不超过 5 mV 的最大输入。

Compare input resistance, gain and linear range for the three bypass cases.

![题图 1 / Figure 1](figures/fig-26.png)

**分步解析 / Worked solution**

**同一个 Q 点下比较 4.2 的 C、D、E 图。** 使用完全相同的器件参数、负载和 1 kΩ 源阻，且 C1、C2 在中频视作短路。 Compare panels C, D, and E from section 4.2 at one bias point, with the same source and load.

| 旁路方式 · Bypass | 发射极 AC 阻值 · Emitter AC resistance | 整级 $R_{\mathrm{in}}$ | $v_o/v_i$ | 仅按 $v_{be}$ 的源峰值限制 · Junction criterion only |
| --- | ---: | ---: | ---: | ---: |
| 完全 Full | 0 | 9.30 kΩ | −159.6 | 5.54 mV |
| 部分 Partial | 3 kΩ | 78.27 kΩ | −5.685 | 155 mV |
| 取消 None | 13 kΩ | 96.72 kΩ | −1.349 | 655 mV |

表中完全旁路的 $-159.6$ 包含源分压。若以基极节点作输入，会得到 $-g_m(18.03\ \mathrm{k\Omega})\approx-176.7$。旁路电容改变交流路径，三种情况的直流发射极电阻仍为 13 kΩ。表内峰值限额来自结电压判据，实际还要检查器件工作区、输出摆幅及近似是否合适。

The fully bypassed value includes the source divider. The base-to-output gain is about −176.7. All three circuits retain 13 kΩ in the DC emitter path. The tabulated input limits come from the junction-voltage test. Also check region, output headroom, and the validity of the approximations.



### 5.4 共源增益与 MOSFET 偏置 · Common source gain and MOSFET bias

*课件 PDF 页 / Source PDF pp. 24–28, 38*

![共源电路的部分源极旁路（课件第 24 页） / Partially bypassed source resistor in the CS circuit (slide p. 24)](figures/fig-41.png)

*共源电路的部分源极旁路（课件第 24 页） / Partially bypassed source resistor in the CS circuit (slide p. 24)*

课件第 24–28 页中 C3 只旁路 10 kΩ，$R_{S}$=2 kΩ 保留。$R_{G}$=1.5 MΩ∥2.2 MΩ≈892 kΩ，$R_{L}'$=22 kΩ∥100 kΩ≈18.0 kΩ。忽略 $r_{o}$ 时 $i_{d}=g_{m}$($v_{g}-i_{d}R_{S}$)，故 $i_{d}/v_{g}=g_{m}$/(1+$g_{m}R_{S}$)。源电阻 $R_{I}$ 还会与 $R_{G}$ 分压。

On pp. 24–28, C3 bypasses only 10 kΩ, leaving $R_{S}$=2 kΩ. $R_{G}$=1.5 MΩ∥2.2 MΩ≈892 kΩ and $R_{L}'$=22 kΩ∥100 kΩ≈18.0 kΩ. With $r_{o}$ neglected, $i_{d}=g_{m}$($v_{g}-i_{d}R_{S}$), so $i_{d}/v_{g}=g_{m}$/(1+$g_{m}R_{S}$). The source resistance $R_{I}$ adds an input divider.

$$
A_v\approx-\frac{g_mR_L^\prime}{1+g_mR_S}\cdot\frac{R_G}{R_G+R_I}
$$

#### 课件 Example 14.3 · Slide Example 14.3

**题目 / Problem**　例 14.3 按图改源阻为 1 kΩ。ID＝0.241 mA、VDS＝3.81 V、k＝0.500 mA/V²、λ＝0.0133 V⁻¹。用带 1/2 的平方律，求 gm、ro、输入输出电阻和中频增益。若栅源交流峰值不超过过驱动电压的 20%，求允许输入。

Use 1 kΩ at the source generator. Find the MOS parameters, port resistances, gain and maximum input.

![题图 1 / Figure 1](figures/fig-41.png)

**分步解析 / Worked solution**

按题面 $I_{D}$=0.241 mA、$V_{DS}$=3.81 V、k=0.500 mA/V²（电流模型系数为 k/2）、λ=0.0133 V⁻¹、$R_{I}$=1 kΩ。$g_{m}$=√[2k$I_{D}$(1+λ$V_{DS}$)]≈0.503 mS，$r_{o}$=(1/λ+$V_{DS}$)/$I_{D}$≈328 kΩ。代入得 $A_{v}$≈−4.52，$R_{\mathrm{in}}$≈892 kΩ。移除外接 100 kΩ 负载后 $R_{\mathrm{out}}\approx R_{D}$∥[$r_{o}$(1+$g_{m}R_{S}$)+$R_{S}$]≈21.3 kΩ。

Using $I_{D}$=0.241 mA, $V_{DS}$=3.81 V, k=0.500 mA/V² with k/2 in the current law, λ=0.0133 V⁻¹, and $R_{I}$=1 kΩ gives $g_{m}$≈0.503 mS and $r_{o}$≈328 kΩ. Substitution gives $A_{v}$≈−4.52 and $R_{\mathrm{in}}$≈892 kΩ. Removing the 100 kΩ load gives $R_{\mathrm{out}}\approx R_{D}$∥[$r_{o}$(1+$g_{m}R_{S}$)+$R_{S}$]≈21.3 kΩ.

取题解的小信号判据 $\lvert v_{gs}\rvert$≤0.2$V_{\mathrm{OV}}$。若按课件用 $V_{\mathrm{OV}}$≈√(2$I_{D}$/k)=0.982 V，部分旁路有 $\lvert v_i\rvert_{\max}$≈0.395 V。若在跨导及过驱动电压中一致保留 λ，则 $V_{\mathrm{OV}}$=2$I_{D}/g_{m}$≈0.958 V，则约 0.385 V。把 C3 直接跨接源极到地后，$R_{S}$ 的交流值为零，$A_{v}$≈−9.06，$R_{\mathrm{out}}$≈20.6 kΩ。同一套含 λ 参数下 $\lvert v_i\rvert_{\max}$≈0.192 V。课件第 28 页显示的 0.186 V 与该页写出的 0.2×0.982 V 不符，该乘积约 0.196 V。问题区的 3.81 V 与解答数据区的 3.64 V 也不同，上述计算采用 3.81 V。

Use the slide criterion $\lvert v_{gs}\rvert$≤0.2$V_{\mathrm{OV}}$. Using the slide approximation $V_{\mathrm{OV}}$≈√(2$I_{D}$/k)=0.982 V gives about 0.395 V at the source with partial bypass. Keeping λ consistently in transconductance and overdrive gives $V_{\mathrm{OV}}$=2$I_{D}/g_{m}$≈0.958 V and about 0.385 V. Fully bypassing the source gives $A_{v}$≈−9.06 and $R_{\mathrm{out}}$≈20.6 kΩ. With λ retained the source limit is about 0.192 V. The p. 28 printed 0.186 V differs from 0.2×0.982 V≈0.196 V. The data summary also lists 3.64 V. These calculations use the problem’s 3.81 V.

第 24 页图的 $R_{I}$ 为 2 kΩ，算例用 1 kΩ。$R_{G}$≈892 kΩ 时，二者使栅极分压分别约为 0.9978 和 0.9989，因此算出的电压增益相差很小。

The p. 24 diagram uses 2 kΩ for $R_{I}$, while the worked example uses 1 kΩ. With $R_{G}$≈892 kΩ, this changes the gate-divider factor from about 0.9989 to 0.9978, so the calculated voltage gain changes only slightly.



#### 课件第 38 页 Q 点 · Bias problem on slide p. 38

**题目 / Problem**　图示 12 V，栅极上、下分压为 2.2、1.5 MΩ，RD＝22 kΩ，源极串联 2 和 10 kΩ。VTH＝1 V，k＝0.5 mA/V²，忽略 λ。求 VG、VGS、ID、VDS，说明哪个根有效并核对饱和区。

Solve the DC bias, reject the nonphysical root and check saturation.

![题图 1 / Figure 1](figures/fig-41.png)

**分步解析 / Worked solution**

直流中 C3 开路，源电流经过 2 kΩ+10 kΩ。$V_{G}$=12×1.5/(2.2+1.5)=4.865 V。令 x=$V_{GS}-V_{TH}$，按图给 k=5×10⁻⁴ A/V²、$V_{TH}$=1 V 且忽略 λ，则 $I_{D}$=(k/2)x²，x=3.865−12000$I_{D}$。联立得 3x²+x−3.865=0，取 x≈0.981 V 的物理解。$I_{D}$≈0.240 mA，$V_{DS}$=12−$I_{D}$(22 kΩ+12 kΩ)≈3.83 V，满足 $V_{DS}$≥x。

At DC, C3 is open, so the source current passes through 2 kΩ+10 kΩ. $V_{G}$=12×1.5/(2.2+1.5)=4.865 V. Let x=$V_{GS}-V_{TH}$ and use k=5×10⁻⁴ A/V² and $V_{TH}$=1 V, ignoring λ. Then $I_{D}$=(k/2)x² and x=3.865−12000$I_{D}$. The equation 3x²+x−3.865=0 gives the physical root x≈0.981 V. Thus $I_{D}$≈0.240 mA and $V_{DS}$≈3.83 V. The saturation check $V_{DS}$≥x holds.

**为什么舍去另一个根 · Choosing the physical root.** 上式解得 $x=(-1\pm\sqrt{1+12(3.865)})/6$，另一根约 −1.314 V。它会给出 $V_{GS}=x+1\approx-0.314$ V，低于 1 V 的阈值。平方会掩盖过驱动电压的符号，因此还要检查 $x>0$。选正根后，$V_S=0.24036\times12=2.884$ V，$V_D=12-0.24036\times22=6.712$ V，二者相减得到 3.828 V。

The negative root would put the gate below threshold. Squaring hides that sign, so test the assumed region explicitly. Using the positive root gives 2.884 V at the source and 6.712 V at the drain, confirming 3.828 V across the device.

![共源电路及混合模型 / Original and small-signal CS circuits](figures/fig-42.png)

![共源无旁路、部分与完全旁路 / No, partial, and full source bypass](figures/fig-43.png)



<a id="cs-example"></a>

#### Example 14.3 共源退化逐步代入 · Example 14.3 with Source Degeneration

**题目 / Problem**　第一图源内阻改为 1 kΩ，ID＝0.241 mA、VDS＝3.81 V、k＝0.5 mA/V²、λ＝0.0133 V⁻¹。比较不旁路、旁路 10 kΩ、完全旁路时的增益和输入上限。交流栅源电压峰值限为过驱动的 20%。

Compute all three loaded gains and permissible inputs at the given operating point.

![题图 1 / Figure 1](figures/fig-41.png)

![题图 2 / Figure 2](figures/fig-43.png)

**分步解析 / Worked solution**

1. **从直流工作点取参数。** 采用题面的 $I_D=0.241$ mA、$V_{DS}=3.81$ V，平方律加沟道长度调制给出 $g_m=0.503$ mS。用 $V_{\mathrm{OV}}=2I_D/g_m$ 得 0.958 V。另用 $r_o=(1/\lambda+V_{DS})/I_D$ 得约 328 kΩ。 Use the stated bias and retain channel-length modulation for the parameter calculations. This gives about 0.503 mS, 0.958 V of overdrive, and 328 kΩ of $r_o$.
2. **先求栅极分压。** $R_G=1.5\,\mathrm{M\Omega}\parallel2.2\,\mathrm{M\Omega}=892$ kΩ，课本算例 $R_I=1$ kΩ，故 $v_g/v_i=0.9989$。忽略栅电流后，栅极输入电阻来自偏置网络。 The MOS gate draws negligible current, so the bias network sets the amplifier input resistance.
3. **列源极反馈式。** 取低频小信号模型且求增益时忽略 $r_o$。源极增量 $v_s=i_dR_S$，所以 $i_d=g_m(v_g-i_dR_S)$。解得 $i_d/v_g=g_m/(1+g_mR_S)$。把课件部分旁路剩下的 $R_S=2$ kΩ 代入，分母为 $1+0.503\times2=2.006$。 Express the source voltage in terms of drain current, substitute it into the controlled-source equation, and solve for the effective transconductance.
4. **乘漏极负载和输入分压。** $v_o=-i_d(22\parallel100)\ \mathrm{k\Omega}$，所以 $v_o/v_i=-0.503(18.03)(0.9989)/2.006=-4.52$。 Check the direction: more current through the drain load lowers the drain voltage.

| 旁路方式 · Bypass | $R_{S,\mathrm{AC}}$ | $1+g_mR_{S,\mathrm{AC}}$ | $v_o/v_i$ | 仅按 $v_{gs}$ 的源峰值限制 · Junction criterion only |
| --- | ---: | ---: | ---: | ---: |
| 完全 Full | 0 | 1.000 | −9.06 | 0.192 V |
| 部分 Partial | 2 kΩ | 2.006 | −4.52 | 0.385 V |
| 取消 None | 12 kΩ | 7.036 | −1.29 | 1.35 V |

小信号列沿用 $|v_{gs}|\le0.2V_{\mathrm{OV}}$，除以 $v_{gs}/v_i=0.9989/(1+g_mR_{S,\mathrm{AC}})$。全表的源极直流电阻均为 $2+10=12$ kΩ。有限旁路时把 $R_{S,\mathrm{AC}}$ 换为 $2\ \mathrm{k\Omega}+[10\ \mathrm{k\Omega}\parallel 1/(j\omega C_3)]$，就能看出低频为何从较高增益逐步降向较低增益。接近截止或离开饱和区时，这个增量模型的适用条件也会改变。

The input limits use $|v_{gs}|\le0.2V_{\mathrm{OV}}$ and divide by the junction-to-source ratio $0.9989/(1+g_mR_{S,\mathrm{AC}})$. The DC source resistance is 12 kΩ in every case. For finite C3, use the complex impedance across the lower 10 kΩ resistor. As frequency decreases the bypass weakens and the gain falls. The incremental model also requires the MOSFET to remain in saturation.



### 5.5 耦合和旁路电容的选值 · Coupling and bypass capacitor sizing

*课件 PDF 页 / Source PDF pp. 29–31*

在目标频率 1 kHz，希望容抗显著小于电容两端所见电阻 $R_{\mathrm{seen}}$。求 $R_{\mathrm{seen}}$ 时独立源置零、保留受控源，其余耦合和旁路电容当作短路。先算 $C_{\mathrm{min}}$=1/(2πf$R_{\mathrm{seen}}$)，本课件设计例采用约十倍的电容作为中频近似的余量。输入、输出耦合电容看到两侧对地电阻之和，旁路电容看到它所跨电阻与另一条对地通路的并联值。

At 1 kHz, aim for capacitive reactance well below the resistance $R_{\mathrm{seen}}$ across the capacitor. To obtain it, zero independent sources, keep dependent sources, and short the other coupling and bypass capacitors. Compute $C_{\mathrm{min}}$=1/(2πf$R_{\mathrm{seen}}$). The design example selects roughly ten times that value. Series input and output capacitors see the sum of the two grounded side resistances, while a bypass capacitor sees the parallel of the bypassed resistor and the alternative return path.

#### 课件 Design Example 14.7 · Slide Design Example 14.7

**题目 / Problem**　两图均取源阻 2 kΩ、负载 100 kΩ、目标频率 1 kHz。共射级 Rin＝77.9 kΩ、Rout＝21.9 kΩ、gm＝9.80 mS。共源级相应为 892 kΩ、约 21 kΩ、0.491 mS。计算各图三个电容的单项截止值，再按约十倍余量选择元件。

Size both coupling capacitors and the bypass capacitor in each stage. Include the design margin.

![题图 1 / Figure 1](figures/hw3.png)

![题图 2 / Figure 2](figures/fig-41.png)

**分步解析 / Worked solution**

| 电容 Capacitor | 共射 CE 计算与取值 | 共源 CS 计算与取值 |
| --- | --- | --- |
| C1 输入 Input | $R_{I}+R_{\mathrm{in}}$≈79.9 kΩ，1.99 nF → 20 nF | 2 kΩ+892 kΩ，178 pF → 1.8 nF |
| C2 输出 Output | $R_{\mathrm{out}}$+100 kΩ≈121.9 kΩ，1.31 nF → 15 nF | $R_{\mathrm{out}}$+100 kΩ≈121 kΩ，约 1.31 nF → 15 nF |
| C3 旁路 Bypass | 10 kΩ∥(3 kΩ+1/$g_{m}$)，67.2 nF → 0.68 μF | 10 kΩ∥(2 kΩ+1/$g_{m}$)，55.3 nF → 0.56 μF |

C3 的 BJT 公式采用发射极看入电阻约为 1/$g_{m}$。若要保留基极驱动阻抗和有限 $\beta_0$，则改用 ($r_{\pi}+R_{\mathrm{th}}$)/($\beta_0$+1) 并加上未旁路的 $R_{E}$。表中共源旁路用该设计例的 $g_{m}$≈0.491 mS。

For BJT C3 the slide approximates the resistance looking into the emitter by 1/$g_{m}$. To retain the base-drive resistance and finite $\beta_0$, use ($r_{\pi}+R_{\mathrm{th}}$)/($\beta_0$+1), in series with unbypassed $R_{E}$. The CS bypass entry uses $g_{m}$≈0.491 mS for this design example.



#### 设计电容时先看电容的两个端点 · Identify Both Capacitor Terminals

**题目 / Problem**　按图 A，RI＝2 kΩ、Rin＝77.9 kΩ、Rout＝21.9 kΩ、gm＝9.80 mS。分别求三只电容两端所见电阻和单独 1 kHz 截止时的电容。

Find each resistance and its individual 1 kHz capacitor.

![题图 1 / Figure 1](figures/hw3.png)

**分步解析 / Worked solution**

以 Example 14.7 的共射输入 C1 为例。取出 C1，关闭独立信号源后，左端经 $R_I=2$ kΩ 对地，右端经 $R_{\mathrm{in}}\approx77.9$ kΩ 对地，因此从 C1 一端走向另一端的总等效为 $79.9$ kΩ。在 1 kHz 希望容抗不超过它的约十分之一，所以
$C_1\gtrsim10/(2\pi\,1000\,79900)\approx19.9$ nF，选 20 nF。只用 $R_I$ 或只用右半边，都遗漏了看入电阻的一侧。

Remove C1 and zero the independent source. Its left terminal returns to ground through 2 kΩ and its right terminal through about 77.9 kΩ. The resistance between the terminals is 79.9 kΩ. Requiring the reactance to be about one tenth of this resistance at 1 kHz gives roughly 19.9 nF, so 20 nF is a suitable nominal value.

C3 一端接地，另一端有两条回路：经 $R_4$ 直接到地，或向上经 $R_E$ 再进入晶体管发射极回到交流地。这两条路从相同节点出发且结束于同一地，所以求并联。若基极驱动电阻很小，则向晶体管看入约 $1/g_m$。用 $R_4=10$ kΩ、$R_E=3$ kΩ、$g_m=9.80$ mS，得 $R_{\mathrm{seen}}\approx2.37$ kΩ，十倍规则选约 0.67 μF，接近课件的 0.68 μF。

C3 has a ground terminal and two return paths from its other terminal. One is $R_4$. The other passes through the retained $R_E$ and into the emitter. Those paths are in parallel. With strong base drive the intrinsic emitter path is about $1/g_m$, giving about 2.37 kΩ seen by the capacitor. The tenfold rule then gives about 0.67 μF.



#### 一个耦合电容的频率变化 · Frequency Response of One Coupling Capacitor

**题目 / Problem**　图 B 从左端输入，取右侧电阻电压为输出。给定两端电阻和串联电容 C，写出传递函数、中频分压与 −3 dB 条件。

Derive the transfer function, midband gain and corner condition for B.

![题图 1 / Figure 1](figures/fig-54.png)

**分步解析 / Worked solution**

看题图 B，从左端向右端送信号。若只保留一只耦合电容 $C$ 的频率效应，输出在右侧电阻上，则 $H(j\omega)=R_{\mathrm{right}}/(R_{\mathrm{left}}+R_{\mathrm{right}}+1/(j\omega C))$。中频幅值为 $R_{\mathrm{right}}/(R_{\mathrm{left}}+R_{\mathrm{right}})$。当 $|Z_C|=R_{\mathrm{left}}+R_{\mathrm{right}}$，幅值变为中频的 $1/\sqrt2$，得到一个 −3 dB 点。多只电容同时保留时，电路一般需要用完整传递函数或仿真扫频求真实折点。

In panel B of the later loading and coupling figure, measure the right-hand resistor's voltage with the source to the left. Keeping one coupling capacitor yields the transfer shown. The reactance equals the total series resistance at the point where the magnitude falls to $1/\sqrt2$ of midband. With several finite capacitors, use the full transfer function or an AC sweep to find the actual corner.



### 5.6 两种跟随器 · Emitter and source followers

*课件 PDF 页 / Source PDF pp. 32–33, 39–40*

![第 32 页共集电路 / Common collector on p. 32](figures/fig-44.png)

![第 33 页共漏电路 / Common drain on p. 33](figures/fig-45.png)

**题目 / Problem**　图一基极分压 300 kΩ 和 160 kΩ，发射极 13 kΩ。图二栅极分压 2.2 MΩ 和 1.5 MΩ，源极 12 kΩ。两图均接 100 kΩ 负载。画中频等效图，求分压网络的等效电阻和输出端并联负载。

Identify each follower and combine the bias and load resistances in midband.

![题图 1 / Figure 1](figures/fig-44.png)

![题图 2 / Figure 2](figures/fig-45.png)

**分步解析 / Worked solution**

**读图 · Trace the two followers.** 两图的 C2 都把上端接到交流地，C3 把负载接到下端。直流时 C2、C3 都开路。交流时 $R_6$ 与 $R_3$ 的两端分别接同一节点和地，所以要求并联。

For both followers, C2 holds the upper terminal at AC ground and C3 couples the load to the lower terminal. Both capacitors open at DC. At midband the bias resistor and the load share both endpoints.

共集电路中集电极由 C2 或直接由理想电源交流接地，基极输入、发射极输出。$R_{B}$≈104 kΩ，输出节点对地 $R_{L}'$=13 kΩ∥100 kΩ≈11.5 kΩ。共漏对应漏极交流接地、栅入源出，$R_{G}$≈892 kΩ，$R_{L}'$=12 kΩ∥100 kΩ≈10.7 kΩ。静态下 $V_{E}\approx V_{B}$−0.7 V，交流增量 $v_{e}$ 随 $v_{b}$ 同向变化。源跟随器同理，以 $V_{GS}$ 设置电平移位。

In the CC circuit, the collector is AC grounded through C2 or the ideal supply. Drive the base and take output at the emitter. $R_{B}$≈104 kΩ and the emitter load is $R_{L}'$=13 kΩ∥100 kΩ≈11.5 kΩ. CD grounds the drain for AC and uses gate input with source output; $R_{G}$≈892 kΩ and $R_{L}'$=12 kΩ∥100 kΩ≈10.7 kΩ. The DC emitter voltage is roughly $V_{B}$−0.7 V, while its increment follows $v_{b}$. The source follower similarly shifts DC level by $V_{GS}$.



$$
A_{CC,b}=\frac{(\beta_0+1)R_L^\prime}{r_\pi+(\beta_0+1)R_L^\prime}
$$

$$
A_{CD,g}\approx\frac{g_mR_L^\prime}{1+g_mR_L^\prime}
$$

这两个端口增益均为正且小于 1。求无负载输出电阻时，应移除外接负载，置零信号电压并保留基极或门极的源阻。共集近似得 $R_{E}$∥[($r_{\pi}+R_{\mathrm{th}}$)/($\beta_0$+1)]。忽略体效应与 $r_{o}$ 时，共漏约为 $R_{S}$∥(1/$g_{m}$)。

Both terminal gains are positive and below unity. For unloaded output resistance, remove the external load, zero the signal source, and keep its source resistance. The CC result is approximately $R_{E}$∥[($r_{\pi}+R_{\mathrm{th}}$)/($\beta_0$+1)]. For CD without body effect or $r_{o}$, use $R_{S}$∥(1/$g_{m}$).

#### 课件第 40 页共集计算 · CC problem on slide p. 40

**题目 / Problem**　中频 IC＝0.248 mA，β＝100，VT＝25 mV，忽略 ro。源阻 2 kΩ，发射极电阻 13 kΩ，负载 100 kΩ，基极分压为 300、160 kΩ。求 gm、rπ、输入电阻和源到输出增益。

Find the small-signal parameters, input resistance and overall follower gain.

![题图 1 / Figure 1](figures/fig-44.png)

**分步解析 / Worked solution**

$I_{C}$=0.248 mA、$\beta_0$=100、$V_{T}$=25 mV，则 $g_{m}$=9.92 mS、$r_{\pi}$=10.08 kΩ。$R_{iB}=r_{\pi}$+101$R_{L}'$≈1.172 MΩ，$R_{\mathrm{in}}=R_{B}\parallel R_{iB}$≈95.8 kΩ。端口增益约 0.9914，乘 $R_{\mathrm{in}}$/($R_{\mathrm{in}}$+2 kΩ)=0.9796，得到 $v_{o}/v_{i}$≈+0.971。

$I_{C}$=0.248 mA, $\beta_0$=100, and $V_{T}$=25 mV give $g_{m}$=9.92 mS and $r_{\pi}$=10.08 kΩ. $R_{iB}=r_{\pi}$+101$R_{L}'$≈1.172 MΩ, and $R_{\mathrm{in}}=R_{B}\parallel R_{iB}$≈95.8 kΩ. The terminal gain is about 0.9914. Multiplying by $R_{\mathrm{in}}$/($R_{\mathrm{in}}$+2 kΩ)=0.9796 gives $v_{o}/v_{i}$≈+0.971.

![第 40 页共集题接线 / Common-collector problem on PDF p. 40](figures/fig-46.png)



#### 共集增益的逐步计算 · Follower gain

**题目 / Problem**　共集级 IC＝0.248 mA、β＝100、VT＝25 mV。图中电容视作短路，忽略 ro。分别求发射极负载、基极看入电阻、端口增益和包含 2 kΩ 源阻的增益。

Separate the terminal gain from the source-to-load gain.

![题图 1 / Figure 1](figures/fig-44.png)

**分步解析 / Worked solution**

1. C1 接入基极，输出电容把 100 kΩ 接到发射极。集电极接电源，所以是交流公共端。发射极的 $R_L'=13\parallel100=11.504$ kΩ。 Trace the input to the base and output to the emitter. The ideal supply grounds the collector for signal analysis.
2. $g_m=0.248\ \mathrm{mA}/0.025\ \mathrm V=9.92$ mS，$r_\pi=100/g_m=10.08$ kΩ。由于 $i_e=101i_b$，有 $R_{iB}=10.08+101(11.504)\approx1172$ kΩ。 The emitter branch appears 101 times larger when viewed from the base.
3. $v_b=i_b r_\pi+101i_bR_L'$，$v_o=101i_bR_L'$，故 $v_o/v_b=1161.9/(10.08+1161.9)\approx0.9914$。 Divide the emitter voltage by the complete base voltage to get the follower's terminal gain.
4. 信号经过 $R_I=2$ kΩ。整级输入 $R_{\mathrm{in}}=104.35\parallel1172=95.8$ kΩ，因此 $v_b/v_i=0.9796$。总增益 $0.9914(0.9796)=0.971$。 The source divider reduces the terminal gain to 0.971.



**题目 / Problem**　共漏级源极电阻 12 kΩ，负载 100 kΩ，gm＝0.503 mS，忽略体效应与 ro。求栅极至输出的电压增益，判断相位。

Find the gate-to-output gain and polarity of the source follower.

![题图 1 / Figure 1](figures/fig-45.png)

**分步解析 / Worked solution**

**共漏变化例题 · Source follower variant.** 取题图的共漏接线，对应 5.1 标准图 D，交流源极负载为 $12\parallel100=10.71$ kΩ，假设 $g_m=0.503$ mS，忽略体效应和 $r_o$。因为 $v_o=g_m(v_g-v_o)R_L'$，所以 $v_o/v_g=5.39/(1+5.39)=0.843$。有 2 kΩ 源阻、892 kΩ 栅极偏置时，再乘 0.9978 得 0.842。若把外接负载移除，$R_L'$ 变为 12 kΩ，端口增益约 0.858，说明跟随器受带载条件影响。

For the source follower on p. 33 (section 5.1, AC summary D), assume $g_m=0.503$ mS and neglect body effect and $r_o$. The source load is 10.71 kΩ. Equating source voltage to controlled current times load gives a terminal gain of 0.843, or about 0.842 after source division. Removing the external load raises the terminal gain to about 0.858.



**输出电阻的操作 · Output resistance test.** 用共集题作例，先拿掉外部 100 kΩ，保留内部 13 kΩ，然后把理想信号源置零，2 kΩ 的串联电阻留下。从发射极加一个测试电压。基极向地看见 $R_{\mathrm{th}}=2\parallel104.35\approx1.96$ kΩ，因此晶体管支路呈 $(r_\pi+R_{\mathrm{th}})/101\approx119.2$ Ω。与 13 kΩ 并联后，整级输出电阻约 **118 Ω**，这说明该级能比高输出电阻的共射级更好地驱动低阻负载。

For an output-resistance test, remove the external 100 kΩ load, keep the internal 13 kΩ bias resistor, and zero the ideal input source while retaining its 2 kΩ resistance. Apply a test voltage at the emitter. The transistor path looks like $(r_\pi+R_{\mathrm{th}})/101\approx119.2$ Ω. The parallel combination with 13 kΩ gives about 118 Ω at the output.

### 5.7 共基共栅与组态选择 · Common base and gate and configuration choice

*课件 PDF 页 / Source PDF pp. 34–37, 41–42*

![第 34 页共基电路 / Common base on p. 34](figures/fig-47.png)

![第 35 页共栅电路 / Common gate on p. 35](figures/fig-48.png)

**辨认变化 · What moved?** 和 5.6 对照，C3 现在把控制端交流接地。输入信号源移到右下方，输出从右上端取。先沿着 C1 找到输入端，再从 $R_3$ 反向穿过 C2 找到输出端。

Compared with the followers, C3 now grounds the control terminal. Trace C1 from the source at lower right. Follow the load backward through C2 to identify the output at the top.

CB 用 C3 令基极交流接地、发射极进、集电极出。CG 对应 C3 接地门极、源极进、漏极出。两图输出等效负载均为 22 kΩ∥100 kΩ≈18.0 kΩ，输入端偏置电阻分别为 13 kΩ、12 kΩ。忽略 $r_{o}$ 及体效应，CB 向发射极看入 $R_{iE}=r_{\pi}$/($\beta_0$+1)，CG 向源极看入约 1/$g_{m}$。

CB grounds the base through C3, takes input at the emitter, and takes output at the collector. CG grounds the gate, takes input at the source, and takes output at the drain. Both output nodes see 22 kΩ∥100 kΩ≈18.0 kΩ. The input bias resistors are 13 kΩ and 12 kΩ. Neglecting $r_{o}$ and body effect, the intrinsic input resistances are $r_{\pi}$/($\beta_0$+1) for CB and about 1/$g_{m}$ for CG.

CB 输入发射极电压上升时 $v_{be}$ 下降，集电极电流下降，$R_{C}$ 上的压降变小，集电极电压反而上升。CG 的方向相同。端口增益约 +$g_{m}R_{L}'$，但低输入阻抗可能让源分压很大。相对地，CE、CS 的输入上升令电流增加、输出下降。CC、CD 在输出端获得接近 1 的电压传输，适合缓冲与驱动。

Raising the emitter signal in CB reduces $v_{be}$ and collector current. The drop across $R_{C}$ decreases and the collector voltage rises. CG works similarly. Terminal gain is approximately +$g_{m}R_{L}'$, although low input resistance can cause severe source-divider loss. In CE or CS a rising input increases current and lowers output voltage. CC and CD provide nearly unity gain and suit buffering and load drive.

#### 课件第 42 页共基计算 · CB problem on slide p. 42

**题目 / Problem**　IC＝0.245 mA，β＝100，VT＝25 mV，忽略 ro。发射极偏置 13 kΩ，源阻 2 kΩ，集电极 22 kΩ，负载 100 kΩ。求输入电阻、发射极至输出增益与总增益。

Find the CB input resistance and both voltage gains.

![题图 1 / Figure 1](figures/fig-47.png)

**分步解析 / Worked solution**

$g_{m}$=0.245 mA/25 mV=9.80 mS，$r_{\pi}$=100/$g_{m}$≈10.20 kΩ，$R_{iE}$≈101 Ω。含 13 kΩ 偏置时 $R_{\mathrm{in}}$≈100 Ω。端口增益约 9.80 mS×18.03 kΩ=176.7，乘输入分压 100.25/(2000+100.25)≈0.0477，得到 $A_{v}$≈+8.44，约 18.5 dB。

$g_{m}$=0.245 mA/25 mV=9.80 mS, $r_{\pi}$=100/$g_{m}$≈10.20 kΩ, and $R_{iE}$≈101 Ω. Including the 13 kΩ bias branch makes $R_{\mathrm{in}}$≈100 Ω. Terminal gain is about 176.7. Multiply by the divider 100.25/(2000+100.25)≈0.0477 to obtain $A_{v}$≈+8.44, or about 18.5 dB.

![第 42 页共基题接线 / Common-base problem on PDF p. 42](figures/fig-49.png)



#### 端口增益和总增益 · Terminal and overall gains

**题目 / Problem**　共基级 IC＝0.245 mA、β＝100、VT＝25 mV，忽略 ro。电阻按图，求发射极输入增益及包含 2 kΩ 源阻的增益。用两个反相解释极性，再把源阻改为 100 Ω 重算。

Compare the two voltage reference points and explain the sign.

![题图 1 / Figure 1](figures/fig-47.png)

**分步解析 / Worked solution**

1. 基极的旁路把 $v_b$ 固定在交流地，故 $v_{be}=-v_e$。$i_c=-g_mv_e$，流经集电极负载导致 $v_o=-i_cR_L'=+g_mR_L'v_e$。 Grounding the base makes $v_{be}=-v_e$. The two sign reversals give a positive emitter-to-output gain.
2. 从发射极向管内送入一个 $v_e$，$r_\pi$ 和受控源使所需电流为 $(1/r_\pi+g_m)v_e$。代入 $g_m=9.80$ mS，$r_\pi=10.20$ kΩ，得 $R_{iE}=101$ Ω。 The applied emitter voltage drives both the intrinsic input resistor and the controlled-source contribution, giving about 101 Ω.
3. 偏置 13 kΩ 并入后 $R_{\mathrm{in}}\approx100.3$ Ω，2 kΩ 源阻令 $v_e/v_i\approx0.0477$。集电极 $R_L'=18.03$ kΩ，$v_o/v_e=176.7$；相乘得 **+8.44**。 The source divider passes only 4.77% to the emitter, yielding 8.44 from source to load.
4. 保持相同工作点和负载，将信号源改成 100 Ω 内阻，分压变为 $100.3/(100+100.3)\approx0.501$，源到输出变成约 +88.5。改源阻影响实际驱动，器件的端口增益仍约 +176.7。 A 100 Ω source passes roughly half its voltage to the emitter, raising the overall gain to about +88.5. The port gain itself stays about +176.7.



**题目 / Problem**　门极交流接地，源极偏置电阻 12 kΩ，漏极等效负载 18.03 kΩ，源内阻 2 kΩ，gm＝0.503 mS。忽略体效应和 ro。求源极看入电阻、输入分压和总增益。

Find the common-gate input resistance, attenuation and total voltage gain.

![题图 1 / Figure 1](figures/fig-48.png)

**分步解析 / Worked solution**

**共栅对照 · Common-gate counterpart.** 取本题共栅电路（5.1 标准图 F）的 $R_S=12$ kΩ、$R_L'=18.03$ kΩ、$R_I=2$ kΩ，并作补充假设 $g_m=0.503$ mS。门极接交流地，$v_{gs}=-v_s$，所以 $v_o/v_s=+g_mR_L'\approx9.07$。$R_{\mathrm{in}}\approx12\ \mathrm{k\Omega}\parallel(1/g_m)=1.71$ kΩ，源分压约 0.461，结果约 **+4.18**。本算例忽略体效应和 $r_o$。 The gate is grounded for AC, yielding positive source-terminal gain 9.07. The input resistance of about 1.71 kΩ produces a 0.461 divider with the 2 kΩ source. The overall gain is about +4.18 under the stated model.



[↑ 返回目录 · Contents](#toc)

---

<a id="hw3"></a>
### 作业重点 3　共射放大器的三只电容【必看】 · Homework 3 — CE capacitor sizing

**English**　For the common-emitter amplifier shown in Fig. A, determine the minimum values of the coupling capacitors $C_1$ and $C_2$ with a high-pass cutoff at 1 kHz. To simplify the calculations, the following small-signal resistances have already been obtained: $R_{in}=77.9\,\mathrm{k\Omega}$, $R_{out}=21.9\,\mathrm{k\Omega}$ and $g_m=9.80\,\mathrm{mS}$. Use the reduced AC circuits shown in Figures B and C to compute $C_1$ and $C_3$.

**中文**　图 A 是共射放大器，高通截止频率为 1 kHz。求耦合电容 $C_1$ 和 $C_2$ 的最小值。已算得输入电阻 77.9 kΩ、输出电阻 21.9 kΩ、跨导 9.80 mS。利用图 B 和图 C 的交流简化电路计算 $C_1$ 和 $C_3$。

![作业 3 图 A 完整电路、B 输入回路、C 旁路回路 / Full circuit and two AC models](figures/hw3.png)

> **注意原题编号。** 开头指定 1、2，末句指定 1、3。图 A 的 $C_2$ 串在输出路径，$C_3$ 并在 $R_4$ 两端。这里三只都求，分别注明功能。  
> The first sentence asks for the two coupling capacitors. The final sentence also calls for the emitter bypass capacitor.

**分步解析 / Worked solution**

**先说明假设 / State the design criterion**

按第 5.5 节的单只电容选值法，让每只电容单独形成的极点不高于 1 kHz。求某一只时，将独立电压源短路，保留内阻，其他两只电容视作交流短路。移去待求电容，从它的两个焊点向电路看进去。由 $|X_C|=R_{\rm seen}$ 得

$$
C_{\min}=\frac{1}{2\pi f R_{\rm seen}},\qquad
C_{\min}[\mathrm{nF}]=\frac{159.155}{R_{\rm seen}[\mathrm{k\Omega}]}\quad(f=1\,\mathrm{kHz}).
$$

**English**　Treat each capacitor separately with the other two shorted. Find the resistance between its terminals with the source set to zero. The equality gives the individual 1 kHz threshold.

**① 图 B，输入耦合 / Input coupling**

左极板通过 $R_I=2\,\mathrm{k\Omega}$ 到地，右极板通过已经算好的 $R_{in}$ 到地。测试电流从左极板经地走到右极板，要走过两段，所以相加。$R_{in}$ 已包含基极偏置网络，不能再并一次 104 kΩ。

$$
R_{C1}=2+77.9=79.9\,\mathrm{k\Omega},\qquad C_{1,\min}=159.155/79.9=\boxed{1.992\,\mathrm{nF}}.
$$

**English**　The input capacitor sees a path through the source resistance and the amplifier input resistance in series. The given input resistance already includes the bias network.

**② 图 A，输出耦合 / Output coupling**

移去 $C_2$，左端看入放大器得 21.9 kΩ，右端看入负载 $R_3$ 得 100 kΩ。两极板之间仍需经地走完这两段。若计算中频增益，$C_2$ 才近似短路，两电阻此时并联。

$$
R_{C2}=21.9+100=121.9\,\mathrm{k\Omega},\qquad C_{2,\min}=159.155/121.9=\boxed{1.306\,\mathrm{nF}}.
$$

**English**　With the output capacitor removed, add the amplifier output resistance and the load. Their parallel combination applies when the coupling capacitor acts as a short.

**③ 图 C，发射极旁路 / Emitter bypass**

下极板已接地。上极板有两条返回地的路径，一条经 $R_4=10$ kΩ，另一条经未旁路的 $R_E=3$ kΩ 再进入发射极。按图 C 近似，发射极看入电阻为 $1/g_m=1/0.00980=102.04\,\Omega$。先串联后并联。

$$
R_{C3}=10\parallel(3+0.10204)=\frac{10\times3.10204}{13.10204}=2.3676\,\mathrm{k\Omega}.
$$

$$
C_{3,\min}=159.155/2.3676=\boxed{67.22\,\mathrm{nF}}.
$$

**English**　The bypass capacitor sees two paths to ground. Combine the unbypassed 3 kΩ with the emitter looking-in resistance first, then place this branch in parallel with 10 kΩ. The lowest resistance requires the largest capacitor.

**交卷前核对 / Check the specification**

|量 / Quantity|输入 $C_1$|输出 $C_2$|旁路 $C_3$|
|---|---:|---:|---:|
|单独截止值 / Individual threshold|1.992 nF|1.306 nF|67.22 nF|
|第 5 章设计示例选值 / Example selections|20 nF|15 nF|0.68 μF|
|示例选值的频率贡献 / Individual contributions|99.6 Hz|87.0 Hz|98.9 Hz|

**变化题**　如果 1 kHz 指的是整机下截止频率，不能让三项各占 1 kHz。按第 6.4、11.2 节短路时间常数法，$f_L\approx f_1+f_2+f_3$。若分配 100、100、800 Hz，则电容分别为 $1.992\times10=19.92$ nF、$1.306\times10=13.06$ nF、$67.22/0.8=84.03$ nF。不同分配会有不同答案。这个近似设计需要完整频响再验证，不能把三只单独的最小值当作整机的唯一设计。

**English**　For an overall lower corner, specify a frequency budget first. The short-circuit time-constant estimate adds the three contributions. The 100, 100 and 800 Hz allocation is one alternative design, not an additional requirement in the question.



[↑ 作业索引 · Homework](#homework)　·　[返回目录 · Contents](#toc)

---

<a id="chapter-06"></a>

## 6 多级放大器 · Multistage Amplifiers

> **[期末范围 · Final Exam](#final-exam)**　级间加载时，从最后一级往前求每一级的实际负载。

原课件 / Source PDF · 6_Multistage_II.pdf · 33 页 / pages

### 6.1 级联的作用与三级电路【速看】 · Why stages are cascaded and the three-stage circuit

*课件 PDF 页 / Source PDF pp. 1–16*

单管级往往难以同时提供很高的输入电阻、高电压增益与低输出电阻。课件以通用运放的量级为例，要求输入电阻超过 1 MΩ、电压增益约 10⁵、输出电阻小于数百欧姆。级联可由不同组态分别承担输入缓冲、电压放大和负载驱动。

One stage often struggles to combine very high input resistance, high voltage gain, and low output resistance. The slides illustrate the scale with a general-purpose op amp: above 1 MΩ at the input, voltage gain near 10⁵, and less than a few hundred ohms at the output. A cascade can distribute input interface, gain, and load-drive duties across stages.

![课件手算用的 CS–CE–CC 三级电路（PDF 第 6 页） / CS–CE–CC circuit used for the worked analysis (PDF p. 6)](figures/fig-50.png)

*课件手算用的 CS–CE–CC 三级电路（PDF 第 6 页） / CS–CE–CC circuit used for the worked analysis (PDF p. 6)*

**题目 / Problem**　画直流和中频等效图，辨认各级组态与 C₁–C₆ 的用途。信号源内阻 10 kΩ，比较首级输入电阻为 1 MΩ 和 2.1 kΩ 时保留的输入比例。

Identify all stages and capacitors, draw the two equivalents and compare the two input dividers.

![题图 1 / Figure 1](figures/fig-50.png)

**分步解析 / Worked solution**

本例为共源 CS、共射 CE、共集 CC。C1 和 C6 是输入与输出耦合，C3 和 C5 隔离相邻级的直流偏置，C2 和 C4 分别旁路第一级的源极电阻和第二级的发射极电阻。直流等效时这六只电容开路，各级独立求 Q 点。中频等效时电容近似短路，相邻级仍互相加载。第 9 页 DC 等效图的 “AC isolation” 应理解为耦合电容提供 DC isolation。

This cascade uses CS, CE, and CC. C1 and C6 couple the source and load, C3 and C5 isolate adjacent DC bias points, and C2 and C4 bypass the first-stage source and second-stage emitter resistors. All six capacitors open for DC analysis, so the stage bias points can be found independently. They are approximately shorted at midband, where stages load one another. The “AC isolation” caption on the DC equivalent on p. 9 describes DC isolation by the coupling capacitors.

首级用 CS 时，$R_{\mathrm{in}}\approx R_{G}$=1 MΩ。10 kΩ 源阻下 $v_{1}/v_{i}$=1 MΩ/(1 MΩ+10 kΩ)=0.990。若把约 2.1 kΩ 的旁路共射输入（17.2 kΩ∥2.39 kΩ）当作首级，同一源阻下只有 2.1/(10+2.1)≈17%。压降由 $R_{\mathrm{in}}/R_{I}$ 的相对比例决定。第三级 CC 通过低输出电阻驱动 250 Ω 负载。第二级给出主要增益。级的选择取决于实际源阻、负载以及增益预算。

A CS first stage gives $R_{\mathrm{in}}\approx R_{G}$=1 MΩ. With a 10 kΩ source, $v_{1}/v_{i}$=1 MΩ/(1 MΩ+10 kΩ)=0.990. Substituting a bypassed CE input of about 2.1 kΩ (17.2 kΩ∥2.39 kΩ) leaves only 2.1/(10+2.1)≈17% with the same source. The loss depends on the ratio $R_{\mathrm{in}}/R_{I}$. The CC output stage drives the 250 Ω load with low output resistance. The CE stage supplies most of the gain. Stage choice depends on the source, the load, and the gain budget.

![三级电路的直流等效图 / Three-stage DC equivalent on PDF p. 9](figures/fig-51.png)

![三级电路的交流等效图 / Three-stage AC equivalent on PDF p. 8](figures/fig-52.png)

对照上面两图：直流图中断开的 C3、C5 表示第一级漏极 DC 电压不会直接强加给第二级基极，第二级集电极也不会直接设定第三级基极。交流图中它们近似变成导线：第一级漏极和第二级基极共享同一个小信号节点，第二级集电极和第三级基极共享另一个小信号节点。取交流地时，15 V 供电的增量为零。

Compare the two drawings. Opening C3 and C5 in DC leaves each stage's bias independent of the preceding output voltage. At midband the caps act as wires. The first drain shares a signal node with the second base, and the second collector shares a signal node with the third base. The incremental voltage of the 15 V rail is zero.



<a id="practice-6-2"></a>

### 6.2 电压增益与级间加载【必看】 · Voltage gain and interstage loading

> **专项练习 08**　完整原题、参数及分问见下方。先从原电路独立作答。
> Use the schematic and given values below.　[↑ 复习重点](#priorities)

*课件 PDF 页 / Source PDF pp. 17–26*

**题目 / Problem**　求图示放大器的电压、电流和功率增益。原题见下图，第 6 章 PDF 第 17 页，幻灯片 18。

Calculate the voltage, current and power gains of this amplifier.

![题图 1 / Figure 1](figures/question-problem.png)

**已知条件 / Given**　中频分析，C₁–C₆ 视为短路，直流电源为交流地。按课件手算忽略三只管的输出电阻。输入取 10 kΩ 源阻左侧的理想源电压，输出取 250 Ω 负载两端电压。下表直接给出计算参数，无需求偏置。

|级 / Stage|器件参数 / Device|外部电阻 / Resistors|
|---|---|---|
|M₁ · CS|gm₁＝10.0 mS|RG＝1 MΩ，RD1＝620 Ω，RS1＝200 Ω|
|Q₂ · CE|β₂＝150，gm₂＝62.8 mS，rπ₂＝2.39 kΩ|基极分压 78、22 kΩ，RC2＝4.7 kΩ，RE2＝1.6 kΩ|
|Q₃ · CC|β₃＝80，gm₃＝79.6 mS，rπ₃＝1.00 kΩ|基极分压 91、120 kΩ，RE3＝3.3 kΩ，RL＝250 Ω|

**分步练习 / Tasks**　下列小问按原题拆分，最后一问为补充练习。

1. 画中频交流小信号等效图。依次标出栅极 v₁、第二级基极 v₂、第三级基极 v₃ 和输出 vo。 / Draw and label the midband model.
2. 从负载向前求三级实际交流负载，写出 Q₃ 的基极看入电阻及输入分压 v₁/vi。 / Work backwards for the loaded resistances and source divider.
3. 求 v₂/v₁、v₃/v₂、vo/v₃，再求 Av＝vo/vi、分贝值和相位关系。 / Calculate the stage gains, overall voltage gain in dB and polarity.
4. 令 ii 为源电流，io 为流入负载的电流。求 Ai＝io/ii、Ap＝Po/Ps 及各自的 dB 值。Ps 取理想信号源提供的交流功率。 / Find the current and power gains, referenced to the source.
5. 补充：若 vi＝0.10 mV 有效值，求各节点电压及负载电流。若去掉跟随器，直接把 250 Ω 接到第二级，第二级增益如何变化？ / Trace the RMS signals and repeat the second-stage gain without the buffer.

**分步解析 / Worked solution**

课件第 17 页给出三管 Q 点 (I,V) 与参数。M1 为 (5.00 mA,10.9 V)，$g_{m1}$=10.0 mS。Q2 为 (1.57 mA,5.09 V)，$g_{m2}$=62.8 mS、$r_{\pi2}$=2.39 kΩ。Q3 为 (1.99 mA,8.36 V)，$g_{m3}$=79.6 mS、$r_{\pi3}$≈1.00 kΩ。课件列出 $r_{o1}$、$r_{o2}$、$r_{o3}$，约为 12.2、54.2、34.4 kΩ，下面按其手算取无穷大。

Page 17 gives the three bias points (I,V) and parameters. M1 uses (5.00 mA,10.9 V) and $g_{m1}$=10.0 mS. Q2 uses (1.57 mA,5.09 V), $g_{m2}$=62.8 mS, and $r_{\pi2}$=2.39 kΩ. Q3 uses (1.99 mA,8.36 V), $g_{m3}$=79.6 mS, and $r_{\pi3}$≈1.00 kΩ. The listed $r_{o}$ values are about 12.2, 54.2, and 34.4 kΩ. The slide’s hand analysis treats them as infinite.

先从负载侧反算。末级发射极负载 $R_{L3}$=3.3 kΩ∥250 Ω≈232 Ω，基极看入 $R_{iB3}=r_{\pi3}$+($\beta_{03}$+1)$R_{L3}$≈19.8 kΩ。中间级分压网络 $R_{B2}$=78∥22=17.2 kΩ，末级 $R_{B3}$=91∥120=51.8 kΩ。并联同节点电阻得到 $R_{I1}$=620 Ω∥17.2 kΩ≈598 Ω、$R_{I2}$=4.7 kΩ∥51.8 kΩ≈4.31 kΩ。$R_{I1}$、$R_{I2}$ 是课件图上的合并量，剩余的晶体管输入阻抗还需并入。

Work back from the load. The emitter sees $R_{L3}$=3.3 kΩ∥250 Ω≈232 Ω and the third-stage base sees $R_{iB3}=r_{\pi3}$+($\beta_{03}$+1)$R_{L3}$≈19.8 kΩ. The two bias dividers give $R_{B2}$=17.2 kΩ and $R_{B3}$=51.8 kΩ. Combining resistors on each node gives $R_{I1}$=620 Ω∥17.2 kΩ≈598 Ω and $R_{I2}$=4.7 kΩ∥51.8 kΩ≈4.31 kΩ. These slide labels still exclude the respective transistor input impedances.

| 级 Stage | 带载电阻 Effective load | 课件端口增益 Loaded terminal gain |
| --- | --- | --- |
| CS | $R_{L1}$=598 Ω∥2.39 kΩ≈478 Ω | $v_{2}/v_{1}=-g_{m1}R_{L1}$≈−4.78 |
| CE | $R_{L2}$=4.31 kΩ∥$R_{iB3}$≈3.53 kΩ | $v_{3}/v_{2}=-g_{m2}R_{L2}$≈−222 |
| CC | $R_{L3}$=3.3 kΩ∥250 Ω≈232 Ω | $v_{o}/v_{3}\approx g_{m3}R_{L3}$/(1+$g_{m3}R_{L3}$)=0.950 |

两个反相级使总增益为正。按课件的近似增益与输入分压，总增益约 +998，即 20log₁₀(998)≈60.0 dB。用各级开路电压增益相乘会漏掉加载。直接把下一级输入合并到本级负载后，级间电压比分子和分母相消，得到整体 $v_{o}/v_{i}$。

Two inverting stages make the total gain positive. The slide’s rounded stage gains and input divider give about +998, or 20log₁₀(998)≈60.0 dB. Multiplying open-circuit stage gains would omit loading. Once each next-stage input is included in the preceding load, intermediate node voltages cancel to give $v_{o}/v_{i}$.

$$
A_v=\frac{v_o}{v_3}\frac{v_3}{v_2}\frac{v_2}{v_1}\frac{v_1}{v_i}
$$

![三级小信号等效模型 / Small-signal circuit for the three stages](figures/fig-53.png)

![级间加载与耦合测试 / Interstage loading and capacitor test circuits](figures/fig-54.png)

#### 各级负载与节点电压 · Loaded stages and signal voltages

1. **先算末级带着负载时的输入。** $R_{L3}=3.3\ \mathrm{k\Omega}\parallel250\ \Omega=232.4\ \Omega$。$\beta_{03}\approx80$，故第三管基极看入 $R_{iB3}\approx1.00\ \mathrm{k\Omega}+81(232.4\ \Omega)\approx19.8\ \mathrm{k\Omega}$。同时 $R_{B3}=51.8$ kΩ，第二级所见的下一级输入约 14.3 kΩ。 Calculate the third-stage input with the 250 Ω load already connected. Its transistor and bias divider together present about 14.3 kΩ to the second stage.
2. **回到第二级和第一级。** 第二级集电极见 $4.7\parallel14.3\approx3.54$ kΩ，课件取约 3.53 kΩ。第二级发射极旁路后，基极看入 $r_{\pi2}\approx2.39$ kΩ，并联 $R_{B2}=17.2$ kΩ 约 2.10 kΩ。第一级漏极见 $620\ \Omega\parallel2.10\ \mathrm{k\Omega}\approx478\ \Omega$。 The second collector sees its own resistor in parallel with the third-stage input. The first drain sees 620 Ω in parallel with the loaded second-stage input.
3. **逐级乘。** 取课件舍入 $v_1/v_i=0.9901$、$v_2/v_1=-4.78$、$v_3/v_2=-222$、$v_o/v_3=0.950$。若源输入 $v_i=0.10$ mV，则 $v_1=0.0990$ mV，$v_2=-0.473$ mV，$v_3=+105$ mV，$v_o\approx99.8$ mV。两次反相抵消，$v_o/v_i\approx+998$。 For a 0.10 mV source, follow the node voltages in order. Inversion occurs twice, producing about +99.8 mV at the load and a total gain near +998.

**为什么末级有价值 · Why the follower helps.** 如果把 250 Ω 直接接到第二级输出，并移走第三级，第二级集电极负载近似变为 $4.7\ \mathrm{k\Omega}\parallel250\ \Omega=237\ \Omega$，所以该级增益约 $-62.8\ \mathrm{mS}\times237\ \Omega=-14.9$。接跟随级时，末级基极提供较大的输入电阻，第二级得以保留约 −222 的带载增益，同时末级从发射极给 250 Ω 供电。

Removing the third stage and connecting the 250 Ω load directly to the second collector gives about 237 Ω at that node. Its gain drops to about −14.9. The follower presents a much larger input resistance to the gain stage while driving the low resistance from its emitter.



**电流和功率 / Current and power**　按课件取 Av≈998。源电流 ii＝vi/(10 kΩ＋1 MΩ)，负载电流 io＝998vi/250 Ω。两式相除得 Ai≈4.03×10⁶，取 20 log₁₀ 得 132.1 dB。Ap＝Av Ai≈4.02×10⁹，取 10 log₁₀ 得 96.0 dB。输入 0.10 mV 时负载电流约 0.399 mA。 / The current gain uses the source and load resistances. Multiply it by the voltage gain to obtain the power ratio.

### 6.3 电流增益与功率增益【必看】 · Current and power gain

*课件 PDF 页 / Source PDF pp. 27*

**题目 / Problem**　三级电路的负载 250 Ω，输入电阻 1 MΩ，源阻 10 kΩ。若从理想源到负载的电压增益为 +998，求负载电流与源电流之比、负载功率与理想源交流功率之比，并分别换算成 dB。

Given a source-to-load gain of +998, find current and power gains in linear units and dB.

![题图 1 / Figure 1](figures/question-problem.png)

**分步解析 / Worked solution**

#### 课件三级放大器续算 · Continuation of the slide example

以 $v_{i}$ 为理想源的电压，课件定义输入电流 $i_{i}=v_{i}$/($R_{I}+R_{\mathrm{in}}$)=$v_{i}$/(1.01 MΩ)，输出负载电流 $i_{o}=v_{o}$/(250 Ω)≈3.99$v_{i}$ A（$v_{i}$ 以 V 代入）。相除得 $A_{i}$≈4.03×10⁶，对应幅值比约 132 dB。

With $v_{i}$ defined at the ideal source, the slide uses $i_{i}=v_{i}$/($R_{I}+R_{\mathrm{in}}$)=$v_{i}$/(1.01 MΩ). Load current is $i_{o}=v_{o}$/(250 Ω)≈3.99$v_{i}$ A with $v_{i}$ in volts. The ratio gives $A_{i}$≈4.03×10⁶, about 132 dB as an amplitude ratio.

在这个中频纯电阻近似中，同样使用有效值时，$P_{o}/P_{s}=\lvert A_v A_i\rvert$≈4.02×10⁹，功率增益用 10log₁₀ 得 96.0 dB。这里 $P_{s}=v_{i} i_{i}$ 是理想信号源的交流输出功率，若参考面改到放大器输入端，分母应改为 $v_{1}$ $i_{i}$。负载的大部分输出能量来自直流供电。

With the midband resistive approximation and consistent RMS quantities, $P_{o}/P_{s}=\lvert A_v A_i\rvert$≈4.02×10⁹. Use 10log₁₀ for the power ratio to obtain 96.0 dB. Here $P_{s}=v_{i} i_{i}$ is the ideal source’s AC power. Taking the reference at the amplifier input instead gives $v_{1}$ $i_{i}$ in the denominator. The DC supply provides most of the load energy.



#### 用同一个输入写三种增益 · Three Gains from the Same Input

**题目 / Problem**　图中 vi 取 0.10 mV 有效值。源阻 10 kΩ，输入电阻 1 MΩ，负载 250 Ω，总电压增益 +998。求源电流、输出电压、负载电流、电流和功率增益。

Calculate both currents, output voltage and gains using RMS values.

![题图 1 / Figure 1](figures/question-problem.png)

**分步解析 / Worked solution**

延续 $v_i=0.10$ mV 的例子，$i_i=0.10\ \mathrm{mV}/1.01\ \mathrm{M\Omega}\approx99.0$ pA，$v_o\approx99.8$ mV，$i_L=99.8\ \mathrm{mV}/250\ \Omega=0.399$ mA。因此电流比约 $4.03\times10^6$，电压比约 $998$，两者相乘就是按课件参考面的功率比 $4.02\times10^9$。若这些是峰值，功率分子和分母同除以 2，结果相同。这里只对中频近似纯电阻、相位关系满足课件模型的情况直接相乘。

Continuing at 0.10 mV, the source provides about 99.0 pA of AC current and the load receives about 0.399 mA. The current ratio is $4.03\times10^6$, and the voltage ratio is about 998. Their product gives the slide's power ratio at the selected reference plane. With peak quantities, the factor of one half cancels. This assumes the midband resistive model.



### 6.4 下截止频率与短路时间常数【必看】 · Lower cutoff and short-circuit time constants

*课件 PDF 页 / Source PDF pp. 28–32*

逐个电容求 $R_{iS}$。取出目标电容，令其他低频耦合和旁路电容短路，置零独立信号源，保留晶体管受控源。从被取出的电容两端加测试源求所见电阻。对于对地旁路，通常是两条对地路径并联；对于串联耦合，通常是两侧向地所见电阻相加。低频估算用各电容的短路时间常数倒数求和。

Find $R_{iS}$ one capacitor at a time. Remove the target capacitor, short the other low-frequency coupling and bypass capacitors, zero independent signal sources, and keep dependent sources. Apply a test source across the removed capacitor’s terminals. A grounded bypass often sees parallel return paths. A series coupling capacitor often sees the sum of the two resistances to ground. Sum the reciprocals of the short-circuit time constants for the low-frequency estimate.

$$
\omega_L\approx\sum_i\frac{1}{R_{iS}C_i},\qquad f_L\approx \frac{1}{2\pi}\sum_i\frac{1}{R_{iS}C_i}
$$

#### 课件六只 22 μF 电容 · Six 22 μF capacitors in the slide example

**题目 / Problem**　图中 C₁–C₆ 均为 22 μF，RE2＝1.5 kΩ。采用题图给出的 gm、rπ 和 β，忽略 ro。逐个移去一只电容，其余五只短路，求每只电容看到的电阻、频率贡献和整机下截止频率。

Apply the short-circuit time-constant method to all six capacitors. Estimate the lower corner.

![题图 1 / Figure 1](figures/question-low.png)

**分步解析 / Worked solution**

| 电容 Capacitor | 所见电阻 Resistance seen | 课件值 Slide $R_{iS}$ | 频率项 Term |
| --- | --- | --- | --- |
| C1 | $R_{I}+R_{G}$ | 1.01 MΩ | 0.007 Hz |
| C2 | $R_{S1}$∥(1/$g_{m1}$) | 66.7 Ω | 108.5 Hz |
| C3 | $R_{D1}$+($R_{B2}\parallel r_{\pi2}$) | 2.72 kΩ | 2.66 Hz |
| C4 | $R_{E2}\parallel[(r_{\pi2}+R_{\mathrm{th2}})/(\beta_{02}+1)]$ | 19.2 Ω | 376.8 Hz |
| C5 | $R_{C2}$+($R_{B3}\parallel R_{iB3}$) | 18.9 kΩ | 0.383 Hz |
| C6 | $R_L+\{R_{E3}\parallel[(r_{\pi3}+R_{\mathrm{th3}})/(\beta_{03}+1)]\}$ | 315 Ω | 23.0 Hz |

**对照原题 · Reading the slide values.** 上表沿用第 31–32 页列出的电阻。第 29 页给 $R_{E2}=1.5$ kΩ，前面增益题用 1.6 kΩ。C6 左侧向发射极看入时，$R_{\mathrm{th3}}=4.7\parallel51.8\approx4.31$ kΩ，发射极支路与 3.3 kΩ 并联后约 64 Ω，串上负载约 314 Ω，表中按课件取 315 Ω。第 31 页 C6 一行的下标应为 $R_{6S}$。

The table reproduces the resistance values on pp. 31–32. Page 29 uses 1.5 kΩ in the second emitter branch, compared with 1.6 kΩ in the gain problem. For C6, the left side is about 64 Ω after the parallel combination. Adding the load gives about 314 Ω, shown as 315 Ω in the slides. The C6 subscript should be 6.

按表中课件值，六项相加得 $f_{L}$≈511 Hz。各电容同为 22 μF 时，C4 所见的电阻最小，它对截止频率的贡献最大，占总和约 74%。电容值不同时，需要比较的是 1/(RC)。这是下截止频率的一阶估计，实际 −3 dB 频率应从完整传递函数或交流扫频读取。

Using the printed resistances, the six terms sum to $f_{L}$≈511 Hz. Since all capacitors are 22 μF, C4 has the smallest R and contributes the largest term, about 74% of the sum. With unequal capacitances, compare 1/(RC). This is a first-order estimate. Obtain the actual −3 dB point from the full transfer function or an AC sweep.

![C1、C3、C5 测试接法 / Looking into C1, C3, and C5](figures/fig-55.png)

![C2、C4、C6 测试接法 / Looking into C2, C4, and C6](figures/fig-56.png)



<a id="c4-check"></a>

#### 核对旁路项的差异 · Bypass contribution

**题目 / Problem**　重新检查 C₄。图中 RE2＝1.5 kΩ，rπ2＝2.39 kΩ，β₂＝150。基极经 620 Ω、78 kΩ 和 22 kΩ 三条支路到交流地。求 C₄ 所见电阻和 22 μF 对应的频率项，再核对整机估计值。

Recalculate the emitter bypass contribution from the actual base return paths.

![题图 1 / Figure 1](figures/question-low.png)

**分步解析 / Worked solution**

**复算第 31 页 C4 · Recalculate C4.** 先全部换成 Ω。基极回到交流地的电阻为 $R_{\mathrm{th2}}=620\parallel17200=598.43\,\Omega$。基极电流乘以 151 才是发射极电流，因此从发射极看入的电阻要除以 151。

$$
\begin{aligned}
R_{\mathrm{into\,E}}&=(2390+598.43)/151=19.79\,\Omega,\\
R_{4S}&=\frac{1500\times19.79}{1500+19.79}\approx 19.53\,\Omega .
\end{aligned}
$$

Use ohms throughout. Refer the base path to the emitter by dividing by 151, then put it in parallel with 1500 Ω. The expression on p. 31 evaluates to 19.53 Ω. Changing the emitter resistor to 1600 Ω gives about 19.55 Ω. This small difference does not explain the printed 19.2 Ω.

| 算法 Method | $R_{4S}$ | $1/(2\pi R_{4S}C_4)$ | 六项合计 Estimate | 仅 C4 加倍 Double C4 |
| --- | --- | --- | --- | --- |
| 沿用课件数值 Printed | 19.2 Ω | 376.8 Hz | 511.3 Hz | 322.9 Hz |
| 只重算 C4 Recalculate C4 only | 19.53 Ω | 370.4 Hz | 504.8 Hz | 319.7 Hz |

其余五项按课件不变，合计约 134.48 Hz。第二行使用未舍入的中间值。即便改回 1.6 kΩ，$R_{4S}$ 也只有约 19.55 Ω，仍无法解释 19.2 Ω 的差别。做题时把取值和依据一起写出。两行都是短路时间常数估计。

The other five terms contribute about 134.48 Hz. Both rows use the same approximation, with intermediate precision retained. State the values you used when reporting the estimate.



<a id="cascade-design"></a>

#### 每次只取出一只电容 · Remove One Capacitor at a Time

**题目 / Problem**　六只电容均为 22 μF。逐一画出电容的两端测试路径。哪些电阻相加？哪些需要先折算到发射极再并联？

Trace all six test paths, indicating series and reflected resistances.

![题图 1 / Figure 1](figures/question-low.png)

**分步解析 / Worked solution**

1. **以 C3 为例。** 保留各管的小信号受控源。其余低频电容按短路，独立信号源置零。取出 C3，把左端看到的 620 Ω 与右端看到的 $17.2\ \mathrm{k\Omega}\parallel2.39\ \mathrm{k\Omega}\approx2.10$ kΩ 串起来，得 2.72 kΩ。 With the other capacitors shorted and the input source zeroed, C3 sees a left and a right resistance in series through AC ground.
2. **以 C4 为例。** C4 一端就是地，另一端有两条路。一路经 $R_{E2}$ 到地，一路看进发射极；基极通过 $620\ \Omega\parallel17.2\ \mathrm{k\Omega}\approx598\ \Omega$ 回交流地。后一条路等效 $(2390+598)/151=19.8\ \Omega$。与 $R_{E2}$ 并联后约 19.53 Ω（上表保留课件标值 19.2 Ω）。这解释了为什么几千欧的发射极偏置电阻并不能把旁路折点压得很低。 C4 is a shunt capacitor. Borrow the base-side return resistance, add $r_\pi$, divide by $\beta+1$, and combine with the physical emitter resistor. The low-resistance transistor path dominates.
3. **按课件标值求和。** $f_{C4}=1/(2\pi\times19.2\times22\times10^{-6})=376.8$ Hz，其余各项见原表，求和约 511 Hz。若只把 C4 加倍成 44 μF，该项减半为 188.4 Hz，在同一近似下总和约 $511.3-376.8+188.4=322.9$ Hz。合计下降约 188 Hz，其他电容仍有贡献。 Use the printed 19.2 Ω for this comparison. Doubling only C4 halves its term and lowers the estimate to 322.9 Hz. The other capacitors still contribute.
4. **用扫频核对定义。** 先识别中频平台，再在低频侧找比平台低约 3 dB 的点。511 Hz 是题给手算电路的短路时间常数估计。第 33 页仿真图参数不同，实际 −3 dB 频率要从自己的曲线读。 Locate the midband plateau and then its low-frequency 3 dB crossing. The 511 Hz estimate applies to the hand-analysis circuit. The simulation circuit on p. 33 has different parameters.



### 6.5 LTspice 测量与数据对应【暂时跳过】 · LTspice measurements and circuit data

*课件 PDF 页 / Source PDF pp. 33*

**题目 / Problem**　按图与右侧模型参数在 LTspice 建立三级放大器。六只电容均为 22 μF，温度 27 °C，交流源设为 1。求静态工作点及 2 kHz 的电压增益、相位，再扫频找下限。

Run the specified operating point, 2 kHz AC analysis and a low-frequency sweep.

![题图 1 / Figure 1](figures/question-sim.png)

**分步解析 / Worked solution**

第 33 页给的是另一组三级电路。第一级 $R_{D}$=15 kΩ、$R_{S}$=9 kΩ、$R_{G}$=1 MΩ；第二级分压为 160 kΩ/43 kΩ，$R_{C2}$=4.7 kΩ、$R_{E2}$=1.6 kΩ；第三级分压 91 kΩ/120 kΩ、$R_{E3}$=2.2 kΩ。沿用 15 V 电源、10 kΩ 源阻、250 Ω 负载、六只 22 μF 电容。器件模型为 NMOS LEVEL=1 KP=1m VTO=−1 LAMBDA=0.02 与 NPN IS=1e−15 BF=100 VAF=70。

Page 33 specifies a different circuit. Stage 1 has $R_{D}$=15 kΩ, $R_{S}$=9 kΩ, and $R_{G}$=1 MΩ. Stage 2 uses a 160 kΩ/43 kΩ divider, $R_{C2}$=4.7 kΩ, and $R_{E2}$=1.6 kΩ. Stage 3 uses a 91 kΩ/120 kΩ divider and $R_{E3}$=2.2 kΩ. It retains the 15 V supply, 10 kΩ source resistance, 250 Ω load, and six 22 μF capacitors. The models are NMOS LEVEL=1 KP=1m VTO=−1 LAMBDA=0.02 and NPN IS=1e−15 BF=100 VAF=70.

按课件网表建电路，先用 `.op` 检查各级工作区。再令输入 AC 1，运行 `.ac lin 1 2k 2k`，读 V(out)/V(in) 的复数幅值或 dB(V(out)/V(in))。若进一步求折点，可加一条对数扫频，在低频侧找比中频增益低 3 dB 的位置。手算的 +998 和 511 Hz 属于前面的参数组。对第 33 页电路的结果应使用其自身 Q 点、模型和电路参数。

Build the slide netlist and use `.op` to check each stage’s region. Then set the input to AC 1 and run `.ac lin 1 2k 2k`. Read the complex ratio V(out)/V(in) or dB(V(out)/V(in)). To find the corner, sweep logarithmically and locate the point 3 dB below the midband gain on the low-frequency side. The hand-calculated +998 and 511 Hz refer to the earlier circuit. Use the p. 33 circuit’s own bias, models, and component values.

#### 第 33 页仿真核对 · Simulation verification for p. 33

按本页网表进行 LTspice 26.1.1 小信号仿真，27 °C 下 M1 的 ($I_{D}$,$V_{DS}$)≈(73.3 μA,13.24 V)，Q2 的 ($I_{C}$,$V_{CE}$)≈(1.277 mA,6.94 V)，Q3 约为 (2.901 mA,8.56 V)。2 kHz 时 V(out)/V(in)≈127.65+j5.66，幅值 127.78 V/V，即 42.13 dB，相位约 +2.54°。补充扫频 `.ac dec 100 1 1Meg`，在该模型的约 42.13 dB 中频平台下得到低频 −3 dB 点约 73 Hz。

The p. 33 netlist was run in LTspice 26.1.1 at 27 °C. M1 gives ($I_{D}$,$V_{DS}$)≈(73.3 μA,13.24 V), Q2 gives ($I_{C}$,$V_{CE}$)≈(1.277 mA,6.94 V), and Q3 gives about (2.901 mA,8.56 V). At 2 kHz, V(out)/V(in)≈127.65+j5.66, with magnitude 127.78 V/V, or 42.13 dB, and phase about +2.54°. An added `.ac dec 100 1 1Meg` sweep places the low-side −3 dB point near 73 Hz relative to the model’s 42.13 dB midband plateau.



<a id="sweep"></a>

#### 从扫频曲线找下截止频率 · Locating the lower cutoff

**题目 / Problem**　图一为仿真电路，图二为幅频响应。读取中频平台，确定下降 3 dB 的目标值，估计对应频率。对数轴上 10 Hz 与 100 Hz 中点是多少？

Read the midband and lower corner. Locate the logarithmic midpoint.

![题图 1 / Figure 1](figures/question-sim.png)

![题图 2 / Figure 2](figures/fig-57.png)

**分步解析 / Worked solution**

**读图练习 · Read the plot.** 从右侧平台的 42.13 dB 减去 3.01 dB，得到约 39.12 dB。沿水平线向左找交点，再竖直向下读到约 73 Hz。横轴为对数轴，10 Hz 与 100 Hz 正中是 $\sqrt{10\times100}\approx31.6$ Hz。图按既有 LTspice 仿真扫频数据绘制，和第 29 页的手算电路参数不同。

Start at the 42.13 dB plateau. Move down by 3.01 dB and trace the intersection to about 73 Hz. The frequency axis is logarithmic. This plot uses the saved LTspice sweep for the p. 33 netlist, whose components differ from the p. 29 example.



#### 2 kHz 仿真如何读数 · Reading the 2 kHz Simulation

**题目 / Problem**　图中所有电容 22 μF。VTN＝−1 V，27 °C。检查 M1 工作区；AC 分析设为 1 V 时，怎样换算实际输入为 1 mV 峰值时的 2 kHz 输出？

Check the MOS bias and scale the normalized AC result to a 1 mV input.

![题图 1 / Figure 1](figures/question-sim.png)

**分步解析 / Worked solution**

1. 使用课件第 33 页网表，做直流工作点分析，读 $V(d),V(s),V(g)$。M1 的 $V_{GS}\approx-0.660$ V，阈值为 −1 V，过驱动约 0.340 V，$V_{DS}\approx13.24$ V，因此满足平方律饱和条件。 The NMOS has approximately 0.340 V of positive overdrive and $V_{DS}$ well above it.
2. 将输入源设为 AC 1，保留最左边 10 kΩ 源阻。测 V(out)/V(in) 时，V(in) 是理想源端，V(out) 是 250 Ω 负载端。2 kHz 读到复增益 $127.65+j5.66$，幅值由平方和开根得到 $127.78$，换成 $20\log_{10}(127.78)=42.13$ dB。 Use the source node before the 10 kΩ resistor and the load node after C6. Take the magnitude of the complex gain, then convert to decibels.
3. AC 1 是线性化的归一化激励。要观察真实时域波形，可用远小于 1 V 的正弦幅值做瞬态并检查是否削顶。例如在线性区内，1 mV 峰值对应约 128 mV 输出峰值。 The AC amplitude normalizes a small-signal analysis. For an actual large-signal waveform, use transient analysis and check clipping. Within the linear range, 1 mV peak predicts about 128 mV peak at the load.



[↑ 返回目录 · Contents](#toc)

---

<a id="hw3-sctc"></a>
### 作业重点 3　用时间常数验算【必看】 · Homework 3 — Cutoff check

**题设 / Given**　图 A 中源阻 2 kΩ，输入、输出电阻分别为 77.9 和 21.9 kΩ，负载 100 kΩ，gm＝9.80 mS，RE＝3 kΩ，R₄＝10 kΩ。三只电容分别试用 20 nF、15 nF、0.68 μF。 / Use these three trial values with the circuit below.

![题图 1 / Figure 1](figures/hw3.png)

**复习变化题 / Additional practice**　若作业 3 中三只电容均取单独 1 kHz 截止的最小值，整机下限也会是 1 kHz 吗？检验第 5 章设计示例的选值。  
If each capacitor contributes 1 kHz, is the overall lower corner also 1 kHz? Check the example component values.

**分步解析 / Worked solution**

1. 第 6.4 节的短路时间常数法要求把各项 $1/(2\pi R_i C_i)$ 相加。三项各占 1 kHz 时估算为 3 kHz。极点相近时误差可能很大，这个数只用于检查设计，不能当作实测截止点。
2. 改用 20 nF、15 nF 和 0.68 μF。将原题的 79.9、121.9 和 2.368 kΩ 依次与三只电容配对，算出 99.6、87.0 和 98.9 Hz。相加得到约 **285.5 Hz**。
3. 若需要重新分配各项贡献，转到[第 11 章末](#hw3-freq)。注意本题的 3 kΩ 发射极电阻始终没有被旁路。

**English**　The short-circuit estimate sums the individual contributions. The example selections give about 286 Hz. Closely spaced poles require a full transfer-function check for the actual −3 dB frequency.



[↑ 作业索引 · Homework](#homework)　·　[返回目录 · Contents](#toc)

---

<a id="chapter-07"></a>

## 7 差分放大器 · Differential Amplifiers

> **[期末范围 · Final Exam](#final-exam)**　分别练习单端和双端输出，新增的 7.10–7.15 对应第二版第 26–47 页。

原课件 / Source PDF · L7_DiffAmp_II.pdf · 47 页 / pages

### 7.1 直流耦合与差分对原电路【速看】 · Direct Coupling and Differential Pair Topology

*课件 PDF 页 / Source PDF pp. 1–5*

第 6 章的级间耦合电容能隔开各级的直流工作点。频率降到零，耦合电容开路，输入的恒定变化无法沿该信号路径传到后一级。运放等电路需要放大缓慢变化的信号或直流量，因此要建立能传递直流的通路。差分对通常用作运放的输入级。它把两个输入间的电压差变成两支路电流的差，再通过集电极或漏极电阻把电流变化转换成输出电压。

The interstage coupling capacitors in Chapter 6 isolate DC bias points. At zero frequency, each coupling capacitor opens, so a steady input change cannot travel along that signal path. Operational amplifiers must amplify slowly varying signals and DC, which requires a direct signal path. A differential pair, commonly used at the input of an op amp, converts the input voltage difference to a difference in branch currents. The collector or drain resistors convert those current changes to output voltages.

![课件第 5 页 BJT 和 MOS 差分对 / BJT and MOS differential pairs from PDF p. 5](figures/fig-58.png)

1. **找输入 · Find the inputs.** 左、右两路分别接基极 B 或栅极 G，读作 $v_1$、$v_2$，都以地为参考。 The two inputs are measured to ground at the bases or gates.
2. **找尾支路 · Find the tail.** BJT 两发射极相连，汇入 $R_{EE}$；MOS 两源极相连，汇入 $R_{SS}$。沿图从公共节点往下走，直到负电源。尾电流是**两管电流之和**。 The common emitter or source node feeds the tail branch. The tail current is the sum of the two emitter or drain currents.
3. **找输出方向 · Choose the output polarity.** 课件规定差分输出 $v_{od}=v_{c1}-v_{c2}$，MOS 图对应 $v_{d1}-v_{d2}$。单端输出取一个集电极或漏极对地。若左管电流增大，左上电阻压降增大，左输出电压下降。 The slides define the differential output as the left collector or drain voltage minus the right one. A single-ended output is one node measured to ground. More current on the left increases its resistor drop and lowers the left output voltage.
4. **检查对称条件 · Check symmetry.** 两三极管或两 MOS 管匹配，并且左右负载和接线对称时，才可直接用均分电流或半电路。 Two matched transistors and symmetric loads and wiring justify equal current sharing under equal drive and the use of half-circuits.

本章的 $V_{EE}$、$V_{SS}$ 指负电源电压的**正幅值**，所以 $\pm15\,\mathrm{V}$ 电源的下端为 $-V_{EE}=-15\,\mathrm{V}$。大写 $V_E$ 表示直流共发射极电位，小写 $v_e$ 表示在其基础上变化的小信号分量。

Here $V_{EE}$ and $V_{SS}$ are positive magnitudes. The lower terminal of a ±15 V supply is $-V_{EE}=-15\,\mathrm{V}$. Uppercase $V_E$ is the DC emitter-node voltage. Lowercase $v_e$ is the incremental voltage about that bias.

<a id="diff-pair-bias"></a>

### 7.2 BJT 直流偏置与 Q 点【必看】 · BJT DC Bias and Operating Point

*课件 PDF 页 / Source PDF pp. 6–9*

![课件第 7 页 双输入接地的直流电路 / DC circuit with both inputs grounded from PDF p. 7](figures/fig-59.png)

输入直流电位均为 0 V。先假定匹配 NPN 两管处于正向有源区，取硅管 $V_{BE}\approx0.70\,\mathrm{V}$。从基极往发射极走，电位降低约 0.70 V，所以 $V_E=-0.70\,\mathrm{V}$。尾电阻的上端在 $V_E$，下端在 $-V_{EE}$，电流向下，节点 KCL 给 $I_T=I_{E1}+I_{E2}=2I_E$。用 $\alpha_F=\beta_F/(\beta_F+1)$ 把发射极电流换成集电极电流。

Set both base DC voltages to 0 V. Assume the matched NPN transistors are forward active and use $V_{BE}\approx0.70\,\mathrm{V}$. The emitter is 0.70 V below the base. The tail resistor runs from $V_E$ down to $-V_{EE}$. KCL gives $I_T=2I_E$, and $\alpha_F$ converts the emitter current to collector current.

$$
I_T=\frac{V_E-(-V_{EE})}{R_{EE}}=\frac{V_{EE}-V_{BE}}{R_{EE}},\qquad
I_E=\frac{I_T}{2}
$$

$$
I_C=\alpha_F I_E,\qquad I_B=\frac{I_C}{\beta_F}
$$

$$
V_C=V_{CC}-I_C R_C,\qquad
V_{CE}=V_C-V_E
$$

#### 课件例题 15.1 从尾电阻算起 · Slide Example 15.1 Starting at the Tail Resistor

**题目 / Problem**　例 15.1。两个基极接地，电源 ±15 V，RC＝REE＝75 kΩ，β＝100，VBE＝0.70 V。求每支管的 IC、VCE、IB 和 VC。

Find both bias points and the base currents.

![题图 1 / Figure 1](figures/fig-59.png)

**分步解析 / Worked solution**

两侧 $R_C=75\,\mathrm{k\Omega}$，尾电阻 $R_{EE}=75\,\mathrm{k\Omega}$，$V_{CC}=V_{EE}=15\,\mathrm{V}$，$\beta_F=100$。求每支管的 $I_C$、$V_{CE}$，同时记下供下文使用的 $I_B$ 和 $V_C$。

Each collector resistor and the tail resistor are 75 kΩ. The rails are ±15 V and $\beta_F=100$. Find the operating point of each transistor and record the base current and collector voltage.

1. **尾支路 · Tail branch.** 上端为 −0.70 V，下端为 −15 V，电阻上压降为 $-0.70-(-15)=14.30$ V。尾电流 $I_T=14.30/(75\,\mathrm{k\Omega})=190.67$ μA，每支 $I_E=95.33$ μA。 There is a 14.30 V drop across the tail resistor. The 190.67 μA tail current divides into two 95.33 μA emitter currents.
2. **单支电流 · One branch.** $\alpha_F=100/101$，所以 $I_C=94.39$ μA、$I_B=0.944$ μA。用 $I_C+I_B$ 加回去，可得到 95.33 μA。 Multiply the emitter current by $100/101$ to get $I_C$. Dividing by 100 gives $I_B$. The sum of the two recovers the emitter current.
3. **节点与管压降 · Node and transistor voltages.** $I_C R_C=7.079$ V，因此 $V_C=15-7.079=7.921$ V。$V_{CE}=7.921-(-0.700)=8.621$ V。 The collector sits at 7.921 V, and subtracting the negative emitter voltage gives 8.621 V.
4. **检查有源区 · Verify operation.** $V_B=0$、$V_C=7.921$ V，所以 $V_{BC}= -7.921$ V，BC 结反偏。两管的 Q 点都是 **$(94.39\,\mathrm{\mu A},\,8.621\,\mathrm{V})$**，两个集电极的直流差分输出为 0。 The collector is above the base, so BC is reverse biased. The two matched devices have the same Q point and zero DC differential output.



#### 课件第 9 页换参数练习 · Slide p. 9 Practice with New Values

**题目 / Problem**　两基极接地，电源改为 ±12 V，REE＝270 kΩ、RC＝330 kΩ、β＝100、VBE＝0.70 V。求尾电流、每支 IE、IC、VC、VCE 并判断工作区。

Repeat the balanced-bias analysis with the new resistors.

![题图 1 / Figure 1](figures/fig-59.png)

**分步解析 / Worked solution**

换成电源 $\pm12$ V、$R_{EE}=270$ kΩ、$R_C=330$ kΩ，仍取 $V_{BE}\approx0.70$ V、$\beta_F=100$。第一步只换尾支路，得到 $I_T=11.30/(270\,\mathrm{k\Omega})=41.85$ μA。除以 2 再乘 $100/101$，得到 $I_E=20.93$ μA、$I_C=20.72$ μA、$I_B=0.207$ μA。$V_C=12-(20.72\,\mathrm{\mu A})(330\,\mathrm{k\Omega})\approx5.163$ V。减去 $V_E=-0.70$ V，得到 **$V_{CE}=5.863$ V**。此时 $V_C>V_B$，有源区假设成立。

With ±12 V and a 270 kΩ tail, begin with $I_T=11.30/270\,\mathrm{k\Omega}=41.85$ μA. Halve it and apply $\alpha_F=100/101$ to obtain 20.72 μA of collector current. A 330 kΩ collector resistor then gives $V_C=5.163$ V. The Q point is $(20.72\,\mathrm{\mu A},5.863\,\mathrm{V})$. The base–collector junction remains reverse biased.



### 7.3 NMOS 直流偏置与物理解【速看】 · NMOS DC Bias and the Physical Root

*课件 PDF 页 / Source PDF pp. 10–11*

![课件第 10 页 NMOS 差分对偏置题 / NMOS differential pair bias circuit from PDF p. 10](figures/fig-60.png)

**题目 / Problem**　两栅接地，电源 ±12 V，RSS＝15 kΩ、RD＝22 kΩ、Kn＝400 μA/V²、VTN＝0.8 V。取 ID＝Kn(VGS−VTN)²/2，忽略调制。求公共源电位、每支 ID、VDS 并验证物理解。

Solve both roots, select the physical one and check saturation.

![题图 1 / Figure 1](figures/fig-60.png)

**分步解析 / Worked solution**

取 $V_{DD}=V_{SS}=12$ V、$R_{SS}=15$ kΩ、$R_D=22$ kΩ、$K_n=400\,\mathrm{\mu A/V^2}$、$V_{TN}=0.8$ V。按课件的平方律约定，每个 NMOS 在饱和区的电流为 $I_D=(K_n/2)(V_{GS}-V_{TN})^2$。忽略沟道长度调制。两栅的直流电位为 0 V，因此 $V_S=-V_{GS}$。尽管栅极接地，公共源极低于地，仍可有正的 $V_{GS}$。

Use the stated ±12 V rails, 15 kΩ tail resistor, 22 kΩ drain resistors, $K_n=400\,\mathrm{\mu A/V^2}$, and $V_{TN}=0.8$ V. The slide's square-law convention includes the factor $1/2$ in each drain current. With both gates grounded for DC, $V_S=-V_{GS}$. A negative source voltage therefore allows positive gate-to-source voltage.

1. **从尾支路列等式 · Set up the tail equation.** 向下的尾电流 $(V_S+12)/15000=(12-V_{GS})/15000$ 等于 $2I_D$，因此 $0.0004(V_{GS}-0.8)^2=(12-V_{GS})/15000$。 The same tail current is the sum of the two equal square-law drain currents.
2. **先求过驱动 · Solve for overdrive.** 设 $x=V_{GS}-0.8$，电压以 V 代入，整理为 $6x^2+x-11.2=0$，两根约为 $+1.2855$ V 与 $-1.4521$ V。选 $x>0$ 的根才满足假设的导通平方律，所以 $V_{GS}=2.0855$ V、$V_S=-2.0855$ V。 The two quadratic roots include a negative overdrive. The conducting model requires positive overdrive, hence $V_{GS}=2.0855$ V.
3. **求电流与漏极电位 · Find current and drain voltage.** $I_D=200\,\mathrm{\mu A/V^2}(1.2855\,\mathrm{V})^2\approx330.48$ μA，$V_D=12-(330.48\,\mathrm{\mu A})(22\,\mathrm{k\Omega})\approx4.729$ V，$V_{DS}=4.729-(-2.085)\approx6.815$ V。 Each drain carries 330.48 μA, placing it at 4.729 V. The drain-to-source voltage is 6.815 V.
4. **验区与验流 · Check region and current.** $V_{DS}=6.815\,\mathrm{V}>V_{\mathrm{OV}}=1.2855\,\mathrm{V}$，符合饱和区。回代尾电阻得到约 661 μA，等于两支 330.48 μA 相加。每管 Q 点为 **$(330.48\,\mathrm{\mu A},\,6.815\,\mathrm{V})$**。 The drain-to-source voltage exceeds the overdrive. The resistor carries about 661 μA, in agreement with the sum of both branches.



<a id="diff-mode-halves"></a>

### 7.4 差模与共模输入如何叠加【必看】 · Decomposing Differential and Common Inputs

*课件 PDF 页 / Source PDF pp. 12–15、18–19*

固定直流 Q 点，先把任意两个小信号拆成两种标准激励。差模是两端各取一半、一正一负。共模是两端同取平均值。在线性的小信号范围内，分别求响应再相加。

At a fixed bias, split two small signals into standard drives. Differential drive applies equal and opposite halves. Common drive applies the average to both terminals. In a linearized circuit, solve each response and add them.

$$
v_{id}=v_1-v_2,\qquad v_{ic}=\frac{v_1+v_2}{2}
$$

$$
v_1=v_{ic}+\frac{v_{id}}2,\qquad v_2=v_{ic}-\frac{v_{id}}2
$$

![第 14 页差模驱动 / Differential drive from PDF p. 14](figures/fig-61.png)

![第 18 页共模驱动 / Common-mode drive from PDF p. 18](figures/fig-62.png)

| 激励 · Drive | 共发射极节点怎样动 · What the emitter node does | 集电极输出 · Collector response |
| --- | --- | --- |
| 差模 Differential $v_1=+v_{id}/2,\ v_2=-v_{id}/2$ | 两个发射极电流的**增量**相消，$i_{\mathrm{tail}}=0$，于是 $v_e=0$。 The emitter-current increments cancel. The common emitter node is an AC ground. | 左集电极降低，右集电极升高，$v_{od}=2v_{c1}$。 The collector increments are equal and opposite. |
| 共模 Common $v_1=v_2=v_{ic}$ | 两路增量同向，尾支路流 $2i_e$，$v_e=2i_eR_{EE}$。 The increments add and move the emitter node. | 理想对称时 $v_{c1}=v_{c2}$，差分相减为零。 Identical sides move together, so their difference is zero. |

**题目 / Problem**　分别给 (v₁,v₂)＝(1.2,0.8) mV 和 (1,0) mV。按左减右求差模电压与共模电压，画出两支基极各自的两部分激励。

Decompose both input pairs into common and differential components.

![题图 1 / Figure 1](figures/fig-61.png)

![题图 2 / Figure 2](figures/fig-62.png)

**分步解析 / Worked solution**

例如 $v_1=1.2$ mV、$v_2=0.8$ mV，对应 $v_{ic}=1.0$ mV 和 $v_{id}=0.4$ mV。输入是两份 1.0 mV 和一对 $\pm0.2$ mV 的叠加。若从一端输入 1 mV、另一端接地，仍可分为 0.5 mV 共模和 1 mV 差模。

For 1.2 mV and 0.8 mV, the common input is 1.0 mV and the differential input is 0.4 mV. Sum a shared 1.0 mV with opposite 0.2 mV increments. Driving one input with 1 mV and grounding the other produces both modes as well.



![差模与共模的左半电路 省略 r_o / Left half-circuits for differential and common drive with r_o omitted](figures/fig-63.png)

这两张图沿左右对称轴只画 $Q_1$。图 A 中，**没有尾电流增量**使发射极成为虚交流地。原电路中的 $V_E=-0.70$ V 是直流电位，仍参与偏置。图 B 中，尾电阻承受两支同向交流电流。若半电路只保留一支 $i_e$，用 $2R_{EE}$ 才有 $v_e=i_e(2R_{EE})$。从整机看，共模源同时驱动两个这样的输入，合并时应并联。

Both drawings keep the left transistor. In A the incremental tail current vanishes, making the emitter a virtual AC ground while the DC emitter bias is still −0.70 V in the worked example. In B the original tail carries two equal increments. Represent their combined voltage drop using one branch current through $2R_{EE}$. A common-mode source drives the two half-circuit inputs in parallel.

### 7.5 差模增益与两种端口电阻【必看】 · Differential Gain and Port Resistances

*课件 PDF 页 / Source PDF pp. 16–17*

![第 16 页差分对完整小信号模型 / Full differential small-signal model from PDF p. 16](figures/fig-64.png)

用第 4 章低频混合 π 模型，令 $g_m=I_C/V_T$、$r_\pi=\beta_0/g_m$。本章例题取室温近似 $V_T=25$ mV，并取 $\beta_0\approx\beta_F$。上图右侧的 $i_{b2}$ 箭头指向管外，与左侧箭头的参考方向相反。若两支都统一规定流入基极为正，差模时右支的电流增量取负值。在纯差模下，发射极是虚交流地，所以一侧的 $r_o$ 和 $R_C$ 都从集电极通向交流地。记 $R_X=R_C\parallel r_o$。若按课件例题取 $V_A\to\infty$，则 $r_o\to\infty$、$R_X=R_C$。

Use the low-frequency hybrid-pi model from Chapter 4. The examples use $V_T=25$ mV and $\beta_0\approx\beta_F$. The figure draws the right $i_{b2}$ arrow outward. If both base currents are instead referenced inward, the right increment is negative for positive differential input. Under pure differential drive, the common emitter is a virtual AC ground. Each collector then sees $R_X=R_C\parallel r_o$. The worked example neglects the Early effect, so $R_X=R_C$.

1. **先求单边电压 · Find one output first.** 左侧 $v_{be1}=v_{id}/2$，增量集电极电流为 $g_m(v_{id}/2)$。它让集电极下降，所以 $v_{c1}=-g_m R_X v_{id}/2$。右边则上升同样的幅度。 The left controlled current increases by $g_m v_{id}/2$, so the left voltage falls. The right output rises by the same amount.
2. **再选测量端口 · Choose the output port.** 只测左边，$A_{dd,\mathrm{SE}}=-g_m R_X/2$。若用差分端口，$v_{od}=v_{c1}-v_{c2}=2v_{c1}$，所以 $A_{dd}=-g_m R_X$。 Measuring just the left gives half of the differential-output gain. Subtracting the right output doubles the signal.
3. **求差模输入电阻 · Find differential input resistance.** 从两输入之间加浮地测试电压 $v_{id}$。左端流入 $i_{b1}=(v_{id}/2)/r_\pi$，同样大小的电流从右端流出。这个端口电流是 $i_{b1}$，因此 $R_{id}=v_{id}/i_{b1}=2r_\pi$。 A floating test source drives the two input nodes with equal and opposite currents. Divide its full voltage by its one loop current to obtain $2r_\pi$.
4. **求差模输出电阻 · Find differential output resistance.** 移去外接负载，输入交流置零，在两个集电极间加差模测试源。两边对称，公共发射极仍为虚交流地，每侧看入 $R_X$。测试电流串过两个等效电阻，得 $R_{od}=2R_X$。 Remove the load, zero the AC inputs, and apply a floating test between the collectors. Odd symmetry holds the common emitter at AC ground. The test current passes through the two $R_X$ paths in series.

#### 续算例题 15.1 和第 17 页练习 · Example 15.1 Continued and Slide p. 17

**题目 / Problem**　对称差分对每支 IC＝94.39 μA，β＝100，VT＝25 mV，RC＝REE＝75 kΩ，忽略 ro。求双端和左侧单端差模增益、差模输入和输出电阻。

Find both differential gains and the two differential port resistances.

![题图 1 / Figure 1](figures/fig-61.png)

**分步解析 / Worked solution**

取 7.2 的 $I_C=94.39\,\mathrm{\mu A}$。$g_m=94.39\,\mathrm{\mu A}/25\,\mathrm{mV}=3.776\,\mathrm{mS}$，$r_\pi=100/(3.776\,\mathrm{mS})=26.49\,\mathrm{k\Omega}$。$R_C=75$ kΩ 且忽略 $r_o$。于是 $A_{dd}=-3.776\,\mathrm{mS}\times75\,\mathrm{k\Omega}=-283.17$ V/V，即 **49.04 dB**，负号表示左减右的相位反转。$A_{dd,\mathrm{SE}}=-141.58$ V/V，$R_{id}=52.97$ kΩ，$R_{od}=150$ kΩ。

At $I_C=94.39$ μA, the small-signal parameters are 3.776 mS and 26.49 kΩ. With 75 kΩ collector resistors and infinite $r_o$, the differential gain is −283.17 V/V, or 49.04 dB in magnitude. The left single-ended gain is −141.58 V/V. The differential input and output resistances are 52.97 kΩ and 150 kΩ.



<a id="bridge"></a>

#### 差分负载为何折半 · Halving a bridged load

![补充图，差分输出跨接电阻的完整负载与半电路 / Differential bridge and half-circuit](figures/fig-65.png)

**读图 · Read the signs.** 两个菱形分别代表向下参考的 $+i$ 和 $-i$，其中 $i=g_m v_{id}/2$。$v$ 是左侧电压的代数值。若 $i>0$，左侧电压就为负。图中的负载箭头只规定电流的正方向。

The diamonds represent opposite current increments, each referenced downward. A positive left current produces a negative left voltage. The load-current arrow defines a reference direction.

**题目 / Problem**　在两集电极间交流跨接 150 kΩ，每侧 RC＝75 kΩ、gm＝3.776 mS，忽略 ro。求差模半电路负载和双端增益。

Find the half-circuit load and gain with a bridging resistor.

![题图 1 / Figure 1](figures/fig-65.png)

**分步解析 / Worked solution**

**带载变化题 · Loaded variant.** 若通过隔直方式把 $R_L=150\,\mathrm{k\Omega}$ 接在两个输出端之间，中频两端分别为 $+v$ 与 $-v$，负载两端相差 $2v$。从一侧看，电流为 $2v/R_L$，等效负载就是 $R_L/2=75\,\mathrm{k\Omega}$。于是每侧 $R_X$ 再并一个 75 kΩ，差模增益降为 **−141.58 V/V**。也可用开路差模增益乘差分输出端的分压 $R_L/(R_{od}+R_L)=1/2$ 验算。

Connect a 150 kΩ load between the outputs through DC blocking that is negligible at midband. The load sees twice the voltage of either side under differential drive, so it contributes 75 kΩ per half. The differential gain is halved to −141.58 V/V. The output divider formed by the 150 kΩ output resistance and the 150 kΩ load gives the same result.



### 7.6 共模增益与共模输入电阻【必看】 · Common-Mode Gain and Input Resistance

*课件 PDF 页 / Source PDF pp. 20–22*

![第 20 页共模完整小信号模型 / Full common-mode small-signal model from PDF p. 20](figures/fig-66.png)

按课件推导先忽略 $r_o$。两基极同升 $v_{ic}$，两支基极增量均为 $i_b$。从一个基极走向地，先经过 $r_\pi$ 到共发射极节点，再经尾支路到交流地。原电路的尾电阻流过 $2(\beta_0+1)i_b$，因此 $v_e=2(\beta_0+1)i_bR_{EE}$。两端电位同时上升时，真正推动集电极增量电流的是差值 $v_{be}=v_{ic}-v_e$。$R_{EE}$ 足够大时，$v_e$ 接近 $v_{ic}$，差值很小。

Neglect $r_o$ as in the slide derivation. Both bases see $v_{ic}$ and draw the same $i_b$. The tail resistor carries the sum $2(\beta_0+1)i_b$. As the emitter follows the input, it reduces $v_{be}=v_{ic}-v_e$ and therefore reduces the current change. A large tail resistance makes that local feedback stronger.

$$
\begin{aligned}
v_{ic}&=i_b[r_\pi+2(\beta_0+1)R_{EE}],\\
\frac{v_e}{v_{ic}}&=\frac{2(\beta_0+1)R_{EE}}{r_\pi+2(\beta_0+1)R_{EE}},\\
A_{cm,\mathrm{SE}}=\frac{v_{c1}}{v_{ic}}
&=-\frac{\beta_0 R_C}{r_\pi+2(\beta_0+1)R_{EE}}
\approx-\frac{R_C}{2R_{EE}},\\
R_{ic}=\frac{v_{ic}}{2i_b}
&=\frac{r_\pi+2(\beta_0+1)R_{EE}}2 .
\end{aligned}
$$

共模增益近似式要求 $2(\beta_0+1)R_{EE}\gg r_\pi$ 且 $\beta_0\gg1$。用测试源测 $R_{ic}$ 时，把两输入短接在一起并相对地驱动，电源总共供 $2i_b$，所以要除以 2。若题目问单个基极在两侧共模激励下的 $v_{ic}/i_b$，则结果是 $2R_{ic}$。理想匹配时两个集电极的共模响应一样，其差分增益 $A_{dc}=v_{od}/v_{ic}$ 为零，即使每个单端输出还有共模变化。

The gain approximation requires a dominant tail term and large $\beta_0$. To measure $R_{ic}$, tie the inputs together and apply one voltage relative to ground, supplying a total current of $2i_b$. The ratio for one branch alone is twice as large. With ideal symmetry, both collectors respond equally and the common-to-differential gain $A_{dc}=v_{od}/v_{ic}$ is zero.

### 7.7 CMRR 与共模练习【必看】 · Common-Mode Rejection and Worked Practice

*课件 PDF 页 / Source PDF pp. 23–24*

CMRR 衡量同一个输出端对差模信号的增益比对共模信号大多少。课件采用左侧**单端**输出，所以分子用 $A_{dd,\mathrm{SE}}=A_{dd}/2$，分母用 $A_{cm,\mathrm{SE}}$。第 21 页的负号表示共模输入上升时单个集电极下降，第 23 页的正值 $R_C/(2R_{EE})$ 表示这个增益的幅值。两种模式的增益应在同一输出端定义。

CMRR compares differential and common gain at the same output. The slides use the left single-ended output, so use $A_{dd}/2$ in the numerator. Page 21 gives the signed common-mode gain. Page 23 uses its magnitude in the approximation. A rising common input lowers the voltage of either collector in this circuit.

$$
\mathrm{CMRR}_{\mathrm{SE}}
=\left|\frac{A_{dd,\mathrm{SE}}}{A_{cm,\mathrm{SE}}}\right|
=\frac{r_\pi+2(\beta_0+1)R_{EE}}{2r_\pi}
\approx g_mR_{EE}
$$

$$
\mathrm{CMRR}_{\mathrm{dB}}=20\log_{10}(\mathrm{CMRR})
$$

对于两个输入都接在 0 V 直流电位的电阻尾 BJT，$\beta_F$ 大时 $I_C\approx I_E$，因为 $I_E=I_C+I_B$ 且 $I_B=I_C/\beta_F$。利用 $2I_E R_{EE}=V_{EE}-V_{BE}$，可得 $g_mR_{EE}\approx(V_{EE}-V_{BE})/(2V_T)$。取 $V_T=25$ mV，线性比值约为 $20[(V_{EE}-V_{BE})/(1\,\mathrm{V})]$，$V_{EE}$ 远大于 $V_{BE}$ 时还可忽略后者。如果改用理想对称的差分输出，共模增益为零，模型给无穷大的 CMRR。实际两管或两负载失配会使共模转为差分输出。

With a resistor tail and both DC inputs grounded, large $\beta_F$ gives $I_C\approx I_E$ because the base current is small. Combining the tail equation with $g_m=I_C/V_T$ gives the estimate $(V_{EE}-V_{BE})/(2V_T)$. At 25 mV, this is about 20 times the tail resistor's DC voltage drop expressed in volts. For a perfectly symmetric differential output, common-mode output cancels and the ideal CMRR is infinite. Mismatched devices or loads can convert common signal to differential output.

#### 第 24 页 三项计算连起来 · Slide p. 24 in Three Steps

**题目 / Problem**　两侧 RC 与尾电阻均为 75 kΩ，β＝100，rπ＝26.486 kΩ，忽略 ro。求共模增益、共模输入电阻与左端 CMRR，再求输入为 1.2 mV 和 0.8 mV 时两侧输出及其差值。

Compute common-mode quantities, single-ended rejection and the response to mixed inputs.

![题图 1 / Figure 1](figures/fig-61.png)

**分步解析 / Worked solution**

继续使用例 15.1 的 $\beta_0=100$、$R_{EE}=R_C=75$ kΩ、$r_\pi=26.486$ kΩ。

Continue with $\beta_0=100$, equal 75 kΩ tail and collector resistances, and $r_\pi=26.486$ kΩ.

1. **算一个共同分母 · Compute the shared denominator.** $D=r_\pi+2(\beta_0+1)R_{EE}=26.486\,\mathrm{k\Omega}+2(101)(75\,\mathrm{k\Omega})=15.176486\,\mathrm{M\Omega}$。 This is the resistance in the common-mode half-circuit seen from one base.
2. **算共模增益和输入电阻 · Find common gain and input resistance.** $A_{cm,\mathrm{SE}}=-100(75\,\mathrm{k\Omega})/D=-0.4942$ V/V，$R_{ic}=D/2=7.588$ MΩ。近似增益 −0.50 与较完整结果接近。 Divide −7.50 MΩ by $D$ for gain. Halve $D$ because the common source feeds both inputs.
3. **算相同输出端的抑制比 · Compare gains at one output.** $|-141.58/(-0.4942)|\approx286.5$，取 $20\log_{10}(286.5)$ 得 **49.14 dB**。如果用 −283.17 作为分子，就混用了两个测量端口，会多算约 6.02 dB。 The left single-ended differential gain gives a ratio of 286.5, or 49.14 dB. Using the differential-output gain with the single-ended common gain would add 6.02 dB.

**回到 7.4 的混合输入 · Return to the mixed input.** 对 $v_1=1.2$ mV、$v_2=0.8$ mV，$v_{id}=0.4$ mV、$v_{ic}=1$ mV。左集电极响应 $-141.58(0.4\,\mathrm{mV})-0.4942(1\,\mathrm{mV})\approx-57.13$ mV。右集电极响应约 $+56.14$ mV，共模在相减时抵消，故 $v_{od}\approx-113.27$ mV。这里的输出数值是相对 Q 点的变化。

For the mixed input, the left collector includes −56.63 mV from differential drive and −0.494 mV from common drive. The right includes +56.63 mV and the same −0.494 mV. Subtracting gives about −113.27 mV, with the common part canceled. These voltages are increments around the DC bias.



<a id="diff-pair-design"></a>

### 7.8 由 46 dB 和 1 MΩ 反推元件值【暂时跳过】 · Designing from 46 dB and 1 MΩ

*课件 PDF 页 / Source PDF p. 25*

![第 25 页设计题电路 / Design circuit from PDF p. 25](figures/fig-67.png)

**题目 / Problem**　±12 V，β＝100，VT＝25 mV，VBE＝0.70 V，双端差模增益幅值 46 dB，Rid＝1 MΩ。忽略 Early 效应与外接负载。反求 RC、REE 并核对偏置与增益。

Design the collector and tail resistors, then verify bias and gain.

![题图 1 / Figure 1](figures/fig-67.png)

**分步解析 / Worked solution**

题给 $V_{CC}=V_{EE}=12$ V、$\beta_F=100$、$V_T=25$ mV，要求差模增益幅值为 46 dB、$R_{id}=1$ MΩ。求每侧 $R_C$ 和共用的 $R_{EE}$。按图把增益理解为两输出端相减的 $A_{dd}$，取 $\beta_0\approx100$、$V_{BE}\approx0.70$ V，忽略 Early 效应与外接负载。

The circuit uses ±12 V rails, $\beta_F=100$, and $V_T=25$ mV. The targets are 46 dB of differential-output gain and 1 MΩ of differential input resistance. Find each collector resistor and the shared tail resistor. Use $\beta_0\approx100$, $V_{BE}\approx0.70$ V, and neglect the Early effect and external loading.

1. **用输入阻抗定电流 · Set the current from input resistance.** 两输入之间的电阻为 $2r_\pi$，所以每边 $r_\pi=500$ kΩ。由 $g_m=\beta_0/r_\pi=0.200$ mS，得到每管 $I_C=g_m V_T=5.00$ μA。 The input requirement fixes $r_\pi$, then $g_m$, then the collector current per transistor.
2. **从每管电流回到尾电阻 · Size the tail resistor.** $I_E=I_C/\alpha_F=5.05$ μA，$I_T=2I_E=10.10$ μA。尾电阻需降 $12-0.70=11.30$ V，所以 $R_{EE}=11.30\,\mathrm V/(10.10\,\mathrm{\mu A})=1.119$ MΩ。 Divide the 11.30 V DC tail drop by the total 10.10 μA to obtain the shared resistor.
3. **把 dB 换成倍数再定集电极电阻 · Convert decibels before choosing the load.** $\lvert A_{dd}\rvert=10^{46/20}=199.526$ V/V。$R_C=\lvert A_{dd}\rvert/g_m=997.6$ kΩ，约 **1.00 MΩ**。电阻取正值，用左减右的符号约定回代时，增益为 −199.526 V/V。 A 46 dB voltage gain corresponds to a magnitude of 199.526. The positive resistor is 997.6 kΩ and the signed gain is negative with the slide's output polarity.
4. **检查直流和规格 · Verify bias and targets.** $V_C=12-(5.00\,\mathrm{\mu A})(997.6\,\mathrm{k\Omega})\approx7.012$ V，高于 $V_B=0$ V。$V_{CE}\approx7.712$ V，所以有源区假设自洽。再算 $2\beta_0/g_m=1$ MΩ 和 $20\log_{10}(g_mR_C)=46$ dB，均回到题给规格。 The collector sits above the base and $V_{CE}$ is about 7.712 V. Substitution recovers both the input resistance and voltage-gain targets.

这里算的是课件模型下的名义阻值。若计入 $r_o$ 或仪器输入负载，差模等效每边见到的是并联后的电阻，实际增益幅值会下降。

These are nominal values for the slide model. Finite $r_o$ or an instrument load reduces the effective resistance seen by either side and lowers the gain magnitude.



### 7.9 尾电流源与 MOS 半电路【速看】 · Tail Current Bias and MOS Half-Circuits

*课件 PDF 页 / Source PDF pp. 35–39 · 尾电流源与补充比较 / Tail current sources and comparison*

![尾电阻与理想尾电流源原理图 / Resistor tail and ideal current sink schematic](figures/fig-68.png)

并排比较图 A 和 B。A 中尾电流的直流值由电源、电位和电阻共同决定。若两个输入的直流共模电位一起升高，在 $V_{BE}$ 近似固定的模型里，共发射极也升高，尾电流随电阻压降增大。B 中恒流下拉支路直接设定 $I_T$。只要电流源和输入管还有足够的直流压降维持工作，匹配两管在平衡时各分 $I_T/2$。小信号分析时，理想独立电流源的增量为零，尾支路等效开路。实际电流源以有限的小信号输出电阻 $r_{\mathrm{tail}}$ 近似。

Compare A and B. The resistor tail sets DC current through its voltage drop. If both DC inputs rise, the shared emitter voltage rises and increases the resistor current. The current sink sets $I_T$ directly. Matched branches divide it by two when both the sink and the input devices have enough voltage headroom. An ideal independent DC sink is open in the incremental circuit. A real sink has finite small-signal output resistance $r_{\mathrm{tail}}$.

**题目 / Problem**　双电源 ±15 V，RC＝75 kΩ，β＝100，VT＝25 mV。保持尾电流 190.67 μA，改用输出电阻 1 MΩ 的尾电流源。忽略输入管 ro，求双端差模增益、单端共模增益和单端 CMRR。

Replace the tail resistor by a practical sink. Recalculate gain and rejection.

![题图 1 / Figure 1](figures/fig-68.png)

**分步解析 / Worked solution**

**变化题 · Bias variant.** 保持例 15.1 的 $R_C$ 与 $I_T=190.67$ μA，把尾电阻改成一只输出电阻 $r_{\mathrm{tail}}=1$ MΩ 的电流源，并设它在新电路中仍给出这个直流电流。$I_C$ 与 $g_m$ 近似保持相同，所以纯差模增益仍约 −283.17 V/V。在共模半电路用 $2r_{\mathrm{tail}}$，得单端共模增益 $-100(75\,\mathrm{k\Omega})/[26.486\,\mathrm{k\Omega}+2(101)(1\,\mathrm{M\Omega})]\approx -0.0371$ V/V，单端 CMRR 约 **71.63 dB**。这是保持同一 Q 点并忽略晶体管 $r_o$ 的比较。

Replace the tail resistor by a sink with 1 MΩ of incremental resistance while keeping 190.67 μA of DC tail current and the original collector loads. The bias current per transistor and $g_m$ stay approximately the same. Differential gain is still about −283.17 V/V. Using $2r_{\mathrm{tail}}$ in the common-mode half gives −0.0371 V/V and about 71.63 dB of single-ended CMRR in the stated model.



**题目 / Problem**　图示 NMOS 差分对 RD＝22 kΩ，RSS＝15 kΩ，Kn＝400 μA/V²，过驱动 1.2855 V。忽略体效应、栅漏电及调制。画差模和共模半电路，求双端差模及单端共模增益。

Draw the two MOS half-circuits and calculate both gains.

![题图 1 / Figure 1](figures/fig-60.png)

**分步解析 / Worked solution**

**迁移到 NMOS · Transfer to NMOS.** 对 7.3 的两管，在低频忽略栅极电流、体效应和沟道长度调制。纯差模的公共源节点为虚交流地，半电路等价于源极接交流地的共源级。$g_m=K_nV_{\mathrm{OV}}=0.5142$ mS，每侧看到 22 kΩ，所以 $v_{od}/v_{id}=-g_mR_D\approx-11.31$ V/V。纯共模时半电路看见 $2R_{SS}$，按共源退化有 $v_{d1}/v_{ic}=-g_mR_D/(1+2g_mR_{SS})\approx-0.689$ V/V。两个漏极仍同向运动。理想低频栅极模型给无穷大的输入阻抗，若实际电路加栅极偏置电阻，输入阻抗由其接法决定。

For the p. 10 NMOS pair, neglect gate leakage, body effect, and channel-length modulation. Under differential drive the common source is at AC ground, and each half is a common-source stage. With $g_m=0.5142$ mS, the differential gain is about −11.31 V/V. Under common drive, set the half-circuit source resistance to $2R_{SS}$, which gives approximately −0.689 V/V at one drain. Both drains move together. The ideal low-frequency gate draws no current, while external gate bias resistors can set the actual input resistance.



[↑ 返回目录 · Contents](#toc)

---

### 7.10 从整图画出三张半电路【必看】 · Drawing three half-circuits

*课件 PDF 页 / Source PDF pp. 26–29*

![对称展开 / Symmetric construction](figures/fig-69.png)

*图 7-27　对称展开 / Symmetric construction*

先画对称轴。共用的尾电阻拆成两只 $2R_{EE}$ 并联，因为两只并联要还原成 $R_{EE}$。电源可以左右各画一次，电压值保持原值。直流平衡时，两边各流一半尾电流。

![差模虚地 / Differential virtual ground](figures/fig-70.png)

*图 7-28　差模虚地 / Differential virtual ground*

**差模**　左输入 $+v_{id}/2$，右输入 $-v_{id}/2$。公共节点的电压增量既要等于自身又要等于自身的相反数，只能为零。将对称轴上的节点接交流地。若两边各自还有发射极电阻，必须保留它们。

![共模开路 / Common-mode open circuit](figures/fig-71.png)

*图 7-29　共模开路 / Common-mode open circuit*

**共模**　两个输入都加 $v_{ic}$，对应节点等电位，左右之间没有横向增量电流，沿对称轴断开横向连线。每侧仍经 $2R_{EE}$ 到交流地。不要把整条尾支路都删掉。

**English**　Start with a symmetric drawing. Under opposite excitation the symmetry plane is an AC ground. Under equal excitation no current crosses it. Preserve each side's own components and the doubled share of the common tail resistor.

### 7.11 带发射极电阻的差分对【必看】 · Emitter degeneration

*课件 PDF 页 / Source PDF pp. 30–32*

**题目 / Problem**　电源 ±22 V，β＝150，RC＝REE＝200 kΩ，两支各串 2 kΩ。VBE＝0.7 V、VT＝25 mV。画三张半电路，求 Q 点、双端差模增益、左侧共模增益和单端 CMRR。

Draw the DC and signal half-circuits. Determine the bias, gains and rejection.

![题图 1 / Figure 1](figures/fig-72.png)

**分步解析 / Worked solution**

**题目**　±22 V，β 为 150，$R_C=R_{EE}=200\,\mathrm{k\Omega}$，每个发射极串 $R_1=2\,\mathrm{k\Omega}$。求 Q 点、双端差模和单端共模增益。

![直流、共模和差模三种接法 / DC, common and differential paths](figures/fig-73.png)

*图 7-31　直流、共模和差模三种接法 / DC, common and differential paths*

1. 直流从 −0.7 V 到 −22 V 有 21.3 V，半边电阻 $2+400=402\,\mathrm{k\Omega}$。$I_C=(150/151)(21.3/402\,\mathrm{k\Omega})=52.6\,\mathrm{\mu A}$，$V_{CE}=22-0.0526\times200+0.7=12.18\,\mathrm V$。
2. $r_\pi=\beta V_T/I_C=71.3\,\mathrm{k\Omega}$。由基极回路 $v_b=i_b r_\pi+(\beta+1)i_bR_s$，集电极 $v_c=-\beta i_bR_C$。所以每种模式只需选对 $R_s$。
3. 差模时 $R_s=2\,\mathrm{k\Omega}$，左右输出相减消去输入的 1/2，$A_{dd}=-150\times200/(71.3+151\times2)=-80.4$。若只读左端则为 −40.2。
4. 共模时 $R_s=402\,\mathrm{k\Omega}$，$A_{cm,SE}=-30000/(71.3+151\times402)=-0.494$。同一左端的抑制比约 $40.2/0.494=81.4$，即 38.2 dB。

![计算核对 / Checking the denominator](figures/fig-74.png)

*图 7-32　计算核对 / Checking the denominator*

**为什么不能套 $-g_mR_C$？**　发射极电流增大时，2 kΩ 上电压也升高，抵消一部分基极电压变化。只有 $R_1$ 可忽略时，整个输入增量才近似落在基射结上。

**English**　Use the same base-loop equation for both modes. The private 2 kΩ resistor remains under differential excitation. In common mode add twice the shared tail resistance. Compare gains at the same output for CMRR.



### 7.12 共模直流输入能升到多高【速看】 · Positive common-mode limit

*课件 PDF 页 / Source PDF pp. 33–34*

![共模输入上限 / Upper limit](figures/fig-75.png)

*图 7-33　共模输入上限 / Upper limit*

**题目 / Problem**　两基极同时升高，VCC＝VEE＝15 V，RC＝REE，VBE＝0.70 V，α≈1。以基极与集电极等电位为边界，求允许的正共模输入上限。

Derive and evaluate the positive common-mode input limit.

![题图 1 / Figure 1](figures/fig-76.png)

**分步解析 / Worked solution**

两输入一起升高会同时产生两个效果，基极电位上升，集电极电流增大使集电极电位下降。两者相遇时集电结刚好不再反偏。无独立发射极电阻时，令 $k=\alpha R_C/(2R_{EE})$。

$$
V_{IC}\le V_C=V_{CC}-k(V_{IC}-V_{BE}+V_{EE})
\quad\Rightarrow\quad V_{IC,\max}=\frac{V_{CC}-k(V_{EE}-V_{BE})}{1+k}.
$$

![等电阻练习 / Equal resistors](figures/fig-76.png)

*图 7-34　等电阻练习 / Equal resistors*

**代入**　±15 V，$R_C=R_{EE}$，$\alpha\approx1$，则 $k=0.5$。上限为 $(15-0.5\times14.3)/1.5=5.23\,\mathrm V$。回代电阻压降约 9.77 V，集电极恰为 5.23 V。这是正向上限，负向还要另查截止或电流源的最小工作压降。

**English**　At the positive boundary the collector meets the rising base. Include the change in tail current with common-mode input. The result is about +5.23 V for equal collector and tail resistors.



<a id="practice-7-13"></a>

### 7.13 电流源偏置与端口电阻【速看】 · Current-source bias and ports

> **专项练习 01**　画直流、差模、共模三张半电路。先求 Q 点，再用同一输出端的两种增益求 CMRR。  
> Draw all three half-circuits and compare gains at the same output.　[↑ 复习重点](#priorities)

*课件 PDF 页 / Source PDF pp. 35–43*

**题目 / Problem**　P15.8。±15 V，尾电流 400 μA，尾源输出电阻 270 kΩ，RC＝47 kΩ，β＝100，VT＝25 mV，VBE＝0.7 V，VA 趋于无穷。画直流、差模、共模半电路，求 Q 点、双端差模及单端共模增益、两种模式的输入输出电阻与单端 CMRR。若 VA＝50 V，差模增益怎样变化？

Draw the three half-circuits, find the bias, gains, port resistances and CMRR. Repeat the differential gain for a finite Early voltage.

![题图 1 / Figure 1](figures/fig-78.png)

**分步解析 / Worked solution**

![BJT、MOS 与实际电流源模型 / Practical tail sources](figures/fig-77.png)

*图 7-39　BJT、MOS 与实际电流源模型 / Practical tail sources*

理想电压源固定电压、内阻为零。理想电流源固定电流、增量电阻无限大。课件以 LM134/234/334 为实际器件例子。实际电流源需要足够端电压，交流下有有限输出电阻。直流半电路保留一半偏置电流，交流共模半电路保留两倍输出电阻。两者用于不同计算。

![原题 P15.8 / Complete exercise](figures/fig-78.png)

*图 7-40　原题 P15.8 / Complete exercise*

**已知**　±15 V，尾电流 400 μA，电流源增量电阻 270 kΩ，β 为 100，$R_C=47\,\mathrm{k\Omega}$，忽略输入管 Early 效应，取热电压 25 mV。

![第一步，直流 / Step 1, DC](figures/fig-79.png)

*图 7-41　第一步，直流 / Step 1, DC*

每支 $I_E=200\,\mathrm{\mu A}$，$I_C=198.02\,\mathrm{\mu A}$。$V_C=15-0.19802\times47=5.69\,\mathrm V$，$V_{CE}=6.39\,\mathrm V$。$g_m=7.921\,\mathrm{mS}$，$r_\pi=12.625\,\mathrm{k\Omega}$。

![第二步，差模 / Step 2, differential drive](figures/fig-80.png)

*图 7-42　第二步，差模 / Step 2, differential drive*

发射极虚地，$A_{dd}=-g_mR_C=-372.28$，左单端 −186.14。差模输入端之间 $R_{id}=2r_\pi=25.25\,\mathrm{k\Omega}$；两集电极之间 $R_{od}=2R_C=94\,\mathrm{k\Omega}$。**变化题**　若 $V_A=50\,\mathrm V$，则 $r_o\approx252.5\,\mathrm{k\Omega}$，每边负载变为 $47\parallel252.5=39.62\,\mathrm{k\Omega}$，双端增益约 −314。

![第三步，共模 / Step 3, common drive](figures/fig-81.png)

*图 7-43　第三步，共模 / Step 3, common drive*

每边发射极对地 540 kΩ，基极看入 $12.625+101\times540=54552.625\,\mathrm{k\Omega}$。两基极并接后的 $R_{ic}=27.28\,\mathrm{M\Omega}$。$A_{cm,SE}=-4700/54552.625=-0.0862$，所以单端 CMRR 约 2161，即 66.7 dB。输入置零后，单侧输出看入 47 kΩ；若共模测试将两个集电极并接，得到 23.5 kΩ。标明测试端口即可区分。

**English**　A real sink fixes DC current approximately and has a finite incremental resistance. Under differential drive the two input resistances appear in series. Under common drive the tied inputs appear in parallel. Always specify whether the output test uses one collector or a pair.



### 7.14 由输入电阻和抑制比反推尾源【暂时跳过】 · Reverse design

*课件 PDF 页 / Source PDF pp. 44*

![设计题 / Tail-source design](figures/fig-82.png)

*图 7-44　设计题 / Tail-source design*

**题目 / Problem**　要求 Rid＝5 MΩ、β＝100、VT＝25 mV，单端 CMRR＝100 dB。求总尾电流与尾电流源所需的小信号输出电阻。

Design the bias current and sink output resistance.

![题图 1 / Figure 1](figures/fig-82.png)

**分步解析 / Worked solution**

要求 $R_{id}=5\,\mathrm{M\Omega}$，β 为 100，CMRR 为 100 dB。采用 7.7 的单端定义。

1. 每支 $r_\pi=2.5\,\mathrm{M\Omega}$，$I_C=\beta V_T/r_\pi=1\,\mathrm{\mu A}$。两支发射极电流相加得 $I_{EE}=2(101/100)I_C=2.02\,\mathrm{\mu A}$。
2. 先把 100 dB 还原成 $10^{100/20}=10^5$。由两种增益相除，$\mathrm{CMRR}_{SE}=1/2+(\beta+1)R_{EE}/r_\pi$。
3. 得 $R_{EE}=(100000-0.5)\times2.5\,\mathrm{M\Omega}/101\approx2.48\,\mathrm{G\Omega}$。这里的 GΩ 是电流源的小信号输出电阻，不能用它乘尾电流求直流压降。

**English**　Infer the collector current from half the differential input resistance. Convert decibels to a linear ratio before solving for the tail source's incremental resistance.



<a id="practice-7-15"></a>

### 7.15 横跨两侧的电阻怎样拆【暂时跳过】 · Bridged differential pair

> **专项练习 02**　遮住答案，分别画出 1 MΩ 和 5 kΩ 跨接电阻的差模、共模接法。解释为什么差模取一半，而共模可移除。  
> Halve each bridge in differential mode and remove it in common mode.　[↑ 复习重点](#priorities)

*课件 PDF 页 / Source PDF pp. 45–47*

**题目 / Problem**　双电源 ±16 V，两独立电流源各 100 μA、输出电阻各 600 kΩ。β＝100、VBE＝0.70 V、VT＝25 mV。RC 各 100 kΩ，集电极间跨 1 MΩ，发射极间跨 5 kΩ。画两种半电路，求 Q 点、双端差模和单端共模增益。

Draw both half-circuits and compute the operating point and gains.

![题图 1 / Figure 1](figures/fig-83.png)

**分步解析 / Worked solution**

![双电流源与两条跨接电阻 / Two sinks and two bridges](figures/fig-83.png)

*图 7-45　双电流源与两条跨接电阻 / Two sinks and two bridges*

**题目**　±16 V，两个独立电流源各 100 μA，输出电阻各 600 kΩ。β 为 100，每个集电极接 100 kΩ，两集电极之间跨 1 MΩ，两发射极之间跨 5 kΩ。

![对称轴断开和接地的区别 / Open plane versus ground](figures/fig-84.png)

*图 7-46　对称轴断开和接地的区别 / Open plane versus ground*

1. 静态平衡，两条跨接电阻无电流。每边已各有一只电流源，不能再除以二。$I_C=99.0\,\mathrm{\mu A}$，$V_{CE}=16-9.90+0.7=6.8\,\mathrm V$，$r_\pi=25.25\,\mathrm{k\Omega}$。
2. 共模也无横向电流，移除两条跨接电阻。独立尾源仍各为 600 kΩ，$A_{cm,SE}=-100\times100/(25.25+101\times600)\approx-0.165$。
3. 差模把跨接电阻中点接交流地，半边分别看到 500 kΩ 和 2.5 kΩ。于是 $R'_L=100\parallel500=83.33\,\mathrm{k\Omega}$，$R_s=600\parallel2.5=2.49\,\mathrm{k\Omega}$。
4. $A_{dd}=-100\times83.33/(25.25+101\times2.49)\approx-30.1$。对比 7.10，共用对地电阻拆成并联支路要乘二，横跨两侧的电阻从中点切开要除二。

![末页数值对照 / Final numerical check](figures/fig-85.png)

*图 7-47　末页数值对照 / Final numerical check*

**English**　Each sink already biases one branch. A bridge carries zero common-mode current. Under differential drive its midpoint is a virtual ground, so each half sees half the bridge resistance. This differs from splitting a shared tail resistor into parallel branches.



<a id="chapter-08"></a>

## 8 运放内部电路的演进 · Evolution of Operational Amplifiers

> **[期末范围 · Final Exam](#final-exam)**　先画出每一级，再沿连线核对电流方向和增益符号。

原课件 / Source PDF · 8_OpAmpEval_II (1).pdf · 33 页 / pages

### 8.1 先沿信号走一遍【速看】 · Signal polarity

*课件 PDF 页 / Source PDF pp. 1–5*

第 7 章的差分对把两个输入之差变成两路反向变化的电流。现在只取右支路的电压，驱动一只 PNP 共射管，最后从它的集电极取单端输出。先把负电源写成 $-V_{EE}$，其中 $V_{EE}$ 表示正的幅值。

![两级原型与输入位置 / Two-stage prototype](figures/fig-86.png)

*图 8-04　两级原型与输入位置 / Two-stage prototype*

**题目 / Problem**　固定输入平均值，使右侧 v₁ 略升、左侧 v₂ 略降。依次判断 Q₂ 电流、Q₂ 集电极电压、Q₃ 电流、输出电压的变化方向。若改接另一集电极呢？

Trace the signal polarity and repeat with the opposite collector.

![题图 1 / Figure 1](figures/fig-86.png)

**分步解析 / Worked solution**

**读图练习**　遮住正负号，设 $v_{id}=v_1-v_2$ 增大，平均电压保持不变。

1. 右边 Q2 的基极上升，尾电流总量基本不变，Q2 多分到一些电流，Q1 少分到一些。
2. 右侧电阻压降增大，Q2 集电极电压下降。这也是 Q3 的基极电压。
3. PNP 的发射极接正电源，基极越低，$V_{EB3}$ 越大。Q3 向输出送出更多电流，电阻 R 上压降增大，输出升高。因此图中的 $v_1$ 是同相端。改从左侧驱动 Q3，符号就反过来。

**English**　Follow the wire from the right collector. Increasing the right input steers current into Q2, pulling the base of the PNP down. Its emitter stays fixed, so it supplies more current and the output rises. Swapping collectors reverses the sign.



### 8.2 静态工作点与基极电流【必看】 · DC bias and base loading

*课件 PDF 页 / Source PDF pp. 6–9*

**题目 / Problem**　两输入接地，要求零静态输出。±15 V，尾电流 150 μA，RC＝10 kΩ，R＝20 kΩ，β＝100。求三管工作点，计入 Q₃ 基极分流，并核对 VEB3＝0.700 V 是否自洽。

Compute all bias points and check the PNP voltage assumption.

![题图 1 / Figure 1](figures/fig-86.png)

**分步解析 / Worked solution**

![从输出反推偏置 / Working backwards from the output](figures/fig-87.png)

*图 8-07　从输出反推偏置 / Working backwards from the output*

**例题**　两输入接地，希望静态输出为零。双电源为 ±15 V，尾电流 150 μA，两个集电极电阻各 10 kΩ，输出电阻 R 为 20 kΩ，各管 β 为 100。检查这个设计是否自洽。

1. 先看输出电阻下端。上端是 0 V，下端是 −15 V，故 $I_{C3}=15/20\,\mathrm{k\Omega}=0.75\,\mathrm{mA}$，$I_{B3}=7.5\,\mathrm{\mu A}$。Q3 的 $V_{EC3}=15\,\mathrm V$。
2. 对称分流得到 $I_{E1}=I_{E2}=75\,\mathrm{\mu A}$。乘 $\alpha=100/101$ 得每支集电极电流 74.26 μA。发射极约 −0.70 V。
3. 左电阻独自供电，$V_{C1}=15-0.7426=14.2574\,\mathrm V$。右边 PNP 基极也向节点送电流，所以 $I_{RC2}+I_{B3}=I_{C2}$，右电阻只需供 66.76 μA。得 $V_{C2}=14.3324\,\mathrm V$。
4. 分别减去 −0.70 V，得 $V_{CE1}\approx14.96\,\mathrm V$、$V_{CE2}\approx15.03\,\mathrm V$。两管集电极均高于基极，满足正向放大条件。

![例题参数与近似 / Bias example](figures/fig-88.png)

*图 8-09　例题参数与近似 / Bias example*

**反算检查**　上述工作点要求 $V_{EB3}=0.668\,\mathrm V$。若把 0.700 V 当严格给定值，又要求零输出，右侧应选 $R_C=0.700/66.76\,\mathrm{\mu A}\approx10.49\,\mathrm{k\Omega}$。粗算时忽略基极电流和 α 与 1 的差别，两边都会得到约 14.95 V。答题时说明采用哪种近似。

**English**　At zero output the resistor still has 15 V across it. The PNP base supplies part of Q2's collector current, so subtract its current before computing the resistor drop. A fixed 0.700 V junction drop and a 10 kΩ resistor cannot both give exactly the target bias under this model.



### 8.3 差模、共模和级间负载【必看】 · Differential gain and loading

*课件 PDF 页 / Source PDF pp. 10–16*

![差模半电路 / Differential half-circuit](figures/fig-89.png)

*图 8-11　差模半电路 / Differential half-circuit*

在偏置点附近，理想直流电源短接到交流地，恒流源的小信号支路开路。差模激励使两个基极分别变化 $\pm v_{id}/2$，公共发射极近似不动。Q2 的电流增量为 $g_{m2}v_{id}/2$。Q3 发射极也是交流地，故从基极看进去，$r_{\pi3}$ 与 $R_C$ 并联。

$$
A_1=-\tfrac12 g_{m2}(R_C\parallel r_{\pi3}),\qquad A_2=-g_{m3}R,\qquad A_{dm}=A_1A_2.
$$

![输入、输出与共模通路 / Port resistances and common mode](figures/fig-90.png)

*图 8-12　输入、输出与共模通路 / Port resistances and common mode*

两基极间要依次穿过两个 $r_\pi$，所以 $R_{id}=2r_{\pi2}$。输出端向上看见 $r_{o3}$，向下看见 R，故 $R_{out}=R\parallel r_{o3}$。若计入 Early 效应，第二级增益中的 R 也要换成这个并联值。

**推导课件中的 560**　取 $V_T=25\,\mathrm{mV}$，先忽略基极直流负载。由 $I_{C2}R_C\approx0.7$ 得 $g_{m2}R_C=28$，由 $I_{C3}R=V_{EE}$ 得 $g_{m3}R=40V_{EE}$（电压以 V 代入）。把并联写成 $R_C/(1+R_C/r_{\pi3})$，代入 $r_{\pi3}=\beta_3 V_T/I_{C3}$：

$$
A_{dm}\approx\frac{560V_{EE}}{1+28I_{C3}/(\beta_3 I_{C2})}.
$$

共模时两支电流同向变化，尾电阻 $R_1$ 流过两倍的单支增量。每支等效有 $2R_1$ 发射极负反馈。于是 $A_{cm}\approx2A_{dm}/(1+2g_{m2}R_1)$，$\mathrm{CMRR}=|A_{dm}/A_{cm}|$。

**题目 / Problem**　±15 V，VT＝25 mV，输入管 β＝50，输入偏置不超过 1 μA，Q₃ 的 β＝100、IC3＝500 μA，尾源输出电阻 750 kΩ。忽略 Early 效应。求无加载上限与带载最大差模增益、输入输出电阻及 CMRR。

Find the gain limit, loaded gain, input and output resistances and CMRR.

![题图 1 / Figure 1](figures/fig-86.png)

**分步解析 / Worked solution**

![输入偏置电流限制下的设计 / Bias-current constraint](figures/fig-91.png)

*图 8-16　输入偏置电流限制下的设计 / Bias-current constraint*

**例题**　±15 V，输入偏置电流最多 1 μA，输入管 β 为 50，Q3 的 β 为 100，$I_{C3}=500\,\mathrm{\mu A}$，$R_1=750\,\mathrm{k\Omega}$。

1. 取最大允许值 $I_{C2}=50\times1=50\,\mathrm{\mu A}$。课件第 16 页末行印作 100 A。按两支集电极电流相加并忽略基极电流，本题应按约 100 μA 计算；若计入基极电流，则为 $2(50+1)=102\,\mathrm{\mu A}$。得 $g_{m2}=2\,\mathrm{mS}$、$r_{\pi2}=25\,\mathrm{k\Omega}$、$R_{id}=50\,\mathrm{k\Omega}$。
2. 粗估 $R_C=14\,\mathrm{k\Omega}$，$R=30\,\mathrm{k\Omega}$，$r_{\pi3}=5\,\mathrm{k\Omega}$。忽略 Early 效应时，输出电阻约为 30 kΩ；若给出 $r_{o3}$，还要与它并联。第一级实际负载仅 3.684 kΩ，$A_1=-3.684$，$A_2=-600$。
3. 得 $A_{dm}\approx2211$，远小于忽略下一级负载时的 8400。$\mathrm{CMRR}=1500.5$，取 $20\log_{10}$ 得 63.52 dB，$A_{cm}\approx1.47$。

**English**　Each input receives half the differential signal. The next base shunts the collector resistor, reducing the gain from 8400 to about 2211. Common-mode currents add in the tail resistance. Use the voltage ratio and multiply its base-ten logarithm by 20.



### 8.4 用电流源和跟随器改进【暂时跳过】 · Current sink and buffer

*课件 PDF 页 / Source PDF pp. 17–24*

![将 R 换成电流源 / Current-source load](figures/fig-92.png)

*图 8-18　将 R 换成电流源 / Current-source load*

**题目 / Problem**　Q₃ 的 VA＝75 V、IC＝0.5 mA、β＝100，IC2＝50 μA，VT＝25 mV，电流源理想。估算空载和计入级间负载的增益。若 ro3＝150 kΩ，直接接 2 kΩ 保留多少增益？改用跟随器后如何写输入电阻和电压增益？

Compare a current-source load, a direct 2 kΩ load and an emitter-follower buffer.

![题图 1 / Figure 1](figures/fig-92.png)

![题图 2 / Figure 2](figures/fig-93.png)

![题图 3 / Figure 3](figures/fig-94.png)

**分步解析 / Worked solution**

保留约 0.5 mA 的静态通路，却让电压变化引起的电流变化很小，这就是大增量电阻。把 R 换成电流源后，第二级负载为 $R_2\parallel r_{o3}$。若 $R_2$ 很大，$g_{m3}r_{o3}\approx V_{A3}/V_T$，上式分子改为 $560V_{A3}$。取 75 V，空载上限 42000，沿用上一题输入负载因子 3.8，得约 11053。

![直接接负载的后果 / Direct loading](figures/fig-93.png)

*图 8-23　直接接负载的后果 / Direct loading*

**变化题**　若 $r_{o3}=150\,\mathrm{k\Omega}$，直接挂 2 kΩ，则只剩 1.974 kΩ，原第二级增益只保留 1.32%。解决办法是在两者之间插入射极跟随器。

![插入射极跟随器 / Emitter follower](figures/fig-94.png)

*图 8-24　插入射极跟随器 / Emitter follower*

跟随器基极只需提供约 $1/(\beta_4+1)$ 的发射极电流。理想偏置源下，$R_{iB4}=r_{\pi4}+(\beta_4+1)R_L$，$A_3\approx g_{m4}R_L/(1+g_{m4}R_L)$。前一级看到的电阻大得多，而负载电压几乎跟着基极走。

**English**　The current sink raises the second-stage gain but leaves a high output resistance. The follower reflects the load to its base multiplied by about β + 1. Its voltage gain is slightly below unity.



<a id="practice-8-5"></a>

### 8.5 例 15.4 三个级怎样串起来【必看】 · Complete three-stage example

> **专项练习 03**　从输出往前算基极电流和级间负载，再从输入往后乘三级增益。检查两次反相后的符号。  
> Work backwards for loading, then multiply the loaded gains.　[↑ 复习重点](#priorities)

*课件 PDF 页 / Source PDF pp. 25–29*

**题目 / Problem**　例 15.4。±15 V，I₁＝100 μA、I₂＝0.5 mA、I₃＝5 mA，β 均为 100，VT＝25 mV，结压降 0.7 V，R₁＝750 kΩ，VA3＝75 V，R₂、R₃ 理想开路，RL＝2 kΩ。零静态输出。求偏置电流、RC、三级带载增益、总差模增益、输入输出电阻和 CMRR。

Find the required collector resistor, bias currents, loaded stage gains, overall gain, port resistances and rejection.

![题图 1 / Figure 1](figures/fig-95.png)

**分步解析 / Worked solution**

![三级电路与偏置 / Three-stage bias](figures/fig-95.png)

*图 8-26　三级电路与偏置 / Three-stage bias*

**已知**　双电源 ±15 V，三路偏置电流依次为 100 μA、0.5 mA、5 mA，β 均为 100，$R_1=750\,\mathrm{k\Omega}$，$V_{A3}=75\,\mathrm V$，$R_2,R_3$ 视作无穷大，$R_L=2\,\mathrm{k\Omega}$。要求零静态输出。先算直流，再从右向左求负载，最后从左向右乘增益。

1. 零输出使负载无直流电流，$I_{E4}=5\,\mathrm{mA}$，$I_{B4}=5/101=0.0495\,\mathrm{mA}$，基极为 +0.7 V。Q3 同时供给电流源和这个基极，故 $I_{C3}=0.5495\,\mathrm{mA}$，$V_{EC3}=14.3\,\mathrm V$。
2. 每只输入管 $I_C=50\times100/101=49.5\,\mathrm{\mu A}$。扣除 Q3 的 5.5 μA 基极电流，$R_C=0.7/(44\,\mathrm{\mu A})=15.9\,\mathrm{k\Omega}$。
3. 用 $g_m=I_C/V_T$ 依次得到 1.98、22、198 mS（Q2、Q3、Q4）。$r_{\pi3}=4.55\,\mathrm{k\Omega}$，$r_{\pi4}=505\,\Omega$。保留工作电压修正，$r_{o3}=(75+14.3)/0.5495\,\mathrm{mA}\approx162\,\mathrm{k\Omega}$。
4. $R_{iB4}=505+101\times2000\approx203\,\mathrm{k\Omega}$，第二级实际负载约 90 kΩ。第一级负载为 $15.9\parallel4.55=3.54\,\mathrm{k\Omega}$。
5. $A_1\approx-3.50$，$A_2\approx-1980$，$A_3\approx396/397$。相乘约 **+6920 V/V**。检查量级，100 μV 差模输入给出约 +0.692 V，仍应检查输出摆幅。
6. $R_{id}\approx101\,\mathrm{k\Omega}$。移除负载并置零输入，从发射极看，前级电阻折算到发射极会缩小约 β 倍，$R_{out}\approx1/g_{m4}+r_{o3}/\beta_4\approx1.62\,\mathrm{k\Omega}$。共模抑制比约 1485，即 63.4 dB。课件按较粗的有效数字列为 1490 或 63.5 dB。

![参数复核 / Numerical checks](figures/fig-96.png)

*图 8-29　参数复核 / Numerical checks*

**English**　Start at the output to include Q4 base current in Q3's bias. Work backwards again for the AC loads, then multiply the three loaded gains in signal order. Remove the external load when finding the amplifier's output resistance.



### 8.6 换成 MOS 或混合器件【暂时跳过】 · CMOS, BiCMOS and BiFET

*课件 PDF 页 / Source PDF pp. 30–33*

![CMOS 版本 / CMOS implementation](figures/fig-97.png)

*图 8-31　CMOS 版本 / CMOS implementation*

把差分输入、反相电压放大、同相缓冲三个功能逐一定位。NMOS 差分对分配尾电流，PMOS 共源级提供第二次反相，NMOS 源极跟随器输出。栅极直流电流近似零，前级无需再扣基极电流，但必须检查 $V_{DS}\ge V_{GS}-V_{TN}$，PMOS 则改用 $V_{SD}$ 与 $V_{SG}-|V_{TP}|$。

![混合器件与失调 / Hybrid stages and offset](figures/fig-98.png)

*图 8-33　混合器件与失调 / Hybrid stages and offset*

BiCMOS 图中依次辨认 PMOS 输入、带发射极电阻的 NPN 共射级和 PMOS 跟随级。发射极电阻引入局部反馈，等效跨导约 $g_m/(1+g_mR_E)$。BiFET 也把场效应管输入与双极管放大结合。**失调电压**是使输出回到零所需的差分输入补偿。图中 11.37 mV 属于该电路的工作条件，补偿极性要看输入端标记。

**English**　Identify each stage by function. A MOS gate draws almost no DC current but needs voltage headroom. Emitter degeneration trades gain for local feedback. Input offset is the differential correction needed to null the output.

[↑ 返回目录 · Contents](#toc)

---

<a id="chapter-09"></a>

## 9 电流镜 · Current Mirrors

> **[期末范围 · Final Exam](#final-exam)**　找参考支路，核对输出管的工作区，最后计入镜比误差。

原课件 / Source PDF · 9_CurrentMirrors_II (1).pdf · 25 页 / pages

### 9.1 两管怎样复制电流【必看】 · BJT reference and output

*课件 PDF 页 / Source PDF pp. 1–11*

第 8 章用一个圆圈表示恒流源。现在打开它，看电阻怎样设定一条参考电流，其他支路怎样复制这条电流。**电流镜比**定义为 $MR=I_O/I_{REF}$。先沿电流箭头找到参考支路，再找与它共基极、共发射极的输出管。

![基极与集电极短接 / Diode-connected reference](figures/fig-99.png)

*图 9-09　基极与集电极短接 / Diode-connected reference*

Q1 集电极与基极相连，$V_{CE1}=V_{BE1}$，所以基极电压会随参考电流自动建立。匹配管同温、同 $V_{BE}$，由 $I_C\approx I_S e^{V_{BE}/V_T}$ 可知两只集电极电流近似相等。电阻跨越的电压要扣除一次结压降。忽略 Early 效应时：

$$
I_{REF}=\frac{V^+-V^- -V_{BE}}{R}=I_{C1}+I_{B1}+I_{B2}=I_O(1+2/\beta).
$$

输出管集电极接负载，电流由负载提供。参考节点只需替它提供基极电流。输出端太低会使 NPN 饱和，复制关系失效。检查正向放大区可看集电极是否高于基极，不能只检查电阻算式。

**题目 / Problem**　匹配 BJT 镜，电源跨度 5 V，VBE＝0.6 V，β＝100，忽略 Early 效应。设计电阻使输出 200 μA；若改用 22 kΩ，求实际输出与误差。

Size the reference resistor and evaluate the error for 22 kΩ.

![题图 1 / Figure 1](figures/fig-99.png)

**分步解析 / Worked solution**

![参考支路电流分配 / Current balance](figures/fig-100.png)

*图 9-10　参考支路电流分配 / Current balance*

**例 10.1**　供电跨度 5 V，结压降 0.6 V，β 为 100，希望输出 200 μA。

1. 每只管的基极消耗 2 μA，参考电流需 $200+2+2=204\,\mathrm{\mu A}$。
2. 电阻两端 4.4 V，故 $R=4.4/(204\,\mathrm{\mu A})=21.57\,\mathrm{k\Omega}$，可取 21.6 kΩ。
3. **变化题**　若直接取 22 kΩ，200 μA 是穿过电阻的电流。输出为 $200/1.02=196.08\,\mathrm{\mu A}$，低约 1.96%。

**English**　A diode-connected transistor sets the common base voltage. The reference resistor feeds one collector and both bases. For a specified output, add the two base currents before selecting the resistor. Check that the load allows forward-active operation.



### 9.2 多路、上下镜和面积比【速看】 · Multiple outputs and scaling

*课件 PDF 页 / Source PDF pp. 12–16*

![多路镜 / Multiple outputs](figures/fig-101.png)

*图 9-13　多路镜 / Multiple outputs*

**题目 / Problem**　三条相同输出和一条参考支路，β 均为 100，参考电流 208 μA。忽略 Early 效应，求每路输出，并推广至 N 路。

Find the output current per branch and generalize to N outputs.

![题图 1 / Figure 1](figures/fig-101.png)

**分步解析 / Worked solution**

N 条相同输出另有一只参考管，总共 N+1 个基极。$I_O=I_{REF}/[1+(N+1)/\beta]$。例如 3 路输出、β 为 100、参考 208 μA，每路就是 200 μA。电源通过各自的负载供电，不能把 208 除以 3。



**题目 / Problem**　上、下镜共用一条参考支路。电源 ±5 V，两结各 0.6 V，忽略基极电流。已知下排第二路 400 μA。按图数并联管数，求参考电流、其余三路输出和 R₁。

Use the device multiplicities to find the reference current, the remaining outputs and R₁.

![题图 1 / Figure 1](figures/fig-102.png)

**分步解析 / Worked solution**

![上方 PNP 供电与下方 NPN 吸电 / Sources and sinks](figures/fig-102.png)

*图 9-15　上方 PNP 供电与下方 NPN 吸电 / Sources and sinks*

**例 10.7**　先把图中上下两排分别圈起来。下排 NPN 向负电源吸收电流，上排 PNP 从正电源送出电流。把并联的相同管看成多个单位面积，忽略基极电流。

1. 下排第二支有两个单位，已知 $I_{O2}=400\,\mathrm{\mu A}$，则每单位 200 μA。
2. 参考支路串联，上下参考管流过同一电流。因此 $I_{O1}=I_{O3}=200\,\mathrm{\mu A}$，上排三单位 $I_{O4}=600\,\mathrm{\mu A}$。
3. ±5 V 之间有 10 V，参考路径穿过两只结，各扣 0.6 V。$R_1=(10-1.2)/0.2\,\mathrm{mA}=44\,\mathrm{k\Omega}$。

**English**　Count all bases for finite β. In the large-β approximation, count equal emitter areas for each output. The upper and lower references share one series current, so both junction drops enter the resistor calculation.



### 9.3 MOS 镜与沟道长度调制【必看】 · MOS mirrors and channel-length modulation

*课件 PDF 页 / Source PDF pp. 17–22*

![共栅与共源接线 / Shared gate and source voltages](figures/fig-103.png)

*图 9-18　共栅与共源接线 / Shared gate and source voltages*

MOS 栅极几乎不取直流电流，故 $I_{D1}=I_{REF}$。参考管漏栅短接使 $V_{DS1}=V_{GS}$。令 $S=W/L$，$K_n=K'_n S$，$V_{OV}=V_{GS}-V_{TN}$。以下采用含 1/2 的平方律约定。两只 NMOS 必须都导通且 $V_{DS}\ge V_{OV}$。

$$
I_D=\tfrac12 K'_n S V_{OV}^2(1+\lambda V_{DS}),\qquad
MR=\frac{S_2}{S_1}\frac{1+\lambda V_{DS2}}{1+\lambda V_{GS}}.
$$

同工艺、相同阈值、共栅共源时，过驱动平方在相除时消掉。若漏压也相同，调制项同样消掉。若输出端漏压更大，实际镜比会高于尺寸比。

**题目 / Problem**　两只 NMOS 尺寸相同，源端共接 −10 V，输出漏极接地。IREF＝150 μA，Kn＝250 μA/V²，阈值 1 V。用含 1/2 的平方律先忽略调制求 VGS，再取 λ＝0.0133 V⁻¹，求镜比、输出电流和饱和条件。

Solve for gate bias and output current and verify saturation for the matched pair.

![题图 1 / Figure 1](figures/question-mos.png)

**分步解析 / Worked solution**

![例 16.1 / Matched MOS pair](figures/fig-104.png)

*图 9-22　例 16.1 / Matched MOS pair*

**例 16.1**　匹配管，$I_{REF}=150\,\mathrm{\mu A}$，$K_n=250\,\mathrm{\mu A/V^2}$，阈值 1 V。

1. 先令 λ 为零。$V_{OV}=\sqrt{2\times150/250}=1.095\,\mathrm V$，所以 $V_{GS}=2.095\,\mathrm V$。取正根是因为管子要导通。
2. 给定 $V_{DS2}=10\,\mathrm V$，大于 1.095 V，饱和区公式可用。取 $\lambda=0.0133\,\mathrm{V^{-1}}$，用第一步栅压估算。
3. $MR\approx1.133/(1+0.0133\times2.095)=1.102$，得 $I_O\approx165\,\mathrm{\mu A}$。若输出漏压只有 0.4 V，就要改用线性区方程。

**English**　Gate current is negligible. Solve the reference branch for overdrive, verify saturation at the output and then correct the geometry ratio for unequal drain voltages. A matched pair can still have a mirror ratio above one.



<a id="practice-9-4"></a>

### 9.4 三幅变化图逐一代入【必看】 · Three worked configurations

> **专项练习 06**　每幅图先标漏、源电位并检查饱和条件。先按尺寸求镜比，再加入沟道长度调制。  
> Check saturation and correct the geometry ratio for unequal drain voltages.　[↑ 复习重点](#priorities)

*课件 PDF 页 / Source PDF pp. 23*

**题目 / Problem**　三幅图均取 IREF＝50 μA，K′n＝25 μA/V²，VTN＝1 V。参考管与输出管的宽长比分别为 (3,25)、(5,2)、(3,7.5)。逐图求 VDS2，在 λ＝0 和 0.02 V⁻¹ 下分别求镜比与电流，检查饱和区。

For each circuit find the output drain voltage, mirror ratios and currents with and without channel-length modulation.

![题图 1 / Figure 1](figures/hw4.png)

**分步解析 / Worked solution**

![课后题三种供电和尺寸 / Three supply arrangements](figures/fig-105.png)

*图 9-23　课后题三种供电和尺寸 / Three supply arrangements*

**题目**　$K'_n=25\,\mathrm{\mu A/V^2}$，阈值 1 V，参考 50 μA。分别求 λ 为零和 $0.02\,\mathrm{V^{-1}}$ 的镜比。图中负电源只改变绝对电位。左图漏端接地、源端接 −15 V，所以 $V_{DS2}=0-(-15)=15\,\mathrm V$。

先取 $MR_0=S_2/S_1$。计入调制后由参考管方程整理出 $V_{GS}=1+\sqrt{4/[S_1(1+0.02V_{GS})]}$。右侧先代入不含调制的栅压，再把所得值代回，直到小数点后两位稳定。

|图 / Circuit|尺寸 $S_1\to S_2$|漏源电压|理想比|栅压约值|修正计算 / Corrected ratio|
|---|---|---|---|---|---|
|左 Left|3 → 25|15 V|8.333|2.13 V|$8.333(1.30)/1.0426\approx10.39$|
|中 Centre|5 → 2|10 V|0.400|1.88 V|$0.4(1.20)/1.0376\approx0.463$|
|右 Right|3 → 7.5|12 V|2.500|2.13 V|$2.5(1.24)/1.0426\approx2.97$|

中图用未修正栅压 1.894 V 得 0.4625 左右，课件列 0.462。三图漏源电压都大于过驱动。若问输出电流，镜比再乘 50 μA，例如左图约 520 μA。

**English**　Measure drain voltage relative to the source. Iterate the diode-connected reference equation, then apply the correction to each geometry ratio. The left and right circuits share the same gate-to-source voltage because their reference devices have equal dimensions.



### 9.5 Early 效应与两类镜的比较【速看】 · Early effect and comparison

*课件 PDF 页 / Source PDF pp. 24–25*

**题目 / Problem**　比较两个匹配镜。输出管 VDS 或 VCE 均为 10 V。MOS 给 VGS＝2 V、λ＝0.02 V⁻¹，BJT 给 VA＝50 V、β＝100、VBE＝0.7 V。计入非理想项后分别求镜比。

Compare the two mirror ratios including channel-length modulation, Early effect and base-current losses.

![题图 1 / Figure 1](figures/question-mos.png)

![题图 2 / Figure 2](figures/fig-100.png)

**分步解析 / Worked solution**

![两种电流镜的误差 / Mirror errors](figures/fig-106.png)

*图 9-25　两种电流镜的误差 / Mirror errors*

按课件的一阶基极电流近似，BJT 的输出支路乘 $1+V_{CE2}/V_A$，参考支路乘 $1+V_{BE}/V_A$，分母还要计入两个基极。**例 16.2**　输出电压均为 10 V，MOS 栅源电压 2 V，λ 为 0.02；BJT 的 $V_A=50\,\mathrm V$，β 为 100，$V_{BE}=0.7\,\mathrm V$。

- MOS 匹配镜 $MR=1.20/1.04=1.154$。
- BJT 匹配镜 $MR\approx(1+10/50)/(1+0.7/50+2/100)=1.161$。
- 检查极限，令 $V_A$ 趋于无穷大，就回到 9.1 的有限 β 结果。提高输出电压和增加基极消耗对镜比的影响方向相反。

**English**　Finite output resistance makes both mirrors sensitive to output voltage. The BJT reference must also supply base current. Taking the Early voltage to infinity recovers the finite-β result.



[↑ 返回目录 · Contents](#toc)

---

<a id="hw4"></a>
### 作业重点 4　三组 MOS 电流镜【必看】 · Homework 4 — Three MOS mirrors

**English**　(a) Calculate the mirror ratio for the MOS current mirrors in the figure here for $\lambda=0$. (b) For $\lambda=0.02\,\mathrm{V^{-1}}$ if $V_{TN}=1\,\mathrm V$, $K'_n=25\,\mathrm{\mu A/V^2}$, and $I_{REF}=50\,\mathrm{\mu A}$.

**中文**　对图中左、中、右三组 MOS 电流镜分别求镜像比。（a）忽略沟道长度调制。（b）取调制系数 0.02 V⁻¹、阈值 1 V、工艺参数 25 μA/V²、参考电流 50 μA，重新计算。

![作业 4 三组 NMOS 镜的电位与宽长比 / NMOS dimensions and supply arrangements](figures/hw4.png)

**先识图**　每幅图左管为参考管 M1，右管为输出管 M2。虚线旁上下排列的数字表示宽长比。先把三组的源端和输出漏端电位分别写出来。

**分步解析 / Worked solution**

**(a) 忽略调制 / Ideal mirror**

设 $S_i=(W/L)_i$。栅极不取直流电流，所以 $I_{D1}=I_{REF}$。两只管共栅共源，过驱动电压相同。用饱和区平方律 $I_D=\tfrac12 K'_n S(V_{GS}-V_{TN})^2$ 相除，消去共同项，得到 $MR=I_O/I_{REF}=S_2/S_1$。

|电路|$V_{DS2}=V_{D2}-V_S$|$MR_0$|$I_O$，按 50 μA|
|---|---|---|---|
|左 Left|$0-(-15)=15$ V|$25/3=8.333$|416.67 μA|
|中 Middle|$10-0=10$ V|$2/5=0.400$|20.00 μA|
|右 Right|$0-(-12)=12$ V|$7.5/3=2.500$|125.00 μA|

**English**　The output-to-reference ratio equals the output aspect ratio divided by the reference aspect ratio. A grounded drain can still have a large positive drain-to-source voltage if its source is negative.

**(b) 计入调制 / Finite channel-length modulation**

参考管漏栅短接，故 $V_{DS1}=V_{GS}$。两管的调制因子通常不同。对每支电流乘 $1+\lambda V_{DS}$ 后相除。

$$
MR=\frac{S_2}{S_1}\frac{1+0.02V_{DS2}}{1+0.02V_{GS}}.
$$

**第一步，求参考栅压。** 电流用 μA，电压用 V，代入 $50=(25/2)S_1(V_{GS}-1)^2(1+0.02V_{GS})$。取正根，因为导通需要 $V_{GS}>1$。用下式迭代，先忽略分母里的调制项给出初值。

$$
V^{(0)}=1+\sqrt{4/S_1},\qquad
V^{(n+1)}=1+\sqrt{\frac4{S_1(1+0.02V^{(n)})}}.
$$

- 左、右两图参考管均为 3，依次得到 2.15470 → 2.13060 → 2.13086 V。相同参考管与电流给出相同的栅源电压，尽管两幅图的源端电位不同。
- 中图参考管为 5，得到 1.89443 → 1.87795 → 1.87809 V。

**第二步，逐图代入。** 分母用参考管栅源电压，分子用输出管漏源电压。镜比无单位，求电流才乘 50 μA。

|电路|代入 / Substitution|镜比 / Ratio|输出 / Output|
|---|---|---:|---:|
|左|$(25/3)\times1.30/1.042617$|10.3905|519.53 μA|
|中|$(2/5)\times1.20/1.037562$|0.46262|23.13 μA|
|右|$(7.5/3)\times1.24/1.042617$|2.97329|148.66 μA|

**第三步，检查模型。** 左、右过驱动约 1.131 V，中图约 0.878 V，均小于各自输出漏源电压 15、12、10 V，输出管满足饱和条件。三图 $V_{DS2}>V_{DS1}$，所以修正后镜比都应上升。中图仍小于 1，因为输出管尺寸仅为参考管的 40%。

**与课件对照**　第 9 章 PDF 第 23 页列出的中图修正值为 0.462。若直接用未修正的 1.89443 V，得约 0.46248。上表将调制同时计入参考支路，得到 0.46262，保留三位小数为 0.463。写明所用近似，避免把两种精度混在同一行。

**English**　The reference device is diode connected, so its drain voltage relative to its source equals the gate-to-source voltage. Solve its current equation before correcting the geometry ratio. Check saturation for each output. All corrected ratios increase because the output drain voltage exceeds the reference drain voltage. The small middle-case difference comes from how the reference voltage is approximated.



[↑ 作业索引 · Homework](#homework)　·　[返回目录 · Contents](#toc)

---

<a id="chapter-10"></a>

## 10 有源负载 · Active Loads

> **[期末范围 · Final Exam](#final-exam)**　写输出节点方程，区分外接负载和晶体管的输出电阻。

原课件 / Source PDF · 10_ActiveLoad (1).pdf · 15 页 / pages

### 10.1 为什么用电流镜做负载【速看】 · Replacing the resistor

*课件 PDF 页 / Source PDF pp. 1–6*

若想让 0.2 mA 流过 240 kΩ，直流压降就要 48 V，普通低压电源难以提供，集成大电阻也占面积。电流镜能在较小的直流压降下呈现很大的增量电阻。后者定义为工作点附近的 $\Delta v/\Delta i$。

![PNP 镜加载 NPN 共射级 / Mirror-loaded common emitter](figures/fig-107.png)

*图 10-05　PNP 镜加载 NPN 共射级 / Mirror-loaded common emitter*

图中 Q1 的基极、集电极短接以建立参考电压。Q2 从上面向输出节点供电，Q0 从下面取电流。输入略增，Q0 多取电流，输出节点电压下降，因而是反相级。静态时须让两管都处于放大区。输出过低，先检查下管；过高，先检查上管。

**English**　A large passive collector resistor consumes DC headroom. A PNP mirror supplies bias while offering high incremental resistance. A positive base perturbation increases the lower transistor's current and pulls the output down.

<a id="practice-10-2"></a>

### 10.2 从节点方程推到增益【必看】 · From KCL to gain

> **专项练习 07**　在输出端画两只管的输出电阻，用节点方程求空载增益。接着做 10.3 的两种外接负载，比较衰减。  
> Derive the open-circuit gain, then repeat with each external load.　[↑ 复习重点](#priorities)

*课件 PDF 页 / Source PDF pp. 7–10*

**题目 / Problem**　对右侧 PNP 电流镜加载的 NPN 共射级，取两管静态电流均为 0.2 mA，VAN＝120 V，VAP＝80 V，VT＝26 mV，忽略基极电流。画小信号图，列输出节点方程，求空载电压增益；再接 200 kΩ 和 20 kΩ 交流负载，比较增益。

Draw the incremental circuit and derive the open-circuit gain. Compare loads of 200 kΩ and 20 kΩ.

![题图 1 / Figure 1](figures/fig-107.png)

**分步解析 / Worked solution**

![两支电流随输出电压的变化 / Opposing current slopes](figures/fig-108.png)

*图 10-07　两支电流随输出电压的变化 / Opposing current slopes*

忽略基极电流，固定两端电源。下管电流大小正比于 $e^{V_{BE0}/V_T}(1+V_{CE0}/V_{AN})$，上管正比于 $e^{V_{EB2}/V_T}(1+V_{EC2}/V_{AP})$。输出升高时，下管 $V_{CE}$ 增加，上管 $V_{EC}$ 减少。上管流入减少与下管流出增加的效果相同，故两个输出电导相加。

1. 取离开输出节点为正。下管贡献 $g_mv_i+v_o/r_{oN}$，上管贡献 $v_o/r_{oP}$。
2. 空载时两项之和为零。移项并除以输入，得 $A_{vo}=-g_m(r_{oN}\parallel r_{oP})$。
3. 近似两管电流均为 I，代入 $g_m=I/V_T$ 和 $r_o\approx V_A/I$，得到
$$
A_{vo}\approx-\frac{1}{V_T(1/V_{AN}+1/V_{AP})}.
$$

![例 10.11 / Open-circuit voltage gain](figures/fig-109.png)

*图 10-10　例 10.11 / Open-circuit voltage gain*

**例 10.11**　取两种 Early 电压幅值 120 V、80 V，本题热电压 26 mV。先算 $120\times80/(120+80)=48\,\mathrm V$，再除以 0.026 V 并加反相符号，得 −1846 V/V。此近似下电流抵消，增大偏置会同时增大跨导、减小输出电阻。

**English**　Raising the output increases the NPN sink current and reduces the PNP source current. Both effects give positive conductance in the leaving-current equation. The bias current cancels in the unloaded gain under the stated approximations.



### 10.3 接入负载以后【必看】 · Loaded gain and attenuation

*课件 PDF 页 / Source PDF pp. 11–15*

**题目 / Problem**　右图输出接交流负载。I＝0.2 mA、VAN＝120 V、VAP＝80 V、VT＝26 mV。求 gm、两个 ro 和输出电阻。分别对开路、200 kΩ、20 kΩ 求增益及输入 +1 mV 时的输出增量。若要求保留 90% 空载增益，负载至少多大？

Calculate output resistance, three loaded gains and swings, and the minimum load for 90% retention.

![题图 1 / Figure 1](figures/fig-107.png)

**分步解析 / Worked solution**

![交流等效电路 / Small-signal output node](figures/fig-110.png)

*图 10-11　交流等效电路 / Small-signal output node*

**例 10.12**　沿用上题，静态电流 0.2 mA，外接交流负载。先算 $g_m=0.2/26\,\mathrm S=7.692\,\mathrm{mS}$，$r_{oN}=600\,\mathrm{k\Omega}$，$r_{oP}=400\,\mathrm{k\Omega}$。两者并联得 $R_o=240\,\mathrm{k\Omega}$。外接负载与它们接在相同两个交流节点上。

|外接负载 / Load|等效电阻|$A_v=-g_m(R_o\parallel R_L)$|输入 +1 mV 对应的输出增量|
|---|---|---|---|
|开路 Open|240 kΩ|−1846|−1.846 V|
|200 kΩ|$240\times200/440=109.09$ kΩ|−839|−0.839 V|
|20 kΩ|$240\times20/260=18.46$ kΩ|−142|−0.142 V|

![例题对照 / Loading comparison](figures/fig-111.png)

*图 10-14　例题对照 / Loading comparison*

**反向设计**　希望保留 90% 的空载增益。由分压 $R_L/(R_o+R_L)\ge0.9$ 得 $R_L\ge9R_o=2.16\,\mathrm{M\Omega}$。若只能接低阻负载，可以回看 8.4 的跟随器。表中是线性预测，若静态输出到饱和边界只剩 1 V，第一行就会发生削顶。

**English**　Include both transistor output resistances before adding the external load. To keep 90% of the open-circuit voltage gain, the load must be at least nine times the output resistance. Verify that the predicted swing fits within the available headroom.



[↑ 返回目录 · Contents](#toc)

---

<a id="chapter-11"></a>

## 11 放大器的频率响应 · Frequency Response

> **[期末范围 · Final Exam](#final-exam)**　分频段画等效图，标出每个电容两端的节点。

原课件 / Source PDF · 11_FreqResp.pdf · 21 页 / pages

### 11.1 从曲线读通频带【速看】 · Reading the response curve

*课件 PDF 页 / Source PDF pp. 1–5*

![低频、中频、高频和两个截止点 / Frequency bands](figures/fig-112.png)

*图 11-03　低频、中频、高频和两个截止点 / Frequency bands*

横轴为频率，纵轴为 $20\log_{10}|v_o/v_{sig}|$。先找中间近似水平的增益 $A_M$。从平台下降 3 dB 画水平线，左右交点就是 $f_L,f_H$。电压幅度约为中频的 $1/\sqrt2$，同一电阻上的功率减半。负增益代表反相，取对数前要取绝对值。

|频段 / Band|外接耦合与旁路电容|管内小电容|主要影响|
|---|---|---|---|
|低频 Low|保留容抗|近似开路|输入输出耦合变差，发射极负反馈增强|
|中频 Midband|近似短路|近似开路|用前几章的电阻小信号模型|
|高频 High|近似短路|必须保留|结电容分流、输入输出间反馈|

因为 $|X_C|=1/(2\pi f C)$，大电容在较低频率就接近短路，小电容到高频才明显。直流耦合且没有其他低频限制的放大器能从 0 Hz 开始工作。带宽 $BW=f_H-f_L$，增益带宽积 $GB=|A_M|BW$，这里用线性倍数。

**题目 / Problem**　给定中频平台 40 dB，fL＝100 Hz，fH＝1 MHz。求截止点的增益读数、中频线性幅值、通频带宽和增益带宽积。

Find the corner level, midband magnitude, bandwidth and gain–bandwidth product.

![题图 1 / Figure 1](figures/fig-112.png)

**分步解析 / Worked solution**

**小练习**　平台 40 dB，截止点读 37 dB。若 $f_L=100\,\mathrm{Hz}$、$f_H=1\,\mathrm{MHz}$，带宽为 999900 Hz，增益 100 倍，GB 约 100 MHz。

**English**　Read both corners relative to the midband plateau. At a −3 dB corner the voltage is about 70.7% of its midband value. Large external capacitors dominate the low end, while small device capacitances limit the high end.



### 11.2 三个低频电容分别看见什么【必看】 · Short-circuit time constants

*课件 PDF 页 / Source PDF pp. 6–10*

![共射级和低频模型 / Low-frequency CE model](figures/fig-113.png)

*图 11-07　共射级和低频模型 / Low-frequency CE model*

$C_{C1}$ 串在信号源与基极之间，隔开直流偏置。$C_{C2}$ 串在集电极与负载之间，隔开集电极直流电压。$C_E$ 跨在发射极电阻两端，频率升高时给交流电流提供低阻旁路，使增益上升。

![混合 π 与 T 模型 / Hybrid-π and T models](figures/fig-114.png)

*图 11-08　混合 π 与 T 模型 / Hybrid-π and T models*

看基极常用 $r_\pi=\beta/g_m$，看发射极常用 $r_e=V_T/I_E=\alpha/g_m=r_\pi/(\beta+1)$。原因是同一个 $v_{be}$ 除以发射极电流，比除以基极电流小 $\beta+1$ 倍。$r_e$ 是管内动态电阻，$R_E$ 是外接元件。

![逐只移去电容求电阻 / Resistances seen by the capacitors](figures/fig-115.png)

*图 11-09　逐只移去电容求电阻 / Resistances seen by the capacitors*

**短路时间常数法**　独立电压源置零，保留源内阻和受控源。每次拿掉一只待测电容，另外两只低频大电容短接。忽略 $r_o$，令 $R_B=R_{B1}\parallel R_{B2}$。

1. 输入电容左端经 $R_{sig}$ 到地，右端经 $R_B\parallel r_\pi$ 到地。两端之间的测试电流要走完两段，故 $R_{C1}=R_{sig}+(R_B\parallel r_\pi)$。
2. 输出电容同理，$R_{C2}=R_C+R_L$。中频时该电容已经短路，才把两只电阻看成并联。
3. 旁路电容一端接地，另一端有两条路，一条走 $R_E$，另一条进入发射极，故 $R_{CE}=R_E\parallel[r_e+(R_B\parallel R_{sig})/(\beta+1)]$。

$$
f_L\approx\frac1{2\pi}\left(\frac1{R_{C1}C_{C1}}+\frac1{R_{CE}C_E}+\frac1{R_{C2}C_{C2}}\right).
$$

这是估算法。几个极点靠得很近或有附近的零点时，需用完整传递函数检查实际 −3 dB 点。

**English**　Remove one capacitor at a time, short the other large capacitors and zero independent sources. The two coupling capacitors see a series path through ground. The bypass capacitor sees parallel paths, with the base network divided by β + 1.

<a id="practice-11-3"></a>

### 11.3 设计下限 100 Hz【必看】 · Designing the lower corner

> **专项练习 05**　分别画出三只电容看到的电阻。按本例 10%、80%、10% 分配频率，选值后代回验证。  
> Find the three resistances and recheck the lower corner after rounding.　[↑ 复习重点](#priorities)

*课件 PDF 页 / Source PDF pp. 11–12*

**题目 / Problem**　共射放大器 RB＝100 kΩ、RC＝8 kΩ、RE＝Rsig＝RL＝5 kΩ，β＝100、gm＝40 mS、rπ＝2.5 kΩ。目标下限 100 Hz。输入、旁路、输出三项依次分配 10%、80%、10%。画各电容的测试电路，求三只电容；改取 2.2、33、1.5 μF 时复核下限，再求原旁路电容的零点。

Find the three resistances and capacitances. Recheck the rounded design and locate the original bypass zero.

![题图 1 / Figure 1](figures/question-ce.png)

**分步解析 / Worked solution**

![分配三个电容的频率贡献 / Allocating the lower corner](figures/fig-116.png)

*图 11-11　分配三个电容的频率贡献 / Allocating the lower corner*

**题目**　$R_B=100\,\mathrm{k\Omega}$，$R_C=8\,\mathrm{k\Omega}$，$R_E=R_{sig}=R_L=5\,\mathrm{k\Omega}$，β 为 100，$g_m=40\,\mathrm{mS}$，$r_\pi=2.5\,\mathrm{k\Omega}$。求三只电容。

1. 用 kΩ 计算，$R_{C1}=5+100\times2.5/102.5=7.44$，$R_{C2}=8+5=13$。发射极这一路，$r_e\approx25\,\Omega$，$100\,\mathrm{k\Omega}\parallel5\,\mathrm{k\Omega}=4762\,\Omega$，故 $R_{CE}=5000\parallel(25+4762/101)\approx71\,\Omega$。
2. 因为 71 Ω 最小，同样的目标频率需要最大的电容。给它分配较大的 80 Hz，另外两只各分 10 Hz，以控制电容尺寸。三项之和为 100 Hz。
3. 用 $C=1/(2\pi R f)$。输入 $1/(2\pi\times7440\times10)=2.14\,\mathrm{\mu F}$；旁路 $1/(2\pi\times71\times80)=28.0\,\mathrm{\mu F}$；输出 $1/(2\pi\times13000\times10)=1.22\,\mathrm{\mu F}$。
4. **变化题**　若选 2.2、33、1.5 μF，回代约 $9.72+67.93+8.16=85.81\,\mathrm{Hz}$。按此估算满足不高于 100 Hz 的要求，实际还需考虑容差。

**为什么出现零点**　$R_E\parallel1/(sC_E)=R_E/(1+sR_EC_E)$，代入带发射极反馈的增益并通分后，分子含 $1+sR_EC_E$。使用原来的 28 μF，零点约 $1/(2\pi R_EC_E)=1.14\,\mathrm{Hz}$，而极点约为 80 Hz。注意两处电阻取值不同。

**English**　Allocate 80 Hz to the small emitter resistance and 10 Hz to each coupling path. Solve for each capacitor separately and substitute the selected values back into the sum. The bypass zero uses the external emitter resistor alone.



### 11.4 高频模型与米勒效应【必看】 · High-frequency model and Miller effect

*课件 PDF 页 / Source PDF pp. 13–18*

![基区电阻与内部电容 / Internal base and junctions](figures/fig-117.png)

*图 11-15　基区电阻与内部电容 / Internal base and junctions*

$r_x$ 在外部基极和内部基极之间。$C_\pi$ 跨基极与发射极，$C_\mu$ 跨基极与集电极。发射极已由大电容交流接地，$C_\pi$ 直接对地，$C_\mu$ 的另一端却在反向摆动。

![跨接电容的等效 / Miller transformation](figures/fig-118.png)

*图 11-17　跨接电容的等效 / Miller transformation*

若内部基极升高 1 mV 而集电极降低 120 mV，跨接电容电压变化就是 121 mV。由 $i=C\,dv/dt$，输入端供给的电流相当于给 121 倍的对地电容充电。一般增益 $K=v_c/v_\pi$ 时，输入、输出等效电容分别为 $C_\mu(1-K)$、$C_\mu(1-1/K)$。

![主极点近似 / Dominant input pole](figures/fig-119.png)

*图 11-18　主极点近似 / Dominant input pole*

令 $R'_L=R_C\parallel R_L\parallel r_o$。用内部节点增益 $K\approx-g_mR'_L$，才与电容的两个端点对应。假设输入极点占主导：

$$
C_{in}=C_\pi+C_\mu(1+g_mR'_L),\quad R'_{sig}=r_\pi\parallel[r_x+(R_B\parallel R_{sig})],\quad f_H\approx\frac1{2\pi R'_{sig}C_{in}}.
$$

**English**　Use the gain between the actual terminals of the feedback capacitance. Opposite swings increase the charging current. The dominant-pole estimate works when the output pole and other high-frequency effects lie sufficiently far away.

<a id="practice-11-5"></a>

### 11.5 从器件参数求上限【必看】 · Full upper-corner example

> **专项练习 04**　区分跨接电容两端的内部增益与从信号源到输出的增益。
> Use the gain across the feedback capacitor for Miller multiplication.　[↑ 复习重点](#priorities)

*课件 PDF 页 / Source PDF pp. 19–20*

**题目 / Problem**　共射级 RB＝100 kΩ、RC＝8 kΩ、RE＝Rsig＝RL＝5 kΩ，IC≈1 mA、β＝100、VT＝25 mV、VA＝100 V、rx＝50 Ω、Cμ＝1 pF、fT＝800 MHz。中高频外接电容视为短路。画高频等效，求中频增益及 dB 值、Cπ、米勒等效输入电容、上限频率和传输零点。

Draw the high-frequency model. Find the source-to-load gain, intrinsic and Miller capacitances, upper corner and transmission zero.

![题图 1 / Figure 1](figures/question-ce.png)

**分步解析 / Worked solution**

![高频例题与原电路 / Specifications and circuit](figures/fig-120.png)

*图 11-19　高频例题与原电路 / Specifications and circuit*

沿用 11.3 的电阻，$I_C\approx1\,\mathrm{mA}$，$V_A=100\,\mathrm V$，$r_x=50\,\Omega$，$C_\mu=1\,\mathrm{pF}$，$f_T=800\,\mathrm{MHz}$。求中频增益、上限和传输零点。

1. $g_m=1\,\mathrm{mA}/25\,\mathrm{mV}=40\,\mathrm{mS}$，$r_\pi=100/0.04=2500\,\Omega$，$r_o=100\,\mathrm{k\Omega}$。$R'_L=100\parallel8\parallel5\approx3\,\mathrm{k\Omega}$，内部增益约 −120。
2. 基极偏置网络使开路信号衰减为 $100/105$。再经过源等效电阻和 $r_x$ 分压，得到

   $$
   A_M\approx-\frac{100}{105}\frac{2.5}{2.5+0.05+(100\parallel5)}\times120\approx-39\,\mathrm{V/V}.
   $$

   取幅值后约 31.8 dB。−39 是从信号源到输出的增益，算米勒电容仍用 −120。

3. $f_T$ 是短路电流增益幅值降至 1 的器件频率。$C_\pi+C_\mu\approx g_m/(2\pi f_T)=7.96\,\mathrm{pF}$，扣除 1 pF 得 $C_\pi\approx7\,\mathrm{pF}$。
4. $C_{in}\approx7+1(1+120)=128\,\mathrm{pF}$。$R'_{sig}=2.5\parallel(0.05+4.762)\approx1.65\,\mathrm{k\Omega}$。时间常数约 211 ns，故 $f_H\approx754\,\mathrm{kHz}$。
5. 跨接电容还有直接前馈电流。输出为零时有 $g_mv_\pi=sC_\mu v_\pi$，得到右半平面零点 $s=g_m/C_\mu$，对应频率 $f_z\approx6.37\,\mathrm{GHz}$。它远高于上限，不能当作放大器带宽。

![对照结果与单位 / Numerical results](figures/fig-121.png)

*图 11-20　对照结果与单位 / Numerical results*

**English**　The full source gain is about −39, but the internal gain is −120. The device transition frequency gives the sum of the two intrinsic capacitances. Miller multiplication then produces a 128 pF input load and a circuit upper corner near 754 kHz.



### 11.6 课后拓展：换一种组态【暂时跳过】 · Comparing configurations

*课件 PDF 页 / Source PDF pp. 21*

**题目 / Problem**　比较图中六种标准组态。分别标出控制端、输出端和交流公共端。哪种接法的跨接电容会显著增加输入电容？说明原因。

Compare all six stages and identify the large Miller effect.

![题图 1 / Figure 1](figures/fig-34.png)

**分步解析 / Worked solution**

**课件任务的补充解法**　先画中频图，找跨接电容两端的增益，再决定有没有明显的米勒放大。下表假设采用常规接法，偏置端已充分交流接地。

|组态 / Stage|电容两端怎样动|主要判断|
|---|---|---|
|共射 CE / 共源 CS|基极与集电极或栅极与漏极反向|$C_\mu$ 或 $C_{gd}$ 被放大，输入极点可能很低|
|共基 CB / 共栅 CG|基极或栅极交流接地|反馈电容主要接输出对地，输入电阻低，注意源分压|
|共集 CC / 共漏 CD|发射极或源极跟随输入|$C_\pi$ 或 $C_{gs}$ 两端同向，等效输入贡献约为 $C(1-A_v)$|



**题目 / Problem**　比较图 A 的反相级和图 C 的跟随级。两节点之间均有 2 pF 电容，分别取节点增益 −49、+0.95。求各自的等效输入电容贡献，说明能否据此直接比较带宽。

Find the input capacitance contribution for each gain and discuss bandwidth.

![题图 1 / Figure 1](figures/fig-34.png)

**分步解析 / Worked solution**

**变化题**　若同为 2 pF 的跨接电容，反相级 $K=-49$ 时等效 100 pF，跟随级 $K=0.95$ 时仅 0.10 pF。实际比较带宽还要加上其余电容和各节点电阻。低频若去掉旁路电容，先重算含发射极电阻的中频增益，再求剩下两只耦合电容所见电阻。

**English**　A grounded base or gate breaks the large input-to-output capacitive feedback path. Followers reduce voltage across the input-to-following-node capacitance. Recalculate the resistance at each node before ranking actual bandwidths.



[↑ 返回目录 · Contents](#toc)

---

<a id="hw3-freq"></a>
### 作业重点 3　从单只电容到整机设计【必看】 · Homework 3 — Frequency response

**已知 / Given**　图 A 的 Rin＝77.9 kΩ，Rout＝21.9 kΩ，gm＝9.80 mS，RI＝2 kΩ，R₃＝100 kΩ，RE＝3 kΩ，R₄＝10 kΩ。

**期末迁移练习 / Additional practice**　沿用作业 3 的电路。若要求整机下限约 1 kHz，输入耦合、输出耦合和旁路电容分别承担 10%、10%、80%，该怎样选值？  
Use the same circuit and allocate 10%, 10% and 80% of a 1 kHz lower corner to the input, output and bypass paths respectively.

![作业 3 频响复习，注意 3 kΩ 电阻没有被旁路 / Unbypassed emitter resistance](figures/hw3.png)

**分步解析 / Worked solution**

1. 图 B 的输入路径是 $2+77.9=79.9$ kΩ。图 A 的输出路径为 $21.9+100=121.9$ kΩ。图 C 中 $C_3$ 只跨过 10 kΩ，所以 $R_{C3}=10\parallel(3+1/9.8)=2.368$ kΩ。这里跨导用 mS，倒数为 kΩ。
2. 令 $C_i=1/(2\pi R_i f_i)$。取输入、输出各 100 Hz，分别得到 19.92 nF 和 13.06 nF。旁路项取 800 Hz，得到 84.03 nF。这里的分配比例是练习附加条件。
3. 若可选 22 nF、15 nF、100 nF，回代得到 $90.54+87.04+672.22\approx850$ Hz，按估算满足不高于 1 kHz 的目标。若要精确求 −3 dB 点，须把所有电容同时放回模型求频响。
4. 比较 11.3，原题还保留 3 kΩ，不能直接沿用 11.3 的 71 Ω。如果忽略 3 kΩ，会大幅低估旁路电容看到的电阻，进而把电容选得过大。

**English**　Keep the 3 kΩ unbypassed resistor. With the stated budget, the calculated values are 19.92, 13.06 and 84.03 nF. Rounding upward to 22, 15 and 100 nF gives an estimated lower corner of about 850 Hz.



[↑ 作业索引 · Homework](#homework)　·　[返回目录 · Contents](#toc)

---

<a id="chapter-appendix"></a>

## 附录 公式与解题步骤 · Appendix Problem Solving and Formula Reference

### 从原理图到答案 · From schematic to solution

先用箭头标注电流与电压定义。运放题检查负反馈与输出摆幅，再由输入端 KCL 求增益；二端口题先确定要施加的开路和短路条件；晶体管题先解直流 Q 点并验工作区，再画交流等效并代入小信号参数。级联用带载端口增益，求输出电阻时移除外部负载、独立源置零、保留受控源。读答案时记录是端口增益还是源到负载增益。

Label all current arrows and voltage references. For an op amp, test feedback and output swing, then apply input-node KCL. For a two-port, identify the required open or short conditions. For a transistor, find and verify the DC operating region, form the AC equivalent, and insert incremental parameters. Use loaded gains for cascades. For output resistance, remove the external load, zero independent sources, and retain dependent sources. Identify whether the gain is port-to-port or source-to-load.

| 任务 Task | 关系式 Relation | 使用条件 Conditions |
| --- | --- | --- |
| 运放闭环 Op-amp feedback | $A_-=-R_f/R_1$，$A_+=1+R_f/R_1$ | 稳定负反馈、线性输出。 Stable negative feedback, linear output. |
| 二端口带载 Loaded two-port | $I_2=-V_2/R_L$，$Z_{\mathrm{in}}=z_{11}-z_{12}z_{21}/(z_{22}+R_L)$ | 电流均流入网络，且 Z 参数存在。 Both currents enter the network and Z exists. |
| 二极管 Diode | $i_D=I_S[\exp(v_D/(nV_T))-1]$，$r_d=nV_T/(I_D+I_S)$ | 击穿前及 Q 点附近的小信号。 Before breakdown, linearized around Q for $r_{d}$. |
| BJT 混合 π BJT hybrid pi | $g_m=I_C/V_T$，$r_\pi=\beta_0/g_m$，$r_o=(V_A+V_{CE})/I_C$ | 正向有源 Q 点与低频模型。 Forward active Q point and low-frequency model. |
| MOSFET 增量 MOSFET incremental | $g_m=2I_D/V_{\mathrm{OV}}$，$r_o\approx 1/(\lambda I_D)$ | 平方律饱和区，忽略体效应，小 λ$V_{DS}$。 Square-law saturation, no body effect, small λ$V_{DS}$. |
| 阻抗与增益 Impedance and gain | $v_{\mathrm{in}}/v_s=R_{\mathrm{in}}/(R_s+R_{\mathrm{in}})$，$A_{v,\mathrm{dB}}=20\log_{10}\lvert A_v\rvert$ | 电阻分压和电压幅值比。 Resistive divider and voltage amplitude ratio. |
| 电容与低频 Capacitors and low frequency | $f_L\approx\sum_i 1/(2\pi R_{iS}C_i)$ | 短路时间常数一阶估计。 First-order short-circuit time-constant estimate. |
| 差分输入 Differential input | $v_{id}=v_1-v_2$，$v_{ic}=(v_1+v_2)/2$ | 差模半电路输入 $\pm v_{id}/2$。 Each half receives half the differential input. |
| 差分对差模增益与端口电阻 Differential gain and port resistances | $A_{dd}=-g_m(R_C\parallel r_o)$，$R_{id}=2r_\pi$，$R_{od}=2(R_C\parallel r_o)$ | 匹配 BJT，纯差模，差分输出。 Matched BJT pair with differential drive and output. |
| 尾电阻差分对的共模 Common mode with a resistor tail | $A_{cm,\mathrm{SE}}\approx-R_C/(2R_{EE})$，$R_{ic}=r_\pi/2+(\beta_0+1)R_{EE}$ | 忽略 $r_o$，增益近似要求尾电阻项占主导且 $\beta_0$ 大。 Neglect $r_o$. The gain approximation requires a dominant tail term and large beta. |
| 单端共模抑制比 Single-ended CMRR | $\mathrm{CMRR}=\lvert(A_{dd}/2)/A_{cm,\mathrm{SE}}\rvert$，$\mathrm{CMRR}_{\mathrm{dB}}=20\log_{10}(\mathrm{CMRR})$ | 左集电极对地输出下，两种输入模式的增益比。 Compare both input modes at the left collector. |

<a id="self-test"></a>

### 四道跨讲自测 · Four Cross Chapter Problems

#### 1 运放失调 · Op amp offset

反相运放 $R_{1}$=2 kΩ、$R_{f}$=18 kΩ，信号源置零，输入失调按 +0.8 mV 加到同相端。若 $A_{\mathrm{OL}}$=5000，输出是多少？

An inverting amplifier has $R_{1}$=2 kΩ and $R_{f}$=18 kΩ, with the signal input at zero. Add +0.8 mV offset to the noninverting input. What is the output for $A_{\mathrm{OL}}$=5000?

![题图 1 / Figure 1](figures/fig-02.png)

**分步解析 / Worked solution**

1. **先看反馈。** 信号端为零，反相端看到的分压为 $v_-=v_o\,2/(18+2)=v_o/10$。 The grounded source makes the feedback network a divider.
2. **保留有限增益。** $v_o=5000(0.8\,\mathrm{mV}-v_o/10)$，所以 $501v_o=4000\,\mathrm{mV}$。 Substitute the divider voltage into the open-loop equation.
3. **验符号。** 得到 **$v_o=+7.98$ mV**，略低于理想噪声增益预测的 $10\times0.8=8$ mV。 The positive offset gives a positive output just below the ideal 8 mV.



#### 2 晶体管 h 参数与小信号模型 · Transistor h parameters and small signal model

已知 $I_{C}$=0.50 mA、$V_{T}$=25 mV、$\beta_0$=80、$V_{A}$=75 V、$V_{CE}$=5 V，求 $g_{m}$、$r_{\pi}$、$r_{o}$ 及混合 π 模型对应的 $h_{oe}$。

Given $I_{C}$=0.50 mA, $V_{T}$=25 mV, $\beta_0$=80, $V_{A}$=75 V, and $V_{CE}$=5 V, find $g_{m}$, $r_{\pi}$, $r_{o}$, and $h_{oe}$ in the hybrid-pi approximation.

![题图 1 / Figure 1](figures/fig-32.png)

**分步解析 / Worked solution**

1. **把偏置变成斜率。** $g_m=0.50\,\mathrm{mA}/25\,\mathrm{mV}=0.020\,\mathrm S$，所以 $r_\pi=80/0.020=4.00$ kΩ。 Use the bias current to find the slope, then divide the current gain by the slope.
2. **查输出路径。** 保留 $V_{CE}$，$r_o=(75+5)/(0.50\times10^{-3})=160$ kΩ。 Include the operating voltage when finding output resistance.
3. **对应 h 参数。** 令 $i_b=0$，则 $v_{be}=0$，受控源电流为零。剩下 $i_c=v_{ce}/r_o$，故 **$h_{oe}=1/r_o=6.25$ μS**。 An open input disables the controlled current in this model. The remaining conductance is the reciprocal of the output resistance.



#### 3 两级加载 · Two stage loading

第一级的输出电阻为 10 kΩ，开路输出是其输入的 −20 倍。第二级输入 5 kΩ，带终端负载的电压增益为 −8。忽略整个系统的源端分压，求总增益。

Stage 1 has a 10 kΩ output resistance and open-circuit voltage gain −20. Stage 2 has 5 kΩ input resistance and voltage gain −8 with its own load attached. Find the overall gain without an input divider.

![题图 1 / Figure 1](figures/fig-54.png)

**分步解析 / Worked solution**

1. **假设输入为 1 mV。** 第一级开路输出为 −20 mV。 With 1 mV applied, the first stage produces −20 mV before loading.
2. **接上第二级。** 10 kΩ 与 5 kΩ 分压，第二级实际只收到 $-20\times5/(10+5)=-6.67$ mV。 The second input receives one third of the open-circuit voltage.
3. **再乘带载增益。** 两次反相后，输出约 $(-6.67)(-8)=+53.3$ mV。除以原来的 1 mV 得 **+53.3 V/V**，约 $20\log_{10}(53.3)=34.5$ dB。 The two inversions cancel. Divide the final output by the original input to obtain the positive voltage gain.



#### 4 两种输入共用一个 Q 点 · Two Drives at One Bias Point

匹配 BJT 差分对有 $I_C=50$ μA、$\beta_0=100$、$V_T=25$ mV、$R_C=20$ kΩ、$R_{EE}=20$ kΩ，忽略 $r_o$。比较两种输入。情况 A 为 $(v_1,v_2)=(+0.5,-0.5)$ mV。情况 B 为 $(+1,+1)$ mV。分别求左集电极对地输出与差分输出。

A matched BJT pair has $I_C=50$ μA, $\beta_0=100$, $V_T=25$ mV, $R_C=R_{EE}=20$ kΩ, and negligible Early effect. Compare the left and differential outputs for (+0.5, −0.5) mV and for (+1, +1) mV.

![题图 1 / Figure 1](figures/fig-61.png)

**分步解析 / Worked solution**

1. 同一个 Q 点给 $g_m=2$ mS、$r_\pi=50$ kΩ。情况 A 有 $v_{id}=1$ mV，$v_{ic}=0$。左输出是 $-(2\,\mathrm{mS})(20\,\mathrm{k\Omega})(0.5\,\mathrm{mV})=-20$ mV，右输出 +20 mV，差分为 **−40 mV**。 The common bias sets $g_m=2$ mS and $r_\pi=50$ kΩ. The differential input produces opposite 20 mV collector changes, giving −40 mV left minus right.
2. 情况 B 有 $v_{id}=0$，$v_{ic}=1$ mV。共模半电路分母为 $50\,\mathrm{k\Omega}+2(101)(20\,\mathrm{k\Omega})=4.09$ MΩ。一个输出的增益为 $-100(20\,\mathrm{k\Omega})/(4.09\,\mathrm{M\Omega})\approx-0.489$，所以左、右都为 **−0.489 mV**，差分为 **0 mV**。 In common mode, the half-circuit denominator is 4.09 MΩ and both collectors move by −0.489 mV. Their difference is zero.



[↑ 返回目录 · Contents](#toc)