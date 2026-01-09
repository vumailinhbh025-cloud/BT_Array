// arrNum = [9,5,3,-4,6]

export let sumArrNum = (arrNum) =>{
    let sum = 0
    for (let value of arrNum){
        if (value > 0){
            sum = sum+ value
        }
    }
    return sum;
}

//BT2
export let countNum = (arrNum) =>{
    let count = []; 
    for(let value of arrNum){
        if(value >0){
            count.push(value)
        }
    }
    return count;
}

//BT3 
        //Cách 1: for in
// export let findIndexMin = (arrNum) =>{
//     let indexMin = 0;
//     let min = arrNum[indexMin];
//     for (let index in arrNum){
//         if(arrNum[index] < min){
//             min = arrNum[index]
//             indexMin = index
//         }
//     }
//     return indexMin;
// }

        //Cách 2 for of
export let findIndexMin = (arrNum) =>{
    let indexMin = 0;
    let min = arrNum[indexMin];
    for (let value of arrNum){
        if(value < min){
            min = value
        }
    }
    return min;
}

//Bt4
export let findDuong = (arrNum) =>{
    let duong = []
    for(let value of arrNum){
        if(value > 0){
            duong.push(value) 
        }
    }
    return duong
}
export let findDuongMin = (arrNumNew) =>{
    let indexMinDuong = 0;
    let minDuong = arrNumNew[indexMinDuong];
    for(let index in arrNumNew){
        if(arrNumNew[index] <minDuong){
            minDuong = arrNumNew[index]
            indexMinDuong = index 
        }
    }
    return indexMinDuong
}
//BT5
// export let findSoChan = (arrNum) =>{
//     let ketQua =-1 //(Vì đề bảo nếu không có số chẵn thì trả về -1)
//     for(let index in arrNum){
//         if(arrNum[index] % 2 == 0){
//             ketQua = arrNum[index]
//         }
//     }return ketQua; 
// }

export let findSoChan = (arrNum) =>{
    let indexKetQua = -1;
    for(let index in arrNum){
        if(arrNum[index] %2 == 0){
            indexKetQua = index
        }
    }
    return indexKetQua; 
}

//let students = ["An", "Bình", "Chi", "Dũng"]
//// Ta muốn đổi "An" (index 0) với "Dũng" (index 3)
// let i = 0;
// let j = 3;

//// Áp dụng logic biến tạm
// let temp = students[i];   // temp = "An"
// students[i] = students[j]; // Vị trí 0 giờ là "Dũng" -> ["Dũng", "Bình", "Chi", "Dũng"]
// students[j] = temp;        // Vị trí 3 giờ là "An"   -> ["Dũng", "Bình", "Chi", "An"]

// console.log("Sau khi đổi:", students);  // ["Dũng", "Bình", "Chi", "An"]

//BT 6
export let swapNumber = (arrNum, i, j) =>{
    let temp = arrNum[i]
    arrNum[i] = arrNum[j]
    arrNum[j] = temp; 
}

//BT8
export let findFirstNum = (arrNum) =>{
    let ketLuan = ''
    for (let n of arrNum){
        let demUoc = 0
        for(let soChia =1; soChia <= n; soChia++){
            if(n % soChia == 0){
                demUoc ++
            }
        }
        if(demUoc == 2){
            ketLuan = `Số ${n} là số nguyên tố đầu tiên trong mảng`;
            break; 
            // DÙNG BREAK TẠI ĐÂY để dừng duyệt mảng ngay lập tức
        }else{
            ketLuan = "Không tìm thấy số nguyên tố trong mảng"
        }
    }
    return ketLuan
}

//BT 9 
export let countNumInteger = (arrNum)=>{
    let countInteger = []
    for(let value of arrNum) {
        if(Number.isInteger(value)){
            countInteger.push(value)
        }
    } 
    return countInteger;
}
//BT 9 
export let countNumber =(arrNum) =>{
    let countAm = 0;
    let countDuong = 0;
    let ketLuan = ''
    for (let value of arrNum){
        if(value > 0){
            countDuong++
        }else{
            countAm++
        }
    }
    if(countAm > countDuong){
        ketLuan = ` Số Âm > Số Dương`
    }else if(countAm < countDuong){
        ketLuan = ` Số Âm < Số Dương`
    }else if (countAm = countDuong) {
        ketLuan = ` Số Âm = Số Dương`
    }
    return ketLuan
}
