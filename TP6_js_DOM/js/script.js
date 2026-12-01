const title = document.getElementById("titre");

title.textContent = "Surf Horizon, prenez la vague";

const presentation = document.getElementById("presentation");
presentation.style = "color : red;"

console.log(presentation.nextElementSibling)
presentation.nextElementSibling.classList.add("highlight")