import Card from "@/app/components/Card";

export default function MoviesGrid({ movies, loading }) {
  return (
    <div className="grid" >
      {!loading && movies.map((movie) => (
        <Card movie={movie} key={movie.id} />
      ))}
    </div>
  );
}
