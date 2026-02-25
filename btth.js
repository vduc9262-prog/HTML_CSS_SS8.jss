
const squad = [

    ["Nguyen Van A", 10, "FW"],

    ["Tran Van B", 5, "MF"],

    ["Le Van C", 2, "DF"],

    ["Pham Van D", 12, "FW"],

    ["Hoang Van E", 0, "GK"],

    ["Dang Van F", 7, "MF"]

];

// chức năng 1 
let displaylistperson = (listperson) => {
    listperson.forEach((player) => {
        console.log(`${player[0]} (${player[2]}) : ${player[1]} Bàn Thắng `);
    });
};

displaylistperson(squad);

//chức năng 2 

const searchPlayer = () => {
    const searchName = prompt("nhập tên cầu thủ vào đây:  ").trim();
   
    const findUser = squad.find(player =>
        player[0].toLowerCase() === searchName.toLowerCase()
    );
   
    if (findUser == undefined){
        console.log("không tìm thấy cầu thủ bạn muốn !");
        
    } else {
        
    console.log(`${findUser[0]} (${findUser[2]}) : ${findUser[1]} Bàn Thắng `);
    
    }
};
// chức năng 3 

const filterByPosition = () => {
  const searchName = prompt("nhập vị trí cầu thủ :  ").trim();
   
    const findUser = squad.filter(player =>
        player[2].toLowerCase() === searchName.toLowerCase()
    );
   
    if (findUser ){
        console.log("không tìm thấy cầu thủ bạn muốn !");
        
    } else {
        
    console.log(`${findUser[0]} (${findUser[2]}) : ${findUser[1]} Bàn Thắng `);
    
    }
};
//chức năng 4 

const getTotalGoals = () => {
    const total = squad.reduce((sum, player) => sum + player[1], 0);
    console.log(`tổng số bàn thắng là  ${total} bàn`);
};

// chức năng 5 

const checkPerformance = () => {
    console.log("\nKIỂM TRA HIỆU SUẤT:");
    
   const hasZeroGoals = squad.some(player => player[1] === 0);
    if (hasZeroGoals) {
        console.log(" Có cầu thủ chưa ghi bàn");
    } else {
        console.log(" K có cầu thủ nào chưa ghi bàn");
    }
    
const allHaveScored = squad.every(player => player[1] > 0);
    if (allHaveScored) {
        console.log(" Tất cả cầu thủ đều đã ghi bàn");
    } else {
        console.log(" K phải tất cả cầu thủ đều đã ghi bàn");
    };
};

let choice; 
do {
  choice = +prompt(`
   --- QUẢN LÝ ĐỘI BÓNG ---

1. Xem danh sách

2. Tìm kiếm (Find)

3. Lọc vị trí (Filter)

4. Tổng bàn thắng (Reduce)

5. Kiểm tra hiệu suất (Some/Every)

0. Thoát
`);

switch(choice){
   case 1: 

   displaylistperson(squad);

   break;

   case 2: 

   searchPlayer(squad);

   break;

   case 3: 

   filterByPosition(squad);

   break;

   case 4: 

      getTotalGoals (squad);

   break;

   case 5: 

       checkPerformance(squad);

   break;

   case 0:

   alert("thoát luôn ! ");

   break;

  default:
    alert("lỗi chức năng ko có trong menu !");
    break;

}
 
} while( choice != 0 );



