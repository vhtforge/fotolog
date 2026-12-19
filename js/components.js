async function insertComponent(elementId, filePath) {
  const element = document.getElementById(elementId);
  if (!element) return;

  try {
    const response = await fetch(filePath);

    if (!response.ok) {
      throw new Error(`Could not load ${filePath}`);
    }

    element.innerHTML = await response.text();

  } catch (error) {
    console.error(error);
  }
}

async function loadSharedComponents() {
  await insertComponent("site-header", "components/header.html");
  await insertComponent("site-footer", "components/footer.html");

  const currentPage =
    window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll(".main-nav a").forEach(link => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === currentPage
    );
  });
}

loadSharedComponents();
