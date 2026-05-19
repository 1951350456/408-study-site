const state = {
  binaryStep: 0,
  binaryTarget: 37,
  aslStep: 0,
  bstStep: 0,
  avlStep: 0,
  hashStep: 0,
  btreeStep: 0
};

const binaryArray = [5, 13, 19, 21, 37, 56, 64, 75, 80];
const hashKeys = [47, 7, 29, 11, 16, 92, 22];
const btreeStates = [
  { text: "插入 10, 20, 5：根结点仍未溢出。", levels: [[[5, 10, 20]]] },
  { text: "插入 6：4阶B树结点最多3个关键字，出现溢出。", levels: [[[5, 6, 10, 20]]] },
  { text: "中间关键字 10 上升，根分裂为两个孩子。", levels: [[[10]], [[5, 6], [20]]] },
  { text: "继续插入 12, 30：落入右孩子，仍满足阶数约束。", levels: [[[10]], [[5, 6], [12, 20, 30]]] },
  { text: "插入 7：落入左孩子；查找时每层内部顺序比较，层间选择分支。", levels: [[[10]], [[5, 6, 7], [12, 20, 30]]] }
];

const aslCases = [
  {
    title: "顺序查找成功ASL",
    formula: "ASL = (1+2+...+n)/n = (n+1)/2",
    example: "表长 n=6，等概率查找成功：ASL=(1+2+3+4+5+6)/6=3.5。",
    cells: [1, 2, 3, 4, 5, 6],
    note: "第 i 个元素被找到要比较 i 次。"
  },
  {
    title: "折半查找成功ASL",
    formula: "ASL = 判定树各层结点数 x 层数 / n",
    example: "n=7时判定树三层：1个结点比较1次，2个比较2次，4个比较3次，ASL=(1+4+12)/7=17/7。",
    cells: [1, 2, 2, 3, 3, 3, 3],
    note: "折半查找的比较次数等于目标结点在判定树中的层数。"
  },
  {
    title: "散列表成功ASL",
    formula: "ASL = 各关键字实际探测次数之和 / 关键字个数",
    example: "线性探测插入 47,7,29,11,16,92,22 后，探测次数为 1,1,1,1,2,2,3，ASL=11/7。",
    cells: [1, 1, 1, 1, 2, 2, 3],
    note: "散列题不要套固定高度，要按实际探测路径逐个数。"
  }
];

const avlCases = [
  {
    name: "LL型：右旋",
    before: {
      nodes: [{ id: "A", text: "30", x: 240, y: 48 }, { id: "B", text: "20", x: 150, y: 132 }, { id: "C", text: "10", x: 80, y: 216 }],
      edges: [["A", "B"], ["B", "C"]]
    },
    after: {
      nodes: [{ id: "B", text: "20", x: 240, y: 70 }, { id: "C", text: "10", x: 150, y: 170 }, { id: "A", text: "30", x: 330, y: 170 }],
      edges: [["B", "C"], ["B", "A"]]
    },
    text: "新结点插在失衡结点左孩子的左子树，围绕失衡结点做一次右旋。"
  },
  {
    name: "RR型：左旋",
    before: {
      nodes: [{ id: "A", text: "10", x: 240, y: 48 }, { id: "B", text: "20", x: 330, y: 132 }, { id: "C", text: "30", x: 400, y: 216 }],
      edges: [["A", "B"], ["B", "C"]]
    },
    after: {
      nodes: [{ id: "B", text: "20", x: 240, y: 70 }, { id: "A", text: "10", x: 150, y: 170 }, { id: "C", text: "30", x: 330, y: 170 }],
      edges: [["B", "A"], ["B", "C"]]
    },
    text: "新结点插在失衡结点右孩子的右子树，围绕失衡结点做一次左旋。"
  },
  {
    name: "LR型：先左旋再右旋",
    before: {
      nodes: [{ id: "A", text: "30", x: 240, y: 48 }, { id: "B", text: "10", x: 150, y: 132 }, { id: "C", text: "20", x: 220, y: 216 }],
      edges: [["A", "B"], ["B", "C"]]
    },
    after: {
      nodes: [{ id: "C", text: "20", x: 240, y: 70 }, { id: "B", text: "10", x: 150, y: 170 }, { id: "A", text: "30", x: 330, y: 170 }],
      edges: [["C", "B"], ["C", "A"]]
    },
    text: "新结点插在左孩子的右子树，先对左孩子左旋，再对失衡结点右旋。"
  },
  {
    name: "RL型：先右旋再左旋",
    before: {
      nodes: [{ id: "A", text: "10", x: 240, y: 48 }, { id: "B", text: "30", x: 330, y: 132 }, { id: "C", text: "20", x: 260, y: 216 }],
      edges: [["A", "B"], ["B", "C"]]
    },
    after: {
      nodes: [{ id: "C", text: "20", x: 240, y: 70 }, { id: "A", text: "10", x: 150, y: 170 }, { id: "B", text: "30", x: 330, y: 170 }],
      edges: [["C", "A"], ["C", "B"]]
    },
    text: "新结点插在右孩子的左子树，先对右孩子右旋，再对失衡结点左旋。"
  }
];

const routes = {
  "/": {
    title: "408学习网站",
    subtitle: "按学习进度逐步沉淀完整课程",
    render: renderHome
  },
  "/progress": {
    title: "当前进度",
    subtitle: "已建设：数据结构第7章 查找",
    render: renderHome
  },
  "/408/data-structure/search": {
    title: "数据结构 - 查找",
    subtitle: "顺序、折半、树形、B树/B+树、散列",
    render: renderSearchLesson
  },
  "/plan": {
    title: "全科计划",
    subtitle: "上班版380+执行节奏",
    render: renderPlan
  },
  "/notebook": {
    title: "学习笔记",
    subtitle: "错题与每日复盘",
    render: renderNotebook
  }
};

