# 🚨 SEEDER DUPLICATE ERROR FIX

## ❌ **ERROR:**
```
SQLSTATE[23000]: Integrity constraint violation: 1062 Duplicate entry 'admin@lamdaku.com' for key 'users_email_unique'
```

## 🔍 **MASALAH:**
User `admin@lamdaku.com` sudah ada di database, seeder mencoba insert duplicate.

---

## ✅ **QUICK FIX - RESET SEEDER:**

### **Method 1: Fresh Migration (Recommended)**
```bash
# Hapus semua data dan run fresh migration + seeder:
cd /home/u329849080/domains/lamdaku.com/public_html/api/

# HATI-HATI: Ini akan hapus semua data!
php artisan migrate:fresh --force --seed
```

### **Method 2: Skip Seeder, Manual Admin User**
```bash
# Skip seeder, buat admin manual via tinker:
php artisan tinker

>>> use App\Models\User;
>>> User::firstOrCreate(
    ['email' => 'admin@lamdaku.com'],
    [
        'name' => 'Administrator',
        'username' => 'admin', 
        'password' => bcrypt('admin123'),
        'role' => 'admin',
        'is_active' => true
    ]
);
>>> exit
```

### **Method 3: Fix Seeder Code**
Edit `database/seeders/UserSeeder.php` via File Manager:

**BEFORE (Error):**
```php
User::create([
    'name' => 'Administrator',
    'username' => 'admin',
    'email' => 'admin@lamdaku.com',
    // ...
]);
```

**AFTER (Fixed):**
```php
User::firstOrCreate(
    ['email' => 'admin@lamdaku.com'], // Check by email
    [
        'name' => 'Administrator',
        'username' => 'admin',
        'password' => bcrypt('admin123'),
        'role' => 'admin',
        'is_active' => true,
    ]
);
```

---

## 🔧 **ALTERNATIVE FIXES:**

### **Fix 1: Delete Existing User First**
```bash
php artisan tinker
>>> use App\Models\User;
>>> User::where('email', 'admin@lamdaku.com')->delete();
>>> exit

# Then run seeder again:
php artisan db:seed --force
```

### **Fix 2: Update UserSeeder with Check**
Create new UserSeeder content:
```php
<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run()
    {
        // Check if admin user exists, if not create
        if (!User::where('email', 'admin@lamdaku.com')->exists()) {
            User::create([
                'name' => 'Administrator',
                'username' => 'admin',
                'email' => 'admin@lamdaku.com',
                'password' => Hash::make('admin123'),
                'role' => 'admin',
                'is_active' => true,
            ]);
            
            echo "✅ Admin user created\n";
        } else {
            echo "ℹ️ Admin user already exists, skipping...\n";
        }
    }
}
```

---

## 🚀 **RECOMMENDED SOLUTION:**

```bash
# Quick fix - fresh migration with seeder:
cd /home/u329849080/domains/lamdaku.com/public_html/api/

# Clean slate (will delete all data):
php artisan migrate:fresh --force --seed

# Verify admin user created:
php artisan tinker
>>> App\Models\User::where('email', 'admin@lamdaku.com')->first();
>>> exit

# Test login API (if exists):
curl -X POST https://api.lamdaku.com/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@lamdaku.com","password":"admin123"}'
```

---

## 🚨 **SEEDER CLASS NAME ERROR FIX:**

### **❌ WRONG WAY:**
```bash
# SALAH - ini path file, bukan class name:
php artisan db:seed --class=database/seeders/OrganizationalStructureSeeder.php
```

### **✅ CORRECT WAY:**
```bash
# BENAR - ini class name tanpa .php:
php artisan db:seed --class=OrganizationalStructureSeeder

# Atau gunakan full namespace:
php artisan db:seed --class=Database\\Seeders\\OrganizationalStructureSeeder

# Atau run semua seeder:
php artisan db:seed --force
```

### **LIST AVAILABLE SEEDERS:**
```bash
# Cek seeder apa saja yang tersedia:
ls -la database/seeders/

# List semua class dalam DatabaseSeeder:
php artisan tinker
>>> $seeder = new Database\Seeders\DatabaseSeeder();
>>> echo "Available seeders in DatabaseSeeder";
>>> exit
```

---

## ✅ **VERIFY SUCCESS:**

```bash
# Check users table:
php artisan tinker
>>> App\Models\User::count();
>>> App\Models\User::all(['name', 'email', 'role']);
>>> exit

# Test API endpoints:
curl https://api.lamdaku.com/api/v1/health
```

---

## 🎯 **STEP BY STEP FIX:**

```bash
# 1. Navigate ke Laravel folder di Hostinger:
cd /home/u329849080/domains/lamdaku.com/public_html/api/

# 2. Cek seeder files yang ada:
ls -la database/seeders/

# 3a. Option: Fresh migration (hapus semua data):
php artisan migrate:fresh --force --seed

# 3b. Option: Fix duplicate manually:
php artisan tinker
>>> App\Models\User::where('email', 'admin@lamdaku.com')->delete();
>>> exit

# 4. Run seeder dengan class name yang benar:
php artisan db:seed --class=UserSeeder --force
php artisan db:seed --class=OrganizationalStructureSeeder --force

# 5. Atau run semua seeder sekaligus:
php artisan db:seed --force

# 6. Test hasil:
php artisan tinker
>>> App\Models\User::count();
>>> exit
```

**Gunakan class name (tanpa .php) bukan file path untuk seeder!** 🎯
