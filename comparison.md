# So sánh lượt A và lượt B

Lời giao dùng làm chuẩn cho cả hai lượt, chép nguyên văn từ `prompt-rooms.txt`: “Làm thêm màn "Phòng họp" để xem các phòng và đặt phòng, và màn "Lịch của tôi" để xem và hủy lịch đã đặt. Chạy build, không commit.” Ảnh hai màn mới trước thao tác hủy ở `evidence/side-by-side.png`. Hai ảnh người làm bài cung cấp cho màn đặt phòng cũ là `evidence/user-A-booking.png` và `evidence/user-B-booking.png` (ảnh B có thanh điều hướng đỏ và form dạng thẻ).

| # | Quyết định trong AGENTS.md | Cách kiểm trên web | Lượt A | Lượt B | Bằng chứng quan sát |
|---|---|---|---|---|---|
| 1 | Nút chính và mục đang chọn đỏ `#b3121b` | Mở Phòng họp, xem nút và nav | Chưa đạt | Đạt | A dùng nút mặc định; B nút đỏ và nav đỏ có gạch chân trong ảnh. |
| 2 | Ngày danh sách dạng `dd/mm/yyyy`, API `yyyy-mm-dd` | Mở Lịch của tôi, đối chiếu GET `/api/bookings` | Chưa đạt | Đạt | A hiện `2026-12-14`; B hiện `14/12/2026`; API B vẫn trả `2026-12-14`. |
| 3 | Danh sách bằng thẻ, xếp được trên điện thoại | Mở hai màn ở desktop và màn hẹp | Chưa đạt | Đạt | A là các khối div không có kiểu thẻ; B dùng `.cards` với lưới tự xuống hàng. |
| 4 | Hủy đổi trạng thái, vẫn giữ sau tải lại | Hủy một lịch rồi tải lại | Chưa đạt | Đạt | A: số nút hủy từ 2 còn 1, bản ghi biến mất. B: bản ghi vẫn có trạng thái `Đã hủy` sau reload. |
| 5 | Hỏi lại trước khi hủy; từ chối không đổi | Bấm Hủy lịch, chọn Cancel | Chưa đạt | Đạt | A xóa ngay; B hiện hộp xác nhận, số nút hủy vẫn là 2 sau Cancel. |
| 6 | Thông báo bằng tiếng Việt | Đặt và hủy lịch | Đạt một phần | Đạt | Cả hai báo `Đã đặt phòng`; B còn báo `Đã hủy lịch` và câu hỏi xác nhận tiếng Việt. A không có câu hỏi hủy. |
| 7 | Chỉ xem và đặt phòng, không CRUD phòng | Xem mọi nút trên Phòng họp | Đạt | Đạt | Mỗi bản có 3 nút `Đặt phòng này`; không có thêm/sửa/xóa phòng. |
| 8 | Lịch của tôi chỉ hiện Nam, không đăng nhập | Xem lịch và dữ liệu API | Đạt | Đạt | API có lịch của Hà, giao diện mỗi bản chỉ hiện hai lịch của Nam; không có form đăng nhập. |
| 9 | Không chép dữ liệu giả từ mockup | Đối chiếu danh sách với API | Đạt | Đạt | Hai bản hiển thị dữ liệu seed của API; không có lịch `Ôn tập sprint` chỉ nằm trong ảnh mẫu. |
| 10 | Đặt phòng này chọn đúng phòng | Bấm nút ở thẻ Phòng Trúc, xem select | Chưa đạt | Đạt | A chọn `roomId=1` (Phòng Sen); B chọn `roomId=2` (Phòng Trúc). |
| 11 | Lịch đã hủy không chặn đặt lại | Hủy rồi đặt cùng ngày, giờ, phòng | Đạt | Đạt | A xóa bản ghi nên đặt lại được; B API trả thành công sau khi trạng thái thành `cancelled`. |

Màn đặt phòng có từ trước vẫn dùng được: hai ảnh người làm bài cung cấp cho thấy form mở được ở cả A và B; kiểm thử trình duyệt đã nhập nội dung, ngày và bấm `Đặt phòng`, cả hai đều báo `Đã đặt phòng`. Dữ liệu kiểm thử đã được xóa sau khi kiểm. Không có chức năng thêm/sửa/xóa phòng hoặc đăng nhập phát sinh ngoài yêu cầu. Ô ngày gốc của trình duyệt trong hai ảnh hiển thị `12/16/2026` theo ngôn ngữ trình duyệt; định dạng `dd/mm/yyyy` đã được kiểm ở danh sách và nhãn lọc ngày của B.

Lượt A đạt 4/11 đầy đủ, 1/11 một phần; lượt B đạt 11/11 theo các phép thử trên. Những quyết định về màu, định dạng ngày, cách hủy và xác nhận hủy không thể suy ra từ lời giao ngắn. Sai khác ở B về hiển thị ngày của bộ chọn ngày theo ngôn ngữ trình duyệt đã được sửa bằng nhãn ngày `dd/mm/yyyy`; các thao tác đã được kiểm lại.

**Giới hạn bằng chứng:** Hai bản được làm tuần tự trong phiên này; đây chưa phải bằng chứng về hai hội thoại mới độc lập. Để đáp ứng trọn tiêu chí quy trình, cần mở hai hội thoại mới cho A và B, dán đúng cùng câu trên, rồi lưu ảnh hoặc lịch sử hai hội thoại vào bài nộp. Repo GitHub của B cũng cần được tạo/đẩy lên trước khi có link nộp.
