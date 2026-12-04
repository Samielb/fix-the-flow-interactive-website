// Haal de header, menuknop en navigatie op
var deHeader = document.querySelector("header");
var deButton = deHeader.querySelector(".hamburger");
var deNav = deHeader.querySelector("nav");

// Maak de menuknop zichtbaar en stel de initiële toegankelijkheidsattributen in
deButton.hidden = false;
deButton.setAttribute("aria-controls", "hoofdmenu");
deButton.setAttribute("aria-expanded", "false");
deButton.setAttribute("aria-label", "Menu openen");

// Markeer de navigatie als interactief voor JavaScript
deNav.classList.add("menu-interactief");

// Wissel de menustatus wanneer op de knop wordt geklikt
deButton.addEventListener("click", toggleMenu);

// Sluit het menu wanneer op een link in de navigatie wordt geklikt
deNav.addEventListener("click", function (event) {
  if (event.target.closest("a")) {
    setMenuOpen(false, false);
  }
});

// Keer de huidige open/dicht-status van het menu om
function toggleMenu() {
  var isOpen = !deNav.classList.contains("is-open");
  setMenuOpen(isOpen);
}

// Werk classes, ARIA-attributen, icoon en toetsenbordfocus bij
function setMenuOpen(isOpen, returnFocus) {
  deNav.classList.toggle("is-open", isOpen);
  document.documentElement.classList.toggle("menu-open", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
  deButton.setAttribute("aria-expanded", String(isOpen));
  deButton.setAttribute("aria-label", isOpen ? "Menu sluiten" : "Menu openen");
  deButton.textContent = isOpen ? "×" : "☰";

  if (isOpen) {
    deNav.querySelector("a").focus();
  } else if (returnFocus !== false) {
    deButton.focus();
  }
}

// Schakel tussen lightmode en darkmode
var themeToggle = document.querySelector("#theme-toggle");
themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("darkmode");
});
