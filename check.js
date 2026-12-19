// check.js 最终检测

var idx = 0, locked = false;

function mix(a) {
  var b = a.slice();
  for (var i = b.length - 1; i > 0; i--) {
    var r = Math.floor(Math.random() * (i + 1));
    var t = b[i]; b[i] = b[r]; b[r] = t;
  }
  return b;
}

function draw(idx) {
  var q = checkData[idx];
  if (!q) { end(); return; }
  document.getElementById('checkQ').textContent = q.q;
  var box = document.getElementById('checkOpts');
  box.innerHTML = '';
  document.getElementById('checkFb').textContent = '';
  document.getElementById('nextCheckBtn').style.display = 'none';
  locked = false;
  var ids = [];
  for (var m = 0; m < q.options.length; m++) ids.push(m);
  ids = mix(ids);
  for (var i = 0; i < ids.length; i++) {
    (function(oi) {
      var btn = document.createElement('div');
      btn.className = 'check-opt';
      btn.textContent = q.options[oi];
      btn.onclick = function() {
        if (locked) return;
        locked = true;
        var all = document.querySelectorAll('#checkOpts .check-opt');
        for (var j = 0; j < all.length; j++) {
          if (ids[j] === q.correct) all[j].classList.add('ok');
          else if (j === i) all[j].classList.add('no');
        }
        document.getElementById('checkFb').textContent = q.feedback;
        document.getElementById('nextCheckBtn').style.display = 'block';
        document.getElementById('nextCheckBtn').onclick = function() {
          idx++;
          if (idx < checkData.length) draw(idx); else end();
        };
      };
      box.appendChild(btn);
    })(ids[i]);
  }
}

function end() {
  document.getElementById('checkBox').classList.add('hidden');
  var r = document.getElementById('rewardArea');
  r.innerHTML = currentLang === 'en'
    ? '<div class="reward">Sandbox secured. Rogue AI contained.<br><span style="font-size:0.85rem">A prepared mind is never caught off guard.</span></div>'
    : '<div class="reward">沙箱已加固，失控 AI 已被遏制。<br><span style="font-size:0.85rem">有备无患，少年继续前行。</span></div>';
}

window.onload = function() { draw(0); };
