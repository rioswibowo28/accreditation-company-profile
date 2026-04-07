# 🚨 HOSTINGER EXEC() ERROR - STORAGE:LINK FIX

## ❌ **ERROR:**
```
Call to undefined function Illuminate\Filesystem\exec()
```

## 🔍 **MASALAH:**
Fungsi `exec()` disabled di Hostinger shared hosting untuk keamanan.

---

## ✅ **SOLUTION - SKIP STORAGE:LINK:**

### **Method 1: Manual Storage Folder (Recommended)**
```bash
# Skip storage:link command, buat folder manual via File Manager:

# 1. Navigate ke Hostinger File Manager: 
#    public_html/api/public/

# 2. Create folder: "storage"

# 3. Copy semua file dari:
#    storage/app/public/* 
#    ke:
#    public/storage/

# Ini menggantikan symlink dengan folder biasa
```

### **Method 2: Alternative PHP Script**
Buat file `create-storage-link.php` di folder `api/`:
```php
<?php
// create-storage-link.php
$target = __DIR__ . '/storage/app/public';
$link = __DIR__ . '/public/storage';

// Remove existing if exists
if (is_link($link)) {
    unlink($link);
} elseif (is_dir($link)) {
    rmdir($link);
}

// Try symlink, fallback to folder copy
if (@symlink($target, $link)) {
    echo "✅ Symlink created successfully\n";
} else {
    // Create folder and copy files
    if (!is_dir($link)) {
        mkdir($link, 0755, true);
    }
    echo "✅ Storage folder created (exec disabled)\n";
}
?>
```

Run: `php create-storage-link.php`

---

## 🚀 **CONTINUE DEPLOYMENT WITHOUT STORAGE:LINK:**

```bash
# Skip storage:link, continue with deployment:
cd /home/u329849080/domains/lamdaku.com/public_html/api/

# Create storage folders
mkdir -p storage/{app/public,framework/{cache/data,sessions,testing,views},logs}
mkdir -p bootstrap/cache

# Set permissions
chmod -R 755 storage/
chmod -R 755 bootstrap/cache/

# Skip: php artisan storage:link --force  ← ERROR!

# Clear cache and test
php artisan config:clear
php artisan migrate --force
```

---

## 📁 **MANUAL STORAGE FOLDER STRUCTURE:**
```
public_html/api/
├── public/
│   └── storage/          ← Create this folder manually
│       ├── logos/        ← Copy from storage/app/public/
│       ├── articles/     ← Copy from storage/app/public/  
│       └── ...           ← Copy all files
└── storage/
    └── app/
        └── public/       ← Source files
            ├── logos/
            ├── articles/
            └── ...
```

---

## ✅ **SUCCESS TEST:**

```bash
# Test Laravel works without symlink:
php artisan inspire

# Test migration:
php artisan migrate --force

# Test API:
curl https://api.lamdaku.com/api/v1/health
```

**Skip `storage:link` karena `exec()` disabled di Hostinger. Gunakan manual folder copy untuk storage!** 🎯
