// tools.js 端口雷达 + 配额计算器

var portStates = [];
var portCount = 16;

function buildRadar() {
  var grid = document.getElementById('portGrid');
  if (!grid) return;
  grid.innerHTML = '';
  portStates = [];
  for (var i = 0; i < portCount; i++) {
    // 随机一点初始状态：0闲置 1授权 2试探
    var r = Math.random();
    var st = r < 0.45 ? 1 : (r < 0.7 ? 0 : 2);
    portStates.push(st);
    var cell = document.createElement('div');
    cell.className = 'port-cell p' + st;
    cell.dataset.i = i;
    cell.onclick = (function(idx) {
      return function() { togglePort(idx); };
    })(i);
    grid.appendChild(cell);
  }
}

function togglePort(idx) {
  var st = portStates[idx];
  // 点红色(试探) -> 关掉变成灰色(0)；点绿色 -> 关掉(0)；点灰色 -> 开成绿色(1)
  if (st === 2 || st === 1) portStates[idx] = 0;
  else portStates[idx] = 1;
  refreshRadar();
  document.getElementById('radarFb').textContent = currentLang === 'en'
    ? 'Port ' + idx + ' toggled. Idle ports should be closed, probing ports revoked.'
    : '端口 ' + idx + ' 已切换。闲置要关，试探中的要撤销。';
}

function refreshRadar() {
  var cells = document.querySelectorAll('.port-cell');
  for (var i = 0; i < cells.length; i++) {
    cells[i].className = 'port-cell p' + portStates[i];
  }
}

function calcQuota() {
  var cnt = parseInt(document.getElementById('qCount').value) || 0;
  var sz = parseInt(document.getElementById('qSize').value) || 0;
  var fb = document.getElementById('quotaFb');
  if (cnt > 16) {
    fb.textContent = currentLang === 'en'
      ? 'Over queue limit (16). Kernel throttles: excess messages dropped.'
      : '超过队列上限(16)，内核限流：多余消息被丢弃。';
    fb.style.color = '#ff5c5c';
  } else if (sz > 256) {
    fb.textContent = currentLang === 'en'
      ? 'Single message exceeds 256B cap. Rejected at IPC check.'
      : '单条超过 256B 上限，在 IPC 检查处被拒。';
    fb.style.color = '#ffcc00';
  } else {
    fb.textContent = currentLang === 'en'
      ? 'Within quota (' + cnt + ' msgs, ' + sz + 'B each). Accepted.'
      : '在配额内（' + cnt + ' 条，每条 ' + sz + 'B），放行。';
    fb.style.color = '#00e676';
  }
}

window.onload = function() {
  buildRadar();
  // 顺便把标题也按语言切一下，简单处理
  if (currentLang === 'en') {
    document.getElementById('radarTitle').textContent = '📡 IPC Port Radar · click to toggle';
    document.getElementById('quotaTitle').textContent = '🧮 Message Quota Calculator';
    document.getElementById('qMsgLabel').textContent = 'Messages';
    document.getElementById('qSizeLabel').textContent = 'Size(B) each';
    document.getElementById('calcBtn').textContent = 'Calc';
    document.getElementById('radarFb').textContent = 'Green=authorized, gray=idle, red=rogue probing. Click to toggle.';
    document.getElementById('quotaFb').textContent = 'Queue limit 16 msgs, 256B max each.';
  }
};
