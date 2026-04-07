# 🚨 DIRECTORY REMOVAL ERROR FIX

## ❌ **ERROR:**
```bash
rm: cannot remove 'public/storage': Is a directory
```

## 🔍 **MASALAH:**
`public/storage` adalah folder (directory), bukan symlink. Butuh `rm -rf` untuk hapus directory.

---

## ✅ **QUICK FIX:**

```bash
# Navigate ke Laravel root:
cd /home/u329849080/domains/lamdaku.com/public_html/api/

# Remove existing directory (HATI-HATI!):
rm -rf public/storage

# Create proper symlink:
ln -s ../storage/app/public public/storage

# Verify symlink created:
ls -la public/ | grep storage
# Should show: storage -> ../storage/app/public

# Create logo directories:
mkdir -p storage/app/public/logos

# Set permissions:
chmod -R 755 storage/app/public/
chmod -R 755 public/storage/

# Test symlink works:
echo "logo test" > storage/app/public/logos/test.txt
ls -la public/storage/logos/test.txt

# Test URL access:
curl -I https://api.lamdaku.com/storage/logos/test.txt
```

---

## 🚨 **SAFETY CHECK:**

```bash
# Before removing, check what's inside:
ls -la public/storage/

# Backup jika ada files penting:
# cp -r public/storage/ public/storage_backup/

# Then remove and recreate symlink:
rm -rf public/storage
ln -s ../storage/app/public public/storage
```

---

## ✅ **ALTERNATIVE - MANUAL FOLDER METHOD:**

Jika symlink masih tidak bisa, gunakan manual folder:
```bash
# Keep as directory (no symlink):
# public/storage stays as folder

# Copy files from storage to public manually:
mkdir -p public/storage/logos
cp -r storage/app/public/* public/storage/

# Set permissions:
chmod -R 755 public/storage/

# Create sync script for future uploads:
cat > sync_storage.sh << 'EOF'
#!/bin/bash
rsync -av storage/app/public/ public/storage/
chmod -R 755 public/storage/
EOF

chmod +x sync_storage.sh
```

**Key: Use `rm -rf` for directories, not `rm -f`!** 🎯
