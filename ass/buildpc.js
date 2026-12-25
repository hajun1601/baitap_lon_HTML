const STORAGE_KEY = "nanallyCustomProducts";
const fallbackParts = {
  cpu: [],
  mainboard: [],
  ram: [],
  gpu: [],
  storage: [],
  psu: [],
  case: [],
  cooler: []
};
const defaultManagedProducts = [
  { id:"1",category:"cpu",name:"Intel Core i5-14400F",brand:"Intel",price:4290000 },
  { id:"2",category:"gpu",name:"ASUS Dual RTX 4060 OC 8GB",brand:"ASUS",price:8290000 },
  { id:"3",category:"mainboard",name:"MSI B760M Gaming Plus WiFi DDR5",brand:"MSI",price:3290000 },
  { id:"4",category:"ram",name:"Kingston Fury Beast RGB 16GB DDR5",brand:"Kingston",price:1490000 },
  { id:"5",category:"storage",name:"Samsung 990 EVO Plus 1TB NVMe",brand:"Samsung",price:2390000 },
  { id:"6",category:"cpu",name:"AMD Ryzen 5 7600",brand:"AMD",price:4990000 },
  { id:"7",category:"gpu",name:"Gigabyte RTX 3060 Gaming OC 12GB",brand:"Gigabyte",price:7490000 },
  { id:"8",category:"storage",name:"WD Black SN770 1TB NVMe",brand:"Western Digital",price:1890000 },
  { id:"9",category:"psu",name:"Corsair RM750e 750W 80 Plus Gold",brand:"Corsair",price:2490000 },
  { id:"10",category:"case",name:"Cooler Master MasterBox Q300L",brand:"Cooler Master",price:990000 },
  { id:"11",category:"cooler",name:"DeepCool AK400 Air Cooler",brand:"DeepCool",price:690000 },
  { id:"12",category:"laptop",name:"ASUS TUF Gaming F15",brand:"ASUS",price:21990000 },
  { id:"13",category:"laptop",name:"Lenovo ThinkPad E14 Gen 5",brand:"Lenovo",price:16990000 },
  { id:"14",category:"other",name:"LG UltraGear 27GN600 27 inch",brand:"LG",price:4990000 },
  { id:"15",category:"other",name:"Logitech G Pro TKL Mechanical",brand:"Logitech",price:2590000 }
];

function getManagedProducts() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(stored)) return defaultManagedProducts;
    const existingIds = new Set(stored.map(item => String(item.id)));
    return [
      ...stored,
      ...defaultManagedProducts.filter(item => !existingIds.has(String(item.id)))
    ];
  } catch (error) {
    return [];
  }
}

function getPartsByCategory(products) {
  const parts = { ...fallbackParts };

  products.forEach(product => {
    const category = String(product.category || "").toLowerCase();
    if (!Object.prototype.hasOwnProperty.call(parts, category)) return;
    if (!Number.isFinite(Number(product.price)) || Number(product.price) < 0) return;

    parts[category].push({
      id: product.id,
      name: product.name,
      brand: product.brand || "",
      price: Number(product.price),
      image: product.image || ""
    });
  });

  return parts;
}

const money = value => new Intl.NumberFormat("vi-VN").format(value) + "₫";
const selects = Array.from(document.querySelectorAll("[data-part]"));
const summaryList = document.getElementById("summaryList");
const totalPrice = document.getElementById("totalPrice");
const selectionCount = document.getElementById("selectionCount");
const parts = getPartsByCategory(getManagedProducts());

function renderBuild() {
  const selected = selects
    .map(select => {
      const option = select.selectedOptions[0];
      return option && option.value !== "" ? {
        label: select.closest(".part-row").querySelector("strong").textContent,
        name: option.dataset.name || option.textContent,
        price: Number(option.value),
        productId: option.dataset.productId || ""
      } : null;
    })
    .filter(Boolean);

  const total = selected.reduce((sum, item) => sum + item.price, 0);
  totalPrice.textContent = money(total);
  selectionCount.textContent = selected.length
    ? `Đã chọn ${selected.length}/${selects.length} linh kiện`
    : "Chưa chọn linh kiện";
  summaryList.innerHTML = selected.length
    ? selected.map(item => `
      <li>
        <span><small>${item.label}</small>${item.name}</span>
        <strong>${money(item.price)}</strong>
      </li>`).join("")
    : '<li class="summary-empty">Các linh kiện bạn chọn sẽ hiện ở đây.</li>';
}

selects.forEach(select => {
  const category = select.dataset.part;
  const options = parts[category] || [];
  select.innerHTML = '<option value="">Không chọn</option>' +
    options.map(part => {
      const label = part.brand ? `${part.brand} ${part.name}` : part.name;
      return `<option value="${part.price}" data-name="${escapeAttribute(label)}" data-product-id="${escapeAttribute(part.id)}">${escapeHTML(label)} — ${money(part.price)}</option>`;
    }).join("");

  if (!options.length) {
    select.insertAdjacentHTML("beforeend", '<option value="" disabled>Chưa có sản phẩm trong danh mục này</option>');
  }

  select.addEventListener("change", renderBuild);
});

function escapeHTML(value) {
  return String(value || "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function escapeAttribute(value) {
  return escapeHTML(value);
}

document.getElementById("resetBuild").addEventListener("click", () => {
  selects.forEach(select => { select.value = ""; });
  renderBuild();
});

const buildContactModal = document.getElementById("buildContactModal");
const buildContactButton = document.getElementById("buildContactButton");
const buildContactSummary = document.getElementById("buildContactSummary");

function openBuildContact() {
  const selected = Array.from(selects)
    .map(select => {
      if (select.value === "") return "";
      const label = select.closest(".part-row").querySelector("strong").textContent;
      return `${label}: ${select.selectedOptions[0].dataset.name || select.selectedOptions[0].textContent}`;
    })
    .filter(Boolean);

  if (!selected.length) {
    buildContactSummary.innerHTML = "Chưa chọn linh kiện nào.<strong>Tổng tạm tính: " + totalPrice.textContent + "</strong>";
  } else {
    buildContactSummary.innerHTML = selected.join("<br>") + "<strong>Tổng tạm tính: " + totalPrice.textContent + "</strong>";
  }

  const message = [
    "Xin tư vấn cấu hình PC:",
    ...selected,
    "Tổng tạm tính: " + totalPrice.textContent
  ].join("\n");

  document.getElementById("buildZaloLink").href =
    "https://zalo.me/0866758960?text=" + encodeURIComponent(message);
  document.getElementById("buildFacebookLink").href =
    "https://www.facebook.com/wibusimp1s";

  buildContactModal.classList.add("open");
}

function closeBuildContact() {
  buildContactModal.classList.remove("open");
}

buildContactButton.addEventListener("click", openBuildContact);
document.querySelector("[data-close-build-contact]").addEventListener("click", closeBuildContact);
buildContactModal.addEventListener("click", event => {
  if (event.target === buildContactModal) closeBuildContact();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeBuildContact();
});

renderBuild();
