"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var fs = require("fs-extra");
var path_1 = require("path");
try {
    console.log('Starting asset generation...');
    console.log('CWD:', process.cwd());
    var ASSETS_DIR = (0, path_1.resolve)(process.cwd(), 'public/assets');
    var ICONS_DIR = (0, path_1.resolve)(ASSETS_DIR, 'icons');
    var TILES_DIR = (0, path_1.resolve)(ASSETS_DIR, 'tiles');
    // Ensure directories exist
    console.log('Ensuring directories exist...');
    fs.ensureDirSync(ASSETS_DIR);
    fs.ensureDirSync(ICONS_DIR);
    fs.ensureDirSync(TILES_DIR);
    console.log('Directories ensured.');
    // --- TILE GENERATION ---
    var TILE_SIZE_1 = 64;
    var createTile = function (color, filePath) {
        var svg = "\n<svg width=\"".concat(TILE_SIZE_1, "\" height=\"").concat(TILE_SIZE_1, "\" viewBox=\"0 0 ").concat(TILE_SIZE_1, " ").concat(TILE_SIZE_1, "\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <linearGradient id=\"grad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n      <stop offset=\"0%\" style=\"stop-color:").concat(color, ";stop-opacity:0.8\" />\n      <stop offset=\"100%\" style=\"stop-color:").concat(color, ";stop-opacity:1\" />\n    </linearGradient>\n  </defs>\n  <rect x=\"0\" y=\"0\" width=\"").concat(TILE_SIZE_1, "\" height=\"").concat(TILE_SIZE_1, "\" fill=\"url(#grad)\" />\n  <rect x=\"4\" y=\"4\" width=\"").concat(TILE_SIZE_1 - 8, "\" height=\"").concat(TILE_SIZE_1 - 8, "\" fill=\"").concat(color, "\" stroke=\"#fff\" stroke-width=\"2\" stroke-opacity=\"0.2\" />\n</svg>\n    ").trim();
        fs.writeFileSync(filePath, svg);
        console.log("Created tile at: ".concat(filePath));
    };
    console.log('Creating tiles...');
    createTile('#3498db', (0, path_1.resolve)(TILES_DIR, 'tile_blue.svg'));
    createTile('#2ecc71', (0, path_1.resolve)(TILES_DIR, 'tile_green.svg'));
    createTile('#e74c3c', (0, path_1.resolve)(TILES_DIR, 'tile_red.svg'));
    createTile('#f1c40f', (0, path_1.resolve)(TILES_DIR, 'tile_yellow.svg'));
    createTile('#9b59b6', (0, path_1.resolve)(TILES_DIR, 'tile_purple.svg'));
    createTile('#e67e22', (0, path_1.resolve)(TILES_DIR, 'tile_orange.svg'));
    createTile('#1abc9c', (0, path_1.resolve)(TILES_DIR, 'tile_turquoise.svg'));
    console.log('Tiles created.');
    // --- ICON GENERATION ---
    var ICON_SIZE_1 = 48;
    var createIcon = function (iconSvg, filePath) {
        var svg = "\n<svg width=\"".concat(ICON_SIZE_1, "\" height=\"").concat(ICON_SIZE_1, "\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"white\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    ").concat(iconSvg, "\n</svg>\n    ").trim();
        fs.writeFileSync(filePath, svg);
        console.log("Created icon at: ".concat(filePath));
    };
    console.log('Creating icons...');
    // Play Icon
    createIcon('<polygon points="5 3 19 12 5 21 5 3"></polygon>', (0, path_1.resolve)(ICONS_DIR, 'play.svg'));
    // Settings Icon
    createIcon('<circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V15z"></path>', (0, path_1.resolve)(ICONS_DIR, 'settings.svg'));
    // Mute Icon
    createIcon('<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line>', (0, path_1.resolve)(ICONS_DIR, 'mute.svg'));
    // Unmute Icon
    createIcon('<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>', (0, path_1.resolve)(ICONS_DIR, 'unmute.svg'));
    console.log('Icons created.');
    console.log('Asset generation complete.');
}
catch (error) {
    console.error('Asset generation failed:', error);
    process.exit(1);
}
