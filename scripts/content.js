let currentTooltip = null;

function removeTooltip() {
  if (currentTooltip) {
    currentTooltip.remove();
    currentTooltip = null;
  }
}

function showTooltip(x, y, text) {
  removeTooltip();

  const tooltip = document.createElement('div');
  tooltip.id = 'smart-dictionary-tooltip';
  tooltip.style.position = 'absolute';
  tooltip.style.left = `${x}px`;
  tooltip.style.top = `${y - 40}px`;
  tooltip.style.backgroundColor = '#2c3e50';
  tooltip.style.color = '#ecf0f1';
  tooltip.style.padding = '8px 12px';
  tooltip.style.borderRadius = '6px';
  tooltip.style.fontSize = '14px';
  tooltip.style.fontFamily = 'sans-serif';
  tooltip.style.boxShadow = '0 4px 6px rgba(0,0,0,0.3)';
  tooltip.style.zIndex = '2147483647'; 
  tooltip.style.maxWidth = '300px';
  tooltip.style.pointerEvents = 'none'; 
  
  tooltip.innerText = text;
  
  document.body.appendChild(tooltip);
  currentTooltip = tooltip;
}

document.addEventListener('dblclick', (e) => {
  const selection = window.getSelection();
  const word = selection.toString().trim();
  
  if (!word || word.includes(' ') || word.length < 2) return;
  
  const anchorNode = selection.anchorNode;
  if (!anchorNode) return;
  
  let sentence = "";
  if (anchorNode.nodeType === 3) {
    sentence = anchorNode.textContent.trim();
  } else {
    sentence = anchorNode.innerText?.trim() || "";
  }
  
  showTooltip(e.pageX, e.pageY, "Loading...");

  chrome.runtime.sendMessage({
    action: 'defineWord',
    word: word,
    sentence: sentence
  }, (response) => {
    if (response && response.definition) {
      showTooltip(e.pageX, e.pageY, response.definition);
    } else {
      showTooltip(e.pageX, e.pageY, "Error: " + (response?.error || "Unknown"));
    }
  });
});

document.addEventListener('click', (e) => {
  removeTooltip();
});
