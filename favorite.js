const storageKey = "north-star-bakery-favorites";
const favoriteButtons = [...document.querySelectorAll(".favorite-button")];
const favoritesList = document.getElementById("favorites-list");
const emptyMessage = document.getElementById("favorites-empty");

function loadFavorites() {
  const saved = localStorage.getItem(storageKey);
  if (saved === null) {
    return [];
  }

  try {
    const products = JSON.parse(saved);
    return Array.isArray(products) ? products : [];
  } catch {
    return [];
  }
}

const favorites = loadFavorites();

function renderFavorites() {
  favoritesList.replaceChildren();
  emptyMessage.hidden = favorites.length > 0;

  for (const product of favorites) {
    const item = document.createElement("li");
    item.textContent = product;
    favoritesList.appendChild(item);
  }

  for (const button of favoriteButtons) {
    const isSaved = favorites.includes(button.dataset.product);
    button.setAttribute("aria-pressed", String(isSaved));
    button.textContent = isSaved ? "Remove from Favorites" : "Save to Favorites";
  }
}

function toggleFavorite(product) {
  const index = favorites.indexOf(product);

  if (index === -1) {
    favorites.push(product);
  } else {
    favorites.splice(index, 1);
  }

  localStorage.setItem(storageKey, JSON.stringify(favorites));
  renderFavorites();
}

for (const button of favoriteButtons) {
  button.addEventListener("click", () => {
    toggleFavorite(button.dataset.product);
  });
}

renderFavorites();
