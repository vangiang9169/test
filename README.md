# Bài mẫu: Kiểm tra số nguyên tố

Bài minh họa để thử chọn repository và chấm bài trên RepoMark.

## Đề bài

Nhập một số nguyên n. In `PRIME` nếu n là số nguyên tố, ngược lại in `NOT PRIME`.
Số nhỏ hơn 2 không phải số nguyên tố. Đầu vào sai định dạng được báo lỗi.

## Chạy chương trình

Cần Node.js 18 trở lên, không cần cài thư viện ngoài.

```sh
node src/prime.js
```

Nhập `17` rồi Enter để nhận `PRIME`; nhập `49` để nhận `NOT PRIME`.
Chương trình đọc một dòng. Hỗ trợ số nguyên an toàn của JavaScript;
thuật toán thử chia O(sqrt(n)) phù hợp bài tập với số nhỏ, không tối ưu cho số rất lớn.

## Kiểm thử

```sh
node --test test/prime.test.js
```

Các trường hợp gồm số âm, 0, 1, 2, số nguyên tố, hợp số, số chính phương,
đầu vào rỗng, sai định dạng và vượt giới hạn số nguyên an toàn.

## Chọn trong RepoMark

- Repository: `vangiang9169/test`.
- Nhánh: `main`.
- Thư mục mã nguồn: `src`.
- Ngôn ngữ: JavaScript hoặc tự nhận diện.

Nếu chọn thư mục gốc, hệ thống còn có thể đọc README và bộ kiểm thử tùy cấu hình thu thập mã nguồn.
Bài tập cần còn hạn và còn lượt nộp theo quy định của lớp.
