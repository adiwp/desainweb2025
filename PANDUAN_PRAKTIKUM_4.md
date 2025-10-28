# 📘 Pertemuan 9: Praktikum - Menghidupkan Halaman dengan JavaScript & Event Handling

**Fokus:** Mengaplikasikan teori JavaScript & DOM dari Pertemuan 8  
**Proyek:** Membuat pratinjau resep yang interaktif secara real-time  
**Durasi:** 2 x 50 menit  
**Level:** Pemula → Menengah

---

## 🎯 Tujuan Pembelajaran (Learning Outcomes)

Di akhir sesi praktikum ini, Anda diharapkan mampu:

1. ✅ Menghubungkan file JavaScript eksternal ke file HTML
2. ✅ Menggunakan `console.log()` untuk debugging dasar
3. ✅ Memilih elemen-elemen DOM secara efisien menggunakan `document.querySelector()`
4. ✅ Menggunakan **Event Listener** (`addEventListener`) untuk mendeteksi input pengguna
5. ✅ Memanipulasi konten (`.textContent`) dan atribut (`.value`, `.setAttribute()`) elemen lain sebagai respons atas sebuah event

---

## 📖 Skenario: Membuat Pratinjau Resep Real-Time

Saat ini, halaman "Dapur Koding" kita memiliki:
- **Form input** untuk memasukkan data resep
- **Section pratinjau** untuk menampilkan hasil

**Masalah:** Keduanya tidak terhubung (statis)  
**Solusi:** Menggunakan JavaScript untuk membuat pratinjau yang **otomatis ter-update** setiap kali pengguna mengetik!

---

## 🛠️ Persiapan

### 1. File yang Dibutuhkan

Pastikan Anda memiliki 3 file ini dalam satu folder:

```
📁 responsif/
├── praktikum4.html          (File HTML utama)
├── style-praktikum.css      (File CSS untuk styling)
└── script.js                (File JavaScript - akan kita buat)
```

### 2. Menghubungkan JavaScript ke HTML

Buka `praktikum4.html` dan pastikan ada baris ini **tepat sebelum tag penutup `</body>`**:

```html
    </main>

    <script src="script.js"></script>
</body>
</html>
```

**💡 Mengapa di akhir `<body>`?**
- Agar semua elemen HTML sudah di-load terlebih dahulu
- JavaScript baru jalan setelah DOM siap

---

## 🚀 Langkah-Langkah Praktikum

### **LANGKAH 1: Verifikasi Script & Debugging Awal**

#### Konsep: Developer Console

Browser memiliki "konsol" untuk melihat pesan dari JavaScript.

#### Praktik:

1. Buat file `script.js` (masih kosong)
2. Tambahkan kode ini:

```javascript
console.log("✅ Halo dari script.js! File berhasil terhubung.");
```

3. Buka `praktikum4.html` di browser
4. Tekan **F12** atau **Klik Kanan → Inspect**
5. Pilih tab **Console**
6. Anda akan melihat pesan tersebut!

**✅ Hasil:** Jika pesan muncul, script Anda sudah terhubung!

---

### **LANGKAH 2: Memilih Elemen DOM (Jembatan JS ke HTML)**

#### Konsep: querySelector()

JavaScript harus "memegang" elemen HTML sebelum bisa mengubahnya.

```javascript
const namaVariabel = document.querySelector('#id-elemen');
```

#### Praktik:

Tambahkan kode ini di `script.js`:

```javascript
// Memilih elemen input (sumber data)
const inputNamaResep = document.querySelector('#recipe-name');

// Memilih elemen pratinjau (target perubahan)
const judulPratinjau = document.querySelector('#preview-title');

// Uji coba di console
console.log(inputNamaResep);
console.log(judulPratinjau);
```

**Refresh browser** dan cek konsol. Anda akan melihat:
```
<input type="text" id="recipe-name" ...>
<h1 id="preview-title">Judul Resep Akan...</h1>
```

**✅ Hasil:** JavaScript sudah "memegang" kedua elemen tersebut!

---

### **LANGKAH 3: Mendengarkan Aksi Pengguna (Event Listener)**

#### Konsep: addEventListener()

Memberi perintah: "Hei JS, setiap kali pengguna melakukan X, jalankan fungsi Y"

```javascript
elemen.addEventListener('nama-event', function() {
    // Kode yang akan dijalankan
});
```

#### Event yang Sering Digunakan:

| Event | Kapan Terjadi |
|-------|---------------|
| `'input'` | Setiap kali nilai input berubah |
| `'click'` | Saat elemen diklik |
| `'submit'` | Saat form di-submit |
| `'change'` | Saat nilai selesai diubah (blur) |

