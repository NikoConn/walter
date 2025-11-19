// Variables globales
const canvas = document.getElementById('memeCanvas');
const ctx = canvas.getContext('2d');
const topTextInput = document.getElementById('topText');
const bottomTextInput = document.getElementById('bottomText');
let image = new Image();

// Cargar la imagen walter.png
image.src = 'walter.png';
image.onload = function() {
    // Ajustar el tamaño del canvas a la imagen
    canvas.width = image.width;
    canvas.height = image.height;
    // Dibujar la imagen inicial
    drawMeme();
};

// Función para dibujar el meme
function drawMeme() {
    // Limpiar el canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Dibujar la imagen de fondo
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    
    // Configurar el estilo del texto
    ctx.fillStyle = 'white';
    ctx.strokeStyle = 'black';
    ctx.lineWidth = canvas.width / 150; // Grosor del borde proporcional
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.font = 'bold ' + (canvas.width / 10) + 'px Impact, Arial Black, sans-serif';
    
    // Obtener los textos
    const topText = topTextInput.value.toUpperCase();
    const bottomText = bottomTextInput.value.toUpperCase();
    
    // Dibujar texto superior
    if (topText) {
        const topY = canvas.height * 0.05;
        
        // Ajustar el tamaño de fuente si el texto es muy largo
        const maxWidth = canvas.width * 0.9;
        let fontSize = canvas.width / 10;
        ctx.font = 'bold ' + fontSize + 'px Impact, Arial Black, sans-serif';
        
        while (ctx.measureText(topText).width > maxWidth && fontSize > 20) {
            fontSize -= 2;
            ctx.font = 'bold ' + fontSize + 'px Impact, Arial Black, sans-serif';
        }
        
        // Dibujar el texto con borde
        ctx.strokeText(topText, canvas.width / 2, topY);
        ctx.fillText(topText, canvas.width / 2, topY);
    }
    
    // Dibujar texto inferior
    if (bottomText) {
        ctx.textBaseline = 'bottom';
        const bottomY = canvas.height * 0.95;
        
        // Ajustar el tamaño de fuente si el texto es muy largo
        const maxWidth = canvas.width * 0.9;
        let fontSize = canvas.width / 10;
        ctx.font = 'bold ' + fontSize + 'px Impact, Arial Black, sans-serif';
        
        while (ctx.measureText(bottomText).width > maxWidth && fontSize > 20) {
            fontSize -= 2;
            ctx.font = 'bold ' + fontSize + 'px Impact, Arial Black, sans-serif';
        }
        
        // Dibujar el texto con borde
        ctx.strokeText(bottomText, canvas.width / 2, bottomY);
        ctx.fillText(bottomText, canvas.width / 2, bottomY);
    }
}

// Función para generar el meme
function generateMeme() {
    drawMeme();
}

// Función para descargar el meme
function downloadMeme() {
    // Crear un enlace temporal para descargar
    const link = document.createElement('a');
    link.download = 'walter-meme.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
}

// Función para limpiar el meme
function clearMeme() {
    topTextInput.value = '';
    bottomTextInput.value = '';
    drawMeme();
}

// Actualizar el meme en tiempo real mientras se escribe
topTextInput.addEventListener('input', drawMeme);
bottomTextInput.addEventListener('input', drawMeme);

// También permitir generar con Enter
topTextInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        bottomTextInput.focus();
    }
});

bottomTextInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        generateMeme();
    }
});
