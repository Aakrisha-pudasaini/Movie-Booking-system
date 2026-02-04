import MovieCard from "../components/MovieCard"

export default function Movies() {
    const movies = [
        { id: 1, title: "Avengers", image: "https://via.placeholder.com/200" },
        { id: 2, title: "Batman", image: "https://via.placeholder.com/200" },
    ]

    return (
        <div className="p-10 grid grid-cols-2 gap-6">
            {movies.map(movie => (
                <MovieCard key={movie.id} movie={movie} />
            ))}
        </div>
    )
}
