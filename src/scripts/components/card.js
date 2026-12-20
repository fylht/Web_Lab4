const template = document.querySelector("#card-template").content.querySelector(".card");
const placeholder = "./images/placeholder.svg";

function showLikes(data, button, counter) {
  button.classList.toggle("card__like-button_is-active", data.liked);
  button.setAttribute("aria-pressed", String(data.liked));
  counter.textContent = data.liked ? 1 : 0;
}

function handleLikeClick(data, button, counter) {
  data.liked = !data.liked;
  showLikes(data, button, counter);
}

export function deleteCard(card) {
  card.remove();
}

export function createCardElement(data, handlers) {
  const card = template.cloneNode(true);
  const image = card.querySelector(".card__image");
  const likeButton = card.querySelector(".card__like-button");
  const counter = card.querySelector(".card__like-count");
  const deleteButton = card.querySelector(".card__control-button_type_delete");

  image.addEventListener("error", () => {
    image.src = placeholder;
  }, { once: true });
  image.src = data.link;
  image.alt = data.name;
  card.querySelector(".card__title").textContent = data.name;
  card.querySelector(".card__article").textContent = data.article;

  image.addEventListener("click", () => handlers.openPreview(image.src, data.name));
  deleteButton.addEventListener("click", () => handlers.openConfirm(data, card));
  likeButton.addEventListener("click", () => handleLikeClick(data, likeButton, counter));
  showLikes(data, likeButton, counter);

  return card;
}
