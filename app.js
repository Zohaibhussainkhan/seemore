
function toggleText() {

  var dots = document.getElementById("dots");
  var moreText = document.getElementById("moreText");
  var btnText = document.getElementById("btnText");

  if (dots.style.display === "none") {
    dots.style.display = "inline";
    btnText.innerHTML = "See More";
    moreText.style.display = "none";
     btnText.style.backgroundColor = "";
  } else {
    dots.style.display = "none";
    btnText.innerHTML = "See Less";
    moreText.style.display = "inline";
    btnText.style.backgroundColor = "grey";

  }

}
