# NANALLY PC - COMPUTER
### Website giới thiệu và kinh doanh linh kiện máy tính

**Nanally PC - Computer** là website giới thiệu, trưng bày và quản lý sản phẩm linh kiện máy tính. Website được xây dựng với giao diện hiện đại, hỗ trợ người dùng tìm kiếm sản phẩm, xem thông tin chi tiết, tự xây dựng cấu hình PC và cập nhật tin tức công nghệ.

---

## 1. Giới thiệu dự án

Nanally PC - Computer hướng đến việc xây dựng một website bán hàng linh kiện máy tính với các chức năng chính:

- Giới thiệu sản phẩm và linh kiện máy tính.
- Tìm kiếm, lọc và sắp xếp sản phẩm.
- Xem thông tin chi tiết từng sản phẩm.
- Hỗ trợ xây dựng cấu hình máy tính theo nhu cầu.
- Cập nhật và hiển thị tin tức công nghệ.
- Cung cấp thông tin liên hệ và hỗ trợ khách hàng.
- Quản lý sản phẩm và bài viết thông qua khu vực quản trị.

## 2. Công nghệ sử dụng

| Công nghệ | Vai trò |
|---|---|
| HTML5 | Xây dựng cấu trúc website |
| CSS3 | Thiết kế giao diện và bố cục |
| JavaScript | Xử lý chức năng và tương tác |
| PHP | Xử lý tải ảnh và lưu bài viết |
| JSON | Lưu trữ dữ liệu bài viết |
| LocalStorage | Lưu dữ liệu sản phẩm và bài viết trên trình duyệt |

## 3. Cấu trúc thư mục

```text
baitap_lon_HTML/
│
├── index.html              # Trang chủ
├── sanpham.html            # Trang chi tiết sản phẩm
├── buildpc.html            # Trang xây dựng cấu hình PC
├── TinTuc.html             # Trang tin tức công nghệ
├── lienhe.html             # Trang liên hệ
├── Chinh-sach.html         # Trang chính sách
├── 404.html                # Trang lỗi không tìm thấy
├── admin.html              # Khu vực quản trị
│
├── ass/
│   ├── style.css           # Giao diện website
│   ├── script.js           # Chức năng trang chủ
│   ├── product-detail.js   # Chức năng chi tiết sản phẩm
│   ├── buildpc.js           # Chức năng xây dựng PC
│   ├── news.js              # Chức năng tin tức
│   ├── admin.js             # Chức năng quản trị
│   ├── theme.js             # Chức năng giao diện
│   ├── upload.php           # Xử lý tải ảnh
│   └── news-save.php        # Xử lý lưu và xóa bài viết
│
├── img/
│   ├── baiviet/             # Hình ảnh bài viết
│   ├── sanpham/             # Hình ảnh sản phẩm
│   ├── favicon.ico
│   └── favicon.png
│
└── tintucnew/               # Lưu bài viết được tạo
```

## 4. Hướng dẫn sử dụng website

### 4.1. Trang chủ

Trang chủ là nơi hiển thị các sản phẩm nổi bật và những thông tin chính của Nanally PC - Computer.

Các chức năng:
- Xem danh sách sản phẩm.
- Tìm kiếm sản phẩm theo tên, thương hiệu hoặc từ khóa.
- Lọc sản phẩm theo danh mục.
- Sắp xếp sản phẩm theo giá từ thấp đến cao hoặc ngược lại.
- Xem các chương trình khuyến mãi.
- Truy cập nhanh đến chức năng Build PC và Tin công nghệ.

### 4.2. Chi tiết sản phẩm

Khi chọn một sản phẩm, người dùng sẽ được chuyển đến trang thông tin chi tiết.

Tại đây có thể xem:
- Tên và hình ảnh sản phẩm.
- Thương hiệu và danh mục.
- Giá bán và giá cũ.
- Mô tả sản phẩm.
- Thông tin giới thiệu sản phẩm.
- Thông tin liên hệ để được tư vấn và báo giá.

### 4.3. Xây dựng cấu hình PC (Build PC)

Chức năng Build PC cho phép người dùng lựa chọn các linh kiện để xây dựng cấu hình máy tính theo nhu cầu.

Người dùng có thể:
- Lựa chọn các linh kiện phù hợp.
- Tham khảo thông tin và giá từng linh kiện.
- Theo dõi tổng chi phí cấu hình.
- Điều chỉnh linh kiện để phù hợp với ngân sách.

### 4.4. Tin tức công nghệ

Khu vực tin tức cung cấp các bài viết liên quan đến công nghệ và phần cứng máy tính.

