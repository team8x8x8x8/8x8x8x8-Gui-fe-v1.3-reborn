const controls = {
  cursorSelect: document.getElementById('cursorSelect'),
  buttonTheme: document.getElementById('buttonTheme'),
  roundedButtons: document.getElementById('roundedButtons'),
  texturePack: document.getElementById('texturePack'),
  muteToxic: document.getElementById('muteToxic'),
  soundPack: document.getElementById('soundPack'),
};

const launchBtn = document.getElementById('launchBtn');
const summary = document.getElementById('summary');
const statusMessage = document.getElementById('statusMessage');

const toTitle = (value) =>
  value
    .split('-')
    .map((item) => item.charAt(0).toUpperCase() + item.slice(1))
    .join(' ');

function renderSummary() {
  document.body.style.cursor = controls.cursorSelect.value;

  document.body.classList.remove('theme-classic', 'theme-neon', 'theme-flat');
  document.body.classList.add(`theme-${controls.buttonTheme.value}`);

  launchBtn.style.borderRadius = controls.roundedButtons.checked ? '999px' : '8px';

  summary.innerHTML = `
    <li><strong>Cursor:</strong> ${toTitle(controls.cursorSelect.value)}</li>
    <li><strong>Buttons:</strong> ${toTitle(controls.buttonTheme.value)} (${controls.roundedButtons.checked ? 'Rounded' : 'Squared'})</li>
    <li><strong>Textures:</strong> ${toTitle(controls.texturePack.value)}</li>
    <li><strong>Mute Unwanted Sounds:</strong> ${controls.muteToxic.checked ? 'Enabled' : 'Disabled'}</li>
    <li><strong>Custom Sounds:</strong> ${toTitle(controls.soundPack.value)}</li>
  `;
}

Object.values(controls).forEach((control) => {
  control.addEventListener('change', renderSummary);
});

launchBtn.addEventListener('click', () => {
  statusMessage.textContent =
    'Profile saved. Launch sequence prepared for Roblox with your custom textures, controls, and sound preferences.';
});

renderSummary();
