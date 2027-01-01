// 广东工业大学《现代控制理论基础》4 套完整试卷（2025 A + 2022 A/B + 高分押题模拟卷）
// 及自适应深浅色高清矢量状态结构图 SVG（100% SymPy 符号校验无误）

window.SVG_DIAGRAMS = {
  // 3 阶能控标准型状态结构图（适配 2022 B 卷一.3 及一般 3 阶含 D 系统）
  ccfGeneral: `
    <div style="overflow-x:auto;-webkit-overflow-scrolling:touch;padding:6px 0">
      <svg viewBox="0 0 760 275" width="740" height="268" style="display:block;max-width:none;font-family:ui-serif,Georgia,serif;color:var(--text)" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="currentColor" />
          </marker>
          <marker id="arr-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--primary)" />
          </marker>
          <marker id="arr-w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--warning)" />
          </marker>
        </defs>

        <!-- 标题标注 -->
        <text x="12" y="20" font-size="13" font-weight="700" fill="var(--primary)" font-family="sans-serif">图 A：3 阶能控标准型状态结构图（虚线为同阶含 D 直通支路；相加点统一标 +，负号写在反馈方块内防双负坑！）</text>

        <!-- 输入 u 到左相加点 -->
        <text x="18" y="139" font-size="16" font-style="italic" font-weight="700" fill="currentColor">u</text>
        <line x1="36" y1="134" x2="80" y2="134" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr)" />
        <circle cx="96" cy="134" r="14" fill="var(--surface)" stroke="var(--primary)" stroke-width="2" />
        <text x="96" y="139" font-size="16" font-weight="800" text-anchor="middle" fill="var(--primary)">+</text>
        <text x="72" y="126" font-size="12" fill="var(--primary)" font-weight="700">+</text>

        <!-- 顶部 D 直通虚线（同阶时画，严格真分式 D=0 不画） -->
        <circle cx="54" cy="134" r="3" fill="var(--warning)" />
        <path d="M 54 134 L 54 44 L 350 44" fill="none" stroke="var(--warning)" stroke-width="1.5" stroke-dasharray="5,4" marker-end="url(#arr-w)" />
        <rect x="352" y="31" width="44" height="26" rx="5" fill="var(--surface)" stroke="var(--warning)" stroke-width="1.5" stroke-dasharray="4,3" />
        <text x="374" y="49" font-size="14" font-style="italic" text-anchor="middle" fill="var(--warning)" font-weight="700">D</text>
        <path d="M 396 44 L 682 44 L 682 65" fill="none" stroke="var(--warning)" stroke-width="1.5" stroke-dasharray="5,4" marker-end="url(#arr-w)" />
        <text x="412" y="39" font-size="11" fill="var(--warning)" font-family="sans-serif">仅 D≠0 时画</text>

        <!-- 3 个积分器链：x3_dot -> [∫] -> x3 -> [∫] -> x2 -> [∫] -> x1 -->
        <line x1="110" y1="134" x2="170" y2="134" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr)" />
        <text x="140" y="125" font-size="14" font-style="italic" text-anchor="middle" fill="currentColor">ẋ₃</text>
        <rect x="172" y="114" width="52" height="40" rx="6" fill="var(--surface)" stroke="currentColor" stroke-width="2" />
        <text x="198" y="140" font-size="18" text-anchor="middle" fill="currentColor">∫</text>

        <line x1="224" y1="134" x2="320" y2="134" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr)" />
        <text x="272" y="125" font-size="14" font-style="italic" text-anchor="middle" fill="currentColor">x₃ = ẋ₂</text>
        <rect x="322" y="114" width="52" height="40" rx="6" fill="var(--surface)" stroke="currentColor" stroke-width="2" />
        <text x="348" y="140" font-size="18" text-anchor="middle" fill="currentColor">∫</text>

        <line x1="374" y1="134" x2="470" y2="134" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr)" />
        <text x="422" y="125" font-size="14" font-style="italic" text-anchor="middle" fill="currentColor">x₂ = ẋ₁</text>
        <rect x="472" y="114" width="52" height="40" rx="6" fill="var(--surface)" stroke="currentColor" stroke-width="2" />
        <text x="498" y="140" font-size="18" text-anchor="middle" fill="currentColor">∫</text>

        <line x1="524" y1="134" x2="585" y2="134" stroke="currentColor" stroke-width="1.8" />
        <text x="556" y="125" font-size="14" font-style="italic" text-anchor="middle" fill="currentColor">x₁</text>

        <!-- 上方输出支路 C = [b0, b1, b2] -->
        <!-- x3 -> b2 -->
        <circle cx="272" cy="134" r="3.2" fill="currentColor" />
        <path d="M 272 134 L 272 80 L 350 80" fill="none" stroke="var(--primary)" stroke-width="1.6" marker-end="url(#arr-p)" />
        <rect x="352" y="68" width="44" height="24" rx="5" fill="var(--surface)" stroke="var(--primary)" stroke-width="1.6" />
        <text x="374" y="85" font-size="13" font-style="italic" text-anchor="middle" fill="var(--primary)" font-weight="700">b₂</text>
        <line x1="396" y1="80" x2="665" y2="80" stroke="var(--primary)" stroke-width="1.6" marker-end="url(#arr-p)" />

        <!-- x2 -> b1 -->
        <circle cx="422" cy="134" r="3.2" fill="currentColor" />
        <path d="M 422 134 L 422 96 L 478 96" fill="none" stroke="var(--primary)" stroke-width="1.6" marker-end="url(#arr-p)" />
        <rect x="480" y="84" width="44" height="24" rx="5" fill="var(--surface)" stroke="var(--primary)" stroke-width="1.6" />
        <text x="502" y="101" font-size="13" font-style="italic" text-anchor="middle" fill="var(--primary)" font-weight="700">b₁</text>
        <path d="M 524 96 L 682 96 L 682 95" fill="none" stroke="var(--primary)" stroke-width="1.6" />
        <line x1="682" y1="96" x2="682" y2="95" stroke="var(--primary)" stroke-width="1.6" />

        <!-- x1 -> b0 -->
        <circle cx="585" cy="134" r="3.2" fill="currentColor" />
        <path d="M 585 134 L 585 134 L 600 134" fill="none" stroke="var(--primary)" stroke-width="1.6" marker-end="url(#arr-p)" />
        <rect x="602" y="122" width="44" height="24" rx="5" fill="var(--surface)" stroke="var(--primary)" stroke-width="1.6" />
        <text x="624" y="139" font-size="13" font-style="italic" text-anchor="middle" fill="var(--primary)" font-weight="700">b₀</text>
        <path d="M 646 134 L 682 134 L 682 97" fill="none" stroke="var(--primary)" stroke-width="1.6" marker-end="url(#arr-p)" />

        <!-- 右侧输出相加点到 y -->
        <circle cx="682" cy="80" r="14" fill="var(--surface)" stroke="var(--primary)" stroke-width="2" />
        <text x="682" y="85" font-size="16" font-weight="800" text-anchor="middle" fill="var(--primary)">+</text>
        <line x1="696" y1="80" x2="732" y2="80" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr)" />
        <text x="742" y="85" font-size="16" font-style="italic" font-weight="700" fill="currentColor">y</text>

        <!-- 下方反馈支路 A 底行 [-a0, -a1, -a2] -->
        <!-- x3 -> -a2 -->
        <path d="M 272 134 L 272 184 L 222 184" fill="none" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr)" />
        <rect x="172" y="172" width="48" height="24" rx="5" fill="var(--surface)" stroke="currentColor" stroke-width="1.6" />
        <text x="196" y="189" font-size="13" font-style="italic" text-anchor="middle" fill="currentColor">−a₂</text>
        <path d="M 172 184 L 96 184 L 96 150" fill="none" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr)" />

        <!-- x2 -> -a1 -->
        <path d="M 422 134 L 422 218 L 222 218" fill="none" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr)" />
        <rect x="172" y="206" width="48" height="24" rx="5" fill="var(--surface)" stroke="currentColor" stroke-width="1.6" />
        <text x="196" y="223" font-size="13" font-style="italic" text-anchor="middle" fill="currentColor">−a₁</text>
        <path d="M 172 218 L 96 218 L 96 150" fill="none" stroke="currentColor" stroke-width="1.6" />

        <!-- x1 -> -a0 -->
        <path d="M 585 134 L 585 252 L 222 252" fill="none" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr)" />
        <rect x="172" y="240" width="48" height="24" rx="5" fill="var(--surface)" stroke="currentColor" stroke-width="1.6" />
        <text x="196" y="257" font-size="13" font-style="italic" text-anchor="middle" fill="currentColor">−a₀</text>
        <path d="M 172 252 L 96 252 L 96 150" fill="none" stroke="currentColor" stroke-width="1.6" />
      </svg>
    </div>`,

  // 3 阶对角标准型并联结构图（3 根平行水管！）
  dcfParallel: `
    <div style="overflow-x:auto;-webkit-overflow-scrolling:touch;padding:6px 0">
      <svg viewBox="0 0 680 245" width="660" height="238" style="display:block;max-width:none;font-family:ui-serif,Georgia,serif;color:var(--text)" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="currentColor" />
          </marker>
        </defs>
        <text x="10" y="20" font-size="13" font-weight="700" fill="var(--primary)" font-family="sans-serif">图 B：3 阶对角标准型并联结构图（3 根完全解耦的平行水管，一眼记住对角型！）</text>

        <!-- 输入 u 分配到 3 路 -->
        <text x="16" y="132" font-size="16" font-style="italic" font-weight="700" fill="currentColor">u</text>
        <line x1="34" y1="127" x2="72" y2="127" stroke="currentColor" stroke-width="1.8" />
        <line x1="72" y1="54" x2="72" y2="200" stroke="currentColor" stroke-width="1.8" />

        <!-- 支路 1 -->
        <line x1="72" y1="54" x2="128" y2="54" stroke="currentColor" stroke-width="1.7" marker-end="url(#arr2)" />
        <circle cx="142" cy="54" r="12" fill="var(--surface)" stroke="var(--primary)" stroke-width="1.8" />
        <text x="142" y="59" font-size="14" font-weight="800" text-anchor="middle" fill="var(--primary)">+</text>
        <line x1="154" y1="54" x2="218" y2="54" stroke="currentColor" stroke-width="1.7" marker-end="url(#arr2)" />
        <text x="186" y="46" font-size="13" font-style="italic" text-anchor="middle" fill="currentColor">ẋ₁</text>
        <rect x="220" y="38" width="46" height="32" rx="6" fill="var(--surface)" stroke="currentColor" stroke-width="1.8" />
        <text x="243" y="60" font-size="16" text-anchor="middle" fill="currentColor">∫</text>
        <line x1="266" y1="54" x2="416" y2="54" stroke="currentColor" stroke-width="1.7" marker-end="url(#arr2)" />
        <text x="342" y="46" font-size="13" font-style="italic" text-anchor="middle" fill="currentColor">x₁</text>
        <path d="M 318 54 L 318 86 L 266 86" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#arr2)" />
        <rect x="220" y="75" width="44" height="22" rx="4" fill="var(--surface)" stroke="currentColor" stroke-width="1.4" />
        <text x="242" y="90" font-size="12" font-style="italic" text-anchor="middle" fill="currentColor">λ₁</text>
        <path d="M 220 86 L 142 86 L 142 68" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#arr2)" />
        <rect x="418" y="41" width="46" height="26" rx="5" fill="var(--surface)" stroke="var(--primary)" stroke-width="1.6" />
        <text x="441" y="59" font-size="13" font-style="italic" text-anchor="middle" fill="var(--primary)" font-weight="700">c₁</text>
        <path d="M 464 54 L 580 54 L 580 112" fill="none" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr2)" />

        <!-- 支路 2 -->
        <line x1="72" y1="127" x2="128" y2="127" stroke="currentColor" stroke-width="1.7" marker-end="url(#arr2)" />
        <circle cx="142" cy="127" r="12" fill="var(--surface)" stroke="var(--primary)" stroke-width="1.8" />
        <text x="142" y="132" font-size="14" font-weight="800" text-anchor="middle" fill="var(--primary)">+</text>
        <line x1="154" y1="127" x2="218" y2="127" stroke="currentColor" stroke-width="1.7" marker-end="url(#arr2)" />
        <text x="186" y="119" font-size="13" font-style="italic" text-anchor="middle" fill="currentColor">ẋ₂</text>
        <rect x="220" y="111" width="46" height="32" rx="6" fill="var(--surface)" stroke="currentColor" stroke-width="1.8" />
        <text x="243" y="133" font-size="16" text-anchor="middle" fill="currentColor">∫</text>
        <line x1="266" y1="127" x2="416" y2="127" stroke="currentColor" stroke-width="1.7" marker-end="url(#arr2)" />
        <text x="342" y="119" font-size="13" font-style="italic" text-anchor="middle" fill="currentColor">x₂</text>
        <path d="M 318 127 L 318 159 L 266 159" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#arr2)" />
        <rect x="220" y="148" width="44" height="22" rx="4" fill="var(--surface)" stroke="currentColor" stroke-width="1.4" />
        <text x="242" y="163" font-size="12" font-style="italic" text-anchor="middle" fill="currentColor">λ₂</text>
        <path d="M 220 159 L 142 159 L 142 141" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#arr2)" />
        <rect x="418" y="114" width="46" height="26" rx="5" fill="var(--surface)" stroke="var(--primary)" stroke-width="1.6" />
        <text x="441" y="132" font-size="13" font-style="italic" text-anchor="middle" fill="var(--primary)" font-weight="700">c₂</text>
        <line x1="464" y1="127" x2="564" y2="127" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr2)" />

        <!-- 支路 3 -->
        <line x1="72" y1="200" x2="128" y2="200" stroke="currentColor" stroke-width="1.7" marker-end="url(#arr2)" />
        <circle cx="142" cy="200" r="12" fill="var(--surface)" stroke="var(--primary)" stroke-width="1.8" />
        <text x="142" y="205" font-size="14" font-weight="800" text-anchor="middle" fill="var(--primary)">+</text>
        <line x1="154" y1="200" x2="218" y2="200" stroke="currentColor" stroke-width="1.7" marker-end="url(#arr2)" />
        <text x="186" y="192" font-size="13" font-style="italic" text-anchor="middle" fill="currentColor">ẋ₃</text>
        <rect x="220" y="184" width="46" height="32" rx="6" fill="var(--surface)" stroke="currentColor" stroke-width="1.8" />
        <text x="243" y="206" font-size="16" text-anchor="middle" fill="currentColor">∫</text>
        <line x1="266" y1="200" x2="416" y2="200" stroke="currentColor" stroke-width="1.7" marker-end="url(#arr2)" />
        <text x="342" y="192" font-size="13" font-style="italic" text-anchor="middle" fill="currentColor">x₃</text>
        <path d="M 318 200 L 318 232 L 266 232" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#arr2)" />
        <rect x="220" y="221" width="44" height="22" rx="4" fill="var(--surface)" stroke="currentColor" stroke-width="1.4" />
        <text x="242" y="236" font-size="12" font-style="italic" text-anchor="middle" fill="currentColor">λ₃</text>
        <path d="M 220 232 L 142 232 L 142 214" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#arr2)" />
        <rect x="418" y="187" width="46" height="26" rx="5" fill="var(--surface)" stroke="var(--primary)" stroke-width="1.6" />
        <text x="441" y="205" font-size="13" font-style="italic" text-anchor="middle" fill="var(--primary)" font-weight="700">c₃</text>
        <path d="M 464 200 L 580 200 L 580 143" fill="none" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr2)" />

        <!-- 汇总相加点到 y -->
        <circle cx="580" cy="127" r="14" fill="var(--surface)" stroke="var(--primary)" stroke-width="2" />
        <text x="580" y="132" font-size="16" font-weight="800" text-anchor="middle" fill="var(--primary)">+</text>
        <line x1="594" y1="127" x2="640" y2="127" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr2)" />
        <text x="652" y="132" font-size="16" font-style="italic" font-weight="700" fill="currentColor">y</text>
      </svg>
    </div>`
};

