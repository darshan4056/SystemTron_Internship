const movies = [
    {
        id: 1,
        title: "Movie One",
        image: "./images/movie1.jpg",
        genre: "Action",
        year: 2025,
        rating: "8.5",
        description: "An exciting action adventure filled with suspense.",
        categories: ["trending", "popular", "action"],
        type: "movie"
    },
    {
        id: 2,
        title: "Movie Two",
        image: "./images/movie2.jpg",
        genre: "Comedy",
        year: 2024,
        rating: "8.1",
        description: "A fun story with unforgettable characters.",
        categories: ["trending", "comedy"],
        type: "movie"
    },
    {
        id: 3,
        title: "Movie Three",
        image: "./images/movie3.jpg",
        genre: "Adventure",
        year: 2025,
        rating: "9.0",
        description: "A thrilling journey into a mysterious world.",
        categories: ["trending", "popular", "action"],
        type: "tv"
    },
    {
        id: 4,
        title: "Movie Four",
        image: "./images/movie4.jpg",
        genre: "Drama",
        year: 2023,
        rating: "7.9",
        description: "A powerful story about life and friendship.",
        categories: ["popular", "comedy"],
        type: "movie"
    },
    {
        id: 5,
        title: "Movie Five",
        image: "./images/movie5.jpg",
        genre: "Action",
        year: 2025,
        rating: "8.7",
        description: "An action-packed story with surprising twists.",
        categories: ["popular", "action"],
        type: "tv"
    }
];

// Load saved information
let myList = JSON.parse(localStorage.getItem("myNetflixList")) || [];
let continueWatching =
    JSON.parse(localStorage.getItem("myContinueWatching")) || [];

let currentMovieId = null;
let currentPage = "home";

// Save information
function saveData() {
    localStorage.setItem("myNetflixList", JSON.stringify(myList));
    localStorage.setItem(
        "myContinueWatching",
        JSON.stringify(continueWatching)
    );
}

