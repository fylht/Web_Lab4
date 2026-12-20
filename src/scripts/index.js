import { initialCards } from "./cards.js";
import { createCardElement, deleteCard } from "./components/card.js";
import {
  openModalWindow,
  closeModalWindow,
  setCloseModalWindowEventListeners,
} from "./components/modal.js";
import { enableValidation, clearValidation } from "./components/validation.js";
import { exportCards, importCards } from "./components/dataExport.js";

const validationSettings = {
  formSelector: ".popup__form:not(.popup__form_confirm)",
  inputSelector: ".popup__input",
  submitButtonSelector: ".popup__button",
  inactiveButtonClass: "popup__button_disabled",
  inputErrorClass: "popup__input_type_error",
  errorClass: "popup__error_visible",
};

const profile = document.querySelector(".profile");
const profileTitle = profile.querySelector(".profile__title");
const profileDescription = profile.querySelector(".profile__description");
const profileAvatar = profile.querySelector(".profile__image");
const editButton = profile.querySelector(".profile__edit-button");
const addButton = profile.querySelector(".profile__add-button");
const places = document.querySelector(".places__list");
const message = document.querySelector(".page__message");
const exportButton = document.querySelector("#export-cards");
const importButton = document.querySelector("#import-cards");
const importInput = document.querySelector("#import-file");
const imagePopup = document.querySelector(".popup_type_image");
const imageElement = imagePopup.querySelector(".popup__image");
const imageCaption = imagePopup.querySelector(".popup__caption");
const profileForm = document.forms["edit-profile"];
const avatarForm = document.forms["edit-avatar"];
const placeForm = document.forms["new-place"];
const removalForm = document.forms["remove-card"];
const profilePopup = profileForm.closest(".popup");
const avatarPopup = avatarForm.closest(".popup");
const placePopup = placeForm.closest(".popup");
const removalPopup = removalForm.closest(".popup");

const cardHandlers = { openPreview, openConfirm };
let cards = initialCards.map((card) => ({ ...card }));
let selectedCard;

function buildCard(data) {
  return createCardElement(data, cardHandlers);
}

function renderCards() {
  const fragment = document.createDocumentFragment();
  cards.forEach((card) => fragment.append(buildCard(card)));
  places.replaceChildren(fragment);
}

function openPreview(link, name) {
  imageElement.src = link;
  imageElement.alt = name;
  imageCaption.textContent = name;
  openModalWindow(imagePopup);
}

function resetForm(formElement) {
  formElement.reset();
  clearValidation(formElement, validationSettings);
}

function openProfileForm() {
  profileForm.elements["user-name"].value = profileTitle.textContent;
  profileForm.elements["user-description"].value = profileDescription.textContent;
  clearValidation(profileForm, validationSettings);
  openModalWindow(profilePopup);
}

function openAvatarForm() {
  resetForm(avatarForm);
  openModalWindow(avatarPopup);
}

function openPlaceForm() {
  resetForm(placeForm);
  openModalWindow(placePopup);
}

function openConfirm(data, card) {
  selectedCard = { data, card };
  openModalWindow(removalPopup);
}

function saveProfile(event) {
  event.preventDefault();
  if (!profileForm.checkValidity()) return;

  profileTitle.textContent = profileForm.elements["user-name"].value;
  profileDescription.textContent = profileForm.elements["user-description"].value;
  closeModalWindow(profilePopup);
}

function saveAvatar(event) {
  event.preventDefault();
  if (!avatarForm.checkValidity()) return;

  const link = avatarForm.elements["user-avatar"].value;
  profileAvatar.style.backgroundImage = `url(${JSON.stringify(link)}), url("./images/avatar.svg")`;
  resetForm(avatarForm);
  closeModalWindow(avatarPopup);
}

function savePlace(event) {
  event.preventDefault();
  if (!placeForm.checkValidity()) return;

  const data = {
    name: placeForm.elements["place-name"].value,
    link: placeForm.elements["place-link"].value,
    article: placeForm.elements["place-article"].value,
    liked: false,
  };
  cards.unshift(data);
  places.prepend(buildCard(data));
  resetForm(placeForm);
  closeModalWindow(placePopup);
}

function deleteSelectedCard(event) {
  event.preventDefault();
  if (!selectedCard) return;

  const { data, card } = selectedCard;
  cards = cards.filter((item) => item !== data);
  deleteCard(card);
  selectedCard = null;
  closeModalWindow(removalPopup);
}

async function handleImport(event) {
  const file = event.target.files[0];
  if (!file) return;

  try {
    const importedCards = await importCards(file);
    if (!window.confirm("Заменить текущие карточки данными из JSON-файла?")) return;

    cards = importedCards;
    renderCards();
    message.textContent = `Импортировано карточек: ${cards.length}.`;
  } catch (error) {
    message.textContent = `Ошибка импорта: ${error.message}`;
  } finally {
    importInput.value = "";
  }
}

profileForm.addEventListener("submit", saveProfile);
avatarForm.addEventListener("submit", saveAvatar);
placeForm.addEventListener("submit", savePlace);
removalForm.addEventListener("submit", deleteSelectedCard);
editButton.addEventListener("click", openProfileForm);
addButton.addEventListener("click", openPlaceForm);
profileAvatar.addEventListener("click", openAvatarForm);
exportButton.addEventListener("click", () => {
  exportCards(cards);
  message.textContent = `Экспортировано карточек: ${cards.length}.`;
});
importButton.addEventListener("click", () => importInput.click());
importInput.addEventListener("change", handleImport);
document.querySelectorAll(".popup").forEach(setCloseModalWindowEventListeners);

profileAvatar.style.backgroundImage = 'url("./images/avatar.svg")';
enableValidation(validationSettings);
renderCards();