Người dùng có thể:
- Xem danh sách bài viết.
- Xem ảnh đại diện và mô tả ngắn.
- Chọn bài viết để đọc nội dung chi tiết.
- Theo dõi những thông tin công nghệ mới.

### 4.5. Liên hệ và hỗ trợ khách hàng

Website cung cấp thông tin liên hệ để khách hàng có thể yêu cầu tư vấn và báo giá.

Các kênh liên hệ được hỗ trợ:
- Hotline.
- Zalo.
- Facebook.

### 4.6. Chính sách

Trang chính sách cung cấp các thông tin liên quan đến quy định và chính sách hỗ trợ khách hàng của website.

---

## 5. Hướng dẫn quản trị website

Website có khu vực quản trị riêng để hỗ trợ việc cập nhật sản phẩm và nội dung tin tức.

**Truy cập khu vực quản trị:**

Người quản trị cần nhập trực tiếp đường dẫn sau vào thanh địa chỉ trình duyệt:

```text
/admin.html
```

Khu vực quản trị không được hiển thị liên kết trên giao diện website công khai.

### 5.1. Quản lý sản phẩm

Tại tab Quản lý sản phẩm, người quản trị có thể:

- Thêm sản phẩm mới.
- Chỉnh sửa thông tin sản phẩm.
- Xóa sản phẩm không còn kinh doanh.
- Cập nhật giá bán và giá cũ.
- Thay đổi thương hiệu và danh mục.
- Cập nhật mô tả và giới thiệu sản phẩm.
- Tải ảnh sản phẩm lên website.

**Các bước thêm sản phẩm:**

1. Truy cập khu vực quản trị.
2. Chọn tab Quản lý sản phẩm.
3. Nhập tên sản phẩm.
4. Chọn danh mục và loại linh kiện.
5. Nhập giá bán, giá cũ và thương hiệu.
6. Nhập mô tả và thông tin giới thiệu.
7. Chọn ảnh sản phẩm nếu có.
8. Nhấn Thêm sản phẩm để hoàn tất.

Đối với sản phẩm đã tồn tại, chọn Sửa để cập nhật hoặc Xóa để loại bỏ sản phẩm.

### 5.2. Quản lý tin tức và SEO

Tại tab Đăng tin / SEO, người quản trị có thể tạo và cập nhật bài viết.

Các thông tin hỗ trợ:
- Tiêu đề bài viết.
- Đường dẫn bài viết (Slug).
- Danh mục và tác giả.
- Mô tả ngắn.
- Nội dung bài viết.
- Ảnh đại diện.
- Chèn hình ảnh vào nội dung.
- Meta Title.
- Meta Description.
- Từ khóa SEO.
- URL Canonical.

**Các bước đăng bài viết:**

1. Truy cập khu vực quản trị.
2. Chọn tab Đăng tin / SEO.
3. Nhập tiêu đề bài viết.
4. Nhập nội dung và mô tả.
5. Tải ảnh đại diện hoặc chèn ảnh vào nội dung.
6. Thiết lập các thông tin SEO nếu cần.
7. Nhấn Đăng bài để hoàn tất.

Sau khi đăng, bài viết sẽ được cập nhật vào khu vực Tin tức công nghệ khi hệ thống lưu dữ liệu thành công.

Người quản trị cũng có thể chỉnh sửa hoặc xóa bài viết đã đăng.

---

## 6. Cài đặt và chạy website

### 6.1. Yêu cầu môi trường

Để chạy đầy đủ các chức năng của website, cần chuẩn bị:

- Trình duyệt Google Chrome, Microsoft Edge hoặc Firefox.
- Máy chủ hỗ trợ PHP.
- PHP có quyền đọc và ghi dữ liệu trong thư mục dự án.
- Hỗ trợ JavaScript và LocalStorage.

### 6.2. Chạy website bằng XAMPP

**Bước 1:** Tải và cài đặt XAMPP.

**Bước 2:** Sao chép thư mục dự án `baitap_lon_HTML` vào:

```text
C:\xampp\htdocs\
```

**Bước 3:** Mở XAMPP Control Panel và khởi động Apache.

**Bước 4:** Truy cập website bằng trình duyệt:

```text
http://localhost/baitap_lon_HTML/
```

**Bước 5:** Khi cần quản trị, nhập:

```text
http://localhost/baitap_lon_HTML/admin.html
```

Lưu ý: Không nên mở trực tiếp các tệp HTML bằng cách nhấp đúp nếu muốn kiểm tra các chức năng cần PHP. Hãy chạy website thông qua máy chủ cục bộ.

### 6.3. Triển khai lên hosting

Khi triển khai website lên hosting, cần:

