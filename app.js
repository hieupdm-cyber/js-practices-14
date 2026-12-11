function checkLogin(inputPassword, storedPassword, userRole) {

     // 1. Kiểm tra mật khẩu
    if (inputPassword !== storedPassword) {
        return "Mật khẩu sai!";
    }

    // 2. Kiểm tra quyền người dùng
    const message = userRole === "admin"
        ? "Chào mừng quản trị viên."
        : userRole === "editor"
            ? "Chào mừng biên tập viên."
            : "Chào mừng thành viên.";

    return "Đăng nhập thành công! " + message;

}

// Thử thách: Hệ thống bị lỗi khi chạy dòng dưới đây:
checkLogin(0, "0", "admin"); // Kết quả hiện tại: Đăng nhập thành công (SAI)

// Discussion
// 1. Tại sao [] == "" trả về true, còn [] === "" trả về false?
// - == cho phép ép kiểu: mảng rỗng [] được chuyển thành chuỗi "", nên [] == "" là true.
// - === không ép kiểu, mảng và chuỗi là hai kiểu dữ liệu khác nhau nên trả về false.
// 2. Tại sao isVip && hasVoucher có thể thay thế if-else lồng nhau?

// Vì && sử dụng cơ chế short-circuit: nếu isVip là falsy, JavaScript không cần kiểm tra hasVoucher nữa.

//    Cách viết này ngắn gọn, dễ đọc hơn khi chỉ cần kiểm tra nhiều điều kiện cùng đúng.

// Lưu ý: Không có nghĩa là && luôn chạy nhanh hơn if-else; lợi ích chính là code gọn và tránh xử lý điều kiện không cần thiết.