// Create movie card
function createCard(movie) {
    const isSaved = myList.includes(movie.id);

    return `
        <div class="movie-card">
            <img
                src="${movie.image}"
                alt="${movie.title}"
                onclick="showDetails(${movie.id})"
            >

            <div class="movie-card-info">
                <h3>${movie.title}</h3>

                <p class="movie-meta">
                    ${movie.year} | ${movie.genre} | ⭐ ${movie.rating}
                </p>

                <div class="card-buttons">
                    <button onclick="playMovie('${movie.title.replace(/'/g, "\\'")}', ${movie.id})">
                        ▶ Play
                    </button>

                    <button onclick="toggleMyList(${movie.id})">
                        ${isSaved ? "✓ Added" : "+ My List"}
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Display movie cards
function displayRow(elementId, movieArray) {
    const element = document.getElementById(elementId);

    if (!movieArray.length) {
        element.innerHTML = '<p class="empty-message">No movies found.</p>';
        return;
    }

    element.innerHTML = movieArray.map(createCard).join("");
}

// Display all home sections
function displayHome() {
    document.getElementById("hero").style.display = "flex";

    document.getElementById("searchResults").innerHTML = "";

    displayRow(
        "continueMovies",
        continueWatching
            .map(id => movies.find(movie => movie.id === id))
            .filter(Boolean)
    );

    displayRow(
        "trendingMovies",
        movies.filter(movie => movie.categories.includes("trending"))
    );

    displayRow(
        "popularMovies",
        movies.filter(movie => movie.categories.includes("popular"))
    );

    displayRow(
        "actionMovies",
        movies.filter(movie => movie.categories.includes("action"))
    );

    displayRow(
        "comedyMovies",
        movies.filter(movie => movie.categories.includes("comedy"))
    );

    displayRow(
        "myListMovies",
        movies.filter(movie => myList.includes(movie.id))
    );

    document.getElementById("pageHeading").textContent = "Explore Movies";

    document.querySelectorAll("main .movie-section").forEach(section => {
        section.style.display = "block";
    });
}

// Add or remove from My List
function toggleMyList(id) {
    if (myList.includes(id)) {
        myList = myList.filter(movieId => movieId !== id);
    } else {
        myList.push(id);
    }

    saveData();

    if (currentPage === "home") {
        displayHome();
    } else {
        showPage(currentPage);
    }

    if (currentMovieId === id) {
        updateModalListButton(id);
    }
}

// Update the details popup button
function updateModalListButton(id) {
    const button = document.getElementById("modalList");

    button.textContent = myList.includes(id)
        ? "✓ Added to My List"
        : "+ My List";

    button.onclick = () => toggleMyList(id);
}

// Show movie details
function showDetails(id) {
    const movie = movies.find(item => item.id === id);

    if (!movie) return;

    currentMovieId = id;

    document.getElementById("modalImage").src = movie.image;
    document.getElementById("modalTitle").textContent = movie.title;

    document.getElementById("modalMeta").textContent =
        `${movie.year} | ${movie.genre} | ⭐ ${movie.rating}`;

    document.getElementById("modalDescription").textContent =
        movie.description;

    document.getElementById("modalPlay").onclick = () =>
        playMovie(movie.title, movie.id);

    updateModalListButton(id);

    document.getElementById("detailsModal").style.display = "flex";
}

function showHeroDetails() {
    document.getElementById("modalImage").src = "./images/banner.jpg";
    document.getElementById("modalTitle").textContent = "Stranger Things";
    document.getElementById("modalMeta").textContent = "Series | Mystery | Adventure";

    document.getElementById("modalDescription").textContent =
        "A mysterious adventure begins in a small town. Discover secrets, friendship and supernatural mysteries.";

    document.getElementById("modalPlay").onclick = () =>
        playMovie("Stranger Things");

    document.getElementById("modalList").textContent = "Demo Series";

    document.getElementById("modalList").onclick = () =>
        alert("Add this series to the movie list by adding it to your movie data.");

    document.getElementById("detailsModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("detailsModal").style.display = "none";
}

// Demo player
function playMovie(title, id = null) {
    if (id !== null) {
        continueWatching = [
            id,
            ...continueWatching.filter(movieId => movieId !== id)
        ];

        saveData();

        if (currentPage === "home") {
            displayHome();
        }
    }

    document.getElementById("playerTitle").textContent = title;
    document.getElementById("playerModal").style.display = "flex";
}

function closePlayer() {
    document.getElementById("playerModal").style.display = "none";
}

// Navigation
function showPage(page) {
    currentPage = page;

    const hero = document.getElementById("hero");
    const sections = document.querySelectorAll("main .movie-section");

    hero.style.display = page === "home" ? "flex" : "none";

    sections.forEach(section => {
        section.style.display = "none";
    });

    document.getElementById("searchResults").innerHTML = "";

    const heading = document.getElementById("pageHeading");

    if (page === "home") {
        displayHome();
        return;
    }

    heading.textContent =
        page === "mylist" ? "My List" :
        page === "movies" ? "All Movies" :
        "TV Shows";

    document.querySelectorAll("main .movie-section").forEach(section => {
        section.style.display = "none";
    });

    document.querySelector(".movie-section").style.display = "block";

    let filtered = [];

    if (page === "mylist") {
        filtered = movies.filter(movie => myList.includes(movie.id));
    } else if (page === "movies") {
        filtered = movies.filter(movie => movie.type === "movie");
    } else if (page === "tv") {
        filtered = movies.filter(movie => movie.type === "tv");
    }

    displayRow("searchResults", filtered);
}

// Search functionality
document.getElementById("searchInput").addEventListener("input", function () {
    const searchText = this.value.toLowerCase().trim();

    if (!searchText) {
        showPage("home");
        return;
    }

    currentPage = "search";

    document.getElementById("hero").style.display = "none";

    document.querySelectorAll("main .movie-section").forEach(section => {
        section.style.display = "none";
    });

    document.querySelector(".movie-section").style.display = "block";

    document.getElementById("pageHeading").textContent =
        "Search Results";

    const results = movies.filter(movie =>
        movie.title.toLowerCase().includes(searchText) ||
        movie.genre.toLowerCase().includes(searchText)
    );

    displayRow("searchResults", results);
});

// Profile menu
function toggleProfile() {
    document.getElementById("profileMenu").classList.toggle("show");
}

// Close popups when clicking outside
window.addEventListener("click", function (event) {
    if (event.target === document.getElementById("detailsModal")) {
        closeModal();
    }

    if (event.target === document.getElementById("playerModal")) {
        closePlayer();
    }

    const profileMenu = document.getElementById("profileMenu");

    if (
        !event.target.closest(".profile") &&
        !event.target.closest(".profile-menu")
    ) {
        profileMenu.classList.remove("show");
    }
});

// Initial loading
displayHome();
