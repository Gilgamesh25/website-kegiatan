# Struktur Website KLG News - Tailwind CSS CDN

## 📁 Struktur File

```
klg/
├── index.html          # Halaman utama
├── foto.html           # Galeri foto
├── video.html          # Galeri video
├── tentang.html        # Halaman tentang
├── css/
│   └── style.css       # Custom CSS
├── js/
│   └── main.js         # JavaScript utama
├── README.md           # Dokumentasi utama
├── DEMO.md             # Demo dan fitur
└── struktur-website.md # Struktur website
```

## 🎨 Implementasi Tailwind CSS CDN

### CDN Loading
```html
<!-- Tailwind CSS CDN -->
<script src="https://cdn.tailwindcss.com"></script>

<!-- Font Awesome CDN -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">

<!-- Three.js CDN -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
```

### Konfigurasi Kustom
```html
<script>
  tailwind.config = {
    theme: {
      extend: {
        colors: {
          primary: { /* Palet biru */ },
          secondary: { /* Palet ungu */ },
          accent: { /* Palet kuning */ }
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

## 🏗️ Arsitektur Website

### Halaman Utama (index.html)
- Navigation (Fixed Header)
- Hero Section (Three.js Background)
- Berita Terbaru (Grid Layout)
- Kategori Filter (Button Group)
- Footer (Social Links & Copyright)

### Halaman Foto (foto.html)
- Navigation (Fixed Header)
- Page Header (Title & Description)
- Filter Buttons (Category Filter)
- Photo Grid (Responsive Grid)
- Photo Modal (Full Size View)
- Footer (Social Links & Copyright)

### Halaman Video (video.html)
- Navigation (Fixed Header)
- Page Header (Title & Description)
- Filter Buttons (Category Filter)
- Video Grid (Responsive Grid)
- Video Modal (Player & Embed)
- Footer (Social Links & Copyright)

### Halaman Tentang (tentang.html)
- Navigation (Fixed Header)
- Page Header (Title & Description)
- Visi & Misi (Grid Cards)
- Tim Kami (Team Grid)
- Kontak Kami (Contact Info)
- Footer (Social Links & Copyright)

## 🎨 Design System

### Color Palette
- **Primary**: Biru (#0ea5e9) - 11 tingkat gradasi
- **Secondary**: Ungu (#d946ef) - 11 tingkat gradasi
- **Accent**: Kuning (#eab308) - 11 tingkat gradasi

### Typography
- **Sans**: Inter, system-ui, sans-serif
- **Display**: Poppins, system-ui, sans-serif

### Spacing
- **xs**: 0.25rem (4px)
- **sm**: 0.5rem (8px)
- **md**: 1rem (16px)
- **lg**: 1.5rem (24px)
- **xl**: 2rem (32px)

## 🎭 Animasi System

### Custom Animations
- **fadeIn**: Fade in sederhana
- **fadeInUp**: Fade in dari bawah
- **slideInLeft**: Slide dari kiri
- **slideInRight**: Slide dari kanan
- **bounceIn**: Bounce effect
- **float**: Animasi mengambang
- **glow**: Efek cahaya

### Tailwind Classes
```html
<div class="animate-fade-in">Fade In</div>
<div class="animate-fade-in-up">Fade In Up</div>
<div class="animate-slide-in-left">Slide In Left</div>
<div class="animate-slide-in-right">Slide In Right</div>
<div class="animate-bounce-in">Bounce In</div>
<div class="animate-float">Float</div>
<div class="animate-glow">Glow</div>
```

## 📱 Responsive Design

### Breakpoints
- **sm**: 640px (Small devices)
- **md**: 768px (Medium devices)
- **lg**: 1024px (Large devices)
- **xl**: 1280px (Extra large devices)
- **2xl**: 1536px (2X large devices)

### Grid System
```html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
  <!-- Grid Items -->
</div>
```

## 🔧 JavaScript Architecture

### Main Functions
- `initThreeJS()` - Three.js background
- `initPhotoGallery()` - Photo gallery
- `initVideoGallery()` - Video gallery
- `initSmoothScrolling()` - Smooth scrolling
- `initAnimations()` - Animations
- `initMobileMenu()` - Mobile menu
- `initSearch()` - Search functionality

### Event Listeners
- Mobile menu toggle
- Filter buttons
- Modal events
- Scroll events
- Touch events

## 🚀 Performance Optimizations

### CDN Loading
- Tailwind CSS via CDN
- Font Awesome via CDN
- Three.js via CDN
- Preload critical resources

### Lazy Loading
- Image lazy loading
- Video lazy loading
- Content lazy loading

### Mobile Optimizations
- Touch-friendly targets
- Reduced animations on mobile
- Battery optimization
- Performance throttling

## 📊 File Sizes

### HTML Files
- `index.html`: ~15KB
- `foto.html`: ~12KB
- `video.html`: ~12KB
- `tentang.html`: ~10KB

### CSS Files
- `style.css`: ~5KB (Custom CSS)
- Tailwind CSS: ~3MB (CDN - cached)

### JavaScript Files
- `main.js`: ~8KB
- Three.js: ~600KB (CDN - cached)

### Total Size
- **First Load**: ~50KB (HTML + CSS + JS)
- **Cached**: ~15KB (HTML + Custom files)
- **CDN Cached**: ~0KB (Tailwind + Three.js)

## 🎯 Best Practices

### Code Organization
- Semantic HTML structure
- Modular JavaScript functions
- Consistent naming conventions
- Clean CSS organization

### Performance
- CDN for external libraries
- Lazy loading for images
- Debounced event listeners
- Optimized animations

### Accessibility
- Proper ARIA labels
- Keyboard navigation
- Screen reader support
- Color contrast compliance

### Mobile Experience
- Touch-friendly targets
- Responsive design
- Fast loading
- Battery optimization

---

**KLG News** - Website berita dengan arsitektur yang solid dan desain yang menarik! 🏗️✨