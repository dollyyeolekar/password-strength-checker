const pwdInput = document.getElementById('pwd');
const toggleBtn = document.getElementById('toggleBtn');
const dialFill = document.getElementById('dialFill');
const dialLabel = document.getElementById('dialLabel');
const readout = document.getElementById('readout');
const cta = document.getElementById('brief');

const checks = {
  len:     v => v.length >= 8,
  upper:   v => /[A-Z]/.test(v),
  lower:   v => /[a-z]/.test(v),
  num:     v => /[0-9]/.test(v),
  special: v => /[^A-Za-z0-9]/.test(v)
};

const levels = [
  { label: 'Enter a password', color: '#8891a3', tip: 'Keep typing to check' },
  { label: 'Very Weak',        color: '#e05a4e', tip: 'Too easy to guess — add length and a number' },
  { label: 'Weak',              color: '#e0913c', tip: 'Better, but add a symbol or capital letter' },
  { label: 'Medium',            color: '#e0c53c', tip: 'Okay for low-stakes accounts — push further for important ones' },
  { label: 'Strong',            color: '#7fc26f', tip: 'Solid — this holds up against most guessing attempts' },
  { label: 'Very Strong',       color: '#4caf50', tip: 'Excellent — long, varied, and hard to predict' }
];

function evaluate() {
  const v = pwdInput.value;
  let score = 0;

  for (const key in checks) {
    const passed = v.length > 0 && checks[key](v);
    document.getElementById('c-' + key).classList.toggle('pass', passed);
    if (passed) score++;
  }

  const level = levels[v.length === 0 ? 0 : score];
  const pct = v.length === 0 ? 0 : (score / 5) * 100;

  dialFill.style.width = pct + '%';
  dialFill.style.background = v.length === 0 ? '#8891a3' : level.color;
  dialLabel.textContent = level.label;
  dialLabel.style.color = v.length === 0 ? '#8891a3' : level.color;
  readout.textContent = score + '/5';

  cta.textContent = level.tip;
  cta.setAttribute('data-empty', v.length === 0 ? 'true' : 'false');
}

pwdInput.addEventListener('input', evaluate);

toggleBtn.addEventListener('click', () => {
  const showing = pwdInput.type === 'text';
  pwdInput.type = showing ? 'password' : 'text';
  toggleBtn.textContent = showing ? 'Show' : 'Hide';
});

evaluate();