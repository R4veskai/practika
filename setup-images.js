const fs = require('fs');
const path = require('path');

const directories = [
    'public/images',
    'public/product_img',
    'public/category_img'
];

console.log('Создаем структуру папок...');
directories.forEach(dir => {
    const fullPath = path.join(__dirname, dir);
    if (!fs.existsSync(fullPath)) {
        fs.mkdirSync(fullPath, { recursive: true });
        console.log(`${dir}`);
    } else {
        console.log(`${dir} (уже существует)`);
    }
});

const imagesPath = path.join(__dirname, 'public/images');
if (fs.existsSync(imagesPath)) {
    const files = fs.readdirSync(imagesPath);
    if (files.length > 0) {
        console.log(`Найдено ${files.length} файлов`);
    }
}

console.log('Готово!');