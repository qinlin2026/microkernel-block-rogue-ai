// lang.js 语言切换

var currentLang = localStorage.getItem('rogueLang') || 'zh';

var T = {
  zh: {
    homeTitle: 'How does a microkernel block a rogue AI?',
    homeSub: '微内核怎么拦住失控 AI？',
    homeDesc: '一个沙箱控制台式互动页面。<br>用红黄蓝绿方块三角模拟失控 AI 攻击、权限拦截、IPC 通道。<br>流程：威胁裁决 → 隔离连线 → 审计终端 → 最终检测。<br>约 5 分钟，中英双语，手机电脑都能用。',
    startBtn: '进入控制台',
    backHome: '返回主页',
    judgeTitle: '威胁裁决',
    judgeTag: 'Allow / Block / Isolate',
    isolateTitle: '隔离连线',
    isolateTag: '把对象连到正确隔离机制',
    auditTitle: '审计终端',
    auditTag: 'preset shell',
    auditHead: '微内核审计日志',
    auditHint: '输入 help 查看命令',
    goCheck: '进入最终检测',
    checkTitle: '最终检测',
    checkTag: '答完有奖励',
    backJudge: '返回裁决',
    backIsolate: '返回连线',
    backAudit: '返回终端',
    nextBtn: '下一题',
    quote: '居安思危，思则有备，有备无患。——《左传》',
    placeholder: '输入命令...',
    disclaimer: 'guided interactive simulation · preset outcomes · 不是真实微内核'
  },
  en: {
    homeTitle: 'How does a microkernel block a rogue AI?',
    homeSub: 'A sandbox console interactive page',
    homeDesc: 'A sandbox console style interactive page.<br>Use red/yellow/blue/green squares and triangles to simulate rogue AI attacks, permission blocks, IPC channels.<br>Flow: Threat ruling → Isolation matching → Audit terminal → Final check.<br>About 5 minutes, bilingual, works on phone and desktop.',
    startBtn: 'Enter Console',
    backHome: 'Back to Home',
    judgeTitle: 'Threat Ruling',
    judgeTag: 'Allow / Block / Isolate',
    isolateTitle: 'Isolation Matching',
    isolateTag: 'Match objects to correct isolation',
    auditTitle: 'Audit Terminal',
    auditTag: 'preset shell',
    auditHead: 'Microkernel Audit Log',
    auditHint: 'type help to see commands',
    goCheck: 'Go to Final Check',
    checkTitle: 'Final Check',
    checkTag: 'Reward at the end',
    backJudge: 'Back to Ruling',
    backIsolate: 'Back to Matching',
    backAudit: 'Back to Terminal',
    nextBtn: 'Next',
    quote: 'In times of peace, prepare for danger; with preparation comes safety. — Zuo Zhuan',
    placeholder: 'type a command...',
    disclaimer: 'guided interactive simulation · preset outcomes · not a real microkernel'
  }
};

function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('rogueLang', lang);
  var t = T[lang];
  var e;

  e = document.getElementById('homeSub'); if (e) e.innerHTML = t.homeSub;
  e = document.getElementById('homeDesc'); if (e) e.innerHTML = t.homeDesc;
  e = document.getElementById('startBtn'); if (e) e.textContent = t.startBtn;

  e = document.getElementById('pageTitle');
  if (e) {
    var k = e.dataset.page;
    if (k === 'judge') e.textContent = t.judgeTitle;
    else if (k === 'isolate') e.textContent = t.isolateTitle;
    else if (k === 'audit') e.textContent = t.auditTitle;
    else if (k === 'check') e.textContent = t.checkTitle;
    else if (k === 'case') e.textContent = currentLang === 'en' ? 'Sandbox Escape Attempt' : '沙箱逃逸尝试';
  }
  e = document.getElementById('pageTag');
  if (e) {
    var k2 = e.dataset.page;
    if (k2 === 'judge') e.textContent = t.judgeTag;
    else if (k2 === 'isolate') e.textContent = t.isolateTag;
    else if (k2 === 'audit') e.textContent = t.auditTag;
    else if (k2 === 'check') e.textContent = t.checkTag;
  }

  e = document.getElementById('isoHint'); if (e) e.textContent = t.isolateTag;
  e = document.getElementById('termHead'); if (e) e.textContent = t.auditHead;
  e = document.getElementById('termHint'); if (e) e.textContent = t.auditHint;
  e = document.getElementById('goCheckBtn'); if (e) e.textContent = t.goCheck;

  e = document.getElementById('backHome'); if (e) e.textContent = t.backHome;
  e = document.getElementById('backJudge'); if (e) e.textContent = t.backJudge;
  e = document.getElementById('backIsolate'); if (e) e.textContent = t.backIsolate;
  e = document.getElementById('backAudit'); if (e) e.textContent = t.backAudit;

  e = document.getElementById('nextCheckBtn'); if (e) e.textContent = t.nextBtn;
  e = document.getElementById('quoteLine'); if (e) e.textContent = t.quote;
  e = document.getElementById('termInput'); if (e) e.placeholder = t.placeholder;
  e = document.getElementById('disclaimer'); if (e) e.textContent = t.disclaimer;
}

function toggleLang() {
  var n = currentLang === 'zh' ? 'en' : 'zh';
  localStorage.setItem('rogueLang', n);
  location.reload();
}

document.addEventListener('DOMContentLoaded', function() {
  var s = localStorage.getItem('rogueLang') || 'zh';
  applyLang(s);
  var b = document.getElementById('langBtn');
  if (b) b.textContent = s === 'zh' ? 'EN' : '中文';
});
