Phần A - Đọc hiểu
Câu A1:
// Đoạn 1
console.log(x);
var x = 5;
-> undefined -> var được hoisted, nhưng giá trị chỉ được gán sau.

// Đoạn 2
console.log(y);
let y = 10;
-> ReferenceError -> let có TDZ (Temporal Dead Zone), không thể gọi trước khi khai báo.

// Đoạn 3
const z = 15;
z = 20;
console.log(z);
-> TypeError -> const là hằng số, không thể gán lại giá trị sau khi đã khởi tạo.

// Đoạn 4
const arr = [1, 2, 3];
arr.push(4);
console.log(arr);
-> [1, 2, 3, 4] -> const ngăn gán lại biến, nhưng không ngăn thay đổi thuộc tính/nội dung mảng.

// Đoạn 5
let a = 1;
{
    let a = 2;
    console.log("Trong block:", a);
}
console.log("Ngoài block:", a);
-> Trong block: 2, Ngoài block: 1 -> let có phạm vi block (scope), biến trong {} không ảnh hưởng bên ngoài.

Câu A2:

console.log(typeof null);              //  object
console.log(typeof undefined);         // undefined
console.log(typeof NaN);              // number
console.log("5" + 3);                 // 53
console.log("5" - 3);                 // 2
console.log("5" * "3");              // 15
console.log(true + true);            // 2
console.log([] + []);                // ""
console.log([] + {});                // "[object object]"
console.log({} + []);                // 0

Tại sao "5" + 3 và "5" - 3 khác nhau?
Sự khác biệt này nằm ở cách JavaScript xử lý Toán tử (Operators) và Chuyển đổi kiểu ngầm định (Type Coercion):

Toán tử + (Cộng/Nối chuỗi):

    Toán tử + trong JavaScript có hai vai trò: cộng số học hoặc nối chuỗi (concatenation).

    Quy tắc: Nếu một trong hai toán hạng là String, JavaScript sẽ ưu tiên chuyển đổi toán hạng còn lại thành String và thực hiện phép nối chuỗi.

    Vì "5" là String, số 3 bị ép kiểu thành "3". Kết quả là "5" + "3" = "53".

Toán tử - (Trừ):

    Toán tử - (cũng như *, /) chỉ có một vai trò duy nhất là thực hiện phép tính số học. Nó không có chức năng nối chuỗi.

    Quy tắc: Khi gặp các toán tử số học, JavaScript sẽ tự động chuyển đổi các toán hạng không phải số thành kiểu Number.

    Vì "5" là String, nó được ép kiểu thành số 5. Kết quả là 5 - 3 = 2.

Câu A3:

console.log(5 == "5");                // true   
console.log(5 === "5");               // fale
console.log(null == undefined);       // true
console.log(null === undefined);      // false
console.log(NaN == NaN);             // false
console.log(0 == false);             // false
console.log(0 === false);            // true
console.log("" == false);            // false

Câu A4:

false
0 (số không)
-0 (số không âm)
0n (BigInt zero)
"" (chuỗi rỗng)
null
undefined
NaN (Not a Number)

if ("0") console.log("A");           // A
if ("") console.log("B");            // không in
if ([]) console.log("C");            // C
if ({}) console.log("D");            // D
if (null) console.log("E");          // không in
if (0) console.log("F");             // không in
if (-1) console.log("G");            // G
if (" ") console.log("H");           // H

Câu A5:
cách 1: var chao = `Xin chào ${name}! Bạn ${age} tuổi.`;
cách 2: var link = `https://api.example.com/users/${userId}/orders?page=${page}`;
cách 3: var html = `<div class="card">
    <h2>${title}</h2>
    <p>${description}</p>
    <span>Giá: ${price}đ</span>
    </div>`;

Phần C - Suy luận
Câu C1
if (giaSauGiam = 0)
    -> Dùng = (gán) thay vì === (so sánh). Code sẽ luôn gán giaSauGiam = 0 và biểu thức trả về 0 (Falsy), nên log không bao giờ chạy.

    -> if (giaSauGiam === 0)

giaBan * phanTramGiam / 100
    -> Khi giaBan là chuỗi "100000", JS tự ép kiểu để tính toán. Tuy an toàn trong phép nhân/chia, nhưng về lâu dài rất nguy hiểm.

    -> const giaSauGiam = giaGoc - (giaGoc * phanTram / 100);

return không nhất quán
    -> Một trường hợp trả về string ("Phần trăm không hợp lệ"), trường hợp khác trả về number. Điều này làm người dùng hàm bị rối.

    -> return null;

console.log bên trong hàm
    -> Hàm nên làm nhiệm vụ tính toán. Việc console.log (hiệu ứng phụ) bên trong hàm làm giảm khả năng tái sử dụng hàm.

    -> console.log("Sản phẩm miễn phí!");

Thiếu else / Logic lỗi
    -> Nếu giaSauGiam = 0 không được thực hiện, hàm vẫn tiếp tục chạy. Nếu giá trị là âm, hàm vẫn trả về số âm.

    -> bỏ if

Lỗi "ẩn" trong vòng lặp
    -> var có scope toàn cục (hoặc function). Khi setTimeout chạy sau 1 giây, vòng lặp đã xong từ lâu, biến i đã là 5. Tất cả 5 lần gọi đều in ra "Item 5".

    -> for (let i = 0; i < 5; i++) {
        setTimeout(function() {
        console.log("Item " + i);
    }, 1000);
}
