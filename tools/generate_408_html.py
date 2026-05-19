from __future__ import annotations

from datetime import date, timedelta
from html import escape
from pathlib import Path


TODAY = date(2026, 5, 19)
ASSUMED_EXAM = date(2026, 12, 19)


SOURCES = [
    "27王道《数据结构》高清带书签.pdf",
    "27王道《计算机组成原理》高清带书签.pdf",
    "2026操作系统.pdf",
    "27王道《计算机网络》高清带书签.pdf",
]


PLAN = [
    ("2026-05-19", "2026-05-31", "数据结构收口", "完成查找第7章与排序第8章；同步整理树、图、查找、排序的 ASL/复杂度/算法模板；做一轮错题归类。"),
    ("2026-06-01", "2026-07-05", "组成原理一轮", "按“数值表示 - 存储系统 - 指令系统 - CPU - 总线/I/O”推进；每章结束做本章选择题与大题模型题。"),
    ("2026-07-06", "2026-08-09", "操作系统一轮", "优先吃透进程线程、同步互斥、内存管理；文件与 I/O 放在最后集中整理对比表。"),
    ("2026-08-10", "2026-09-06", "计算机网络一轮", "按分层模型推进；重点训练子网划分、滑动窗口、TCP、路由协议与协议报文字段。"),
    ("2026-09-07", "2026-10-11", "四科二轮强化", "每天一科主攻、一科回顾；用专题串联：存储、调度、图算法、协议栈、地址转换。"),
    ("2026-10-12", "2026-11-15", "真题专题", "按年份限时做 408 真题；每套题复盘到知识点、题型、错误原因三列。"),
    ("2026-11-16", "2026-12-06", "模考与查缺", "每周 2 套整卷模拟；选择题控制在 55 分钟内，综合题训练步骤化表达。"),
    ("2026-12-07", "2026-12-18", "考前回炉", "只看错题本、公式表、算法模板和高频专题；保持手感，不再大规模开新题。"),
]


