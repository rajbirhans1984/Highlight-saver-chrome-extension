const listDiv = document.getElementById("list");

function loadHighlights() {
  chrome.storage.local.get(["highlights"], (result) => {
    const highlights = result.highlights || [];
    listDiv.innerHTML = "";

    highlights.forEach((text, index) => {
      const div = document.createElement("div");
      div.className = "item";

      const p = document.createElement("p");
      p.innerText = text;

      const btn = document.createElement("button");
      btn.innerText = "Delete";

      btn.onclick = () => deleteHighlight(index);

      div.appendChild(p);
      div.appendChild(btn);
      listDiv.appendChild(div);
    });
  });
}

function deleteHighlight(index) {
  chrome.storage.local.get(["highlights"], (result) => {
    const highlights = result.highlights || [];
    highlights.splice(index, 1);

    chrome.storage.local.set({ highlights }, loadHighlights);
  });
}

loadHighlights();