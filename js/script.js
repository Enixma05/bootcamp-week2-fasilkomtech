// === MISSION 1 ===
// Ambil elemen greeting
const greetingElement = document.querySelector('#greeting');

// Ambil waktu saat ini
const now = new Date();
const hour = now.getHours();

let greetingText = "";

// Tentukan sapaan berdasarkan waktu
if (hour >= 5 && hour < 12) {
    greetingText = "Selamat Pagi 🌅";
} else if (hour >= 12 && hour < 17) {
    greetingText = "Selamat Siang ☀️";
} else if (hour >= 17 && hour < 20) {
    greetingText = "Selamat Sore 🌇";
} else {
    greetingText = "Selamat Malam 🌙";
}

// Ubah teks di elemen
greetingElement.innerText = `${greetingText}, Fadlullah Hasan!`;
