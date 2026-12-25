<?php
header('Content-Type: application/json; charset=utf-8');

$root = dirname(__DIR__);
$news_dir = $root . DIRECTORY_SEPARATOR . 'tintucnew';
$manifest_file = $news_dir . DIRECTORY_SEPARATOR . 'posts.json';

if (!is_dir($news_dir)) {
    mkdir($news_dir, 0755, true);
}

$request = json_decode(file_get_contents('php://input'), true);
if (!is_array($request)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Dữ liệu không hợp lệ']);
    exit;
}

function safe_slug($value) {
    $value = iconv('UTF-8', 'ASCII//TRANSLIT//IGNORE', $value);
    $value = strtolower($value);
    $value = preg_replace('/[^a-z0-9]+/', '-', $value);
    return trim($value, '-') ?: 'bai-viet';
}

function escape_text($value) {
    return htmlspecialchars((string) $value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

$manifest = [];
if (is_file($manifest_file)) {
    $existing = json_decode(file_get_contents($manifest_file), true);
    if (is_array($existing)) $manifest = $existing;
}

$action = $request['action'] ?? 'save';

if ($action === 'delete') {
    $slug = safe_slug($request['slug'] ?? 'bai-viet');
    $file = $news_dir . DIRECTORY_SEPARATOR . $slug . '.html';
    if (is_file($file)) unlink($file);
    $manifest = array_values(array_filter($manifest, function ($item) use ($slug) {
        return ($item['slug'] ?? '') !== $slug;
    }));
    file_put_contents($manifest_file, json_encode($manifest, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
    echo json_encode(['success' => true]);
    exit;
}

$post = $request['post'] ?? [];
$title = trim($post['title'] ?? '');
$content = $post['content'] ?? '';
if ($title === '' || trim($content) === '') {
    http_response_code(422);
    echo json_encode(['success' => false, 'error' => 'Thiếu tiêu đề hoặc nội dung']);
    exit;
}

$slug = safe_slug($post['slug'] ?? $title);
$old_slug = safe_slug($post['oldSlug'] ?? '');
if ($old_slug && $old_slug !== $slug) {
    $old_file = $news_dir . DIRECTORY_SEPARATOR . $old_slug . '.html';
    if (is_file($old_file)) unlink($old_file);
}

$category = trim($post['category'] ?? 'Tin công nghệ');
$author = trim($post['author'] ?? 'Nanally PC');
$excerpt = trim($post['excerpt'] ?? '');
$created_at = trim($post['createdAt'] ?? date('d/m/Y'));
$seo = is_array($post['seo'] ?? null) ? $post['seo'] : [];
$seo_title = trim($seo['title'] ?? $title);
$seo_description = trim($seo['description'] ?? $excerpt);
$seo_keywords = trim($seo['keywords'] ?? '');
$canonical = trim($seo['canonical'] ?? '');
$image = trim($post['image'] ?? '');

$scheme = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
$host = $_SERVER['HTTP_HOST'] ?? 'localhost';
$script_dir = str_replace('\\', '/', dirname(dirname($_SERVER['SCRIPT_NAME'] ?? '/ass/news-save.php')));
$base_path = rtrim($script_dir, '/');
$base_path = $base_path === '' ? '' : $base_path;
$post_url = $scheme . '://' . $host . $base_path . '/tintucnew/' . $slug . '.html';
if ($canonical === '') $canonical = $post_url;

$featured_image = '';
if ($image !== '') {
    $source = preg_match('/^https?:\/\//', $image) ? $image : '../' . ltrim($image, '/');
    $featured_image = '<img class="post-featured-image" src="' . escape_text($source) . '" alt="' . escape_text($title) . '">';
}

$html = '<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>' . escape_text($seo_title) . '</title>
  <meta name="description" content="' . escape_text($seo_description) . '">
  ' . ($seo_keywords !== '' ? '<meta name="keywords" content="' . escape_text($seo_keywords) . '">' : '') . '
  <link rel="canonical" href="' . escape_text($canonical) . '">
  <link rel="stylesheet" href="../ass/style.css">
</head>
<body>
  <main class="wrap build-page">
    <nav class="breadcrumbs"><a href="../index.html">Trang chủ</a><span> / </span><a href="../TinTuc.html">Tin công nghệ</a><span> / </span><span>' . escape_text($title) . '</span></nav>
    <article class="news-detail">
      ' . $featured_image . '
      <div class="news-detail-meta">' . escape_text($category) . ' · ' . escape_text($author) . ' · ' . escape_text($created_at) . '</div>
      <h1>' . escape_text($title) . '</h1>
      ' . ($excerpt !== '' ? '<p class="news-detail-excerpt">' . escape_text($excerpt) . '</p>' : '') . '
      <div class="news-detail-content">' . $content . '</div>
    </article>
  </main>
</body>
</html>';

file_put_contents($news_dir . DIRECTORY_SEPARATOR . $slug . '.html', $html);

$entry = [
    'id' => (string) ($post['id'] ?? ''),
    'title' => $title,
    'slug' => $slug,
    'category' => $category,
    'author' => $author,
    'excerpt' => $excerpt,
    'image' => $image,
    'createdAt' => $created_at,
    'url' => $base_path . '/tintucnew/' . $slug . '.html'
];

$manifest = array_values(array_filter($manifest, function ($item) use ($slug) {
    return ($item['slug'] ?? '') !== $slug;
}));
array_unshift($manifest, $entry);
file_put_contents($manifest_file, json_encode($manifest, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));

echo json_encode(['success' => true, 'url' => $base_path . '/tintucnew/' . $slug . '.html']);
