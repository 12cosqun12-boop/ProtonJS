const fs = require('fs');
const { execSync } = require('child_process');

class ProtonWindow {
    constructor() {
        // package.json oku
        const config = JSON.parse(fs.readFileSync('./package.json', 'utf8'));
        this.settings = config.proton_settings;
        this.checkWebView2();
    }

    checkWebView2() {
        // WebView2 yüklü mü kontrol et, değilse sessizce yükleyiciyi tetikle
        try {
            console.log("Proton.js: Checking WebView2 Runtime...");
            // Burada registry kontrolü veya yükleyici tetikleme kodu olacak
        } catch (e) {
            if(this.settings.webview2_auto_install) {
                console.log("Proton.js: WebView2 missing. Installing...");
            }
        }
    }

    loadURL(file) {
        console.log(`Proton.js: Loading ${file} in ${this.settings.language}`);
        // Pencereyi başlatma komutu buraya gelecek
    }
}

module.exports = { ProtonWindow };