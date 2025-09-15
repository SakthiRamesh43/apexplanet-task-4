
function addTask() {
  const input = document.getElementById("taskInput");
  if (input.value.trim() === "") return;
  const li = document.createElement("li");
  li.textContent = input.value;

  li.onclick = () => li.classList.toggle("completed");

  const del = document.createElement("button");
  del.textContent = "❌";
  del.onclick = (e) => { e.stopPropagation(); li.remove(); };

  li.appendChild(del);
  document.getElementById("taskList").appendChild(li);
  input.value = "";
}

const products = [
  { name: "Laptop", price: 800, category: "electronics", img: "images/laptop.jpg" },
  { name: "T-Shirt", price: 20, category: "clothing", img: "images/tshirt.webp" },
  { name: "Smartphone", price: 600, category: "electronics", img: "images/phone.jpeg" },
  { name: "Book: JS Guide", price: 15, category: "books", img: "images/book.jpg" },
  { name: "Jeans", price: 40, category: "clothing", img: "images/jeans.webp" }
];

function displayProducts(list) {
  const container = document.getElementById("productList");
  if (!container) return;
  container.innerHTML = "";
  list.forEach(p => {
    const div = document.createElement("div");
    div.className = "card product-card";
    div.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p><strong>$${p.price}</strong></p>
      <p class="tag">${p.category}</p>
    `;
    container.appendChild(div);
  });
}
displayProducts(products);

function filterProducts() {
  const cat = document.getElementById("categoryFilter").value;
  const filtered = cat === "all" ? products : products.filter(p => p.category === cat);
  displayProducts(filtered);
}
function sortProducts() {
  const opt = document.getElementById("sortOption").value;
  let sorted = [...products];
  if (opt === "name") sorted.sort((a,b) => a.name.localeCompare(b.name));
  if (opt === "priceLow") sorted.sort((a,b) => a.price - b.price);
  if (opt === "priceHigh") sorted.sort((a,b) => b.price - a.price);
  displayProducts(sorted);
}
