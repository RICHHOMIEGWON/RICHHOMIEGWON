const toggleBtn = document.getElementById('toggleBtn');
const statusEl = document.getElementById('status');
const scanBtn = document.getElementById('scanBtn');
const testBtn = document.getElementById('testBtn');

async function render() {
  const { enabled = true, lastStatus = '대기 중...' } = await chrome.storage.local.get([
    'enabled',
    'lastStatus'
  ]);
  toggleBtn.textContent = enabled ? 'ON' : 'OFF';
  toggleBtn.style.background = enabled ? '#16a34a' : '#64748b';
  statusEl.textContent = lastStatus;
}

toggleBtn.addEventListener('click', async () => {
  const { enabled = true } = await chrome.storage.local.get(['enabled']);
  await chrome.storage.local.set({ enabled: !enabled });
  await render();
});

scanBtn.addEventListener('click', () => {
  statusEl.textContent = '즉시 확인 요청 중...';
  chrome.runtime.sendMessage({ type: 'SCAN_NOW' }, () => render());
});

testBtn.addEventListener('click', () => {
  chrome.runtime.sendMessage({ type: 'TEST_ALERT' });
});

chrome.storage.onChanged.addListener(() => render());
render();
