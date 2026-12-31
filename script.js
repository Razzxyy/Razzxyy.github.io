const menu = [
  { nama: "Ayam Bawang Putih", kategori: "Makanan Berat", harga: 18000 },
  { nama: "Ayam Kremes", kategori: "Makanan Berat", harga: 18000 },
  { nama: "Indomie Goreng", kategori: "Makanan Berat", harga: 8000 },
  { nama: "Indomie Kuah", kategori: "Makanan Berat", harga: 8000 },
  { nama: "Mie Spesial", kategori: "Makanan Berat", harga: 15000 },

  { nama: "Kentang", kategori: "Makanan Ringan", harga: 10000 },
  { nama: "Sosis Bakar", kategori: "Makanan Ringan", harga: 8000 },
  { nama: "Bakso Bakar", kategori: "Makanan Ringan", harga: 10000 },
  { nama: "Pizza", kategori: "Makanan Ringan", harga: 15000 },
  { nama: "Burger Kecil", kategori: "Makanan Ringan", harga: 10000 },
  { nama: "Burger Besar", kategori: "Makanan Ringan", harga: 16000 },
  { nama: "Dimsum", kategori: "Makanan Ringan", harga: 12000 },

  { nama: "Kopi Hitam", kategori: "Minuman", harga: 6000 },
  { nama: "GoodDay Cold", kategori: "Minuman", harga: 7000 },
  { nama: "GoodDay Hot", kategori: "Minuman", harga: 7000 },
  { nama: "Nutrisari Cold", kategori: "Minuman", harga: 6000 },
  { nama: "Nutrisari Hot", kategori: "Minuman", harga: 6000 },
  { nama: "Cappuccino Hot", kategori: "Minuman", harga: 10000 },
  { nama: "Cappuccino Cold", kategori: "Minuman", harga: 10000 },
  { nama: "Kopi Gayo", kategori: "Minuman", harga: 12000 },
  { nama: "Americano", kategori: "Minuman", harga: 10000 },
  { nama: "Teh Cold", kategori: "Minuman", harga: 5000 },
  { nama: "Teh Hot", kategori: "Minuman", harga: 5000 }
];

let keranjang = {};

const formatRupiah = angka =>
  "Rp" + angka.toLocaleString("id-ID");

function tampilkanMenu() {
  const kataKunci = document
    .getElementById("search")
    .value.toLowerCase();

  const menuTerfilter = menu.filter(item =>
    item.nama.toLowerCase().includes(kataKunci)
  );

  document.getElementById("menu-list").innerHTML =
    menuTerfilter.map(item => `
      <article class="menu-item">
        <h3>${item.nama}</h3>
        <div>${formatRupiah(item.harga)}</div>
        <button onclick="tambahKeKeranjang('${item.nama}')">
          Tambah
        </button>
      </article>
    `).join("");
}

function tambahKeKeranjang(nama) {
  keranjang[nama] = (keranjang[nama] || 0) + 1;
  tampilkanKeranjang();
}

function ubahJumlah(nama, perubahan) {
  keranjang[nama] += perubahan;

  if (keranjang[nama] <= 0) {
    delete keranjang[nama];
  }

  tampilkanKeranjang();
}

function tampilkanKeranjang() {
  const daftarNama = Object.keys(keranjang);
  const cart = document.getElementById("cart");

  if (daftarNama.length === 0) {
    cart.innerHTML = "<p>Keranjang masih kosong.</p>";
  } else {
    cart.innerHTML = daftarNama.map(nama => {
      const item = menu.find(menuItem => menuItem.nama === nama);
      const subtotal = item.harga * keranjang[nama];

      return `
        <div class="cart-row">
          <span>
            ${nama}<br>
            ${formatRupiah(subtotal)}
          </span>
          <span>
            <button onclick="ubahJumlah('${nama}', -1)">−</button>
            ${keranjang[nama]}
            <button onclick="ubahJumlah('${nama}', 1)">+</button>
          </span>
        </div>
      `;
    }).join("");
  }

  const total = daftarNama.reduce((jumlah, nama) => {
    const item = menu.find(menuItem => menuItem.nama === nama);
    return jumlah + item.harga * keranjang[nama];
  }, 0);

  document.getElementById("total").textContent = formatRupiah(total);
}

document.getElementById("search").addEventListener("input", tampilkanMenu);

document.getElementById("clear").addEventListener("click", () => {
  keranjang = {};
  tampilkanKeranjang();
});

document.getElementById("pay").addEventListener("click", () => {
  const daftarNama = Object.keys(keranjang);

  if (daftarNama.length === 0) {
    alert("Keranjang masih kosong.");
    return;
  }

  const pelanggan =
    document.getElementById("customer").value.trim() || "Pelanggan";

  const total = daftarNama.reduce((jumlah, nama) => {
    const item = menu.find(menuItem => menuItem.nama === nama);
    return jumlah + item.harga * keranjang[nama];
  }, 0);

  const rincian = daftarNama.map(nama => {
    const item = menu.find(menuItem => menuItem.nama === nama);
    return `${nama} x${keranjang[nama]} = ${formatRupiah(
      item.harga * keranjang[nama]
    )}`;
  }).join("\n");

  const struk = `
KEDAI KAINI 01
Struk Pembayaran
Pelanggan: ${pelanggan}
--------------------------
${rincian}
--------------------------
TOTAL: ${formatRupiah(total)}
Terima kasih!
  `;

  const jendela = window.open("", "_blank", "width=400,height=600");

  if (!jendela) {
    alert("Izinkan pop-up browser untuk mencetak struk.");
    return;
  }

  jendela.document.write(`
    <html>
      <head>
        <title>Struk Kedai Kaini 01</title>
        <style>
          body {
            max-width: 300px;
            margin: 20px auto;
            font: 14px monospace;
            white-space: pre-wrap;
          }
        </style>
      </head>
      <body>${struk}<script>window.onload=()=>window.print()<\/script></body>
    </html>
  `);

  jendela.document.close();
  keranjang = {};
  tampilkanKeranjang();
});

tampilkanMenu();
tampilkanKeranjang();