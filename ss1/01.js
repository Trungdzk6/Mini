// 1. Khởi tạo dữ liệu mẫu với 3 mảng song song
let names = ["iPhone 15", "Samsung S23", "Oppo Reno", "Xiaomi 13", "Nokia C20"];
let prices = [1200, 900, 450, 600, 80];
let stocks = [10, 5, 0, 8, 15];

let loop = true;

// 2. Vòng lặp duy trì Menu điều khiển
while (loop) {
  let choice = prompt(`--- HỆ THỐNG QUẢN LÝ KHO HÀNG ---
1. Lọc sản phẩm cao cấp (>500)
2. Kiểm định trạng thái dữ liệu (Hết hàng/Giá sàn)
3. Phân tích giá trị vốn hóa (Tổng tài sản)
4. Triển khai chiến dịch chiết khấu (Giảm 10%)
5. Truy vấn sản phẩm theo từ khóa
6. Báo cáo tình trạng tồn kho
7. Thoát chương trình

Vui lòng nhập lựa chọn của bạn (1-7):`);

  // Kiểm tra nếu người dùng nhấn Cancel hoặc để trống
  if (choice === null) {
    loop = false;
    break;
  }

  switch (Number(choice)) {
    case 1:
      // Chức năng 1: Lọc sản phẩm cao cấp (>500)
      // Sử dụng filter để lọc index, sau đó map để lấy tên
      let highEndProducts = names.filter((_, index) => prices[index] > 500);
      alert(
        "Danh sách sản phẩm cao cấp (>500):\n" +
          (highEndProducts.join(", ") || "Không có sản phẩm nào")
      );
      break;

    case 2:
      // Chức năng 2: Kiểm định trạng thái dữ liệu
      // some: ít nhất 1 sp hết hàng; every: tất cả sp > 100
      let hasOutOfStock = stocks.some((s) => s === 0);
      let isAllAbove100 = prices.every((p) => p > 100);

      alert(`Kết quả kiểm định:
- Có sản phẩm hết hàng: ${hasOutOfStock ? "Có" : "Không"}
- Tất cả sản phẩm giá > 100: ${isAllAbove100 ? "Đúng" : "Sai"}`);
      break;

    case 3:
      // Chức năng 3: Phân tích giá trị vốn hóa
      // Sử dụng reduce để tính tổng: sum (price * stock)
      let totalValue = prices.reduce((total, price, index) => {
        return total + price * stocks[index];
      }, 0);
      alert(
        `Tổng giá trị tài sản hiện có trong kho: ${totalValue.toLocaleString()} USD`
      );
      break;

    case 4:
      // Chức năng 4: Triển khai chiến dịch chiết khấu (Giảm 10%)
      // Cập nhật trực tiếp vào mảng prices gốc
      prices.forEach((price, index) => {
        prices[index] = price * 0.9;
      });
      alert("Đã cập nhật giảm giá 10% cho toàn bộ sản phẩm!");
      break;

    case 5:
      // Chức năng 5: Truy vấn sản phẩm theo từ khóa
      let keyword = prompt("Nhập tên sản phẩm cần tìm:").toLowerCase();
      let results = [];

      names.forEach((name, index) => {
        if (name.toLowerCase().includes(keyword)) {
          results.push(
            `${name} - Giá: ${prices[index]} - Kho: ${stocks[index]}`
          );
        }
      });

      alert(
        results.length > 0
          ? "Kết quả tìm kiếm:\n" + results.join("\n")
          : "Không tìm thấy sản phẩm nào."
      );
      break;

    case 6:
      // Chức năng 6: Báo cáo tình trạng tồn kho
      // Sử dụng map để tạo mảng trạng thái mới
      let statusReport = stocks.map((qty, index) => {
        let status = qty > 0 ? "Còn hàng" : "Hết hàng";
        return `${names[index]}: ${status} (${qty})`;
      });
      alert("Báo cáo tồn kho:\n" + statusReport.join("\n"));
      break;

    case 7:
      // Chức năng 7: Thoát
      loop = false;
      alert("Đã thoát chương trình. Hẹn gặp lại!");
      break;

    default:
      alert("Lựa chọn không hợp lệ. Vui lòng nhập từ 1 đến 7.");
      break;
  }
}