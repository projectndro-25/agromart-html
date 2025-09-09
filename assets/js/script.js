// Load header & footer ke semua halaman
document.addEventListener("DOMContentLoaded", () => {
  loadComponent("components/header.html", "header");
  loadComponent("components/footer.html", "footer");

  // Tampilkan produk (dummy)
  if (document.getElementById("products-container")) {
    loadProducts();
  }
});

function loadComponent(file, targetId) {
  fetch(file)
    .then(res => res.text())
    .then(data => document.getElementById(targetId).innerHTML = data);
}

function loadProducts() {
  const products = [
    { name: "Tomat Segar", price: "Rp 15.000", img: "assets/img/tomat-segar.jpeg" },
    { name: "Cabai Merah", price: "Rp 30.000", img: "assets/img/cabai-segar.jpeg" },
    { name: "Beras Organik", price: "Rp 80.000", img: "assets/img/beras-organik.jpeg" }
  ];

  const container = document.getElementById("products-container");
  products.forEach(p => {
    const card = `
      <div class="card">
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>${p.price}</p>
        <button class="btn">Beli</button>
      </div>
    `;
    container.innerHTML += card;
  });
}
