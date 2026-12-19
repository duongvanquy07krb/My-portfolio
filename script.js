function initSkillAnimation() {
    const skillItems = document.querySelectorAll('.div-circle, .soft-bar');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    skillItems.forEach(item => observer.observe(item));
}

function initProjectFilter() {
    const filterBtns = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll(".project-card");
    const countEl = document.getElementById("project-count");
    const total = cards.length;

    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            // Bỏ active ở tất cả nút, thêm active vào nút vừa bấm
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filter = btn.dataset.filter;
            let visibleCount = 0;

            cards.forEach(card => {
                const isMatch = filter === "all" || card.dataset.category === filter;
                card.style.display = isMatch ? "grid" : "none";
                if (isMatch) visibleCount++;
            });

            if (countEl) {
                countEl.textContent = `Hiển thị ${visibleCount} / ${total} dự án`;
            }
        });
    });
}

const projectDetails = {
    1: {
        category: "WEBSITE",
        title: "Landing page FlowAI",
        origin: "Nguồn gốc: Bài tập thực hành môn Thiết kế web (tệp bai1.css); thương hiệu FlowAI là giả định.",
        status: "Mức độ hoàn thiện: Đã xong giao diện tĩnh các phần chính, chưa tích hợp JavaScript.",        problem: "Cần một trang giới thiệu rõ ràng để người dùng hiểu nhanh tính năng của ứng dụng quản lý công việc bằng AI.",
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
        status: "Mức độ hoàn thiện: Đã xong giao diện trưng bày danh sách sản phẩm tĩnh, chưa có chức năng giỏ hàng hay thanh toán bằng JavaScript.",        problem: "Cần một trang cửa hàng gọn, dễ nhìn, giúp người xem lướt và so sánh sản phẩm nhanh.",
        features: [
            "Thanh điều hướng có nút Giỏ hàng hiển thị số lượng",
            "Tiêu đề hai dòng và khối chú thích bên phải",
            "Lưới thẻ sản phẩm với nhãn Được yêu thích",
            "Mỗi thẻ có danh mục, tên và mô tả ngắn"
        ],
        contributions: [
            "Chọn hệ màu xanh lá nhạt và kiểu chữ",
            "Viết lưới thẻ sản phẩm bằng CSS Grid",
            "Viết mã cập nhật số lượng ở nút Giỏ hàng"
        ],
        challenges: [
            "Ảnh sản phẩm có nền khác nhau làm thẻ không đồng đều: dùng nền màu chung và object-fit: contain."
        ],
        result: "Màu sắc và khoảng cách nhất quán giúp trang trông chuyên nghiệp hơn nhiều.",
        tech: ["HTML", "CSS Grid", "JavaScript"],
        source: "https://github.com/duongvanquy07krb/myWebProject/tree/main/Forma",
        demo: "https://duongvanquy07krb.github.io/myWebProject/Forma/"
    },
    3: {
        category: "THIẾT KẾ GIAO DIỆN",
        title: "Trang thử hiệu ứng CSS transform và animation",
        origin: "Nguồn gốc: Bài tập tự học CSS3 (thuần HTML và CSS, không dùng ảnh hay JavaScript).",
        status: "Mức độ hoàn thiện: Xong toàn bộ các ô minh họa hiệu ứng transform và animation.",        problem: "Cần một trang trực quan để thử nghiệm và ghi nhớ cách hoạt động của các thuộc tính chuyển động trong CSS.",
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

function initProjectModal() {
    const modal = document.getElementById("project-modal");
    const closeBtn = document.getElementById("modal-close");
    const overlay = modal.querySelector(".modal-overlay");

    const renderList = (id, items) => {
        const ul = document.getElementById(id);
        ul.innerHTML = items.map(item => `<li>${item}</li>`).join("");
    };

    const openModal = (id) => {
        const data = projectDetails[id];
        if (!data) return;

        document.getElementById("modal-category").textContent = data.category;
        document.getElementById("modal-title").textContent = data.title;
        document.getElementById("modal-origin").textContent = data.origin;
        document.getElementById("modal-status").textContent = data.status;
        document.getElementById("modal-problem").textContent = data.problem;
        document.getElementById("modal-result").textContent = data.result;

        renderList("modal-features", data.features);
        renderList("modal-contributions", data.contributions);
        renderList("modal-challenges", data.challenges);

        document.getElementById("modal-tech").innerHTML = data.tech
            .map(t => `<span>${t}</span>`)
            .join("");

        document.getElementById("modal-source").href = data.source;
        document.getElementById("modal-demo").href = data.demo;

        modal.hidden = false;
        document.body.style.overflow = "hidden"; // Khóa cuộn trang nền khi mở modal
    };

    const closeModal = () => {
        modal.hidden = true;
        document.body.style.overflow = "";
    };

    document.querySelectorAll(".btn-detail").forEach(btn => {
        btn.addEventListener("click", () => openModal(btn.dataset.id));
    });

    closeBtn.addEventListener("click", closeModal);
    overlay.addEventListener("click", closeModal);
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !modal.hidden) closeModal();
    });
}

document.addEventListener("DOMContentLoaded", () => {
    initSkillAnimation(); // Hiệu ứng xoay vòng tròn & trượt thanh kỹ năng
    initProjectFilter();  // Lọc dự án theo nhóm
    initProjectModal();   // Mở & đóng hộp thoại chi tiết dự án
});