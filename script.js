/* =====================================================
   script.js - Portfolio của Dương Văn Quy
   Mỗi chức năng là MỘT hàm riêng, được gọi ở cuối file
   (khi trang tải xong - sự kiện DOMContentLoaded).
   ===================================================== */


/* ---------- 1. HIỆU ỨNG KỸ NĂNG ----------
   Khi cuộn tới vòng tròn / thanh kỹ năng, thêm class "animate"
   để CSS chạy hiệu ứng từ 0% lên đúng mức. */
function initSkillAnimation() {
    const skillItems = document.querySelectorAll(".div-circle, .soft-bar");

    // IntersectionObserver: báo cho mình biết khi phần tử xuất hiện trên màn hình
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("animate");
                observer.unobserve(entry.target); // chỉ chạy 1 lần
            }
        });
    }, { threshold: 0.3 }); // thấy được 30% là chạy

    skillItems.forEach((item) => observer.observe(item));
}


/* ---------- 2. LỌC DỰ ÁN THEO NHÓM ----------
   Bấm nút lọc -> chỉ hiện thẻ có data-category trùng với data-filter của nút. */
function initProjectFilter() {
    const filterBtns = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll(".project-card");
    const countEl = document.getElementById("project-count");

    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            // Nút nào được bấm thì có class "active", các nút khác bỏ đi
            filterBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            const filter = btn.dataset.filter; // "all", "website" hoặc "ui"
            let visibleCount = 0;

            cards.forEach((card) => {
                const isMatch = filter === "all" || card.dataset.category === filter;
                card.style.display = isMatch ? "grid" : "none";
                if (isMatch) visibleCount++;
            });

            countEl.textContent = "Hiển thị " + visibleCount + " / " + cards.length + " dự án";
        });
    });
}


/* ---------- 3. DỮ LIỆU CHI TIẾT DỰ ÁN ----------
   Mỗi dự án có một số (1, 2, 3) trùng với data-id của nút "Xem chi tiết". */