SUBJECTS = [
    {
        "name": "数据结构",
        "status": "你当前进度：第7章 查找。剩余主线是查找后半段和第8章排序，然后进入全书二轮。",
        "chapters": [
            ("第1章 绪论", "数据结构三要素、逻辑结构与存储结构、算法五特性、时间/空间复杂度。", ["复杂度求和与递归式", "最好/最坏/平均复杂度", "逻辑结构与物理结构辨析"]),
            ("第2章 线性表", "顺序表、单链表、双链表、循环链表、静态链表及插删查复杂度。", ["头结点与首元结点", "链表边界处理", "顺序表移动次数"]),
            ("第3章 栈、队列和数组", "栈、队列、循环队列、双端队列、表达式求值、递归、矩阵压缩存储。", ["循环队列判空判满", "中缀/后缀转换", "特殊矩阵下标映射"]),
            ("第4章 串", "串的存储、朴素模式匹配、KMP、next/nextval。", ["next 数组手算", "匹配失败时 j 的回退", "模式串自匹配含义"]),
            ("第5章 树与二叉树", "树/二叉树性质、遍历、线索二叉树、树森林转换、哈夫曼树、BST/AVL。", ["遍历序列还原", "WPL", "平衡调整旋转", "二叉排序树删除"]),
            ("第6章 图", "图的存储、DFS/BFS、最小生成树、最短路径、拓扑排序、关键路径。", ["邻接矩阵/表复杂度", "Prim/Kruskal", "Dijkstra/Floyd", "AOE 关键活动"]),
            ("第7章 查找", "顺序查找、折半查找、分块查找、BST、AVL、B树/B+树、散列表、ASL。", ["折半判定树", "查找成功/失败 ASL", "B树插入删除", "散列冲突处理"]),
            ("第8章 排序", "插入、希尔、冒泡、快排、选择、堆、归并、基数/计数、外部排序。", ["稳定性", "趟数与比较次数", "堆调整", "快排划分", "败者树与归并路数"]),
        ],
        "must": ["复杂度表默写", "树图算法过程手算", "排序稳定性与适用场景", "查找 ASL 公式与构造过程"],
    },
    {
        "name": "计算机组成原理",
        "status": "建议从 6 月开始一轮；组成原理最怕概念会背但题不会算，要坚持“公式 + 过程图 + 题型”。",
        "chapters": [
            ("第1章 计算机系统概述", "层次结构、硬件/软件、冯诺依曼结构、性能指标。", ["CPI/IPC", "MIPS/MFLOPS", "吞吐率与响应时间"]),
            ("第2章 数据的表示和运算", "进制转换、原反补移码、定点运算、浮点 IEEE 754、溢出判断。", ["补码范围", "符号扩展", "浮点阶码尾数", "舍入与规格化"]),
            ("第3章 存储系统", "SRAM/DRAM、主存扩展、磁盘、Cache、虚拟存储、地址转换。", ["Cache 映射", "替换算法", "命中率", "TLB/页表/Cache 顺序"]),
            ("第4章 指令系统", "指令格式、操作码扩展、寻址方式、机器级代码、CISC/RISC。", ["寻址有效地址", "扩展操作码容量", "栈帧与过程调用"]),
            ("第5章 中央处理器", "CPU 结构、指令周期、数据通路、控制器、中断、流水线。", ["微操作序列", "硬布线/微程序", "流水线冒险", "加速比"]),
            ("第6章 总线", "总线分类、性能指标、仲裁、同步/异步定时、总线事务。", ["带宽计算", "集中/分布仲裁", "同步异步时序"]),
            ("第7章 输入/输出系统", "I/O 接口、程序查询、中断、DMA、通道思想。", ["中断响应流程", "DMA 传送过程", "CPU 参与程度比较"]),
        ],
        "must": ["补码与浮点运算", "Cache/页式地址翻译", "指令格式与寻址", "流水线性能与冒险", "I/O 三种方式比较"],
    },
    {
        "name": "操作系统",
        "status": "建议 7 月上旬开始；先抓进程线程和内存管理两条大主线，再补文件与 I/O。",
        "chapters": [
            ("第1章 计算机系统概述", "OS 概念、功能目标、特征、运行环境、中断异常、系统调用、引导与虚拟机。", ["内核态/用户态", "中断 vs 异常", "系统调用过程"]),
            ("第2章 进程与线程", "进程状态、PCB、通信、线程模型、调度、同步互斥、信号量、管程、死锁。", ["PV 操作", "经典同步问题", "调度算法甘特图", "银行家算法"]),
            ("第3章 内存管理", "连续分配、分页、分段、段页式、虚拟内存、页面置换、地址翻译。", ["页表项", "快表命中", "缺页率", "有效访问时间"]),
            ("第4章 文件管理", "文件逻辑/物理结构、目录、索引节点、文件共享、空闲空间管理、文件系统布局。", ["索引分配计算", "位示图", "FCB 与 inode", "硬链接/软链接"]),
            ("第5章 输入/输出管理", "I/O 设备、控制方式、软件层次、缓冲、设备分配、SPOOLing、磁盘调度。", ["单/双缓冲", "SCAN/CSCAN", "旋转延迟", "DMA 与中断配合"]),
        ],
        "must": ["PV 大题模板", "调度算法", "死锁四件套", "分页与虚存计算", "磁盘调度"],
    },
    {
        "name": "计算机网络",
        "status": "建议 8 月中旬开始；网络要用“分层职责 + 报文字段 + 计算题”三件套来学。",
        "chapters": [
            ("第1章 体系结构", "网络概念、组成、交换方式、分类、性能指标、OSI/TCP-IP 模型。", ["时延四部分", "吞吐量/带宽", "协议/服务/接口"]),
            ("第2章 物理层", "通信基础、奈奎斯特、香农、编码调制、传输介质、中继器/集线器。", ["波特率/比特率", "极限速率", "码元与信号"]),
            ("第3章 数据链路层", "组帧、差错控制、滑动窗口、介质访问控制、局域网、广域网、链路层设备。", ["CRC", "GBN/SR 窗口", "CSMA/CD", "以太网帧", "交换机转发表"]),
            ("第4章 网络层", "IPv4/IPv6、子网、CIDR、ARP/ICMP/NAT、路由算法与协议、路由器。", ["子网划分", "最长前缀匹配", "RIP/OSPF/BGP", "分片计算"]),
            ("第5章 传输层", "UDP、TCP、可靠传输、流量控制、拥塞控制、连接管理。", ["三次握手", "四次挥手", "序号确认号", "拥塞窗口"]),
            ("第6章 应用层", "网络应用模型、DNS、FTP、电子邮件、HTTP/Web。", ["DNS 递归/迭代", "HTTP 状态与连接", "SMTP/POP3/IMAP"]),
        ],
        "must": ["子网与 CIDR", "滑动窗口", "TCP 全流程", "路由协议对比", "应用层协议端口与流程"],
    },
]


