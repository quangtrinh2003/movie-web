export function hoverIn(e) {
  e.target.style.backgroundColor = "white";
  e.target.style.borderColor = "white";
  e.target.style.color = "red";
}

export function hoverOut(e) {
  e.target.style.backgroundColor = "transparent";
  e.target.style.borderColor = "white";
  e.target.style.color = "white";
}
