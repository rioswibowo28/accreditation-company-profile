# LAMDAKU FRONTEND DEPLOYMENT GUIDE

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
