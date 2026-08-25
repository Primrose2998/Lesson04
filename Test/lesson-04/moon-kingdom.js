/*
Bài 1: Tạo hàm createCharacters:
• Khai báo mảng các object: characters có các thuộc tính: name, level, health.
• Sử dụng hàm map đề tạo ra mảng mới: charactersPowerUp:
• thuộc tính name: UPPERCASE của name gốc
• level: x2 của level gốc |
• health: x3 của health gốc
• Sử dụng hàm filter để lọc ra các phần tử có chỉ số health > 1000. Đặt tên mảng mới lọc được này là "possibleWinners"
*/

function creatCharacters(character){
    const characterPowerUp = character.map(character =>({
        name: character.name.toUpperCase(),
        level: character.level * 2,
        health: character.health* 3
    }))
    const possibleWinners = character.filter(character => character.health> 1000);

    console.log(characterPowerUp);
    console.log(possibleWinners);
}

creatCharacters([
        {'name': 'a','level': 2, 'health': 1000},
        {'name': 'aB','level': 1, 'health': 100},
        {'name': 'bcBA','level': 6, 'health': 1200},
        {'name': 'dbA','level': 3, 'health': 900},
        {'name': 'ycd','level': 5, 'health': 1100}
]);

/*
Bài 2: Tạo hàm printLeaderboard:
• Nhận vào tham số: players là mảng các object: [name: "Mario", score:
1000}, ...]
• Sắp xếp mảng người chơi theo thứ tự score từ cao đến thấp.
• In ra bảng xếp hạng. Lưu ý: với 3 vị trí 1, 2, 3, hãy thêm huy chương phía trước('🥇', '🥈', '🥉')
*/

function printLeaderboard(players){
    players.sort((a,b) => b.score - a.score)
    players.forEach((player, index) => {
        const medal = ['🥇', '🥈', '🥉'][index] || `${index + 1}.`;
        console.log(`${medal} ${player.name}: ${player.score}`);
    });

}

printLeaderboard([
    {name: "Mario", score: 1000}, 
    {name: "Luigi" , score: 500},
    {name: "Peach" , score: 850},
    {name: "Yoshi" , score: 800},
    {name: "Phong" , score: 900}
])



