from __future__ import annotations

from datetime import date
from html import escape
from pathlib import Path


TODAY = date(2026, 5, 19)
ASSUMED_EXAM = date(2026, 12, 19)


SCORE_ROWS = [
    ("政治", "59/100 裸考", "70+", "+11", "不早早重投入，8月启动选择题，10月进入主观题材料。"),
    ("英语", "74/100 裸考", "80+", "+6", "保持阅读和翻译手感，重点把作文模板和新题型稳定下来。"),
    ("数学一", "65/150，一轮遗忘，概率论未完", "120+", "+55", "最大提分科目之一。先恢复高数，再补线代和概率论，9月后真题化。"),
    ("408", "60/150，数据结构未完", "115+", "+55", "最大提分科目之一。先结束数据结构，再按组成原理、操作系统、网络推进。"),
]


PHASES = [
    ("05.19 - 05.31", "止血与重启", "数据结构查找/排序收尾；数学高数极限、导数、积分恢复；英语每天阅读；政治只听通勤音频或不做。", "建立错题本和每日打卡表，先把节奏跑起来。"),
    ("06.01 - 06.30", "数学高数 + 408组成原理", "高数一轮重建到多元微分/积分；组成原理完成数据表示、存储系统、指令系统；数据结构二轮穿插。", "月底验收：高数基础题能连续做，组成原理 Cache/补码/浮点不再空白。"),
    ("07.01 - 07.31", "数学线代概率 + 408组成/OS", "线代完成矩阵、向量、线性方程组、特征值；概率论补完随机事件、随机变量、数字特征；408完成组成原理并启动操作系统。", "月底验收：线代大框架成型，OS进程线程/调度/PV能做基础题。"),
    ("08.01 - 08.31", "一轮闭环", "数学补完概率论和高数薄弱章；408完成操作系统和计算机网络一轮；政治选择题启动。", "月底验收：四门408都过完一轮，数学一基础30讲全部过完。"),
    ("09.01 - 09.30", "二轮强化", "数学按题型强化：极限、积分、级数、线代综合、概率综合；408按专题强化：树图查排、存储、流水线、PV、地址转换、TCP/IP。", "开始限时训练，错题必须回到知识点而不是只改答案。"),
    ("10.01 - 10.31", "真题月", "数学和408进入真题；英语真题阅读二刷加作文；政治选择题系统刷。", "每周至少1套数学真题或半套大题，1套408真题拆卷训练。"),
    ("11.01 - 11.30", "模考与压分", "数学/408整卷限时；政治主观题背诵；英语作文定稿并每周写。", "把总分波动压小，建立考场时间分配。"),
    ("12.01 - 考前", "回炉与保温", "只看错题、公式、算法模板、政治押题材料、英语作文；保持每天少量数学和408手感。", "不大规模开新资料，稳定作息。"),
]


WORKDAY = [
    ("06:50 - 07:40", "英语/政治轻任务", "英语阅读1篇或单词复盘；8月后可替换为政治选择题。"),
    ("12:20 - 12:45", "碎片复盘", "看错题卡、公式表、408概念卡，不做重计算。"),
    ("19:30 - 21:20", "主攻1：数学或408", "工作日最好的脑力给数学/408，按当天主科推进。"),
    ("21:30 - 22:30", "主攻2：题目与错题", "当天章节题、错题订正、公式默写。"),
    ("22:30 - 22:45", "收尾", "写明天第一件事，减少第二天启动成本。"),
]


WEEK_TEMPLATE = [
    ("周一", "数学高数/线代", "英语阅读", "恢复周末后状态，做中等难度题。"),
    ("周二", "408主科", "数学错题", "组成/OS/网络按阶段推进。"),
    ("周三", "数学大题训练", "政治选择题", "8月前政治可换成英语。"),
    ("周四", "408主科", "英语翻译/新题型", "当天必须产出知识框架或错题。"),
    ("周五", "数学 + 408混合复盘", "作文/政治", "轻一点，但不能完全断。"),
    ("周六", "上午数学整块，下午408整块，晚上错题", "无", "6到9小时，是真正拉开差距的一天。"),
    ("周日", "上午408或模考，下午数学专题，晚上周复盘", "无", "保留半天缓冲，避免上班后崩盘。"),
]


MATH = [
    ("高等数学", "极限、连续、导数、微分、中值定理、一元积分、多元微分、多元积分、级数、微分方程。", "中值定理、积分应用、二重积分、级数判敛、证明题。", "26张宇基础30讲（高数）.pdf"),
    ("线性代数", "行列式、矩阵、向量、线性方程组、特征值特征向量、二次型。", "秩、等价/相似/合同、特征值综合、正交变换、二次型标准化。", "26张宇基础30讲（线代）.pdf"),
    ("概率论与数理统计", "随机事件、随机变量及分布、多维随机变量、数字特征、大数定律与中心极限定理、统计初步。", "分布函数、二维连续型、条件概率、期望方差、参数估计。", "26张宇基础30讲（概率论）.pdf"),
]


