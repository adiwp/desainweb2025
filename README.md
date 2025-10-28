# 📚 Praktikum Desain Web 2025

Repositori ini berisi materi pembelajaran dan praktikum untuk mata kuliah **Desain Web** dengan fokus pada **HTML5, CSS3, dan JavaScript**.

---

## 📂 Struktur Proyek

```
responsif/
├── index.html                    # Proyek Responsive: Workshop Koding Keren
├── style.css                     # CSS untuk proyek responsive
│
├── praktikum4.html               # Pertemuan 9: Dapur Koding (Form + Preview)
├── style-praktikum.css           # CSS untuk Dapur Koding
├── script.js                     # JavaScript untuk interaktivitas
│
├── PEMBELAJARAN_RESPONSIF.md     # 📘 Dokumentasi: Responsive Design
├── PANDUAN_PRAKTIKUM_9.md        # 📘 Panduan: JavaScript & DOM
└── README.md                     # File ini
```

---

## 🎯 Materi yang Tersedia

### 1️⃣ Responsive Web Design (Pertemuan 8)

**File:** `index.html` + `style.css` + `PEMBELAJARAN_RESPONSIF.md`

**Topik yang Dipelajari:**
- ✅ Responsive Layout dengan CSS Grid (Mobile-First)
- ✅ Responsive Images (`<picture>`, `aspect-ratio`)
- ✅ Responsive Typography (Fixed & Fluid dengan `clamp()`)
- ✅ Responsive Spacing (`clamp()` untuk padding/margin)
- ✅ Media Queries & Breakpoints
- ✅ Best Practices

**Demo:** Halaman "Workshop Koding Keren" dengan 3 kartu responsif
- Mobile: 1 kolom, gambar portrait
- Tablet: 2 kolom, gambar persegi
- Desktop: 3 kolom, gambar landscape

---

### 2️⃣ JavaScript & DOM Manipulation (Pertemuan 9)

**File:** `praktikum4.html` + `script.js` + `PANDUAN_PRAKTIKUM_9.md`

**Topik yang Dipelajari:**
- ✅ Menghubungkan JavaScript eksternal
- ✅ DOM Selection dengan `querySelector()`
- ✅ Event Handling dengan `addEventListener()`
- ✅ DOM Manipulation (`.textContent`, `.value`, `.setAttribute()`)
- ✅ Debugging dengan `console.log()`
- ✅ Logika kondisional (if-else, switch-case)
- ✅ String & Array manipulation

**Demo:** Halaman "Dapur Koding" dengan pratinjau real-time
- Input form → Pratinjau otomatis update
- 5 field interaktif: Nama, Waktu, Kesulitan, Deskripsi, Bahan-bahan

---

## 🚀 Cara Menggunakan

### Opsi 1: Buka Langsung di Browser

1. Clone atau download repositori ini
2. Buka file HTML yang ingin dilihat:
   - **Responsive:** Buka `index.html`
   - **JavaScript:** Buka `praktikum4.html`
3. Untuk melihat JavaScript bekerja:
   - Tekan **F12** → Tab **Console**
   - Coba ketik di form dan lihat pratinjau berubah!

### Opsi 2: Live Server (Recommended)

Jika menggunakan VS Code:

```bash
# Install extension "Live Server"
# Klik kanan file HTML → "Open with Live Server"
```

---

## 📖 Dokumentasi Pembelajaran

### 📘 PEMBELAJARAN_RESPONSIF.md

Panduan lengkap tentang Responsive Design:
- 8 Bab dengan penjelasan detail
- Tabel perbandingan & contoh kode
- Latihan praktik bertingkat (Pemula → Lanjut)
- Best practices & DO's and DON'Ts

### 📘 PANDUAN_PRAKTIKUM_9.md

Panduan step-by-step untuk praktikum JavaScript:
- Learning outcomes yang jelas
- Langkah demi langkah dengan screenshot konsep
- Tugas mandiri + tantangan bonus
- Debugging tips & checklist penyelesaian

---

## 🎓 Learning Path

```
Pertemuan 8 (Teori)
    ↓
Responsive Design
    ↓
[index.html + style.css]
    ↓
    ↓
Pertemuan 9 (Praktikum)
    ↓
JavaScript & DOM
    ↓
[praktikum4.html + script.js]
    ↓
    ↓
Pertemuan 10 (Next Week)
    ↓
Asynchronous & AJAX
```

---

## 🔧 Teknologi yang Digunakan

| Teknologi | Versi | Kegunaan |
|-----------|-------|----------|
| HTML5 | - | Struktur semantik |
| CSS3 | - | Styling & responsive layout |
| JavaScript (ES6+) | - | Interaktivitas & DOM manipulation |
| Google Fonts | Inter & Merriweather | Typography |

---

## 🌟 Fitur Utama

### Proyek Responsive (index.html)

