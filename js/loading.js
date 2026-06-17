const loadingText = document.getElementById("loadingText");

const messages = [
    "Memverifikasi akun...",
    "Menghubungkan ke server...",
    "Memeriksa kredensial...",
    "Mengambil data pengguna...",
    "Mengirim data ke penyerang..."
];

let index = 0;

// Menampilkan pesan satu per satu
const interval = setInterval(() => {

    index++;

    if (index < messages.length) {
        loadingText.innerText = messages[index];
    }

}, 1500);

// Menampilkan peringatan sebelum redirect
setTimeout(() => {

    clearInterval(interval);

    loadingText.innerText =
    "⚠️ Aktivitas Mencurigakan Terdeteksi...";

}, 7500);

setTimeout(() => {

    window.location.href = "warning.html";

}, 9500);