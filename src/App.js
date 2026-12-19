import "./App.css";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Review from "./components/Review";

const cinema = {
  name: "HDCINEMAIZLE",
  address: "Baku, Mikrorayon district",
  rating: 5.5,
  movies: [
    {
      name: "Inception",
      genre: "Sci-Fi / Thriller",
      rejissor: "Christopher Nolan",
      imdb: 8.8,
      finance: 839,
      description:
        "A skilled thief who steals secrets from deep within the subconscious is given a final chance at redemption by planting an idea instead.",
      img: "https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg",
    },
    {
      name: "Interstellar",
      genre: "Sci-Fi / Drama",
      rejissor: "Christopher Nolan",
      imdb: 8.7,
      finance: 731,
      description:
        "A team of explorers travels through a wormhole in space in an attempt to ensure humanity's survival.",
      img: "https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg",
    },
    {
      name: "Dune",
      genre: "Sci-Fi / Adventure",
      rejissor: "Denis Villeneuve",
      imdb: 8.0,
      finance: 407,
      description:
        "A noble family becomes embroiled in a war for control over the galaxy's most valuable asset on a dangerous desert planet.",
      img: "https://upload.wikimedia.org/wikipedia/en/8/8e/Dune_%282021_film%29.jpg",
    },
  ],
  reviews: [
    { id: 1, username: "Rovwen", comment: "Great picture quality and super smooth booking experience." },
    { id: 2, username: "Azer", comment: "Loved watching Interstellar here, the sound system is amazing." },
    { id: 3, username: "Xezer", comment: "Clean halls, good seat spacing, and fast ticket check-in." },
  ],
};

function App() {
  return (
    <div className="app">
      <Navbar
        name={cinema.name}
        address={cinema.address}
        rating={cinema.rating}
      />
      <ProductList movies={cinema.movies} />
      <Review reviews={cinema.reviews} />
    </div>
  );
}

export default App;