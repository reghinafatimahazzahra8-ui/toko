/* ============================================================
   admin_script.js — Reaz's Sweet Corner Admin (versi lengkap)
   Developed by Reghina Fatimah Azzahra
   ============================================================ */

// Samakan key produk dengan toko (script.js) agar produk admin langsung muncul di index.html
const STORAGE_PRODUCTS_KEY  = "ReazSweetCornerProducts";

// Key orders admin harus sinkron dengan toko (script.js)
const STORAGE_ORDERS_KEY    = "ReazSweetCornerOrders";
const STORAGE_ALL_ORDERS    = "ReazSweetCornerAllOrders";
const ADMIN_SESSION_KEY     = "Reaz'sAdminSession";
const ADMIN_PASSWORD        = "Reazs061106";


let productsStore = [];
let allOrders = [];

/* ---------- helpers ---------- */
function formatPrice(n) { return "Rp " + Number(n).toLocaleString("id-ID"); }

function loadData() {
  const p = safeGetItem(STORAGE_PRODUCTS_KEY);
  const o = safeGetItem(STORAGE_ALL_ORDERS);
  
  const sourceProducts = (typeof products !== 'undefined' && Array.isArray(products) && products.length > 0)
    ? JSON.parse(JSON.stringify(products))
    : (p ? JSON.parse(p) : []);
  
  productsStore = Array.isArray(sourceProducts) ? sourceProducts : [];
  allOrders = o ? JSON.parse(o) : [];
  if (!Array.isArray(allOrders)) allOrders = [];
}

function encodeImgPath(p) {
  if (!p) return "";
  try { return encodeURI(String(p).trim().replace(/\\/g, '/')); } catch(e) { return String(p); }
}

function safeSetItem(k, v) {
  try { localStorage.setItem(k, v); } catch (e) { }
}
function safeGetItem(k) { try { return localStorage.getItem(k); } catch(e) { return null; } }

function saveProducts() {
  safeSetItem(STORAGE_PRODUCTS_KEY, JSON.stringify(products));
}

function saveAllOrders() {
  safeSetItem(STORAGE_ALL_ORDERS, JSON.stringify(allOrders));
}

function encodeImgPath(p) {
  if (!p) return "";
  try { return encodeURI(String(p).trim().replace(/\\/g, '/')); } catch(e) { return String(p); }
}

function safeSetItem(k, v) {
  try { localStorage.setItem(k, v); } catch (e) { }
}
function safeGetItem(k) { try { return localStorage.getItem(k); } catch(e) { return null; } }

function saveProducts() {
  safeSetItem(STORAGE_PRODUCTS_KEY, JSON.stringify(products));
}

function saveAllOrders() {
  safeSetItem(STORAGE_ALL_ORDERS, JSON.stringify(allOrders));
}

let _toastT;
function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(_toastT);
  _toastT = setTimeout(() => el.classList.remove("show"), 2500);
}

/* ---------- auth ---------- */
function isLoggedIn() { return sessionStorage.getItem(ADMIN_SESSION_KEY) === "true"; }

/* ============================================================
   Sidebar active state (berdasarkan URL)
   ============================================================ */
function initAdminSidebarActive() {
  const links = document.querySelectorAll('.ad-nav-link');
  if (!links || !links.length) return;

  const current = (window.location.pathname || '').toLowerCase();

  links.forEach(a => {
    a.classList.remove('active');
    const href = (a.getAttribute('href') || '').toLowerCase();

    // Cocokkan berdasarkan filename halaman
    if (href && current.endsWith(href)) {
      a.classList.add('active');
    }
  });
}


function doLogin(e) {
  e && e.preventDefault();
  const pwd = document.getElementById("adminPwd")?.value.trim();
  if (pwd !== ADMIN_PASSWORD) {
    document.getElementById("adminLoginMsg").textContent = "❌ Kata sandi salah.";
    return;
  }
  sessionStorage.setItem(ADMIN_SESSION_KEY, "true");
  window.location.href = "admin_dashboard.html";
}

function doLogout() {
  sessionStorage.removeItem(ADMIN_SESSION_KEY);
  window.location.href = "admin_login.html";
}

function requireLogin() {
  if (!isLoggedIn()) window.location.href = "admin_login.html";
}

/* ============================================================
   DASHBOARD
   ============================================================ */
