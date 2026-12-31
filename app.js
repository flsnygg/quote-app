let allQuotes = [];
let currentQuote = null;
const favoriteQuotes = new Set();


const quoteTextEl = document.querySelector('#quote-text');
const quoteAuthorEl = document.querySelector('#quote-author');
const quoteCategoryEl = document.querySelector('#quote-category');
const newQuoteBtn = document.querySelector('#new-quote-btn');
const favBtn = document.querySelector('#fav-btn');
const quoteCard = document.querySelector('.quote-card');
const themeBtn = document.querySelector('#theme-btn');

async function loadQuotes() {
    try {
        const response = await fetch('quotes.json');

        if (!response.ok) {
            throw new Error("Kunde inte hämta quotes.json");
        }
        allQuotes = await response.json();
        displayRandomQuote();

    } catch (error) {
        console.error("Kunde inte ladda quotes.json:", error);
    }
}

function getRandomQuote() {
    if (allQuotes.length === 0) return null;

    const randomIndex = Math.floor(Math.random() * allQuotes.length);
    return allQuotes[randomIndex];
}

function displayRandomQuote() {
    currentQuote = getRandomQuote();

    if (currentQuote === null) return;

    if (quoteTextEl) quoteTextEl.textContent = `"${currentQuote.quote}"`;
    if (quoteAuthorEl) quoteAuthorEl.textContent = `- ${currentQuote.author}`;
    if (quoteCategoryEl) quoteCategoryEl.textContent = currentQuote.category;

    updateFavoriteStatus();
}

function toggleFavorite() {
    if (!favBtn || !quoteCard || currentQuote === null) return;

    const quoteId = currentQuote.id;

    if (favoriteQuotes.has(quoteId)) {
        favoriteQuotes.delete(quoteId);
    } else {
        favoriteQuotes.add(quoteId);
    }

    updateFavoriteStatus();
}

function updateFavoriteStatus() {
    if (!favBtn || !quoteCard || currentQuote === null) return;

    const isFavorite = favoriteQuotes.has(currentQuote.id);

    quoteCard.classList.toggle('is-favorite', isFavorite);

    if (isFavorite) {
        favBtn.textContent = '❤️ Favoritmarkerad';
    } else {
        favBtn.textContent = '🤍 Markera som favorit';
    }

    favBtn.setAttribute('aria-pressed', String(isFavorite));
}

function toggleTheme() {
    if (!themeBtn) return;

    const isDarkMode = document.body.classList.toggle('dark-mode');

    if (isDarkMode) {
        themeBtn.textContent = '☀️ Ljust läge';
    } else {
        themeBtn.textContent = '🌙 Mörkt läge';
    }
}

async function initializeApp() {
    await loadQuotes();

    if (newQuoteBtn) {
        newQuoteBtn.addEventListener('click', displayRandomQuote);
    }

    if (favBtn && quoteCard) {
        favBtn.addEventListener('click', toggleFavorite);
    }

    if (themeBtn) {
        themeBtn.addEventListener('click', toggleTheme);
    }
}

document.addEventListener('DOMContentLoaded', initializeApp);