# 🚨 HOSTINGER PRODUCTION - LOGO UPLOAD ERROR FIX

## ❌ **PRODUCTION ERROR:**
```
- Logo cannot be loaded
- File 1752894973_LOGO_LPA_LAMDAKU_FIX_.1.png not accessible
- Storage symlink issue
```

## 🔍 **MASALAH PRODUCTION:**
Logo perusahaan tidak bisa diupload/update karena storage symlink dan file permissions issue di Hostinger.

---

## 🚨 **SYMLINK ERROR FIX:**

### **❌ COMMON MISTAKE:**
```bash
# SALAH - jangan run dari /public folder:
cd /home/u329849080/domains/lamdaku.com/public_html/api/public/
ln -s ../storage/app/public public/storage  ← ERROR: No such file or directory
```

### **✅ CORRECT WAY:**
```bash
# BENAR - run dari Laravel root folder:
cd /home/u329849080/domains/lamdaku.com/public_html/api/

# Check current location:
pwd
ls -la

# Create symlink dari Laravel root:
rm -f public/storage
ln -s ../storage/app/public public/storage

# Alternative - Absolute path symlink:
ln -s /home/u329849080/domains/lamdaku.com/public_html/api/storage/app/public /home/u329849080/domains/lamdaku.com/public_html/api/public/storage
```

## 🚨 **HTTP 403 FORBIDDEN ERROR FIX:**

### **❌ CURRENT ERROR:**
```bash
curl -I https://api.lamdaku.com/storage/logos/test.txt
HTTP/2 403 Forbidden
```

### **🔍 ROOT CAUSE:**
1. **Symlink tidak terbuat** - user di wrong directory
2. **Permission 403** - .htaccess blocking access
3. **Missing .htaccess** di public/storage/

### **✅ COMPLETE FIX:**

```bash
# 1. Navigate ke Laravel ROOT (PENTING!):
cd /home/u329849080/domains/lamdaku.com/public_html/api/
pwd  # Should show: /home/u329849080/domains/lamdaku.com/public_html/api

# 2. Create proper symlink:
rm -rf public/storage  # Use -rf for directories, -f for symlinks
ln -s ../storage/app/public public/storage

# 3. Verify symlink created:
ls -la public/ | grep storage

# 4. Create .htaccess for public/storage:
cat > public/storage/.htaccess << 'EOF'
Options +FollowSymLinks
RewriteEngine On

<IfModule mod_rewrite.c>
    RewriteEngine On
    RewriteRule ^(.*)$ - [L]
</IfModule>

<Files "*">
    Order allow,deny
    Allow from all
</Files>
EOF

# 5. Set proper permissions:
chmod -R 755 storage/app/public/
chmod -R 755 public/storage/
chmod 644 public/storage/.htaccess

# 6. Test logo directory:
mkdir -p storage/app/public/logos
echo "logo test" > storage/app/public/logos/test.txt
ls -la public/storage/logos/

# 7. Test access:
curl -I https://api.lamdaku.com/storage/logos/test.txt
```

---

## 🧪 **TEST LOGO UPLOAD:**

```bash
# Via SSH di Hostinger:
cd /home/u329849080/domains/lamdaku.com/public_html/api/

# Test storage symlink:
echo "test" > storage/app/public/test.txt
ls -la public/storage/test.txt

# Test upload permissions:
ls -la storage/app/public/
ls -la public/storage/

# Test PHP file upload:
php -r "
if (is_writable('storage/app/public/')) {
    echo 'Storage writable: YES\n';
} else {
    echo 'Storage writable: NO - Fix permissions!\n';
}
"
```

---

## 🔧 **HOSTINGER SPECIFIC LOGO FIX:**

### **Fix File Upload Permissions:**
```bash
# Set proper permissions for Hostinger:
cd /home/u329849080/domains/lamdaku.com/public_html/api/

# Storage folders:
find storage/app/public -type d -exec chmod 755 {} \;
find storage/app/public -type f -exec chmod 644 {} \;

# Public storage symlink:
find public/storage -type d -exec chmod 755 {} \; 2>/dev/null
find public/storage -type f -exec chmod 644 {} \; 2>/dev/null

# Specific logo folder:
chmod 755 storage/app/public/logos/
chmod 755 public/storage/logos/ 2>/dev/null
```

### **Fix Storage Path in Code (if needed):**
Check `config/filesystems.php` - pastikan:
```php
'public' => [
    'driver' => 'local',
    'root' => storage_path('app/public'),
    'url' => env('APP_URL').'/storage',
    'visibility' => 'public',
],
```

---

## 🚀 **MANUAL LOGO SYNC (If Symlink Fails):**

```bash
# Jika symlink tidak bisa, sync manual:
cd /home/u329849080/domains/lamdaku.com/public_html/api/

# Create sync script:
cat > sync_storage.sh << 'EOF'
#!/bin/bash
# Sync storage to public
rsync -av storage/app/public/ public/storage/
chmod -R 755 public/storage/
echo "Storage synced successfully"
EOF

chmod +x sync_storage.sh
./sync_storage.sh

# Run sync setiap ada upload (atau buat cron job):
# 0 * * * * cd /home/u329849080/domains/lamdaku.com/public_html/api && ./sync_storage.sh
```

---

## ✅ **VERIFY LOGO UPLOAD FIX:**

```bash
# Test logo upload via curl:
curl -X POST https://api.lamdaku.com/api/v1/admin/company/logo \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "logo=@test_image.png"

# Check if logo accessible:
curl -I https://api.lamdaku.com/storage/logos/1752894973_LOGO_LPA_LAMDAKU_FIX_.1.png

# Test via browser:
# https://api.lamdaku.com/storage/logos/filename.png
```

---

## 🎯 **STEP BY STEP QUICK FIX:**

```bash
# 1. Navigate:
cd /home/u329849080/domains/lamdaku.com/public_html/api/

# 2. Fix symlink:
rm -f public/storage
ln -s ../storage/app/public public/storage

# 3. Create logo folder:
mkdir -p storage/app/public/logos
mkdir -p public/storage/logos

# 4. Set permissions:
chmod -R 755 storage/app/public/
chmod -R 755 public/storage/

# 5. Test:
echo "Logo upload fixed" > storage/app/public/test.txt
ls -la public/storage/test.txt

# 6. Clear cache:
php artisan config:clear
php artisan cache:clear
```

---

## 🔍 **TROUBLESHOOT LOGO NOT SHOWING:**

```bash
# Check file exists:
ls -la storage/app/public/logos/

# Check symlink working:
ls -la public/storage/logos/

# Check URL accessible:
curl -I https://api.lamdaku.com/storage/logos/filename.png

# Check storage URL config:
php artisan tinker
>>> config('app.url')
>>> config('filesystems.disks.public.url')
>>> exit
```

**Focus: Fix storage symlink dan permissions untuk logo upload di Hostinger production!** 🎯
