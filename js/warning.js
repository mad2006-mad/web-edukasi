const username =
sessionStorage.getItem("simulatedUser");

document.getElementById("usernameDisplay").innerText =
username || "Tidak Diketahui";