function initDashboard() {
  requireLogin();
  loadData();

  const totalProduk   = productsStore.length;
  const totalPesanan  = allOrders.length;
  const totalRevenue  = allOrders.reduce((s, o) => s + (o.total || 0), 0);
  const stokRendah    = productsStore.filter(p => Number(p.stock || 0) <= 3).length;

  document.getElementById("statProduk")  && (document.getElementById("statProduk").textContent  = totalProduk);
  document.getElementById("statPesanan") && (document.getElementById("statPesanan").textContent = totalPesanan);
  document.getElementById("statRevenue") && (document.getElementById("statRevenue").textContent = formatPrice(totalRevenue));
  document.getElementById("statStok")    && (document.getElementById("statStok").textContent    = stokRendah + " produk");

  // Pesanan terbaru (5)
  const recentEl = document.getElementById("dashRecentOrders");
  if (recentEl) {
    const recent = allOrders.slice(0, 5);
    if (!recent.length) {
      recentEl.innerHTML = "<tr><td colspan='5' class='ad-empty'>Belum ada pesanan.</td></tr>";
    } else {
      recentEl.innerHTML = recent.map(o => {
        const statusColor = o.status === "Selesai" ? "var(--ad-green)" : o.status === "Dikirim" ? "#8B5CF6" : "var(--ad-pink)";
        return `<tr>
          <td><strong>#${o.orderNum}</strong></td>
          <td>${o.nama || "-"}</td>
          <td>${formatPrice(o.total)}</td>
          <td><span class="ad-badge" style="background:${statusColor}20;color:${statusColor}">${o.status || "Diproses"}</span></td>
          <td>${new Date(o.createdAt).toLocaleDateString("id-ID")}</td>
        </tr>`;
      }).join("");
    }
  }

  // Stok rendah
  const stokEl = document.getElementById("dashStokRendah");
  if (stokEl) {
    const low = productsStore.filter(p => Number(p.stock || 0) <= 5);
    if (!low.length) {
      stokEl.innerHTML = "<tr><td colspan='3' class='ad-empty'>Semua stok aman ✅</td></tr>";
    } else {
      stokEl.innerHTML = low.map(p => `<tr>
        <td>${p.emoji || '🍰'} ${p.name || 'Produk'}</td>
        <td><strong style="color:${Number(p.stock)<=2?'#E8758F':'inherit'}">${p.stock || 0}</strong></td>
        <td><a href="admin_produk.html" class="ad-link">Kelola →</a></td>
      </tr>`).join("");
    }
  }
}

/* ============================================================
   PRODUK
   ============================================================ */
function initProduk() {
  requireLogin();
  loadData();
  renderProdukTable();
}

function renderProdukTable() {
  const tbody = document.getElementById("produkTableBody");
  if (!tbody) return;
  if (!productsStore.length) {
    tbody.innerHTML = "<tr><td colspan='6' class='ad-empty'>Belum ada produk.</td></tr>";
    return;
  }
  tbody.innerHTML = productsStore.map(p => `
    <tr>
      <td>
        <div style="display:flex;align-items:center;gap:0.6rem;">
          ${(p.foto || p.image)
            ? `<img src="${encodeImgPath(p.foto || p.image)}" style="width:40px;height:40px;object-fit:cover;border-radius:6px;border:1px solid var(--ad-border);" />`
            : `<div style="width:40px;height:40px;background:var(--ad-pink-lt);border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:1.3rem;">${p.emoji || '🍰'}</div>`}
          <span>${p.name || 'Produk'}</span>
        </div>
      </td>
      <td>${p.category || 'Kategori'}</td>
      <td>${formatPrice(p.price || 0)}</td>
      <td>
        <div class="ad-stok-ctrl">
          <button class="ad-stok-btn" onclick="adjustStock(${p.id}, -1)">−</button>
          <span class="ad-stok-num" style="color:${Number(p.stock || 0)<=3?'#E8758F':'inherit'}">${p.stock || 0}</span>
          <button class="ad-stok-btn" onclick="adjustStock(${p.id}, 1)">+</button>
        </div>
      </td>
      <td><span class="ad-badge ${p.hot ? 'hot' : 'normal'}">${p.hot ? "🔥 Hot" : "Biasa"}</span></td>
      <td class="action-column">
        <div class="action-buttons">
          <a href="admin_edit_produk.html?id=${p.id}" class="ad-btn-edit btn-edit">Edit</a>
          <button class="ad-btn-del btn-delete" onclick="deleteProduk(${p.id})">Hapus</button>
        </div>
      </td>
    </tr>`).join("");
}

function adjustStock(id, delta) {
  const p = productsStore.find(x => x.id === id);
  if (!p) return;
  p.stock = Math.max(0, Number(p.stock || 0) + delta);
  saveProducts();
  renderProdukTable();
  showToast("✅ Stok diperbarui.");
}

function deleteProduk(id) {
  if (!confirm("Hapus produk ini?")) return;
  productsStore = productsStore.filter(p => p.id !== id);
  saveProducts();
  renderProdukTable();
  showToast("🗑️ Produk dihapus.");
}