#### Praktik:

Tambahkan kode ini:

```javascript
inputNamaResep.addEventListener('input', function() {
    console.log("🍳 Pengguna sedang mengetik!");
});
```

**Cek Hasil:**
- Refresh browser
- Buka konsol
- Ketik di form "Nama Resep"
- Setiap huruf yang Anda ketik akan memicu pesan!

---

### **LANGKAH 4: Menghubungkan Input & Pratinjau (DOM Manipulation)**

#### Konsep: Mengambil & Mengubah Nilai

```javascript
// Ambil nilai dari input
const nilai = inputElement.value;

// Ubah teks di elemen lain
elemenLain.textContent = nilai;
```

#### Praktik:

**Update** kode event listener tadi menjadi:

```javascript
inputNamaResep.addEventListener('input', function() {
    // 1. Ambil nilai yang ada di input
    const teksInputan = inputNamaResep.value;
    
    // 2. Setel teks pratinjau = teks inputan
    judulPratinjau.textContent = teksInputan;
});
```

**✨ Cek Hasil:**
- Refresh browser
- Ketik nama resep di form
- **Judul di pratinjau berubah REAL-TIME!** 🎉

---

### **LANGKAH 5: Menangani Edge Case (Teks Kosong)**

#### Masalah:

Jika input dikosongkan, pratinjau juga kosong → Tampak jelek

#### Solusi: Logika Kondisional

```javascript
inputNamaResep.addEventListener('input', function() {
    const teksInputan = inputNamaResep.value;
    
    if (teksInputan === "") {
        // Jika kosong, tampilkan teks placeholder
        judulPratinjau.textContent = "Judul Resep Akan Muncul Di Sini";
    } else {
        // Jika ada isi, tampilkan isinya
        judulPratinjau.textContent = teksInputan;
    }
});
```

**✅ Hasil:** Pratinjau selalu punya teks, tidak pernah kosong!

---

## 📝 Tugas Mandiri

### **Tugas 1: Waktu Persiapan**

**Target:** Hubungkan input waktu dengan elemen `<time>` di pratinjau

**Petunjuk:**

```javascript
const inputWaktuPersiapan = document.querySelector('#prep-time');
const waktuPratinjau = document.querySelector('#preview-time');

inputWaktuPersiapan.addEventListener('input', function() {
    const waktuInputan = inputWaktuPersiapan.value;
    
    if (waktuInputan === "" || waktuInputan === "0") {
        waktuPratinjau.textContent = "-- menit";
    } else {
        waktuPratinjau.textContent = waktuInputan + " menit";
    }
});
```

### **Tugas 2: Deskripsi Resep**

**Target:** Hubungkan textarea deskripsi dengan paragraf pratinjau

**Petunjuk:**

```javascript
const inputDeskripsi = document.querySelector('#description');
const deskripsiPratinjau = document.querySelector('#preview-desc');

inputDeskripsi.addEventListener('input', function() {
    const deskripsiInputan = inputDeskripsi.value;
    
    if (deskripsiInputan === "") {
        deskripsiPratinjau.textContent = "Deskripsi resep Anda akan muncul di sini...";
    } else {
        deskripsiPratinjau.textContent = deskripsiInputan;
    }
});
```

---

## 🏆 Tantangan Bonus (Level Sulit)

### **Bonus 1: Slider Tingkat Kesulitan → Meter Element**

**Konsep Baru:** Mengubah **atribut** (bukan text)

```javascript
const inputKesulitan = document.querySelector('#difficulty');
const kesulitanMeter = document.querySelector('#preview-difficulty');
const kesulitanText = document.querySelector('#preview-difficulty-text');

inputKesulitan.addEventListener('input', function() {
    const nilaiKesulitan = inputKesulitan.value;
    
    // Update atribut 'value' dari <meter>
    kesulitanMeter.setAttribute('value', nilaiKesulitan);
    
    // Update teks deskriptif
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
    }
    
    kesulitanText.textContent = textKesulitan;
});
```

**💡 Perbedaan:**
- `.textContent` → Ubah **isi teks** elemen
- `.setAttribute()` → Ubah **atribut HTML** elemen

### **Bonus 2: Bahan-bahan (Array & Loop)**

**Konsep Baru:** String manipulation & Array methods

