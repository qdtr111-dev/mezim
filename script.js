const textElem = document.querySelector(".text");
const color = prompt("Введите цвет").toLowerCase().trim();

if (color === "red") {
    textElem.innerText = "красный фон"
    document.body.style.backgroundColor = "red";
} else if (color === "yellow") {
    textElem.innerText = "желтый фон"
    document.body.style.backgroundColor = "yellow";
} else if (color === "green") {
    textElem.innerText = "зелёный фон"
    document.body.style.backgroundColor = "green";
} else if (color === "purple") {
    textElem.innerText = "фиолетовый фон"
    document.body.style.backgroundColor = "purple";
} else if (color === "black") {
    textElem.innerText = "черный фон"
    document.body.style.backgroundColor = "black";
} else if (color === "orange") {
    textElem.innerText = "оранжевый фон"
    document.body.style.backgroundColor = "orange";
} else{
    alert ("Некорректный цвет")
}