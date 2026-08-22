# Javascript

## Phạm vi của biến

- Block scope( khối)
    - Biến được khia báo trong {}
    - Var: không bị giới hạn {} 
    - Let/const: bị giới hạn bởi {}. ra ngoài bị undefind

VD:

if(true) {
    var varVariable = "" var không có block scope"";
    let letVariable = "" let có block scope"";
    const constVariable = "" constcó block scope"";
}

console.log(varVariable); //OK -var không bị giới hạn bởi block
console.log(letVariable); // error: letVariable is not definded 
console.log(constVariable); // error: constVariable
- Function scope( hàm)
    - Biến được khai báo trong 1 hàm
    - Cả let/var/const ra ngoài hàm đều bị undefind

VD:

function myFunction(){
    var functionScoped = "Chỉ có thể truy cập trong hàm này";
    let alsoFunctionScoped = 'Tương tự';

    console.log(functionScoped); //OK
}

console.log(functionScoped); // Error: functionScoped is not defined
- Toàn cục (global)
    - Biến được khai báo ở dòng code tự do, không nằm trong khối hay hàm.

VD:

var globalVar = ""Tôi là biến toàn cục"";
let globallet = ""Tôi cũng là biến toàn cục"";

function testFunction(){
    console.log(globalVar); //Truy cập được
    console.log(globalLet); //Truy cập được
}

## Break

- Dùng để thoát hoàn toàn khỏi vòng lặp ngay lập tức.

VD:

//Thoát khi tìm thấy giá trị
for (let i=0; i< 10; i++){
    if(i===5){
        break; //Thoát vòng lặp khi i = 5
    }
    console.log(i);
}

//output: 0,1,2, 3, 4, 5

//VD thực tế: Tìm phần tử đầu tiên
const numbers = [1, 3, 8, 7, 9, 11, 10, 21, 100, 102, 104];
let firstEven = null;

for(let num of numbers){ // tương đương với câu for( let i = 0; i < numbers.length; i++){const num = numbers[i];}
    if(num %2 === 0){
        firstEven = num;
        break; // dừng ngay khi tìm thấy
    }
    console.log(`số ${num} không phải là số chẵn`);
}

console.log(`Số chẵn đầu tiên là ${firstEven}`);

## Continue

- Dùng nó để bỏ qua phần còn lại của vòng lặp hiện tại và chuyển sang lần lặp tiếp theo.

VD:

"//Vd thực tế: Lọc dữ liệu
 const scores = [85, 92, 78, 95, 60, 88];
 console.log("" điểm > =88"");

 for(let i = 0; i< scores.length; i++){
    const score = scores[i];
    if(score < 80){
        continue; // bỏ qua điểm < 80
    }
    console.log(score);
 }
 //output: 85, 92, 95, 88"

 ## Câu điều kiện

### 1. IF

- Cú pháp:

    IF (<điều kiện>) {
    //code
    }

- Cách hoạt động:
    - Nếu <điều kiện> đúng >> chạy // code trong {}
- VD:

    if (hour <= 11 && hour >= 6) {
        console.log("Good morning");
    } 

### 2. IF... ELSE

- Cú pháp:

    IF (<điều kiện>) {
    //code
    }ELSE{
    /code
    }

- Cách hoạt động:
    - Nếu <điều kiện> IF đúng >> chạy // code trong {}, nếu sau chạy code else
- VD:

    let score = 75;
    if(score >= 60){
        console.log(""bạn đã qua môn"");
    }
    else{
        console.log(""bạn cần học lại"");
    }

### 3. IF... ELSE IF ...  ELSE
- Cú pháp:

    IF (<điều kiện>) {
    //code
    }ELSE IF(<điều kiện>){
    //code
    }ELSE IF{
    //code
    }

- Kiểm tra nhiều điều kiện theo thứ tự

### 4. Switch...case

- Cú pháp:

    switch (expression) {
    case value1:
        // Code chạy khi expression === value1
        break;
    case value2:
        // Code chạy khi expression === value2
        break;
    default:
        // Code chạy khi không khớp với case nào
    }

