import { items } from "./data.js";
import { requireElement } from "./dom.js";
import { renderCatalog } from "./catalog.js";

const list = requireElement(".catalog__list");
const template = requireElement("#movie-card-template");

renderCatalog(list, items, template);