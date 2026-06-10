const canvas = document.getElementById('frame');
const ctx = canvas.getContext('2d');

// 1. Set physical buffer to A3 size (4960x7016 pixels for high quality 300 DPI)
const TARGET_WIDTH = 4960;
const TARGET_HEIGHT = 7016;

canvas.width = TARGET_WIDTH;
canvas.height = TARGET_HEIGHT;

// 2. Scale all drawn elements by 4 (since 4960 is roughly 4x larger than A6's width)
// This lets you keep drawing with your original A6-sized numbers!
const scaleRatio = 4;
ctx.scale(scaleRatio, scaleRatio);

// Get the new logical/scaled dimensions for positioning logic
let cw = canvas.width / scaleRatio;
let ch = canvas.height / scaleRatio;

function text(text, color, x, y, size, font) {
    ctx.font = `${size}px ${font}`;
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
}

function image(image, x, y, w, h) {
    const cimage = new Image();
    cimage.crossOrigin = "anonymous";
    cimage.src = image;
    cimage.onload = function() {
        ctx.drawImage(cimage, x, y, w, h);
    };
}

function rect(color, x, y, w, h) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
}

function main() {
    // image("quran1.png", cw - 366 + 10, ch - 302 - 40, 366, 302)
    // rect("burlywood", 30, 50, 95, 95)
    
    text("Masa kini?", "#ffffff", 50, 130, 90, "Garamond");
    text("Baca Qur'an?", "#ffffff", 50, 205, 75, "Garamond");
    text("Generasi Qur'ani, Generasi Masa Kini", "white", 55, 250, 25, "Garamond");
    
    text("Walaupun sudah lama sekali", "white", 55, 410, 20, "Garamond"); // Fixed typos here
    text("sejak ayat pertama Al-Qur'an diturunkan,", "white", 55, 430, 20, "Garamond");
    text("Ayat2 Al-Qur'an masih relevan,", "white", 55, 450, 20, "Garamond");
    text("Sampai sekarang.", "white", 55, 470, 20, "Garamond");
    
    rect("burlywood", cw - 210, ch / 2 - 80, 210, 160);
    image("https://cdn.oase.id/dynamic/2022/11/25/2690/lbMKdOJgFv.jpg?w=500", cw - 200, ch / 2 - 75, 200, 150);
    
    rect("burlywood", 55, 370, 340, 5);
    rect("burlywood", 55, 500, 340, 5);
    
    text(`"Dan Kami turunkan kepadamu Al-Kitab (Al-Qur'an) untuk menjelaskan"`, "white", 55, 740, 15, "Garamond");
    text(`segala sesuatu dan petunjuk serta rahmat dan kabar gembira`, "white", 55, 760, 15, "Garamond");
    text(`bagi orang-orang yang berserah diri.`, "white", 55, 780, 15, "Garamond");
    text(`(QS An-Nahl: 89)`, "white", 55, 805, 15, "Garamond");
    
    text("M.Kenzie 8A", "white", cw - 100, ch - 10, 15, "Garamond");
}

main();
