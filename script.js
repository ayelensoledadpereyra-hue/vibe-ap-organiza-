"use strict";
const controls = document.querySelector("#controls");
const search = document.querySelector("#search");
const buttons = [...document.querySelectorAll("[data-filter]")];
const products = [...document.querySelectorAll(".product")];
const count = document.querySelector("#count");
const empty = document.querySelector("#empty");
let category = "todos";

function normalize(text) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

function filterProducts() {
  const query = normalize(search.value);
  let visible = 0;
  for (const product of products) {
    const matchesCategory = category === "todos" || product.dataset.category === category;
    const matchesSearch = normalize(product.textContent).includes(query);
    product.hidden = !(matchesCategory && matchesSearch);
    if (!product.hidden) visible++;
  }
  count.textContent = visible === 1 ? "1 producto encontrado" : visible + " productos encontrados";
  empty.hidden = visible !== 0;
}

search.addEventListener("input", filterProducts);
for (const button of buttons) {
  button.addEventListener("click", () => {
    category = button.dataset.filter;
    for (const item of buttons) {
      item.setAttribute("aria-pressed", String(item === button));
    }
    filterProducts();
  });
}
controls.hidden = false;
filterProducts();