FORMULAS = [
    ("复杂度", "二重循环看执行次数之和；递归先写 T(n)，再用递归树或主定理思想估计。"),
    ("查找 ASL", "ASL = 各关键字比较次数的概率加权和；失败 ASL 要统计失败结点或区间。"),
    ("Cache", "命中率 H，平均访问时间 = H x 命中时间 + (1-H) x 未命中代价。"),
    ("流水线", "理想总时间 = 首条指令完整时间 + 后续指令间隔；加速比 = 非流水时间 / 流水时间。"),
    ("有效访问时间", "含 TLB/缺页时按概率树展开，不要把命中和缺页事件混在一个分母里。"),
    ("网络时延", "总时延 = 发送时延 + 传播时延 + 处理时延 + 排队时延。"),
    ("信道容量", "奈奎斯特用于无噪声有限带宽；香农用于有噪声信道。"),
]


def daterange_label(start: str, end: str) -> str:
    return f"{start} - {end}"


def days_left() -> int:
    return (ASSUMED_EXAM - TODAY).days


def render_plan() -> str:
    rows = []
    for idx, (start, end, title, detail) in enumerate(PLAN, 1):
        rows.append(
            f"""
            <tr>
              <td class="num">{idx}</td>
              <td>{escape(daterange_label(start, end))}</td>
              <td><strong>{escape(title)}</strong></td>
              <td>{escape(detail)}</td>
            </tr>
            """
        )
    return "\n".join(rows)


def render_subject(subject: dict) -> str:
    chapters = []
    for chapter, summary, focus in subject["chapters"]:
        focus_items = "".join(f"<li>{escape(item)}</li>" for item in focus)
        chapters.append(
            f"""
            <article class="chapter-card">
              <h4>{escape(chapter)}</h4>
              <p>{escape(summary)}</p>
              <ul>{focus_items}</ul>
            </article>
            """
        )
    must = "".join(f"<span>{escape(item)}</span>" for item in subject["must"])
    return f"""
    <section class="subject" id="{escape(subject['name'])}">
      <div class="subject-head">
        <h3>{escape(subject['name'])}</h3>
        <p>{escape(subject['status'])}</p>
      </div>
      <div class="tags">{must}</div>
      <div class="chapter-grid">{''.join(chapters)}</div>
    </section>
    """


def render_tasks() -> str:
    tasks = [
        "完成数据结构第7章查找：折半、树形查找、B/B+树、散列表、ASL。",
        "完成数据结构第8章排序：每种排序会手推一趟，能默写复杂度和稳定性。",
        "整理一页数据结构算法复杂度总表。",
        "组成原理每章做一张“公式 + 图 + 易错点”卡片。",
        "操作系统同步互斥至少手写 10 道 PV 题。",
        "网络子网划分、滑动窗口、TCP 至少各做 20 道专项题。",
        "从 10 月开始每周至少 1 套 408 真题限时训练。",
        "12 月只回看错题、公式、协议流程、算法模板。",
    ]
    return "\n".join(
        f"""
        <label class="task">
          <input type="checkbox" data-task="{idx}">
          <span>{escape(task)}</span>
        </label>
        """
        for idx, task in enumerate(tasks)
    )


