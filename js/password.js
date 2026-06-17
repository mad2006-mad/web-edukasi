function checkPassword() {

    const password =
    document.getElementById("passwordInput").value;

    const strength =
    document.getElementById("strength");

    const suggestion =
    document.getElementById("suggestion");

    let score = 0;

    if(password.length >= 8)
        score++;

    if(/[A-Z]/.test(password))
        score++;

    if(/[a-z]/.test(password))
        score++;

    if(/[0-9]/.test(password))
        score++;

    if(/[^A-Za-z0-9]/.test(password))
        score++;

    if(password.length === 0){

        strength.innerHTML = "";
        suggestion.innerHTML = "";
        return;

    }

    if(score <= 2){

        strength.innerHTML =
        "🔴 Password Lemah";

        suggestion.innerHTML =
        "Gunakan huruf besar, angka, simbol, dan minimal 8 karakter.";

    }

    else if(score <= 4){

        strength.innerHTML =
        "🟡 Password Sedang";

        suggestion.innerHTML =
        "Tambahkan simbol atau perpanjang password.";

    }

    else{

        strength.innerHTML =
        "🟢 Password Kuat";

        suggestion.innerHTML =
        "Password sudah memenuhi standar keamanan dasar.";

    }

}