CS408 = [
    ("数据结构", "当前第7章查找，尽快完成查找和排序。随后二轮重点放树、图、查找、排序。"),
    ("计算机组成原理", "6月主攻。必须拿下补码/浮点、Cache、虚拟存储、指令系统、CPU数据通路、流水线。"),
    ("操作系统", "7月下旬到8月主攻。进程线程、PV、调度、死锁、分页虚存是分数核心。"),
    ("计算机网络", "8月完成一轮。子网划分、滑动窗口、TCP、路由协议、HTTP/DNS要反复做题。"),
]


DAILY_QUOTA = [
    ("数学一", "每周 12 - 15 小时", "基础期每天都要碰数学；至少 4 天做大题，周末做成套专题。"),
    ("408", "每周 12 - 15 小时", "一轮按教材推进，二轮按专题和真题推进。数据结构必须在5月底收口。"),
    ("英语", "每周 3 - 5 小时", "阅读不断线，9月后作文模板定稿并每周输出。"),
    ("政治", "8月前 0 - 2 小时，8月后 4 - 6 小时", "前期不抢数学/408时间，后期用选择题和主观题背诵提分。"),
]


RULES = [
    "数学和408是总分能否到380+的决定项，任何计划冲突时优先保这两科。",
    "工作日晚上不要安排三科重任务，最多一门主科加一门轻任务。",
    "每周日晚上必须复盘：本周完成了什么、错题集中在哪、下周第一优先级是什么。",
    "错题不要只写答案，要标注错误类型：概念、公式、计算、审题、时间、遗忘。",
    "连续两天崩盘时，不补偿式熬夜，只恢复最低任务：数学5题、408一小节、英语阅读半篇。",
]


def days_left() -> int:
    return (ASSUMED_EXAM - TODAY).days


def table(headers: list[str], rows: list[tuple[str, ...]]) -> str:
    head = "".join(f"<th>{escape(h)}</th>" for h in headers)
    body = "\n".join("<tr>" + "".join(f"<td>{escape(c)}</td>" for c in row) + "</tr>" for row in rows)
    return f"<table><thead><tr>{head}</tr></thead><tbody>{body}</tbody></table>"


def card_grid(items: list[tuple[str, str, str, str]]) -> str:
    return "".join(
        f"""
        <article class="card">
          <h3>{escape(a)}</h3>
          <p>{escape(b)}</p>
          <p><strong>重点：</strong>{escape(c)}</p>
          <small>{escape(d)}</small>
        </article>
        """
        for a, b, c, d in items
    )


def simple_cards(items: list[tuple[str, str]]) -> str:
    return "".join(f"<article class=\"card\"><h3>{escape(a)}</h3><p>{escape(b)}</p></article>" for a, b in items)


def phase_cards() -> str:
    return "".join(
        f"""
        <article class="phase">
          <span>{escape(t)}</span>
          <h3>{escape(name)}</h3>
          <p>{escape(work)}</p>
          <b>{escape(check)}</b>
        </article>
        """
        for t, name, work, check in PHASES
    )


def tasks() -> str:
    items = [
        "5月底前完成数据结构第7章查找和第8章排序。",
        "6月底前组成原理完成到指令系统，数学高数恢复到多元微积分。",
        "7月底前线代一轮完成，概率论补齐，组成原理一轮结束。",
        "8月底前408四科一轮闭环，数学基础30讲三本全部过完。",
        "9月开始数学和408每周至少一次限时训练。",
        "10月开始真题，所有错题必须回填到知识点清单。",
        "11月开始每周至少一次半天级模拟。",
        "12月只回炉，不再开新主资料。",
    ]
    return "".join(
        f"<label class=\"task\"><input type=\"checkbox\" data-task=\"full-{i}\"><span>{escape(item)}</span></label>"
        for i, item in enumerate(items)
    )