- Thành phần:
    - **expression**: Biểu thức hoặc giá trị cần đem đi so sánh.
    - **case**: Giá trị cụ thể để so khớp với expression. JavaScript sử dụng phép so sánh nghiêm ngặt === (giống cả kiểu dữ liệu và giá trị).
    - **break**: Dùng để thoát khỏi khối lệnh switch ngay khi tìm thấy kết quả khớp. Nếu không có break, chương trình sẽ tiếp tục chạy xuống các case bên dưới (hiện tượng fall-through).
    - **default**: Chạy khi không có case nào khớp với giá trị của expression (tương đương với lệnh else).
- VD:

    let day = 2;
    let dayName;

    switch (day) {
    case 1:
        dayName = "Thứ Hai";
        break;
    case 2:
        dayName = "Thứ Ba";
        break;
    case 3:
        dayName = "Thứ Tư";
        break;
    default:
        dayName = "Không xác định";
    }

    console.log(dayName); // Kết quả: "Thứ Ba"

## Ternary operator (toán tử điều kiện)

- Là cách viết ngắn gọn của if... else
 VD:

    let age = 20;
    let status = (age >= 18) ? "người lớn" : "trẻ em";
    console.log(status); //người lớn

Tương đương:

    let age = 20;

    If(age >= 18) {
    console.log("người lớn" );}
    else{ 
        console.log("trẻ em")};

