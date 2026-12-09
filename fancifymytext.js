function makeBigger() {
  alert("Hello, world!");
  document.getElementById("textInput").style.fontSize = "24pt";
}

function applyStyle() {
  const textArea = document.getElementById("textInput");
  const fancyRadio = document.getElementById("fancyRadio");

  if (fancyRadio.checked) {
    alert("FancyShmancy selected!");
    textArea.style.fontWeight = "bold";
    textArea.style.color = "blue";
    textArea.style.textDecoration = "underline";
  } else {
    textArea.style.fontWeight = "normal";
    textArea.style.color = "black";
    textArea.style.textDecoration = "none";
  }
}

function mooifyText() {
  const textArea = document.getElementById("textInput");
  let text = textArea.value.toUpperCase();

  let parts = text.split(".");
  for (let i = 0; i < parts.length; i++) {
    let part = parts[i];
    let trimmed = part.trim();
    if (trimmed.length > 0) {
      let words = trimmed.split(" ");
      words[words.length - 1] = words[words.length - 1] + "-Moo";
      let updated = words.join(" ");
      let leading = part.slice(0, part.indexOf(trimmed));
      let trailing = part.slice(part.indexOf(trimmed) + trimmed.length);
      parts[i] = leading + updated + trailing;
    }
  }

  textArea.value = parts.join(".");
}
