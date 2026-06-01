const http = require("http");

const movies = [
  {
    id: 1,
    title: "Inception",
    tagline: "Your mind is the scene of the crime",
    vote_average: 8.8,
    release_date: "2010-07-16",
    runtime: 148,
    overview: "A thief enters dreams to steal secrets."
  },
  {
    id: 2,
    title: "Interstellar",
    tagline: "Mankind was born on Earth. It was never meant to die here.",
    vote_average: 8.6,
    release_date: "2014-11-07",
    runtime: 169,
    overview: "A team travels through a wormhole in space."
  },
  {
    id: 3,
    title: "The Dark Knight",
    tagline: "Why So Serious?",
    vote_average: 9.0,
    release_date: "2008-07-18",
    runtime: 152,
    overview: "Batman faces the Joker."
  }
];

const server = http.createServer((req, res) => {
  // API: List movies
  if (req.url === "/api/movies") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify(movies));
  }

  // API: Get movie by ID
  if (req.url.startsWith("/api/movies/")) {
    const id = Number(req.url.split("/").pop());
    const movie = movies.find((m) => m.id === id);

    if (!movie) {
      res.writeHead(404);
      return res.end("Movie not found");
    }

    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify(movie));
  }

  // Frontend
  res.writeHead(200, { "Content-Type": "text/html" });

  res.end(`
<!DOCTYPE html>
<html>
<head>
  <title>Movies App</title>

  <style>
    body {
      font-family: Arial, sans-serif;
      padding: 20px;
      margin: 0;
    }

    h1 {
      text-align: center;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
    }

    .card {
      border: 1px solid #ccc;
      border-radius: 10px;
      padding: 15px;
      cursor: pointer;
    }

    .card:hover {
      background: #f5f5f5;
    }

    @media (max-width: 768px) {
      .grid {
        grid-template-columns: 1fr;
      }
    }

    button {
      padding: 10px 15px;
      cursor: pointer;
    }
  </style>
</head>

<body>
  <div id="app"></div>

  <script>
    const app = document.getElementById("app");

    async function showMovies() {
      const res = await fetch("/api/movies");
      const movies = await res.json();

      app.innerHTML = \`
        <h1>Movies</h1>
        <div class="grid">
          \${movies.map(movie => \`
            <div class="card" onclick="showMovie(\${movie.id})">
              <h3>\${movie.title}</h3>
              <p>\${movie.tagline}</p>
              <strong>⭐ \${movie.vote_average}/10</strong>
            </div>
          \`).join("")}
        </div>
      \`;
    }

    async function showMovie(id) {
      const res = await fetch('/api/movies/' + id);
      const movie = await res.json();

      app.innerHTML = \`
        <button onclick="showMovies()">← Back</button>

        <h1>\${movie.title}</h1>

        <p><strong>Tagline:</strong> \${movie.tagline}</p>
        <p><strong>Rating:</strong> \${movie.vote_average}/10</p>
        <p><strong>Release Date:</strong>
          \${new Date(movie.release_date).toLocaleDateString()}
        </p>
        <p><strong>Runtime:</strong> \${movie.runtime} minutes</p>
        <p><strong>Overview:</strong> \${movie.overview}</p>

        <pre>\${JSON.stringify(movie, null, 2)}</pre>
      \`;
    }

    showMovies();
  </script>
</body>
</html>
  `);
});

server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});