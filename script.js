const svgPad = document.getElementById("svgPad");
const penColor = document.getElementById("penColor");

let drawing = false;
let line = null;

svgPad.addEventListener("mousedown", startDraw);
svgPad.addEventListener("mousemove", drawMove);
svgPad.addEventListener("mouseup", endDraw);
svgPad.addEventListener("mouseleave", endDraw);

function startDraw(e) {
  drawing = true;

  line = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
  line.setAttribute("fill", "none");
  line.setAttribute("stroke", penColor.value);
  line.setAttribute("stroke-width", "2");

  const p = getXY(e);
  line.setAttribute("points", p.x + "," + p.y);

  svgPad.appendChild(line);
}

function drawMove(e) {
  if (!drawing) return;

  const p = getXY(e);
  let pts = line.getAttribute("points");
  line.setAttribute("points", pts + " " + p.x + "," + p.y);
}

function endDraw() {
  drawing = false;
  line = null;
}

function getXY(e) {
  const box = svgPad.getBoundingClientRect();
  return {
    x: e.clientX - box.left,
    y: e.clientY - box.top
  };
}

function wipe() {
  svgPad.innerHTML = "";
}
