const articlePattern = /^[A-Z]{2}-\d{4}$/;
const namePattern = /^[a-zA-Zа-яА-ЯёЁ\s-]+$/;
const localImagePattern = /^\.\/images\/[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp|gif|svg)$/i;

function isImageLink(link) {
  if (typeof link !== "string") return false;
  if (localImagePattern.test(link)) return true;
  if (!/^https?:\/\//i.test(link)) return false;

  try {
    const url = new URL(link);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function validateCard(card, index) {
  if (!card || typeof card !== "object" || Array.isArray(card)) {
    throw new Error(`Карточка №${index + 1}: ожидался объект.`);
  }
  const { name, link, article, liked = false } = card;

  if (typeof name !== "string" || name.length < 2 || name.length > 30 || !namePattern.test(name)) {
    throw new Error(`Карточка №${index + 1}: некорректное название.`);
  }
  if (!isImageLink(link)) {
    throw new Error(`Карточка №${index + 1}: некорректная ссылка на изображение.`);
  }
  if (typeof article !== "string" || !articlePattern.test(article)) {
    throw new Error(`Карточка №${index + 1}: артикул должен иметь формат RU-1234.`);
  }
  if (typeof liked !== "boolean") {
    throw new Error(`Карточка №${index + 1}: некорректное значение liked.`);
  }

  return { name, link, article, liked };
}

export function exportCards(cards) {
  const json = JSON.stringify(cards, null, 2);
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const downloadLink = document.createElement("a");

  downloadLink.href = url;
  downloadLink.download = "mesto-cards.json";
  document.body.append(downloadLink);
  downloadLink.click();
  downloadLink.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function importCards(file) {
  let cards;
  try {
    cards = JSON.parse(await file.text());
  } catch {
    throw new Error("Не удалось прочитать JSON-файл.");
  }
  if (!Array.isArray(cards)) {
    throw new Error("JSON-файл должен содержать массив карточек.");
  }

  return cards.map(validateCard);
}
