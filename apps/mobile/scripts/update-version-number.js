#!/usr/bin/env node

const fs = require('fs');
const { execSync } = require('child_process');

/**
 * Updates app.json version numbers based on git commit count
 * Android: versionCode = commit count
 * iOS: buildNumber = commit count
 *
 * Using git commit count ensures:
 * - Unique, always-incrementing version numbers
 * - Version tracking tied to actual code changes
 * - Automated version management without manual updates
 */
function updateVersionNumber() {
    try {
        const appJsonPath = './app.json';
        const app = JSON.parse(fs.readFileSync(appJsonPath, 'utf8'));

        const commitCount = execSync('git rev-list --count HEAD', { encoding: 'utf8' }).trim();
        const versionCode = parseInt(commitCount, 10);

        if (app.expo.android) {
            app.expo.android.versionCode = versionCode;
        }
        if (app.expo.ios) {
            app.expo.ios.buildNumber = commitCount;
        }

        fs.writeFileSync(appJsonPath, JSON.stringify(app, null, 2));

        console.log(`✅ Updated versionCode to ${versionCode} and buildNumber to ${commitCount}`);
    } catch (error) {
        console.error('❌ Failed to update version:', error.message);
        process.exit(1);
    }
}

updateVersionNumber();