function route() {
  const raw = location.hash.replace(/^#/, "") || "/";
  return raw.split("?")[0].split("#")[0] || "/";
}

function routePart() {
  const raw = location.hash.replace(/^#/, "") || "/";
  const query = raw.split("?")[1] || "";
  const params = new URLSearchParams(query);
  return params.get("part");
}

function navigate(path) {
  location.hash = path;
}

function appShell(content, currentRoute) {
  const current = routes[currentRoute] || routes["/"];
  return `
    <div class="app-shell">
      <aside class="sidebar">
        <div class="brand">
          <strong>408 Study Lab</strong>
          <span>按学习进度扩展的完整408课程网站</span>
        </div>
        <div class="nav-group">
          <p class="nav-title">主路线</p>
          ${navLink("/", "408首页", "目录")}
          ${navLink("/plan", "全科计划", "380+")}
          ${navLink("/notebook", "学习笔记", "本地保存")}
        </div>
        <div class="nav-group">
          <p class="nav-title">408课程</p>
          ${navLink("/408/data-structure/search", "数据结构 - 查找", "已完成")}
          <a class="nav-link disabled" href="javascript:void(0)"><span>数据结构 - 排序</span><small>待建</small></a>
          <a class="nav-link disabled" href="javascript:void(0)"><span>组成原理</span><small>待建</small></a>
          <a class="nav-link disabled" href="javascript:void(0)"><span>操作系统</span><small>待建</small></a>
          <a class="nav-link disabled" href="javascript:void(0)"><span>计算机网络</span><small>待建</small></a>
        </div>
      </aside>
      <main class="main">
        <div class="topbar">
          <div class="topbar-inner">
            <div class="route-title">
              <strong>${current.title}</strong>
              <span>${current.subtitle}</span>
            </div>
            <div class="controls">
              <button class="ghost" data-route="/">首页</button>
              <button class="primary" data-route="/408/data-structure/search">学习查找</button>
            </div>
          </div>
        </div>
        <div class="content">${content}</div>
      </main>
    </div>
  `;
}

function navLink(path, label, meta) {
  const active = route() === path || (path === "/" && route() === "/progress");
  return `<a class="nav-link ${active ? "active" : ""}" href="#${path}"><span>${label}</span><small>${meta}</small></a>`;
}

function render() {
  const currentRoute = routes[route()] ? route() : "/";
  const html = routes[currentRoute].render();
  document.querySelector("#app").innerHTML = appShell(html, currentRoute);
  bindGlobalEvents();
  bindRouteEvents(currentRoute);
}

function bindGlobalEvents() {
  document.querySelectorAll("[data-route]").forEach((button) => {
    button.addEventListener("click", () => navigate(button.dataset.route));
  });
}

function bindRouteEvents(currentRoute) {
  restoreChecks();
  if (currentRoute === "/408/data-structure/search" || currentRoute === "/" || currentRoute === "/progress") {
    bindSearchInteractions();
  }
  const part = routePart();
  if (part) {
    window.requestAnimationFrame(() => {
      document.querySelector(`#${part}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
  if (currentRoute === "/notebook") {
    bindNotebook();
  }
}

function renderHome() {
  return `
    <section class="hero-panel">
      <div>
        <div class="badge-row">
          <span class="badge">完整408课程网站</span>
          <span class="badge blue">当前建设到：数据结构第7章</span>
          <span class="badge amber">查找 p276-p342</span>
        </div>
        <h1>408学习网站</h1>
        <p>这里不是一次性计划页，而是随着你的学习进度持续扩展的课程站。你学到哪一章，我就把那一章沉淀成讲义、动画、例题、验收清单和复盘入口。</p>
        <div class="controls">
          <button class="primary" data-route="/408/data-structure/search">进入查找章节</button>
          <button data-route="/notebook">学习笔记</button>
        </div>
      </div>
      <div class="stats">
        <div class="stat"><b>1</b><span>已完成章节页</span></div>
        <div class="stat"><b>4</b><span>查找交互动画</span></div>
        <div class="stat"><b>7</b><span>查找验收项</span></div>
        <div class="stat"><b>26</b><span>408章级目标</span></div>
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <div>
          <h2>建设进度</h2>
          <p>当前先完成数据结构第7章“查找”。后续你学到排序、组成原理、操作系统、网络时，会继续接到同一个站点里。</p>
        </div>
      </div>
      <div class="grid three">
        ${routeCard("数据结构 - 查找", "已完成：讲义、对比表、折半/BST/B树/散列动画、练习解析。", "/408/data-structure/search")}
        ${routeCard("数据结构 - 排序", "待建设：插入、交换、选择、归并、基数、外部排序动画。", "/")}
        ${routeCard("组成原理", "待建设：数据表示、存储、指令、CPU、总线、I/O。", "/")}
        ${routeCard("操作系统", "待建设：进程线程、PV、死锁、内存、文件、I/O。", "/")}
        ${routeCard("计算机网络", "待建设：物理层、链路层、网络层、传输层、应用层。", "/")}
        ${routeCard("学习笔记", "本地保存错题、复盘和下一步任务。", "/notebook")}
      </div>
    </section>

    ${renderSearchPreview()}
  `;
}

function renderSearchPreview() {
  return `
    <section class="section">
      <div class="section-head">
        <div>
          <h2>查找章节地图</h2>
          <p>来自数据结构PDF第7章书签结构，后续页面按同样方式扩展每日学习内容。</p>
        </div>
      </div>
      <div class="grid three">
        ${routeCard("7.1 查找基本概念", "查找表、关键字、静态/动态查找、平均查找长度。", "/408/data-structure/search?part=concept")}
        ${routeCard("7.2 线性结构查找", "顺序查找、折半查找、分块查找。", "/408/data-structure/search?part=linear")}
        ${routeCard("7.3 树形查找", "BST、AVL、红黑树及其查找效率。", "/408/data-structure/search?part=tree")}
        ${routeCard("7.4 B树和B+树", "多路平衡树、外存查找、插入分裂。", "/408/data-structure/search?part=btree")}
        ${routeCard("7.5 散列表", "散列函数、冲突处理、装填因子与ASL。", "/408/data-structure/search?part=hash")}
        ${routeCard("练习与复盘", "用题目检查是否真正会做。", "/408/data-structure/search?part=practice")}
      </div>
    </section>
  `;
}

function routeCard(title, text, path) {
  return `<article class="route-card"><h3>${title}</h3><p>${text}</p><a href="#${path}">打开</a></article>`;
}

function timeItem(time, text) {
  return `<div class="time-item"><b>${time}</b><span>${text}</span></div>`;
}

function renderSearchLesson() {
  return `
    <div class="lesson-layout">
      <div>
        <section class="hero-panel">
          <div>
            <div class="badge-row">
          <span class="badge">数据结构 第7章</span>
          <span class="badge blue">PDF p276-p342</span>
          <span class="badge amber">已建设章节</span>
            </div>
            <h1>查找：从ASL到树和散列</h1>
            <p>查找题的本质是“比较路径”和“访问代价”。你要能说清每种结构如何组织数据、查找时走哪条路、成功/失败平均要比较几次。</p>
          </div>
          <div class="stats">
            <div class="stat"><b>ASL</b><span>平均查找长度</span></div>
            <div class="stat"><b>O(log n)</b><span>平衡结构目标</span></div>
            <div class="stat"><b>α</b><span>散列表装填因子</span></div>
            <div class="stat"><b>m阶</b><span>B树阶数约束</span></div>
          </div>
        </section>

        ${sectionConcept()}
        ${sectionFormulaWall()}
        ${sectionLinear()}
        ${sectionTree()}
        ${sectionBTree()}
        ${sectionHash()}
        ${sectionCompare()}
        ${sectionQuestionTypes()}
        ${sectionPractice()}
        ${sectionChecklist()}
      </div>
      <aside class="lesson-aside">
        <strong>本课目录</strong>
        <a href="#/408/data-structure/search?part=concept" data-jump="concept">1. 基本概念</a>
        <a href="#/408/data-structure/search?part=formulas" data-jump="formulas">2. 公式与题型</a>
        <a href="#/408/data-structure/search?part=linear" data-jump="linear">3. 顺序/折半/分块</a>
        <a href="#/408/data-structure/search?part=tree" data-jump="tree">4. 树形查找</a>
        <a href="#/408/data-structure/search?part=btree" data-jump="btree">5. B树和B+树</a>
        <a href="#/408/data-structure/search?part=hash" data-jump="hash">6. 散列表</a>
        <a href="#/408/data-structure/search?part=types" data-jump="types">7. 常考题型</a>
        <a href="#/408/data-structure/search?part=practice" data-jump="practice">8. 例题训练</a>
      </aside>
    </div>
  `;
}

function sectionConcept() {
  return `
    <section class="lesson-section" id="concept">
      <h2>1. 查找的基本概念</h2>
      <p>PDF定位：7.1，p276。考试里常把概念藏在选择题，也会把ASL放进综合题。</p>
      <div class="grid three">
        <article class="concept">
          <h3>查找表</h3>
          <ul>
            <li>由同一类型的数据元素构成的集合。</li>
            <li>只查不改是静态查找表；查找同时插入/删除是动态查找表。</li>
            <li>线性表、树、散列表都可以是查找表的存储实现。</li>
          </ul>
        </article>
        <article class="concept">
          <h3>关键字</h3>
          <ul>
            <li>能标识数据元素的数据项。</li>
            <li>主关键字可唯一标识记录；次关键字不一定唯一。</li>
            <li>查找过程通常围绕关键字比较或地址映射展开。</li>
          </ul>
        </article>
        <article class="concept">
          <h3>平均查找长度 ASL</h3>
          <ul>
            <li>ASL是比较次数或访问次数的期望。</li>
            <li>等概率时就是每种情况比较次数的平均值。</li>
            <li>成功ASL和失败ASL要分开算，失败常统计外部结点或失败区间。</li>
          </ul>
        </article>
      </div>
      <div class="grid two" style="margin-top:14px">
        <div class="formula"><strong>成功 ASL</strong><code>ASL_success = Σ pᵢ cᵢ</code><span>pᵢ 是查找第 i 个记录的概率，cᵢ 是找到它的比较次数。</span></div>
        <div class="formula"><strong>失败 ASL</strong><code>ASL_fail = Σ qⱼ dⱼ</code><span>qⱼ 是落入第 j 个失败区间的概率，dⱼ 是判定失败的比较次数。</span></div>
      </div>
    </section>
  `;
}

function sectionFormulaWall() {
  return `
    <section class="lesson-section" id="formulas">
      <h2>2. 重点公式与计算入口</h2>
      <p>查找章节的公式不多，但题目会把“成功/失败”“树高/层数”“实际探测次数”混在一起考。先把这些锚点钉牢。</p>
      <div class="formula-wall">
        <article class="formula-card">
          <strong>顺序查找成功</strong>
          <code>ASL = (n+1)/2</code>
          <span>等概率、从第1个位置开始找。若带监视哨，比较次数统计口径要看题目。</span>
        </article>
        <article class="formula-card">
          <strong>顺序查找失败</strong>
          <code>ASL = n+1</code>
          <span>无序线性表失败要查完整个表并多一次失败判断；有序表可提前停止。</span>
        </article>
        <article class="formula-card">
          <strong>折半查找最多比较</strong>
          <code>⌊log₂ n⌋ + 1</code>
          <span>等于折半判定树高度。ASL要按每层结点数加权，而不是直接套高度。</span>
        </article>
        <article class="formula-card">
          <strong>BST查找次数</strong>
          <code>路径结点数</code>
          <span>从根到目标的路径长度。平均性能取决于树形，最坏可退化为O(n)。</span>
        </article>
        <article class="formula-card">
          <strong>m阶B树关键字</strong>
          <code>最多 m-1，至少 ⌈m/2⌉-1</code>
          <span>非根非叶结点至少有⌈m/2⌉棵子树，所以至少有⌈m/2⌉-1个关键字。</span>
        </article>
        <article class="formula-card">
          <strong>散列表装填因子</strong>
          <code>α = n / m</code>
          <span>n是记录数，m是表长。α越大，冲突通常越多，ASL通常变大。</span>
        </article>
      </div>
      <div class="workspace">
        <div class="workspace-head">
          <div>
            <h3>动画：ASL怎么算</h3>
            <p>切换三类常考ASL，把“比较次数数组”直接展开看。</p>
          </div>
          <div class="controls">
            <button id="asl-reset">重置</button>
            <button class="primary" id="asl-next">下一类</button>
          </div>
        </div>
        <div id="asl-stage" class="asl-stage"></div>
        <div id="asl-log" class="log"></div>
      </div>
    </section>
  `;
}

function sectionLinear() {
  return `
    <section class="lesson-section" id="linear">
      <h2>2. 顺序查找、折半查找、分块查找</h2>
      <p>PDF定位：7.2，p277-p288。这里是查找章节最容易出计算题的部分。</p>
      <div class="grid three">
        <article class="concept">
          <h3>顺序查找</h3>
          <ul>
            <li>从一端开始逐个比较，既适合顺序表，也适合链表。</li>
            <li>一般线性表成功ASL约为 <code>(n+1)/2</code>。</li>
            <li>有序表查找失败可以提前停止，但本质仍是线性扫描。</li>
          </ul>
        </article>
        <article class="concept">
          <h3>折半查找</h3>
          <ul>
            <li>前提：顺序存储且关键字有序。</li>
            <li>每次比较中间元素，缩小一半区间。</li>
            <li>判定树可用于计算比较次数和ASL。</li>
          </ul>
        </article>
        <article class="concept">
          <h3>分块查找</h3>
          <ul>
            <li>块间有序，块内可以无序。</li>
            <li>先查索引表定位块，再在块内顺序查找。</li>
            <li>适合动态变化比折半多、但又想快于纯顺序查找的场景。</li>
          </ul>
        </article>
      </div>
      ${binaryWorkspace()}
    </section>
  `;
}

function binaryWorkspace() {
  return `
    <div class="workspace">
      <div class="workspace-head">
        <div>
          <h3>动画：折半查找</h3>
          <p>输入目标值，逐步观察 low、mid、high 如何移动。</p>
        </div>
        <div class="controls">
          <input id="binary-target" type="number" value="${state.binaryTarget}">
          <button id="binary-reset">重置</button>
          <button class="primary" id="binary-next">下一步</button>
        </div>
      </div>
      <div id="binary-stage" class="array-stage"></div>
      <div id="binary-log" class="log"></div>
    </div>
  `;
}

function sectionTree() {
  return `
    <section class="lesson-section" id="tree">
      <h2>3. 树形查找：BST、AVL、红黑树</h2>
      <p>PDF定位：7.3，p290-p313。树形查找题通常考构造、插入、删除、旋转、查找效率。</p>
      <div class="grid three">
        <article class="concept">
          <h3>二叉排序树 BST</h3>
          <ul>
            <li>左子树关键字小于根，右子树关键字大于根。</li>
            <li>中序遍历得到递增序列。</li>
            <li>形态取决于插入顺序，最坏会退化成链表。</li>
          </ul>
        </article>
        <article class="concept">
          <h3>平衡二叉树 AVL</h3>
          <ul>
            <li>任一结点左右子树高度差绝对值不超过1。</li>
            <li>插入后从插入点向上找第一个失衡结点。</li>
            <li>LL/RR单旋，LR/RL双旋。</li>
          </ul>
        </article>
        <article class="concept">
          <h3>红黑树</h3>
          <ul>
            <li>用颜色约束保持近似平衡。</li>
            <li>根和叶结点规则、红结点不能连续、黑高一致是核心。</li>
            <li>408更常考性质判断和插入调整思想。</li>
          </ul>
        </article>
      </div>
      <div class="workspace">
        <div class="workspace-head">
          <div>
            <h3>动画：BST查找路径</h3>
            <p>目标值为45，观察比较路径：50 -> 30 -> 40 -> 45。</p>
          </div>
          <div class="controls">
            <button id="bst-reset">重置</button>
            <button class="primary" id="bst-next">下一步</button>
          </div>
        </div>
        <svg id="bst-stage" class="svg-stage" viewBox="0 0 720 320" role="img" aria-label="BST search animation"></svg>
        <div id="bst-log" class="log"></div>
      </div>
      <div class="workspace">
        <div class="workspace-head">
          <div>
            <h3>动画：AVL四类旋转</h3>
            <p>先选失衡类型，再点击“旋转/还原”。考试最常见的是根据插入位置判断LL、RR、LR、RL。</p>
          </div>
          <div class="controls">
            <button data-avl="0">LL</button>
            <button data-avl="1">RR</button>
            <button data-avl="2">LR</button>
            <button data-avl="3">RL</button>
            <button class="primary" id="avl-toggle">旋转/还原</button>
          </div>
        </div>
        <svg id="avl-stage" class="svg-stage" viewBox="0 0 480 300" role="img" aria-label="AVL rotation animation"></svg>
        <div id="avl-log" class="log"></div>
      </div>
      <div class="grid two" style="margin-top:14px">
        <div class="formula"><strong>BST查找效率</strong><span>查找次数等于从根到目标结点路径上的结点数。树高越低，查找越快。</span></div>
        <div class="formula"><strong>AVL旋转口诀</strong><span>外侧插入做单旋，内侧插入先转孩子再转根：LL右旋，RR左旋，LR先左后右，RL先右后左。</span></div>
      </div>
    </section>
  `;
}

function sectionBTree() {
  return `
    <section class="lesson-section" id="btree">
      <h2>4. B树和B+树</h2>
      <p>PDF定位：7.4，p316-p327。B树题的关键是“阶数约束”和“分裂/合并/借关键字”的过程。</p>
      <div class="grid two">
        <article class="concept">
          <h3>B树</h3>
          <ul>
            <li>多路平衡查找树，所有叶结点在同一层。</li>
            <li>m阶B树每个结点最多有m棵子树、最多m-1个关键字。</li>
            <li>除根外，非叶结点至少有⌈m/2⌉棵子树。</li>
            <li>每个结点内部有序，查找时先在结点内比较，再选择子树。</li>
          </ul>
        </article>
        <article class="concept">
          <h3>B+树</h3>
          <ul>
            <li>非叶结点主要作为索引，记录通常集中在叶结点。</li>
            <li>叶结点按关键字有序链接，适合范围查询。</li>
            <li>相比B树，B+树更贴近数据库和文件系统索引。</li>
          </ul>
        </article>
      </div>
      <div class="workspace">
        <div class="workspace-head">
          <div>
            <h3>动画：4阶B树插入分裂</h3>
            <p>看懂分裂比背定义更重要。这个动画只演示核心机制。</p>
          </div>
          <div class="controls">
            <button id="btree-reset">重置</button>
            <button class="primary" id="btree-next">下一步</button>
          </div>
        </div>
        <div id="btree-stage" class="btree-stage"></div>
        <div id="btree-log" class="log"></div>
      </div>
    </section>
  `;
}

function sectionHash() {
  return `
    <section class="lesson-section" id="hash">
      <h2>5. 散列表</h2>
      <p>PDF定位：7.5，p329-p339。散列表的考点集中在散列函数、冲突处理和ASL计算。</p>
      <div class="grid three">
        <article class="concept">
          <h3>散列函数</h3>
          <ul>
            <li>直接定址法：关键字和地址直接对应。</li>
            <li>除留余数法：<code>H(key)=key mod p</code> 最常考。</li>
            <li>数字分析法、平方取中法用于特定关键字分布。</li>
          </ul>
        </article>
        <article class="concept">
          <h3>开放定址法</h3>
          <ul>
            <li>冲突后继续在表内探测空位。</li>
            <li>线性探测容易产生堆积。</li>
            <li>二次探测和伪随机探测用于缓解聚集。</li>
          </ul>
        </article>
        <article class="concept">
          <h3>拉链法</h3>
          <ul>
            <li>同义词记录放到同一地址对应的链表中。</li>
            <li>删除更方便，也不要求表内探测。</li>
            <li>装填因子可大于1，但链太长会影响查找。</li>
          </ul>
        </article>
      </div>
      <div class="workspace">
        <div class="workspace-head">
          <div>
            <h3>动画：线性探测插入</h3>
            <p>表长11，散列函数 H(key)=key mod 11。逐步插入 47, 7, 29, 11, 16, 92, 22。</p>
          </div>
          <div class="controls">
            <button id="hash-reset">重置</button>
            <button class="primary" id="hash-next">下一步</button>
          </div>
        </div>
        <div id="hash-stage" class="hash-grid"></div>
        <div id="hash-log" class="log"></div>
      </div>
      <div class="grid two" style="margin-top:14px">
        <div class="formula"><strong>装填因子</strong><code>α = 表中记录数 / 散列表长度</code><span>α越大，冲突概率通常越高。</span></div>
        <div class="formula"><strong>散列ASL</strong><span>按每个关键字实际探测次数求平均；失败ASL按各个起始地址失败探测次数求平均。</span></div>
      </div>
    </section>
  `;
}

function sectionCompare() {
  return `
    <section class="lesson-section" id="compare">
      <h2>6. 查找方法对比</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>方法</th><th>前提</th><th>平均效率</th><th>适合题型</th><th>易错点</th></tr>
          </thead>
          <tbody>
            <tr><td>顺序查找</td><td>无特殊要求</td><td>O(n)</td><td>ASL基础计算</td><td>有序表失败可提前停止</td></tr>
            <tr><td>折半查找</td><td>顺序存储且有序</td><td>O(log n)</td><td>判定树、比较次数</td><td>链表不能直接折半</td></tr>
            <tr><td>分块查找</td><td>块间有序</td><td>索引查找 + 块内查找</td><td>索引表与块内ASL</td><td>块内不要求有序</td></tr>
            <tr><td>BST</td><td>二叉排序性质</td><td>取决于树高</td><td>构造、删除、查找路径</td><td>插入顺序会改变形态</td></tr>
            <tr><td>AVL</td><td>左右高度差不超过1</td><td>O(log n)</td><td>插入旋转</td><td>LR/RL需要双旋</td></tr>
            <tr><td>B/B+树</td><td>多路平衡</td><td>O(logₘ n)</td><td>阶数、高度、分裂</td><td>关键字数和子树数约束混淆</td></tr>
            <tr><td>散列表</td><td>散列函数</td><td>接近O(1)</td><td>冲突处理、ASL</td><td>成功/失败探测次数分开算</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function sectionQuestionTypes() {
  return `
    <section class="lesson-section" id="types">
      <h2>7. 常考题型与下手顺序</h2>
      <p>查找题不要一上来背概念。先判断“结构是什么、成功还是失败、统计比较还是访问、是否等概率”。</p>
      <div class="grid two">
        <article class="exam-type">
          <h3>题型1：ASL计算</h3>
          <ol>
            <li>先分清成功ASL还是失败ASL。</li>
            <li>写出每种情况的比较次数。</li>
            <li>等概率就求平均；不等概率就加权求和。</li>
          </ol>
          <div class="worked">
            <strong>例题</strong>
            <p>有序表长7，折半查找成功，等概率，求ASL。</p>
            <p>判定树层数为：第1层1个，第2层2个，第3层4个，所以 ASL=(1x1+2x2+3x4)/7=17/7。</p>
          </div>
        </article>
        <article class="exam-type">
          <h3>题型2：折半判定树</h3>
          <ol>
            <li>按mid划分顺序递归建树。</li>
            <li>结点层数就是查找成功比较次数。</li>
            <li>失败结点在外部区间，别和成功结点混算。</li>
          </ol>
          <div class="worked">
            <strong>例题</strong>
            <p>长度9的有序表折半查找，最多比较几次？</p>
            <p>判定树高度为⌊log₂9⌋+1=4，因此最多比较4次。</p>
          </div>
        </article>
        <article class="exam-type">
          <h3>题型3：BST构造与删除</h3>
          <ol>
            <li>按插入序列逐个比较，左小右大。</li>
            <li>删除叶结点直接删；单孩子用孩子替代。</li>
            <li>双孩子用中序前驱或中序后继替换。</li>
          </ol>
          <div class="worked">
            <strong>例题</strong>
            <p>插入 45,24,53,12,37,93，查找37比较几次？</p>
            <p>路径为45 -> 24 -> 37，共比较3次。</p>
          </div>
        </article>
        <article class="exam-type">
          <h3>题型4：AVL旋转判断</h3>
          <ol>
            <li>从插入结点向上找第一个失衡结点A。</li>
            <li>看插入点在A的左/右孩子的左/右子树。</li>
            <li>LL/RR单旋，LR/RL双旋。</li>
          </ol>
          <div class="worked">
            <strong>例题</strong>
            <p>依次插入30,10,20，属于什么失衡？</p>
            <p>失衡结点30，插入点20在其左孩子10的右子树，是LR型，先对10左旋，再对30右旋。</p>
          </div>
        </article>
        <article class="exam-type">
          <h3>题型5：B树阶数约束</h3>
          <ol>
            <li>m阶B树最多m棵子树、m-1个关键字。</li>
            <li>非根结点至少⌈m/2⌉棵子树。</li>
            <li>插入溢出时中间关键字上升，左右分裂。</li>
          </ol>
          <div class="worked">
            <strong>例题</strong>
            <p>5阶B树非根非叶结点至少有几个关键字？</p>
            <p>至少有⌈5/2⌉=3棵子树，所以至少2个关键字。</p>
          </div>
        </article>
        <article class="exam-type">
          <h3>题型6：散列冲突与ASL</h3>
          <ol>
            <li>先按散列函数算初始地址。</li>
            <li>发生冲突时按题目指定方法继续探测。</li>
            <li>成功ASL按已插入关键字的实际探测次数平均。</li>
          </ol>
          <div class="worked">
            <strong>例题</strong>
            <p>表长11，H(k)=k mod 11，线性探测插入47,7,29,11,16。</p>
            <p>地址为3,7,7,0,5；29冲突后到8，其余直接放入。探测次数为1,1,2,1,1，成功ASL=6/5。</p>
          </div>
        </article>
      </div>
    </section>
  `;
}

function sectionPractice() {
  return `
    <section class="lesson-section" id="practice">
      <h2>8. 例题训练与解析</h2>
      <div class="grid two">
        ${exercise("1. 折半查找为什么不能直接用于单链表？", "折半查找需要O(1)访问中间位置。顺序表可以用下标直接定位mid，单链表访问第mid个结点要从头走，单次定位就是O(n)，整体优势消失。")}
        ${exercise("2. 已知有序表长度为9，折半查找最多比较几次？", "最多比较次数等于判定树高度。9个结点的折半判定树高度为⌊log₂9⌋+1=4，所以最多比较4次。")}
        ${exercise("3. BST中序遍历有什么性质？", "二叉排序树左小右大，对每个结点递归成立；中序遍历按左-根-右访问，因此输出关键字递增序列。")}
        ${exercise("4. AVL插入后如何找调整点？", "从插入结点向祖先回溯，找到第一个平衡因子绝对值超过1的结点。它是最小不平衡子树的根，只需围绕它做旋转。")}
        ${exercise("5. 为什么B+树适合范围查询？", "B+树叶结点保存有序关键字并通常顺序链接。找到范围起点后，可以沿叶结点链顺序扫描，而不必频繁回到上层索引。")}
        ${exercise("6. 线性探测法的失败ASL怎么想？", "从每个可能散列地址出发，按线性探测直到遇到第一个空位，统计探测次数，再按起始地址概率加权平均。")}
      </div>
    </section>
  `;
}

function exercise(question, answer) {
  return `
    <details class="exercise">
      <summary>${question}</summary>
      <p>${answer}</p>
    </details>
  `;
}

function sectionChecklist() {
  const items = [
    "能解释查找表、关键字、静态查找、动态查找、ASL。",
    "能手推折半查找每一步，并画出判定树。",
    "能区分顺序查找、折半查找、分块查找的适用条件。",
    "能按插入序列构造BST，并判断查找路径。",
    "能识别AVL的LL、RR、LR、RL四类失衡。",
    "能说清m阶B树的关键字数和子树数约束。",
    "能模拟散列表开放定址和拉链法，并计算成功ASL。"
  ];
  return `
    <section class="lesson-section">
      <h2>8. 章节验收清单</h2>
      ${items.map((item, index) => `
        <label class="check-row">
          <input type="checkbox" data-check="search-${index}">
          <span>${item}</span>
        </label>
      `).join("")}
    </section>
  `;
}

function renderPlan() {
  return `
    <section class="hero-panel">
      <div>
        <h1>全科计划入口</h1>
        <p>这里先作为路由框架保留。完整上班版计划仍在 output 目录下；后续可以把数学、英语、政治也拆成每日课程路由。</p>
        <div class="controls">
          <button class="primary" onclick="window.open('../output/考研380+全科上班版规划.html', '_blank')">打开全科规划HTML</button>
        </div>
      </div>
      <div class="stats">
        <div class="stat"><b>数学</b><span>待接入</span></div>
        <div class="stat"><b>408</b><span>正在接入</span></div>
        <div class="stat"><b>英语</b><span>待接入</span></div>
        <div class="stat"><b>政治</b><span>待接入</span></div>
      </div>
    </section>
    <section class="section">
      <h2>后续路由建议</h2>
      <div class="grid two">
        ${routeCard("数学一 - 高数恢复", "极限、导数、积分的每日课件与题目动画。", "/plan")}
        ${routeCard("408 - 排序", "接在查找后面，加入排序过程动画。", "/plan")}
        ${routeCard("英语 - 阅读复盘", "按真题篇章记录错因和句子结构。", "/plan")}
        ${routeCard("政治 - 选择题", "8月后接入章节刷题与错题归因。", "/plan")}
      </div>
    </section>
  `;
}

function renderNotebook() {
  return `
    <section class="hero-panel">
      <div>
        <h1>学习笔记</h1>
        <p>先做本地版，内容保存在浏览器 localStorage。后面如果需要，我可以再给你加“按日期归档”和“导出Markdown”。</p>
      </div>
      <div class="stats">
        <div class="stat"><b>本地</b><span>浏览器保存</span></div>
        <div class="stat"><b>复盘</b><span>当天完成</span></div>
      </div>
    </section>
    <section class="section">
      <div class="section-head">
        <div>
          <h2>章节复盘</h2>
          <p>建议按：学了什么、卡在哪里、下一步第一件事，三个点写。</p>
        </div>
        <button class="primary" id="save-note">保存</button>
      </div>
      <textarea class="note-box" id="daily-note" placeholder="例：折半查找判定树还不熟，AVL的LR/RL会混。下一步先复盘旋转，再做5道ASL题。"></textarea>
      <p id="note-status"></p>
    </section>
  `;
}

function bindSearchInteractions() {
  document.querySelectorAll("[data-jump]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      document.querySelector(`#${link.dataset.jump}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  if (document.querySelector("#binary-stage")) {
    document.querySelector("#binary-next").addEventListener("click", () => {
      state.binaryTarget = Number(document.querySelector("#binary-target").value);
      state.binaryStep += 1;
      drawBinary();
    });
    document.querySelector("#binary-reset").addEventListener("click", () => {
      state.binaryStep = 0;
      state.binaryTarget = Number(document.querySelector("#binary-target").value);
      drawBinary();
    });
    drawBinary();
  }

  if (document.querySelector("#asl-stage")) {
    document.querySelector("#asl-next").addEventListener("click", () => {
      state.aslStep = (state.aslStep + 1) % aslCases.length;
      drawASL();
    });
    document.querySelector("#asl-reset").addEventListener("click", () => {
      state.aslStep = 0;
      drawASL();
    });
    drawASL();
  }

  if (document.querySelector("#bst-stage")) {
    document.querySelector("#bst-next").addEventListener("click", () => {
      state.bstStep += 1;
      drawBST();
    });
    document.querySelector("#bst-reset").addEventListener("click", () => {
      state.bstStep = 0;
      drawBST();
    });
    drawBST();
  }

  if (document.querySelector("#avl-stage")) {
    document.querySelectorAll("[data-avl]").forEach((button) => {
      button.addEventListener("click", () => {
        state.avlStep = Number(button.dataset.avl) * 2;
        drawAVL();
      });
    });
    document.querySelector("#avl-toggle").addEventListener("click", () => {
      const base = Math.floor(state.avlStep / 2) * 2;
      state.avlStep = state.avlStep === base ? base + 1 : base;
      drawAVL();
    });
    drawAVL();
  }

  if (document.querySelector("#hash-stage")) {
    document.querySelector("#hash-next").addEventListener("click", () => {
      state.hashStep += 1;
      drawHash();
    });
    document.querySelector("#hash-reset").addEventListener("click", () => {
      state.hashStep = 0;
      drawHash();
    });
    drawHash();
  }

  if (document.querySelector("#btree-stage")) {
    document.querySelector("#btree-next").addEventListener("click", () => {
      state.btreeStep = Math.min(state.btreeStep + 1, btreeStates.length - 1);
      drawBTree();
    });
    document.querySelector("#btree-reset").addEventListener("click", () => {
      state.btreeStep = 0;
      drawBTree();
    });
    drawBTree();
  }
}

function binarySteps(target) {
  let low = 0;
  let high = binaryArray.length - 1;
  const steps = [];
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const value = binaryArray[mid];
    steps.push({ low, high, mid, value, done: value === target });
    if (value === target) break;
    if (value < target) low = mid + 1;
    else high = mid - 1;
  }
  if (!steps.length || !steps[steps.length - 1].done) {
    steps.push({ low, high, mid: -1, value: null, done: false, fail: true });
  }
  return steps;
}

function drawBinary() {
  const stage = document.querySelector("#binary-stage");
  const log = document.querySelector("#binary-log");
  const target = state.binaryTarget;
  const steps = binarySteps(target);
  const index = Math.min(state.binaryStep, steps.length - 1);
  const step = steps[index];
  stage.innerHTML = binaryArray.map((value, i) => {
    const active = i >= step.low && i <= step.high && !step.fail;
    const mid = i === step.mid;
    const dropped = !active && index > 0;
    return `<div class="array-cell ${active ? "active" : ""} ${mid ? "mid" : ""} ${dropped ? "drop" : ""}">
      ${value}<small>${labelForIndex(i, step)}</small>
    </div>`;
  }).join("");
  if (step.fail) {
    log.textContent = `区间为空，${target} 不在表中。折半查找失败，比较了 ${steps.length - 1} 次。`;
  } else if (step.done) {
    log.textContent = `第 ${index + 1} 次比较：mid=${step.mid}，A[mid]=${step.value}，找到目标 ${target}。`;
  } else if (step.value < target) {
    log.textContent = `第 ${index + 1} 次比较：${step.value} < ${target}，下一步查右半区间。`;
  } else {
    log.textContent = `第 ${index + 1} 次比较：${step.value} > ${target}，下一步查左半区间。`;
  }
}

function labelForIndex(index, step) {
  const labels = [];
  if (index === step.low) labels.push("low");
  if (index === step.mid) labels.push("mid");
  if (index === step.high) labels.push("high");
  return labels.join("/");
}

function drawASL() {
  const stage = document.querySelector("#asl-stage");
  const log = document.querySelector("#asl-log");
  const current = aslCases[state.aslStep];
  const sum = current.cells.reduce((acc, item) => acc + item, 0);
  const average = `${sum}/${current.cells.length}`;
  stage.innerHTML = `
    <div class="asl-card">
      <h4>${current.title}</h4>
      <code>${current.formula}</code>
      <p>${current.example}</p>
    </div>
    <div class="asl-bars">
      ${current.cells.map((value, index) => `
        <div class="asl-bar" style="height:${44 + value * 22}px">
          <strong>${value}</strong>
          <small>${index + 1}</small>
        </div>
      `).join("")}
    </div>
  `;
  log.textContent = `${current.note} 本例比较次数之和为 ${sum}，平均为 ${average}。`;
}

const bstNodes = [
  { id: 50, x: 360, y: 42 },
  { id: 30, x: 210, y: 118 },
  { id: 70, x: 510, y: 118 },
  { id: 20, x: 135, y: 200 },
  { id: 40, x: 285, y: 200 },
  { id: 60, x: 435, y: 200 },
  { id: 80, x: 585, y: 200 },
  { id: 35, x: 250, y: 278 },
  { id: 45, x: 320, y: 278 }
];
const bstEdges = [[50, 30], [50, 70], [30, 20], [30, 40], [70, 60], [70, 80], [40, 35], [40, 45]];
const bstPath = [50, 30, 40, 45];

function drawBST() {
  const svg = document.querySelector("#bst-stage");
  const log = document.querySelector("#bst-log");
  const step = Math.min(state.bstStep, bstPath.length - 1);
  const activeId = bstPath[step];
  svg.innerHTML = `
    ${bstEdges.map(([a, b]) => {
      const na = bstNodes.find((n) => n.id === a);
      const nb = bstNodes.find((n) => n.id === b);
      return `<line class="tree-line" x1="${na.x}" y1="${na.y}" x2="${nb.x}" y2="${nb.y}"></line>`;
    }).join("")}
    ${bstNodes.map((node) => {
      const visited = bstPath.slice(0, step + 1).includes(node.id);
      const found = node.id === 45 && activeId === 45;
      return `<g class="tree-node ${visited ? "active" : ""} ${found ? "found" : ""}" transform="translate(${node.x}, ${node.y})">
        <circle r="24"></circle><text text-anchor="middle" dominant-baseline="central">${node.id}</text>
      </g>`;
    }).join("")}
  `;
  if (activeId === 45) {
    log.textContent = "比较到45，命中目标。BST查找次数就是路径长度：4次。";
  } else if (activeId > 45) {
    log.textContent = `当前结点 ${activeId} > 45，下一步走左子树。`;
  } else {
    log.textContent = `当前结点 ${activeId} < 45，下一步走右子树。`;
  }
}

function drawAVL() {
  const svg = document.querySelector("#avl-stage");
  const log = document.querySelector("#avl-log");
  const caseIndex = Math.floor(state.avlStep / 2) % avlCases.length;
  const rotated = state.avlStep % 2 === 1;
  const current = avlCases[caseIndex];
  const shape = rotated ? current.after : current.before;
  svg.innerHTML = `
    ${shape.edges.map(([a, b]) => {
      const na = shape.nodes.find((node) => node.id === a);
      const nb = shape.nodes.find((node) => node.id === b);
      return `<line class="tree-line" x1="${na.x}" y1="${na.y}" x2="${nb.x}" y2="${nb.y}"></line>`;
    }).join("")}
    ${shape.nodes.map((node) => `
      <g class="tree-node ${rotated ? "found" : "active"}" transform="translate(${node.x}, ${node.y})">
        <circle r="26"></circle>
        <text text-anchor="middle" dominant-baseline="central">${node.text}</text>
      </g>
    `).join("")}
  `;
  log.textContent = `${current.name}：${rotated ? "旋转后恢复AVL平衡。" : current.text}`;
}

function hashSimulation(limit) {
  const table = Array(11).fill(null);
  const probes = [];
  for (let i = 0; i < Math.min(limit, hashKeys.length); i += 1) {
    const key = hashKeys[i];
    let index = key % 11;
    const path = [index];
    while (table[index] !== null) {
      index = (index + 1) % 11;
      path.push(index);
    }
    table[index] = key;
    probes.push({ key, index, path });
  }
  return { table, probes };
}

function drawHash() {
  const stage = document.querySelector("#hash-stage");
  const log = document.querySelector("#hash-log");
  const step = Math.min(state.hashStep, hashKeys.length);
  const { table, probes } = hashSimulation(step);
  const current = probes[probes.length - 1];
  stage.innerHTML = table.map((value, index) => {
    const probe = current?.path.includes(index);
    const inserted = value !== null;
    return `<div class="hash-cell ${probe ? "probe" : ""} ${inserted ? "inserted" : ""}">
      <small>${index}</small><strong>${value ?? ""}</strong>
    </div>`;
  }).join("");
  if (!current) {
    log.textContent = "点击下一步开始插入。";
  } else {
    log.textContent = `插入 ${current.key}：H(${current.key})=${current.key % 11}，探测路径 ${current.path.join(" -> ")}，最终放入地址 ${current.index}。`;
  }
}

function drawBTree() {
  const stage = document.querySelector("#btree-stage");
  const log = document.querySelector("#btree-log");
  const current = btreeStates[state.btreeStep];
  stage.innerHTML = `<div>${current.levels.map((level) => `
    <div class="btree-level">
      ${level.map((node) => `<div class="btree-node">${node.map((key) => `<span>${key}</span>`).join("")}</div>`).join("")}
    </div>
  `).join("")}</div>`;
  log.textContent = current.text;
}

function restoreChecks() {
  document.querySelectorAll("input[type='checkbox'][data-check]").forEach((box) => {
    const key = `study-check-${box.dataset.check}`;
    box.checked = localStorage.getItem(key) === "1";
    box.addEventListener("change", () => localStorage.setItem(key, box.checked ? "1" : "0"));
  });
}

function bindNotebook() {
  const key = "study-daily-note";
  const textarea = document.querySelector("#daily-note");
  const status = document.querySelector("#note-status");
  textarea.value = localStorage.getItem(key) || "";
  document.querySelector("#save-note").addEventListener("click", () => {
    localStorage.setItem(key, textarea.value);
    status.textContent = "已保存到本地浏览器。";
  });
}

window.addEventListener("hashchange", render);
window.addEventListener("DOMContentLoaded", render);
