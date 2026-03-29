document.addEventListener("mouseup", function () {
  const selectedText = window.getSelection().toString().trim();

  if (selectedText.length > 0) {
    showPopup(selectedText);
  }
});

function showPopup(text) {
  const popup = document.createElement("div");
  popup.innerText = "Save Highlight?";
  
  popup.style.position = "absolute";
  popup.style.background = "black";
  popup.style.color = "red";
  popup.style.fontSize = "18px";
  popup.style.fontWeight = "bold";
  popup.style.padding = "10px 20px";
  popup.style.borderRadius = "10px";
  popup.style.cursor = "pointer";
  popup.style.zIndex = 9999;


  const selection = window.getSelection();
  const range = selection.getRangeAt(0);
  const rect = range.getBoundingClientRect();

  popup.style.top = `${rect.top + window.scrollY - 30}px`;
  popup.style.left = `${rect.left + window.scrollX}px`;

  popup.onclick = () => {
    chrome.runtime.sendMessage({
      type: "SAVE_HIGHLIGHT",
      text: text
    });
    popup.remove();
  };

  document.body.appendChild(popup);

  setTimeout(() => popup.remove(), 3000);
}