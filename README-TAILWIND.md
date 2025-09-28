# KLG News Website - Tailwind CSS Version

Website berita statis yang dibangun dengan Tailwind CSS untuk desain yang lebih menarik dan berwarna.

## 🎨 Fitur Desain

### Warna & Tema
- **Primary Colors**: Biru (#0ea5e9) dengan gradasi yang indah
- **Secondary Colors**: Ungu (#d946ef) untuk aksen
- **Accent Colors**: Kuning (#eab308) untuk highlight
- **Gradient Backgrounds**: Kombinasi warna yang harmonis
- **Dark Mode Ready**: Siap untuk implementasi dark mode

### Animasi & Efek
- **Fade In**: Animasi masuk yang smooth
- **Fade In Up**: Animasi dari bawah ke atas
- **Slide In**: Animasi dari kiri/kanan
- **Bounce In**: Animasi pantulan
- **Float**: Animasi mengambang untuk elemen
- **Glow**: Efek cahaya berkedip
- **Ripple Effect**: Efek riak pada tombol

### Responsivitas
- **Mobile First**: Didesain untuk mobile terlebih dahulu
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1536px)
- **Touch Optimized**: Optimasi untuk perangkat sentuh
- **Performance**: Optimasi performa untuk mobile

## 🚀 Cara Menjalankan

### 1. Persiapan
```bash
# Pastikan Anda berada di direktori proyek
cd C:\xampp\htdocs\klg
```

### 2. Buka di Browser
```
http://localhost/klg/
```

### 3. File yang Perlu Diperhatikan
- `index.html` - Halaman utama
- `foto.html` - Galeri foto
- `video.html` - Galeri video
- `tentang.html` - Halaman tentang
- `css/style.css` - Custom CSS
- `js/main.js` - JavaScript utama
- `tailwind.config.js` - Konfigurasi Tailwind

## 🎯 Halaman Website

### 1. Halaman Utama (index.html)
- **Hero Section**: Background Three.js dengan animasi partikel
- **Berita Terbaru**: Grid responsif dengan kartu berita
- **Kategori**: Filter berita berdasarkan kategori
- **Call to Action**: Tombol untuk aksi pengguna

### 2. Halaman Foto (foto.html)
- **Filter Kategori**: Tombol filter dengan animasi
- **Grid Foto**: Layout responsif dengan hover effects
- **Modal Foto**: Popup untuk melihat foto ukuran penuh
- **Lazy Loading**: Optimasi loading gambar

### 3. Halaman Video (video.html)
- **Embed Video**: YouTube, Instagram, dan live streaming
- **Modal Video**: Popup untuk memutar video
- **Filter Kategori**: Kategorisasi video
- **Responsive Player**: Player yang responsif

### 4. Halaman Tentang (tentang.html)
- **Visi & Misi**: Grid layout dengan kartu
- **Tim Kami**: Profil tim dengan foto
- **Kontak**: Informasi kontak yang lengkap
- **Nilai-nilai**: Prinsip perusahaan

## 🛠️ Teknologi yang Digunakan

### Frontend
- **HTML5**: Struktur semantik
- **Tailwind CSS**: Framework CSS utility-first
- **JavaScript ES6+**: Interaktivitas modern
- **Three.js**: Animasi 3D background

### Optimasi
- **Mobile Performance**: Optimasi untuk perangkat mobile
- **Lazy Loading**: Loading konten yang efisien
- **Debouncing**: Optimasi event listener
- **Intersection Observer**: Animasi scroll yang efisien

## 🎨 Customisasi Warna

### Mengubah Warna Primary
Edit file `tailwind.config.js`:
```javascript
colors: {
  primary: {
    500: '#your-color-here', // Ganti dengan warna yang diinginkan
    // ... gradasi lainnya
  }
}
```

### Mengubah Warna Secondary
```javascript
colors: {
  secondary: {
    500: '#your-color-here', // Ganti dengan warna yang diinginkan
    // ... gradasi lainnya
  }
}
```

## 📱 Responsivitas

### Breakpoints
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

### Optimasi Mobile
- **Touch Targets**: Minimal 44px untuk area sentuh
- **Font Size**: Minimal 16px untuk teks
- **Spacing**: Padding dan margin yang sesuai
- **Performance**: Animasi yang dioptimalkan

## 🎭 Animasi Kustom

### Menambah Animasi Baru
Edit file `tailwind.config.js`:
```javascript
animation: {
  'your-animation': 'yourKeyframe 1s ease-in-out'
},
keyframes: {
  yourKeyframe: {
    '0%': { /* start state */ },
    '100%': { /* end state */ }
  }
}
```

### Menggunakan Animasi
```html
<div class="animate-your-animation">
  Konten dengan animasi
</div>
```

## 🔧 Konfigurasi

### Tailwind Config
File `tailwind.config.js` berisi:
- **Colors**: Palet warna kustom
- **Fonts**: Font family yang digunakan
- **Animations**: Animasi kustom
- **Spacing**: Spacing kustom
- **Shadows**: Bayangan kustom

### Custom CSS
File `css/style.css` berisi:
- **Three.js Canvas**: Styling untuk canvas
- **Custom Animations**: Animasi yang tidak ada di Tailwind
- **Mobile Optimizations**: Optimasi khusus mobile

## 📊 Performance

### Optimasi yang Diterapkan
- **Lazy Loading**: Gambar dan video
- **Debouncing**: Event listener
- **Throttling**: Animasi Three.js
- **Intersection Observer**: Animasi scroll
- **Mobile Detection**: Optimasi berdasarkan perangkat

### Metrik Performance
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1
- **First Input Delay**: < 100ms

## 🎨 Design System

### Typography
- **Headings**: Poppins (Display)
- **Body**: Inter (Sans)
- **Code**: JetBrains Mono (Mono)

### Spacing
- **xs**: 0.5rem (8px)
- **sm**: 0.75rem (12px)
- **md**: 1rem (16px)
- **lg**: 1.5rem (24px)
- **xl**: 2rem (32px)

### Shadows
- **soft**: Bayangan lembut
- **medium**: Bayangan sedang
- **hard**: Bayangan tegas
- **glow**: Efek cahaya

## 🚀 Deployment

### 1. Build untuk Production
```bash
# Install Tailwind CLI
npm install -g @tailwindcss/cli

# Build CSS
npx tailwindcss -i ./css/input.css -o ./css/output.css --watch
```

### 2. Upload ke Server
- Upload semua file ke server web
- Pastikan struktur direktori sama
- Test di browser yang berbeda

## 🐛 Troubleshooting

### Masalah Umum
1. **Animasi tidak berjalan**: Pastikan JavaScript di-load
2. **Responsivitas rusak**: Check breakpoints Tailwind
3. **Three.js error**: Pastikan Three.js library di-load
4. **Modal tidak muncul**: Check event listener

### Debug Mode
Aktifkan debug mode di browser:
```javascript
// Di console browser
localStorage.setItem('debug', 'true');
```

## 📝 Changelog

### v2.0.0 - Tailwind CSS
- ✅ Migrasi dari Bootstrap ke Tailwind CSS
- ✅ Desain yang lebih menarik dan berwarna
- ✅ Animasi yang lebih smooth
- ✅ Responsivitas yang lebih baik
- ✅ Performance yang dioptimalkan

### v1.0.0 - Bootstrap
- ✅ Website berita statis
- ✅ Halaman utama, foto, video, tentang
- ✅ Three.js background
- ✅ Responsive design

## 🤝 Kontribusi

Untuk berkontribusi pada proyek ini:
1. Fork repository
2. Buat branch fitur baru
3. Commit perubahan
4. Push ke branch
5. Buat Pull Request

## 📄 Lisensi

Proyek ini menggunakan lisensi MIT. Lihat file `LICENSE` untuk detail.

## 📞 Kontak

- **Email**: info@klgnews.com
- **Website**: https://klgnews.com
- **GitHub**: https://github.com/klgnews

---

**KLG News** - Berita Terpercaya, Informasi Terkini 🚀

