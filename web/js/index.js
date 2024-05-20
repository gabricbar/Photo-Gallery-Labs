"use strict";
import { parseHTML } from "/js/utils/parseHTML.js";
import { photoRenderer } from "/js/renderers/photos.js";
import { galleryRenderer } from '/js/renderers/gallery.js';


function main() {
    loadAllPhotos();

//FIN MAIN
}

document.addEventListener("DOMContentLoaded", main);

// Funciones
async function loadAllPhotos() {
    let galleryContainer = document.querySelector("div.container");
    try {
        let photos = await photosAPI_auto.getAll();
        let cardGallery = galleryRenderer.asCardGallery(photos);
        galleryContainer.appendChild(cardGallery);
    } catch (err) {
        messageRenderer.showErrorMessage("Error while loading photos",
        err);
    }
}
document.addEventListener("DOMContentLoaded", main);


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



