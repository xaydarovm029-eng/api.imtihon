let qosh = document.getElementById("qosh");
let input = document.getElementById("input");
let allSelect = document.getElementById("all");
let sortSelect = document.getElementById("sort");
let searchBtn = document.getElementById("search");
let list = document.getElementById("list");
let load = document.getElementById("load");

async function loadProducts() {
  let res = await fetch("http://localhost:3000/products");
  products = await res.json();
  render();
}

function render() {
  let q = input.value.trim().toLowerCase();
  let items = products.filter((p) => p.title.toLowerCase().includes(q));

  if (allSelect.value === "qimmat") items = items.filter((p) => p.price > 20);
  if (allSelect.value === "arzon") items = items.filter((p) => p.price <= 20);

  if (sortSelect.value === "price-asc") items.sort((a, b) => a.price - b.price);
  if (sortSelect.value === "price-desc")
    items.sort((a, b) => b.price - a.price);

  list.innerHTML = items.map(
    (p) => `
      <div class="list2">
        <img width="100" src="${p.image}" alt="">
        <h3>${p.title}</h3>
        <p>(${p.price}) $</p>
       <div class=" list3">  <button onclick="editProduct('${p.id}')">edit</button>
        <button onclick="deleteProduct('${p.id}')">delete</button></div>
      </div>
    `,
  );
}

qosh.addEventListener("click", async () => {
  let title = prompt("Mahsulot nomi");
  let image = prompt("Rasm URL") || "";
  let price = +prompt("Narxi");
  if (!title) return;

  await fetch("http://localhost:3000/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, image, price }),
  });
  loadProducts();
});

async function editProduct(id) {
  let p = products.find((item) => String(item.id) === String(id));
  if (!p) return;

  let title = prompt("Yangi nom", p.title);
  let image = prompt("Yangi rasm URL", p.image);
  let price = +prompt("Yangi narx", p.price);
  if (title === null) return;

  await fetch(`http://localhost:3000/products/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, image, price }),
  });
  loadProducts();
}

async function deleteProduct(id) {
  await fetch(`http://localhost:3000/products/${id}`, { method: "DELETE" });
  loadProducts();
}

document.addEventListener("input", (e) => {
  if (e.target === input) render();
});

document.addEventListener("change", (e) => {
  if (e.target === allSelect || e.target === sortSelect) render();
});

searchBtn.addEventListener("click", render);

loadProducts();
