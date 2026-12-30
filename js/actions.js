import { requireElement } from "./dom.js";
import { pluralize } from "./format.js";

const FILMS = ["фільм", "фільми", "фільмів"];

function toggleFavorite(button, list, counter) {
    const isPressed = button.getAttribute("aria-pressed") === "true";
    button.setAttribute("aria-pressed", String(!isPressed));

    const count = list.querySelectorAll('[data-action="favorite"][aria-pressed="true"]').length;
    counter.textContent = `У вибраному ${pluralize(count, FILMS)}`;
}

function toggleDescription(button) {
    const card = button.closest(".movie-card");
    const description = requireElement(".movie-card__description", card);
    const isExpanded = button.getAttribute("aria-expanded") === "true";

    button.setAttribute("aria-expanded", String(!isExpanded));
    button.textContent = isExpanded ? "Показати опис" : "Сховати опис";
    description.hidden = isExpanded;
}

export function handleCardAction(event, list, counter) {
    const button = event.target.closest("button[data-action]");
    if (!button || !list.contains(button)) {
        return;
    }

    if (button.dataset.action === "favorite") {
        toggleFavorite(button, list, counter);
    } else if (button.dataset.action === "toggle-description") {
        toggleDescription(button);
    }
}