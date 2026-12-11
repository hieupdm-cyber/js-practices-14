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

