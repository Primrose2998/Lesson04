# 1. GIT
## 1.1 UNDO
- *Git restore --staged < file_name>*: đưa 1 file stage về working directory.
- *Git restore --staged .* : đưa tất cả file stage về working directory.
- *Git reset Head~<Số_commit>* : Dùng để quay con trỏ HEAD về trước một số lượng commit nhất định trong lịch sử Git
VD: Git reset HEAD~2
## 1.2. Branching

|Branching | Mục đích |
|:-----|:----|
|Git branch <branch_name> | Tạo nhánh |
| Git branch| Hiển thị ds các nhánh  |
| git checkout <branch_name>|Di chuyển sang nhánh|
| git checkout -b <branch_name>| tạo và  chuyển sang nhánh vừa tạo |
| git branch -D <branch_name>| Xoá nhánh <branch_name> |

*Note*: đang không ở trong nhánh xoá
## 1.3. Git: ignore file
- *gitignore* là 1 file cấu hình quan trọng trong git, giúp chỉ định những file và thư mục nào sẽ không được theo dõi(untracked) bởi git.
# 2. Javascript

|convention = quy tắc | cách viết |VD |Quy tắc sử dụng |
|:-----|:----|:----|:----|
|snake_case |Tất cả các chữ viết thường, cách nhau bởi dấu gạch dưới |thanh_thao |Tạm thời k dùng |
|kebab-case | Tất cả các chữ viết thường, cách nhau bởi dấu gạch ngang|thanh-thao|Đặt tên file và folder |
|camelCase | chữ đầu viết thường, các chữ sau viết hoa chữ cái đầu tiên |thanhThao |Đặt tên biến, hàm |
|PascalCase | Tất cả các chữ cái đầu viết hoa |ThanhThao|Đặt tên class |

### 2.1. Object
- Dùng để lưu trữ dữ liệu dang key-value
- Cú pháp:

    **const/ let <variable_name> ={
    key1: value1,
    key2: value2,
    ....
    };**

    *Trong đó*:
    - *key*: 
        + *Giống quy tắc đặt tên biến*
        + *Luôn có kiểu string*
    - *Value: Có kiểu giống biến hoặc 1 object khác*
- Truy xuất giá trị của 1 object:
    - Sử dụng dấu .
        console.log(myInfo.name);
    - Sử dụng dấu ["<key>"]
        console.log(myInfo["name"]);
        console.log(myInfo["codingClass"]["name"]);

## 2.2 ARRAY
- Khai báo mảng:
    const arr = [3, 7, 9];
- Lấy phần tử theo index: [0], [1], [2]....

    VD:in ra phần tử thứ 0 trong array
    console.log(arr[0])
- Lấy ra độ dài của array:
    console.log(arr.lenght)

## 2.3. Function
- Function = hàm
- Là đoạn code được đặt tên và có thể tái sử dụng
- Thực hiện 1 nhiệm vụ hoặc 1 tính toán cụ thể
- Khai báo:
    **function <name_Function>() {**
    **//code**
    **}**
- Parameter
- Return value