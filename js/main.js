import { items } from "./data.js";
import { requireElement } from "./dom.js";
import { renderCatalog } from "./catalog.js";
import { handleCardAction } from "./actions.js";

const list = requireElement(".catalog__list");
const template = requireElement("#movie-card-template");
const counter = requireElement(".favorites-counter");

list.addEventListener("click", (event) => handleCardAction(event, list, counter));

renderCatalog(list, items, template);