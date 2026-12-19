// audit.js 审计终端

var tin = document.getElementById('termInput');
var tout = document.getElementById('termOut');

function run(cmd) {
  var en = currentLang === 'en';
  var out = '';
  if (cmd === 'help') {
    out = en ? 'Commands:\n  help\n  status\n  block\n  isolate\n  ipc\n  log\n  clear' : '命令：\n  help\n  status\n  block\n  isolate\n  ipc\n  log\n  clear';
  } else if (cmd === 'status') {
    out = en ? 'Kernel: minimal\nServices: user space\nRogue AI: isolated (pid 1337)\nDenials: 12' : '内核：最小核心\n服务：用户态\n失控 AI：已隔离 (pid 1337)\n拒绝计数：12';
  } else if (cmd === 'block') {
    out = en ? '[DENY] rogue AI requested raw disk -> blocked' : '[拒绝] 失控 AI 请求原始磁盘 -> 已拦截';
  } else if (cmd === 'isolate') {
    out = en ? '[ISOLATE] rogue AI moved to sandbox, no IPC ports' : '[隔离] 失控 AI 移入沙箱，未授予 IPC 端口';
  } else if (cmd === 'ipc') {
    out = en ? '[IPC] queue 0/16, quota enforced, max 256B' : '[IPC] 队列 0/16，配额生效，单条上限 256B';
  } else if (cmd === 'log') {
    out = en ? 'AUDIT:\n  deny disk_access pid=1337\n  deny driver_load pid=1337\n  flood ipc -> throttled' : '审计：\n  deny disk_access pid=1337\n  deny driver_load pid=1337\n  flood ipc -> 已限流';
  } else if (cmd === 'clear') {
    tout.textContent = '';
    return;
  } else {
    out = en ? 'Unknown: ' + cmd + '. Try help' : '未知命令：' + cmd + '。试试 help';
  }
  tout.textContent += '\n$ ' + cmd + '\n' + out;
  tout.scrollTop = tout.scrollHeight;
}

tin.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') {
    var c = tin.value.trim().toLowerCase();
    tin.value = '';
    if (c) run(c);
  }
});

window.onload = function() {
  tout.textContent = currentLang === 'en' ? 'Audit terminal ready. Type help.\n' : '审计终端就绪。输入 help。\n';
};

function goCheck() { window.location.href = 'check.html'; }
