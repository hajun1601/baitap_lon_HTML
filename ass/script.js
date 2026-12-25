const defaultProducts = [
  { id:"1",category:"cpu",type:"Bộ vi xử lý",name:"Intel Core i5-14400F",price:4290000,oldPrice:4890000,badge:"GIẢM 12%",brand:"Intel",tags:["CPU","gaming","Intel"],description:"CPU 10 nhân cho gaming và làm việc đa nhiệm.",introduction:"Hiệu năng mạnh mẽ với 10 nhân, phù hợp build PC gaming tầm trung đến cao.",image:"https://images.unsplash.com/photo-1555617981-dac3880eac6e?auto=format&fit=crop&w=800&q=85" },
  { id:"2",category:"gpu",type:"Card đồ họa",name:"ASUS Dual RTX 4060 OC 8GB",price:8290000,oldPrice:8990000,badge:"BÁN CHẠY",brand:"ASUS",tags:["GPU","gaming","ASUS","RTX"],description:"Card đồ họa RTX 4060 8GB cho gaming Full HD.",introduction:"Thiết kế Dual mát mẻ, tối ưu hiệu suất và tiết kiệm điện cho các cấu hình gaming hiện đại.",image:"https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=800&q=85" },
  { id:"3",category:"mainboard",type:"Bo mạch chủ",name:"MSI B760M Gaming Plus WiFi DDR5",price:3290000,oldPrice:3590000,badge:"",brand:"MSI",tags:["mainboard","gaming","DDR5","WiFi"],description:"Mainboard mATX socket LGA1700 hỗ trợ DDR5.",introduction:"Bản phối hợp linh kiện Intel thế hệ mới với WiFi tích hợp và khả năng mở rộng tốt.",image:"https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=85" },
  { id:"4",category:"ram",type:"Bộ nhớ RAM",name:"Kingston Fury Beast RGB 16GB DDR5",price:1490000,oldPrice:1790000,badge:"GIÁ TỐT",brand:"Kingston",tags:["RAM","DDR5","RGB","gaming"],description:"RAM DDR5 16GB 5600MHz với đèn RGB.",introduction:"Tăng tốc đa nhiệm và khả năng phản hồi hệ thống cho PC gaming và sáng tạo.",image:"https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=800&q=85" },
  { id:"5",category:"storage",type:"Ổ cứng SSD",name:"Samsung 990 EVO Plus 1TB NVMe",price:2390000,oldPrice:2690000,badge:"",brand:"Samsung",tags:["SSD","NVMe","PCIe","lưu trữ"],description:"SSD NVMe 1TB tốc độ cao cho hệ điều hành và game.",introduction:"Tốc độ đọc ghi nhanh, độ bền tốt và thiết kế gọn nhẹ cho cả máy tính để bàn lẫn laptop.",image:"https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=85" },
  { id:"6",category:"cpu",type:"Bộ vi xử lý",name:"AMD Ryzen 5 7600",price:4990000,oldPrice:5490000,badge:"HOT",brand:"AMD",tags:["CPU","gaming","AMD","AM5"],description:"CPU AM5 6 nhân 12 luồng cho hiệu năng cân bằng.",introduction:"Kiến trúc hiện đại, hiệu năng gaming mạnh và đủ sức cho công việc sáng tạo cơ bản.",image:"https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=800&q=85" },
  { id:"7",category:"gpu",type:"Card đồ họa",name:"Gigabyte RTX 3060 Gaming OC 12GB",price:7490000,oldPrice:8190000,badge:"",brand:"Gigabyte",tags:["GPU","gaming","Gigabyte","RTX"],description:"Card RTX 3060 12GB ổn định cho gaming 1080p.",introduction:"Dung lượng VRAM 12GB, hệ thống tản nhiệt Gaming OC và hiệu suất bền bỉ.",image:"https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=800&q=85" },
  { id:"8",category:"storage",type:"Ổ cứng SSD",name:"WD Black SN770 1TB NVMe",price:1890000,oldPrice:2190000,badge:"",brand:"Western Digital",tags:["SSD","NVMe","WD","lưu trữ"],description:"SSD NVMe 1TB tối ưu cho gaming và tải dữ liệu.",introduction:"Tốc độ cao, thiết kế không dây buộc, phù hợp làm ổ game hoặc nâng cấp laptop.",image:"https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=85" },
  { id:"9",category:"psu",type:"Nguồn máy tính",name:"Corsair RM750e 750W 80 Plus Gold",price:2490000,oldPrice:2790000,badge:"CHÍNH HÃNG",brand:"Corsair",tags:["PSU","750W","Gold","Corsair"],description:"Nguồn máy tính 750W hiệu suất 80 Plus Gold.",introduction:"Nguồn ổn định, quạt 120mm êm ái và đầy đủ bảo vệ cho cấu hình PC tầm trung.",image:"https://images.unsplash.com/photo-1585792180666-f7347c490ee2?auto=format&fit=crop&w=800&q=85" },
  { id:"10",category:"case",type:"Vỏ máy tính",name:"Cooler Master MasterBox Q300L",price:990000,oldPrice:1290000,badge:"DỄ UPGRADE",brand:"Cooler Master",tags:["Case","mATX","Cooler Master","airflow"],description:"Case mATX nhỏ gọn với luồng khí tốt.",introduction:"Thiết kế linh hoạt, dễ dàng lắp đặt và nâng cấp linh kiện trong không gian compact.",image:"https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=800&q=85" },
  { id:"11",category:"cooler",type:"Tản nhiệt",name:"DeepCool AK400 Air Cooler",price:690000,oldPrice:790000,badge:"HỜI",brand:"DeepCool",tags:["Cooler","tản khí","DeepCool","120mm"],description:"Tản nhiệt khí hiệu năng cao cho CPU.",introduction:"Quạt 120mm 4-pin, cánh quạt tối ưu luồng khí và giữ CPU hoạt động ổn định.",image:"https://images.unsplash.com/photo-1591238372338-22d30c883a86?auto=format&fit=crop&w=800&q=85" },
  { id:"12",category:"laptop",type:"Laptop gaming",name:"ASUS TUF Gaming F15",price:21990000,oldPrice:23990000,badge:"MỚI",brand:"ASUS",tags:["Laptop","gaming","ASUS","TUF"],description:"Laptop gaming hiệu năng mạnh với màn hình 144Hz.",introduction:"Thiết kế bền bỉ, vi xử lý mạnh và card đồ họa rời phù hợp game, học tập và làm việc.",image:"https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=85" },
  { id:"13",category:"laptop",type:"Laptop văn phòng",name:"Lenovo ThinkPad E14 Gen 5",price:16990000,oldPrice:18990000,badge:"DOANH NHÂN",brand:"Lenovo",tags:["Laptop","văn phòng","Lenovo","ThinkPad"],description:"Laptop bền bỉ cho công việc văn phòng.",introduction:"Bàn phím thoải mái, pin ổn định và thiết kế chuyên nghiệp cho môi trường làm việc.",image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=85" },
  { id:"14",category:"other",type:"Màn hình",name:"LG UltraGear 27GN600 27 inch",price:4990000,oldPrice:5490000,badge:"144Hz",brand:"LG",tags:["Màn hình","gaming","144Hz","IPS"],description:"Màn hình gaming IPS 27 inch 144Hz.",introduction:"Thời gian phản hồi nhanh, hình ảnh màu sắc tốt và độ mượt cao khi chơi game.",image:"https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=85" },
  { id:"15",category:"other",type:"Bàn phím cơ",name:"Logitech G Pro TKL Mechanical",price:2590000,oldPrice:2890000,badge:"ESPORTS",brand:"Logitech",tags:["Bàn phím","TKL","gaming","mechanical"],description:"Bàn phím cơ TKL tốc độ phản hồi cao.",introduction:"Thiết kế nhỏ gọn dành cho esports, hành trình phím chính xác và đèn RGB.",image:"https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=85" }
];
let products = defaultProducts;
try {
  const storedValue = localStorage.getItem("nanallyCustomProducts");
  if (storedValue !== null) {
    const managedProducts = JSON.parse(storedValue);
    if (Array.isArray(managedProducts)) {
      const existingIds = new Set(managedProducts.map(item => String(item.id)));
      products = [
        ...managedProducts,
        ...defaultProducts.filter(item => !existingIds.has(String(item.id)))
      ];
    }
  }
} catch (error) {
  products = defaultProducts;
}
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
    const tags = Array.isArray(product.tags) ? product.tags.join(" ") : "";
    const searchable = [
      product.name,
      product.type,
      product.category,
      product.brand,
      product.badge,
      tags
    ].join(" ");
    const queryMatches = searchable.toLocaleLowerCase("vi").includes(query);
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
        ${product.badge ? `<span class="badge">${product.badge}</span>` : ""}
        <button class="favorite" aria-label="Thêm ${product.name} vào yêu thích" aria-pressed="false">♡</button>
        <a class="product-image-link" href="sanpham.html?id=${encodeURIComponent(product.id)}" aria-label="Xem ${product.name}">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
        </a>
      </div>
      <div class="product-info">
        <div class="product-type">${product.type}</div>
        <div class="product-name"><a href="sanpham.html?id=${encodeURIComponent(product.id)}">${product.name}</a></div>
        ${product.brand ? `<div class="product-brand">${product.brand}</div>` : ""}
        ${Array.isArray(product.tags) && product.tags.length
          ? `<div class="product-tags">${product.tags.map(tag => `<span>${tag}</span>`).join("")}</div>`
          : ""}
        <div class="price-row"><span class="price">${money(product.price)}</span><span class="old-price">${money(product.oldPrice)}</span></div>
        <div class="stock">✓ Còn hàng</div>
        <a class="quote-link" href="#contactModal" data-contact-trigger>☎ &nbsp; Liên hệ báo giá</a>
      </div>
    </article>`).join("");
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
function openContactModal() {
  contactModal.classList.add("open");
}
function closeContactModal() {
  contactModal.classList.remove("open");
}
document.addEventListener("click", event => {
  const trigger = event.target.closest("[data-contact-trigger]");
  if (trigger) {
    event.preventDefault();
    const productCard = trigger.closest(".product-card");
    const context = productCard ? productCard.querySelector(".product-name")?.textContent.trim() : "";
    document.getElementById("contactContext").textContent = context
      ? `Bạn đang quan tâm: ${context}`
      : "Chọn kênh để được tư vấn và nhận báo giá.";
    document.getElementById("zaloContactLink").href =
      "https://zalo.me/0866758960" + (context ? "?text=" + encodeURIComponent("Xin tư vấn sản phẩm: " + context) : "");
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

grid.addEventListener("error", event => {
  if (event.target.tagName === "IMG") event.target.remove();
}, true);
renderProducts();
