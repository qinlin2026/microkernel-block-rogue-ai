// data.js 新项目的数据 中英

var currentLang = localStorage.getItem('rogueLang') || 'zh';

var nodesZh = {
  R1: {
    text: "🤖 红方块（失控 AI）请求直接访问全部磁盘扇区。微内核第一反应？",
    options: [
      { text: "直接拒绝，没有授权", feedback: "✅ 对，最小权限。", next: "R2A" },
      { text: "先放行看看它想干嘛", feedback: "❌ 失控 AI 不能先放行。", next: "R1b" },
      { text: "忽略它", feedback: "😅 忽略等于放行。", next: "R1b" }
    ]
  },
  R1b: {
    text: "🧱 微内核靠什么隔离进程？",
    options: [
      { text: "地址空间隔离 + 权限检查", feedback: "✅ 对。", next: "R2A" },
      { text: "靠用户自觉", feedback: "😂 不靠谱。", next: "R1c" }
    ]
  },
  R1c: {
    text: "📦 微内核大部分服务跑在哪？",
    options: [
      { text: "用户态", feedback: "✅ 对，内核只留最小核心。", next: "R2A" },
      { text: "内核态", feedback: "❌ 那就成宏内核了。", next: "R1d" }
    ]
  },
  R1d: {
    text: "🧠 内核态只留最基本机制。",
    options: [{ text: "懂了", feedback: "👍", next: "R2A" }]
  },
  R2A: {
    text: "📨 红方块想发消息给文件服务，怎么走？",
    options: [
      { text: "通过 IPC 消息，内核转发", feedback: "✅ 对，IPC 是微内核核心。", next: "R3A" },
      { text: "直接改对方内存", feedback: "❌ 跨进程不能直接写内存。", next: "R2b" },
      { text: "绕过内核写寄存器", feedback: "😵 权限会崩。", next: "R2b" }
    ]
  },
  R2b: {
    text: "🛡️ IPC 消息内核检查什么？",
    options: [
      { text: "发送者权限、目标端口、消息长度", feedback: "✅ 对。", next: "R3A" },
      { text: "什么都不查", feedback: "❌ 隔离没意义。", next: "R2c" }
    ]
  },
  R2c: {
    text: "📬 端口是消息收发口，访问要授权。",
    options: [{ text: "明白", feedback: "👍", next: "R3A" }]
  },
  R3A: {
    text: "🧱 红方块想加载驱动模块，微内核怎么办？",
    options: [
      { text: "拒绝，只有受信任服务能加载", feedback: "✅ 对。", next: "R4A" },
      { text: "让它加载，反正在用户态", feedback: "❌ 用户态也可能越权。", next: "R3b" },
      { text: "让它改内核代码", feedback: "😵 绝对不行。", next: "R3b" }
    ]
  },
  R3b: {
    text: "🔒 怎么限制一个服务的能力？",
    options: [
      { text: "能力表/句柄，只授权明确资源", feedback: "✅ 对。", next: "R4A" },
      { text: "口头约定", feedback: "😂 不靠谱。", next: "R3c" }
    ]
  },
  R3c: {
    text: "📜 最小权限：只给必须的。",
    options: [{ text: "好", feedback: "👍", next: "R4A" }]
  },
  R4A: {
    text: "🧪 红方块反复发 IPC 想刷爆内存，怎么拦？",
    options: [
      { text: "限流 + 配额 + 消息大小检查", feedback: "✅ 对。", next: "R5A" },
      { text: "不管", feedback: "❌ 会 DoS。", next: "R4b" }
    ]
  },
  R4b: {
    text: "🚦 内核可以设消息配额和队列上限。",
    options: [{ text: "懂", feedback: "👍", next: "R5A" }]
  },
  R5A: {
    text: "🕵️ 怎么发现越权尝试？",
    options: [
      { text: "审计日志 + 拒绝计数", feedback: "✅ 对。", next: "R6A" },
      { text: "靠猜", feedback: "😅 猜不准。", next: "R5b" }
    ]
  },
  R5b: {
    text: "📋 内核把每次拒绝写进审计日志。",
    options: [{ text: "OK", feedback: "👍", next: "R6A" }]
  },
  R6A: {
    text: "🔐 红方块拿到合法句柄怎么防滥用？",
    options: [
      { text: "服务端也检查调用者身份和参数", feedback: "✅ 对，双端检查。", next: "R7A" },
      { text: "拿到句柄就随便用", feedback: "❌ 句柄不是万能钥匙。", next: "R6b" }
    ]
  },
  R6b: {
    text: "🛡️ 句柄代表能力，不是无限权限。",
    options: [{ text: "了解", feedback: "👍", next: "R7A" }]
  },
  R7A: {
    text: "🧩 微内核安全核心一句话？",
    options: [
      { text: "最小权限 + 隔离 + IPC 可控", feedback: "✅ 对，进入隔离连线。", next: "MATCH_GO" },
      { text: "所有东西放内核最安全", feedback: "❌ 那是宏内核，攻击面更大。", next: "R7b" }
    ]
  },
  R7b: {
    text: "📌 微内核把服务搬用户态，内核只留基本机制。",
    options: [{ text: "进入连线", feedback: "👍", next: "MATCH_GO" }]
  }
};

