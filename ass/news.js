const newsGrid = document.getElementById("newsGrid");

function escapeHTML(value) {
  return String(value || "").replace(/[&<>"']/g, character => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[character]);
}

function getPosts() {
  try {
    const posts = JSON.parse(localStorage.getItem("nanallyPosts") || "[]");
    return Array.isArray(posts) ? posts : [];
  } catch (error) {
    return [];
  }
}

const slug = new URLSearchParams(window.location.search).get("bai");
let posts = getPosts();
fetch("tintucnew/posts.json", { cache: "no-store" })
  .then(response => response.ok ? response.json() : [])
  .then(filePosts => {
    if (Array.isArray(filePosts) && filePosts.length) posts = filePosts;
    renderNews();
  })
  .catch(renderNews);

function renderNews() {
const post = slug ? posts.find(item => item.slug === slug) : null;

if (post && !post.content) {
  window.location.replace(new URL(post.url || `tintucnew/${post.slug}.html`, window.location.origin).href);
  return;
}
if (post && post.content) {
  if (post.seo?.title) document.title = post.seo.title;
  if (post.seo?.description) {
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = post.seo.description;
  }
  if (post.seo?.keywords) {
    const meta = document.createElement("meta");
    meta.name = "keywords";
    meta.content = post.seo.keywords;
    document.head.appendChild(meta);
  }
  if (post.seo?.canonical) {
    const link = document.createElement("link");
    link.rel = "canonical";
    link.href = post.seo.canonical;
    document.head.appendChild(link);
  }
  newsGrid.innerHTML = `
    <article class="news-detail">
      ${post.image ? `<img class="news-detail-image" src="${escapeHTML(post.image)}" alt="${escapeHTML(post.title)}">` : ""}
      <div class="news-detail-meta">${escapeHTML(post.category)} · ${escapeHTML(post.author)} · ${escapeHTML(post.createdAt)}</div>
      <h1>${escapeHTML(post.title)}</h1>
      ${post.excerpt ? `<p class="news-detail-excerpt">${escapeHTML(post.excerpt)}</p>` : ""}
      <div class="news-detail-content">${post.content}</div>
      <a class="btn" href="TinTuc.html">← &nbsp; Tất cả bài viết</a>
    </article>`;
} else if (posts.length) {
  newsGrid.innerHTML = posts.map(post => `
    <article class="news-card">
      ${post.image ? `<img src="${escapeHTML(post.image)}" alt="${escapeHTML(post.title)}">` : '<div class="news-card-placeholder">Tin công nghệ</div>'}
      <div class="news-card-body"><div class="news-detail-meta">${escapeHTML(post.category)} · ${escapeHTML(post.createdAt)}</div><h2>${escapeHTML(post.title)}</h2><p>${escapeHTML(post.excerpt || "")}</p><a class="text-link" href="${new URL(post.url || `tintucnew/${post.slug}.html`, window.location.origin).href}">Đọc tiếp →</a></div>
    </article>`).join("");
} else {
  newsGrid.innerHTML = '<div class="empty">Chưa có bài viết nào.</div>';
}
}