window.PAST_EXAMS = [
  {
    id: '2025a',
    title: '2025–2026 A 卷（最新真题）',
    subtitle: '广东工业大学 2025–2026 学年第 1 学期 · 4 道大题 · 100 分 · 严格对应 60/40 考纲',
    questions: [
      {
        id: '25a-1',
        num: '第 1 题',
        pts: 25,
        tag: '建模 + 对偶系统 + 能观性',
        prompt: String.raw`系统的动态特性由下列微分方程描述：$$\overset{\dots}{y} + 6\ddot{y} + 11\dot{y} + 6y = 6u$$
          (1) 列出其相应的状态空间表达式。（15 分）<br/>
          (2) 列出其对偶系统的状态空间表达式。（5 分）<br/>
          (3) 判断对偶系统是否能观。（5 分）`,
        answer: String.raw`
          <div class="ex-step"><strong>(1) 原系统状态空间表达式（15 分）：</strong>令 \(\begin{cases} x_1 = y \\ x_2 = \dot{y} \\ x_3 = \ddot{y} \end{cases}\)，由原方程移项得 \(\dot{x}_3 = -6x_1 - 11x_2 - 6x_3 + 6u\)：
            $$\begin{cases} \begin{bmatrix}\dot{x}_1 \\ \dot{x}_2 \\ \dot{x}_3\end{bmatrix} = \begin{bmatrix}0 & 1 & 0 \\ 0 & 0 & 1 \\ -6 & -11 & -6\end{bmatrix}\begin{bmatrix}x_1 \\ x_2 \\ x_3\end{bmatrix} + \begin{bmatrix}0 \\ 0 \\ 6\end{bmatrix}u \\ y = \begin{bmatrix}1 & 0 & 0\end{bmatrix}\begin{bmatrix}x_1 \\ x_2 \\ x_3\end{bmatrix} \end{cases}$$</div>
          <div class="ex-step"><strong>(2) 对偶系统（5 分，\(A^*=A^T,\; B^*=C^T,\; C^*=B^T\)，换新字母）：</strong>
            $$\begin{cases} \dot{z} = \begin{bmatrix}0 & 0 & -6 \\ 1 & 0 & -11 \\ 0 & 1 & -6\end{bmatrix}z + \begin{bmatrix}1 \\ 0 \\ 0\end{bmatrix}v \\ w = \begin{bmatrix}0 & 0 & 6\end{bmatrix}z \end{cases}$$</div>
          <div class="ex-step"><strong>(3) 判对偶系统能观性（5 分）：</strong>算 \(N^* = \begin{bmatrix}C^* \\ C^*A^* \\ C^*(A^*)^2\end{bmatrix} = \begin{bmatrix}0 & 0 & 6 \\ 0 & 6 & -36 \\ 6 & -36 & 150\end{bmatrix}\)，\(\det(N^*) = -216 \neq 0 \implies\) <strong>完全能观测</strong>！（也可由原系统能控 + 对偶原理秒证！）</div>`
      },
      {
        id: '25a-2',
        num: '第 2 题',
        pts: 15,
        tag: '3 阶分块对角阵求状态转移矩阵',
        prompt: String.raw`试求系统 \(\begin{cases} \dot{x} = \begin{bmatrix}1 & -1 & 0 \\ -1 & 1 & 0 \\ 0 & 0 & 1\end{bmatrix}x + \begin{bmatrix}1 \\ 1 \\ 1\end{bmatrix}u \\ y = \begin{bmatrix}3 & 2 & 1\end{bmatrix}x \end{cases}\) 的状态转移矩阵。`,
        answer: String.raw`
          <div class="ex-step"><strong>审题提醒：</strong>状态转移矩阵 \(e^{At}\) 只取决于 \(A\)，题目里的 \(B, C\) 是干扰项！</div>
          <div class="ex-step"><strong>第 1 步（分块拆解，2 分）：</strong>\(A = \begin{bmatrix}A_1 & 0 \\ 0 & A_2\end{bmatrix}\)，其中 \(A_1=\begin{bmatrix}1&-1\\-1&1\end{bmatrix},\; A_2=[1]\)。右下块直接得 \(e^{A_2 t} = e^t\)。</div>
          <div class="ex-step"><strong>第 2 步（拉氏变换法求左上块，9 分）：</strong>
            $$sI - A_1 = \begin{bmatrix}s-1 & 1 \\ 1 & s-1\end{bmatrix},\quad \det(sI - A_1) = (s-1)^2 - 1 = s(s-2)$$
            $$(sI - A_1)^{-1} = \frac{1}{s(s-2)}\begin{bmatrix}s-1 & -1 \\ -1 & s-1\end{bmatrix} = \begin{bmatrix}\frac{1/2}{s}+\frac{1/2}{s-2} & \frac{1/2}{s}-\frac{1/2}{s-2} \\[4pt] \frac{1/2}{s}-\frac{1/2}{s-2} & \frac{1/2}{s}+\frac{1/2}{s-2}\end{bmatrix}$$</div>
          <div class="ex-step"><strong>第 3 步（反变换并拼回 3 阶，4 分）：</strong>
            $$\Phi(t) = e^{At} = \begin{bmatrix}\frac{1+e^{2t}}{2} & \frac{1-e^{2t}}{2} & 0 \\[5pt] \frac{1-e^{2t}}{2} & \frac{1+e^{2t}}{2} & 0 \\[5pt] 0 & 0 & e^t\end{bmatrix}$$
            验算：\(t=0\) 时 \(\Phi(0)=I\) ✅！</div>`
      },
      {
        id: '25a-3',
        num: '第 3 题',
        pts: 20,
        tag: '李雅普诺夫第一法 + 第二法双法判稳',
        prompt: String.raw`试用两种方法判断系统 \(\dot{x} = \begin{bmatrix}-1 & 1 \\ 2 & -3\end{bmatrix}x\) 在平衡点处的稳定性。`,
        answer: String.raw`
          <div class="ex-step">因 \(\det(A)=3-2=1\neq 0\)，唯一平衡点为原点 \(x_e=\begin{bmatrix}0 \\ 0\end{bmatrix}\)。</div>
          <div class="ex-step"><strong>方法一：李雅普诺夫第一法（特征值法，8 分）：</strong>
            $$\det(\lambda I - A) = (\lambda+1)(\lambda+3) - 2 = \lambda^2 + 4\lambda + 1 = 0 \implies \lambda_{1,2} = -2 \pm \sqrt{3}$$
            因 \(\sqrt{3} < 2\)，两特征值均严格小于 \(0\)，故原点<strong>渐近稳定</strong>（线性系统为大范围渐近稳定）。</div>
          <div class="ex-step"><strong>方法二：李雅普诺夫第二法（直接配方法，12 分）：</strong>取 \(V(x) = x_1^2 + x_2^2\)，显然 \(V(x)\) <strong>正定</strong>且<strong>径向无界</strong>（\(\|x\|\to\infty \Rightarrow V\to\infty\)）。沿系统轨线求导：
            $$\dot{V}(x) = 2x_1(-x_1+x_2) + 2x_2(2x_1-3x_2) = -2x_1^2 + 6x_1 x_2 - 6x_2^2 = -2\left(x_1 - \frac{3}{2}x_2\right)^2 - \frac{3}{2}x_2^2 < 0\;(x\neq 0)$$
            \(\dot{V}(x)\) <strong>负定</strong>，由李雅普诺夫第二法得系统在原点<strong>大范围渐近稳定</strong>！（亦可用 \(A^T P+PA=-I\) 解得正定阵 \(P=\begin{bmatrix}7/4 & 5/8 \\ 5/8 & 3/8\end{bmatrix}\) 同满分！）</div>`
      },
      {
        id: '25a-4',
        num: '第 4 题（压轴）',
        pts: 40,
        tag: '化能控标准型 + 极点配置两问联动',
        prompt: String.raw`考虑系统 \(\begin{cases} \dot{x} = \begin{bmatrix}0 & 1 & 0 \\ -2 & -3 & 0 \\ -1 & 1 & -3\end{bmatrix}x + \begin{bmatrix}0 \\ 1 \\ 0\end{bmatrix}u \\ y = \begin{bmatrix}0 & 0 & 1\end{bmatrix}x \end{cases}\)：<br/>
          (1) 判断该系统是否能转化为能控标准型，若可以，请转化为能控标准型，若不行，请进行能控性分解。（20 分）<br/>
          (2) 判断该系统是否能进行极点配置，若可以，请配置极点为 \(-2,\; -1\pm j\)。（20 分）`,
        answer: String.raw`
          <div class="ex-step"><strong>(1) 能控性判别与化能控 I 型（20 分，统一 PPT 变换 \(x = T_{C1}\bar{x}\)）：</strong><br/>
            ① 算 \(M = \begin{bmatrix}b & Ab & A^2 b\end{bmatrix} = \begin{bmatrix}0 & 1 & -3 \\ 1 & -3 & 7 \\ 0 & 1 & -7\end{bmatrix}\)，按第 1 列展开 \(\det(M) = 4 \neq 0 \implies\) 完全能控，<strong>可以化为能控标准型</strong>。<br/>
            ② 解 \(q_1^T M = [0, 0, 1]\) 得 \(q_1^T = \begin{bmatrix}\frac{1}{4} & 0 & -\frac{1}{4}\end{bmatrix}\)，递推叠出 \(T_{C1}^{-1}\)（并求逆或直接用 PPT 公式得 \(T_{C1}\)）：
            $$T_{C1}^{-1} = \begin{bmatrix}\frac{1}{4} & 0 & -\frac{1}{4} \\[3pt] \frac{1}{4} & 0 & \frac{3}{4} \\[3pt] -\frac{3}{4} & 1 & -\frac{9}{4}\end{bmatrix},\qquad T_{C1} = \begin{bmatrix}3 & 1 & 0 \\ 0 & 3 & 1 \\ -1 & 1 & 0\end{bmatrix}$$
            ③ 原特征多项式 \(\det(sI-A)=(s+3)(s^2+3s+2)=s^3+6s^2+11s+6\)；\(\bar{C}=CT_{C1}=\begin{bmatrix}-1 & 1 & 0\end{bmatrix}\)：
            $$\begin{cases} \dot{\bar{x}} = \begin{bmatrix}0 & 1 & 0 \\ 0 & 0 & 1 \\ -6 & -11 & -6\end{bmatrix}\bar{x} + \begin{bmatrix}0 \\ 0 \\ 1\end{bmatrix}u \\ y = \begin{bmatrix}-1 & 1 & 0\end{bmatrix}\bar{x} \end{cases}$$</div>
          <div class="ex-step"><strong>(2) 极点配置（20 分，复用第 1 问 10 秒秒杀！）：</strong><br/>
            ① 因第 (1) 问已证系统完全能控，故<strong>可以任意配置极点</strong>。<br/>
            ② 显式声明取标准负反馈 <strong>\(u = -Kx\)</strong>；期望多项式 \(f(\lambda^*) = (\lambda+2)[(\lambda+1)^2+1] = \lambda^3 + 4\lambda^2 + 6\lambda + 4\)。<br/>
            ③ 标准型下 \(\bar{K} = [4-6,\; 6-11,\; 4-6] = [-2,\; -5,\; -2]\)，由 \(\bar{x}=T_{C1}^{-1}x\) 换回原坐标系：
            $$K = \bar{K}T_{C1}^{-1} = \begin{bmatrix}-2 & -5 & -2\end{bmatrix}\begin{bmatrix}\frac{1}{4} & 0 & -\frac{1}{4} \\[3pt] \frac{1}{4} & 0 & \frac{3}{4} \\[3pt] -\frac{3}{4} & 1 & -\frac{9}{4}\end{bmatrix} = \begin{bmatrix}-\frac{1}{4} & -2 & \frac{5}{4}\end{bmatrix}$$
            <em>（验闭环迹 \(0+(-1)+(-3)=-4\) 匹配；若写 \(u=+Kx\) 则 \(K=[\frac{1}{4}, 2, -\frac{5}{4}]\)。）</em></div>`
      }
    ]
  },
  {
    id: '2022a',
    title: '2022–2023 A 卷',
    subtitle: '广东工业大学 2022–2023 学年第 1 学期 · 三大题共 7 小题 · 100 分',
    questions: [
      {
        id: '22a-1', num: '一.1', pts: 10, tag: '传函转状态空间',
        prompt: String.raw`将以下传递函数模型变换为状态空间模型：$$G(s) = \frac{2s^2 + 18s + 40}{s^3 + 6s^2 + 11s + 6}$$`,
        answer: String.raw`
          <div class="ex-step"><strong>法一（能控标准型，首选）：</strong>$$\begin{cases} \dot{x} = \begin{bmatrix}0 & 1 & 0 \\ 0 & 0 & 1 \\ -6 & -11 & -6\end{bmatrix}x + \begin{bmatrix}0 \\ 0 \\ 1\end{bmatrix}u \\ y = \begin{bmatrix}40 & 18 & 2\end{bmatrix}x \end{cases}$$</div>
          <div class="ex-step"><strong>法二（对角标准型，备选）：</strong>\(G(s)=\dfrac{12}{s+1}-\dfrac{12}{s+2}+\dfrac{2}{s+3}\)，\(A=\begin{bmatrix}-1&0&0\\0&-2&0\\0&0&-3\end{bmatrix},\; B=\begin{bmatrix}1\\1\\1\end{bmatrix},\; C=\begin{bmatrix}12&-12&2\end{bmatrix}\)。</div>`
      },
      {
        id: '22a-2', num: '一.2', pts: 15, tag: '小车弹簧-阻尼建模（含 u̇ 陷阱！）',
        prompt: String.raw`弹簧-质量-阻尼器系统安装在不计质量的小车上，\(u, y\) 分别为小车与质量体 \(m\) 的对地位移（弹簧系数 \(k\)、阻尼系数 \(b\)，忽略摩擦）。建立 \(u\) 为输入、\(y\) 为输出的状态空间模型。`,
        answer: String.raw`
          <div class="ex-step">1. 牛顿第二定律：\(m\ddot{y} = k(u-y) + b(\dot{u}-\dot{y}) \implies \ddot{y} + \frac{b}{m}\dot{y} + \frac{k}{m}y = \frac{b}{m}\dot{u} + \frac{k}{m}u\)（5 分）。</div>
          <div class="ex-step">2. <strong>写法 A（消 \(\dot{u}\) 法，\(x_1=y\)）：</strong>把 \(\frac{b}{m}\dot{u}\) 移到左边合并，设 \(\begin{cases} x_1 = y \\ x_2 = \dot{y} - \frac{b}{m}u \end{cases}\)（5 分），整理得（5 分）：
            $$\begin{cases} \begin{bmatrix}\dot{x}_1 \\ \dot{x}_2\end{bmatrix} = \begin{bmatrix}0 & 1 \\ -\frac{k}{m} & -\frac{b}{m}\end{bmatrix}\begin{bmatrix}x_1 \\ x_2\end{bmatrix} + \begin{bmatrix}\frac{b}{m} \\[4pt] \frac{k}{m} - \frac{b^2}{m^2}\end{bmatrix}u \\ y = \begin{bmatrix}1 & 0\end{bmatrix}\begin{bmatrix}x_1 \\ x_2\end{bmatrix} \end{cases}$$
            <em>（<strong>写法 B（能控标准型，同样满分）：</strong>引中间变量 \(z\) 令 \(x_1=z,\, x_2=\dot{z}\)，得 \(B=[0, 1]^T,\, C=[\frac{k}{m}, \frac{b}{m}]\)！）</em></div>`
      },
      {
        id: '22a-3', num: '一.3', pts: 20, tag: '2 阶 LTI 运动行为 x(t) 与 y(t)',
        prompt: String.raw`已知 \(\begin{cases} \dot{x} = \begin{bmatrix}0 & 2 \\ -3 & -5\end{bmatrix}x + \begin{bmatrix}1 \\ 2\end{bmatrix}u \\ y = \begin{bmatrix}1 & 5\end{bmatrix}x \end{cases}\)，\(x(0)=\begin{bmatrix}1 \\ 1\end{bmatrix}\)，求在输入 \(u(t) = 1 + t\;(t\ge 0)\) 作用下的 \(x(t)\) 和 \(y(t)\)。`,
        answer: String.raw`
          <div class="ex-step">1. \((sI-A)^{-1} = \dfrac{1}{(s+2)(s+3)}\begin{bmatrix}s+5 & 2 \\ -3 & s\end{bmatrix}\)（6 分）；\(U(s)=\dfrac{s+1}{s^2}\)。</div>
          <div class="ex-step">2. 算 \(X(s)=(sI-A)^{-1}[x(0)+BU(s)]\) 并部分分式展开（11 分）：
            $$\begin{cases} X_1(s) = \dfrac{5}{12s} + \dfrac{3}{2s^2} + \dfrac{13}{4(s+2)} - \dfrac{8}{3(s+3)} \\[8pt] X_2(s) = \dfrac{1}{4s} - \dfrac{1}{2s^2} - \dfrac{13}{4(s+2)} + \dfrac{4}{s+3} \end{cases}$$
            反变换得（\(t \ge 0\)）：
            $$x(t) = \begin{bmatrix}\dfrac{3}{2}t + \dfrac{5}{12} + \dfrac{13}{4}e^{-2t} - \dfrac{8}{3}e^{-3t} \\[8pt] -\dfrac{1}{2}t + \dfrac{1}{4} - \dfrac{13}{4}e^{-2t} + 4e^{-3t}\end{bmatrix}$$</div>
          <div class="ex-step">3. 输出响应（3 分）：\(y(t) = x_1(t) + 5x_2(t) = -t + \dfrac{5}{3} - 13e^{-2t} + \dfrac{52}{3}e^{-3t}\;(t \ge 0)\)。</div>`
      },
      {
        id: '22a-4', num: '二.1', pts: 8, tag: '8 分必背文字简答',
        prompt: String.raw`考察非线性系统 \(\dot{x} = f(x)\)，试叙述李雅普诺夫第二方法判断系统稳定性的内容。`,
        answer: String.raw`
          <div class="ex-step">设原点 \(x=0\) 为平衡状态（\(f(0)=0\)）。若在原点邻域 \(\Omega\) 内存在连续可微标量函数 \(V(x)\)，满足 \(V(0)=0\)，沿系统轨线导数为 \(\dot{V}(x) = \left(\frac{\partial V}{\partial x}\right)^T f(x)\)，则：</div>
          <div class="ex-step">1. <strong>稳定：</strong>\(V(x)\) 正定且 \(\dot{V}(x)\) 半负定（\(\dot{V}\le 0\)）；</div>
          <div class="ex-step">2. <strong>渐近稳定：</strong>\(V(x)\) 正定且 \(\dot{V}(x)\) 负定（或 \(\dot{V}\) 半负定且除原点外无非零轨线恒使 \(\dot{V}\equiv 0\)）；</div>
          <div class="ex-step">3. <strong>大范围渐近稳定：</strong>渐近稳定条件在全空间 \(\mathbb{R}^n\) 成立，且满足<strong>径向无界</strong>（\(\|x\|\to\infty\) 时 \(V(x)\to\infty\)）；</div>
          <div class="ex-step">4. <strong>不稳定：</strong>若存在 \(V(x)\) 使 \(\dot{V}(x)\) 正定，且在原点任意小邻域内都存在点使 \(V(x)>0\)。</div>`
      },
      {
        id: '22a-5', num: '二.2', pts: 15, tag: '能控性判别 + 化能控标准型',
        prompt: String.raw`判断下面系统的能控性，若系统完全能控，化为能控标准型，否则按能控性分解：$$A = \begin{bmatrix}1 & -2 \\ 3 & 4\end{bmatrix},\quad b = \begin{bmatrix}1 \\ 1\end{bmatrix},\quad C = \begin{bmatrix}-1 & 1\end{bmatrix}$$`,
        answer: String.raw`
          <div class="ex-step">1. \(M = \begin{bmatrix}1 & -1 \\ 1 & 7\end{bmatrix}\)，\(\det(M)=8\neq 0 \implies\) 完全能控。</div>
          <div class="ex-step">2. \(q_1^T = \begin{bmatrix}-\frac{1}{8} & \frac{1}{8}\end{bmatrix}\)，按 PPT 统一变换 \(x=T_{C1}\bar{x}\) 得 \(T_{C1}^{-1}=\begin{bmatrix}-\frac{1}{8} & \frac{1}{8} \\[3pt] \frac{1}{4} & \frac{3}{4}\end{bmatrix},\; T_{C1}=\begin{bmatrix}-6 & 1 \\ 2 & 1\end{bmatrix}\)。</div>
          <div class="ex-step">3. 能控 I 型：$$\begin{cases} \dot{\bar{x}} = \begin{bmatrix}0 & 1 \\ -10 & 5\end{bmatrix}\bar{x} + \begin{bmatrix}0 \\ 1\end{bmatrix}u \\ y = \begin{bmatrix}8 & 0\end{bmatrix}\bar{x} \end{cases}$$</div>`
      },
      {
        id: '22a-6', num: '二.3', pts: 17, tag: '非线性多平衡点 + 第一法',
        prompt: String.raw`设有二阶非线性系统 \(\begin{cases} \dot{x}_1 = x_2 \\ \dot{x}_2 = -\sin x_1 - x_2 \end{cases}\)：(1) 求所有平衡状态点；(2) 求各平衡点处的线性化方程，并用李雅普诺夫第一法判断是否渐近稳定。`,
        answer: String.raw`
          <div class="ex-step"><strong>(1) 所有平衡点（5 分）：</strong>令 \(\dot{x}=0\) 得 \(\begin{cases} x_1 = k\pi \\ x_2 = 0 \end{cases}\;(k \in \mathbb{Z})\)。</div>
          <div class="ex-step"><strong>(2) 线性化与第一法（12 分）：</strong>雅可比阵 \(J(x)=\begin{bmatrix}0 & 1 \\ -\cos x_1 & -1\end{bmatrix}\)，令 \(\Delta x = x - x_e^{(k)}\)：<br/>
            • <strong>偶平衡点 \((2m\pi, 0)\)：</strong>\(\Delta\dot{x}=\begin{bmatrix}0 & 1 \\ -1 & -1\end{bmatrix}\Delta x\)，\(\lambda_{1,2}=-\frac{1}{2}\pm j\frac{\sqrt{3}}{2}\)（实部全 \(<0\)）\(\implies\) <strong>渐近稳定</strong>；<br/>
            • <strong>奇平衡点 \(((2m+1)\pi, 0)\)：</strong>\(\Delta\dot{x}=\begin{bmatrix}0 & 1 \\ 1 & -1\end{bmatrix}\Delta x\)，\(\lambda_{1,2}=\frac{-1\pm\sqrt{5}}{2}\)（有一正根）\(\implies\) <strong>不稳定</strong>。</div>`
      },
      {
        id: '22a-7', num: '第三大题', pts: 15, tag: '极点配置（⚠️ 正号 u = Kx！）',
        prompt: String.raw`给定系统 \(\dot{x} = \begin{bmatrix}1 & 2 \\ 3 & 1\end{bmatrix}x + \begin{bmatrix}1 \\ 0\end{bmatrix}u\)，利用状态反馈控制 <strong>\(u = Kx\)</strong> 使期望极点配置在 \(-2 \pm j\) 处，求增益 \(K\)。`,
        answer: String.raw`
          <div class="ex-step">1. \(M=\begin{bmatrix}1&1\\0&3\end{bmatrix},\; \det(M)=3\neq 0 \implies\) 完全能控（3 分）；期望 \(f(\lambda^*) = \lambda^2 + 4\lambda + 5\)（3 分）。</div>
          <div class="ex-step">2. 注意正号 \(A_c = A + BK = \begin{bmatrix}1+k_1 & 2+k_2 \\ 3 & 1\end{bmatrix}\)，\(\det(\lambda I-A_c) = \lambda^2 - (2+k_1)\lambda + (k_1 - 3k_2 - 5)\)；对比系数解得（9 分）：$$K = \begin{bmatrix}-6 & -\frac{16}{3}\end{bmatrix}$$</div>`
      }
    ]
  },
  {
    id: '2022b',
    title: '2022–2023 B 卷',
    subtitle: '广东工业大学 2022–2023 学年第 1 学期 · 三大题共 7 小题 · 100 分',
    questions: [
      {
        id: '22b-1', num: '一.1', pts: 10, tag: '经典机械系统建模',
        prompt: String.raw`固定墙连接阻尼器 \(B\)、弹簧 \(K\) 与质量体 \(M\)，外力 \(F\) 拉动质量体产生位移 \(y\)，写状态空间描述方程。`,
        answer: String.raw`
          <div class="ex-step">牛顿第二定律 \(M\ddot{y}+B\dot{y}+Ky=F\)；令 \(\begin{cases} x_1 = y \\ x_2 = \dot{y} \end{cases}\) 得：
            $$\begin{cases} \begin{bmatrix}\dot{x}_1 \\ \dot{x}_2\end{bmatrix} = \begin{bmatrix}0 & 1 \\ -\frac{K}{M} & -\frac{B}{M}\end{bmatrix}\begin{bmatrix}x_1 \\ x_2\end{bmatrix} + \begin{bmatrix}0 \\ \frac{1}{M}\end{bmatrix}F \\ y = \begin{bmatrix}1 & 0\end{bmatrix}\begin{bmatrix}x_1 \\ x_2\end{bmatrix} \end{cases}$$</div>`
      },
      {
        id: '22b-2', num: '一.2', pts: 20, tag: '2 阶响应（重极点约分！）',
        prompt: String.raw`已知 \(\begin{cases} \dot{x} = \begin{bmatrix}0 & 1 \\ -2 & -3\end{bmatrix}x + \begin{bmatrix}1 \\ 2\end{bmatrix}u \\ y = \begin{bmatrix}3 & 2\end{bmatrix}x \end{cases}\)，\(x(0)=\begin{bmatrix}1 \\ 2\end{bmatrix}\)，求在 \(u(t)=e^{-t}\) 作用下的 \(x(t)\) 和 \(y(t)\)。`,
        answer: String.raw`
          <div class="ex-step">1. \((sI-A)^{-1} = \dfrac{1}{(s+1)(s+2)}\begin{bmatrix}s+3 & 1 \\ -2 & s\end{bmatrix}\)，\(x(0)+BU(s) = \dfrac{s+2}{s+1}\begin{bmatrix}1 \\ 2\end{bmatrix}\)。</div>
          <div class="ex-step">2. 约去 \((s+2)\) 得 \(X(s) = \dfrac{1}{(s+1)^2}\begin{bmatrix}s+5 \\ 2s-2\end{bmatrix} = \begin{bmatrix}\frac{1}{s+1}+\frac{4}{(s+1)^2} \\[5pt] \frac{2}{s+1}-\frac{4}{(s+1)^2}\end{bmatrix}\)，反变换得：
            $$x(t) = \begin{bmatrix}(1 + 4t)e^{-t} \\ (2 - 4t)e^{-t}\end{bmatrix},\qquad y(t) = (7 + 4t)e^{-t}\quad (t \ge 0)$$</div>`
      },
      {
        id: '22b-3', num: '一.3', pts: 10, tag: '传函转状态空间 + 状态结构图',
        prompt: String.raw`设系统传递函数为 \(G(s) = \dfrac{s^2 + s + 1}{s^3 + 6s^2 + 11s + 6}\)，试给出状态空间描述，并画出其状态结构图。`,
        answer: String.raw`
          <div class="ex-step"><strong>能控标准型（5 分）：</strong>$$\begin{cases} \dot{x} = \begin{bmatrix}0 & 1 & 0 \\ 0 & 0 & 1 \\ -6 & -11 & -6\end{bmatrix}x + \begin{bmatrix}0 \\ 0 \\ 1\end{bmatrix}u \\ y = \begin{bmatrix}1 & 1 & 1\end{bmatrix}x \end{cases}$$</div>
          <div class="ex-step"><strong>状态结构图（5 分）：</strong>按下方标准图取 \(-a_0=-6,\; -a_1=-11,\; -a_2=-6,\; b_0=b_1=b_2=1\)，且 \(D=0\) 不画上方虚线即可满分！</div>` + window.SVG_DIAGRAMS.ccfGeneral
      },
      {
        id: '22b-4', num: '二.1', pts: 15, tag: '3 个系统能观测性（约当陷阱！）',
        prompt: String.raw`判断下列系统的能观测性（每小题 5 分）：<br/>
          (1) \(A=\begin{bmatrix}6&1&0&0\\0&6&0&0\\0&0&6&0\\0&0&0&6\end{bmatrix},\; C=\begin{bmatrix}0&3&2&1\end{bmatrix}\)；<br/>
          (2) \(A=\begin{bmatrix}-3&1&0\\0&-3&0\\0&0&-4\end{bmatrix},\; C=\begin{bmatrix}1&0&2\\2&0&4\end{bmatrix}\)；<br/>
          (3) \(A=\begin{bmatrix}2&-1\\-2&4\end{bmatrix},\; C=\begin{bmatrix}1&1\end{bmatrix}\)。`,
        answer: String.raw`
          <div class="ex-step"><strong>(1) 不能观测：</strong>同一特征值 \(\lambda=6\) 含 3 个约当块，首列 \(c_1=0, c_3=2, c_4=1\) 含零列且线性相关。</div>
          <div class="ex-step"><strong>(2) 完全能观测：</strong>两块对应<strong>互异特征值</strong> \(\lambda_1=-3,\; \lambda_2=-4\)，首列 \(\begin{bmatrix}1\\2\end{bmatrix}\neq 0\)、\(\begin{bmatrix}2\\4\end{bmatrix}\neq 0\)，无需彼此线性无关！</div>
          <div class="ex-step"><strong>(3) 完全能观测：</strong>\(N = \begin{bmatrix}C \\ CA\end{bmatrix} = \begin{bmatrix}1 & 1 \\ 0 & 3\end{bmatrix}\)，\(\det(N) = 3 \neq 0\)。</div>`
      },
      {
        id: '22b-5', num: '二.2', pts: 15, tag: '3 阶系统化能控 I 型',
        prompt: String.raw`求系统 \(\begin{cases} \dot{x} = \begin{bmatrix}1 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 0\end{bmatrix}x + \begin{bmatrix}0 \\ 1 \\ 1\end{bmatrix}u \\ y = \begin{bmatrix}1 & 1 & 0\end{bmatrix}x \end{cases}\) 的能控标准型。`,
        answer: String.raw`
          <div class="ex-step">1. \(M=\begin{bmatrix}0&1&1\\1&1&1\\1&0&1\end{bmatrix},\; \det(M)=-1\neq 0 \implies\) 完全能控；解 \(q_1^T M=[0,0,1]\) 得 \(q_1^T=\begin{bmatrix}1 & -1 & 1\end{bmatrix}\)。</div>
          <div class="ex-step">2. 令 \(x=T_{C1}\bar{x}\)：\(T_{C1}^{-1}=\begin{bmatrix}1&-1&1\\2&-1&1\\3&-1&2\end{bmatrix}\)，\(T_{C1}=\begin{bmatrix}-1&1&0\\-1&-1&1\\1&-2&1\end{bmatrix}\)；\(\det(sI-A)=s^3-2s^2+1\)；\(\bar{C}=CT_{C1}=\begin{bmatrix}-2 & 0 & 1\end{bmatrix}\)：
            $$\begin{cases} \dot{\bar{x}} = \begin{bmatrix}0 & 1 & 0 \\ 0 & 0 & 1 \\ -1 & 0 & 2\end{bmatrix}\bar{x} + \begin{bmatrix}0 \\ 0 \\ 1\end{bmatrix}u \\ y = \begin{bmatrix}-2 & 0 & 1\end{bmatrix}\bar{x} \end{cases}$$</div>`
      },
      {
        id: '22b-6', num: '二.3', pts: 15, tag: '不稳定系统双法判稳',
        prompt: String.raw`考虑线性定常系统 \(\begin{cases} \dot{x}_1 = x_2 \\ \dot{x}_2 = -x_1 + x_2 \end{cases}\)，分别用李雅普诺夫第一法和第二法分析平衡状态的稳定性。`,
        answer: String.raw`
          <div class="ex-step"><strong>第一法（6 分）：</strong>\(\det(\lambda I-A)=\lambda^2-\lambda+1=0 \implies \lambda_{1,2}=\frac{1}{2}\pm j\frac{\sqrt{3}}{2}\)，实部 \(>0 \implies\) <strong>不稳定</strong>。</div>
          <div class="ex-step"><strong>第二法（9 分）：</strong>解 \(A^T P+PA=-I\) 得负定阵 \(P=\begin{bmatrix}-\frac{3}{2} & \frac{1}{2} \\[3pt] \frac{1}{2} & -1\end{bmatrix}\)。取 \(W(x)=x^T(-P)x\) 正定（\(\Delta_1=\frac{3}{2}>0,\; \Delta_2=\frac{5}{4}>0\)），且 \(\dot{W}(x)=x_1^2+x_2^2\) 正定，由李雅普诺夫不稳定定理判定<strong>不稳定</strong>！</div>`
      },
      {
        id: '22b-7', num: '第三大题', pts: 15, tag: '3 阶稀疏阵极点配置',
        prompt: String.raw`已知 \(\dot{x} = \begin{bmatrix}0 & 1 & 0 \\ 0 & -1 & 1 \\ 0 & -1 & 10\end{bmatrix}x + \begin{bmatrix}0 \\ 0 \\ 10\end{bmatrix}u\)，设计状态反馈矩阵使闭环极点配置为 \(-10,\; -1\pm j\sqrt{2}\)。`,
        answer: String.raw`
          <div class="ex-step">1. 验能控 \(\det(M)=-1000\neq 0\)；期望 \(f(\lambda^*)=(\lambda+10)(\lambda^2+2\lambda+3)=\lambda^3+12\lambda^2+23\lambda+30\)。</div>
          <div class="ex-step">2. 显式取 \(u=-Kx\)，直接按第 1 列展开 \(\det(\lambda I-(A-BK)) = \lambda^3+(10k_3-9)\lambda^2+(10k_2+10k_3-9)\lambda+10k_1\)，对比系数解得：$$K = \begin{bmatrix}3 & \frac{11}{10} & \frac{21}{10}\end{bmatrix}$$</div>`
      }
    ]
  },
  {
    id: 'mock1',
    title: '高分变式押题模拟卷',
    subtitle: '专门补齐同阶 D≠0、RLC 电路、重特征值、真正不能控分解与阿克曼 3 阶配置 · 100 分',
    questions: [
      {
        id: 'm1-1', num: '一.1', pts: 10, tag: '同阶传函 D≠0 + 对角结构图',
        prompt: String.raw`已知 \(G(s) = \dfrac{s^3 + 7s^2 + 15s + 11}{s^3 + 6s^2 + 11s + 6}\)，写出<strong>对角标准型</strong>状态空间模型并画结构图。`,
        answer: String.raw`
          <div class="ex-step">拆出 \(D=1\) 并部分分式展开：\(G(s) = 1 + \dfrac{1}{s+1} - \dfrac{1}{s+2} + \dfrac{1}{s+3}\)：
            $$\begin{cases} \dot{x} = \begin{bmatrix}-1 & 0 & 0 \\ 0 & -2 & 0 \\ 0 & 0 & -3\end{bmatrix}x + \begin{bmatrix}1 \\ 1 \\ 1\end{bmatrix}u \\ y = \begin{bmatrix}1 & -1 & 1\end{bmatrix}x + u \end{cases}$$
            结构图在下方并联图基础上补一条输入 \(u\) 直通输出相加点（增益 \(1\)）的直通线即可！</div>` + window.SVG_DIAGRAMS.dcfParallel
      },
      {
        id: 'm1-2', num: '一.2', pts: 15, tag: 'RLC 串联电路建模',
        prompt: String.raw`RLC 串联电路接输入电压源 \(u(t)\)，取输出 \(y = u_R + u_C\)，建立状态空间模型。`,
        answer: String.raw`
          <div class="ex-step">选储能物理量 \(\begin{cases} x_1 = u_C \\ x_2 = i_L \end{cases}\)，由 \(i_L = C\dot{u}_C\) 与 KVL \(u = Ri_L + L\dot{i}_L + u_C\) 得：
            $$\begin{cases} \begin{bmatrix}\dot{x}_1 \\ \dot{x}_2\end{bmatrix} = \begin{bmatrix}0 & \frac{1}{C} \\[4pt] -\frac{1}{L} & -\frac{R}{L}\end{bmatrix}\begin{bmatrix}x_1 \\ x_2\end{bmatrix} + \begin{bmatrix}0 \\[4pt] \frac{1}{L}\end{bmatrix}u \\ y = \begin{bmatrix}1 & R\end{bmatrix}\begin{bmatrix}x_1 \\ x_2\end{bmatrix} \end{cases}$$</div>`
      },
      {
        id: 'm1-3', num: '一.3', pts: 20, tag: '重特征值 e^(At) 与阶跃响应',
        prompt: String.raw`已知 \(\begin{cases} \dot{x}=\begin{bmatrix}0&1\\-1&-2\end{bmatrix}x+\begin{bmatrix}0\\1\end{bmatrix}u \\ y=\begin{bmatrix}1&2\end{bmatrix}x \end{cases}\)，\(x(0)=\begin{bmatrix}2\\1\end{bmatrix}\)，\(u(t)=1\;(t\ge 0)\)，求 \(e^{At}\)、\(x(t)\) 与 \(y(t)\)。`,
        answer: String.raw`
          <div class="ex-step">1. \(\det(sI-A)=(s+1)^2\)，配凑反变换得 \(e^{At}=\begin{bmatrix}(1+t)e^{-t} & te^{-t} \\ -te^{-t} & (1-t)e^{-t}\end{bmatrix}\)。</div>
          <div class="ex-step">2. \(X(s)=\begin{bmatrix}\frac{1}{s}+\frac{1}{s+1}+\frac{2}{(s+1)^2} \\[4pt] \frac{1}{s+1}-\frac{2}{(s+1)^2}\end{bmatrix} \implies x(t)=\begin{bmatrix}1+(1+2t)e^{-t} \\ (1-2t)e^{-t}\end{bmatrix}\)，\(y(t)=1+(3-2t)e^{-t}\;(t\ge 0)\)。</div>`
      },
      {
        id: 'm1-4', num: '二.1', pts: 15, tag: '不能控系统的能控性分解',
        prompt: String.raw`对 \(A=\begin{bmatrix}1&0&-1\\0&2&1\\0&0&2\end{bmatrix},\; b=\begin{bmatrix}1\\1\\0\end{bmatrix},\; C=\begin{bmatrix}1&0&1\end{bmatrix}\) 判断能控性并做能控性分解。`,
        answer: String.raw`
          <div class="ex-step">1. \(M=\begin{bmatrix}1&1&1\\1&2&4\\0&0&0\end{bmatrix}\)，\(\mathrm{rank}(M)=2<3\)（不完全能控）。</div>
          <div class="ex-step">2. 按 PPT P13 令 \(x=R_c\bar{x}\)，取 \(R_c=\begin{bmatrix}1&1&0\\1&2&0\\0&0&1\end{bmatrix},\; R_c^{-1}=\begin{bmatrix}2&-1&0\\-1&1&0\\0&0&1\end{bmatrix}\)，算得：
            $$\bar{A}=\begin{bmatrix}0&-2&-3\\1&3&2\\0&0&2\end{bmatrix},\quad \bar{b}=\begin{bmatrix}1\\0\\0\end{bmatrix},\quad \bar{C}=\begin{bmatrix}1&1&1\end{bmatrix}$$
            前 2 维为能控子系统，第 3 维 \(\dot{\bar{x}}_{\bar{c}} = 2\bar{x}_{\bar{c}}\) 为不能控子系统。</div>`
      },
      {
        id: 'm1-5', num: '二.2', pts: 15, tag: '三次项多平衡点第一法',
        prompt: String.raw`对 \(\begin{cases} \dot{x}_1 = x_2 \\ \dot{x}_2 = -x_1 + x_1^3 - 2x_2 \end{cases}\) 求全部平衡点并用第一法判稳。`,
        answer: String.raw`
          <div class="ex-step">3 个平衡点：\((0,0), (1,0), (-1,0)\)；雅可比阵 \(J=\begin{bmatrix}0 & 1 \\ 3x_1^2-1 & -2\end{bmatrix}\)。<br/>
            • \((0,0)\)：\(\lambda_{1,2}=-1<0 \implies\) <strong>渐近稳定</strong>；<br/>
            • \((\pm 1,0)\)：\(\lambda_{1,2}=-1\pm\sqrt{3}\)（含正根 \(\sqrt{3}-1>0\)）\(\implies\) <strong>不稳定</strong>。</div>`
      },
      {
        id: 'm1-6', num: '二.3', pts: 10, tag: '约当型能控与能观对偶秒判',
        prompt: String.raw`对 \(A=\begin{bmatrix}-2&1&0\\0&-2&0\\0&0&-2\end{bmatrix},\; B=\begin{bmatrix}0&1\\1&0\\1&1\end{bmatrix},\; C=\begin{bmatrix}1&0&2\end{bmatrix}\) 秒判能控性与能观测性。`,
        answer: String.raw`
          <div class="ex-step">同一特征值 \(\lambda=-2\) 有 2 个约当块：<br/>
            • <strong>能控性（看末行）：</strong>\(b_2^T=[1,0],\; b_3^T=[1,1]\) 线性无关 \(\implies\) <strong>完全能控</strong>；<br/>
            • <strong>能观测性（看首列）：</strong>\(c_1=1,\; c_3=2\) 线性相关 \(\implies\) <strong>不能观测</strong>！</div>`
      },
      {
        id: 'm1-7', num: '第三大题', pts: 15, tag: '一般 3 阶阵阿克曼极点配置',
        prompt: String.raw`对 \(\dot{x}=\begin{bmatrix}0&1&0\\0&0&1\\-1&-2&-1\end{bmatrix}x+\begin{bmatrix}0\\1\\1\end{bmatrix}u\)，设计 \(u=-Kx\) 使极点配置在 \(-2,\; -1\pm j\)。`,
        answer: String.raw`
          <div class="ex-step">\(\det(M)=-7\neq 0\)，期望 \(f^*(\lambda)=\lambda^3+4\lambda^2+6\lambda+4\)，解得 \(q_1^T=\frac{1}{7}[4,-1,1]\)，递推代入阿克曼公式 \(K=q_1^T(A^3+4A^2+6A+4I)\) 得：$$K = \begin{bmatrix}2 & 2 & 1\end{bmatrix}$$</div>`
      }
    ]
  }
];
