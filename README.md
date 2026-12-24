# Giọng thuyết minh của Trạm Đêm

Giọng "Hải Đăng" (VieNeu-TTS, Apache 2.0), tạo hoàn toàn trên GitHub Actions.

- `viet-loi.mjs`: nơi sửa lời đọc. Chạy `node viet-loi.mjs` để ghi ra `loi-doc/*.txt`.
- Đẩy `loi-doc/` lên là GitHub tự đọc, lưu MP3 vào `giong/`, rồi tự nghe lại để so với lời gốc.
- `giong_hai_dang.py`, `tao_giong.py` lấy từ kho `tin-moi`, thư mục `giong-doc`.
