// isolate.js 连线

var pickId = null;
var doneMap = {};

function mix(a) {
  var b = a.slice();
  for (var i = b.length - 1; i > 0; i--) {
    var r = Math.floor(Math.random() * (i + 1));
    var t = b[i]; b[i] = b[r]; b[r] = t;
  }
  return b;
}

function draw() {
  var lc = document.getElementById('colL');
  var rc = document.getElementById('colR');
  lc.innerHTML = ''; rc.innerHTML = '';
  var L = mix(matchData.left);
  var R = mix(matchData.right);
  for (var i = 0; i < L.length; i++) {
    (function(it) {
      var d = document.createElement('div');
      d.className = 'match-item';
      d.textContent = it.label;
      d.dataset.id = it.id;
      d.onclick = function() { clickL(it.id, d); };
      lc.appendChild(d);
    })(L[i]);
  }
  for (var j = 0; j < R.length; j++) {
    (function(it) {
      var d = document.createElement('div');
      d.className = 'match-item';
      d.textContent = it.label;
      d.dataset.id = it.id;
      d.onclick = function() { clickR(it.id, d); };
      rc.appendChild(d);
    })(R[j]);
  }
}

function clickL(id, el) {
  if (el.classList.contains('matched')) return;
  var all = document.querySelectorAll('#colL .match-item');
  for (var i = 0; i < all.length; i++) all[i].classList.remove('selected');
  el.classList.add('selected');
  pickId = id;
  document.getElementById('matchFb').textContent = currentLang === 'en' ? 'Selected, now pick right.' : '已选中，再点右边。';
}

function clickR(id, el) {
  if (el.classList.contains('matched')) return;
  if (!pickId) {
    document.getElementById('matchFb').textContent = currentLang === 'en' ? 'Pick left first.' : '先点左边。';
    return;
  }
  var cur = null;
  for (var i = 0; i < matchData.left.length; i++) {
    if (matchData.left[i].id === pickId) { cur = matchData.left[i]; break; }
  }
  if (!cur) return;
  if (cur.matchId === id) {
    var le = document.querySelector('#colL .match-item[data-id="' + pickId + '"]');
    if (le) { le.classList.remove('selected'); le.classList.add('matched'); }
    el.classList.add('matched');
    doneMap[pickId] = id;
    document.getElementById('matchFb').textContent = (currentLang === 'en' ? 'Correct: ' : '正确：') + cur.label + ' -> ' + el.textContent;
    pickId = null;
    var cnt = 0;
    for (var k in doneMap) if (doneMap.hasOwnProperty(k)) cnt++;
    if (cnt === 4) {
      document.getElementById('matchFb').textContent = currentLang === 'en' ? 'All matched, entering audit terminal...' : '全部连对，进入审计终端...';
      setTimeout(function() { window.location.href = 'audit.html'; }, 1000);
    }
  } else {
    document.getElementById('matchFb').textContent = currentLang === 'en' ? 'Wrong, try again.' : '不对，再试。';
    pickId = null;
    var all = document.querySelectorAll('#colL .match-item');
    for (var k = 0; k < all.length; k++) all[k].classList.remove('selected');
  }
}

window.onload = draw;