/* ============================================================
   TAMBAH PRODUK
   ============================================================ */
function initTambahProduk() {
  requireLogin();
  loadData();
  const form = document.getElementById("formTambahProduk");
  if (!form) return;

  // Pastikan hanya 1 jalur eksekusi saat klik "Simpan Produk".
  // Jangan biarkan submit default reload halaman.
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    doTambahProduk();
  });

  // Jika ada handler lain dari luar, kita tetap cegah double-submit.
  // tombol submit dibiarkan default (submit handler di atas sudah e.preventDefault)

}


function doTambahProduk() {
  loadData(); // reload dulu agar data sinkron
  const nama     = document.getElementById("tpNama")?.value.trim();
  const hargaRaw = document.getElementById("tpHarga")?.value;
  const stokRaw  = document.getElementById("tpStok")?.value;
  const kategori = document.getElementById("tpKategori")?.value;
  const desc     = document.getElementById("tpDesc")?.value.trim() || "";
  const hot      = document.getElementById("tpHot")?.checked || false;

  const harga = Number(hargaRaw);
  const stok  = Number(stokRaw);

  if (!nama)     { showToast("⚠️ Nama produk wajib diisi!");  return; }
  if (!harga)    { showToast("⚠️ Harga produk wajib diisi!"); return; }
  if (!stok && stok !== 0) { showToast("⚠️ Stok wajib diisi!"); return; }
  if (!kategori) { showToast("⚠️ Kategori wajib dipilih!");   return; }

  // Simpan dengan foto (path berdasarkan nama file)
  const fotoPath = getFotoPathFromInput("tpFoto", { baseDir: "image" });

  const newId = productsStore.length ? Math.max(...productsStore.map(p => Number(p.id))) + 1 : 1;

  // admin_tambah_produk.html now has `prodEmoji` input; use it or fallback by category
  const emojiByKategori = {
    "Roti 🍞": "🍞",
    "Kue Klasik & Modern 🎂": "🎂",
    "Pastry & Viennoiserie 🥐": "🥐",
    "Kue Kering 🍪": "🍪",
    "Jajanan Pasar 🥯": "🥯"
  };
  const emojiInput = document.getElementById("prodEmoji")?.value.trim();
  const emoji = emojiInput || (emojiByKategori[kategori] || "🍰");

  const newProduct = {
    id: newId,
    name: nama,
    price: harga,
    stock: stok,
    category: kategori,
    emoji,
    desc,
    hot,
    foto: fotoPath || null
  };
  productsStore.push(newProduct);

  try {
    saveProducts();

    // Validasi sinkron: pastikan produk benar-benar tersimpan.
    // (Menghindari kasus redirect sebelum storage update.)
    const pAfter = JSON.parse(localStorage.getItem(STORAGE_PRODUCTS_KEY) || "[]");
    if (!Array.isArray(pAfter) || !pAfter.some(x => Number(x.id) === newId)) {
      throw new Error("Data tidak ditemukan di storage setelah simpan.");
    }

    showToast("✅ Produk berhasil ditambahkan!");
    window.location.href = "admin_produk.html";
  } catch(err) {
    showToast("❌ Gagal menyimpan: " + err.message);
  }
}

/* ============================================================
   EDIT PRODUK
   ============================================================ */
function initEditProduk() {
  requireLogin();
  loadData();
  const params = new URLSearchParams(window.location.search);
  const id     = Number(params.get("id"));
  const p      = productsStore.find(x => x.id === id);
  if (!p) { showToast("❌ Produk tidak ditemukan."); return; }

  document.getElementById("epNama").value     = p.name;
  document.getElementById("epHarga").value    = p.price;
  document.getElementById("epStok").value     = p.stock;
  document.getElementById("epKategori").value = p.category;
  document.getElementById("epDesc").value     = p.desc || "";
  document.getElementById("epHot").checked    = p.hot || false;

  const form = document.getElementById("formEditProduk");
  if (!form) return;

  // Tampilkan foto existing jika ada
  if (p.foto || p.image) {
    const currentWrap = document.getElementById("epFotoCurrent");
    const currentImg  = document.getElementById("epFotoCurrentImg");
    if (currentWrap) currentWrap.style.display = "block";
    if (currentImg)  currentImg.src = encodeImgPath(p.foto || p.image);
  }

  function doEdit() {
    const newNama = document.getElementById("epNama")?.value.trim();
    if (!newNama) { showToast("⚠️ Nama produk wajib diisi!"); return; }
    p.name     = newNama;
    p.price    = Number(document.getElementById("epHarga")?.value) || p.price;
    p.stock    = Number(document.getElementById("epStok")?.value ?? p.stock);
    p.category = document.getElementById("epKategori")?.value || p.category;
    p.desc     = document.getElementById("epDesc")?.value.trim() || "";
    p.hot      = document.getElementById("epHot")?.checked || false;

    // Simpan foto baru jika ada, pertahankan lama jika tidak diganti
    const fotoPath = getFotoPathFromInput("epFoto", { baseDir: "image" });
    if (fotoPath) p.foto = fotoPath;

    const idx = productsStore.findIndex(x => x.id === p.id);
    if (idx > -1) productsStore[idx] = p;

    try {
      saveProducts();
      showToast("✅ Produk berhasil diperbarui!");
      setTimeout(() => { window.location.href = "admin_produk.html"; }, 1000);
    } catch(err) {
      showToast("❌ Gagal menyimpan: " + err.message);
    }
  }


  // gunakan submit handler saja supaya doEdit tidak terpicu dobel
  form.addEventListener("submit", e => { e.preventDefault(); doEdit(); });
}

