
const FRIENDS_DATA = "data/friends.json";
const FRIENDS_IMAGE_FOLDER = "assets/friends/";
const IMAGE_FORMATS = ["jpg", "jpeg", "png", "webp", "gif"];

const friendsList = document.getElementById("friends-list");

async function loadFriends() {
  try {
    const response = await fetch(FRIENDS_DATA);

    if (!response.ok) {
      throw new Error("Could not load friends.json");
    }

    const friends = await response.json();

    friendsList.innerHTML = "";

    if (!Array.isArray(friends) || friends.length === 0) {
      friendsList.textContent = "No friends in Wonderland yet.";
      return;
    }

    friends.forEach(friend => {
      const card = document.createElement("article");
      card.className = "friend-card";

      const icon = document.createElement("div");
      icon.className = "friend-icon";

      // Keep the emoji as the default fallback
      const fallback = document.createElement("span");
      fallback.textContent = friend.icon || "✧";
      icon.appendChild(fallback);

      // Extract the username without the @ symbol
      const userId = (friend.username || "")
        .replace(/^@/, "")
        .trim();

      // Look for a profile image using the username
      if (/^[a-zA-Z0-9_-]+$/.test(userId)) {
        const image = document.createElement("img");
        let formatIndex = 0;

        image.alt = `${friend.name} profile picture`;
        
        image.onload = () => {
          fallback.style.display = "none";
        };
        
        image.onerror = () => {
          formatIndex++;

          if (formatIndex < IMAGE_FORMATS.length) {
            image.src =
              FRIENDS_IMAGE_FOLDER +
              userId + "." +
              IMAGE_FORMATS[formatIndex];
          } else {
            image.remove();
          }
        };

        image.src =
          FRIENDS_IMAGE_FOLDER +
          userId + "." +
          IMAGE_FORMATS[formatIndex];

        icon.appendChild(image);
      }

      const info = document.createElement("div");
      info.className = "friend-info";

      const name = document.createElement("h3");
      name.textContent = friend.name;

      const username = document.createElement("p");
      username.className = "friend-username";
      username.textContent = friend.username;

      const description = document.createElement("p");
      description.className = "friend-description";
      description.textContent = friend.description;

      info.appendChild(name);
      info.appendChild(username);
      info.appendChild(description);

      card.appendChild(icon);
      card.appendChild(info);

      friendsList.appendChild(card);
    });

  } catch (error) {
    console.error(error);
    friendsList.textContent =
      "Could not find your friends. Try again later.";
  }
}

loadFriends();
