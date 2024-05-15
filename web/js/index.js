"use strict";
import { parseHTML } from "/js/utils/parseHTML.js";
import { photoRenderer } from "/js/renderers/photos.js";
import { galleryRenderer } from '/js/renderers/gallery.js';


function main() {
    let container = document.getElementById("gallery");
    let photos = [
        {
        title: "CHIRIVIAS",
        description: "Yo... debo... plantar chirivias...",
        userId: 1,
        url: "https://www.korosenai.es/wp-content/uploads/2023/02/chirivias-stardew-valley.jpg.webp",
        date: "11/09/2021",
        },
        {
        title: "Anis la hormiga",
        description: "Boffff, pongame 3",
        userId: 2,
        url: "https://anislahormiga.es/wp-content/uploads/2023/03/Productos-de-Anis-La-Hormiga-scaled.webp",
        date: "01/01/2021",
        },
        {
        title: "Waifai",
        description: "The wifi is on fire",
        userId: 3,
        url: "https://www.adslzone.net/app/uploads-adslzone.net/2016/06/router-calor.jpg",
        date: "03/02/2019",
        },
        {
        title: "Vamoh a Calmarno",
        description: "Bandera oficial del SIVaC (Sacro Imperio de Vamoh a Calmarno)",
        userId: 4,
        url: "https://i.pinimg.com/originals/c8/23/cb/c823cb3c785e4765a0ea244035389498.jpg",
        date: "26/03/2019",
        },

    ];  // FIN photos
    let gallery = galleryRenderer.asCardGallery(photos);
    container.appendChild(gallery);
    // Botones
    let button = document.getElementById("test-button");
    button.onclick = clickHandler;
    // mouseenter / mouseleave
    let cards = document.querySelectorAll("div.card");
    for (let card of cards) {
        card.onmouseenter = handleMouseEnter;
        card.onmouseleave = handleMouseLeave;
    }

//FIN MAIN
}

document.addEventListener("DOMContentLoaded", main);

// Funciones
function clickHandler(event) {
    let target = event.target;
    let text = target.textContent;
    alert(text);
}

function handleMouseEnter(event) {
    let card = event.target;
    card.style.border = "2px solid blue"
}

function handleMouseLeave(event) {
    let card = event.target;
    card.style.border = "none";
}


//-------------------------------------------
function isEven(x) {
    return x % 2 === 0;
}
let numbers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
let evenNumbers = numbers.filter(isEven);
console.log(evenNumbers); // [2, 4, 6, 8]



