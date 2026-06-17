const quizData = [

{
question: "Apa yang dimaksud dengan phishing?",
answers: [
"Program Antivirus",
"Teknik mencuri data dengan penyamaran",
"Firewall",
"Sistem Backup"
],
correct: 1
},

{
question: "Tujuan utama Cyber Security adalah?",
answers: [
"Mempercepat Internet",
"Menambah RAM",
"Melindungi sistem dan data",
"Menghapus file"
],
correct: 2
},

{
question: "Apa fungsi password yang kuat?",
answers: [
"Memperindah akun",
"Mencegah akses tidak sah",
"Mempercepat login",
"Menghemat kuota"
],
correct: 1
},

{
question: "MFA merupakan singkatan dari?",
answers: [
"Multi-Factor Authentication",
"Main File Access",
"Master Function Access",
"Media File Authentication"
],
correct: 0
},

{
question: "HTTPS digunakan untuk?",
answers: [
"Keamanan komunikasi website",
"Menghapus virus",
"Meningkatkan RAM",
"Mempercepat komputer"
],
correct: 0
},

{
question: "Apa yang harus dilakukan jika menerima email mencurigakan?",
answers: [
"Klik semua link",
"Bagikan ke teman",
"Periksa pengirim dan link",
"Langsung login"
],
correct: 2
},

{
question: "Brute Force Attack bertujuan untuk?",
answers: [
"Menebak password",
"Menghapus harddisk",
"Membuat website",
"Mempercepat jaringan"
],
correct: 0
},

{
question: "Backup data berguna untuk?",
answers: [
"Menambah virus",
"Mengurangi keamanan",
"Melindungi data saat terjadi kehilangan",
"Mempercepat game"
],
correct: 2
},

{
question: "Simbol dan angka pada password digunakan untuk?",
answers: [
"Memperkuat password",
"Mengurangi keamanan",
"Memperlambat komputer",
"Menghemat baterai"
],
correct: 0
},

{
question: "Siapa yang bertanggung jawab terhadap keamanan digital?",
answers: [
"Hanya Admin",
"Hanya Programmer",
"Semua Pengguna",
"Hanya Perusahaan"
],
correct: 2
}

];

let currentQuestion = 0;
let score = 0;

const question =
document.getElementById("question");

const answers =
document.getElementById("answers");

const feedback =
document.getElementById("feedback");

const nextBtn =
document.getElementById("nextBtn");

function loadQuestion(){

const q = quizData[currentQuestion];

question.innerText = q.question;

answers.innerHTML = "";

feedback.innerHTML = "";

nextBtn.style.display = "none";

q.answers.forEach((answer,index)=>{

const button =
document.createElement("button");

button.innerText = answer;

button.classList.add("answer-btn");

button.onclick = () =>
checkAnswer(index);

answers.appendChild(button);

});

}

function checkAnswer(selected){

if(selected ===
quizData[currentQuestion].correct){

score++;

feedback.innerHTML =
"<p style='color:lightgreen'>✅ Jawaban Benar</p>";

}else{

feedback.innerHTML =
"<p style='color:red'>❌ Jawaban Salah</p>";

}

nextBtn.style.display = "inline-block";

}

function nextQuestion(){

currentQuestion++;

if(currentQuestion < quizData.length){

loadQuestion();

}else{

document.querySelector(".quiz-container").innerHTML = `
<h2>Kuis Selesai</h2>

<h1>${score} / ${quizData.length}</h1>

<p>
Anda berhasil menjawab
${score} soal dengan benar.
</p>

<p>
Terima kasih telah mengikuti
edukasi keamanan informasi di SecureLearn.
</p>
`;

}

}

loadQuestion();