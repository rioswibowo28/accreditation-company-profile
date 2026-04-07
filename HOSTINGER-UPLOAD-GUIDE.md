# 🚀 PANDUAN UPLOAD HOSTINGER - STRUKTUR YANG BENAR

## 📍 BERDASARKAN KONFIGURASI HOSTINGER ANDA:

### **Subdomain Config:**
- **Subdomain**: `api.lamdaku.com`
- **Document Root**: `/home/u329849080/domains/lamdaku.com/public_html/api/public`

---

## 📁 **UPLOAD INSTRUCTIONS YANG TEPAT:**

### 1. **Frontend (React) → lamdaku.com**
```bash
# Upload semua file dari folder build/ ke:
lamdaku.com/public_html/

# File Manager Path:
/home/u329849080/domains/lamdaku.com/public_html/
├── index.html          ← dari build/
├── static/             ← dari build/static/
├── manifest.json       ← dari build/
├── favicon.ico         ← dari build/
└── .htaccess          ← untuk SPA routing
```

### 2. **Backend (Laravel) → folder api**
```bash
# Upload semua file Laravel ke:
lamdaku.com/public_html/api/

# File Manager Path:
/home/u329849080/domains/lamdaku.com/public_html/api/
├── app/               ← dari lamdaku-cms-backend/app/
├── bootstrap/         ← dari lamdaku-cms-backend/bootstrap/
├── config/            ← dari lamdaku-cms-backend/config/
├── database/          ← dari lamdaku-cms-backend/database/
├── public/            ← dari lamdaku-cms-backend/public/ (LENGKAP!)
│   ├── css/          ← Laravel CSS files
│   │   ├── advanced-editor.css
│   │   └── article-content-styling.css
│   ├── js/           ← Laravel JavaScript files
│   │   ├── tinymce/  ← TinyMCE editor
│   │   ├── advanced-editor.js
│   │   └── tinymce-debug.js
│   ├── storage/      ← Storage link (Laravel)
│   ├── index.php     ← Entry point (subdomain mengarah kesini)
│   ├── .htaccess     ← Laravel routing
│   ├── favicon.ico   ← Website favicon
│   ├── favicon.png
│   ├── favicon.svg
│   ├── robots.txt    ← SEO robots file
│   └── *.html        ← Debug/test files (opsional)
├── resources/         ← dari lamdaku-cms-backend/resources/
├── routes/            ← dari lamdaku-cms-backend/routes/
├── storage/           ← dari lamdaku-cms-backend/storage/
├── vendor/            ← akan dibuat dengan composer install
├── .env              ← dari lamdaku-cms-backend/.env
├── artisan           ← dari lamdaku-cms-backend/artisan
└── composer.json     ← dari lamdaku-cms-backend/composer.json
```

---

## 🔧 **STEPS BY STEP UPLOAD:**

### **Step 1: Login File Manager Hostinger**
1. Login ke Hostinger control panel
2. Pilih domain `lamdaku.com`
3. Klik "File Manager"

### **Step 2: Upload Frontend**
1. Masuk ke folder `public_html/`
2. Upload semua file dari `build/` (local) ke root `public_html/`
3. Pastikan ada: `index.html`, `static/`, `.htaccess`

### **Step 3: Create API Folder** 
1. Di `public_html/`, buat folder `api/` (jika belum ada)
2. Masuk ke folder `api/`

### **Step 4: Upload Backend**
1. Upload semua folder Laravel ke dalam `api/`
2. Pastikan struktur: `api/app/`, `api/config/`, `api/public/`, etc.

### **Step 5: Set Permissions**
```bash
# Via Terminal/SSH atau File Manager:
chmod -R 755 api/storage/
chmod -R 755 api/bootstrap/cache/
chmod 644 api/.env
```

### **Step 6: Install Dependencies & Fix Database**
```bash
# Via Terminal/SSH:
cd /home/u329849080/domains/lamdaku.com/public_html/api/

# 1. Install dependencies
composer install --no-dev --optimize-autoloader

# 2. Generate application key
php artisan key:generate --force

# 3. Clear config cache
php artisan config:clear

# 4. PENTING: Cek .env database credentials terlebih dahulu!
# Edit .env dengan database info yang benar dari Hostinger:
# DB_DATABASE=u329849080_nama_database_yang_benar
# DB_USERNAME=u329849080_username_yang_benar  
# DB_PASSWORD=password_yang_benar

# 5. Cache config
php artisan config:cache

# 6. Test database connection
php artisan migrate:status

# 7. Run migration (jika connection OK)
php artisan migrate --force

# ⚠️ JIKA ERROR "Access denied": 
# Lihat file MIGRATION-ERROR-FIX.md untuk troubleshooting!
```

