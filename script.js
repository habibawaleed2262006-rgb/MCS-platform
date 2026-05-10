// ── Particles ──
const container = document.getElementById('particles');
for (let i = 0; i < 28; i++) {
  const p = document.createElement('div');
  p.className = 'particle';
  p.style.cssText = `
    left:${Math.random()*100}%;
    width:${Math.random()*3+1}px;
    height:${Math.random()*3+1}px;
    animation-duration:${Math.random()*12+8}s;
    animation-delay:${Math.random()*10}s;
    opacity:${Math.random()*.5+.1};
  `;
  container.appendChild(p);
}

// ── Chips ──
document.querySelectorAll('.chip').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
  });
});

// ── Form submit ──
document.getElementById('opinionForm').addEventListener('submit', function(e) {
  e.preventDefault();
  let valid = true;

  const name  = document.getElementById('fullName');
  const code  = document.getElementById('uniCode');
  const email = document.getElementById('email');
  const msg   = document.getElementById('message');

  const showErr = (id, el) => { document.getElementById(id).style.display='block'; el.classList.add('invalid'); };
  const hideErr = (id, el) => { document.getElementById(id).style.display='none'; el.classList.remove('invalid'); };

  if (!name.value.trim())  { showErr('nameErr', name);  valid = false; } else hideErr('nameErr', name);
  if (!code.value.trim())  { showErr('codeErr', code);  valid = false; } else hideErr('codeErr', code);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) { showErr('emailErr', email); valid = false; } else hideErr('emailErr', email);
  if (!msg.value.trim())   { showErr('msgErr', msg);    valid = false; } else hideErr('msgErr', msg);

  if (valid) {
    document.getElementById('successOverlay').classList.add('show');
    this.reset();
    document.querySelectorAll('.chip').forEach((c,i) => c.classList.toggle('active', i===0));
    document.getElementById('s3').checked = true;
  }
});

function closeSuccess() {
  document.getElementById('successOverlay').classList.remove('show');
}

// ── Footer year ──
document.getElementById('footerYear').textContent = new Date().getFullYear();