document.addEventListener('DOMContentLoaded', () => {
    const calmImage = document.getElementById('calm-image');
    const quoteText = document.getElementById('quote-text');
    const quoteAuthor = document.getElementById('quote-author');
    const newContentBtn = document.getElementById('new-content-btn');

    const quotes = [
        { "author": "Buda", "text": "La paz viene de adentro. No la busques afuera." },
        { "author": "Charles R. Swindoll", "text": "La vida es un 10% lo que te ocurre y un 90% cómo reaccionas a ello." },
        { "author": "Steve Jobs", "text": "El único modo de hacer un gran trabajo es amar lo que haces." },
        { "author": "Dalai Lama", "text": "La felicidad no es algo ya hecho. Viene de tus propias acciones." },
        { "author": "Anne Lamott", "text": "Casi todo volverá a funcionar si lo desconectas por unos minutos... incluyéndote a ti." },
        { "author": "Lao Tse", "text": "Un viaje de mil millas comienza con un solo paso." },
        { "author": "Ralph Waldo Emerson", "text": "No vayas donde el camino te lleve, ve donde no hay camino y deja un rastro." },
        { "author": "Oscar Wilde", "text": "Sé tú mismo; todos los demás ya están ocupados." },
        { "author": "Albert Einstein", "text": "La vida es como andar en bicicleta. Para mantener el equilibrio, debes seguir moviéndote." },
        { "author": "Mark Twain", "text": "Dentro de veinte años estarás más decepcionado por las cosas que no hiciste que por las que hiciste." }
    ];

    function getRandomElement(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    }

    function updateRandomContent() {
        // Cargar imagen aleatoria
        calmImage.src = `https://picsum.photos/1600/900?random=${Math.random()}`;

        // Cargar frase aleatoria
        const quote = getRandomElement(quotes);
        quoteText.textContent = `"${quote.text}"`;
        quoteAuthor.textContent = `- ${quote.author}`;
    }

    // Evento para el botón
    newContentBtn.addEventListener('click', updateRandomContent);

    // Carga inicial de contenido
    updateRandomContent();
});