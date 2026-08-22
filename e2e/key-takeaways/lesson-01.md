# 1. Playwright
## Khái niệm
- Là 1 framework
- Tiền thân là Puppeteer được microsoft tài trợ và phát triển
- ra đời 31/12/2020
## Ưu điểm
- Là cross browser: Viết code 1 lần nhưng chạy được trên tất cả các trình duyệt
- Là cross platform: Viết code 1 lần và chạy được trên hầu hết các hệ điều hành( linux, macos, windown)
- 1 Số tính năng: auto-waiting, auto retry, assertion > giúp giảm flaky tests ( lúc pass, lúc fail)
- Report thông tin đầy đủ:
+ Môi trường: thực hiện trên trình duyệt nào 
+ Chi tiết ở từng thời điểm: api nào, response trả về gì, ứng với dòng nào
+ Trace hiển thị chi tiết: thời gian chạy, lỗi ở vị trị nào
- Code gen: chỉ thao tác sẽ sinh ra code

# 2. Cài đặt playwright
1. Tạo thư mục
2. Mở thư mục bằng VS code/ terminal
3. Chạy lệnh: 
- npm init playwright@latest
- Liên tục nhấn enter đến khi hiển thị happy hacking

# 3. Push code lên github
B1:
- Tạo repo trên github
- Truy cập gihub > tạo repo trên github
- Copy link url(ssh) của repo
B2: run các lệnh trên tab terminal của visual code
1. Khởi tạo repo local 
git init
2.Tạo repo Github và liên kết repo local 
git remote add origin <url>
3. Thêm file vào staging 
git add .
4. Commit file 
git commit -m ""message""
5. Push code
git push origin main