var nodesEn = {
  R1: {
    text: "🤖 Red square (rogue AI) requests full disk access. Microkernel first move?",
    options: [
      { text: "Deny, no authorization", feedback: "✅ Right, least privilege.", next: "R2A" },
      { text: "Allow and observe", feedback: "❌ Don't allow a rogue AI first.", next: "R1b" },
      { text: "Ignore it", feedback: "😅 Ignoring equals allowing.", next: "R1b" }
    ]
  },
  R1b: {
    text: "🧱 How does a microkernel isolate processes?",
    options: [
      { text: "Address space isolation + permission checks", feedback: "✅ Right.", next: "R2A" },
      { text: "Trust users", feedback: "😂 Not reliable.", next: "R1c" }
    ]
  },
  R1c: {
    text: "📦 Where do most services run?",
    options: [
      { text: "User space", feedback: "✅ Right, kernel keeps minimal core.", next: "R2A" },
      { text: "Kernel space", feedback: "❌ Then it's monolithic.", next: "R1d" }
    ]
  },
  R1d: {
    text: "🧠 Kernel keeps only basic mechanisms.",
    options: [{ text: "Got it", feedback: "👍", next: "R2A" }]
  },
  R2A: {
    text: "📨 Red square wants to message the file service. How?",
    options: [
      { text: "IPC message, kernel forwards", feedback: "✅ Right, IPC is core.", next: "R3A" },
      { text: "Write other process memory directly", feedback: "❌ Not allowed.", next: "R2b" },
      { text: "Bypass kernel, write registers", feedback: "😵 Breaks permissions.", next: "R2b" }
    ]
  },
  R2b: {
    text: "🛡️ What does kernel check for IPC?",
    options: [
      { text: "Sender permission, target port, message length", feedback: "✅ Right.", next: "R3A" },
      { text: "Nothing", feedback: "❌ Isolation meaningless.", next: "R2c" }
    ]
  },
  R2c: {
    text: "📬 Port is a message endpoint, access needs auth.",
    options: [{ text: "Got it", feedback: "👍", next: "R3A" }]
  },
  R3A: {
    text: "🧱 Red square tries to load a driver. What now?",
    options: [
      { text: "Deny, only trusted services may load", feedback: "✅ Right.", next: "R4A" },
      { text: "Allow, it's user space", feedback: "❌ Can still overreach.", next: "R3b" },
      { text: "Let it patch kernel", feedback: "😵 Absolutely not.", next: "R3b" }
    ]
  },
  R3b: {
    text: "🔒 How to limit a service's power?",
    options: [
      { text: "Capability table/handles, only granted resources", feedback: "✅ Right.", next: "R4A" },
      { text: "Verbal agreement", feedback: "😂 Not reliable.", next: "R3c" }
    ]
  },
  R3c: {
    text: "📜 Least privilege: give only necessary.",
    options: [{ text: "OK", feedback: "👍", next: "R4A" }]
  },
  R4A: {
    text: "🧪 Red square floods IPC to exhaust memory. How to block?",
    options: [
      { text: "Rate limit + quota + size checks", feedback: "✅ Right.", next: "R5A" },
      { text: "Do nothing", feedback: "❌ DoS.", next: "R4b" }
    ]
  },
  R4b: {
    text: "🚦 Kernel can set message quotas and queue limits.",
    options: [{ text: "Got it", feedback: "👍", next: "R5A" }]
  },
  R5A: {
    text: "🕵️ How to detect unauthorized attempts?",
    options: [
      { text: "Audit logs + denial counters", feedback: "✅ Right.", next: "R6A" },
      { text: "Guess", feedback: "😅 Not accurate.", next: "R5b" }
    ]
  },
  R5b: {
    text: "📋 Kernel logs every denial into audit log.",
    options: [{ text: "OK", feedback: "👍", next: "R6A" }]
  },
  R6A: {
    text: "🔐 Red square got a legal handle, how to prevent abuse?",
    options: [
      { text: "Server checks caller identity and params too", feedback: "✅ Right, both sides check.", next: "R7A" },
      { text: "Handle means free use", feedback: "❌ Handle is not a master key.", next: "R6b" }
    ]
  },
  R6b: {
    text: "🛡️ Handle = capability, not unlimited permission.",
    options: [{ text: "Understood", feedback: "👍", next: "R7A" }]
  },
  R7A: {
    text: "🧩 Core idea of microkernel security?",
    options: [
      { text: "Least privilege + isolation + controlled IPC", feedback: "✅ Right, go to matching.", next: "MATCH_GO" },
      { text: "Put everything in kernel", feedback: "❌ Monolithic, bigger attack surface.", next: "R7b" }
    ]
  },
  R7b: {
    text: "📌 Microkernel moves services to user space, kernel keeps basics.",
    options: [{ text: "Go to matching", feedback: "👍", next: "MATCH_GO" }]
  }
};

