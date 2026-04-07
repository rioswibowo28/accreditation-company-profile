<?php
// HOSTINGER FRONTEND DEPLOYMENT SCRIPT
// File: deploy-frontend-hostinger.php

echo "🚀 LAMDAKU Frontend Deployment Script\n";
echo "=====================================\n\n";

// 1. Create production .env file
echo "📝 Creating production .env file...\n";
$envContent = 'REACT_APP_API_URL=https://api.lamdaku.com/api/v1
REACT_APP_ENVIRONMENT=production
REACT_APP_COMPANY_NAME=LAMDAKU
REACT_APP_COMPANY_EMAIL=info@lamdaku.com
REACT_APP_COMPANY_PHONE=+62-xxx-xxxx-xxxx
REACT_APP_COMPANY_ADDRESS="Your Company Address"
GENERATE_SOURCEMAP=false
';
file_put_contents('.env.production', $envContent);
echo "✅ Production .env created\n\n";

// 2. Create .htaccess for SPA routing
echo "📝 Creating .htaccess for SPA routing...\n";
$htaccessContent = '<IfModule mod_rewrite.c>
    RewriteEngine On

    # Force HTTPS
    RewriteCond %{HTTPS} off
    RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

    # Handle React Router
    RewriteBase /
    RewriteRule ^index\.html$ - [L]
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteRule . /index.html [L]

    # Security headers
    Header always set X-Content-Type-Options nosniff
    Header always set X-Frame-Options DENY
    Header always set X-XSS-Protection "1; mode=block"

    # Cache static assets
    <filesMatch "\.(css|js|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$">
        ExpiresActive On
        ExpiresDefault "access plus 1 month"
        Header append Cache-Control "public"
    </filesMatch>

    # Gzip compression
    <IfModule mod_deflate.c>
        AddOutputFilterByType DEFLATE text/plain
        AddOutputFilterByType DEFLATE text/html
        AddOutputFilterByType DEFLATE text/xml
        AddOutputFilterByType DEFLATE text/css
        AddOutputFilterByType DEFLATE application/xml
        AddOutputFilterByType DEFLATE application/xhtml+xml
        AddOutputFilterByType DEFLATE application/rss+xml
        AddOutputFilterByType DEFLATE application/javascript
        AddOutputFilterByType DEFLATE application/x-javascript
    </IfModule>
</IfModule>

# Security rules
<Files ~ "^\.">
    Order allow,deny
    Deny from all
</Files>

<Files "*.md">
    Order allow,deny
    Deny from all
</Files>

<Files "package*.json">
    Order allow,deny
    Deny from all
</Files>
';
file_put_contents('build/.htaccess', $htaccessContent);
echo "✅ .htaccess created in build folder\n\n";

// 3. Create deployment guide
echo "📝 Creating deployment guide...\n";
$deployGuide = "# LAMDAKU FRONTEND DEPLOYMENT GUIDE

## 📋 Prerequisites
- Build folder ready (run 'npm run build' first)
- Hostinger account with lamdaku.com domain
- FTP/File Manager access

## 🚀 Deployment Steps

### 1. Upload Files
Upload ALL contents of 'build' folder to:
```
lamdaku.com/public_html/
```

### 2. File Structure After Upload:
```
public_html/
├── static/
│   ├── css/
│   └── js/
├── index.html
├── manifest.json
├── favicon.ico
├── robots.txt
└── .htaccess
```

### 3. Verify Domain Settings
- Domain: lamdaku.com
- Document Root: public_html
- SSL: Enabled (Force HTTPS)

### 4. Test URLs
- Website: https://lamdaku.com
- Contact Page: https://lamdaku.com/contact
- About Page: https://lamdaku.com/about

## 🔧 Troubleshooting

### React Router Not Working:
- Ensure .htaccess is uploaded
- Check mod_rewrite is enabled

### API Calls Failing:
- Verify backend at https://api.lamdaku.com
- Check CORS configuration

### Assets Not Loading:
- Check file permissions (644 for files, 755 for folders)
- Verify all files uploaded correctly

## 📞 Support
If deployment fails, check:
1. File permissions
2. .htaccess syntax
3. Domain DNS settings
4. SSL certificate status
";
file_put_contents('DEPLOYMENT-GUIDE.md', $deployGuide);
echo "✅ Deployment guide created\n\n";

// 4. Create upload checklist
echo "📝 Creating upload checklist...\n";
$checklist = "# 📋 HOSTINGER UPLOAD CHECKLIST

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
";
file_put_contents('UPLOAD-CHECKLIST.md', $checklist);
echo "✅ Upload checklist created\n\n";

echo "🎉 DEPLOYMENT PREPARATION COMPLETED!\n";
echo "=====================================\n\n";
echo "📁 Files Ready:\n";
echo "- build/ folder (production build)\n";
echo "- .env.production\n";
echo "- build/.htaccess\n";
echo "- DEPLOYMENT-GUIDE.md\n";
echo "- UPLOAD-CHECKLIST.md\n\n";

echo "🚀 NEXT STEPS:\n";
echo "1. Upload build/* to lamdaku.com/public_html/\n";
echo "2. Configure backend database credentials\n";
echo "3. Upload backend to api.lamdaku.com/public_html/\n";
echo "4. Run backend deployment commands\n";
echo "5. Test both frontend and backend\n\n";

echo "✨ Your LAMDAKU website will be live at https://lamdaku.com\n";
?>
