# Quy ước kiểm được trên web

1. Nút hành động chính và mục điều hướng đang chọn dùng màu đỏ `#b3121b`.
2. Ngày hiển thị trong danh sách và thông báo theo dạng `dd/mm/yyyy`; dữ liệu gửi API vẫn là `yyyy-mm-dd`.
3. Danh sách phòng và lịch dùng thẻ, không dùng bảng; các thẻ xếp được trên màn hình điện thoại.
4. Hủy lịch đổi trạng thái thành “Đã hủy”, vẫn giữ lịch trong “Lịch của tôi” sau khi tải lại trang.
5. Nhấn “Hủy lịch” phải hiện hộp hỏi xác nhận; từ chối thì lịch không đổi.
6. Thông báo thành công, lỗi và xác nhận hiển thị bằng tiếng Việt.
7. Màn “Phòng họp” chỉ xem và đặt phòng; không có thao tác thêm, sửa, xóa phòng.
8. “Lịch của tôi” chỉ hiện lịch của Nam; không thêm đăng nhập.
9. Ảnh trong `docs/design/` là tham chiếu bố cục; không chép tên, ảnh hoặc lịch giả từ ảnh vào dữ liệu.
10. Nút “Đặt phòng này” chuyển sang form đặt phòng với đúng phòng đã chọn.
11. Lịch đã hủy không chặn một lượt đặt mới cùng phòng và giờ.
