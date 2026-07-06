const categories = document.querySelector("#categories");

const items = categories.querySelectorAll(".item");

console.log(`Number of categories: ${items.length}`);

for (const item of items) {
  const title = item.querySelector("h2");

  const elements = item.querySelectorAll("li");

console.log(`Category: ${title.textContent}`);
console.log(`Elements: ${elements.length}`);
}