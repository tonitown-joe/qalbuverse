1. Tech Stack (Bahan Baku)
   Framework: React (Vite)

Bahasa: JavaScript (JSX)

Styling: Tailwind CSS (v3)

3D Engine: Three.js + React Three Fiber + Drei

Icons: React Icons

Data Fetching: Axios

API Sources:

Al-Qur'an: EQuran.id

Hadits: GadingDev

Doa: My.id (Erfiant)

qalbu-3d/
├── node_modules/ (Otomatis ada setelah install)
├── public/ (Bawaan Vite)
├── src/
│ ├── components/ (Folder Komponen Kita)
│ │ ├── Auth.jsx (Halaman Login/Signup)
│ │ ├── DoaList.jsx (Fitur Doa Harian)
│ │ ├── Features.jsx (Kartu Fitur di Depan)
│ │ ├── GeometricCore.jsx (Bola Emas 3D)
│ │ ├── HadithList.jsx (Fitur Hadits Lengkap)
│ │ ├── QuranList.jsx (Daftar 114 Surat)
│ │ └── SuratDetail.jsx (Halaman Baca & Audio)
│ ├── App.jsx (Otak Utama Website + Footer Credits)
│ ├── index.css (Settingan Global & Font)
│ └── main.jsx (Pintu Masuk React)
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js (Config CSS)
├── tailwind.config.js (Config Warna/Tema)
└── vite.config.js