/* ============================================================
   PESANAN
   ============================================================ */
function initPesanan() {
  requireLogin();
  loadData();
  renderPesananTable();
}

function renderPesananTable(filter = "semua") {
  const tbody = document.getElementById("pesananTableBody");
  if (!tbody) return;

  let list = [...allOrders];
  if (filter !== "semua") list = list.filter(o => (o.status || "Diproses") === filter);

  if (!list.length) {
    tbody.innerHTML = "<tr><td colspan='6' class='ad-empty'>Belum ada pesanan.</td></tr>";
    return;
  }

  const statusColor = s => s === "Selesai" ? "var(--ad-green)" : s === "Dikirim" ? "#8B5CF6" : "var(--ad-pink)";
  const statusNext  = s => s === "Diproses" ? "Dikirim" : s === "Dikirim" ? "Selesai" : null;

  tbody.innerHTML = list.map(o => {
    const status = o.status || "Diproses";
    const next   = statusNext(status);
    return `<tr>
      <td><strong>#${o.orderNum}</strong></td>
      <td>${o.nama || "-"}<br/><small style="color:var(--ad-muted)">${o.phone || ""}</small></td>
      <td>${formatPrice(o.total)}</td>
      <td><span class="ad-badge" style="background:${statusColor(status)}20;color:${statusColor(status)}">${status}</span></td>
      <td>${next
        ? `<button class="ad-btn-edit" onclick="updateOrderStatus('${o.orderNum}','${next}')">→ ${next}</button>`
        : `<span style="color:var(--ad-green);font-size:0.82rem">✓ Selesai</span>`}
      </td>
    </tr>`;
  }).join("");
}

function updateOrderStatus(orderNum, newStatus) {
  const idx = allOrders.findIndex(o => o.orderNum === orderNum);
  if (idx === -1) return;
  allOrders[idx].status = newStatus;
  saveAllOrders();
  const activeFilter = document.querySelector(".ad-filter-btn.active")?.dataset.filter || "semua";
  renderPesananTable(activeFilter);
  showToast("✅ Status pesanan diperbarui.");
}


/* ============================================================
   FOTO PRODUK — Upload & Preview
   ============================================================ */

function previewFoto(inputId, previewWrapId, areaId) {
  const input   = document.getElementById(inputId);
  const preview = document.getElementById(previewWrapId);
  const area    = document.getElementById(areaId);
  if (!input?.files?.length) return;

  const file = input.files[0];
  if (file.size > 2 * 1024 * 1024) {
    showToast("⚠️ Ukuran foto maksimal 2MB!");
    input.value = "";
    return;
  }

  const reader = new FileReader();
  reader.onload = e => {
    const imgId = previewWrapId === "tpFotoPreview" ? "tpFotoImg" : "epFotoImg";
    const imgEl = document.getElementById(imgId);
    if (imgEl) imgEl.src = e.target.result;
    if (preview) preview.style.display = "block";
    if (area)    area.style.display    = "none";
  };
  reader.readAsDataURL(file);
}

function removeFoto(inputId, previewWrapId, areaId) {
  const input   = document.getElementById(inputId);
  const preview = document.getElementById(previewWrapId);
  const area    = document.getElementById(areaId);
  if (input)   input.value = "";
  if (preview) preview.style.display = "none";
  if (area)    area.style.display    = "block";
}

function getFotoPathFromInput(inputId, options = {}) {
  const input = document.getElementById(inputId);
  if (!input?.files?.length) return null;

  const file = input.files[0];
  // Simpan hanya nama file. Kamu harus memastikan file ini ada di folder image/.
  // Contoh output: image/liptint.jpg.jpeg
  const baseDir = options.baseDir || "image";
  const safeName = (file.name || "").replace(/\\\\/g, "_");
  if (!safeName) return null;

  return `${baseDir}/${safeName}`;
}

