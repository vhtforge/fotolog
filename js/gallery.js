
const CATALOG_URL = "data/photos.json";

let allPhotos = [];
let selectedYear = "all";

const yearNavigation = document.getElementById("year-navigation");
const selectedYearTitle = document.getElementById("selected-year");
const photoTotal = document.getElementById("photo-total");
const photoGallery = document.getElementById("photo-gallery");

async function loadArchive() {
  try {
    const response = await fetch(CATALOG_URL);

    if (!response.ok) {
      throw new Error("Unable to load photo catalog.");
    }

    allPhotos = await response.json();

    allPhotos.sort((a, b) => b.date.localeCompare(a.date));

    createYearNavigation();
    displayGallery();

  } catch (error) {
    console.error(error);
    yearNavigation.textContent = "Archive unavailable.";
    photoGallery.textContent = "Could not load photographs.";
  }
}

function createYearNavigation() {
  const years = [...new Set(
    allPhotos.map(photo => photo.date.substring(0, 4))
  )].sort((a, b) => b.localeCompare(a));

  yearNavigation.innerHTML = "";

  const allButton = document.createElement("button");
  allButton.textContent = "ALL YEARS";
  allButton.className = selectedYear === "all" ? "active" : "";
  allButton.addEventListener("click", () => selectYear("all"));

  yearNavigation.appendChild(allButton);

  years.forEach(year => {
    const button = document.createElement("button");

    button.textContent = year;
    button.className = selectedYear === year ? "active" : "";

    button.addEventListener("click", () => selectYear(year));

    yearNavigation.appendChild(button);
  });
}

function selectYear(year) {
  selectedYear = year;
  createYearNavigation();
  displayGallery();
}

function displayGallery() {
  const filteredPhotos = selectedYear === "all"
    ? allPhotos
    : allPhotos.filter(photo => photo.date.startsWith(selectedYear));

  selectedYearTitle.textContent =
    selectedYear === "all" ? "All photographs" : selectedYear;

  photoTotal.textContent =
    `${filteredPhotos.length} photograph(s)`;

  photoGallery.innerHTML = "";

  if (filteredPhotos.length === 0) {
    photoGallery.textContent = "No photographs in this archive yet.";
    return;
  }

  filteredPhotos.forEach((photo, index) => {
    const card = document.createElement("a");

    card.className = "archive-card";
    card.href = `index.html?photo=${encodeURIComponent(photo.image)}`;

    const image = document.createElement("img");
    image.src = photo.image;
    image.alt = photo.caption || "Fotolog photograph";
    image.loading = "lazy";

    const date = document.createElement("p");
    date.textContent = photo.date;

    const caption = document.createElement("p");
    caption.textContent = photo.caption || "";

    card.appendChild(image);
    card.appendChild(date);
    card.appendChild(caption);

    photoGallery.appendChild(card);
  });
}

loadArchive();
