const GUESTBOOK_DATA = "data/guestbook.json";

const guestbookList = document.getElementById("guestbook-list");

async function loadGuestbook() {
  try {
    const response = await fetch(GUESTBOOK_DATA);

    if (!response.ok) {
      throw new Error("Could not load guestbook.json");
    }

    const messages = await response.json();

    guestbookList.innerHTML = "";

    if (!Array.isArray(messages) || messages.length === 0) {
      guestbookList.textContent =
        "No messages yet. Be the first to leave a little note!";
      return;
    }

    messages.forEach(entry => {
      const card = document.createElement("article");
      card.className = "guestbook-entry";

      const avatar = document.createElement("img");
      avatar.className = "guestbook-avatar";
      avatar.src = entry.avatar || "";
      avatar.alt = "";
      avatar.loading = "lazy";

      avatar.onerror = () => {
        avatar.remove();
      };

      const content = document.createElement("div");
      content.className = "guestbook-entry-content";

      const header = document.createElement("div");
      header.className = "guestbook-entry-header";

      const username = document.createElement("a");
      username.textContent = entry.username;
      username.href = entry.url || "#";
      username.target = "_blank";
      username.rel = "noopener noreferrer";

      const date = document.createElement("span");
      date.className = "guestbook-date";

      const parsedDate = new Date(entry.date);

      date.textContent = isNaN(parsedDate)
        ? ""
        : parsedDate.toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric"
          });

      const message = document.createElement("p");
      message.className = "guestbook-message";
      message.textContent = entry.message;

      header.appendChild(username);
      header.appendChild(date);

      content.appendChild(header);
      content.appendChild(message);

      card.appendChild(avatar);
      card.appendChild(content);

      guestbookList.appendChild(card);
    });

  } catch (error) {
    console.error(error);

    guestbookList.textContent =
      "The guestbook is temporarily unavailable.";
  }
}

loadGuestbook();
