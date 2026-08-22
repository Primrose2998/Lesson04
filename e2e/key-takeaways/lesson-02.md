# 1. GIT
## Khái niệm
- Là 1 Distributed Version control system >> phổ biến nhất hiện nay.

## Ưu điểm
- Tình năng: dễ dùng, có nhiều tính năng vượt trội: branching, tốc độ xư rlys nhanh
- Chi phí: free
- Phổ biến: nhiều công ty dùng.
## 1.2. Các lệnh git 

Các lệnh git:
- **Git init** : là lệnh dùng để khởi tạo repo local 
- **Git add <file_name>** : Thêm file chỉ định <file_name> vào staging
- **Git add .** : Thêm tất cả các file vào staging
- **Git commit -m"message"** : commit file với nội dung "message" vào 
repo
- **Git status** :
    - file màu xanh: vùng staging
    - file màu đỏ: vùng working directory
- **Git log** : Kiểm tra ds các commit
|Git | Github |
|:-----|:----|
|- Là 1 phần mềm | - Là 1 dịch vụ web |
|- Cài trên máy của bạn|- Host trên website|
|- Là 1 command line tool|- Là công cụ có giao diện|
|- Là công cụ quản lý phiên bản, đưa file vào Git repository|- Là nơi để upload Git repository lên|
|- Có các tính năng của version control system|- Có các tính năng của version control system và 1 số tính năng khác ( Github Actions, Git-hub copilot)|

- **Git cấu hình**:
    - Dùng để đặt mặc định username và email cho toàn bộ các repo trên máy tính.
        - git config --global user.name "Tên"
        - git config --global user.email "Tên gmail" 
    - Cấu hình cho folder chỉ định
        - git config user.name "Tên"
        - git config user.email "Tên gmail" 

## 1.3. Các vùng git

- Woking directory
- Staging
- Repository

# 2.　JAVASCRIPT

- Khái niệm:
    - Là 1 ngôn ngữ lập trình
    - Chạy được nhờ browser engine suppport

## 2.1. Biến, hằng

- **Biến**: Có thể thay đổi được
    Khai báo:

    <Từ khoá> < tên biến> = giá trị

    Từ khoá: Var/ Let

    Vd: 
    centerName = "Thanh Thao"
    Let isloveplaywright = true;

    - **Var**:
        - Cú pháp cũ, ít sd, ra đời trc
        - Cho phép khai báo lại
        - Phạm bi global
    - **let**:
        - Cú pháp hiện đại và an toàn hơn, ra đời sau
        - Không cho phép khai báo lại
        - Phạm vi theo block

- **Hằng**: Dùng để khai báo các giá trị không có nhu cầu thay đổi.
    <Từ khoá> < tên hằng> = giá trị
    - **Const**: 
        - Viết tắt của constant
        - Dùng để khai báo hằng

## 2.2. Kiểu dữ liệu
- Kiểu nguyên Thuỷ ( primitive types):
    - Number
	- String
	- Boolean
	- Undefine
	- Null
	- Symbol
	- BigIn
Kiểu dữ liệu tham chiếu:
    - Object

## 2.3. Toán tử so sánh
- So sánh == (loose Equality): Tự động chuyển về cùng kiểu dữ liệu và so sánh.
- So sánh === (Strict Equality) (nên dùng):
    - So sánh giá trị và kiểu dữ liệu 
    - không chuyển đổi kiểu

## 2.4. Toán tử logic

- AND ( && ) >> True: nếu cả 2 vế của mệnh đề đều đúng.

- OR(||) >> True: nếu 1 trong 2 vế của mệnh đề là đúng.

## 2.5. Toán tử một ngôi
- Là toán tử chỉ cần một hạng để thực hiện
    - Prefix: toán tử nằm phía trước - tăng trước, trả về sau.
    - Postfix: toán tử nằm ở phía sau - trả về trước, tăng sau.

