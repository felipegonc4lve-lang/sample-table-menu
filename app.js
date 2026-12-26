
const viewer = document.getElementById("viewer");
const menu = document.getElementById("menu");

function show(dish) {
  viewer.poster = `img/${dish.id}.webp`;
  viewer.src = `models/${dish.id}.glb`;
  viewer.alt = dish.name;
  document.getElementById("now-name").textContent = dish.name;
  document.getElementById("now-size").textContent = `Real size: ${dish.size}`;
  for (const b of menu.querySelectorAll("button"))
    b.setAttribute("aria-pressed", b.dataset.id === dish.id);
}

for (const dish of DISHES) {
  const li = document.createElement("li");
  li.innerHTML = `<button data-id="${dish.id}">
    <img src="img/${dish.id}.webp" alt="" width="72" height="72">
    <span class="text"><span class="name">${dish.name}</span><span class="note">${dish.note}</span></span>
    <span class="price">${dish.price}</span></button>`;
  li.firstElementChild.addEventListener("click", () => {
    show(dish);
    document.querySelector(".stage").scrollIntoView({ block: "nearest", behavior: "smooth" });
  });
  menu.append(li);

  const c = document.createElement("li");
  c.innerHTML = `<a href="https://sketchfab.com/3d-models/${dish.source}">${dish.credit}</a> by ${dish.author}`;
  document.getElementById("credits").append(c);
}

customElements.whenDefined("model-viewer").then(() => {
  viewer.addEventListener("load", () => {
    document.getElementById("no-ar").hidden = viewer.canActivateAR;
  });
  show(DISHES.find(d => d.id === location.hash.slice(1)) || DISHES[0]);
});