const projectDetails = {
    1: {
        category: "WEBSITE",
        title: "Landing page FlowAI",
        origin: "Nguồn gốc: Bài tập thực hành môn Thiết kế web (tệp bai1.css); thương hiệu FlowAI là giả định.",
        status: "Mức độ hoàn thiện: Đã xong giao diện tĩnh các phần chính, chưa tích hợp JavaScript.",
        problem: "Cần một trang giới thiệu rõ ràng để người dùng hiểu nhanh tính năng của ứng dụng quản lý công việc bằng AI.",
        features: [
            "Thanh điều hướng gọn gàng dẫn tới từng khu vực",
            "Khu hero hai cột kết hợp hình minh họa nổi bật",
            "Khối số liệu thống kê (50k+ người dùng, 4.9/5 đánh giá)",
            "Mục trình bày các tính năng chính"
        ],
        contributions: [
            "Lên bố cục và chọn bảng màu cho toàn trang",
            "Xây dựng cấu trúc HTML5 ngữ nghĩa",
            "Căn chỉnh layout bằng CSS Flexbox và Grid"
        ],
        challenges: [
            "Bố cục hero hai cột bị lệch khi thu nhỏ màn hình: chuyển về một cột bằng Media Query."
        ],
        result: "Nắm vững cách kết hợp Flexbox và Grid cho một landing page hoàn chỉnh.",
        tech: ["HTML", "CSS", "Flexbox", "Grid"],
        source: "https://github.com/duongvanquy07krb/myWebProject/tree/main/FlowAI",
        demo: "https://duongvanquy07krb.github.io/myWebProject/FlowAI/"
    },
    2: {
        category: "WEBSITE",
        title: "Trang sản phẩm forma®",
        origin: "Nguồn gốc: Bài tập thực hành môn Thiết kế web (tệp bai4.css); thương hiệu forma® là giả định.",
        status: "Mức độ hoàn thiện: Đã xong giao diện trưng bày danh sách sản phẩm tĩnh, chưa có chức năng giỏ hàng hay thanh toán bằng JavaScript.",
        problem: "Cần một trang cửa hàng gọn, dễ nhìn, giúp người xem lướt và so sánh sản phẩm phụ kiện góc làm việc nhanh.",
        features: [
            "Thanh điều hướng và tiêu đề giới thiệu cửa hàng gọn gàng",
            "Lưới thẻ sản phẩm (bàn phím, chuột, tai nghe, headphone, loa, đồng hồ, máy ảnh)",
            "Mỗi thẻ có nhãn, hình ảnh, danh mục, tên và mô tả ngắn",
            "Màu nền nhẹ nhàng, đồng bộ với ảnh minh họa sản phẩm"
        ],
        contributions: [
            "Chọn hệ màu nền nhẹ và kiểu chữ nhất quán",
            "Chuẩn bị và sắp xếp bộ ảnh sản phẩm trong thư mục image/",
            "Dựng lưới thẻ sản phẩm bằng HTML và CSS Grid"
        ],
        challenges: [
            "Ảnh sản phẩm có nền và kích thước khác nhau làm thẻ không đồng đều: xử lý bằng khung cố định và object-fit: contain."
        ],
        result: "Màu sắc, khoảng cách và khung ảnh nhất quán giúp trang trưng bày trông chuyên nghiệp hơn.",
        tech: ["HTML", "CSS Grid"],
        source: "https://github.com/duongvanquy07krb/myWebProject/tree/main/Forma",
        demo: "https://duongvanquy07krb.github.io/myWebProject/Forma/"
    },
    3: {
        category: "THIẾT KẾ GIAO DIỆN",
        title: "Trang thử hiệu ứng CSS transform và animation",
        origin: "Nguồn gốc: Bài tập tự học CSS3 (thuần HTML và CSS, không dùng ảnh hay JavaScript).",
        status: "Mức độ hoàn thiện: Xong toàn bộ các ô minh họa hiệu ứng transform và animation.",
        problem: "Cần một trang trực quan để thử nghiệm và ghi nhớ cách hoạt động của các thuộc tính chuyển động trong CSS.",
        features: [
            "Nhóm ô minh họa transform: scale, rotate, translate, skew, 3D flip",
            "Nhóm ô minh họa animation: bounce, pulse, spin, slide, đổi màu",
            "Tương tác mượt khi rê chuột (hover) vào từng ô"
        ],
        contributions: [
            "Viết toàn bộ HTML và CSS cho các hiệu ứng",
            "Căn chỉnh lưới ô minh họa đều nhau trên nền tối"
        ],
        challenges: [
            "Hiệu ứng lật thẻ 3D bị che mặt sau: xử lý bằng backface-visibility: hidden và transform-style: preserve-3d."
        ],
        result: "Hiểu rõ hơn về GPU acceleration và cách tạo chuyển động mượt mà bằng CSS thuần.",
        tech: ["HTML", "CSS transform", "CSS animation"],
        source: "https://github.com/duongvanquy07krb/myWebProject/tree/main/Animation",
        demo: "https://duongvanquy07krb.github.io/myWebProject/Animation/"
    }
};


/* ---------- 4. MỞ / ĐÓNG HỘP THOẠI CHI TIẾT DỰ ÁN ----------
   Lấy dữ liệu từ projectDetails rồi điền vào các phần tử trong #project-modal. */
function initProjectModal() {
    const modal = document.getElementById("project-modal");
    const closeBtn = document.getElementById("modal-close");
    const overlay = modal.querySelector(".modal-overlay");

    // Điền danh sách (ul) từ một mảng chuỗi
    function renderList(id, items) {
        document.getElementById(id).innerHTML = items.map((item) => "<li>" + item + "</li>").join("");
    }

    function openModal(id) {
        const data = projectDetails[id];
        if (!data) return;

        // Điền chữ vào từng vị trí
        document.getElementById("modal-category").textContent = data.category;
        document.getElementById("modal-title").textContent = data.title;
        document.getElementById("modal-origin").textContent = data.origin;
        document.getElementById("modal-status").textContent = data.status;
        document.getElementById("modal-problem").textContent = data.problem;
        document.getElementById("modal-result").textContent = data.result;

        // Điền các danh sách
        renderList("modal-features", data.features);
        renderList("modal-contributions", data.contributions);
        renderList("modal-challenges", data.challenges);

        // Điền nhãn công nghệ và hai đường link
        document.getElementById("modal-tech").innerHTML = data.tech
            .map((t) => "<span>" + t + "</span>")
            .join("");
        document.getElementById("modal-source").href = data.source;
        document.getElementById("modal-demo").href = data.demo;

        modal.hidden = false;                    // hiện hộp thoại
        document.body.style.overflow = "hidden"; // khóa cuộn trang phía sau
    }

    function closeModal() {
        modal.hidden = true;                     // ẩn hộp thoại
        document.body.style.overflow = "";       // cho cuộn lại
    }

    // Mọi nút có class "btn-detail" (trong thẻ dự án và chân trang) đều mở hộp thoại
    document.querySelectorAll(".btn-detail").forEach((btn) => {
        btn.addEventListener("click", () => openModal(btn.dataset.id));
    });

    // Đóng bằng: nút Đóng, bấm ra nền mờ, hoặc phím Escape
    closeBtn.addEventListener("click", closeModal);
    overlay.addEventListener("click", closeModal);
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !modal.hidden) closeModal();
    });
}


