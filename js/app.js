
const PHOTO_DATA = "data/photos.json";

let photos = [];
let currentPhoto = 0;

const dateElement = document.getElementById("photo-date");
const imageElement = document.getElementById("featured-photo");
const captionElement = document.getElementById("photo-caption");
const counterElement = document.getElementById("photo-counter");

const previousButton = document.getElementById("previous-photo");
const nextButton = document.getElementById("next-photo");

async function loadPhotos() {
  try {
    const response = await fetch(PHOTO_DATA);

    if (!response.ok) {
      throw new Error("Could not load photos.json");
    }

    photos = await response.json();

    if (!Array.isArray(photos) || photos.length === 0) {
      throw new Error("No photographs found.");
    }

    // Newest photographs first
    photos.sort((a, b) => b.date.localeCompare(a.date));

    currentPhoto = 0;
    displayPhoto();

  } catch (error) {
    console.error(error);
    dateElement.textContent = "Fotolog";
    captionElement.textContent =
      "Unable to load photographs. Please check the photo catalog.";
    counterElement.textContent = "";
    imageElement.style.display = "none";
  }
}

function displayPhoto() {
  const photo = photos[currentPhoto];

  if (!photo) return;

  imageElement.style.display = "block";
  imageElement.src = photo.image;
  imageElement.alt = photo.caption || "Fotolog photograph";

  // Format date
  const date = new Date(photo.date + "T12:00:00");

  dateElement.textContent = date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  captionElement.textContent = photo.caption || "";

  counterElement.textContent =
    `${currentPhoto + 1} / ${photos.length}`;

  previousButton.disabled = currentPhoto === 0;
  nextButton.disabled = currentPhoto === photos.length - 1;
}

previousButton.addEventListener("click", () => {
  if (currentPhoto > 0) {
    currentPhoto--;
    displayPhoto();
  }
});

nextButton.addEventListener("click", () => {
  if (currentPhoto < photos.length - 1) {
    currentPhoto++;
    displayPhoto();
  }
});

// Start Fotolog
loadPhotos();

