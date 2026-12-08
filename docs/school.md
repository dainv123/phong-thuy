# Trường phái & quy ước — Phong Thủy

App dùng **`@nhatnguyet/fengshui@0.4.0`** (MIT), bản TypeScript của engine Nhật Nguyệt, kiểm bằng bộ ca kiểm của cùng engine.

## Ranh giới năm

| Tính năng | Ranh giới năm | Ghi chú |
| --- | --- | --- |
| **Quái mệnh / Bát Trạch** (`lifeGua`) | **Tết Nguyên đán Việt Nam** (UTC+7) | `yearBoundary: "lunar-new-year"`. Người sinh dương lịch trước Tết thuộc năm âm trước. |
| **Vận Tam Nguyên** (`periodOf`) & **lưu niên** (`annualStars`) | **Lập Xuân** (~4 tháng 2) | Tháng 1 / đầu tháng 2 có thể thuộc năm trước theo cách đếm này. Vận 9: 2024–2043. |

Sách quay quái mệnh tại Lập Xuân sẽ khác app cho người sinh giữa Tết và Lập Xuân. Có thể truyền số năm âm lịch thủ công vào API nếu muốn theo sách đó; UI mặc định theo Tết VN.

## Bát Trạch

- Quái số 1–9 (5 nam → 2, 5 nữ → 8).
- Đông tứ mệnh / Tây tứ mệnh + tám sao du niên: Sinh Khí, Thiên Y, Diên Niên, Phục Vị (tốt) và Họa Hại, Lục Sát, Ngũ Quỷ, Tuyệt Mệnh (xấu).

## Phi tinh (Huyền Không)

- Quy tắc **phái Thẩm** (沈氏玄空) cho hướng thường.
- Chưa tính thay quái (替卦) khi hướng sát mép sơn; chưa có sao tháng.
- Lưới UI: **Nam phía trên** như sách la bàn.

## Độ tin cậy

Đây là **bảng quy tắc trường phái**, không phải vật lý. Fixture vàng trong `tests/fixtures/` khóa output của lib đã pin; đối chiếu thêm với tài liệu / ví dụ Nhật Nguyệt khi đổi phiên bản.
