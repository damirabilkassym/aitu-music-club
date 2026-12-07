// JavaScript and the DOM
const menuButton = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuButton && siteNav) {
  menuButton.addEventListener("click", function () {
    const isOpen = siteNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.textContent = isOpen ? "Close" : "Menu";
  });
}

// instrument field
const departmentSelect = document.querySelector("#department");
const instrumentField = document.querySelector("#instrument-field");
const instrumentInput = document.querySelector("#instrument");

if (departmentSelect && instrumentField && instrumentInput) {
  departmentSelect.addEventListener("change", function () {
    const isPerformer = departmentSelect.value === "instrumentalist";
    instrumentField.hidden = !isPerformer;
    instrumentInput.required = isPerformer;
    instrumentInput.value = "";
    document.querySelector("#instrument-error").textContent = "";
  });
}

// demo application form
const joinForm = document.querySelector("#join-form");
if (joinForm) {
  joinForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.querySelector("#full-name");
    const telegram = document.querySelector("#telegram");
    const group = document.querySelector("#study-group");
    const department = document.querySelector("#department");
    const consent = document.querySelector("#consent");
    const feedback = document.querySelector("#form-message");
    const errors = {
      "name-error": name.value.trim() ? "" : "Please enter your name.",
      "telegram-error": /^@?[A-Za-z0-9_]{4,}$/.test(telegram.value.trim()) ? "" : "Enter a Telegram username (at least 4 characters).",
      "group-error": group.value.trim() ? "" : "Please enter your study group.",
      "department-error": department.value ? "" : "Choose a team to join.",
      "consent-error": consent.checked ? "" : "Please check the box so we can contact you."
    };
    if (department.value === "instrumentalist" && !instrumentInput.value.trim()) {
      errors["instrument-error"] = "Tell us which instrument you play, or if you sing.";
    } else {
      errors["instrument-error"] = "";
    }
    Object.keys(errors).forEach(function (id) {
      document.querySelector("#" + id).textContent = errors[id];
    });
    const hasErrors = Object.values(errors).some(function (message) { return message !== ""; });
    if (hasErrors) {
      feedback.textContent = "Please check the highlighted fields and try again.";
      feedback.classList.add("error-message");
    } else {
      feedback.textContent = "Thanks, " + name.value.trim() + "! This demo form is complete. No information was sent or saved.";
      feedback.classList.remove("error-message");
      joinForm.reset();
      instrumentField.hidden = true;
      instrumentInput.required = false;
    }
  });
}

// member directory
const memberSearch = document.querySelector("#member-search");
if (memberSearch) {
  memberSearch.addEventListener("input", function () {
    const rows = document.querySelectorAll(".member-row");
    const query = memberSearch.value.trim().toLowerCase();
    let visibleCount = 0;
    rows.forEach(function (row) {
      const matches = row.textContent.toLowerCase().includes(query);
      row.hidden = !matches;
      if (matches) visibleCount += 1;
    });
    const feedback = document.querySelector("#search-feedback");
    if (rows.length > 0 && visibleCount === 0 && query) {
      feedback.textContent = "No directory entries match that search yet.";
    } else if (rows.length === 0) {
      feedback.textContent = "The member directory will be searchable once entries are added.";
    } else {
      feedback.textContent = "";
    }
  });
}

// gallery cards
const galleryTiles = document.querySelectorAll("button.photo-card");
const galleryPreview = document.querySelector("#gallery-preview");
if (galleryTiles.length && galleryPreview) {
  const closeButton = document.querySelector(".preview-close");
  const caption = document.querySelector("#preview-caption");
  const previewImage = document.querySelector("#preview-image");
  galleryTiles.forEach(function (tile) {
    tile.addEventListener("click", function () {
      caption.textContent = tile.dataset.caption;
      previewImage.src = tile.dataset.image;
      previewImage.alt = tile.querySelector("img").alt;
      galleryPreview.hidden = false;
      closeButton.focus();
    });
  });
  closeButton.addEventListener("click", function () { galleryPreview.hidden = true; previewImage.src = ""; });
  galleryPreview.addEventListener("click", function (event) {
    if (event.target === galleryPreview) { galleryPreview.hidden = true; previewImage.src = ""; }
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") { galleryPreview.hidden = true; previewImage.src = ""; }
  });
}

// thumbnail is unavailable
document.querySelectorAll(".youtube-thumb").forEach(function (thumbnail) {
  thumbnail.addEventListener("error", function () {
    thumbnail.closest(".video-card").classList.add("preview-unavailable");
    thumbnail.hidden = true;
  });
});
