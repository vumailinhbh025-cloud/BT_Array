window.onload = (e) => {
    console.log(arrNumber)
}

let arrNumber = []
document.querySelector('#btnThemSo').onclick = () => {
    let so = +document.querySelector('#soNhap').value;
    //output: input sau khi thêm
    //process:
    arrNumber.push(so);
    //In mảng ra giao diện
    document.querySelector('#ketQua').innerHTML = arrNumber;
}

//BT1 
import { sumArrNum, countNum, findIndexMin, findDuong, findDuongMin, findSoChan, swapNumber,findFirstNum, countNumInteger,countNumber} from "../util/method.js";
document.querySelector('#btnTongSoDuong').onclick = () => {
    //input arrNum có rồi
    //output 
    let sum = sumArrNum(arrNumber)
    document.querySelector('#ketQua1').innerHTML = `
    Tổng các số dương là ${sum}`
}

//BT 2
document.querySelector('#btnDemSoDuong').onclick = () => {
    let countArr = countNum(arrNumber);
    let count = countArr.length;
    document.querySelector('#ketQua2').innerHTML = `
    Có ${count} số dương trong mảng là: ${countArr.join('; ')}`
}

//BT3
document.querySelector('#btnSoNhoNhat').onclick = () => {
    let indexMin = findIndexMin(arrNumber)
    document.querySelector('#ketQua3').innerHTML =
        `Số nhỏ nhất là ${indexMin}`
}
//BT4
document.querySelector('#btnSoDuongNhoNhat').onclick = () => {
    let slicedArrNumber = findDuong(arrNumber).slice();
    if (slicedArrNumber.length == 0) {
        document.querySelector('#ketQua4').innerHTML = `Không có số dương trong mảng`
    } else {
        let minDuong = findDuongMin(slicedArrNumber);
        document.querySelector('#ketQua4').innerHTML = `
    Số dương nhỏ nhất là ${slicedArrNumber[minDuong]}
    `
    }

}
//BT5
document.querySelector('#btnSoChanCuoiCung').onclick = () =>{
            /**Cách 1 */
    // let soChan = findSoChan(arrNumber) //soChan lúc này là một con số (giá trị lấy ra từ arrNum[index]). Con số thì không có thuộc tính .length nên kết quả so sánh này luôn sai.
    // if(soChan === -1){
    //     document.querySelector('#ketQua5').innerHTML = `Mảng không có số chẵn nào!`
    // }else{
    //     document.querySelector('#ketQua5').innerHTML = `Số chẵn cuối cùng trong mảng là: ${soChan}` 
    //     //soChan bản thân nó đã là con số cuối cùng (ví dụ số 8). Nếu bạn viết arrNumber[8], máy sẽ tìm phần tử ở vị trí thứ 8. Nếu mảng của bạn chỉ có 3-4 số, nó sẽ trả về undefined.
    // }

            /**Cách 2 */
    let soChan = findSoChan(arrNumber)
    if (soChan == -1) {
        document.querySelector('#ketQua5').innerHTML = `Mảng không có số chẵn nào!`
    }else {
        document.querySelector('#ketQua5').innerHTML = `Số chẵn cuối cùng trong mảng là: ${arrNumber[soChan]}`
    }
}

//BT 6
document.querySelector('#btnĐoiCho').onclick = () =>{
    let location1 = +document.querySelector('#nhapViTri1').value;
    let location2 = +document.querySelector('#nhapViTri2').value; 
    //Gọi hàm đổi chỗ (truyền mảng và 2 vị trí vào)
    swapNumber(arrNumber, location1, location2)
    //In ra giao diện
    document.querySelector('#ketQua6').innerHTML = `Mảng sau khi đổi chỗ là: ${arrNumber}`
}
//BT 7
document.querySelector('#btnSapXepTang').onclick = () =>{
    let arrNumberTang = _.orderBy(arrNumber, [], ['asc']);
    document.querySelector('#ketQua7').innerHTML = `
    Mảng sau khi sắp xếp: ${arrNumberTang}`
}
//BT8
document.querySelector('#btnTimSoNguyenTo').onclick = () =>{
    document.querySelector('#ketQua8').innerHTML = findFirstNum(arrNumber)
}
//BT 9 
let newNum = [];
document.querySelector('#btnThemSo2').onclick = () =>{
    let numberNew = +document.querySelector('#soNhap2').value; 
    newNum.push(numberNew)
    document.querySelector('#ketQua9a').innerHTML =` Mảng mới là: ${newNum} `
}
document.querySelector('#btnDemSoNguyen').onclick = () =>{
    let countArr = countNumInteger(newNum);
    let countNum = countArr.length;
    if(countArr.length == 0){
        document.querySelector('#ketQua9b').innerHTML =` Không có số nguyên trong mảng mới`
    }else{
        document.querySelector('#ketQua9b').innerHTML =`
        Có ${countNum} số nguyên trong mảng mới là:  ${countArr.join('; ')}
    `
    } 
}
//BT10 
document.querySelector('#btnSoSanh').onclick = () =>{
    document.querySelector('#ketQua10').innerHTML = countNumber(arrNumber)
}