---

## 🎯 **FINAL URL STRUCTURE:**

### **Frontend URLs:**
- `https://lamdaku.com` → React SPA
- `https://lamdaku.com/about` → About page
- `https://lamdaku.com/contact` → Contact page

### **Backend URLs:**
- `https://api.lamdaku.com` → Laravel (index dari /api/public/)
- `https://api.lamdaku.com/api/v1/health` → API health check
- `https://api.lamdaku.com/admin` → Admin panel

---

## ✅ **VERIFICATION CHECKLIST:**

- [ ] Frontend uploaded to `public_html/`
- [ ] Backend uploaded to `public_html/api/`
- [ ] Database credentials configured in `api/.env`
- [ ] File permissions set correctly
- [ ] Composer dependencies installed
- [ ] Laravel optimized for production
- [ ] Test frontend: `https://lamdaku.com`
- [ ] Test API: `https://api.lamdaku.com/api/v1/health`

---

## 🎯 **UPLOAD SEQUENCE YANG BENAR:**

### **Step 1: Siapkan Files**
```powershell
# Buat ZIP/folder untuk upload
# Pastikan semua file Laravel siap:
lamdaku-cms-backend/
├── app/ ✅
├── bootstrap/ ✅  
├── config/ ✅
├── database/ ✅
├── public/ ✅ (dengan css/, js/, storage/)
├── resources/ ✅
├── routes/ ✅
├── storage/ ✅
├── .env ✅
└── composer.json ✅
```

### **Step 2: Upload Via File Manager**
```
1. Login Hostinger File Manager
2. Navigate: public_html/api/
3. Upload semua folder Laravel:
   - Drag & drop atau select multiple files
   - Upload app/, bootstrap/, config/, etc.
   - PENTING: Upload public/ dengan semua isinya (css/, js/, storage/)
```

### **Step 3: Verify Upload**
```
Cek struktur di File Manager:
public_html/api/
├── app/ ✅
├── public/
│   ├── css/ ✅ (dengan advanced-editor.css, dll)
│   ├── js/ ✅ (dengan tinymce/, advanced-editor.js, dll)
│   ├── storage/ ✅
│   ├── index.php ✅
│   └── .htaccess ✅
├── .env ✅
└── composer.json ✅
```

---

## 📋 **CHECKLIST FILE LARAVEL YANG HARUS DI-COPY:**

### ✅ **WAJIB - Core Laravel Files:**
```
lamdaku-cms-backend/
├── app/                    ✅ COPY → api/app/
├── bootstrap/              ✅ COPY → api/bootstrap/
├── config/                 ✅ COPY → api/config/
├── database/               ✅ COPY → api/database/
├── resources/              ✅ COPY → api/resources/
├── routes/                 ✅ COPY → api/routes/
├── storage/                ✅ COPY → api/storage/
├── .env                    ✅ COPY → api/.env
├── .env.example            ✅ COPY → api/.env.example
├── artisan                 ✅ COPY → api/artisan
├── composer.json           ✅ COPY → api/composer.json
├── composer.lock           ✅ COPY → api/composer.lock
└── package.json            ✅ COPY → api/package.json (jika ada)
```

### ✅ **WAJIB - Public Folder (LENGKAP):**
```
lamdaku-cms-backend/public/
├── css/                    ✅ COPY → api/public/css/
│   ├── advanced-editor.css
│   └── article-content-styling.css
├── js/                     ✅ COPY → api/public/js/
│   ├── tinymce/           ← TinyMCE editor files
│   ├── advanced-editor.js
│   └── tinymce-debug.js
├── storage/                ✅ COPY → api/public/storage/ (storage link)
├── index.php               ✅ COPY → api/public/index.php
├── .htaccess              ✅ COPY → api/public/.htaccess
├── favicon.ico            ✅ COPY → api/public/favicon.ico
├── favicon.png            ✅ COPY → api/public/favicon.png
├── favicon.svg            ✅ COPY → api/public/favicon.svg
├── robots.txt             ✅ COPY → api/public/robots.txt
└── *.html                 ⚠️  OPSIONAL (debug/test files)
```

### ❌ **TIDAK PERLU DI-COPY:**
```
lamdaku-cms-backend/
├── vendor/                 ❌ JANGAN (akan dibuat composer install)
├── node_modules/           ❌ JANGAN (jika ada)
├── .git/                   ❌ JANGAN (version control)
├── .gitignore             ❌ OPSIONAL
└── README.md              ❌ OPSIONAL
```

**Sekarang struktur upload sudah sesuai dengan konfigurasi Hostinger Anda!** 🚀
