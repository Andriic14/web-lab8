import { createCard } from "./card.js";

export function createEmptyState(message) {
    const item = document.createElement("li");
    item.className = "catalog__empty";
    item.textContent = message;
    return item;
}

export function renderCatalog(list, items, template) {
    const nodes = items.length
        ? items.map((item) => createCard(item, template))
        : [createEmptyState("У каталозі поки що немає позицій.")];

    list.replaceChildren(...nodes);
    return items.length;
}