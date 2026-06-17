document
.getElementById("loginForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    const username =
    document.getElementById("username").value;

    sessionStorage.setItem(
        "simulatedUser",
        username
    );

    window.location.href =
    "loading.html";

});