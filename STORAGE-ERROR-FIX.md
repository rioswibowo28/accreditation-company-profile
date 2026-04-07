# 🚨 HOSTINGER PRODUCTION - STORAGE FOLDER ERROR FIX

## ❌ **PRODUCTION ERROR:**
```
file_put_contents(...storage\framework/sessions/...): Failed to open stream: No such file or directory
```

## 🔍 **MASALAH PRODUCTION:**
Folder storage Laravel belum ada di server Hostinger setelah upload.

---

## ✅ **HOSTINGER PRODUCTION FIX:**

### **Method 1: Via SSH/Terminal Hostinger (Recommended)**
```bash
# 1. Login SSH ke Hostinger
# 2. Navigate ke folder Laravel API
cd /home/u329849080/domains/lamdaku.com/public_html/api/

# 3. Create ALL storage folders yang diperlukan
mkdir -p storage/{app/public,framework/{cache/data,sessions,testing,views},logs}
mkdir -p bootstrap/cache

# 4. Set permissions untuk Hostinger
chmod -R 755 storage/
chmod -R 755 bootstrap/cache/

# 5. Set ownership (Hostinger specific - SKIP jika error)
# chown -R u329849080:u329849080 storage/  ← SKIP ini jika error
# chown -R u329849080:u329849080 bootstrap/cache/  ← SKIP ini jika error

# Alternative - Set permissions saja (cukup untuk Hostinger):
find storage/ -type d -exec chmod 755 {} \;
find storage/ -type f -exec chmod 644 {} \;
find bootstrap/cache/ -type d -exec chmod 755 {} \;
find bootstrap/cache/ -type f -exec chmod 644 {} \;

# 6. Create storage symlink (SKIP jika error exec())
# php artisan storage:link --force  ← SKIP ini jika exec() error

# Alternative - Manual symlink via File Manager:
# Navigate ke: public_html/api/public/
# Create folder: storage
# Upload semua file dari storage/app/public/ ke public/storage/
# IMPORTANT: Create "logos" folder di public/storage/ untuk company logo!

# 7. Clear cache
php artisan config:clear
php artisan cache:clear
```

### **Method 2: Via Hostinger File Manager**
1. **Navigate**: `lamdaku.com/public_html/api/storage/`
2. **Create folder**: `framework` (if not exists)
3. **Inside `framework/`**, create these folders:
   - `sessions` ← **Main issue folder**
   - `cache` 
   - `views`
   - `testing`
4. **Create folder**: `logs` (in storage root)
5. **Set permissions**: 755 for all folders
6. **Navigate**: `lamdaku.com/public_html/api/bootstrap/`
7. **Create folder**: `cache`
8. **Set permissions**: 755

---

## 🧪 **TEST HOSTINGER PRODUCTION:**

```bash
# Via SSH di Hostinger:
cd /home/u329849080/domains/lamdaku.com/public_html/api/

# Test Laravel bisa write ke storage:
php artisan inspire

# Jika sukses, test migration:
php artisan migrate --force
```

---

## � **HOSTINGER PRODUCTION - FOLDER STRUCTURE REQUIRED:**
```
/home/u329849080/domains/lamdaku.com/public_html/api/
├── storage/
│   ├── app/
│   │   └── public/
│   ├── framework/
│   │   ├── cache/
│   │   │   └── data/
│   │   ├── sessions/     ← ERROR FOLDER - MUST CREATE!
│   │   ├── testing/
│   │   └── views/
│   └── logs/
├── bootstrap/
│   └── cache/            ← ALSO REQUIRED
└── public/storage/       ← Symlink from storage:link
```

---

## 🚀 **AFTER FIXING STORAGE - CONTINUE DEPLOYMENT:**

```bash
# 1. Verify storage folders created:
ls -la storage/framework/

# 2. Test basic Laravel command:
php artisan --version

# 3. Clear config cache:
php artisan config:clear

# 4. Run migrations:
php artisan migrate --force

# 5. If successful, run seeders:
php artisan db:seed --force

# 6. Cache for production:
php artisan config:cache
php artisan route:cache
```

---

## 🔧 **HOSTINGER SPECIFIC NOTES:**

- **User**: `u329849080`
- **Path**: `/home/u329849080/domains/lamdaku.com/public_html/api/`
- **Permissions**: `755` for folders, `644` for files
- **Ownership**: Usually auto-managed by Hostinger (skip chown if error)
- **Owner**: `u329849080:u329849080`

---

## ✅ **SUCCESS INDICATORS:**

After fixing storage, you should see:
- ✅ `php artisan inspire` works without errors
- ✅ `php artisan migrate --force` runs successfully  
- ✅ API endpoint `https://api.lamdaku.com/api/v1/health` responds
- ✅ Logo upload works: `https://api.lamdaku.com/storage/logos/filename.png` accessible

---

## 🖼️ **LOGO UPLOAD FIX (PRODUCTION ISSUE):**

```bash
# Fix logo cannot be loaded error:
cd /home/u329849080/domains/lamdaku.com/public_html/api/

# Create manual symlink (storage:link often fails):
# Remove existing storage folder/symlink (IMPORTANT!):
rm -rf public/storage  # Use -rf for directories
ln -s ../storage/app/public public/storage

# Create logo directories:
mkdir -p storage/app/public/logos
mkdir -p public/storage/logos
chmod 755 storage/app/public/logos
chmod 755 public/storage/logos

# Test logo accessible:
echo "test" > storage/app/public/logos/test.txt
curl -I https://api.lamdaku.com/storage/logos/test.txt
```

**Focus pada step ini di Hostinger production untuk fix storage folder error!** 🎯
