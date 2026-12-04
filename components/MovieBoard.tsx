/*
 * File: components/MovieBoard.tsx
 * Name: Tejanpreet Singh Dherdi
 * Date: December 1, 2026
 * Description: Main client component for the IMR movie portal page.
 * Input: It takes no props. It reads the movie list from the /api/movies endpoint and
 * receives saved movies from the MovieForm component. User clicks on the Edit and
 * Delete buttons are also inputs.
 * Processing: It loads the movies once when the page opens, tracks the loading and
 * error state, and tracks which movie is being edited. After a movie is added or edited
 * it updates the list, and after a delete it removes the movie, using functional state
 * updates so the list never uses outdated data.
 * Output: It displays the movie form (in add or edit mode) next to the list of movies,
 * showing each movie's title, actors and release year with Edit and Delete buttons.
 */

"use client";

import { useState, useEffect } from "react";
import MovieForm from "@/components/MovieForm";
import { Movie } from "@/schemas/movie";
import AdminLogin from "@/components/AdminLogin";
import { supabase } from "@/lib/supabase";

const MovieBoard = () => {

  // ---- State: movie list, loading flag, load error and the movie being edited ----

  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [editingMovie, setEditingMovie] = useState<Movie | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  // ---- Load all movies from the API once, when the page first opens ----

  useEffect(() => {
    const loadMovies = async () => {
      setLoading(true);
      try {
        const response = await fetch("/api/movies");
        if (!response.ok) {
          throw new Error("Could not load movies from the server.");
        }
        const data: Movie[] = await response.json();
        setMovies(data);
      } catch {
        setLoadError("Could not load movies from the server.");
      } finally {
        setLoading(false);
      }
    };
    loadMovies();
  }, []);

  // ---- Watch the login state: admin features only show for the admin ----
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAdmin(session?.user.app_metadata?.role === "admin");
      setEditingMovie(null);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  // --- Adds a new movie , or replace the one that was edited ---
  const handleSaved = (saved: Movie) => {
    setMovies((current) =>
      current.some((movie) => movie.id === saved.id)
        ? current.map((movie) => (movie.id === saved.id ? saved : movie))
        : [...current, saved],
    );

    setEditingMovie(null);
  };

  // ---- Put the chosen movie into the form (edit mode) ----

  const handleEdit = (movie: Movie) => {
    setEditingMovie(movie);
  };

  // ---- Ask for confirmation, delete the movie, then remove it from the list ----

  const deleteMovie = async (id: number) => {
    if (!confirm("Delete this movie? This cannot be undone.")) { return };

    const { data: sessionData } = await supabase.auth.getSession();
    const token = sessionData.session?.access_token;

    const response = await fetch("/api/movies/" + id, {
      method: "DELETE",
      headers: { Authorization: "Bearer " + token },
    });

    if (response.ok) {
      setMovies((current) => current.filter((movie) => movie.id !== id));

      // if the deleted movie was open in the form , close edit mode ;
      setEditingMovie((current) => (current?.id === id ? null : current));
    }
  };

  // Text shown while the movies are still loading
  const loadingText = loading ? "Loading movies..." : "";

  // ---- Page layout: form on the left, movie list on the right ----
  return (
    <main className="max-w-5xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      <section className="flex flex-col gap-6">
        <AdminLogin isAdmin={isAdmin} />

        {isAdmin && (
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              {editingMovie ? "Edit Movie" : "Add a Movie"}
            </h2>
            <MovieForm
              key={editingMovie?.id ?? "new"}
              movie={editingMovie}
              onSaved={handleSaved}
              onCancel={() => setEditingMovie(null)} />
          </div>
        )}
      </section>

      <section>
        <h2 className="text-2xl font-bold text-slate-900 mb-4">
          Movie list
        </h2>
        <p className="text-sm text-slate-500">{loadingText}</p>
        <p className="text-sm text-rose-700">{loadError}</p>
        <ul className="flex flex-col gap-3">
          {/* Show one card per movie with Edit and Delete buttons */}
          {movies.map((movie) => (
            <li
              key={movie.id}
              className="bg-white rounded-xl border border-slate-200 p-4"
            >
              <p className="font-semibold text-slate-900">{movie.title}</p>
              <p className="text-sm text-slate-500">
                starring: {movie.actors.join(", ")}
              </p>
              <p className="text-sm text-slate-500">
                Released in {movie.release_year}
              </p>
              <div className="flex gap-2 mt-3">
                {isAdmin && (
                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => handleEdit(movie)}
                      className="rounded-lg px-3 py-1 text-sm font-semibold text-blue-700 hover:bg-blue-50 cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteMovie(movie.id)}
                      className="rounded-lg px-3 py-1 text-sm font-semibold text-rose-700 hover:bg-rose-50 cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
};

export default MovieBoard;
