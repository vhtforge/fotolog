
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

    photos.sort((a, b) => b.date.localeCompare(a.date));

    // Check whether a specific photo was selected from the archive
    const params = new URLSearchParams(window.location.search);
    const selectedImage = params.get("photo");
    const archiveReturn = document.getElementById("archive-return");

    if (archiveReturn) {
      archiveReturn.hidden = !selectedImage;
    }
    
    if (selectedImage) {
      const selectedIndex = photos.findIndex(
        photo => photo.image === selectedImage
      );

      if (selectedIndex !== -1) {
        currentPhoto = selectedIndex;
      }
    }

    displayPhoto();

  } catch (error) {
    console.error(error);

    dateElement.textContent = "Fotolog";
    captionElement.textContent =
      "Unable to load photographs. Please check the photo catalog.";

    counterElement.textContent = "";
    imageElement.style.display = "none";
    previousButton.disabled = true;
    nextButton.disabled = true;
  }
}

function displayPhoto() {
  const photo = photos[currentPhoto];

  if (!photo) return;

  imageElement.style.display = "block";
  imageElement.src = photo.image;
  imageElement.alt = photo.caption || "Fotolog photograph";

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

  // Keep the browser URL synchronized with the selected photograph
  const url = new URL(window.location.href);
  url.searchParams.set("photo", photo.image);

  window.history.replaceState({}, "", url);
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

loadPhotos();
