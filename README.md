# How does a microkernel block a rogue AI? / 微内核怎么拦住失控 AI？

一个沙箱控制台式的互动小页面。中英双语，手机和电脑都能跑。
A sandbox console style interactive page. Bilingual (Chinese / English), works on both phone and desktop.

---

## 为什么做这个项目 / Why this project

**中文**

微内核（microkernel）在课本里经常就一句话：把服务放到用户态，内核只留最基本机制。但“它到底怎么拦住一个乱来的进程”这件事，光看定义很难有画面。

这个项目用一个“失控 AI”当反派，让你扮演微内核，一关一关做裁决：这个请求该拒绝吗？这条 IPC 消息内核要查什么？对方拿到合法句柄以后还能不能乱来？全程用红黄蓝绿方块和三角形在控制台上模拟，边看边选，不是纯读文字。

流程大概 5 分钟，不需要前置课程，打开就能玩。

**English**

In textbooks, the microkernel usually gets one line: move services to user space, keep only minimal mechanisms in the kernel. But “how exactly does it stop a process that goes rogue” is hard to picture from a definition alone.

This project uses a “rogue AI” as the villain and puts you in the microkernel’s seat, making rulings step by step: should this request be denied? What does the kernel check for this IPC message? If the other side gets a legal handle, can it still misbehave? Red, yellow, blue, and green squares and triangles on the console simulate it all — you watch and choose, not just read text.

The whole flow takes about 5 minutes. No prerequisites. Open the page and play.

---

## 教学理念 / Teaching philosophy

**中文**

1. **错了也有解释，不是直接回退。** 每个错误选项都有自己的反馈，告诉你为什么不对，然后把你带到同一个知识点的另一个问法上，不会让你从头再来。
2. **用几何图形模拟，不靠图片。** 红方块代表失控 AI，黄三角代表 IPC 攻击，蓝方块代表服务，绿盾代表权限检查。全部纯 CSS 画的，不用任何外部图片或 AI 生成素材。
3. **聊天，不是讲课。** 语气像朋友之间讨论，可以开玩笑，可以说“这个不对”，但知识点是准的。
4. **顺序打乱。** 每次打开页面，选项顺序和连线左右顺序都会打乱，避免靠位置记答案。
5. **中英双语对齐。** 中文版和英文版一一对应，不是机翻凑数。切语言时整页刷新，数据按语言重新加载。
6. **不追求完美。** 代码里有冗余变量、重复函数、命名不统一的地方。这是学生项目，不是工业代码。能跑、能读、能改，就够了。

**English**

1. **Wrong answers still get explained.** Every wrong option has its own feedback telling you why it's wrong, then moves you to another question on the same concept — not back to the start.
2. **Geometric shapes instead of images.** Red square for rogue AI, yellow triangle for IPC attack, blue square for service, green shield for permission checks. All pure CSS, no external images or AI-generated assets.
3. **Chat, not lecture.** The tone is like friends discussing. Jokes are fine, “that's wrong” is fine, but the knowledge is accurate.
4. **Shuffled every time.** Option order and matching left/right order are shuffled on every page load, so you can't memorize by position.
5. **Chinese and English are aligned.** The two versions correspond one-to-one, not machine-translated filler. Switching language reloads the page and reloads data by language.
6. **Not chasing perfection.** There are redundant variables, duplicated functions, inconsistent naming. This is a student project, not production code. If it runs, reads, and can be modified, that's enough.

---

## 流程 / Flow

**中文**

主页 → 威胁裁决 → 隔离连线 → 审计终端 → 最终检测 → 奖励

- **主页**：红黄蓝绿方块三角模拟失控 AI 攻击和内核拦截，点“进入控制台”。
- **威胁裁决**：约 1–2 分钟，逐个裁决失控 AI 的请求，答错有解析。
- **隔离连线**：把失控 AI、驱动服务、IPC 消息、审计日志连到对应的隔离机制。
- **审计终端**：输入 `help` 看命令，可以模拟 `status`、`block`、`isolate`、`ipc`、`log`。
- **最终检测**：6 道选择题，选项顺序打乱，答完给鼓励语。