def build() -> str:
    return f"""<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>考研380+全科上班版规划</title>
  <style>
    :root {{
      --ink:#20242c; --muted:#667085; --line:#d7dce3; --bg:#f5f7f9; --panel:#fff;
      --blue:#1d4ed8; --green:#0f766e; --red:#b42318; --amber:#a15c07;
    }}
    * {{ box-sizing:border-box; }}
    body {{ margin:0; font-family:"Microsoft YaHei","PingFang SC",system-ui,sans-serif; color:var(--ink); background:var(--bg); line-height:1.65; }}
    .wrap {{ width:min(1180px, calc(100% - 32px)); margin:0 auto; }}
    header {{ background:#fff; border-bottom:1px solid var(--line); }}
    .hero {{ padding:34px 0 26px; display:grid; grid-template-columns:1.35fr 1fr; gap:24px; align-items:end; }}
    h1,h2,h3 {{ margin:0; line-height:1.25; letter-spacing:0; }}
    h1 {{ font-size:clamp(30px,5vw,52px); }}
    .hero p {{ color:var(--muted); font-size:17px; margin:12px 0 0; }}
    .stats {{ display:grid; grid-template-columns:repeat(3,1fr); gap:10px; }}
    .stat {{ border:1px solid var(--line); border-radius:8px; padding:14px; background:#fff; }}
    .stat b {{ display:block; color:var(--blue); font-size:25px; }}
    .stat span {{ color:var(--muted); font-size:13px; }}
    nav {{ position:sticky; top:0; z-index:5; background:rgba(255,255,255,.96); border-bottom:1px solid var(--line); }}
    nav .wrap {{ display:flex; gap:10px; overflow-x:auto; padding:10px 0; }}
    nav a {{ color:var(--ink); text-decoration:none; border:1px solid var(--line); border-radius:999px; padding:6px 12px; white-space:nowrap; background:#fff; font-size:14px; }}
    main {{ padding:24px 0 46px; }}
    section {{ background:var(--panel); border:1px solid var(--line); border-radius:8px; padding:22px; margin-bottom:18px; scroll-margin-top:68px; }}
    h2 {{ font-size:24px; margin-bottom:12px; }}
    .warning {{ border-left:4px solid var(--red); background:#fff3f1; border-radius:6px; padding:12px 14px; margin-top:12px; }}
    table {{ width:100%; border-collapse:collapse; border:1px solid var(--line); border-radius:8px; overflow:hidden; }}
    th,td {{ padding:11px 12px; border-bottom:1px solid var(--line); text-align:left; vertical-align:top; }}
    th {{ background:#eef2f7; }}
    tr:last-child td {{ border-bottom:0; }}
    .phase-grid,.cards,.quota,.week,.tasks {{ display:grid; gap:12px; }}
    .phase-grid {{ grid-template-columns:repeat(4,1fr); }}
    .cards {{ grid-template-columns:repeat(3,1fr); }}
    .quota {{ grid-template-columns:repeat(4,1fr); }}
    .week {{ grid-template-columns:repeat(7,1fr); }}
    .phase,.card,.quota-card,.day,.task {{ border:1px solid var(--line); border-radius:8px; background:#fbfcfe; padding:14px; }}
    .phase span {{ display:block; color:var(--green); font-weight:700; }}
    .phase p,.card p,.quota-card p,.day p {{ color:var(--muted); margin:8px 0 0; }}
    .phase b {{ display:block; margin-top:8px; color:var(--amber); }}
    .card h3,.quota-card h3,.day h3 {{ color:var(--blue); font-size:17px; }}
    .card small {{ display:block; color:var(--green); margin-top:8px; }}
    .quota-card b {{ display:block; margin-top:8px; }}
    .timeline {{ display:grid; grid-template-columns:180px 1fr; gap:10px; }}
    .slot {{ display:contents; }}
    .slot b,.slot span {{ border-bottom:1px solid var(--line); padding:10px 0; }}
    .slot b {{ color:var(--green); }}
    .slot span {{ color:var(--muted); }}
    .task {{ display:flex; align-items:flex-start; gap:10px; }}
    .task input {{ margin-top:6px; width:16px; height:16px; }}
    .tasks {{ grid-template-columns:repeat(2,1fr); }}
    ul.rules {{ margin:0; padding-left:22px; }}
    ul.rules li {{ margin:6px 0; }}
    footer {{ color:var(--muted); padding:20px 0 34px; font-size:14px; }}
    @media (max-width:980px) {{
      .hero,.phase-grid,.cards,.quota,.week,.tasks {{ grid-template-columns:1fr; }}
      .stats {{ grid-template-columns:1fr; }}
      .timeline {{ grid-template-columns:1fr; }}
      .slot {{ display:block; border-bottom:1px solid var(--line); padding:8px 0; }}
      .slot b,.slot span {{ display:block; border:0; padding:0; }}
      section {{ padding:16px; }}
    }}
    @media print {{
      nav {{ display:none; }}
      body {{ background:#fff; }}
      section,.phase,.card,.quota-card,.day,.task {{ break-inside:avoid; }}
    }}
  </style>
</head>
<body>
  <header>
    <div class="wrap hero">
      <div>
        <h1>考研380+全科上班版规划</h1>
        <p>当前日期 2026-05-19。你现在早9晚6、每周5天上班，目标院校分数线380+，计划按“385保底目标”倒推，核心策略是数学一和408双主线提分。</p>
      </div>
      <div class="stats">
        <div class="stat"><b>{days_left()}</b><span>距假定初试首日</span></div>
        <div class="stat"><b>385+</b><span>建议目标总分</span></div>
        <div class="stat"><b>30h</b><span>建议每周最低有效学习</span></div>
      </div>
    </div>
  </header>
  <nav>
    <div class="wrap">
      <a href="#score">目标</a><a href="#time">时间</a><a href="#phase">阶段</a><a href="#math">数学一</a><a href="#cs">408</a><a href="#week">周计划</a><a href="#check">清单</a>
    </div>
  </nav>
  <main class="wrap">
    <section id="score">
      <h2>一、目标分数拆解</h2>
      {table(["科目","当前基础","目标","净增","策略"], SCORE_ROWS)}
      <div class="warning">真实压力判断：英语基础已经够用，政治提到70也现实；决定你能否过380的是数学一和408。两科都要从60多分拉到115到120区间，不能再只“看完一遍”，必须进入限时做题、错题回炉和专题复盘。</div>
    </section>

    <section id="time">
      <h2>二、上班日时间安排</h2>
      <div class="timeline">
        {''.join(f'<div class="slot"><b>{escape(t)}</b><span><strong>{escape(a)}</strong>：{escape(d)}</span></div>' for t,a,d in WORKDAY)}
      </div>
      <h2 style="margin-top:20px">每周时间配额</h2>
      <div class="quota">
        {''.join(f'<article class="quota-card"><h3>{escape(a)}</h3><b>{escape(b)}</b><p>{escape(c)}</p></article>' for a,b,c in DAILY_QUOTA)}
      </div>
    </section>

    <section id="phase">
      <h2>三、阶段计划</h2>
      <div class="phase-grid">{phase_cards()}</div>
    </section>

    <section id="math">
      <h2>四、数学一规划</h2>
      <p>你数学去年65，问题不是完全没学，而是遗忘、概率论缺口、做题强度不够。现在要按“恢复知识 - 题型强化 - 真题限时”三段走。</p>
      <div class="cards">{card_grid(MATH)}</div>
    </section>

    <section id="cs">
      <h2>五、408规划</h2>
      <p>你现在数据结构到查找，5月底必须把数据结构收掉，否则后面三科会被挤压。408一轮结束后，二轮一定按专题做，不要再线性看书。</p>
      <div class="cards">{simple_cards(CS408)}</div>
    </section>

    <section id="week">
      <h2>六、周模板</h2>
      <div class="week">
        {''.join(f'<article class="day"><h3>{escape(d)}</h3><p><strong>主任务：</strong>{escape(main)}</p><p><strong>轻任务：</strong>{escape(light)}</p><p>{escape(note)}</p></article>' for d,main,light,note in WEEK_TEMPLATE)}
      </div>
    </section>

    <section>
      <h2>七、执行规则</h2>
      <ul class="rules">{''.join(f'<li>{escape(rule)}</li>' for rule in RULES)}</ul>
    </section>

    <section id="check">
      <h2>八、里程碑清单</h2>
      <div class="tasks">{tasks()}</div>
    </section>

    <section>
      <h2>九、资料说明</h2>
      <p>本计划结合当前目录下 408 王道资料与数学一张宇基础30讲资料生成。数学 PDF 未检测到有效目录书签，因此数学部分按数学一考试内容和资料册名称组织为复习路径。</p>
      <p>考试日期仍以后续教育部/研招网官方公告为准。本计划暂按 2026-12-19 作为倒推锚点。</p>
    </section>
  </main>
  <footer><div class="wrap">生成时间：2026-05-19。建议每周日晚上更新实际完成情况。</div></footer>
  <script>
    document.querySelectorAll('input[type="checkbox"][data-task]').forEach(box => {{
      const key = 'full-exam-plan-' + box.dataset.task;
      box.checked = localStorage.getItem(key) === '1';
      box.addEventListener('change', () => localStorage.setItem(key, box.checked ? '1' : '0'));
    }});
  </script>
</body>
</html>
"""


def main() -> None:
    out = Path("output") / "考研380+全科上班版规划.html"
    out.parent.mkdir(exist_ok=True)
    out.write_text(build(), encoding="utf-8")
    print(out.resolve())


if __name__ == "__main__":
    main()
