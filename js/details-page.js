import { items } from "./data.js";
import { requireElement } from "./dom.js";
import { renderDetails, renderNotFound } from "./details.js";

const container = requireElement("#details-content");
const breadcrumb = requireElement('.breadcrumbs [aria-current="page"]');
const review = requireElement("#review");
const codeField = requireElement('input[name="filmCode"]');

const id = new URLSearchParams(window.location.search).get("id");
const item = items.find((entry) => String(entry.id) === id);
const title = item ? item.title : "Позицію не знайдено";

if (item) {
    renderDetails(container, item);
    codeField.value = item.code;
} else {
    renderNotFound(container);
}

review.hidden = !item;
breadcrumb.textContent = title;
document.title = `${title} – Каталог фільмів`;