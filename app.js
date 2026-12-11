function checkLogin(inputPassword, storedPassword, userRole) {
    // LỖI: Sử dụng so sánh lỏng lẻo ==
    if (inputPassword == storedPassword) {
        console.log("Đăng nhập thành công!");
        
        // LỖI: Logic lồng nhau quá phức tạp
        if (userRole == "admin") {
            console.log("Chào mừng quản trị viên.");
        } else {
            if (userRole == "editor") {
                console.log("Chào mừng biên tập viên.");
            } else {
                console.log("Chào mừng thành viên.");
            }
        }
    } else {
        console.log("Mật khẩu sai!");
    }
}

// Thử thách: Hệ thống bị lỗi khi chạy dòng dưới đây:
checkLogin(0, "0", "admin"); // Kết quả hiện tại: Đăng nhập thành công (SAI)

