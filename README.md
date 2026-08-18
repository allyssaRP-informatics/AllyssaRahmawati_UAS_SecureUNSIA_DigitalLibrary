# Secure UNSIA Digital Library

Aplikasi web full-stack untuk pengelolaan perpustakaan digital UNSIA yang menyediakan fitur autentikasi pengguna, manajemen buku, manajemen anggota, transaksi peminjaman, pengembalian buku, serta dashboard statistik.

## Deskripsi

Secure UNSIA Digital Library dikembangkan sebagai project UAS Pemrograman Web II.

Aplikasi ini menggunakan arsitektur client-server dengan React.js sebagai frontend dan Node.js + Express.js sebagai backend. Data aplikasi disimpan menggunakan MongoDB dengan Mongoose sebagai ODM.

Aplikasi juga menerapkan autentikasi berbasis JSON Web Token (JWT) serta password hashing menggunakan bcryptjs untuk meningkatkan keamanan sistem.

## Fitur Utama

### Authentication
- User registration
- User login
- Password hashing menggunakan bcryptjs
- JWT authentication
- Protected API routes
- Protected frontend routes
- Logout

### Manajemen Buku
- Melihat daftar buku
- Menambahkan buku
- Melihat detail data buku
- Mengedit data buku
- Menghapus buku

### Manajemen Anggota
- Melihat daftar anggota
- Menambahkan anggota
- Mengedit data anggota
- Menghapus anggota

### Manajemen Peminjaman
- Melihat daftar transaksi peminjaman
- Menambahkan transaksi peminjaman
- Menentukan tanggal jatuh tempo
- Mengembalikan buku
- Validasi buku yang sedang dipinjam
- Status peminjaman `borrowed` dan `returned`

### Dashboard
Dashboard menampilkan:
- Total buku
- Total anggota
- Total peminjaman
- Jumlah buku yang tersedia
- Statistik status peminjaman dalam bentuk pie chart

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- CORS
- Helmet
- dotenv

### Frontend
- React.js
- Vite
- React Router
- Axios
- Chart.js
- react-chartjs-2

### Development Tools
- Visual Studio Code
- Postman
- Git
- GitHub

## Struktur Project
AllyssaRahmawati_UAS_SecureUNSIA_DigitalLibrary/
│
├── config/
│   └── db.js
│
├── Controller/
│   ├── authController.js
│   ├── bookController.js
│   ├── dashboardController.js
│   ├── loanController.js
│   └── memberController.js
│
├── Middleware/
│   └── authMiddleware.js
│
├── Model/
│   ├── Book.js
│   ├── Loan.js
│   ├── Member.js
│   └── User.js
│
├── Routes/
│   ├── authRoutes.js
│   ├── bookRoutes.js
│   ├── dashboardRoutes.js
│   ├── loanRoutes.js
│   └── memberRoutes.js
│
├── frontend/
│   └── src/
│       ├── components/
│       │   ├── Navbar.jsx
│       │   └── ProtectedRoute.jsx
│       │
│       ├── pages/
│       │   ├── AddBook.jsx
│       │   ├── AddLoan.jsx
│       │   ├── AddMember.jsx
│       │   ├── Books.jsx
│       │   ├── Dashboard.jsx
│       │   ├── EditBook.jsx
│       │   ├── EditMember.jsx
│       │   ├── Loans.jsx
│       │   ├── Login.jsx
│       │   ├── Members.jsx
│       │   └── NotFound.jsx
│       │
│       ├── services/
│       │   └── api.js
│       │
│       ├── App.jsx
│       └── main.jsx
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md

### Database Models
Aplikasi menggunakan empat model utama:

### User
Digunakan untuk menyimpan data pengguna dan autentikasi.

Field utama:
- name
- email
- password
- role

### Book
Digunakan untuk menyimpan data buku.

### Member
Digunakan untuk menyimpan data anggota perpustakaan.

Field:
- name
- email
- phone
- address

### Loan
Digunakan untuk menyimpan transaksi peminjaman.

Field utama:
- book
- member
- loanDate
- dueDate
- returnDate
- status

Status peminjaman:
- borrowed
- returned

### Security
Aplikasi menerapkan beberapa mekanisme keamanan:

### Password Hashing
Password user tidak disimpan dalam bentuk plaintext. Password diproses menggunakan bcryptjs sebelum disimpan ke database.

### JWT Authentication
JWT digunakan untuk melakukan autentikasi pada endpoint yang membutuhkan akses terproteksi.

### Protected Routes
Endpoint API tertentu dilindungi oleh middleware autentikasi sehingga hanya request dengan JWT yang valid yang dapat mengaksesnya. Frontend juga menggunakan ProtectedRoute untuk membatasi akses ke halaman tertentu.

### Helmet
Helmet digunakan untuk membantu meningkatkan keamanan HTTP headers pada Express.js.

### CORS
CORS digunakan untuk mengatur akses request antara frontend dan backend.

### Environment Variables
Informasi sensitif seperti MongoDB connection string dan JWT secret disimpan dalam file .env. File .env tidak dimasukkan ke repository GitHub. Sebagai gantinya, project menyediakan .env.example.

### Video Demonstration
https://youtu.be/h50BqbEzMRE