/* ---------- 5. KIỂM TRA BIỂU MẪU LIÊN HỆ ----------
   Không có backend nên chỉ kiểm tra dữ liệu và hiện thông báo mô phỏng. */
function initContactForm() {
    const form = document.getElementById("contact-form");
    const successEl = document.getElementById("form-success");

    form.addEventListener("submit", (e) => {
        e.preventDefault();         // không cho trang tải lại
        successEl.textContent = "";

        // .trim() cắt khoảng trắng hai đầu -> chuỗi toàn dấu cách sẽ thành rỗng
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        // Email cơ bản: có chữ + @ + chữ + dấu chấm + chữ, không có khoảng trắng
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        let isValid = true;

        // Hiện (hoặc xóa) lỗi của một ô nhập
        function setError(inputId, errorId, msg) {
            document.getElementById(errorId).textContent = msg;
            document.getElementById(inputId).classList.toggle("invalid", msg !== "");
            if (msg !== "") isValid = false;
        }

        setError("name", "error-name",
            name === "" ? "Vui lòng nhập họ tên (không chỉ chứa khoảng trắng)." : "");
        setError("email", "error-email",
            !emailRegex.test(email) ? "Vui lòng nhập email đúng định dạng." : "");
        setError("subject", "error-subject",
            subject.length < 5 ? "Chủ đề phải có ít nhất 5 ký tự." : "");
        setError("message", "error-message",
            message.length < 20 ? "Nội dung phải có ít nhất 20 ký tự." : "");

        // Chỉ khi TẤT CẢ hợp lệ mới hiện thông báo xác nhận
        if (isValid) {
            successEl.textContent = "Dữ liệu đã nhập hợp lệ. Đây là biểu mẫu mô phỏng, thông tin chưa được gửi.";
            form.reset();
        }
    });
}


/* ---------- 6. NÚT VỀ ĐẦU TRANG ---------- */
function initBackToTop() {
    const btn = document.getElementById("back-to-top");

    btn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" }); // cuộn mượt lên đầu
    });
}


/* ---------- 7. MENU THU GỌN TRÊN ĐIỆN THOẠI ----------
   Nút #menu-toggle bật / tắt class "open" của menu (CSS dùng class này để hiện menu). */
function initMobileMenu() {
    const toggleBtn = document.getElementById("menu-toggle");
    const menu = document.getElementById("main-menu");

    toggleBtn.addEventListener("click", () => {
        const isOpen = menu.classList.toggle("open"); // có -> bỏ, chưa có -> thêm
        toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });

    // Bấm vào một mục menu thì tự đóng menu
    menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            menu.classList.remove("open");
            toggleBtn.setAttribute("aria-expanded", "false");
        });
    });
}


/* ---------- 8. ĐỔI GIAO DIỆN SÁNG / TỐI ----------
   Chế độ tối = html có thuộc tính data-theme="dark". Lựa chọn được lưu bằng localStorage. */
function initThemeToggle() {
    const btn = document.querySelector(".theme-toggle");

    // Đọc lựa chọn đã lưu ở lần truy cập trước
    if (localStorage.getItem("portfolio-theme") === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
    }

    btn.addEventListener("click", () => {
        const isDark = document.documentElement.getAttribute("data-theme") === "dark";

        if (isDark) {
            document.documentElement.removeAttribute("data-theme"); // về sáng
            localStorage.setItem("portfolio-theme", "light");
        } else {
            document.documentElement.setAttribute("data-theme", "dark"); // sang tối
            localStorage.setItem("portfolio-theme", "dark");
        }
    });
}


/* ---------- CHẠY TẤT CẢ KHI TRANG TẢI XONG ---------- */
document.addEventListener("DOMContentLoaded", () => {
    // Vẽ biểu tượng Lucide (thẻ <i data-lucide="...">). Nếu mạng lỗi không tải được thư viện
    // thì bỏ qua, các chức năng còn lại vẫn chạy bình thường.
    if (window.lucide) lucide.createIcons();
    initMobileMenu();
    initThemeToggle();
    initSkillAnimation();
    initProjectFilter();
    initProjectModal();
    initContactForm();
    initBackToTop();
});
