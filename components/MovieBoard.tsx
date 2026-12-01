"use client";

import { useState, useEffect } from "react";
import { Movie } from "@/data/movies";
import MovieForm from "@/components/MovieForm";

const MovieBoard = () => {
  const [movies , setMovies] = useState<Movie[]>([]);
  const [loading , setLoading] = useState(true);

  useEffect(() => {\
    const loadMovies = async () => {
      setLoading(true);
      const response = await fetch ("/api/movies");
      const data : Movie[] = await response.json();
      setMovies(data);
      setLoading(false);
    };
    loadMovies();
  }, []);

  const handleAdded = (movie : Movie) => {
    setMovies([...movies , movie]);
  };

  const handleAccept = async (id : number) => {
    const response = await fetch("/api/movies/"+id , {
      method : "PATCH",
      headers : {"Content-Type" : "application/json"},
      body : JSON.stringify({accepted : true}),
    });

    if (response.ok){
      const updated : Movie = await response.json();
      setMovies(movies.map((movie) => (movie.id === id ? updated : movie)));
    }
  };

  const handleWithdraw = async(id : number) => {
    const response = await fetch("/api/movies/"+id , {method : "DELETE"});

    if (response.ok){
      setMovies(movies.filter((movie) => movie.id !== id));
    }
  };

  const loadingText = loading ? "Loading movies..." : "";

  return (
    <main className="max-w-5xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      <section>
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Submit a movie</h2>
        <MovieForm onAdded={handleAdded} />
      </section>

      <section>
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Submitted so far</h2>
        <p className="text-sm text-slate-500">{loadingText}</p>
        <ul className="flex flex-col gap-3">
          {movies.map((movie) => (
            <li key={movie.id} className="bg-white rounded-xl border border-slate-200 p-4">
              <p className="font-semibold text-slate-900">{movie.title}</p>
              <p className="text-sm text-slate-500">by {movie.listOfActors.join(", ")}</p>
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => handleAccept(movie.id)}
                  className={
                    movie.accepted
                      ? "rounded-lg px-3 py-1 text-sm font-semibold bg-emerald-100 text-emerald-800"
                      : "rounded-lg px-3 py-1 text-sm font-semibold bg-slate-100 text-slate-700 cursor-pointer"
                  }
                >
                  {movie.accepted ? "Accepted ✓" : "Accept"}
                </button>
                <button
                  onClick={() => handleWithdraw(movie.id)}
                  className="rounded-lg px-3 py-1 text-sm font-semibold text-rose-700 hover:bg-rose-50 cursor-pointer"
                >
                  Withdraw
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )

};

export default MovieBoard;

