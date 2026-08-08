const background = document.querySelector(".background");
const rangeBright = document.getElementById("rangeBright");
const rangeBlur = document.getElementById("rangeBlur");
const rangeGrayscale = document.getElementById("rangeGrayscale");

function updateFilter() {
  background.style.filter = `brightness(${rangeBright.value}%) blur(${rangeBlur.value}px) grayscale(${rangeGrayscale.value}%)`;
}

rangeBright.addEventListener("input", updateFilter);
rangeBlur.addEventListener("input", updateFilter);
rangeGrayscale.addEventListener("input", updateFilter);
