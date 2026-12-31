// Harga menu ini masih contoh. Silakan sesuaikan dengan harga kedai.
const menu = [
  ["Ayam Bawang Putih", "Makanan Berat", 18000, "🍗"],
  ["Ayam Kremes", "Makanan Berat", 18000, "🍗"],
  ["Indomie Goreng", "Makanan Berat", 8000, "🍜"],
  ["Indomie Kuah", "Makanan Berat", 8000, "🍜"],
  ["Mie Spesial", "Makanan Berat", 15000, "🍝"],
  ["Kentang", "Makanan Ringan", 10000, "🍟"],
  ["Sosis Bakar", "Makanan Ringan", 8000, "🌭"],
  ["Bakso Bakar", "Makanan Ringan", 10000, "🍢"],
  ["Pizza", "Makanan Ringan", 15000, "🍕"],
  ["Burger Kecil", "Makanan Ringan", 10000, "🍔"],
  ["Burger Besar", "Makanan Ringan", 16000, "🍔"],
  ["Dimsum", "Makanan Ringan", 12000, "🥟"],
  ["Kopi Hitam", "Minuman", 6000, "☕"],
  ["GoodDay Cold", "Minuman", 7000, "🥤"],
  ["GoodDay Hot", "Minuman", 7000, "☕"],
  ["Nutrisari Cold", "Minuman", 6000, "🍹"],
  ["Nutrisari Hot", "Minuman", 6000, "🍵"],
  ["Cappuccino Hot", "Minuman", 10000, "☕"],
  ["Cappuccino Cold", "Minuman", 10000, "🧋"],
  ["Kopi Gayo", "Minuman", 12000, "☕"],
  ["Americano", "Minuman", 10000, "☕"],
  ["Teh Cold", "Minuman", 5000, "🧊"],
  ["Teh Hot", "Minuman", 5000, "🍵"]
];

let cart = {};
let category = "Semua";

const categories = [
  "Semua",
  "Makanan Berat",
  "Makanan Ringan",
  "Minuman"
];

const rupiah = number => "Rp" + number.toLocaleString("id-ID");

function showPage(id) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.toggle("active", page.id === id);
  });

  document.querySelectorAll(".nav button").forEach(button => {
    button.classList.toggle("active", button.dataset.page === id);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });

  if (id === "order") {
    renderCart();
  }
}

document.querySelectorAll(".nav button").forEach(button => {
  button.onclick = () => showPage(button.dataset.page);
});

function renderFilters() {
  const filterArea = document.querySelector("#filters");

  filterArea.innerHTML = categories.map(name => `
    <button class="filter ${name === category ? "active" : ""}"
            data-category="${name}">
      ${name}
    </button>
  `).join("");

  filterArea.querySelectorAll(".filter").forEach(button => {
    button.onclick = () => {
      category = button.dataset.category;
      renderFilters();
      renderMenu();
    };
  });
}

function renderMenu() {
  const query = document.querySelector("#search").value.toLowerCase();

  const filteredMenu = menu.filter(item =>
    (category === "Semua" || item[1] === category) &&
    item[0].toLowerCase().includes(query)
  );

  document.querySelector("#menuGrid").innerHTML = filteredMenu.map(item => {
    const index = menu.indexOf(item);

    return `
      <article class="item">
        <div class="item-icon">${item[3]}</div>
        <h3>${item[0]}</h3>
        <div class="item-foot">
          <span class="price">${rupiah(item[2])}</span>
          <button class="plus" onclick="addToCart(${index})">+</button>
        </div>
      </article>
    `;
  }).join("") || "<p>Menu tidak ditemukan.</p>";
}

function addToCart(index) {
  cart[index] = (cart[index] || 0) + 1;
  renderCart();

  const toast = document.querySelector("#toast");
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1200);
}

function changeQuantity(index, amount) {
  cart[index] += amount;

  if (cart[index] <= 0) {
    delete cart[index];
  }

  renderCart();
}

function renderCart() {
  const ids = Object.keys(cart);

  const total = ids.reduce(
    (sum, id) => sum + menu[id][2] * cart[id],
    0
  );

  const quantity = ids.reduce(
    (sum, id) => sum + cart[id],
    0
  );

  const cartList = document.querySelector("#cartList");

  if (ids.length) {
    cartList.innerHTML = ids.map(id => `
      <div class="cart-row">
        <div>
          <strong>${menu[id][0]}</strong>
          <small>${rupiah(menu[id][2])} per item</small>
        </div>
        <div class="row-end">
          ${rupiah(menu[id][2] * cart[id])}
          <div class="qty">
            <button onclick="changeQuantity(${id}, -1)">−</button>
            ${cart[id]}
            <button onclick="changeQuantity(${id}, 1)">+</button>
          </div>
        </div>
      </div>
    `).join("");
  } else {
    cartList.innerHTML = `
      <div class="empty">
        🧺<br>
        Keranjang masih kosong.<br>
        Pilih menu untuk memulai pesanan.
      </div>
    `;
  }

  document.querySelector("#count").textContent = quantity;
  document.querySelector("#total").textContent = rupiah(total);
  document.querySelector("#badge").textContent = quantity;
  document.querySelector("#pay").disabled = quantity === 0;
}

document.querySelector("#search").addEventListener("input", renderMenu);

document.querySelector("#clear").onclick = () => {
  cart = {};
  renderCart();
};

document.querySelector("#pay").onclick = () => {
  const ids = Object.keys(cart);

  if (!ids.length) {
    return;
  }

  const customer =
    document.querySelector("#customer").value.trim() || "Pelanggan";

  const total = ids.reduce(
    (sum, id) => sum + menu[id][2] * cart[id],
    0
  );

  const details = ids.map(id =>
    `${menu[id][0]} x${cart[id]} = ${rupiah(menu[id][2] * cart[id])}`
  ).join("\n");

  const receipt = `KEDAI KAINI 01
Struk Pembayaran
Pelanggan: ${customer}
-------------------------
${details}
-------------------------
TOTAL: ${rupiah(total)}
Terima kasih!`;

  const printWindow = window.open("", "_blank", "width=400,height=600");

  if (!printWindow) {
    alert("Izinkan pop-up browser untuk mencetak struk.");
    return;
  }

  printWindow.document.write(`
    <html>
      <head>
        <title>Struk Kedai Kaini 01</title>
        <style>
          body {
            font: 14px monospace;
            max-width: 300px;
            margin: 24px auto;
            white-space: pre-wrap;
          }
        </style>
      </head>
      <body>
        <h2>KEDAI KAINI 01</h2>
        ${receipt}
        <script>window.onload = () => window.print();<\/script>
      </body>
    </html>
  `);

  printWindow.document.close();
  cart = {};
  renderCart();
};

renderFilters();
renderMenu();
renderCart();
