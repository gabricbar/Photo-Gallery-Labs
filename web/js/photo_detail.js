"use strict";
import { photoRenderer } from "/js/renderers/photos.js";


function main() {
    let photoContainer = document.querySelector("#photo-details-column");
    let photo = {
        title: "CHIRIVIAS",
        description: "Yo... debo... plantar chirivias...",
        userId: 1,
        url: "https://www.korosenai.es/wp-content/uploads/2023/02/chirivias-stardew-valley.jpg.webp",
        date: "11/09/2021",
    };
    let photoDetails = photoRenderer.asDetails(photo);
    photoContainer.appendChild(photoDetails);
}
document.addEventListener("DOMContentLoaded", main);