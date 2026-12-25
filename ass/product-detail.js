const detail = document.getElementById("productDetail");
const breadcrumb = document.getElementById("detailBreadcrumb");

function escapeHTML(value) {
  return String(value || "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function money(value) {
  return new Intl.NumberFormat("vi-VN").format(Number(value) || 0) + "₫";
}

function getProducts() {
  try {
    const managed = JSON.parse(localStorage.getItem("nanallyCustomProducts") || "[]");
    if (Array.isArray(managed) && managed.length) return managed;
  } catch (error) {}
  return [];
}

const id = new URLSearchParams(window.location.search).get("id");
const product = getProducts().find(item => String(item.id) === String(id));

if (!product) {
  detail.innerHTML = '<div class="empty">Không tìm thấy sản phẩm này.</div>';
} else {
  document.title = `${product.name} — Nanally PC - Computer`;
  breadcrumb.textContent = product.name;
  const message = `Xin tư vấn sản phẩm ${product.name} — Giá: ${money(product.price)}`;
  const zaloUrl = "https://zalo.me/0866758960?text=" + encodeURIComponent(message);
  const facebookUrl = "https://www.facebook.com/wibusimp1s";
  const tags = Array.isArray(product.tags) ? product.tags : [];

  detail.innerHTML = `
    <div class="product-detail-layout">
      <section class="product-detail-main">
        <div class="product-detail-gallery">
          ${product.image
            ? `<img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}">`
            : '<div class="product-detail-placeholder">Không có ảnh</div>'}
        </div>
        <div class="product-detail-copy">
          ${product.brand ? `<div class="product-detail-brand">${escapeHTML(product.brand)}</div>` : ""}
          <h1>${escapeHTML(product.name)}</h1>
          ${product.description ? `<p class="product-detail-description">${escapeHTML(product.description)}</p>` : ""}
          ${tags.length ? `<div class="product-tags">${tags.map(tag => `<span>${escapeHTML(tag)}</span>`).join("")}</div>` : ""}
          ${product.introduction
            ? `<div class="product-introduction"><h2>Giới thiệu sản phẩm</h2><p>${escapeHTML(product.introduction).replace(/\n/g, "<br>")}</p></div>`
            : ""}
        </div>
      </section>
      <aside class="product-detail-contact">
        ${product.badge ? `<span class="product-detail-badge">${escapeHTML(product.badge)}</span>` : ""}
        <div class="product-detail-price"><span>Giá bán</span><strong>${money(product.price)}</strong>${Number(product.oldPrice) > Number(product.price) ? `<del>${money(product.oldPrice)}</del>` : ""}</div>
        <p>Liên hệ để được tư vấn, kiểm tra tồn kho và nhận báo giá mới nhất.</p>
        <a class="product-detail-channel zalo-choice" href="${zaloUrl}" target="_blank" rel="noopener noreferrer"><span>Z</span><div><strong>Zalo</strong><small>Nhắn tin nhanh</small></div><b>→</b></a>
        <a class="product-detail-channel facebook-choice" href="${facebookUrl}" target="_blank" rel="noopener noreferrer"><span>f</span><div><strong>Facebook</strong><small>Chat trực tiếp</small></div><b>→</b></a>
      </aside>
    </div>`;
}