1. Tải toàn bộ mã nguồn lên thư mục website.
2. Sử dụng hosting có hỗ trợ PHP.
3. Kiểm tra quyền ghi của các thư mục lưu ảnh và tin tức.
4. Kiểm tra hoạt động của hai tệp `upload.php` và `news-save.php`.
5. Kiểm tra lại các chức năng quản trị sau khi triển khai.

**Lưu ý:** GitHub Pages chỉ hỗ trợ website tĩnh, không thực thi PHP. Vì vậy, các chức năng tải ảnh và lưu bài viết bằng PHP cần một máy chủ PHP riêng để hoạt động đầy đủ.

---

## 7. Lưu ý về dữ liệu

- Dữ liệu sản phẩm hiện được lưu bằng LocalStorage của trình duyệt.
- Dữ liệu bài viết cũng có cơ chế lưu trên LocalStorage.
- Khi chạy trên máy chủ hỗ trợ PHP, bài viết có thể được lưu thành tệp HTML và cập nhật vào `tintucnew/posts.json`.
- Hình ảnh tải lên được lưu trong thư mục tương ứng thuộc `img/`.
- Xóa dữ liệu trình duyệt có thể làm mất dữ liệu LocalStorage.
- Dữ liệu LocalStorage không tự động đồng bộ giữa các thiết bị hoặc trình duyệt khác nhau.

## 8. Bảo mật

Khu vực quản trị được tách khỏi giao diện website công khai và không có liên kết điều hướng trực tiếp.

Tuy nhiên, việc không hiển thị đường dẫn quản trị trên giao diện không đồng nghĩa với việc có cơ chế xác thực hoặc bảo vệ truy cập. Trong phiên bản hiện tại, `admin.html` chưa có hệ thống đăng nhập và phân quyền người dùng.

Nếu triển khai website thực tế, cần bổ sung xác thực quản trị phía máy chủ, phân quyền và bảo vệ các API xử lý dữ liệu trước khi sử dụng công khai.

## 9. Định hướng phát triển

Một số chức năng có thể tiếp tục phát triển trong tương lai:

- Xây dựng hệ thống đăng nhập và phân quyền quản trị.
- Sử dụng cơ sở dữ liệu MySQL để quản lý sản phẩm.
- Đồng bộ dữ liệu giữa nhiều thiết bị.
- Xây dựng giỏ hàng và chức năng đặt hàng.
- Bổ sung phương thức thanh toán trực tuyến.
- Hoàn thiện hệ thống tìm kiếm và bộ lọc sản phẩm.
- Nâng cấp hệ thống quản lý tin tức và SEO.
- Tối ưu hiệu năng và bảo mật website.

---

## 10. Thông tin dự án

**Tên dự án:** Nanally PC - Computer

**Repository:** [https://github.com/hajun1601/baitap_lon_HTML](https://github.com/hajun1601/baitap_lon_HTML)

**Ngôn ngữ:** HTML, CSS, JavaScript, PHP

**Mục đích:** Xây dựng website giới thiệu, trưng bày và quản lý linh kiện máy tính.

---
## 11. Nguồn tham khảo

Trong quá trình xây dựng nội dung, tìm hiểu sản phẩm, thông số kỹ thuật, giá bán và các giải pháp phần mềm, dự án có tham khảo thông tin từ những website sau:

| STT | Website | Nội dung tham khảo |
|---|---|---|
| 1 | [MuaBanQuyen.com](https://muabanquyen.com/) | Thông tin về phần mềm, bản quyền và các sản phẩm phần mềm. |
| 2 | [HACOM](https://hacom.vn/) | Thông tin máy tính, laptop, linh kiện, thiết bị công nghệ và cấu hình PC. |
| 3 | [GEARVN](https://gearvn.com/) | Thông tin linh kiện máy tính, PC Gaming, laptop và thiết bị gaming. |
| 4 | [FPT Shop](https://fptshop.com.vn/) | Thông tin sản phẩm công nghệ, laptop, máy tính và phụ kiện. |
| 5 | [Điện máy XANH](https://www.dienmayxanh.com/) | Thông tin thiết bị điện tử, điện máy và sản phẩm công nghệ. |
| 6 | [SOFT365](https://soft365.vn/) | Thông tin phần mềm bản quyền, giải pháp CNTT và phần mềm doanh nghiệp. |

**Lưu ý:** Các website trên được sử dụng làm nguồn tham khảo thông tin. Giá bán, chương trình khuyến mãi, thông số và tình trạng sản phẩm có thể thay đổi theo thời điểm. Thông tin bản quyền phần mềm cần được kiểm tra với nhà phát hành hoặc đơn vị cung cấp chính thức trước khi sử dụng.

*© Nanally PC - Computer. All rights reserved.*