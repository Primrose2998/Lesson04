/*
Hãy đếm và in ra có bao nhiêu cặp số từ 1 tới 100 có tổng chia hết cho 17. Xem format ở hình dưới".
Ví dụ:
(1, 16), (2, 15), (3, 14)... là cặp số hợp lệ vì có tổng chia hết cho 17 Lưu ý:
• Mỗi cặp số chỉ được đếm 1 lần - (1, 16) và (16, 1) là cùng 1 cặp
• 2 số trong cặp được phép bằng nhau - (17, 17), (34, 34).. là hợp lệ
*/

function findPairsDivisibleBy17(){
    let count = 0;
    for( let i = 1; i <=100; i++){
        for(let j = i; j <=100; j++){
            if((i+j) % 17 === 0){
            console.log(`(${i}, ${j})`);
            count++;
            }
        }
    }
    console.log(`\nTổng cộng: ${count} cặp`)
}
findPairsDivisibleBy17();
