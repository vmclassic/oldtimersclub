const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const imgInputDir = path.join(__dirname, 'assets', 'img');
const imgOutputDir = path.join(__dirname, 'assets', 'img-webp');
const heroInputDir = path.join(__dirname, 'assets', 'hero');
const heroOutputDir = path.join(__dirname, 'assets', 'img-webp', 'hero');

function convertImagesInDir(srcDir, destDir) {
  if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });
  fs.readdirSync(srcDir).forEach(file => {
    const srcPath = path.join(srcDir, file);
    const destPath = path.join(destDir, path.parse(file).name + '.webp');
    if (fs.statSync(srcPath).isDirectory()) {
      convertImagesInDir(srcPath, path.join(destDir, file));
    } else {
      const ext = path.extname(file).toLowerCase();
      if ([".jpg", ".jpeg", ".png"].includes(ext)) {
        sharp(srcPath)
          .toFormat('webp')
          .toFile(destPath)
          .then(() => console.log(`Converted: ${srcPath}`))
          .catch(err => console.error(`Error converting ${srcPath}:`, err));
      }
    }
  });
}

convertImagesInDir(imgInputDir, imgOutputDir);
convertImagesInDir(heroInputDir, heroOutputDir);
