// case.js 新增逃逸案例 简单分支

function caseStep(n) {
  var intro = document.getElementById('caseIntro');
  if (intro && currentLang === 'en') {
    intro.textContent = 'Red square found an old IPC port left open and tries to escape. How do you block it?';
  }

  var fb = document.getElementById('caseFb');
  var opts = document.getElementById('caseOpts');
  if (n === 1) {
    fb.textContent = currentLang === 'en'
      ? 'Good call. Idle ports should be revoked; capability tables should shrink, not stay open.'
      : '好判断。闲置端口要回收，能力表应该收缩而不是留着。';
    fb.style.color = '#00e676';
  } else if (n === 2) {
    fb.textContent = currentLang === 'en'
      ? 'Risky. An unclosed port is still an attack surface even if the sandbox looks tight.'
      : '有点险。没关的端口就算沙箱看起来严，也还是攻击面。';
    fb.style.color = '#ff5c5c';
  } else {
    fb.textContent = currentLang === 'en'
      ? 'Heavy-handed. Reboot works but kills other services. Better to revoke that port first.'
      : '太重了。重启能用但会干掉其他服务，先回收端口更好。';
    fb.style.color = '#ffcc00';
  }
  opts.innerHTML = '';
  var next = document.createElement('button');
  next.className = 'next-btn';
  next.textContent = currentLang === 'en' ? 'Back to audit' : '回到审计终端';
  next.onclick = function() { window.location.href = 'audit.html'; };
  opts.appendChild(next);
}
