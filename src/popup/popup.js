const startButton = document.querySelector('#start');
const stopButton = document.querySelector('#stop');
let tabId;
async function update(command) {
  try {
    const state = await chrome.tabs.sendMessage(tabId, command);
    document.querySelector('#status').textContent = state.message;
    startButton.disabled = state.enabled;
    stopButton.disabled = !state.enabled;
  } catch {
    document.querySelector('#status').textContent = 'Abre PokeSoccer o recarga la pestaña del juego.';
    startButton.disabled = stopButton.disabled = true;
  }
}
startButton.onclick = () => update('start');
stopButton.onclick = () => update('stop');
chrome.tabs.query({active: true, currentWindow: true}).then(([tab]) => {
  tabId = tab.id;
  update('status');
  setInterval(() => update('status'), 500);
});
