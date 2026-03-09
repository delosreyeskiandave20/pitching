
document.getElementById("alertBtn").addEventListener("click", function () {
  alert("AHA! BADING SPOTTED!");
});


document.getElementById("showInputBtn").addEventListener("click", function () {
  var inputValue = document.getElementById("textInput").value;
  var output = document.getElementById("inputOutput");

  if (inputValue === "") {
    output.textContent = "TYPE SA DAAN GA DALI MN KA";
  } else {
    output.textContent = "You typed: \"" + inputValue + "\"";
  }
});

// ============================================================
// C. Hover-color Paragraph
// ============================================================
var hoverParagraph = document.getElementById("hoverParagraph");

hoverParagraph.addEventListener("mouseover", function () {
  this.classList.add("hovered");
});

hoverParagraph.addEventListener("mouseout", function () {
  this.classList.remove("hovered");
});s