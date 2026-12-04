/*
 * File: components/MovieForm.tsx
 * Name: Tejanpreet Singh Dherdi
 * Date: December 1, 2026
 * Description: Reusable form component used both to add a new movie and to edit an
 * existing one.
 * Input: It receives an optional movie (edit mode when given, add mode when not), an
 * onSaved callback and an optional onCancel callback. The user types the title, a
 * comma-separated list of actors and the release year.
 * Processing: React Hook Form manages the fields and the Zod movieSchema validates
 * them before anything is sent. The actors text is converted to a list and the year to
 * a number. It then sends a POST request (add) or PUT request (edit) to the API,
 * shows any validation or server error, and disables the button while saving.
 * Output: It displays the form with error messages under each field, and passes the
 * saved movie back to the parent component through onSaved.
 */

"use client";

import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { movieSchema, movieSchemaType } from "@/schemas/movie";
import { Movie } from "@/schemas/movie";
import { supabase } from "@/lib/supabase";

// Props: movie is given in edit mode and empty in add mode
interface MovieFormProps {
  movie?: Movie | null;
  onSaved: (movie: Movie) => void;
  onCancel?: () => void;
}

// Shared Tailwind classes so every field looks the same
const labelClass = "block text-sm font-medium text-slate-700 mb-1";
const fieldClass =
  "w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 focus:border-blue-500 focus:outline-none";
const errorClass = "text-sm text-rose-600 mt-1";

const MovieForm = ({ movie, onSaved, onCancel }: MovieFormProps) => {
  // Holds an error message sent back by the server
  const [serverError, setServerError] = useState("");

  // ---- Form setup: Zod checks the fields, and edit mode starts with the movie's values ----
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<movieSchemaType>({
    resolver: zodResolver(movieSchema),
    defaultValues: movie
      ? {
        title: movie.title,
        actors: movie.actors,
        release_year: movie.release_year,
      }
      : { title: "", actors: [], release_year: 2023 },
  });

  // ---- Submit: send POST (add) or PUT (edit) to the API and report the result ----
  const onSubmit: SubmitHandler<movieSchemaType> = async (data) => {
    setServerError("");

    // Edit mode updates the existing movie, add mode creates a new one 
    const url = movie ? "/api/movies/" + movie.id : "/api/movies";
    const method = movie ? "PUT" : "POST";

    // Send the admin's login token so the API and database allow the change
    const { data: sessionData } = await supabase.auth.getSession();
    const token = sessionData.session?.access_token;

    const response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: JSON.stringify(data),
    });

    if (response.ok) {

      const saved: Movie = await response.json();
      onSaved(saved);

      if (!movie) {
        reset(); // only clear after adding
      }
    }
    else {
      const body = await response.json();
      setServerError(body.error ?? "Something went wrong (" + response.status + ").");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white rounded-xl border border-slate-200 p-6"
    >
      {/* ---- Title field ---- */}
      <div className="mb-4">
        <label htmlFor="title" className={labelClass}>
          Movie Title{" "}
        </label>
        <input id="title" {...register("title")} className={fieldClass} />
        {errors.title && <p className={errorClass}>{errors.title.message}</p>}
      </div>

      { /* ---- Actors field: typed as text, converted to a list of names ---- */}
      <div className="mb-4">
        <label htmlFor="actors" className={labelClass}>
          List of Actors in the movie
        </label>
        <input
          id="actors"
          {...register("actors", {
            /* "Tom Hanks, Tim Allen" → ["Tom Hanks", "Tim Allen"] */
            setValueAs: (value) =>
              typeof value === "string"
                ? value
                  .split(",")
                  .map((name) => name.trim())
                  .filter(Boolean)
                : value,
          })}
          placeholder="Tom Hanks, Tim Allen"
          className={fieldClass}
        />
        {errors.actors && <p className={errorClass}>{errors.actors.message}</p>}
      </div>

      { /* ---- Release year field: converted from text to a number ---- */}
      <div className="mb-4">
        <label htmlFor="release_year" className={labelClass}>
          Release Year
        </label>
        <input
          type="number"
          id="release_year"
          {...register("release_year", { valueAsNumber: true })}
          className={fieldClass}
        />
        {errors.release_year && (
          <p className={errorClass}>{errors.release_year.message}</p>
        )}
      </div>

      <p className="text-sm text-rose-700 mb-2">{serverError}</p>

       {/* ---- Server error message and Save / Cancel buttons ---- */}
      <button
        type="submit"
        className="w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 transition cursor-pointer"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Saving..." : movie ? "Save Changes" : "Add Movie"}
      </button>

      {movie && (
        <button
          type="button"
          onClick={onCancel}
          className="mt-2 w-full rounded-lg px-4 py-2 font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer">
          Cancel
        </button>
      )}
    </form>
  );
};

export default MovieForm;