```javascript
const inputBahanBahan = document.querySelector('#ingredients');
const bahanPratinjau = document.querySelector('#preview-ingredients-list');

inputBahanBahan.addEventListener('input', function() {
    const bahanInputan = inputBahanBahan.value;
    
    if (bahanInputan === "") {
        bahanPratinjau.innerHTML = '<li>Bahan-bahan akan muncul di sini...</li>';
    } else {
        // Split berdasarkan enter (newline)
        const bahanArray = bahanInputan
            .split('\n')
            .filter(bahan => bahan.trim() !== '');
        
        // Buat HTML list
        let htmlList = '';
        bahanArray.forEach(bahan => {
            const bahanBersih = bahan.trim().replace(/^-\s*/, '');
            htmlList += `<li>${bahanBersih}</li>`;
        });
        
        bahanPratinjau.innerHTML = htmlList;
    }
});
```

**Penjelasan:**
1. `.split('\n')` → Pisahkan string jadi array berdasarkan enter
2. `.filter()` → Buang baris kosong
3. `.forEach()` → Loop setiap bahan
4. `.innerHTML` → Masukkan HTML baru ke dalam elemen

---

## 📊 Ringkasan Konsep

| Konsep | Sintaks | Kegunaan |
|--------|---------|----------|
| **Pilih Elemen** | `document.querySelector('#id')` | "Pegang" elemen dari DOM |
| **Event Listener** | `elemen.addEventListener('input', function() {})` | Dengarkan aksi user |
| **Ambil Nilai** | `input.value` | Baca nilai dari input |
| **Ubah Teks** | `elemen.textContent = "..."` | Ubah isi teks |
| **Ubah Atribut** | `elemen.setAttribute('name', 'value')` | Ubah atribut HTML |
| **Ubah HTML** | `elemen.innerHTML = "<tag>..."` | Ubah struktur HTML di dalam |

---

## 🐛 Debugging Tips

### Masalah Umum:

**1. Pesan console tidak muncul**
- ✅ Cek apakah `<script src="script.js">` ada di HTML
- ✅ Cek nama file benar (case-sensitive di macOS/Linux)
- ✅ Refresh browser dengan **Cmd+Shift+R** (hard refresh)

**2. Event listener tidak jalan**
- ✅ Cek selector ID benar (`#recipe-name` vs `#recipeName`)
- ✅ Tambahkan `console.log()` di dalam function untuk test
- ✅ Pastikan elemen sudah ada saat script dijalankan

**3. Nilai tidak berubah**
- ✅ Cek apakah Anda pilih elemen yang benar
- ✅ Gunakan `console.log(variable)` untuk cek nilai
- ✅ Pastikan menggunakan `.value` untuk input, `.textContent` untuk display

---

## ✅ Checklist Penyelesaian

- [ ] File `script.js` terhubung dan console.log muncul
- [ ] Nama resep update pratinjau secara real-time
- [ ] Teks kosong ditangani dengan placeholder
- [ ] Waktu persiapan terhubung dan menampilkan "X menit"
- [ ] Deskripsi terhubung dengan pratinjau
- [ ] **BONUS:** Slider kesulitan mengubah meter element
- [ ] **BONUS:** Bahan-bahan ditampilkan sebagai list

---

## 🎓 Apa yang Sudah Anda Pelajari?

1. ✅ **DOM Selection** - Cara "memegang" elemen HTML dari JavaScript
2. ✅ **Event Handling** - Cara "mendengarkan" aksi pengguna
3. ✅ **DOM Manipulation** - Cara mengubah konten halaman secara dinamis
4. ✅ **Conditional Logic** - Menangani kasus khusus (empty state)
5. ✅ **Debugging** - Menggunakan `console.log()` untuk troubleshooting

### Konsep Lanjutan yang Disentuh:

6. ✅ **Attribute Manipulation** - `.setAttribute()`
7. ✅ **String Methods** - `.split()`, `.trim()`, `.replace()`
8. ✅ **Array Methods** - `.filter()`, `.forEach()`
9. ✅ **Switch Statement** - Kondisional multi-cabang
10. ✅ **Template Literals** - String interpolation dengan backticks

---

## 📅 Minggu Depan: Pertemuan 10

**Topik:** Asynchronous JavaScript & AJAX  
**Yang Akan Dipelajari:**
- Konsep synchronous vs asynchronous
- Callbacks, Promises, Async/Await
- Fetch API untuk mengambil data dari server
- Integrasi dengan REST API

**Proyek:** Menambahkan fitur "Random Recipe Suggestion" dari API eksternal

---

## 🔗 Referensi Tambahan

- [MDN - Introduction to Events](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Building_blocks/Events)
- [MDN - Document.querySelector()](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector)
- [MDN - EventTarget.addEventListener()](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener)
- [JavaScript.info - Browser Events](https://javascript.info/introduction-browser-events)

---

**🎉 Selamat! Anda baru saja membuat website interaktif pertama Anda!**

*"The best way to learn programming is by building real projects. Keep coding!"* 🚀
