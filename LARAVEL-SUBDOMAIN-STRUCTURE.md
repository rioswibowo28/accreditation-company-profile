# 📁 STRUKTUR DEPLOYMENT LARAVEL - HOSTINGER SUBDOMAIN

## ❓ PERTANYAAN: Apakah Laravel project di copy ke folder api?

**JAWABAN: TIDAK!** Laravel project tidak di-copy ke folder bernama "api". Berikut penjelasan lengkapnya:

---

## 🏗️ STRUKTUR HOSTINGER SUBDOMAIN

### 📂 **STRUKTUR HOSTINGER YANG SEBENARNYA (Berdasarkan Screenshot):**
```
Your Hostinger Account/
├── lamdaku.com/                    ← Main domain
│   └── public_html/               ← Frontend React files disini
│       ├── index.html
│       ├── static/
│       └── .htaccess
│
└── api.lamdaku.com/               ← Subdomain
    └── public_html/
        └── api/                   ← Folder api sudah ada!
            └── public/            ← Document root: /api/public
                ├── index.php      ← Laravel entry point
                └── .htaccess      ← Laravel routing
```

### 📍 **DIREKTORI SUBDOMAIN:**
```
Subdomain: api.lamdaku.com
Direktori: /home/u329849080/domains/lamdaku.com/public_html/api/public
```

---

## 🚀 **UPLOAD PROCESS YANG BENAR:**

### 1. **Frontend (React) → lamdaku.com**
```bash
# Upload dari folder build/ ke:
lamdaku.com/public_html/

# Struktur setelah upload:
public_html/
├── index.html
├── static/js/
├── static/css/
└── .htaccess
```

### 2. **Backend (Laravel) → api.lamdaku.com**
```bash
# UPLOAD STRUKTUR YANG BENAR berdasarkan Hostinger:
# Karena Document Root sudah diarahkan ke /api/public/

# Upload Laravel files ke:
lamdaku.com/public_html/api/

# Struktur yang HARUS dibuat:
public_html/
└── api/                    ← Folder api (sudah ada di Hostinger)
    ├── app/               ← Laravel folders
    ├── bootstrap/
    ├── config/
    ├── database/
    ├── public/            ← Document root subdomain mengarah kesini
    │   ├── index.php     ← Laravel entry point
    │   └── .htaccess     ← Laravel routing
    ├── resources/
    ├── routes/
    ├── storage/
    ├── vendor/
    ├── .env
    ├── artisan
    └── composer.json
```

---

## ⚠️ **PENTING: STRUKTUR LARAVEL BERDASARKAN HOSTINGER SETUP**

### **Yang BENAR (Sesuai Hostinger Config):**
```
lamdaku.com/public_html/
└── api/                     ← Folder api (sudah dikonfigurasi Hostinger)
    ├── app/                ← Laravel app folder
    ├── config/
    ├── database/
    ├── public/             ← Document root subdomain → /api/public
    │   ├── index.php      ← Laravel entry point
    │   └── .htaccess      ← Laravel routing
    ├── storage/
    ├── .env
    ├── artisan
    └── composer.json
```

### **Yang SALAH:**
```
api.lamdaku.com/public_html/
├── app/                     ← SALAH! Tidak sesuai konfigurasi Hostinger
├── public/                  ← SALAH! Document root salah
```

---

## 🔧 **KONFIGURASI .HTACCESS SUBDOMAIN**

### **Root .htaccess (api.lamdaku.com/public_html/.htaccess):**
```apache
<IfModule mod_rewrite.c>
    RewriteEngine On
    
    # Force HTTPS
    RewriteCond %{HTTPS} off
    RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
    
    # Redirect to Laravel public folder
    RewriteRule ^(.*)$ public/$1 [L]
</IfModule>
```

### **Laravel Public .htaccess (api.lamdaku.com/public_html/public/.htaccess):**
```apache
<IfModule mod_rewrite.c>
    <IfModule mod_negotiation.c>
        Options -MultiViews -Indexes
    </IfModule>
    
    RewriteEngine On
    
    # Handle Authorization Header
    RewriteCond %{HTTP:Authorization} .
    RewriteRule .* - [E=HTTP_AUTHORIZATION:%{HTTP:Authorization}]
    
    # Redirect Trailing Slashes If Not A Folder...
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteCond %{REQUEST_URI} (.+)/$
    RewriteRule ^ %1 [L,R=301]
    
    # Send Requests To Front Controller...
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteRule ^ index.php [L]
</IfModule>
```

---

## 🎯 **URL ROUTING SETELAH DEPLOYMENT**

### **Frontend URLs:**
- `https://lamdaku.com` → Homepage
- `https://lamdaku.com/about` → About page
- `https://lamdaku.com/contact` → Contact page

### **Backend API URLs:**
- `https://api.lamdaku.com/api/v1/health` → Health check
- `https://api.lamdaku.com/api/v1/company-info` → Company data
- `https://api.lamdaku.com/api/v1/articles` → Articles
- `https://api.lamdaku.com/admin` → Admin panel

---

## ✅ **KESIMPULAN BERDASARKAN HOSTINGER CONFIG:**

1. **ADA** folder "api" yang sudah dikonfigurasi Hostinger
2. Laravel files harus di upload ke `lamdaku.com/public_html/api/`
3. Document root subdomain: `/api/public/` (sudah dikonfigurasi)
4. URL API akan menjadi `https://api.lamdaku.com/api/v1/...`

**Jadi struktur yang benar adalah Laravel project di folder api yang sudah dikonfigurasi Hostinger!**
