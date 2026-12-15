const products = [
  { id: 1, category: "cpu", type: "Bộ vi xử lý", name: "Intel Core i5-14400F — 10 nhân, hiệu năng gaming mạnh mẽ", price: 4290000, oldPrice: 4890000, rating: "★★★★★", reviews: 128, badge: "GIẢM 12%", icon: "⚡", image: "https://images.unsplash.com/photo-1555617981-dac3880eac6e?auto=format&fit=crop&w=600&q=80" },
  { id: 2, category: "gpu", type: "Card đồ họa", name: "ASUS Dual GeForce RTX 4060 OC 8GB — mát mẻ, mạnh mẽ", price: 8290000, oldPrice: 8990000, rating: "★★★★★", reviews: 86, badge: "BÁN CHẠY", icon: "🎮", image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=600&q=80" },
  { id: 3, category: "mainboard", type: "Bo mạch chủ", name: "MSI B760M Gaming Plus WiFi DDR5 — kết nối thế hệ mới", price: 3290000, oldPrice: 3590000, rating: "★★★★☆", reviews: 54, badge: "", icon: "🔌", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80" },
  { id: 4, category: "ram", type: "Bộ nhớ RAM", name: "Kingston Fury Beast RGB 16GB DDR5 5600MHz", price: 1490000, oldPrice: 1790000, rating: "★★★★★", reviews: 73, badge: "GIÁ TỐT", icon: "💾", image: "https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=600&q=80" },
  { id: 5, category: "storage", type: "Ổ cứng SSD", name: "Samsung 990 EVO Plus 1TB NVMe PCIe Gen 4.0", price: 2390000, oldPrice: 2690000, rating: "★★★★★", reviews: 91, badge: "", icon: "📀", image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=600&q=80" },
  { id: 6, category: "cpu", type: "Bộ vi xử lý", name: "AMD Ryzen 5 7600 — 6 nhân 12 luồng, socket AM5", price: 4990000, oldPrice: 5490000, rating: "★★★★★", reviews: 64, badge: "HOT", icon: "⚡", image: "https://images.unsplash.com/photo-1555617981-dac3880eac6e?auto=format&fit=crop&w=600&q=80" },
  { id: 7, category: "gpu", type: "Card đồ họa", name: "Gigabyte GeForce RTX 3060 Gaming OC 12GB", price: 7490000, oldPrice: 8190000, rating: "★★★★☆", reviews: 112, badge: "", icon: "🎮", image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=600&q=80" },
  { id: 8, category: "storage", type: "Ổ cứng SSD", name: "WD Black SN770 1TB NVMe — tốc độ đọc 5.150 MB/s", price: 1890000, oldPrice: 2190000, rating: "★★★★★", reviews: 47, badge: "", icon: "📀", image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=600&q=80" }
];
const money = value => new Intl.NumberFormat("vi-VN").format(value) + "₫";
const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const resultCaption = document.getElementById("resultCaption");
let activeCategory = "all";

function renderProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase("vi");
  let shown = products.filter(product => {
    const categoryMatches = activeCategory === "all" || product.category === activeCategory;
    const queryMatches = (product.name + " " + product.type).toLocaleLowerCase("vi").includes(query);
    return categoryMatches && queryMatches;
  });
  if (sortSelect.value === "low") shown = shown.slice().sort((a, b) => a.price - b.price);
  if (sortSelect.value === "high") shown = shown.slice().sort((a, b) => b.price - a.price);
  resultCaption.textContent = query ? `Tìm thấy ${shown.length} sản phẩm phù hợp` : `${shown.length} linh kiện được khách hàng yêu thích`;
  if (!shown.length) {
    grid.innerHTML = '<div class="empty">Chưa tìm thấy sản phẩm phù hợp. Hãy thử từ khóa khác nhé.</div>';
    return;
  }
  grid.innerHTML = shown.map(product => `
    <article class="product-card">
      <div class="product-image">
        <span class="product-fallback" aria-hidden="true">${product.icon}</span>
        ${product.badge ? `<span class="badge">${product.badge}</span>` : ""}
        <button class="favorite" aria-label="Thêm ${product.name} vào yêu thích" aria-pressed="false">♡</button>
        <img src="${product.image}" alt="${product.name}" loading="lazy">
      </div>
      <div class="product-info">
        <div class="product-type">${product.type}</div>
        <div class="product-name">${product.name}</div>
        <div class="rating">${product.rating}<span>(${product.reviews} đánh giá)</span></div>
        <div class="price-row"><span class="price">${money(product.price)}</span><span class="old-price">${money(product.oldPrice)}</span></div>
        <div class="stock">✓ Còn hàng</div>
        <a class="quote-link" href="#contactModal" data-contact-trigger>☎ &nbsp; Liên hệ báo giá</a>
      </div>
    </article>`).join("");
  grid.querySelectorAll(".product-image img").forEach(image => {
    const hideFallback = () => {
      const fallback = image.parentElement.querySelector(".product-fallback");
      if (fallback) fallback.hidden = true;
    };
    image.addEventListener("load", hideFallback, { once: true });
    if (image.complete && image.naturalWidth > 0) hideFallback();
  });
}

function setCategory(category) {
  activeCategory = category;
  document.querySelectorAll(".category").forEach(button => button.classList.toggle("selected", button.dataset.category === category));
  renderProducts();
  document.getElementById("products").scrollIntoView({ behavior: "smooth", block: "start" });
}

document.getElementById("categoryList").addEventListener("click", event => {
  const button = event.target.closest(".category");
  if (button) setCategory(button.dataset.category);
});
grid.addEventListener("click", event => {
  const favorite = event.target.closest(".favorite");
  if (favorite) {
    const liked = favorite.getAttribute("aria-pressed") !== "true";
    favorite.setAttribute("aria-pressed", String(liked));
    favorite.classList.toggle("liked", liked);
    favorite.textContent = liked ? "♥" : "♡";
  }
});
searchInput.addEventListener("input", renderProducts);
document.getElementById("searchForm").addEventListener("submit", event => {
  event.preventDefault();
  renderProducts();
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
});
sortSelect.addEventListener("change", renderProducts);

const categoryMenu = document.querySelector(".nav-category");
if (categoryMenu) {
  const categoryMenuList = document.getElementById("categoryMenuList");
  const categoryDetail = document.getElementById("categoryDetail");
  const categoryDetailData = {
    laptop: {
      title: "Laptop",
      intro: "Chọn theo thương hiệu, nhu cầu hoặc khoảng giá.",
      groups: [
        { title: "Thương hiệu", items: ["ASUS", "Acer", "Lenovo", "HP", "Dell", "MSI"] },
        { title: "Nhu cầu sử dụng", items: ["Laptop văn phòng", "Laptop học tập", "Laptop đồ họa", "Laptop gaming"] },
        { title: "Khoảng giá", items: ["Dưới 15 triệu", "15 – 25 triệu", "25 – 40 triệu", "Trên 40 triệu"] }
      ]
    },
    "laptop-gaming": {
      title: "Laptop Gaming",
      intro: "Khám phá laptop gaming theo hãng và tầm giá.",
      groups: [
        { title: "Thương hiệu", items: ["ASUS TUF / ROG", "Acer Nitro / Predator", "Lenovo LOQ / Legion", "MSI", "HP Victus / Omen"] },
        { title: "Khoảng giá", items: ["Dưới 20 triệu", "20 – 30 triệu", "30 – 45 triệu", "Trên 45 triệu"] }
      ]
    },
    components: {
      title: "Mainboard, CPU, VGA",
      intro: "Sản phẩm đang có trên cửa hàng — chọn linh kiện để lọc danh sách.",
      productCategories: [
        { title: "CPU", category: "cpu" },
        { title: "Card đồ họa", category: "gpu" },
        { title: "Mainboard", category: "mainboard" }
      ]
    },
    "case-power-cooling": {
      title: "Case, Nguồn, Tản",
      intro: "Chọn nhóm linh kiện hoặc thương hiệu bạn quan tâm.",
      groups: [
        { title: "Linh kiện", items: ["Case máy tính", "Nguồn máy tính", "Tản nhiệt khí", "Tản nhiệt nước"] },
        { title: "Thương hiệu", items: ["Corsair", "Cooler Master", "DeepCool", "Lian Li"] }
      ]
    },
    "memory-storage": {
      title: "Ổ cứng, RAM, Thẻ nhớ",
      intro: "Các sản phẩm RAM và SSD hiện có được hiển thị kèm giá.",
      productCategories: [
        { title: "RAM", category: "ram" },
        { title: "Ổ cứng SSD", category: "storage" }
      ],
      groups: [{ title: "Loại sản phẩm", items: ["Thẻ nhớ", "USB"] }]
    },
    audio: {
      title: "Loa, Micro, Webcam",
      intro: "Chọn thiết bị âm thanh hoặc phụ kiện họp trực tuyến.",
      groups: [
        { title: "Danh mục", items: ["Loa máy tính", "Micro", "Webcam"] },
        { title: "Thương hiệu", items: ["Logitech", "JBL", "Razer", "HyperX"] }
      ]
    },
    monitor: {
      title: "Màn hình",
      intro: "Chọn thương hiệu hoặc nhu cầu sử dụng.",
      groups: [
        { title: "Thương hiệu", items: ["ASUS", "AOC", "LG", "Samsung", "MSI"] },
        { title: "Nhu cầu", items: ["Văn phòng", "Gaming", "Đồ họa"] },
        { title: "Kích thước", items: ["24 inch", "27 inch", "Trên 27 inch"] }
      ]
    },
    keyboard: {
      title: "Bàn phím",
      intro: "Chọn loại bàn phím hoặc thương hiệu.",
      groups: [
        { title: "Loại bàn phím", items: ["Bàn phím cơ", "Bàn phím văn phòng", "Bàn phím không dây"] },
        { title: "Thương hiệu", items: ["Logitech", "Akko", "Razer", "DareU"] }
      ]
    },
    mouse: {
      title: "Chuột + Lót chuột",
      intro: "Chọn phụ kiện theo kiểu kết nối hoặc thương hiệu.",
      groups: [
        { title: "Danh mục", items: ["Chuột gaming", "Chuột văn phòng", "Lót chuột"] },
        { title: "Thương hiệu", items: ["Logitech", "Razer", "Corsair", "DareU"] }
      ]
    },
    headphones: {
      title: "Tai nghe",
      intro: "Chọn tai nghe theo nhu cầu hoặc thương hiệu.",
      groups: [
        { title: "Nhu cầu", items: ["Tai nghe gaming", "Tai nghe không dây", "Tai nghe văn phòng"] },
        { title: "Thương hiệu", items: ["Logitech", "HyperX", "Razer", "Sony"] }
      ]
    },
    "desk-chair": {
      title: "Ghế - Bàn",
      intro: "Chọn sản phẩm cho góc làm việc và chơi game.",
      groups: [
        { title: "Danh mục", items: ["Ghế gaming", "Ghế công thái học", "Bàn gaming", "Bàn nâng hạ"] },
        { title: "Thương hiệu", items: ["E-Dra", "DXRacer", "Corsair"] }
      ]
    },
    "software-network": {
      title: "Phần mềm, mạng",
      intro: "Chọn phần mềm hoặc thiết bị kết nối mạng.",
      groups: [
        { title: "Danh mục", items: ["Thiết bị Wi-Fi", "Router", "Bản quyền phần mềm", "Thiết bị mạng"] },
        { title: "Thương hiệu", items: ["TP-Link", "ASUS", "D-Link", "Microsoft"] }
      ]
    },
    "accessories-console": {
      title: "Phụ kiện - Console",
      intro: "Khám phá phụ kiện chơi game và máy console.",
      groups: [
        { title: "Danh mục", items: ["Tay cầm chơi game", "PlayStation", "Xbox", "Nintendo"] },
        { title: "Thương hiệu", items: ["Sony", "Microsoft", "Nintendo", "8BitDo"] }
      ]
    },
    used: {
      title: "Hàng cũ",
      intro: "Linh kiện đã qua sử dụng sẽ được cập nhật theo tình trạng hàng.",
      groups: [{ title: "Danh mục", items: ["CPU cũ", "Card đồ họa cũ", "Laptop cũ", "Màn hình cũ"] }]
    },
    services: {
      title: "Dịch vụ và thông tin khác",
      intro: "Các dịch vụ hỗ trợ khách hàng của Nanally PC.",
      groups: [{ title: "Hỗ trợ", items: ["Bảo hành", "Sửa chữa máy tính", "Tư vấn Build PC", "Giao hàng"] }]
    }
  };

  const escapeMenuText = value => String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);

  function clearCategoryDetail() {
    categoryMenu.classList.remove("has-active");
    categoryDetail.hidden = true;
    categoryMenuList.querySelectorAll(".is-active").forEach(item => item.classList.remove("is-active"));
  }

  function showCategoryDetail(key) {
    const config = categoryDetailData[key];
    if (!config) return;

    categoryMenu.classList.add("has-active");
    categoryMenuList.querySelectorAll(".category-menu-item").forEach(item => {
      item.classList.toggle("is-active", item.dataset.menuCategory === key);
    });

    const groups = (config.productCategories || []).map(group => ({
      title: group.title,
      items: products.filter(product => product.category === group.category).map(product => ({
        label: product.name,
        detail: money(product.price),
        category: group.category
      }))
    })).concat(config.groups || []);

    categoryDetail.hidden = false;
    categoryDetail.innerHTML = `
      <button class="category-detail-back" type="button">‹ Tất cả danh mục</button>
      <h2>${escapeMenuText(config.title)}</h2>
      <p class="category-detail-intro">${escapeMenuText(config.intro)}</p>
      <div class="category-detail-groups">
        ${groups.map(group => `
          <div class="category-detail-group">
            <h3>${escapeMenuText(group.title)}</h3>
            <ul>${group.items.map(item => {
              const label = typeof item === "string" ? item : item.label;
              const detail = typeof item === "string" ? "" : item.detail;
              const category = typeof item === "string" ? "" : item.category;
              const href = category ? "#products" : `404.html?category=${encodeURIComponent(`${config.title} - ${label}`)}`;
              return `<li><a href="${href}"${category ? ` data-filter-category="${category}"` : ""}><span>${escapeMenuText(label)}</span>${detail ? `<small>${escapeMenuText(detail)}</small>` : ""}</a></li>`;
            }).join("")}</ul>
          </div>`).join("")}
      </div>`;
  }

  categoryMenu.addEventListener("mouseenter", () => {
    categoryMenu.classList.add("is-hovered");
    if (!categoryMenu.open) {
      categoryMenu.dataset.hoverOpened = "true";
      categoryMenu.open = true;
    }
  });
  categoryMenu.addEventListener("mouseleave", () => {
    categoryMenu.classList.remove("is-hovered");
    if (categoryMenu.dataset.hoverOpened === "true") {
      delete categoryMenu.dataset.hoverOpened;
      categoryMenu.open = false;
    }
  });
  categoryMenu.querySelector("summary").addEventListener("click", event => {
    if (categoryMenu.dataset.hoverOpened === "true") {
      event.preventDefault();
      delete categoryMenu.dataset.hoverOpened;
    }
  });
  categoryMenuList.addEventListener("pointerover", event => {
    if (event.pointerType === "touch" || window.matchMedia("(max-width: 760px)").matches) return;
    const item = event.target.closest("[data-menu-category]");
    if (item) showCategoryDetail(item.dataset.menuCategory);
  });
  categoryMenuList.addEventListener("focusin", event => {
    const item = event.target.closest("[data-menu-category]");
    if (item) showCategoryDetail(item.dataset.menuCategory);
  });
  categoryMenu.addEventListener("click", event => {
    const categoryButton = event.target.closest("[data-menu-category]");
    if (categoryButton) {
      showCategoryDetail(categoryButton.dataset.menuCategory);
      return;
    }

    if (event.target.closest(".category-detail-back")) {
      clearCategoryDetail();
      return;
    }

    const filterLink = event.target.closest("[data-filter-category]");
    if (filterLink) {
      event.preventDefault();
      setCategory(filterLink.dataset.filterCategory);
      categoryMenu.open = false;
      categoryMenu.classList.remove("is-hovered");
    }
  });
  categoryMenu.addEventListener("toggle", () => {
    document.body.classList.toggle("category-menu-open", categoryMenu.open);
    if (!categoryMenu.open) {
      delete categoryMenu.dataset.hoverOpened;
      clearCategoryDetail();
    }
  });
  document.addEventListener("click", event => {
    if (categoryMenu.open && (event.target === categoryMenu || !categoryMenu.contains(event.target))) {
      categoryMenu.open = false;
    }
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && (categoryMenu.open || categoryMenu.classList.contains("is-hovered"))) {
      categoryMenu.open = false;
      delete categoryMenu.dataset.hoverOpened;
      categoryMenu.classList.remove("is-hovered");
      clearCategoryDetail();
      categoryMenu.querySelector("summary").focus();
    }
  });
}

const contactModal = document.getElementById("contactModal");
const contactForm = document.getElementById("contactForm");
function openContactModal() {
  contactModal.classList.add("open");
  document.getElementById("contactName").focus();
}
function closeContactModal() {
  contactModal.classList.remove("open");
}
document.addEventListener("click", event => {
  const trigger = event.target.closest("[data-contact-trigger]");
  if (trigger) {
    event.preventDefault();
    openContactModal();
  }
});
document.querySelector("[data-close-contact]").addEventListener("click", closeContactModal);
contactModal.addEventListener("click", event => {
  if (event.target === contactModal) closeContactModal();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeContactModal();
});
contactForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  const formData = new FormData(contactForm);
  const message = [
    `Họ và tên: ${formData.get("name")}`,
    `Email: ${formData.get("email")}`,
    `Số điện thoại: ${formData.get("phone")}`,
    `Địa chỉ: ${formData.get("address")}`
  ].join("\n");
  const subject = encodeURIComponent("Yêu cầu tư vấn và báo giá — Nanally PC - Computer");
  window.location.href = `mailto:hello@gearhub.vn?subject=${subject}&body=${encodeURIComponent(message)}`;
});

grid.addEventListener("error", event => {
  if (event.target.tagName === "IMG") event.target.remove();
}, true);
renderProducts();
