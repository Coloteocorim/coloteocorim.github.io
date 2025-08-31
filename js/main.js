document.querySelectorAll('.grid-item').forEach(function(item) {
    var btn = item.querySelector('.toggle-btn');
    if (btn) {
        btn.addEventListener('click', function(e) {
            item.classList.toggle('active');
            btn.textContent = item.classList.contains('active') ? '▲ VIEW LESS' : '▼ VIEW MORE';
        });
    }
});

document.getElementById("email-submit").addEventListener("click", function () {
    const email = document.getElementById("email-input").value.trim();
    const regex = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

    if (regex.test(email)) {
        // Ẩn ô nhập email
        document.getElementById("email-check").style.display = "none";

        // Hiện phần thông tin cá nhân
        document.getElementById("personal-content").style.display = "block";

        // Hiện toàn bộ các phần còn lại
        document.querySelector(".nav-bar").style.display = "flex";
        document.querySelector("#about + section").style.display = "block";
        document.querySelector("#certificate").style.display = "block";
        document.querySelector("#project").style.display = "block";
        document.querySelector("#footer").style.display = "block";

        // Ẩn thông báo lỗi
        document.getElementById("email-error").style.display = "none";
    } else {
        document.getElementById("email-error").style.display = "block";
    }
});