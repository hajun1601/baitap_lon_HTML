const parts = {
  cpu: [
    { name: "Intel Core i5-14400F", price: 4290000 },
    { name: "AMD Ryzen 5 7600", price: 4990000 }
  ],
  mainboard: [
    { name: "MSI B760M Gaming Plus WiFi DDR5", price: 3290000 },
    { name: "Gigabyte B650M Gaming WiFi", price: 3590000 }
  ],
  ram: [
    { name: "Kingston Fury Beast RGB 16GB DDR5 5600MHz", price: 1490000 },
    { name: "Kingston Fury Beast 32GB DDR5 5600MHz", price: 2690000 }
  ],
  gpu: [
    { name: "Gigabyte GeForce RTX 3060 Gaming OC 12GB", price: 7490000 },
    { name: "ASUS Dual GeForce RTX 4060 OC 8GB", price: 8290000 }
  ],
  storage: [
    { name: "WD Black SN770 1TB NVMe", price: 1890000 },
    { name: "Samsung 990 EVO Plus 1TB NVMe", price: 2390000 }
  ],
  psu: [
    { name: "Nguồn 650W 80 Plus Bronze", price: 1290000 },
    { name: "Nguồn 750W 80 Plus Gold", price: 2190000 }
  ],
  case: [
    { name: "Vỏ case mATX mặt kính", price: 990000 },
    { name: "Vỏ case ATX airflow", price: 1590000 }
  ],
  cooler: [
    { name: "Tản nhiệt khí tower 120mm", price: 590000 },
    { name: "Tản nhiệt nước AIO 240mm", price: 1890000 }
  ]
};

const money = value => new Intl.NumberFormat("vi-VN").format(value) + "₫";
const selects = Array.from(document.querySelectorAll("[data-part]"));
const summaryList = document.getElementById("summaryList");
const totalPrice = document.getElementById("totalPrice");
const selectionCount = document.getElementById("selectionCount");

function renderBuild() {
  const selected = selects
    .map(select => {
      const option = select.selectedOptions[0];
      return option && option.value !== "" ? {
        label: select.closest(".part-row").querySelector("strong").textContent,
        name: option.textContent,
        price: Number(option.value)
      } : null;
    })
    .filter(Boolean);

  const total = selected.reduce((sum, item) => sum + item.price, 0);
  totalPrice.textContent = money(total);
  selectionCount.textContent = selected.length
    ? `Đã chọn ${selected.length}/${selects.length} linh kiện`
    : "Chưa chọn linh kiện";
  summaryList.innerHTML = selected.length
    ? selected.map(item => `<li><span><small>${item.label}</small>${item.name}</span><strong>${money(item.price)}</strong></li>`).join("")
    : '<li class="summary-empty">Các linh kiện bạn chọn sẽ hiện ở đây.</li>';
}

selects.forEach(select => {
  const options = parts[select.dataset.part];
  select.innerHTML = '<option value="">Không chọn</option>' +
    options.map(part => `<option value="${part.price}">${part.name} — ${money(part.price)}</option>`).join("");
  select.addEventListener("change", renderBuild);
});

document.getElementById("resetBuild").addEventListener("click", () => {
  selects.forEach(select => { select.value = ""; });
  renderBuild();
});

const buildContactModal = document.getElementById("buildContactModal");
const buildContactButton = document.getElementById("buildContactButton");
const buildContactSummary = document.getElementById("buildContactSummary");

function openBuildContact() {
  const selected = Array.from(selects)
    .map((select, index) => select.value !== ""
      ? selects[index].closest(".part-row").querySelector("strong").textContent + ": " + select.selectedOptions[0].textContent
      : "")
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