## Vòng lặp
### 1. Vòng lặp for
**For (i)**
- Cú pháp:

    For (<điều kiện khởi tạo>; < điều kiện lặp>; cập nhật){
    //code}

- Cách hoạt động: 
    - Điều kiện khởi tạo: chạy một lần duy nhất, khi bắt đầu vòng lặp
    - Điều kiện lặp: nếu đúng thì chạy tiếp, nếu sai thì dừng
    - Cập nhật: Chạy vào mỗi cuối vòng lặp, để thay đổi giá trị của biến đếm
- VD:

    For ( let i =0; i< 5; i++) {
    console.log("" xin chào"" + i) 
    }
### 2. Vòng lặp nâng cao
#### for... in loop
- Dùng để duyệt qua các thuộc tính (properties) của 1 project.
- Cú pháp:

    For ( let key in object){
    //code
    }
Vd:

//với object
const person = {
    name: "John",
    age: 30,
    city: "HaNoi"
};

for ( let key in person) {
    console.log(key+ ": " + person[key]);
}
//output:
//    name: "John",
//    age: 30,
//   city: "HaNoi"

//Với Array (không khuyến khích)
const colors = ["red", "green", "blue"];

for (let index in color){
    console.log(index+ ": " + colors[index]);
}
//output:
//0: red
//1: green
//2: blue

#### forEach method
- Method của Array để thực thi một function cho mỗi phần tử. Không thể dùng break hoặc continue

## Utils function

- Là các hàm có sẵn của javaScript, giúp việc code trở nên nhanh hơn gọn hơn
- **String utils**: Các hàm xử lý chuỗi
- **Array utils**: Các hàm xử lý mảng

## String utils
- Là các hàm xử lý chuỗi.

### 1. Bỏ khoảng trắng

- **trim()**: Bỏ khoảng trắng 2 đầu
- **trimStart()**: Bỏ khoảng trắng bên trái
- **trimEnd()**: Bỏ khoảng trắng bên phải

### 2. Chuyển đổi  HOA -> thường
- **toUpperCase**: chữ thường -> chữ hoa
- **toLowerCase**: Chữ hoa -> chữ thường
- VD:

    let str = "JavaScript";

    str.toUpperCase();// "JAVASCRIPT"
    str.toLowerCase(); //"javascript"
    console.log(str.toUpperCase());
    console.log(str.toLowerCase());

### 3. Includes
- Kiểm tra chuỗi **có bao gồm chuỗi con**
- VD:

    let text = "Hello World";
    //Kiểm tra chuỗi có chứa chuỗi con hay không
    console.log(text.includes("World")); //True

    console.log(text.includes("JaveScript")); //False

    //phân biệt hoa thường
    console.log(text.includes("world")); //false

    console.log(text.includes("Hello")); //True

### 4. split
- Dùng để cắt chuỗi
- VD:

    let text = "Hello World JavaScript";
    //Cắt chuỗi theo khoảng trắng
    console.log(text.split(" "));
    // ["Hello", "World", "JavaScript"]

    //----
    let email = "user@gmail.com"

    email.split("@");
    //["user", "gmail.com"]

    let date ="2024-01-25";
    date.split("-");
    //["2024", "01", "25"]

### 5. Replace
- Dùng để **thay thế chuỗi con bằng chuối con khác**
- VD:

    let text = "Hoc playwright từ chưa biết gì";
    //Thay thế chuỗi con
    console.log(text.replace("chưa biết gì", "biết chút chút"));
    //Hoc playwright từ biết chút chút

##  Utils function - Array
### 1. Thêm phần tử vào mảng
- ***push(<phần tử>)**: Thêm phần tử vào cuối mảng
    VD:

    let arr = [1, 2, 3];

    //Thêm vào cuối -push()
    arr.push(4);
    console.log(arr);
    //[1, 2, 3, 4];

- **unshift(<phần tử>)**: Thêm phần tử vào đầu mảng
    VD: 

    //Thêm vào đầu -unshift()
    arr.unshift(0);
    console.log(arr);
    //[0, 1, 2, 3, 4]

- **splice(<vị trí>, <Số phần tử cần xoá>, <phần tử thêm vào>)**: Thêm phần giữ vào giữa.
    Vd:

    //Thêm vào giữa -splice(vị trí, 0, phần tử)
    arr.splice(2, 0, 1.5);
    console.log(arr);
    //[0, 1, 1.5, 2, 3, 4]

### 2. Xoá phần tử khỏi mảng
- **pop()**: Xoá phần tử ở cuối mảng
    VD:

    let arr = [0, 1, 1.5, 2, 3, 4];
    arr.pop();
    console.log(arr);
    //[0, 1, 1.5, 2, 3]

- **shift()**: Xoá phần tử ở đầu mảng
    VD:

    arr.shift();
    console.log(arr);
    //[1, 1.5, 2, 3]

    - **splice(<vị trí>, <Số phần tử cần xoá>)**: Xoá phần giữ ở giữa
    VD:

    arr.splice(1,2);
    console.log(arr);
    //[1, 3]

### 3. Tìm kiếm 
- **find()**: Trả về phần tử đầu tiên hợp lệ.
    VD:

    const numbers = [5, 12, 8, 130, 44];

    //find() - trả về phần tử đầu tiên > 10
    let first = numbers.find(num => num > 10);
    console.log(first);
    //12            

- **filter()**: Trả về tất cả các phần tử hợp lệ.
    VD:

    //filter() - trả về tất cả phần từ > 10
    let all = numbers.filter(num => num > 10);
    console.log(all);
    //[12, 130, 44]

### 4. Biến đổi mảng
- **map**: Tạo mảng mới bằng cách áp dụng một hàm lên từng phần tử của mảng gốc. Trả về mảng mới có cùng độ dài.
    VD:

    let numbers = [0, 1, 2, 3, 4, 5]

    //Nhân mỗi phần tử với 2
    let doubled = numbers.map(num => num*2);
    console.log(doubled);
    //[0, 2, 4, 6, 8, 10]

### 5. Sắp xếp mảng
- **sort(a, b) => a - b**: 
    - So sánh từng cặp phần từ a và b
    - Trả về số âm: a đứng trước b
    - Trả về số dương: b đứng trước a
    - Trả về 0: giữ nguyên thứ tư
    VD: 

    let numbers = [40, 100, 1, 5, 25, 10];

    //Sắp xếp tăng dần
    numbers.sort((a, b) => a-b);
    console.log(numbers);
    //[1, 5, 10, 25, 40, 100]

    //Sắp xếp giảm dần
    numbers.sort((a, b) => b-a);
    console.log(numbers);
    //[100, 40, 25, 10, 5, 1]