def render_weekly_rules() -> str:
    rules = [
        ("工作日", "3 - 4 小时", "90 分钟新知识；60 分钟例题；45 分钟章节题；15 分钟回顾错题。"),
        ("周六", "6 - 8 小时", "上午推进主科，下午做本周章节题，晚上整理错题和公式。"),
        ("周日", "4 - 6 小时", "半天复盘，半天补薄弱专题；晚上做下周计划。"),
        ("每章结束", "必须验收", "闭卷画知识框架，限时做章节题，错题按“概念/计算/审题/步骤”归类。"),
    ]
    return "\n".join(
        f"<div class=\"rule\"><strong>{escape(a)}</strong><b>{escape(b)}</b><span>{escape(c)}</span></div>"
        for a, b, c in rules
    )


def render_formula_cards() -> str:
    return "\n".join(
        f"<article class=\"formula\"><h4>{escape(title)}</h4><p>{escape(text)}</p></article>"
        for title, text in FORMULAS
    )


def build_html() -> str:
    subject_nav = "".join(f"<a href=\"#{escape(s['name'])}\">{escape(s['name'])}</a>" for s in SUBJECTS)
    subject_sections = "\n".join(render_subject(subject) for subject in SUBJECTS)
    source_items = "".join(f"<li>{escape(source)}</li>" for source in SOURCES)
    return f"""<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>408考研复习总纲</title>
  <style>
    :root {{
      --ink: #1f2937;
      --muted: #667085;
      --line: #d0d7de;
      --bg: #f7f8fa;
      --panel: #ffffff;
      --green: #0f766e;
      --blue: #1d4ed8;
      --red: #b42318;
      --amber: #a15c07;
    }}
    * {{ box-sizing: border-box; }}
    body {{
      margin: 0;
      font-family: "Microsoft YaHei", "PingFang SC", system-ui, sans-serif;
      color: var(--ink);
      background: var(--bg);
      line-height: 1.65;
    }}
    header {{
      background: #ffffff;
      border-bottom: 1px solid var(--line);
    }}
    .wrap {{
      width: min(1160px, calc(100% - 32px));
      margin: 0 auto;
    }}
    .hero {{
      padding: 34px 0 26px;
      display: grid;
      grid-template-columns: 1.5fr 1fr;
      gap: 28px;
      align-items: end;
    }}
    h1, h2, h3, h4 {{ line-height: 1.25; margin: 0; }}
    h1 {{ font-size: clamp(30px, 5vw, 54px); letter-spacing: 0; }}
    .hero p {{ color: var(--muted); font-size: 17px; margin: 14px 0 0; }}
    .stats {{
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
    }}
    .stat {{
      background: var(--panel);
      border: 1px solid var(--line);
      border-radius: 8px;
      padding: 14px;
    }}
    .stat b {{ display: block; font-size: 24px; color: var(--blue); }}
    .stat span {{ color: var(--muted); font-size: 13px; }}
    nav {{
      position: sticky;
      top: 0;
      z-index: 5;
      background: rgba(255,255,255,.96);
      border-bottom: 1px solid var(--line);
      backdrop-filter: blur(8px);
    }}
    nav .wrap {{
      display: flex;
      gap: 10px;
      overflow-x: auto;
      padding: 10px 0;
    }}
    nav a {{
      color: var(--ink);
      text-decoration: none;
      border: 1px solid var(--line);
      border-radius: 999px;
      padding: 6px 12px;
      white-space: nowrap;
      background: #fff;
      font-size: 14px;
    }}
    main {{ padding: 26px 0 46px; }}
    section.block {{
      background: var(--panel);
      border: 1px solid var(--line);
      border-radius: 8px;
      padding: 22px;
      margin-bottom: 18px;
    }}
    .block h2 {{ font-size: 24px; margin-bottom: 12px; }}
    .note {{
      border-left: 4px solid var(--amber);
      background: #fff8eb;
      padding: 12px 14px;
      border-radius: 6px;
      margin: 12px 0 0;
    }}
    table {{
      width: 100%;
      border-collapse: collapse;
      overflow: hidden;
      border: 1px solid var(--line);
      border-radius: 8px;
    }}
    th, td {{
      border-bottom: 1px solid var(--line);
      padding: 11px 12px;
      vertical-align: top;
      text-align: left;
    }}
    th {{ background: #eef2f7; }}
    tr:last-child td {{ border-bottom: 0; }}
    .num {{ width: 42px; color: var(--muted); text-align: center; }}
    .rules {{
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 12px;
      margin-top: 12px;
    }}
    .rule {{
      border: 1px solid var(--line);
      border-radius: 8px;
      padding: 14px;
      background: #fbfcfe;
      min-height: 142px;
    }}
    .rule strong, .rule b, .rule span {{ display: block; }}
    .rule strong {{ color: var(--green); }}
    .rule b {{ margin: 6px 0; font-size: 20px; }}
    .rule span {{ color: var(--muted); font-size: 14px; }}
    .subject {{
      background: var(--panel);
      border: 1px solid var(--line);
      border-radius: 8px;
      padding: 22px;
      margin-bottom: 18px;
      scroll-margin-top: 68px;
    }}
    .subject-head {{
      display: grid;
      grid-template-columns: 220px 1fr;
      gap: 18px;
      align-items: start;
      border-bottom: 1px solid var(--line);
      padding-bottom: 14px;
      margin-bottom: 14px;
    }}
    .subject h3 {{ font-size: 25px; }}
    .subject-head p {{ margin: 0; color: var(--muted); }}
    .tags {{
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 14px;
    }}
    .tags span {{
      border: 1px solid #b7d7d2;
      background: #ecfdf8;
      color: #075e54;
      border-radius: 999px;
      padding: 5px 10px;
      font-size: 13px;
    }}
    .chapter-grid {{
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
    }}
    .chapter-card {{
      border: 1px solid var(--line);
      border-radius: 8px;
      padding: 14px;
      background: #fff;
    }}
    .chapter-card h4 {{ font-size: 17px; color: var(--blue); }}
    .chapter-card p {{ margin: 8px 0; }}
    .chapter-card ul {{ margin: 0; padding-left: 20px; color: var(--muted); }}
    .task-list {{
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
      margin-top: 12px;
    }}
    .task {{
      display: flex;
      gap: 10px;
      align-items: flex-start;
      border: 1px solid var(--line);
      border-radius: 8px;
      padding: 12px;
      background: #fff;
    }}
    .task input {{ margin-top: 6px; width: 16px; height: 16px; }}
    .formula-grid {{
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
    }}
    .formula {{
      border: 1px solid var(--line);
      border-radius: 8px;
      padding: 14px;
      background: #fbfcfe;
    }}
    .formula h4 {{ color: var(--red); }}
    .formula p {{ margin: 8px 0 0; color: var(--muted); }}
    footer {{
      padding: 22px 0 36px;
      color: var(--muted);
      font-size: 14px;
    }}
    code {{ background: #eef2f7; padding: 2px 5px; border-radius: 4px; }}
    @media (max-width: 860px) {{
      .hero, .subject-head, .chapter-grid, .task-list, .formula-grid, .rules {{
        grid-template-columns: 1fr;
      }}
      .stats {{ grid-template-columns: 1fr; }}
      section.block, .subject {{ padding: 16px; }}
    }}
    @media print {{
      nav {{ display: none; }}
      body {{ background: #fff; }}
      section.block, .subject, .chapter-card, .formula, .rule, .task {{ break-inside: avoid; }}
    }}
  </style>
</head>
<body>
  <header>
    <div class="wrap hero">
      <div>
        <h1>408考研复习总纲</h1>
        <p>基于当前目录中的王道 408 PDF 书签结构整理。你的当前位置是数据结构第7章“查找”，计划按 2026 年 12 月下旬初试倒推。</p>
      </div>
      <div class="stats">
        <div class="stat"><b>{days_left()}</b><span>距假定初试首日天数</span></div>
        <div class="stat"><b>4</b><span>408 科目</span></div>
        <div class="stat"><b>26</b><span>PDF 章级单元</span></div>
      </div>
    </div>
  </header>
  <nav>
    <div class="wrap">
      <a href="#plan">进度</a>
      <a href="#rhythm">节奏</a>
      {subject_nav}
      <a href="#checklist">清单</a>
      <a href="#formulas">高频计算</a>
    </div>
  </nav>
  <main class="wrap">
    <section class="block" id="plan">
      <h2>一、倒排进度</h2>
      <p>当前日期按 2026-05-19 计算。2027 考研初试官方时间通常要以后续教育部通知为准；这里先按 2026-12-19/20 周末倒推，后续若官方日期变化，只需要整体平移最后两阶段。</p>
      <table>
        <thead><tr><th></th><th>日期</th><th>阶段</th><th>目标</th></tr></thead>
        <tbody>{render_plan()}</tbody>
      </table>
      <div class="note">关键原则：一轮不要追求“看完就会”，但每章必须留下可复盘产物：框架图、公式表、错题原因、典型题步骤。408 的分数主要来自稳定输出，而不是临场灵感。</div>
    </section>

    <section class="block" id="rhythm">
      <h2>二、每周执行节奏</h2>
      <p>如果你每天 408 可投入时间少于 3 小时，就把“章节题”压缩到奇数题或高频题，但不要取消错题复盘。</p>
      <div class="rules">{render_weekly_rules()}</div>
    </section>

    {subject_sections}

    <section class="block" id="checklist">
      <h2>三、可勾选清单</h2>
      <p>这些任务会保存在本浏览器本地。清单不追求多，追求每一项都能真实改变分数。</p>
      <div class="task-list">{render_tasks()}</div>
    </section>

    <section class="block" id="formulas">
      <h2>四、高频计算与判定</h2>
      <div class="formula-grid">{render_formula_cards()}</div>
    </section>

    <section class="block">
      <h2>五、资料来源与使用说明</h2>
      <p>本 HTML 根据本地 PDF 的书签目录抽取章/节结构，并结合 408 常考题型整理为复习提纲，没有复制教材正文。原始资料：</p>
      <ul>{source_items}</ul>
      <p>官方考试日期请以后续教育部和研招网公告为准。已检索到的教育部公开信息只明确了 <a href="https://www.moe.gov.cn/jyb_xwfb/gzdt_gzdt/s5987/202509/t20250924_1414763.html">2026 年研考初试为 2025-12-20 至 2025-12-21</a>，2027 年研考时间应等待官方发布。</p>
    </section>
  </main>
  <footer>
    <div class="wrap">生成时间：2026-05-19。建议每两周打开一次，按真实进度微调阶段边界。</div>
  </footer>
  <script>
    const boxes = document.querySelectorAll('input[type="checkbox"][data-task]');
    boxes.forEach(box => {{
      const key = 'kaoyan408-task-' + box.dataset.task;
      box.checked = localStorage.getItem(key) === '1';
      box.addEventListener('change', () => localStorage.setItem(key, box.checked ? '1' : '0'));
    }});
  </script>
</body>
</html>
"""


def main() -> None:
    output_dir = Path("output")
    output_dir.mkdir(exist_ok=True)
    output = output_dir / "408考研复习总纲.html"
    output.write_text(build_html(), encoding="utf-8")
    print(output.resolve())


if __name__ == "__main__":
    main()
