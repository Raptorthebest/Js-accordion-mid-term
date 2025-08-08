let toggles = document.getElementsByClassName("toggle");
let contentDiv =  document.getElementsByClassName("content");
let icons = document.getElementsByClassName("icon");

for (let i = 0; i < toggles.length; i++) {
  toggles[i].addEventListener("click", function() {
    // Toggle accordion
    if (contentDiv[i].style.height && contentDiv[i].style.height !== "0px") {
      contentDiv[i].style.height = "0px";
    } else {
      contentDiv[i].style.height = contentDiv[i].scrollHeight + "px";
    }
  });
}