const movies = [
  // === Action ===
  { title: "Inception", year: "2010-07-16", rating: "8.8/10", image: "https://m.media-amazon.com/images/I/81p+xe8cbnL._AC_SY679_.jpg" },
  { title: "The Dark Knight", year: "2008-07-18", rating: "9.0/10", image: "https://i.postimg.cc/9M4XryhT/2pg.png "},
  { title: "Avatar", year: "2009-12-18", rating: "7.9/10", image: "https://i.postimg.cc/3xCkTjKc/avatar.jpg" },
  { title: "Avengers: Endgame", year: "2019-04-26", rating: "8.4/10", image: "https://m.media-amazon.com/images/I/81ExhpBEbHL._AC_SY679_.jpg" },
  { title: "Interstellar", year: "2014-11-07", rating: "8.6/10", image: "https://i.postimg.cc/xqVdr8BH/intersteller.jpg" },

  // === Horror ===
  { title: "The Conjuring", year: "2013-07-19", rating: "7.5/10", image: "https://i.postimg.cc/KzL4vCBf/conjuring.jpg" },
  { title: "Anaconda", year: "1997-04-11", rating: "4.8/10", image: "https://i.postimg.cc/nz673vYz/anaconda.jpg" },
  { title: "Anaconda 3: Offspring", year: "2008-07-26", rating: "4.7/10", image: "https://i.postimg.cc/ry7X9K6d/offspring.jpg" },
  { title: "IT Chapter Two", year: "2019-09-06", rating: "6.5/10", image: "https://i.postimg.cc/Yq78kHYb/it.jpg" },
  { title: "The Nun", year: "2018-09-07", rating: "5.3/10", image: "https://i.postimg.cc/sfY9TNqD/nun.jpg" },

  // === Drama / Romance ===
  { title: "Titanic", year: "1997-12-19", rating: "7.9/10", image: "https://i.postimg.cc/KcTFwnDL/titanic.jpg" },
  { title: "The Notebook", year: "2004-06-25", rating: "7.8/10", image: "https://i.postimg.cc/Zq0zc3qK/notebook.jpg" },
  { title: "La La Land", year: "2016-12-09", rating: "8.0/10", image: "https://i.postimg.cc/90d6MYL9/la-la-land.jpg" },
  { title: "A Star is Born", year: "2018-10-05", rating: "7.6/10", image: "https://i.postimg.cc/N0KZTcN6/a-star-is-born.jpg" },

  // === Sci-Fi / Thriller ===
  { title: "Jurassic Park", year: "1993-06-11", rating: "8.1/10", image: "https://i.postimg.cc/3J361pSw/jurassic-park.jpg" },
  { title: "The Matrix", year: "1999-03-31", rating: "8.7/10", image: "https://i.postimg.cc/yxjLtQQ7/the-matrix.jpg" },
  { title: "Oppenheimer", year: "2023-07-21", rating: "8.5/10", image: "https://i.postimg.cc/1t2Ftp8n/openheimer.jpg" },
  { title: "Dune", year: "2021-10-22", rating: "8.0/10", image: "https://i.postimg.cc/V6rS3dKs/dune.jpg" },
  { title: "Guardians of the Galaxy", year: "2014-08-01", rating: "8.0/10", image: "https://i.postimg.cc/d0DDyhPD/guardian-of-galaxy.jpg" },
  { title: "Black Panther", year: "2018-02-16", rating: "7.3/10", image: "https://i.postimg.cc/GmmmW4pK/black-panther.jpg" }
];

const input = document.getElementById("searchInput");
const button = document.getElementById("searchBtn");
const movieList = document.getElementById("movieList");

function displayMovies(filtered) {
  movieList.innerHTML = "";
  if (filtered.length === 0) {
    movieList.innerHTML = '<p>No movies found.</p>';
    return;
  }

  filtered.forEach(movie => {
    const card = document.createElement("div");
    card.className = "movie-card";
    card.innerHTML = `
      <img src="${movie.image}" alt="${movie.title}">
      <div class="movie-info">
        <h3>${movie.title}</h3>
        <p>📅 ${movie.year}</p>
        <p>⭐ Rating: ${movie.rating}</p>
      </div>
    `;
    movieList.appendChild(card);
  });
}

button.addEventListener("click", () => {
  const query = input.value.toLowerCase().trim();
  const filtered = movies.filter(m => m.title.toLowerCase().includes(query));
  displayMovies(filtered);
});

input.addEventListener("keypress", e => {
  if (e.key === "Enter") button.click();
});