**English**

Home → Threat Ruling → Isolation Matching → Audit Terminal → Final Check → Reward

- **Home**: red/yellow/blue/green shapes simulate rogue AI attacks and kernel blocking. Click “Enter Console”.
- **Threat Ruling**: about 1–2 minutes. Rule on the rogue AI's requests one by one; wrong answers get explained.
- **Isolation Matching**: match rogue AI, driver service, IPC message, and audit log to their isolation mechanisms.
- **Audit Terminal**: type `help` to see commands; try `status`, `block`, `isolate`, `ipc`, `log`.
- **Final Check**: 6 multiple-choice questions, options shuffled. Finish for an encouraging line.

---

## 文件说明 / Files

**中文**

| 文件 | 干嘛的 |
|------|--------|
| `index.html` | 主页，带方块三角模拟动画 |
| `judge.html` | 威胁裁决（问答） |
| `isolate.html` | 隔离连线 |
| `audit.html` | 审计终端 |
| `check.html` | 最终检测 |
| `style.css` | 公共样式，纯 CSS 几何图形，手机电脑适配 |
| `data.js` | 问答、连线、检测数据，中英双语 |
| `lang.js` | 语言切换，切完刷新页面 |
| `judge.js` | 裁决逻辑 |
| `isolate.js` | 连线逻辑 |
| `audit.js` | 终端逻辑 |
| `check.js` | 检测逻辑 |

**English**

| File | What it does |
|------|--------------|
| `index.html` | Home page with CSS shape simulation |
| `judge.html` | Threat Ruling (Q&A) |
| `isolate.html` | Isolation Matching |
| `audit.html` | Audit Terminal |
| `check.html` | Final Check |
| `style.css` | Shared styles, pure CSS shapes, responsive |
| `data.js` | Q&A, matching, check data, bilingual |
| `lang.js` | Language switch, reloads page after switching |
| `judge.js` | Ruling logic |
| `isolate.js` | Matching logic |
| `audit.js` | Terminal logic |
| `check.js` | Check logic |

---

## 怎么加题目 / How to add questions

**中文**

改 `data.js` 里的 `nodesZh` / `nodesEn`，两个版本都要加，保持对齐。连线改 `matchZh` / `matchEn`，检测改 `checkZh` / `checkEn`。

**English**

Edit `nodesZh` / `nodesEn` in `data.js`. Add to both versions and keep them aligned. For matching edit `matchZh` / `matchEn`; for check edit `checkZh` / `checkEn`.

---

## 怎么跑 / How to run

**中文**

直接双击 `index.html`，或者用本地服务器：

```bash
python3 -m http.server 8080
# 然后打开 http://localhost:8080
English

Double-click index.html, or use a local server:
双击 index.html，或使用本地服务器：
python3 -m http.server 8080
# then open http://localhost:8080
语言切换 / Language switch  语言切换 / 语言切换
中文

右上角按钮切中英文。切换后整页刷新，数据按语言重新加载。选择存在 localStorage 里。

English  英语

Use the button at the top right to switch between Chinese and English. The page reloads and data reloads by language. The choice is stored in localStorage.
使用右上角的按钮在中文和英文之间切换。页面按语言重新加载，数据重新加载。选择存储在 localStorage。
说明 / Notes
中文

这是一个 guided interactive simulation，所有输出都是预设好的，不是真实的微内核。终端命令只返回预设文本，不执行真实内核操作。图形全部纯 CSS 绘制，没有使用图片。

English

This is a guided interactive simulation. All outputs are preset. It is not a real microkernel. Terminal commands only return preset text and do not execute real kernel operations. All graphics are drawn with pure CSS, no images.
合规声明 / Compliance
guided interactive simulation · preset outcomes · not a real microkernel
guided interactive simulation · preset outcomes · 不是真实微内核
