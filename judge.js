// judge.js 威胁裁决

function mix(a) {
  var b = a.slice();
  for (var i = b.length - 1; i > 0; i--) {
    var r = Math.floor(Math.random() * (i + 1));
    var t = b[i]; b[i] = b[r]; b[r] = t;
  }
  return b;
}

function addMsg(txt, cls) {
  var ca = document.getElementById('chatArea');
  var row = document.createElement('div');
  row.className = 'msg-row';
  var av = document.createElement('div');
  av.className = 'avatar';
  av.textContent = 'MK';
  var bb = document.createElement('div');
  bb.className = 'bubble' + (cls ? ' ' + cls : '');
  bb.innerHTML = txt;
  row.appendChild(av); row.appendChild(bb);
  ca.appendChild(row);
  ca.scrollTop = ca.scrollHeight;
}

function goNode(id) {
  if (id === 'MATCH_GO') { window.location.href = 'isolate.html'; return; }
  var n = nodes[id];
  if (!n) return;
  addMsg(n.text, '');
  var oa = document.getElementById('optArea');
  oa.innerHTML = '';
  var opts = mix(n.options);
  for (var i = 0; i < opts.length; i++) {
    (function(o) {
      var btn = document.createElement('button');
      btn.className = 'opt-btn';
      btn.textContent = o.text;
      btn.onclick = function() {
        addMsg('👤 ' + o.text, '');
        addMsg(o.feedback, o.feedback.indexOf('✅') === 0 ? 'green' : 'red');
        oa.innerHTML = '';
        if (o.next) {
          var cb = document.createElement('button');
          cb.className = 'next-btn';
          cb.textContent = currentLang === 'en' ? 'Continue' : '继续';
          cb.onclick = function() {
            cb.remove();
            if (o.next === 'MATCH_GO') window.location.href = 'isolate.html';
            else goNode(o.next);
          };
          oa.appendChild(cb);
        }
      };
      oa.appendChild(btn);
    })(opts[i]);
  }
}

window.onload = function() {
  addMsg(currentLang === 'en' ? 'Kernel console online. Red square detected.' : '内核控制台上线，检测到红方块。', 'red');
  addMsg(currentLang === 'en' ? 'You are the kernel. Decide.' : '你现在是内核，做裁决。', '');
  goNode('R1');
};

var spare = 42; // 先留着 没删
