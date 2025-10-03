// Fungsi klik pada teks LOGIN
function loginClick(e) {
  e.preventDefault();
  // Bisa diganti dengan popup login atau redirect
  window.location.href = 'index.html';
}
// --- Success Page Logic ---
// Rating bintang
const stars = document.querySelectorAll("#stars span");
if (stars.length > 0) {
  stars.forEach(star => {
    star.addEventListener("click", () => {
      const value = star.getAttribute("data-value");
      // Reset semua bintang
      stars.forEach(s => s.classList.remove("active"));
      // Tambahkan warna ke bintang sesuai rating
      for (let i = 0; i < value; i++) {
        stars[i].classList.add("active");
      }
      alert("Kamu memberi rating: " + value + " bintang");
    });
  });
}

// Tombol kembali
function goBack() {
  window.history.back(); // kembali ke halaman sebelumnya
}
// Filter Menu
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');
    const items = document.querySelectorAll('.menu-item');

    items.forEach(item => {
      if (filter === 'all' || item.classList.contains(filter)) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

// Search Functionality
const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('input', () => {
  const query = searchInput.value.toLowerCase();
  const items = document.querySelectorAll('.menu-item');

  items.forEach(item => {
    const title = item.querySelector('h3').textContent.toLowerCase();
    if (title.includes(query)) {
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
    }
  });
});

// Pesanan
let orders = [];
let selectedFood = null;

function showDetail(title, price, img) {
  document.getElementById("detailPage").style.display = "block";
  document.getElementById("detailTitle").innerText = title;
  document.getElementById("detailPrice").innerText = price;
  document.getElementById("detailImg").src = img;
  document.querySelector(".menu-grid").style.display = "none";
  selectedFood = { title, price, img };

  // Set event BELI SEKARANG
  const buyBtn = document.querySelector(".detail-footer .buy-btn");
  buyBtn.onclick = function() {
    // Tampilkan modal pembayaran
    document.getElementById('paymentPurchase').innerText = price;
    document.getElementById('paymentTotal').innerText = price;
    document.getElementById('payBtn').disabled = true;
    document.querySelectorAll('.option').forEach(opt => {
      opt.classList.remove('selected');
      opt.querySelector('input').checked = false;
    });
    document.getElementById('paymentModal').style.display = 'flex';
    closeDetail();
    // Simpan pesanan sementara, order baru ditambah setelah klik Bayar
    window._pendingOrder = { title, price, img };
  };
}

function closeDetail() {
  document.getElementById("detailPage").style.display = "none";
  document.querySelector(".menu-grid").style.display = "grid";
}

// 🔹 Tambahan: klik opsi minuman
document.addEventListener("DOMContentLoaded", () => {
  const btnTidak = document.querySelector(".option-btns .opt:nth-child(1)");
  const btnIya = document.querySelector(".option-btns .opt:nth-child(2)");

  // Kalau pilih Tidak → langsung tutup detail
  btnTidak.addEventListener("click", () => {
    closeDetail();
  });

  // Kalau pilih Iya → otomatis pindah filter ke Minuman
    btnIya.addEventListener("click", () => {
      closeDetail();
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      document.querySelector('[data-filter="drink"]').classList.add("active");

      window._chooseDrinkCombo = true;
      const items = document.querySelectorAll('.menu-item');
      items.forEach(item => {
        if (item.classList.contains("drink")) {
          item.style.display = "block";
          item.onclick = function(e) {
            if (window._chooseDrinkCombo) {
              showFoodDrinkDetail(selectedFood, {
                title: item.querySelector('h3').textContent,
                price: item.querySelector('p').textContent,
                img: item.querySelector('img').src,
                rating: item.querySelector('.rating').textContent
              });
              window._chooseDrinkCombo = false;
              e.stopPropagation();
            } else {
              showDetail(
                item.querySelector('h3').textContent,
                item.querySelector('p').textContent,
                item.querySelector('img').src
              );
            }
          };
        } else {
          item.style.display = "none";
          item.onclick = function(e) {
  if (window._chooseDrinkCombo) {
    const ps = item.querySelectorAll('p');
    const harga = ps.length > 1 ? ps[1].textContent : ps[0].textContent;

    showFoodDrinkDetail(selectedFood, {
      title: item.querySelector('h3').textContent,
      price: harga,
      img: item.querySelector('img').src,
      rating: item.querySelector('.rating').textContent
    });

    window._chooseDrinkCombo = false;
    e.stopPropagation();
  } else {
    const ps = item.querySelectorAll('p');
    const harga = ps.length > 1 ? ps[1].textContent : ps[0].textContent;

    showDetail(
      item.querySelector('h3').textContent,
      harga,
      item.querySelector('img').src
    );
  }
};

        }
      });
    });

// Tampilkan detail makanan & minuman berdampingan di modal
function showFoodDrinkDetail(food, drink) {
  const detailPage = document.getElementById("detailPage");
  detailPage.style.display = "block";
  document.querySelector(".menu-grid").style.display = "none";

  // Isi konten detail
  const detailContent = detailPage.querySelector(".detail-content");
    detailContent.innerHTML = `
      <div style='display:flex;align-items:center;justify-content:center;gap:32px;'>
        <div style='text-align:center;'>
          <div style='display:flex;align-items:center;justify-content:center;gap:32px;'>
            <img src='${food.img}' style='width:280px;height:280px;object-fit:cover;border-radius:24px;margin-bottom:8px;margin-top:32px;'>
            <div style="font-size:48px;font-weight:bold;color:#1FA995;display:flex;align-items:center;justify-content:center;">+</div>
            <img src='${drink.img}' style='width:280px;height:280px;object-fit:cover;border-radius:24px;margin-bottom:8px;margin-top:32px;'>
          </div>
          <div style='display:flex;flex-direction:column;align-items:flex-start;width:560px;margin:24px 0 0 0;'>
            <div style='font-weight:bold;font-size:20px;'>${food.title}</div>
            <div style='color:#ff0000;font-weight:bold;'>${food.price}</div>
            <div style='color:gray;font-size:15px;'>Makanan</div>
            <div style='color:gray;font-size:15px;'>4.9 | 1000+ Dibeli Siswa</div>
            <div style='font-weight:bold;font-size:20px;margin-top:18px;'>${drink.title}</div>
            <div style='color:#ff0000;font-weight:bold;'>${drink.price}</div>
            <div style='color:gray;font-size:15px;'>Minuman</div>
            <div style='color:gray;font-size:15px;'>${drink.rating}</div>
            <div style='margin-top:28px;font-size:18px;font-weight:bold;color:#1FA995;text-align:left;margin-left:0;padding-left:0;width:100%;'>Total: Rp ${(
              Number(food.price.replace(/[^\d]/g, "")) + Number(drink.price.replace(/[^\d]/g, ""))
            ).toLocaleString('id-ID')}</div>
          </div>
        </div>
      </div>
      <div style='position:relative;width:560px;margin:0 auto;margin-top:0;padding:0;'>
        <button id='buyComboBtn' style='background:#1FA995;color:#fff;padding:10px 24px 10px 24px;border:none;border-radius:8px;font-weight:bold;font-size:16px;cursor:pointer;position:absolute;right:-16px;top:-32px;width:auto;'>BELI</button>
      </div>
  `;

  // Event BELI KOMBO
  document.getElementById('buyComboBtn').onclick = function() {
    function getNumberFromPrice(p) {
  return Number(p.replace(/[^\d]/g, "")) || 0;
}

    orders.push({
  title: food.title + ' + ' + drink.title,
  price: `Rp ${(getNumberFromPrice(food.price) + getNumberFromPrice(drink.price)).toLocaleString()}`,
  img: food.img
});
      // Tampilkan modal pembayaran untuk combo
      const totalHarga = `Rp ${(getNumberFromPrice(food.price) + getNumberFromPrice(drink.price)).toLocaleString()}`;

      document.getElementById('paymentPurchase').innerText = totalHarga;
      document.getElementById('paymentTotal').innerText = totalHarga;
      document.getElementById('payBtn').disabled = true;
      document.querySelectorAll('.option').forEach(opt => {
        opt.classList.remove('selected');
        opt.querySelector('input').checked = false;
      });
      document.getElementById('paymentModal').style.display = 'flex';
      closeDetail();
      // Simpan pesanan combo sementara
      window._pendingOrder = {
        title: food.title + ' + ' + drink.title,
        price: totalHarga,
        img: food.img
      };
    };
  // Event batal
  document.getElementById('cancelComboBtn').onclick = function() {
    closeDetail();
  };
}
});

// ...existing code...

function updateOrderSection() {
  const orderList = document.getElementById("orderList");
  const orderTotal = document.getElementById("orderTotal");
  orderList.innerHTML = "";
  let total = 0;
  orders.forEach(order => {
    const li = document.createElement("li");
    li.style.marginBottom = "12px";
    li.innerHTML = `<img src="${order.img}" style="width:38px;height:38px;border-radius:8px;object-fit:cover;margin-right:8px;vertical-align:middle;"> <span style="font-weight:bold;">${order.title}</span> <span style="color:#ff0000;font-weight:bold;float:right;">${order.price}</span>`;
    orderList.appendChild(li);
    total += parseInt(order.price.replace(/[^\d]/g, ""));
  });
  orderTotal.innerText = total > 0 ? `Total: Rp ${total.toLocaleString()}` : "";
}

// Fungsi modal pembayaran
function selectOption(method) {
  document.getElementById('dana').checked = method === 'dana';
  document.getElementById('gopay').checked = method === 'gopay';
  document.getElementById('payBtn').disabled = false;
}

function closePaymentModal() {
  document.getElementById('paymentModal').style.display = 'none';
}

// Fungsi selectOption untuk pembayaran
function selectOption(id) {
  document.querySelectorAll('.option').forEach(opt => {
    opt.classList.remove('selected');
    opt.querySelector('input').checked = false;
  });

  const selected = document.querySelector(`#${id}`).parentElement;
  selected.classList.add('selected');
  document.querySelector(`#${id}`).checked = true;

  document.getElementById('payBtn').disabled = false;
}


// --- PIN Modal Logic ---
let pin = [];

function pressKey(key) {
    if (pin.length < 6) {
        pin.push(key);
        updateBoxes();
    if (pin.length === 6) {
      // Validasi PIN
      setTimeout(() => {
        if (pin.join("") === "170845") {
          document.getElementById('pinModal').style.display = 'none';
          pin = [];
          updateBoxes();
          window.location.href = 'success.html';
        } else {
          alert("PIN salah! Silakan coba lagi.");
          pin = [];
          updateBoxes();
        }
      }, 200);
        }
    }
}

function deleteKey() {
  pin.pop();
  updateBoxes();
}

function updateBoxes() {
  const boxes = document.querySelectorAll(".pin-box");
  boxes.forEach((box, i) => {
    box.textContent = pin[i] ? "•" : "";
  });
}

// Event tombol Bayar

document.addEventListener('DOMContentLoaded', () => {
  const payBtn = document.getElementById('payBtn');
  if (payBtn) {
    payBtn.onclick = function() {
      // Tampilkan modal PIN
      document.getElementById('pinModal').style.display = 'flex';
      closePaymentModal();
    };
  }
});

// Setelah PIN benar, tambahkan order
function afterPinSuccess() {
  if (window._pendingOrder) {
    orders.push(window._pendingOrder);
    updateOrderSection();
    window._pendingOrder = null;
    document.getElementById('pinModal').style.display = 'none';
    pin = [];
    updateBoxes();
    // Redirect ke halaman sukses setelah alert selesai
    setTimeout(function() {
      window.location.href = 'success.html';
    }, 100);
  }
  
}
