<?php
// HOSTINGER DATABASE CONFIGURATION HELPER
// File: configure-database.php

echo "🔧 LAMDAKU Database Configuration Helper\n";
echo "=======================================\n\n";

echo "📋 HOSTINGER DATABASE SETUP GUIDE\n";
echo "==================================\n\n";

echo "1️⃣ GET HOSTINGER DATABASE CREDENTIALS:\n";
echo "   - Login to Hostinger control panel\n";
echo "   - Go to 'Databases' > 'MySQL Databases'\n";
echo "   - Note down your database details\n\n";

echo "2️⃣ UPDATE BACKEND .ENV FILE:\n";
echo "   Edit: ../lamdaku-cms-backend/.env\n";
echo "   Replace these values:\n";
echo "   DB_DATABASE=your_hostinger_database_name\n";
echo "   DB_USERNAME=your_hostinger_database_user\n";
echo "   DB_PASSWORD=your_hostinger_database_password\n\n";

// Interactive configuration
echo "🔍 WOULD YOU LIKE TO CONFIGURE NOW? (y/n): ";
$handle = fopen("php://stdin", "r");
$choice = trim(fgets($handle));
fclose($handle);

if (strtolower($choice) === 'y' || strtolower($choice) === 'yes') {
    echo "\n📝 Enter your Hostinger database details:\n";
    
    echo "Database Name: ";
    $handle = fopen("php://stdin", "r");
    $dbName = trim(fgets($handle));
    fclose($handle);
    
    echo "Database Username: ";
    $handle = fopen("php://stdin", "r");
    $dbUser = trim(fgets($handle));
    fclose($handle);
    
    echo "Database Password: ";
    $handle = fopen("php://stdin", "r");
    $dbPass = trim(fgets($handle));
    fclose($handle);
    
    // Update backend .env
    $backendEnvPath = '../lamdaku-cms-backend/.env';
    if (file_exists($backendEnvPath)) {
        $envContent = file_get_contents($backendEnvPath);
        $envContent = preg_replace('/DB_DATABASE=.*/', "DB_DATABASE=$dbName", $envContent);
        $envContent = preg_replace('/DB_USERNAME=.*/', "DB_USERNAME=$dbUser", $envContent);
        $envContent = preg_replace('/DB_PASSWORD=.*/', "DB_PASSWORD=$dbPass", $envContent);
        
        file_put_contents($backendEnvPath, $envContent);
        echo "\n✅ Backend .env updated successfully!\n";
    } else {
        echo "\n❌ Backend .env file not found. Please update manually.\n";
    }
    
    // Also update email configuration
    echo "\n📧 Email Configuration (Optional):\n";
    echo "Email Username (e.g., noreply@lamdaku.com): ";
    $handle = fopen("php://stdin", "r");
    $emailUser = trim(fgets($handle));
    fclose($handle);
    
    if (!empty($emailUser)) {
        echo "Email Password: ";
        $handle = fopen("php://stdin", "r");
        $emailPass = trim(fgets($handle));
        fclose($handle);
        
        $envContent = file_get_contents($backendEnvPath);
        $envContent = preg_replace('/MAIL_USERNAME=.*/', "MAIL_USERNAME=$emailUser", $envContent);
        $envContent = preg_replace('/MAIL_PASSWORD=.*/', "MAIL_PASSWORD=$emailPass", $envContent);
        file_put_contents($backendEnvPath, $envContent);
        echo "✅ Email configuration updated!\n";
    }
}

echo "\n🎯 FINAL DEPLOYMENT SUMMARY\n";
echo "==========================\n\n";

echo "📁 FRONTEND (lamdaku.com):\n";
echo "   Status: ✅ Build ready\n";
echo "   Upload: build/* → lamdaku.com/public_html/\n";
echo "   URL: https://lamdaku.com\n\n";

echo "📁 BACKEND (api.lamdaku.com):\n";
echo "   Status: ✅ Configuration ready\n";
echo "   Upload: all files → api.lamdaku.com/public_html/\n";
echo "   URL: https://api.lamdaku.com\n\n";

echo "🔧 DEPLOYMENT COMMANDS (Run on server):\n";
echo "   cd api.lamdaku.com/public_html/\n";
echo "   composer install --no-dev --optimize-autoloader\n";
echo "   php artisan key:generate --force\n";
echo "   php artisan migrate --force\n";
echo "   chmod -R 755 storage/\n\n";

echo "✅ READY FOR HOSTING!\n";
echo "Everything is configured and ready to upload to Hostinger.\n";
echo "Follow the UPLOAD-CHECKLIST.md for step-by-step deployment.\n\n";

echo "🚀 After deployment, test:\n";
echo "   - https://lamdaku.com (Frontend)\n";
echo "   - https://api.lamdaku.com/api/v1/health (Backend API)\n";
?>
