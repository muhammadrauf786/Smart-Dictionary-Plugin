document.addEventListener('DOMContentLoaded', () => {
  const apiKeyInput = document.getElementById('apiKey');
  const saveBtn = document.getElementById('saveBtn');
  const saveStatus = document.getElementById('saveStatus');

  chrome.storage.local.get(['openaiApiKey'], (result) => {
    if (result.openaiApiKey) apiKeyInput.value = result.openaiApiKey;
  });

  saveBtn.addEventListener('click', () => {
    chrome.storage.local.set({
      openaiApiKey: apiKeyInput.value.trim()
    }, () => {
      saveStatus.style.display = 'block';
      setTimeout(() => saveStatus.style.display = 'none', 2000);
    });
  });
});
