const PRODUCT_KEY = "nanallyCustomProducts";
const POST_KEY = "nanallyPosts";

const defaultProducts = [
  { id:"1",category:"cpu",type:"Bộ vi xử lý",name:"Intel Core i5-14400F",price:4290000,oldPrice:4890000,badge:"GIẢM 12%",brand:"Intel",tags:["CPU","gaming","Intel"],description:"CPU 10 nhân cho gaming và làm việc đa nhiệm.",introduction:"Hiệu năng mạnh mẽ với 10 nhân, phù hợp build PC gaming tầm trung đến cao.",image:"https://images.unsplash.com/photo-1555617981-dac3880eac6e?auto=format&fit=crop&w=800&q=85" },
  { id:"2",category:"gpu",type:"Card đồ họa",name:"ASUS Dual RTX 4060 OC 8GB",price:8290000,oldPrice:8990000,badge:"BÁN CHẠY",brand:"ASUS",tags:["GPU","gaming","ASUS","RTX"],description:"Card đồ họa RTX 4060 8GB cho gaming Full HD.",introduction:"Thiết kế Dual mát mẻ, tối ưu hiệu suất và tiết kiệm điện cho cấu hình gaming hiện đại.",image:"https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=800&q=85" },
  { id:"3",category:"mainboard",type:"Bo mạch chủ",name:"MSI B760M Gaming Plus WiFi DDR5",price:3290000,oldPrice:3590000,badge:"",brand:"MSI",tags:["mainboard","gaming","DDR5","WiFi"],description:"Mainboard mATX socket LGA1700 hỗ trợ DDR5.",introduction:"Phối hợp linh kiện Intel thế hệ mới với WiFi tích hợp và khả năng mở rộng tốt.",image:"https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=85" },
  { id:"4",category:"ram",type:"Bộ nhớ RAM",name:"Kingston Fury Beast RGB 16GB DDR5",price:1490000,oldPrice:1790000,badge:"GIÁ TỐT",brand:"Kingston",tags:["RAM","DDR5","RGB","gaming"],description:"RAM DDR5 16GB 5600MHz với đèn RGB.",introduction:"Tăng tốc đa nhiệm và khả năng phản hồi hệ thống cho PC gaming và sáng tạo.",image:"https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=800&q=85" },
  { id:"5",category:"storage",type:"Ổ cứng SSD",name:"Samsung 990 EVO Plus 1TB NVMe",price:2390000,oldPrice:2690000,badge:"",brand:"Samsung",tags:["SSD","NVMe","PCIe","lưu trữ"],description:"SSD NVMe 1TB tốc độ cao cho hệ điều hành và game.",introduction:"Tốc độ đọc ghi nhanh, độ bền tốt và thiết kế gọn nhẹ cho máy tính để bàn lẫn laptop.",image:"https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=85" },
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

function getStored(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    if (value === null) return fallback;
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch (error) {
    return fallback;
  }
}

function saveStored(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

const storedProducts = getStored(PRODUCT_KEY, null);
if (storedProducts === null) {
  saveStored(PRODUCT_KEY, defaultProducts);
} else {
  const existingIds = new Set(storedProducts.map(item => String(item.id)));
  const mergedProducts = [
    ...storedProducts,
    ...defaultProducts.filter(item => !existingIds.has(String(item.id)))
  ];
  if (mergedProducts.length !== storedProducts.length) saveStored(PRODUCT_KEY, mergedProducts);
}

const productForm = document.getElementById("productForm");
const productList = document.getElementById("adminProductList");
const productStatus = document.getElementById("adminStatus");
const saveProductButton = document.getElementById("saveProduct");
const cancelEditButton = document.getElementById("cancelEdit");
const productId = document.getElementById("productId");
const productFields = {
  name: document.getElementById("productName"),
  category: document.getElementById("productCategory"),
  type: document.getElementById("productType"),
  price: document.getElementById("productPrice"),
  oldPrice: document.getElementById("productOldPrice"),
  badge: document.getElementById("productBadge"),
  brand: document.getElementById("productBrand"),
  tags: document.getElementById("productTags"),
  description: document.getElementById("productDescription"),
  introduction: document.getElementById("productIntroduction"),
  image: document.getElementById("productImage"),
  imageUrl: document.getElementById("productImageUrl"),
  preview: document.getElementById("adminImagePreview")
};

const postForm = document.getElementById("postForm");
const postList = document.getElementById("adminPostList");
const postStatus = document.getElementById("postStatus");
const savePostButton = document.getElementById("savePost");
const cancelPostButton = document.getElementById("cancelPostEdit");
const postId = document.getElementById("postId");
const postFields = {
  title: document.getElementById("postTitle"),
  slug: document.getElementById("postSlug"),
  category: document.getElementById("postCategory"),
  author: document.getElementById("postAuthor"),
  excerpt: document.getElementById("postExcerpt"),
  content: document.getElementById("postContent"),
  inlineImage: document.getElementById("postInlineImage"),
  insertInlineImage: document.getElementById("insertPostImage"),
  image: document.getElementById("postImage"),
  imageUrl: document.getElementById("postImageUrl"),
  preview: document.getElementById("postImagePreview"),
  seoTitle: document.getElementById("seoTitle"),
  seoDescription: document.getElementById("seoDescription"),
  seoKeywords: document.getElementById("seoKeywords"),
  seoCanonical: document.getElementById("seoCanonical")
};

function escapeHTML(value) {
  return String(value || "").replace(/[&<>"']/g, character => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[character]);
}
function money(value) { return new Intl.NumberFormat("vi-VN").format(Number(value) || 0) + "₫"; }
function slugify(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()
    .replace(/đ/g,"d").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
}
function readFileAsDataURL(file) {
  return new Promise((resolve,reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Không thể đọc ảnh"));
    reader.readAsDataURL(file);
  });
}
async function uploadImage(file, purpose) {
  const formData = new FormData();
  formData.append("image", file);
  formData.append("purpose", purpose);
  try {
    const response = await fetch("ass/upload.php", { method:"POST", body:formData });
    const contentType = response.headers.get("content-type") || "";
    if (response.ok && contentType.includes("application/json")) {
      const result = await response.json();
      if (result.url) return result.url;
    }
  } catch (error) {}
  return readFileAsDataURL(file);
}
async function deleteUploadedImage(url) {
  if (!url || (!url.includes("img/sanpham/") && !url.includes("img/baiviet/"))) return;
  try { await fetch("ass/upload.php",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"delete",url})}); } catch (error) {}
}
function showPreview(preview, source) {
  preview.innerHTML = source ? `<img src="${escapeHTML(source)}" alt="Ảnh xem trước">` : "<span>Chưa có ảnh</span>";
}

function resetProductForm() {
  productForm.reset();
  productId.value = "";
  saveProductButton.textContent = "Thêm sản phẩm";
  cancelEditButton.hidden = true;
  productFields.category.value = "cpu";
  productFields.imageUrl.value = "";
  showPreview(productFields.preview, "");
}
function renderProducts() {
  const products = getStored(PRODUCT_KEY, []);
  if (!products.length) {
    productList.innerHTML = '<div class="admin-empty">Chưa có sản phẩm nào.</div>';
    return;
  }
  productList.innerHTML = products.map(product => `
    <article class="admin-product" data-id="${escapeHTML(product.id)}">
      <div class="admin-product-image">${product.image ? `<img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}">` : "<span>Không có ảnh</span>"}</div>
      <div class="admin-product-info"><strong>${escapeHTML(product.name)}</strong><span>${escapeHTML(product.brand || product.type)} · ${money(product.price)}</span></div>
      <div class="admin-product-actions"><button type="button" data-edit-product="${escapeHTML(product.id)}">Sửa</button><button class="delete" type="button" data-delete-product="${escapeHTML(product.id)}">Xóa</button></div>
    </article>`).join("");
}

productFields.image.addEventListener("change", () => {
  const file = productFields.image.files[0];
  if (!file) showPreview(productFields.preview, productFields.imageUrl.value);
  else readFileAsDataURL(file).then(source => showPreview(productFields.preview, source)).catch(() => showPreview(productFields.preview, ""));
});
productForm.addEventListener("submit", async event => {
  event.preventDefault();
  if (!productForm.reportValidity()) return;
  let image = productFields.imageUrl.value;
  if (productFields.image.files[0]) {
    saveProductButton.disabled = true;
    productStatus.textContent = "Đang lưu ảnh...";
    try { image = await uploadImage(productFields.image.files[0], "sanpham"); }
    catch (error) { productStatus.textContent = "Không thể lưu ảnh."; saveProductButton.disabled = false; return; }
  }
  const products = getStored(PRODUCT_KEY, []);
  const id = productId.value;
  const product = {
    id:id || `custom-${Date.now()}`,name:productFields.name.value.trim(),category:productFields.category.value,
    type:productFields.type.value.trim(),price:Number(productFields.price.value),oldPrice:Number(productFields.oldPrice.value) || 0,
    badge:productFields.badge.value.trim(),brand:productFields.brand.value.trim(),
    tags:productFields.tags.value.split(",").map(tag => tag.trim()).filter(Boolean),
    description:productFields.description.value.trim(),
    introduction:productFields.introduction.value.trim(),
    image
  };
  if (id) {
    const index = products.findIndex(item => item.id === id);
    if (index !== -1) products[index] = product;
    productStatus.textContent = "Đã cập nhật sản phẩm.";
  } else {
    products.unshift(product);
    productStatus.textContent = "Đã thêm sản phẩm.";
  }
  saveStored(PRODUCT_KEY, products);
  resetProductForm();
  renderProducts();
  saveProductButton.disabled = false;
});
productList.addEventListener("click", event => {
  const edit = event.target.closest("[data-edit-product]");
  const remove = event.target.closest("[data-delete-product]");
  if (edit) {
    const product = getStored(PRODUCT_KEY, []).find(item => item.id === edit.dataset.editProduct);
    if (!product) return;
    productId.value = product.id;
    productFields.name.value = product.name || "";
    productFields.category.value = product.category || "other";
    productFields.type.value = product.type || "";
    productFields.price.value = product.price || "";
    productFields.oldPrice.value = product.oldPrice || "";
    productFields.badge.value = product.badge || "";
    productFields.brand.value = product.brand || "";
    productFields.tags.value = Array.isArray(product.tags) ? product.tags.join(", ") : "";
    productFields.description.value = product.description || "";
    productFields.introduction.value = product.introduction || "";
    productFields.image.value = "";
    productFields.imageUrl.value = product.image || "";
    showPreview(productFields.preview, product.image || "");
    saveProductButton.textContent = "Cập nhật sản phẩm";
    cancelEditButton.hidden = false;
    productStatus.textContent = "";
  }
  if (remove) {
    const products = getStored(PRODUCT_KEY, []);
    const removed = products.find(item => item.id === remove.dataset.deleteProduct);
    saveStored(PRODUCT_KEY, products.filter(item => item.id !== remove.dataset.deleteProduct));
    deleteUploadedImage(removed?.image);
    productStatus.textContent = "Đã xóa sản phẩm.";
    resetProductForm();
    renderProducts();
  }
});
cancelEditButton.addEventListener("click", () => { resetProductForm(); productStatus.textContent = ""; });

function resetPostForm() {
  postForm.reset();
  postId.value = "";
  delete postFields.slug.dataset.manual;
  delete postFields.slug.dataset.original;
  postFields.category.value = "Tin công nghệ";
  postFields.author.value = "Nanally PC";
  postFields.imageUrl.value = "";
  showPreview(postFields.preview, "");
  savePostButton.textContent = "Đăng bài";
  cancelPostButton.hidden = true;
}
function renderPosts() {
  const posts = getStored(POST_KEY, []);
  if (!posts.length) {
    postList.innerHTML = '<div class="admin-empty">Chưa có bài viết nào.</div>';
    return;
  }
  postList.innerHTML = posts.map(post => `
    <article class="admin-post">
      ${post.image ? `<img src="${escapeHTML(post.image)}" alt="${escapeHTML(post.title)}">` : "<div class=\"admin-post-placeholder\">Tin công nghệ</div>"}
      <div><strong>${escapeHTML(post.title)}</strong><span>${escapeHTML(post.category)} · ${escapeHTML(post.createdAt || "")}</span></div>
      <div class="admin-product-actions"><button type="button" data-edit-post="${escapeHTML(post.id)}">Sửa</button><button class="delete" type="button" data-delete-post="${escapeHTML(post.id)}">Xóa</button></div>
    </article>`).join("");
}

postFields.title.addEventListener("input", () => {
  if (!postFields.slug.dataset.manual) postFields.slug.value = slugify(postFields.title.value);
});
postFields.slug.addEventListener("input", () => {
  postFields.slug.dataset.manual = "true";
  postFields.slug.value = slugify(postFields.slug.value);
});
postFields.image.addEventListener("change", () => {
  const file = postFields.image.files[0];
  if (!file) showPreview(postFields.preview, postFields.imageUrl.value);
  else readFileAsDataURL(file).then(source => showPreview(postFields.preview, source)).catch(() => showPreview(postFields.preview, ""));
});
postFields.insertInlineImage.addEventListener("click", async () => {
  const file = postFields.inlineImage.files[0];
  if (!file) {
    postStatus.textContent = "Hãy chọn ảnh để chèn.";
    return;
  }
  postFields.insertInlineImage.disabled = true;
  postStatus.textContent = "Đang tải ảnh...";
  try {
    const url = await uploadImage(file, "baiviet");
    const fileUrl = url.startsWith("data:")
      ? url
      : "../" + url.replace(/^\/+/, "");
    const tag = `<img src="${escapeHTML(fileUrl)}" alt="${escapeHTML(file.name.replace(/\.[^.]+$/, ""))}" class="post-inline-image">`;
    const textarea = postFields.content;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    textarea.setRangeText(tag, start, end, "end");
    textarea.focus();
    postFields.inlineImage.value = "";
    postStatus.textContent = "Đã chèn ảnh vào nội dung.";
  } catch (error) {
    postStatus.textContent = "Không thể tải ảnh.";
  }
  postFields.insertInlineImage.disabled = false;
});
postForm.addEventListener("submit", async event => {
  event.preventDefault();
  if (!postForm.reportValidity()) return;
  let image = postFields.imageUrl.value;
  if (postFields.image.files[0]) {
    savePostButton.disabled = true;
    postStatus.textContent = "Đang lưu ảnh bài viết...";
    try { image = await uploadImage(postFields.image.files[0], "baiviet"); }
    catch (error) { postStatus.textContent = "Không thể lưu ảnh."; savePostButton.disabled = false; return; }
  }
  const posts = getStored(POST_KEY, []);
  const id = postId.value;
  const title = postFields.title.value.trim();
  const post = {
    id:id || `post-${Date.now()}`,title,slug:postFields.slug.value.trim() || slugify(title),
    oldSlug:postFields.slug.dataset.original || "",
    category:postFields.category.value.trim(),author:postFields.author.value.trim(),excerpt:postFields.excerpt.value.trim(),
    content:postFields.content.value.trim(),image,
    seo:{title:postFields.seoTitle.value.trim(),description:postFields.seoDescription.value.trim(),keywords:postFields.seoKeywords.value.trim(),canonical:postFields.seoCanonical.value.trim()},
    createdAt:id ? (posts.find(item => item.id === id)?.createdAt || new Date().toLocaleDateString("vi-VN")) : new Date().toLocaleDateString("vi-VN")
  };
  if (id) {
    const index = posts.findIndex(item => item.id === id);
    if (index !== -1) posts[index] = post;
    postStatus.textContent = "Đã cập nhật bài viết.";
  } else {
    posts.unshift(post);
    postStatus.textContent = "Đã đăng bài viết.";
  }
  saveStored(POST_KEY, posts);
  try {
    await fetch("ass/news-save.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "save", post })
    });
  } catch (error) {}
  resetPostForm();
  renderPosts();
  savePostButton.disabled = false;
});
postList.addEventListener("click", event => {
  const edit = event.target.closest("[data-edit-post]");
  const remove = event.target.closest("[data-delete-post]");
  if (edit) {
    const post = getStored(POST_KEY, []).find(item => item.id === edit.dataset.editPost);
    if (!post) return;
    postId.value = post.id;
    postFields.title.value = post.title || "";
    postFields.slug.value = post.slug || "";
    postFields.slug.dataset.manual = "true";
    postFields.slug.dataset.original = post.slug || "";
    postFields.category.value = post.category || "Tin công nghệ";
    postFields.author.value = post.author || "Nanally PC";
    postFields.excerpt.value = post.excerpt || "";
    postFields.content.value = post.content || "";
    postFields.image.value = "";
    postFields.imageUrl.value = post.image || "";
    showPreview(postFields.preview, post.image || "");
    postFields.seoTitle.value = post.seo?.title || "";
    postFields.seoDescription.value = post.seo?.description || "";
    postFields.seoKeywords.value = post.seo?.keywords || "";
    postFields.seoCanonical.value = post.seo?.canonical || "";
    savePostButton.textContent = "Cập nhật bài";
    cancelPostButton.hidden = false;
  }
  if (remove) {
    const posts = getStored(POST_KEY, []);
    const removed = posts.find(item => item.id === remove.dataset.deletePost);
    saveStored(POST_KEY, posts.filter(item => item.id !== remove.dataset.deletePost));
    deleteUploadedImage(removed?.image);
    fetch("ass/news-save.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "delete", slug: removed?.slug })
    }).catch(() => {});
    postStatus.textContent = "Đã xóa bài viết.";
    resetPostForm();
    renderPosts();
  }
});
cancelPostButton.addEventListener("click", () => { resetPostForm(); postStatus.textContent = ""; });

document.querySelectorAll("[data-admin-tab]").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll("[data-admin-tab]").forEach(item => { item.classList.remove("active"); item.setAttribute("aria-selected","false"); });
    document.querySelectorAll("[data-admin-panel]").forEach(panel => { panel.classList.remove("active"); panel.hidden = true; });
    tab.classList.add("active");
    tab.setAttribute("aria-selected","true");
    const panel = document.querySelector(`[data-admin-panel="${tab.dataset.adminTab}"]`);
    panel.classList.add("active");
    panel.hidden = false;
  });
});

renderProducts();
renderPosts();
