// 4 this is the fourth one
var a = document.querySelector("#main");
var crsr = document.querySelector(".cursor");

a.addEventListener("mousemove", function (hui) {
  crsr.style.right = hui.x + "px";
  crsr.style.bottom = hui.y + "px";
});
