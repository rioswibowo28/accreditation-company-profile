# 🚨 HOSTINGER API 404 ERROR - HEALTH ENDPOINT FIX

## ❌ **ERROR:**
```
curl https://api.lamdaku.com/api/v1/health
404 - Not Found
```

## 🔍 **MASALAH:**
1. API routes belum dibuat atau tidak ter-load
2. `.htaccess` routing belum benar  
3. Route cache mungkin corrupt

---

## ✅ **FIX API ROUTING:**

### **Step 1: Cek/Buat Health Route**
Via SSH di Hostinger:
```bash
cd /home/u329849080/domains/lamdaku.com/public_html/api/

# Cek apakah routes/api.php ada:
cat routes/api.php

# Jika tidak ada route health, tambahkan:
echo "
Route::get('/v1/health', function () {
    return response()->json([
        'status' => 'ok',
        'message' => 'LAMDAKU API is running',
        'timestamp' => now(),
        'version' => '1.0'
    ]);
});
" >> routes/api.php
```

### **Step 2: Clear Route Cache**
```bash
# Clear semua cache:
php artisan route:clear
php artisan config:clear
php artisan cache:clear

# Generate fresh route cache:
php artisan route:cache
```

### **Step 3: Test Routes**
```bash
# List semua routes yang available:
php artisan route:list

# Test langsung via artisan:
php artisan tinker
>>> Route::get('/api/v1/health');
>>> exit
```

---

## 🔧 **CEK .HTACCESS ROUTING:**

### **Root .htaccess** (`public_html/api/.htaccess`):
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

### **Laravel Public .htaccess** (`public_html/api/public/.htaccess`):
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

## 🧪 **TESTING STEP BY STEP:**

### **Test 1: Laravel Index**
```bash
curl https://api.lamdaku.com/
# Should show Laravel welcome page, not 404
```

### **Test 2: Check PHP Info** 
Create `info.php` in `public/`:
```php
<?php
phpinfo();
?>
```
Access: `https://api.lamdaku.com/info.php`

### **Test 3: Test Simple Route**
Create `test.php` in `public/`:
```php
<?php
echo "✅ PHP working!";
echo "\n📁 Document Root: " . $_SERVER['DOCUMENT_ROOT'];
echo "\n🔗 Request URI: " . $_SERVER['REQUEST_URI'];
?>
```
Access: `https://api.lamdaku.com/test.php`

### **Test 4: Laravel Bootstrap**
```bash
php artisan --version
php artisan route:list | grep health
```

---

## 🚀 **QUICK FIX COMMANDS:**

```bash
# Full Laravel reset:
cd /home/u329849080/domains/lamdaku.com/public_html/api/

# Clear all cache
php artisan config:clear
php artisan route:clear
php artisan cache:clear

# Check Laravel loads
php artisan --version

# Check routes exist
php artisan route:list

# Test health endpoint direct
curl http://localhost/api/v1/health
```

**404 error berarti routing tidak bekerja. Fix routes dan .htaccess terlebih dahulu!** 🎯
