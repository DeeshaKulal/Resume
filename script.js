console.log("JS Loaded"); // check if JS is working

document.querySelectorAll("section").forEach(sec => {
  sec.addEventListener("mouseover", () => {
    sec.style.backgroundColor = "#f7faff";
  });
  sec.addEventListener("mouseout", () => {
    sec.style.backgroundColor = "white";
  });
});
