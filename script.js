/**
 * CS 111 Project 4 - Barbie Movie Selector
 */

// 1. DATA: JSON Array of Barbie Movie Objects //
const barbieMovies = [
    {
        title: "The Princess and the Pauper",
        mood: "Happy",
        genre: "Musical",
        runtime: "90-120",
        image: "images/pauper.jpg",
        description: "A musical tale of two identical girls who swap lives to find freedom and true love."
    },
    {
        title: "Barbie in the Nutcracker",
        mood: "Magical",
        genre: "Fantasy",
        runtime: "90-120",
        image: "images/nutcracker.jpg",
        description: "Clara embarks on a magical journey to save the Sugarplum Kingdom."
    },
    {
        title: "Barbie: Fairytopia",
        mood: "Nostalgic",
        genre: "Fantasy",
        runtime: "under90",
        image: "images/fairytopia.jpg",
        description: "Elina, a wingless fairy, proves her bravery to save Fairytopia."
    },
    {
        title: "Barbie and the Diamond Castle",
        mood: "Happy",
        genre: "Musical",
        runtime: "90-120",
        image: "images/diamondcastle.jpg",
        description: "Best friends Liana and Alexa use the power of music to overcome challenges together."
    },
    {
        title: "Barbie in A Mermaid Tale",
        mood: "Adventurous",
        genre: "Adventure",
        runtime: "under90",
        image: "images/mermaid.jpg",
        description: "Surfer Merliah discovers she is the secret mermaid princess of Oceania."
    },
    {
        title: "Barbie of Swan Lake",
        mood: "Adventurous",
        genre: "Adventure",
        runtime: "90-120",
        image: "images/swanlake.jpg",
        description: "Odette is turned into a swan and must use love to save the forest."
    }
];

// 2. DOM ELEMENT SELECTION
const moodSelect = document.getElementById('mood-select');
const genreSelect = document.getElementById('genre-select');
const userNoteInput = document.getElementById('user-note');
const findBtn = document.getElementById('find-btn');
const resetBtn = document.getElementById('reset-btn');

const movieTitle = document.getElementById('movie-title');
const movieDesc = document.getElementById('movie-desc');
const movieImg = document.getElementById('movie-img');
const noteDisplay = document.getElementById('note-display');

// 3. FUNCTION WITH A RETURN VALUE 
function findMatchingMovie(selectedMood, selectedGenre, selectedRuntime) {
    // Advanced array filtering based on criteria
    const matches = barbieMovies.filter(movie => {
        return movie.mood === selectedMood || movie.genre === selectedGenre || movie.runtime === selectedRuntime;
    });

    // Return a random matching movie object, or default fallback
    if (matches.length > 0) {
        const randomIndex = Math.floor(Math.random() * matches.length);
        return matches[randomIndex];
    } else {
        return barbieMovies; // Default fallback movie
    }
}

// 4. FUNCTION WITHOUT A RETURN VALUE (DOM Manipulation)
function displayMovieResult(movie) {
    // DOM Modification
    movieTitle.textContent = movie.title;
    movieDesc.textContent = movie.description;
    movieImg.src = movie.image;
    movieImg.alt = movie.title;

    // Display custom user note if provided
    const userNoteText = userNoteInput.value.trim();
    if (userNoteText !== "") {
        noteDisplay.textContent = `Note: "${userNoteText}"`;
    } else {
        noteDisplay.textContent = "";
    }
}

// 5. FUNCTION WITHOUT A RETURN VALUE (Form Reset)
function resetForm() {
    moodSelect.value = "Happy";
    genreSelect.value = "Musical";
    userNoteInput.value = "";
    
    // Reset radio button to default
    document.querySelector('input[name="runtime"][value="under90"]').checked = true;

    // Reset DOM output display
    movieTitle.textContent = "(Example): The Princess and the Pauper";
    movieDesc.textContent = "Select your preferences and click \"Find movie!\" to generate a recommendation.";
    movieImg.src = "[suspicious link removed]";
    noteDisplay.textContent = "";
}

// 6. INTERACTIVITY & EVENT LISTENERS
findBtn.addEventListener('click', () => {
    // Get current radio selection
    const selectedRuntime = document.querySelector('input[name="runtime"]:checked').value;
    
    // Call function WITH return value
    const matchedMovie = findMatchingMovie(moodSelect.value, genreSelect.value, selectedRuntime);
    
    // Call function WITHOUT return value
    displayMovieResult(matchedMovie);
});

resetBtn.addEventListener('click', resetForm);