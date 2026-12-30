import { GENRE_LABELS, TYPE_LABELS } from "./data.js";
import { formatDate, formatDuration, pluralize } from "./format.js";

const EPISODES = ["серія", "серії", "серій"];

function createElement(tag, text, className) {
    const element = document.createElement(tag);
    if (text !== undefined) element.textContent = text;
    if (className) element.className = className;
    return element;
}

function createPoster(item) {
    const figure = createElement("figure", undefined, "details-top__media");
    const image = createElement("img");
    image.src = item.posterLarge;
    image.alt = item.posterAlt;
    image.width = 600;
    image.height = 900;
    figure.append(image);
    return figure;
}

function createSpecs(item) {
    const section = createElement("section", undefined, "details-top__info");
    section.id = "characteristics";

    const isSeries = item.type === "series";
    const rows = [
        ["Код", item.code],
        ["Тип", TYPE_LABELS[item.type]],
        ["Жанр", GENRE_LABELS[item.genre]],
        ["Прем'єра", formatDate(item.premiereDate)],
        isSeries
            ? ["Серій", pluralize(item.episodes, EPISODES)]
            : ["Тривалість", formatDuration(item.duration)],
        ["Переглянуто", item.watched ? "Так" : "Ні"],
        ["Статус", item.isAvailable ? "Доступно" : "Недоступно"],
    ];

    const list = createElement("dl", undefined, "specs");
    for (const [term, value] of rows) {
        list.append(createElement("dt", term), createElement("dd", value));
    }

    section.append(createElement("h2", "Характеристики"), list);
    return section;
}

function createDescription(item) {
    const section = createElement("section", undefined, "prose");
    section.id = "description";
    section.append(createElement("h2", "Опис"), createElement("p", item.description));
    return section;
}

function createSeasons(seasons) {
    const section = createElement("section");
    section.id = "seasons";

    const table = createElement("table", undefined, "data-table");
    const head = createElement("thead");
    const headRow = createElement("tr");
    for (const title of ["Сезон", "Рік", "Кількість епізодів"]) {
        const cell = createElement("th", title);
        cell.scope = "col";
        headRow.append(cell);
    }
    head.append(headRow);

    const body = createElement("tbody");
    for (const { season, year, episodes } of seasons) {
        const row = createElement("tr");
        const header = createElement("th", `Сезон ${season}`);
        header.scope = "row";
        row.append(header, createElement("td", year), createElement("td", episodes));
        body.append(row);
    }

    table.append(createElement("caption", "Сезони серіалу"), head, body);
    section.append(createElement("h2", "Сезони"), table);
    return section;
}

export function renderDetails(container, item) {
    const nodes = [createElement("h1", item.title), createPoster(item), createSpecs(item), createDescription(item)];
    if (item.seasons.length) {
        nodes.push(createSeasons(item.seasons));
    }
    container.replaceChildren(...nodes);
}

export function renderNotFound(container) {
    const link = createElement("a", "Перейти до каталогу");
    link.href = "index.html";
    const paragraph = createElement("p");
    paragraph.append(link);
    container.replaceChildren(createElement("h1", "Позицію не знайдено"), paragraph);
}