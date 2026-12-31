// North Star Bakery: product favourites feature for Touchstone 4.
"use strict";

// An array of product objects stores the categories shown on the Products page.
const productCatalog = [
  { id: "breads", name: "Breads" },
  { id: "pastries", name: "Pastries" },
  { id: "cakes", name: "Cakes" }
];

const STORAGE_KEY = "northStarBakeryFavorites";
let favoriteIds = [];

function loadFavorites() {
  try {
    const savedValue = localStorage.getItem(STORAGE_KEY);
    const parsedValue = savedValue ? JSON.parse(savedValue) : [];
    if (Array.isArray(parsedValue)) {
      favoriteIds = parsedValue.filter((id) =>
        productCatalog.some((product) => product.id === id)
      );
    }
  } catch (error) {
    favoriteIds = [];
  }
}

function saveFavorites() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds));
}

function renderFavorites() {
  const favoritesList = document.getElementById("favorites-list");
  const favoritesStatus = document.getElementById("favorites-status");
  const clearButton = document.getElementById("clear-favorites");

  if (!favoritesList || !favoritesStatus || !clearButton) return;

  favoritesList.replaceChildren();

  const savedProducts = productCatalog.filter((product) =>
    favoriteIds.includes(product.id)
  );

  savedProducts.forEach((product) => {
    const listItem = document.createElement("li");
    const name = document.createElement("span");
    name.textContent = product.name + " ";

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.setAttribute("aria-label", "Remove " + product.name + " from favourites");
    removeButton.addEventListener("click", () => {
      favoriteIds = favoriteIds.filter((id) => id !== product.id);
      saveFavorites();
      renderFavorites();
      updateFavoriteButtons();
    });

    listItem.append(name, removeButton);
    favoritesList.appendChild(listItem);
  });

  favoritesStatus.textContent = savedProducts.length
    ? savedProducts.length + " favourite categor" +
      (savedProducts.length === 1 ? "y saved." : "ies saved.")
    : "You have not saved any favourites yet.";

  clearButton.hidden = savedProducts.length === 0;
}

function updateFavoriteButtons() {
  document.querySelectorAll(".favorite-button").forEach((button) => {
    const isSaved = favoriteIds.includes(button.dataset.productId);
    button.setAttribute("aria-pressed", String(isSaved));
    button.textContent = isSaved ? "♥ Remove from Favourites" : "♡ Add to Favourites";
  });
}

function initializeFavorites() {
  loadFavorites();

  document.querySelectorAll(".favorite-button").forEach((button) => {
    button.addEventListener("click", () => {
      const productId = button.dataset.productId;

      if (favoriteIds.includes(productId)) {
        favoriteIds = favoriteIds.filter((id) => id !== productId);
      } else {
        favoriteIds.push(productId);
      }

      saveFavorites();
      renderFavorites();
      updateFavoriteButtons();
    });
  });

  const clearButton = document.getElementById("clear-favorites");
  if (clearButton) {
    clearButton.addEventListener("click", () => {
      favoriteIds = [];
      saveFavorites();
      renderFavorites();
      updateFavoriteButtons();
    });
  }

  renderFavorites();
  updateFavoriteButtons();
}

document.addEventListener("DOMContentLoaded", initializeFavorites);
