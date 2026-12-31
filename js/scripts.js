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


// Contact form validation: this demo validates in the browser and does not send data.
function initializeContactValidation() {
  const form = document.getElementById("bakery-contact-form");
  if (!form) return;

  const nameInput = document.getElementById("customer-name");
  const emailInput = document.getElementById("customer-email");
  const dateInput = document.getElementById("pickup-date");
  const detailsInput = document.getElementById("item-details");
  const status = document.getElementById("form-status");

  const errorElements = {
    name: document.getElementById("name-error"),
    email: document.getElementById("email-error"),
    date: document.getElementById("date-error"),
    type: document.getElementById("type-error"),
    details: document.getElementById("details-error")
  };

  function showError(input, errorElement, message) {
    errorElement.textContent = message;
    if (input) {
      input.setAttribute("aria-invalid", message ? "true" : "false");
    }
  }

  function validateName() {
    const valid = nameInput.value.trim().length > 0;
    showError(nameInput, errorElements.name,
      valid ? "" : "Please enter your name so we know how to address you.");
    return valid;
  }

  function validateEmail() {
    const email = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const valid = emailPattern.test(email);
    showError(emailInput, errorElements.email,
      valid ? "" : "Please enter a valid email address, such as name@example.com.");
    return valid;
  }

  function validateDate() {
    const valid = dateInput.value !== "";
    showError(dateInput, errorElements.date,
      valid ? "" : "Please select your preferred pickup date.");
    return valid;
  }

  function validateRequestType() {
    const selected = form.querySelector('input[name="request-type"]:checked');
    errorElements.type.textContent = selected ? "" : "Please choose a pre-order request or a general question.";
    return Boolean(selected);
  }

  function validateDetails() {
    const valid = detailsInput.value.trim().length >= 10;
    showError(detailsInput, errorElements.details,
      valid ? "" : "Please provide at least 10 characters so we can understand your request.");
    return valid;
  }

  nameInput.addEventListener("input", validateName);
  emailInput.addEventListener("input", validateEmail);
  dateInput.addEventListener("change", validateDate);
  detailsInput.addEventListener("input", validateDetails);
  form.querySelectorAll('input[name="request-type"]').forEach((radio) => {
    radio.addEventListener("change", validateRequestType);
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "";

    const checks = [
      validateName(),
      validateEmail(),
      validateDate(),
      validateRequestType(),
      validateDetails()
    ];

    if (checks.every(Boolean)) {
      status.textContent = "Thank you for contacting North Star Bakery! Your inquiry has passed validation. This is a demonstration only; your request has not been sent to the bakery.";
      form.reset();
      Object.values(errorElements).forEach((element) => {
        element.textContent = "";
      });
      [nameInput, emailInput, dateInput, detailsInput].forEach((input) => {
        input.removeAttribute("aria-invalid");
      });
    } else {
      status.textContent = "Please review the highlighted fields and correct the information before continuing.";
      const firstInvalid = form.querySelector('[aria-invalid="true"]') ||
        form.querySelector('input[name="request-type"]');
      if (firstInvalid) firstInvalid.focus();
    }
  });
}

document.addEventListener("DOMContentLoaded", initializeContactValidation);
