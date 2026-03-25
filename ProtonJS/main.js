const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

// --- CONSTANTS ---
const IS_PKG = process.pkg ? true : false;
const SNAPSHOT_DIR = __dirname;
const WORKING_DIR = IS_PKG ? path.dirname(process.execPath) : __dirname;

async function bootstrap() {
    try {
        // 1. Load Configuration
        const configPath = path.join(SNAPSHOT_DIR, 'package.json');
        if (!fs.existsSync(configPath)) throw new Error("Configuration file (package.json) not found.");
        
        const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
        const settings = config.proton_settings || {};
        const appName = config.name || "ProtonApp";

        console.log(`\n[Proton.js] Starting ${appName}...`);
        console.log(`[Status] Mode: ${IS_PKG ? 'Standalone EXE' : 'Development'}`);
        console.log(`[Engine] Performance: ${settings.performance_mode || 'Ultra'}`);

        // 2. Extract Assets (Fix for 'File Not Found')
        const assets = config.pkg?.assets || ["index.html", "package.json"];
        assets.forEach(asset => {
            const src = path.join(SNAPSHOT_DIR, asset);
            const dest = path.join(WORKING_DIR, asset);
            if (fs.existsSync(src) && !fs.lstatSync(src).isDirectory()) {
                fs.writeFileSync(dest, fs.readFileSync(src));
            }
        });

        // 3. Build Command Flags
        const entryPoint = config.main_html || "index.html";
        const finalUrl = `file:///${path.join(WORKING_DIR, entryPoint)}`.replace(/\\/g, '/');
        
        let flags = `--app="${finalUrl}" --no-sandbox --disable-gpu --disable-http-cache`;
        if (settings.no_ads) flags += " --disable-notifications --disable-popup-blocking";
        if (settings.max_ram_usage === "25.2MB") flags += " --disk-cache-size=1 --media-cache-size=1";

        // 4. Fire the Engine
        exec(`start msedge ${flags}`, (err) => {
            if (err) {
                console.error(`\n[ERROR] Failed to launch Proton Engine: ${err.message}`);
                process.exit(1);
            }
            console.log(`\n[SUCCESS] ${appName} is now running.`);
            if (!IS_PKG) console.log(`[Tip] Press Ctrl+C to stop the development server.`);
        });

    } catch (error) {
        console.error(`\n[CRITICAL] Proton.js failed to initialize:`);
        console.error(`> ${error.message}`);
        process.exit(1);
    }
}

bootstrap();