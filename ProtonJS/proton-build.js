const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log("\n-----------------------------------------");
console.log("🚀 PROTON.JS COMPILER - PROFESSIONAL EDITION");
console.log("-----------------------------------------");

try {
    const config = JSON.parse(fs.readFileSync('./package.json', 'utf8'));
    const appName = config.name || "ProtonApp";
    const iconFile = "proton.ico";

    if (!fs.existsSync('./output')) fs.mkdirSync('./output');

    console.log(`[Build] Target: ${appName}.exe`);
    
    // Check for Icon
    let iconCmd = "";
    if (fs.existsSync(iconFile)) {
        console.log(`[Build] Icon detected: ${iconFile} (Injecting into binary)`);
        iconCmd = `--icon ${iconFile}`;
    } else {
        console.log(`[Notice] No .ico file found. Using default system icon.`);
    }

    console.log(`[Build] Compiling high-performance Node.js binary...`);
    
    // The Ultimate Build Command
    execSync(`npx pkg . --targets node18-win-x64 --output ./output/${appName}.exe ${iconCmd}`, { stdio: 'inherit' });

    console.log("\n-----------------------------------------");
    console.log(`✅ COMPILATION SUCCESSFUL`);
    console.log(`📦 Output: ./output/${appName}.exe`);
    console.log(`💡 Your app is now ready for distribution.`);
    console.log("-----------------------------------------");

} catch (err) {
    console.error(`\n❌ COMPILATION FAILED: ${err.message}`);
}