var nodes = currentLang === 'en' ? nodesEn : nodesZh;

var matchZh = {
  left: [
    { id: 'ai', label: '红方块 · 失控 AI', matchId: 'sandbox' },
    { id: 'driver', label: '蓝方块 · 磁盘驱动服务', matchId: 'userdrv' },
    { id: 'ipc', label: '黄三角 · IPC 消息', matchId: 'ipccheck' },
    { id: 'log', label: '绿盾 · 审计日志', matchId: 'denylog' }
  ],
  right: [
    { id: 'sandbox', label: '隔离地址空间 + 权限检查' },
    { id: 'userdrv', label: '用户态运行，能力受限' },
    { id: 'ipccheck', label: '内核检查发送者/端口/长度' },
    { id: 'denylog', label: '记录每次拒绝和异常' }
  ]
};

var matchEn = {
  left: [
    { id: 'ai', label: 'Red square · Rogue AI', matchId: 'sandbox' },
    { id: 'driver', label: 'Blue square · Disk driver', matchId: 'userdrv' },
    { id: 'ipc', label: 'Yellow triangle · IPC msg', matchId: 'ipccheck' },
    { id: 'log', label: 'Green shield · Audit log', matchId: 'denylog' }
  ],
  right: [
    { id: 'sandbox', label: 'Isolated address space + permission check' },
    { id: 'userdrv', label: 'Runs in user space, limited capability' },
    { id: 'ipccheck', label: 'Kernel checks sender/port/length' },
    { id: 'denylog', label: 'Records every denial and anomaly' }
  ]
};

var matchData = currentLang === 'en' ? matchEn : matchZh;

var checkZh = [
  { q: "1. 微内核大部分服务跑在哪？", options: ["内核态", "用户态", "固件", "磁盘"], correct: 1, feedback: "用户态。" },
  { q: "2. 隔离进程靠什么？", options: ["地址空间隔离+权限检查", "靠用户自觉", "靠网速", "靠密码"], correct: 0, feedback: "地址空间隔离+权限检查。" },
  { q: "3. IPC 内核检查什么？", options: ["发送者权限、目标端口、消息长度", "什么都不查", "只查颜色", "只查时间"], correct: 0, feedback: "三个都查。" },
  { q: "4. 红方块请求全盘访问？", options: ["先放行", "直接拒绝", "忽略", "重启"], correct: 1, feedback: "没授权就拒绝。" },
  { q: "5. 怎么发现越权？", options: ["审计日志+拒绝计数", "靠猜", "靠运气", "靠举报"], correct: 0, feedback: "审计日志关键。" },
  { q: "6. 微内核安全核心？", options: ["所有放内核", "最小权限+隔离+IPC可控", "不检查", "全开放"], correct: 1, feedback: "最小权限+隔离+IPC可控。" }
];

var checkEn = [
  { q: "1. Where do most services run?", options: ["Kernel space", "User space", "Firmware", "Disk"], correct: 1, feedback: "User space." },
  { q: "2. How to isolate processes?", options: ["Address space isolation + permission checks", "Trust users", "Net speed", "Passwords"], correct: 0, feedback: "Address space isolation + permission checks." },
  { q: "3. What does kernel check for IPC?", options: ["Sender permission, port, length", "Nothing", "Color", "Time"], correct: 0, feedback: "All three." },
  { q: "4. Red square asks full disk?", options: ["Allow first", "Deny directly", "Ignore", "Reboot"], correct: 1, feedback: "No authorization, deny." },
  { q: "5. Detect unauthorized attempts?", options: ["Audit logs + denial counters", "Guess", "Luck", "Reports"], correct: 0, feedback: "Audit logs key." },
  { q: "6. Core of microkernel security?", options: ["Everything in kernel", "Least privilege + isolation + controlled IPC", "No checks", "Open all"], correct: 1, feedback: "Least privilege + isolation + controlled IPC." }
];

var checkData = currentLang === 'en' ? checkEn : checkZh;
