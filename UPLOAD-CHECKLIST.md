# 📋 HOSTINGER UPLOAD CHECKLIST

## Backend (api.lamdaku.com)
### Upload to: api.lamdaku.com/public_html/
```
□ All Laravel files and folders
□ .env file (with database credentials)
□ .htaccess (root level)
□ public/.htaccess
□ composer.json & composer.lock
□ app/, config/, database/, routes/, etc.
```

### After Upload Commands:
```bash
composer install --no-dev --optimize-autoloader
php artisan key:generate --force
php artisan config:cache
php artisan migrate --force
php artisan db:seed --force
chmod -R 755 storage/
chmod -R 755 bootstrap/cache/
```

## Frontend (lamdaku.com)
### Upload to: lamdaku.com/public_html/
```
□ index.html
□ manifest.json
□ favicon.ico
□ robots.txt
□ .htaccess
□ static/ folder (CSS & JS)
□ All build assets
```

## 🔗 Testing URLs
- Frontend: https://lamdaku.com
- Backend API: https://api.lamdaku.com/api/v1/health
- Admin Panel: https://api.lamdaku.com/admin

## 📧 Database Configuration Needed:
Update .env with your Hostinger database credentials:
```
DB_DATABASE=your_database_name
DB_USERNAME=your_db_user
DB_PASSWORD=your_db_password
```
