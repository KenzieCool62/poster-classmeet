const canvas = document.getElementById('frame');
const ctx = canvas.getContext('2d');

// 1. Set the physical drawing buffer size to A3


// 2. Scale the context so everything drawn is automatically upscaled


// 3. Now draw using your normal A6 coordinates. 
// E.g., This 100x100 box will automatically render as 400x400 on the A3 canvas.

let ch = canvas.height
let cw = canvas.width

function text(text, color, x, y, size, font) {
    ctx.font = `${size}px ${font}`
    ctx.fillStyle = color;
    ctx.fillText(text, x, y)
}

function image(image, x, y, w, h) {
      const cimage = new Image();
      cimage.crossOrigin = "anonymous"; // Mandatory line for the download to work!
      cimage.src = image;
    
      cimage.onload = function() {
            ctx.drawImage(cimage, x, y, w, h);
      };
}

function rect(color, x, y, w, h) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h); 
}

image("cover.jpg", 0, 0, cw, ch)
function main() {

    
    // rect("burlywood", 30, 50, 95, 95)
    
    text("Masa kini?", "#ffffff", 50, 130, 90, "Garamond")
    text("Baca Qur'an?", "#ffffff", 50, 205, 75, "Garamond") 
    text("Generasi Qur'ani, Generasi Masa Kini", "white", 55, 250, 25, "Garamond")


    text("Walaupun sudah lama sekali", "white", 55, 410, 20, "Garmaond")
    text("sejak ayat pertama Al-Qur'an diturunkan,", "white", 55, 430, 20, "Garmaond")
    text("Ayat2 Al-Qur'an masih relevan,", "white", 55, 450, 20, "Garmaond")
    text("Sampai sekarang.", "white", 55, 470, 20, "Garmaond")

    rect("burlywood", cw - 210, ch / 2 - 80, 210, 160)
    image("hira.jpg", cw - 200, ch / 2 - 75, 200, 150)

    rect("burlywood", 55, 370, 340, 5)
    rect("burlywood", 55, 500, 340, 5)


    
    text(`"Dan Kami turunkan kepadamu Al-Kitab (Al-Qur'an) untuk menjelaskan"  `, "white", 55, 740, 15, "Garamond")
    text(`segala sesuatu dan petunjuk serta rahmat dan kabar gembira  `, "white", 55, 760, 15, "Garamond")
    text(`bagi orang-orang yang berserah diri. `, "white", 55, 780, 15, "Garamond")
    text(`(QS An-Nahl: 89)  `, "white", 55, 805, 15, "Garamond")

    text("M.Kenzie 8A", "white", cw - 100, ch - 2, 15, "Garamond")
}

setTimeout(function() {
    main()  
}, 1000)





// Function to handle the image file download
function downloadCanvas(format) {
    // Create a temporary link element
    const link = document.createElement('a');
    
    // Set the file name
    link.download = `poster-qurani.${format}`;
    
    // Convert canvas data to URL string based on chosen format
    // For PNG use 'image/png', for WebP use 'image/webp'
    link.href = canvas.toDataURL(`image/${format}`, 1.0);
    
    // Trigger the click event to download the file
    link.click();
}

// const scaleRatio = 4; // 4960 / 1240
// canvas.width = 4960;
// canvas.height = 7016;

// ctx.scale(scaleRatio, scaleRatio);

// segala sesuatu dan petunjuk serta rahmat dan kabar gembira
// bagi orang-orang yang berserah diri." (QS An-Nahl: 89)

