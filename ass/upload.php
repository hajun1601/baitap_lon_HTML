<?php
header('Content-Type: application/json; charset=utf-8');

$purpose = $_POST['purpose'] ?? 'sanpham';
$purpose = $purpose === 'baiviet' ? 'baiviet' : 'sanpham';
$upload_dir = __DIR__ . '/../img/' . $purpose;

if (!is_dir($upload_dir)) {
    mkdir($upload_dir, 0755, true);
}

$raw_body = file_get_contents('php://input');
if ($raw_body) {
    $request = json_decode($raw_body, true);
    if (is_array($request) && ($request['action'] ?? '') === 'delete') {
        $url = $request['url'] ?? '';
        $path_parts = parse_url($url, PHP_URL_PATH);
        $folder = strpos($path_parts, '/img/baiviet/') !== false ? 'baiviet' : 'sanpham';
        $upload_dir = __DIR__ . '/../img/' . $folder;
        $name = basename(parse_url($url, PHP_URL_PATH));
        $path = $upload_dir . DIRECTORY_SEPARATOR . $name;
        if ($name && is_file($path)) {
            unlink($path);
        }
        echo json_encode(['success' => true]);
        exit;
    }
}

if (!isset($_FILES['image']) || $_FILES['image']['error'] !== UPLOAD_ERR_OK) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Không nhận được ảnh']);
    exit;
}

$file = $_FILES['image'];
$allowed_types = [
    'image/jpeg' => 'jpg',
    'image/png' => 'png',
    'image/webp' => 'webp',
    'image/gif' => 'gif'
];

if ($file['size'] > 5 * 1024 * 1024) {
    http_response_code(413);
    echo json_encode(['success' => false, 'error' => 'Ảnh vượt quá 5 MB']);
    exit;
}

$finfo = new finfo(FILEINFO_MIME_TYPE);
$mime_type = $finfo->file($file['tmp_name']);
if (!isset($allowed_types[$mime_type])) {
    http_response_code(415);
    echo json_encode(['success' => false, 'error' => 'Định dạng ảnh không được hỗ trợ']);
    exit;
}

$extension = $allowed_types[$mime_type];
$name = 'product-' . date('YmdHis') . '-' . bin2hex(random_bytes(4)) . '.' . $extension;
$target = $upload_dir . DIRECTORY_SEPARATOR . $name;

if (!move_uploaded_file($file['tmp_name'], $target)) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Không thể lưu ảnh']);
    exit;
}

echo json_encode([
    'success' => true,
    'url' => 'img/' . $purpose . '/' . $name
]);
