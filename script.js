// Product data – add an "img" URL to any item to show a real photo
const products = [
  {name:"Blush Rose Bouquet",cat:"Roses",price:899,rating:4.8,reviews:212,emoji:"🌹",tint:"#F8D7DF"},
  {name:"Red Rose Dozen",cat:"Roses",price:1199,rating:4.9,reviews:340,emoji:"🌹",tint:"#F4C6CF"},
  {name:"Sunny Tulip Bunch",cat:"Tulips",price:749,rating:4.6,reviews:98,emoji:"🌷",tint:"#FDE6C8"},
  {name:"Pastel Tulip Jar",cat:"Tulips",price:999,rating:4.7,reviews:64,emoji:"🌷",tint:"#EBDDF5"},
  {name:"White Orchid Pot",cat:"Orchids",price:1499,rating:4.8,reviews:121,emoji:"🪻",tint:"#ECE6F7"},
  {name:"Sunflower Basket",cat:"Sunflowers",price:849,rating:4.5,reviews:77,emoji:"🌻",tint:"#FFF0B8"},
  {name:"Chocolate & Rose Box",cat:"Gift Boxes",price:1599,rating:4.9,reviews:186,emoji:"🎁",tint:"#F1DCCF"},
  {name:"Birthday Hamper",cat:"Gift Boxes",price:1999,rating:4.7,reviews:59,emoji:"🎀",tint:"#FAD9E6"},
  {name:"Mixed Seasonal Bloom",cat:"Mixed",price:699,rating:4.4,reviews:143,emoji:"💐",tint:"#DDEFD9"}
];

const $ = id => document.getElementById(id);
const grid=$("grid"), chips=$("chips"), search=$("search"), badge=$("badge"), countEl=$("count"),
      empty=$("empty"), toast=$("toast"), drawer=$("drawer"), overlay=$("overlay"),
      cartList=$("cartList"), cartEmpty=$("cartEmpty"), totalEl=$("total"), checkout=$("checkout");
let activeCat = "All", toastTimer;
const cart = {}; // product name -> quantity

const stars = r => "★".repeat(Math.round(r)) + "☆".repeat(5 - Math.round(r));
const rupees = n => "₹" + n.toLocaleString("en-IN");
const find = name => products.find(p => p.name === name);

function renderChips(){
  ["All", ...new Set(products.map(p => p.cat))].forEach(c => {
    const b = document.createElement("button");
    b.textContent = c; b.setAttribute("role","tab");
    b.setAttribute("aria-selected", c === activeCat);
    b.onclick = () => { activeCat = c; chips.querySelectorAll("button").forEach(x => x.setAttribute("aria-selected", x === b)); render(); };
    chips.append(b);
  });
}

function render(){
  const q = search.value.trim().toLowerCase();
  const list = products.filter(p => (activeCat === "All" || p.cat === activeCat) &&
    (p.name + p.cat).toLowerCase().includes(q));
  grid.innerHTML = list.map(p => `
    <article class="card">
      <div class="img" style="background:${p.tint}">
        ${p.img ? `<img src="${p.img}" alt="${p.name}" loading="lazy">` : `<span aria-hidden="true">${p.emoji}</span>`}
      </div>
      <div class="body">
        <span class="cat">${p.cat}</span>
        <h3>${p.name}</h3>
        <span class="rating" aria-label="${p.rating} out of 5">${stars(p.rating)} <small>${p.rating} (${p.reviews})</small></span>
        <div class="row">
          <span class="price">${rupees(p.price)}</span>
          <button class="add" data-name="${p.name}">Add to cart</button>
        </div>
      </div>
    </article>`).join("");
  countEl.textContent = `${list.length} item${list.length === 1 ? "" : "s"}`;
  empty.hidden = list.length > 0;
}

function renderCart(){
  const names = Object.keys(cart);
  const count = names.reduce((n, k) => n + cart[k], 0);
  const total = names.reduce((t, k) => t + find(k).price * cart[k], 0);
  badge.textContent = count;
  cartEmpty.hidden = names.length > 0;
  checkout.disabled = names.length === 0;
  totalEl.textContent = rupees(total);
  cartList.innerHTML = names.map(k => { const p = find(k); return `
    <li>
      <div class="thumb" style="background:${p.tint}">${p.emoji}</div>
      <div class="info">
        <b>${p.name}</b>${rupees(p.price * cart[k])}
        <div class="qty">
          <button data-act="dec" data-name="${k}" aria-label="Remove one">−</button>
          <span>${cart[k]}</span>
          <button data-act="inc" data-name="${k}" aria-label="Add one">+</button>
        </div>
      </div>
      <button class="remove" data-act="del" data-name="${k}">Remove</button>
    </li>`; }).join("");
}

function showToast(msg){
  toast.textContent = msg; toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

function openCart(){ drawer.classList.add("open"); drawer.setAttribute("aria-hidden","false"); overlay.hidden = false; }
function closeCart(){ drawer.classList.remove("open"); drawer.setAttribute("aria-hidden","true"); overlay.hidden = true; }

grid.addEventListener("click", e => {
  const btn = e.target.closest(".add");
  if (!btn) return;
  const name = btn.dataset.name;
  cart[name] = (cart[name] || 0) + 1;
  renderCart();
  badge.classList.add("bump");
  setTimeout(() => badge.classList.remove("bump"), 200);
  showToast(`Added ${name} to cart`);
});

cartList.addEventListener("click", e => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const k = btn.dataset.name;
  if (btn.dataset.act === "inc") cart[k]++;
  if (btn.dataset.act === "dec") cart[k]--;
  if (btn.dataset.act === "del" || cart[k] <= 0) delete cart[k];
  renderCart();
});

checkout.addEventListener("click", () => {
  Object.keys(cart).forEach(k => delete cart[k]);
  renderCart(); closeCart();
  showToast("Order placed! Thank you for shopping with BloomCart.");
});

$("cartBtn").addEventListener("click", openCart);
$("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.addEventListener("keydown", e => { if (e.key === "Escape") closeCart(); });
search.addEventListener("input", render);

renderChips(); render(); renderCart();
