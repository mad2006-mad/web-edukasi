const questions = [
{
title: "Email 1",
content: `
Akun Bank Anda akan diblokir dalam 24 jam.
Klik link berikut untuk verifikasi:

www.bni-verifikasi-gratis.xyz
`,
answer: "phishing"
},

{
title: "Email 2",
content: `
Pemberitahuan resmi dari kampus.

Silakan login melalui portal akademik resmi:

https://siakad.kampus.ac.id
`,
answer: "aman"
},

{
title: "Email 3",
content: `
Selamat! Anda memenangkan hadiah Rp10.000.000.

Klik link berikut sekarang juga:
www.hadiah-cepat-gratis.net
`,
answer: "phishing"
},

{
title: "Email 4",
content: `
Google mengirimkan notifikasi login baru
dari perangkat yang belum dikenal.

Periksa aktivitas akun Anda melalui:
https://accounts.google.com
`,
answer: "aman"
},

{
title: "Email 5",
content: `
Shopee meminta Anda mengirimkan password
untuk proses verifikasi akun.

Balas email ini dengan password Anda.
`,
answer: "phishing"
}
];

let currentQuestion = 0;
let score = 0;

const title = document.getElementById("question-title");
const content = document.getElementById("question-content");
const result = document.getElementById("result");
const nextBtn = document.getElementById("nextBtn");

function loadQuestion() {

title.innerText =
questions[currentQuestion].title;

content.innerText =
questions[currentQuestion].content;

result.innerHTML = "";
nextBtn.style.display = "none";

}

function checkAnswer(choice) {

if(choice === questions[currentQuestion].answer){

score++;

result.innerHTML =
"<p style='color:lightgreen'>✅ Jawaban Benar</p>";

}
else{

result.innerHTML =
"<p style='color:red'>❌ Jawaban Salah</p>";

}

nextBtn.style.display = "inline-block";

}

function nextQuestion(){

currentQuestion++;

if(currentQuestion < questions.length){

loadQuestion();

}else{

document.querySelector(".quiz-box").innerHTML = `
<h2>Simulasi Selesai</h2>
<p>Skor Anda:</p>
<h1>${score} / ${questions.length}</h1>

<p>
Semakin tinggi skor Anda,
semakin baik kemampuan mendeteksi phishing.
</p>
`;

}

}

loadQuestion();