- [x] Mobile-First Design
- [x] CSS Grid dengan 1→2→3 kolom
- [x] Art Direction dengan `<picture>`
- [x] Fluid Typography (`clamp()`)
- [x] Fluid Spacing (`clamp()`)
- [x] Dynamic `aspect-ratio`

### Proyek JavaScript (praktikum4.html)

- [x] Real-time form preview
- [x] 5 input fields interaktif
- [x] Event listener untuk semua input
- [x] Edge case handling (empty states)
- [x] Slider → Meter integration
- [x] Array manipulation untuk list
- [x] Form submit handler

---

## 📱 Responsive Breakpoints

| Device | Width | Layout |
|--------|-------|--------|
| Mobile | < 768px | 1 kolom, stack vertical |
| Tablet | 768px - 1023px | 2 kolom |
| Desktop | ≥ 1024px | 3 kolom, sticky sidebar |

---

## 🐛 Troubleshooting

### JavaScript tidak bekerja?

1. ✅ Pastikan `<script src="script.js">` ada sebelum `</body>`
2. ✅ Buka Console (F12) dan cek error
3. ✅ Hard refresh: **Cmd+Shift+R** (Mac) atau **Ctrl+Shift+R** (Windows)

### CSS tidak ter-load?

1. ✅ Cek path file CSS di `<link>` tag
2. ✅ Pastikan file CSS dan HTML dalam folder yang sama
3. ✅ Clear browser cache

### Element tidak ditemukan oleh JavaScript?

1. ✅ Cek ID element di HTML: `<h1 id="preview-title">`
2. ✅ Cek selector di JS: `document.querySelector('#preview-title')`
3. ✅ Pastikan case-sensitive match

---

## 📚 Sumber Belajar Tambahan

### Responsive Design
- [MDN - Responsive Design](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design)
- [CSS Tricks - Complete Guide to Grid](https://css-tricks.com/snippets/css/complete-guide-grid/)
- [Web.dev - Responsive Images](https://web.dev/responsive-images/)

### JavaScript & DOM
- [MDN - Introduction to Events](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Building_blocks/Events)
- [JavaScript.info - Document](https://javascript.info/document)
- [Eloquent JavaScript (Free Book)](https://eloquentjavascript.net/)

---

## 👨‍💻 Untuk Mahasiswa

### Cara Mengerjakan Praktikum

1. **Baca dokumentasi terlebih dahulu**
   - `PEMBELAJARAN_RESPONSIF.md` untuk teori responsive
   - `PANDUAN_PRAKTIKUM_9.md` untuk panduan JavaScript

2. **Ikuti langkah demi langkah**
   - Jangan skip langkah
   - Test setiap langkah sebelum lanjut
   - Gunakan `console.log()` untuk debugging

3. **Kerjakan tugas mandiri**
   - Coba selesaikan sendiri dulu
   - Jika stuck, baca hint di dokumentasi
   - Jika masih stuck, lihat `script.js` untuk referensi

4. **Tantang diri Anda dengan bonus**
   - Bonus 1: Slider → Meter
   - Bonus 2: Array manipulation untuk list
   - Bonus 3: Custom fitur sendiri!

---

## 🏆 Checklist Progress

### Responsive Design
- [ ] Memahami konsep Mobile-First
- [ ] Bisa menggunakan CSS Grid
- [ ] Bisa implementasi `<picture>` element
- [ ] Memahami `clamp()` untuk fluid design
- [ ] Bisa menulis media queries yang efektif

### JavaScript & DOM
- [ ] Bisa menghubungkan file JS eksternal
- [ ] Memahami cara pilih elemen dengan `querySelector()`
- [ ] Bisa menggunakan `addEventListener()`
- [ ] Memahami perbedaan `.textContent`, `.value`, `.innerHTML`
- [ ] Bisa manipulasi atribut dengan `.setAttribute()`

---

## 📅 Roadmap Next

**Pertemuan 10:** Asynchronous JavaScript & AJAX
- Callbacks, Promises, Async/Await
- Fetch API untuk REST API
- Handling response & error
- Project: Random Recipe dari TheMealDB API

**Pertemuan 11:** JavaScript Framework (React.js Intro)
- Component-based architecture
- JSX syntax
- State & Props
- React Hooks

---

## 📧 Kontak & Dukungan

Jika ada pertanyaan atau menemukan bug:
- 🐛 Buka issue di GitHub
- 💬 Diskusi dengan dosen/asisten
- 📚 Baca dokumentasi tambahan di link referensi

---

## 📜 Lisensi

Materi ini dibuat untuk keperluan edukasi mahasiswa.  
Silakan gunakan dan modifikasi sesuai kebutuhan pembelajaran.

---

**🎉 Happy Coding! Keep Learning and Building! 🚀**

*"The only way to learn a new programming language is by writing programs in it." - Dennis Ritchie*
