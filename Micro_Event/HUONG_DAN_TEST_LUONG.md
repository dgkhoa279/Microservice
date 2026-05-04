# Hướng Dẫn Chạy Và Test Toàn Bộ Luồng Micro Event

Tài liệu này dùng cho cả nhóm khi cần chạy local và kiểm thử end-to-end toàn bộ hệ thống.

Lưu ý:

1. `user-service` đang dùng Java 21.
2. Các service còn lại đang dùng Java 17.
3. `user-service` dùng Redis để lưu refresh token, nên nếu service không khởi động được thì cần kiểm tra Redis local ở `localhost:6379`.

## 1. Cổng dịch vụ

| Thành phần | Cổng |
| --- | --- |
| PostgreSQL | `5432` |
| RabbitMQ | `5672` |
| RabbitMQ Management UI | `15672` |
| `user-service` | `8081` |
| `movie-service` | `8082` |
| `booking-service` | `8083` |
| `payment-service` | `8084` |
| `notification-service` | `8085` |
| `api-gateway` | `8080` |
| Frontend | `5173` |

Frontend mặc định gọi API qua gateway tại `http://localhost:8080/api/v1`.

## 2. Khởi động hạ tầng dùng chung

Mở terminal tại thư mục gốc của project rồi chạy:

```bash
docker compose up -d
```
Micro_Envent > docker compose up -d
Sau bước này, đảm bảo:

1. PostgreSQL đã lên.
2. RabbitMQ đã lên.
3. Script trong `init-db/` đã được nạp vào PostgreSQL.

Kiểm tra nhanh RabbitMQ tại:

`http://localhost:15672`

Tài khoản mặc định:

1. Username: `guest`
2. Password: `guest`

## 3. Thứ tự chạy backend

Khuyến nghị chạy theo thứ tự sau:

1. `user-service`
2. `movie-service`
3. `booking-service`
4. `payment-service`
5. `notification-service`
6. `api-gateway`

### Cách chạy
```bash
Micro_Envent/user-service > mvn spring-boot:run
Tương tự với các folder khác

## 4. Khởi động frontend

Vào thư mục `frontend` rồi cài dependency nếu cần:

```bash
npm install
```

Sau đó chạy:

```bash
npm run dev
```

Mở ứng dụng tại:

`http://localhost:5173`

## 5. Luồng test end-to-end

### Bước 1: Đăng ký tài khoản

1. Mở frontend.
2. Chọn màn hình đăng ký.
3. Tạo một tài khoản mới.

### Bước 2: Đăng nhập

1. Đăng nhập bằng tài khoản vừa tạo.
2. Kiểm tra token / trạng thái đăng nhập không bị lỗi.

### Bước 3: Chọn phim và suất chiếu

1. Vào danh sách phim.
2. Chọn một phim bất kỳ.
3. Chọn suất chiếu và ghế.

### Bước 4: Tạo booking

1. Bấm đặt vé.
2. Kiểm tra hệ thống tạo booking thành công.

### Bước 5: Thanh toán

1. Chuyển sang bước thanh toán.
2. Chọn phương thức thanh toán.
3. Xác nhận thanh toán.

### Bước 6: Kiểm tra kết quả

1. Trạng thái booking phải được cập nhật.
2. Notification service phải nhận được event từ RabbitMQ.
3. Có thể kiểm tra thêm trong RabbitMQ Management UI nếu cần đối chiếu queue/exchange.

## 8. Kiểm tra khi có lỗi

Nếu hệ thống không chạy đúng, hãy kiểm tra lần lượt:

1. PostgreSQL có đang chạy ở `5432` không.
2. RabbitMQ có đang chạy ở `5672` và `15672` không.
3. `user-service` có kết nối được Redis local không.
4. Các service backend có đúng port như bảng ở trên không.
5. Frontend có đang gọi gateway ở `http://localhost:8080/api/v1` không.

## 9. Ghi chú nhanh cho người test

1. Không cần gọi từng service riêng lẻ từ frontend, vì frontend mặc định đi qua `api-gateway`.
2. Nếu muốn test API thủ công, hãy bắt đầu từ gateway trước.
3. Nếu một service chưa lên, các bước sau có thể lỗi dây chuyền, nên ưu tiên kiểm tra backend theo đúng thứ tự ở mục 5.
