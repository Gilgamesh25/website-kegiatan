# KLG News Website - Tailwind CSS CDN Version

Website berita statis yang dibangun dengan Tailwind CSS CDN untuk desain yang lebih menarik dan berwarna.

## 🎨 Fitur Desain

### Warna & Tema
- **Primary Colors**: Biru (#0ea5e9) dengan gradasi yang indah
- **Secondary Colors**: Ungu (#d946ef) untuk aksen
- **Accent Colors**: Kuning (#eab308) untuk highlight
- **Gradient Backgrounds**: Kombinasi warna yang harmonis
- **Custom Shadows**: Bayangan yang lembut dan menarik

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
- **Tailwind CSS CDN**: Framework CSS utility-first via CDN
- **JavaScript ES6+**: Interaktivitas modern
- **Three.js**: Animasi 3D background
- **Font Awesome**: Ikon yang menarik

### Optimasi
- **Mobile Performance**: Optimasi untuk perangkat mobile
- **Lazy Loading**: Loading konten yang efisien
- **Debouncing**: Optimasi event listener
- **Intersection Observer**: Animasi scroll yang efisien

## 🎨 Konfigurasi Tailwind CSS

### CDN Implementation
Website menggunakan Tailwind CSS via CDN dengan konfigurasi kustom:

```html
<script src="https://cdn.tailwindcss.com"></script>
<script>
  tailwind.config = {
    theme: {
      extend: {
        colors: {
          primary: { /* Palet biru yang menarik */ },
          secondary: { /* Palet ungu yang elegan */ },
          accent: { /* Palet kuning yang cerah */ }
        },
        animation: {
          'fade-in': 'fadeIn 0.5s ease-in-out',
          'fade-in-up': 'fadeInUp 0.6s ease-out',
          'slide-in-left': 'slideInLeft 0.5s ease-out',
          'slide-in-right': 'slideInRight 0.5s ease-out',
          'bounce-in': 'bounceIn 0.6s ease-out',
          'float': 'float 6s ease-in-out infinite',
          'glow': 'glow 2s ease-in-out infinite alternate'
        }
      }
    }
  }
</script>
```

### Custom Colors
- **Primary**: Biru dengan 11 tingkat gradasi (50-950)
- **Secondary**: Ungu dengan 11 tingkat gradasi (50-950)
- **Accent**: Kuning dengan 11 tingkat gradasi (50-950)

### Custom Animations
- **fade-in**: Fade in sederhana
- **fade-in-up**: Fade in dari bawah
- **slide-in-left**: Slide dari kiri
- **slide-in-right**: Slide dari kanan
- **bounce-in**: Bounce effect
- **float**: Animasi mengambang
- **glow**: Efek cahaya

### Custom Shadows
- **soft**: Bayangan lembut
- **medium**: Bayangan sedang
- **hard**: Bayangan tegas
- **glow**: Efek cahaya
- **glow-lg**: Efek cahaya besar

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

### Menggunakan Animasi
```html
<div class="animate-fade-in">
  Konten dengan animasi fade in
</div>

<div class="animate-fade-in-up">
  Konten dengan animasi fade in up
</div>

<div class="animate-float">
  Konten dengan animasi mengambang
</div>
```

### Hover Effects
```html
<div class="hover:shadow-glow hover:-translate-y-2 transition-all duration-300">
  Kartu dengan efek hover
</div>
```

## 🔧 Customisasi

### Mengubah Warna Primary
Edit konfigurasi Tailwind di setiap file HTML:
```javascript
colors: {
  primary: {
    500: '#your-color-here', // Ganti dengan warna yang diinginkan
    // ... gradasi lainnya
  }
}
```

### Menambah Animasi Baru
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

## 📊 Performance

### Optimasi yang Diterapkan
- **CDN Loading**: Tailwind CSS dimuat via CDN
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
- **Icons**: Font Awesome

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

### 1. Upload ke Server
- Upload semua file ke server web
- Pastikan struktur direktori sama
- Test di browser yang berbeda

### 2. Optimasi CDN
- Pastikan CDN Tailwind CSS dapat diakses
- Gunakan CDN lokal jika diperlukan
- Test performa di berbagai lokasi

## 🐛 Troubleshooting

### Masalah Umum
1. **Animasi tidak berjalan**: Pastikan JavaScript di-load
2. **Responsivitas rusak**: Check breakpoints Tailwind
3. **Three.js error**: Pastikan Three.js library di-load
4. **Modal tidak muncul**: Check event listener
5. **CDN tidak load**: Check koneksi internet

### Debug Mode
Aktifkan debug mode di browser:
```javascript
// Di console browser
localStorage.setItem('debug', 'true');
```

## 📝 Changelog

### v2.0.0 - Tailwind CSS CDN
- ✅ Migrasi dari Bootstrap ke Tailwind CSS CDN
- ✅ Desain yang lebih menarik dan berwarna
- ✅ Animasi yang lebih smooth
- ✅ Responsivitas yang lebih baik
- ✅ Performance yang dioptimalkan
- ✅ Implementasi CDN yang mudah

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

## 🎯 Keunggulan CDN Implementation

### Keuntungan Menggunakan CDN
1. **Mudah Setup**: Tidak perlu install Node.js atau npm
2. **Update Otomatis**: Selalu mendapat versi terbaru Tailwind CSS
3. **Caching**: Browser cache CDN untuk performa yang lebih baik
4. **Global CDN**: Loading cepat dari server terdekat
5. **No Build Process**: Langsung bisa digunakan

### Cara Kerja
1. CDN Tailwind CSS dimuat dari `https://cdn.tailwindcss.com`
2. Konfigurasi kustom diterapkan via JavaScript
3. Class Tailwind CSS langsung bisa digunakan
4. Animasi dan warna kustom tersedia

### Tips Optimasi
1. **Minimize Requests**: Gunakan satu CDN untuk semua library
2. **Preload**: Preload CDN untuk performa yang lebih baik
3. **Fallback**: Siapkan fallback jika CDN tidak tersedia
4. **Local Backup**: Simpan backup lokal untuk development