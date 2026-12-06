
document.addEventListener("DOMContentLoaded", function () {

    let savedUser = sessionStorage.getItem("cartshare_user");

    if (savedUser) {
        showDashboard(savedUser);
    }

    document.getElementById("loginForm").addEventListener("submit", function (e) {

        e.preventDefault();

        let username = document.getElementById("username").value.trim();

        if (username === "") {
            alert("Please enter your name");
            return;
        }

        sessionStorage.setItem("cartshare_user", username);

        showDashboard(username);

    });

});


function showDashboard(username) {

    document.getElementById("loginSection").style.display = "none";

    document.getElementById("dashboardSection").style.display = "block";

    document.getElementById("welcomeUser").innerText = "Hello, " + username;

}


function logout() {

    sessionStorage.removeItem("cartshare_user");

    location.reload();

}
