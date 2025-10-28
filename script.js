// ========================================
// PERTEMUAN 4: PRAKTIKUM JAVASCRIPT & DOM
// Menghidupkan Halaman dengan Event Handling
// ========================================

// LANGKAH 1: Verifikasi Script Terhubung
console.log("✅ Halo dari script.js! File berhasil terhubung.");

// LANGKAH 2: Memilih Elemen DOM (Jembatan JS ke HTML)
// Memilih elemen input (sumber data)
const inputNamaResep = document.querySelector('#recipe-name');
const inputWaktuPersiapan = document.querySelector('#prep-time');
const inputKesulitan = document.querySelector('#difficulty');
const inputDeskripsi = document.querySelector('#description');
const inputBahanBahan = document.querySelector('#ingredients');

// Memilih elemen pratinjau (target perubahan)
const judulPratinjau = document.querySelector('#preview-title');
const waktuPratinjau = document.querySelector('#preview-time');
const kesulitanMeter = document.querySelector('#preview-difficulty');
const kesulitanText = document.querySelector('#preview-difficulty-text');
const deskripsiPratinjau = document.querySelector('#preview-desc');
const bahanPratinjau = document.querySelector('#preview-ingredients-list');

// Uji coba di console
console.log("📋 Elemen input berhasil dipilih:", inputNamaResep);
console.log("🎯 Elemen pratinjau berhasil dipilih:", judulPratinjau);

// ========================================
// LANGKAH 3 & 4: Event Listener untuk Nama Resep
// ========================================

inputNamaResep.addEventListener('input', function() {
    // Ambil nilai teks dari input
    const teksInputan = inputNamaResep.value;
    
    // LANGKAH 5: Logika untuk menangani teks kosong
    if (teksInputan === "") {
        // Jika inputan kosong, kembalikan ke teks default
        judulPratinjau.textContent = "Judul Resep Akan Muncul Di Sini";
    } else {
        // Jika ada isinya, tampilkan isinya
        judulPratinjau.textContent = teksInputan;
    }
    
    console.log("🍳 Nama resep diupdate:", teksInputan);
});

// ========================================
// TUGAS MANDIRI 1: Event Listener untuk Waktu Persiapan
// ========================================

inputWaktuPersiapan.addEventListener('input', function() {
    const waktuInputan = inputWaktuPersiapan.value;
    
    if (waktuInputan === "" || waktuInputan === "0") {
        waktuPratinjau.textContent = "-- menit";
    } else {
        waktuPratinjau.textContent = waktuInputan + " menit";
    }
    
    console.log("⏱️ Waktu persiapan diupdate:", waktuInputan + " menit");
});

// ========================================
// TUGAS MANDIRI 2: Event Listener untuk Deskripsi
// ========================================

inputDeskripsi.addEventListener('input', function() {
    const deskripsiInputan = inputDeskripsi.value;
    
    if (deskripsiInputan === "") {
        deskripsiPratinjau.textContent = "Deskripsi resep Anda akan muncul di sini...";
    } else {
        deskripsiPratinjau.textContent = deskripsiInputan;
    }
    
    console.log("📝 Deskripsi diupdate");
});

// ========================================
// TANTANGAN BONUS: Event Listener untuk Tingkat Kesulitan
// Menghubungkan slider dengan <meter> element
// ========================================

inputKesulitan.addEventListener('input', function() {
    const nilaiKesulitan = inputKesulitan.value;
    
    // Update nilai meter menggunakan setAttribute
    kesulitanMeter.setAttribute('value', nilaiKesulitan);
    
    // Update teks keterangan kesulitan
    let textKesulitan = "";
    switch(nilaiKesulitan) {
        case "1":
            textKesulitan = "Sangat Mudah";
            break;
        case "2":
            textKesulitan = "Mudah";
            break;
        case "3":
            textKesulitan = "Sedang";
            break;
        case "4":
            textKesulitan = "Sulit";
            break;
        case "5":
            textKesulitan = "Sangat Sulit";
            break;
        default:
            textKesulitan = "Sedang";
    }
    
    kesulitanText.textContent = textKesulitan;
    
    console.log("📊 Tingkat kesulitan diupdate ke:", nilaiKesulitan + " - " + textKesulitan);
});

// ========================================
// TANTANGAN BONUS LANJUTAN: Bahan-bahan (Array Manipulation)
// ========================================

inputBahanBahan.addEventListener('input', function() {
    const bahanInputan = inputBahanBahan.value;
    
    if (bahanInputan === "") {
        // Reset ke default
        bahanPratinjau.innerHTML = '<li>Bahan-bahan akan muncul di sini...</li>';
    } else {
        // Split berdasarkan newline, lalu filter yang kosong
        const bahanArray = bahanInputan
            .split('\n')
            .filter(bahan => bahan.trim() !== '');
        
        // Buat HTML untuk list
        let htmlList = '';
        bahanArray.forEach(bahan => {
            // Hilangkan tanda "-" di depan jika ada
            const bahanBersih = bahan.trim().replace(/^-\s*/, '');
            htmlList += `<li>${bahanBersih}</li>`;
        });
        
        bahanPratinjau.innerHTML = htmlList;
    }
    
    console.log("🥘 Bahan-bahan diupdate");
});

// ========================================
// BONUS: Form Submit Handler
// ========================================

const formResep = document.querySelector('#recipe-form');

formResep.addEventListener('submit', function(event) {
    // Prevent default form submission (reload halaman)
    event.preventDefault();
    
    console.log("🚀 Form disubmit!");
    
    // Ambil semua nilai form
    const dataResep = {
        nama: inputNamaResep.value,
        waktu: inputWaktuPersiapan.value,
        kesulitan: inputKesulitan.value,
        deskripsi: inputDeskripsi.value,
        bahan: inputBahanBahan.value
    };
    
    console.log("📦 Data Resep:", dataResep);
    
    // Tampilkan alert sukses
    alert("✅ Resep berhasil dikirim!\n\nNama: " + dataResep.nama + "\nWaktu: " + dataResep.waktu + " menit");
    
    // Optional: Reset form setelah submit
    // formResep.reset();
});

// ========================================
// PESAN SELAMAT - Anda telah menyelesaikan praktikum!
// ========================================

console.log(`
🎉 SELAMAT! 🎉
Anda telah berhasil menyelesaikan Praktikum Pertemuan 4!

Yang telah Anda pelajari:
✅ Menghubungkan file JavaScript eksternal
✅ Menggunakan console.log() untuk debugging
✅ Memilih elemen DOM dengan querySelector()
✅ Menggunakan addEventListener() untuk event handling
✅ Memanipulasi textContent dan setAttribute()
✅ Menangani berbagai tipe input (text, number, range, textarea)
✅ Logika kondisional (if-else, switch-case)
✅ String manipulation & Array methods

Minggu depan: Asynchronous & AJAX (Fetch API)
`);
