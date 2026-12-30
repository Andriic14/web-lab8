import { GENRE_LABELS, TYPE_LABELS } from "./data.js";
import { requireElement } from "./dom.js";
import { formatDate, formatDuration, pluralize, buildDetailsUrl } from "./format.js";

const EPISODES = ["серія", "серії", "серій"];

export function createCard(item, template) {
    const fragment = template.content.cloneNode(true);
    const card = requireElement(".movie-card", fragment);
    const isSeries = item.type === "series";
    const url = buildDetailsUrl(item.id, template.baseURI);

    card.dataset.id = item.id;
    card.dataset.type = item.type;
    card.dataset.genre = item.genre;
    card.dataset.watched = item.watched;
    card.dataset.available = item.isAvailable;

    const titleLink = requireElement("h3 a", card);
    titleLink.textContent = item.title;
    titleLink.href = url;

    const image = requireElement("img", card);
    image.src = item.poster;
    image.srcset = `${item.poster} 300w, ${item.posterLarge} 600w`;
    image.alt = item.posterAlt;
    image.title = item.title;

    requireElement(".movie-card__spec--genre dd", card).textContent = GENRE_LABELS[item.genre];
    requireElement(".movie-card__plot", card).textContent = item.plot;
    requireElement(".movie-card__spec--type dd", card).textContent = TYPE_LABELS[item.type];

    const date = requireElement("time", card);
    date.dateTime = item.premiereDate;
    date.textContent = formatDate(item.premiereDate);

    requireElement(".movie-card__spec--duration dt", card).textContent = isSeries ? "Серій" : "Тривалість";
    const amount = requireElement("data", card);
    amount.value = isSeries ? item.episodes : item.duration;
    amount.textContent = isSeries
        ? pluralize(item.episodes, EPISODES)
        : formatDuration(item.duration);

    requireElement(".movie-card__spec--watched dd", card).textContent = item.watched ? "Так" : "Ні";
    requireElement(".movie-card__spec--availability dd", card).textContent =
        item.isAvailable ? "Доступно" : "Недоступно";

    const description = requireElement(".movie-card__description", card);
    description.id = `description-${item.id}`;
    description.textContent = item.description;
    requireElement('[data-action="toggle-description"]', card)
        .setAttribute("aria-controls", description.id);

    const moreLink = requireElement(".movie-card__more", card);
    moreLink.href = url;
    moreLink.setAttribute("aria-label", `Детальніше про ${item.title}`);

    return fragment;
}