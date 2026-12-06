"use strict";
import { parseHTML } from "/js/utils/parseHTML.js";
import { photoRenderer } from "/js/renderers/photos.js";
import { galleryRenderer } from '/js/renderers/gallery.js';
import { photoswithusersAPI_auto } from "/js/api/_photoswithusers.js";
import { messageRenderer } from "./renderers/messages.js";

async function main() {
    let galleryPhotos = await loadPhotos();
    let container = document.getElementById ("divGallery");

	container.appendChild (galleryRenderer.asCardGallery (galleryPhotos));
    
    let photoReference = document.querySelectorAll("div.photo-block");

    for (let photo of photoReference) {
        photo.onmouseenter = handleMouseEnter;
        photo.onmouseleave = handleMouseLeave;
    }

//FIN MAIN
}


// Funciones
async function loadPhotos() {
    let photos = await photoswithusersAPI_auto.getAll();
    return photos;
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


