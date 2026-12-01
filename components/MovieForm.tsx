"use client";

import { useState} from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { movieSchema, movieSchemaType } from "@/schemas/movie";
import { Movie } from "@/data/movies";

interface MovieFormProps {
  onAdded: (movie: Movie) => void;
}

const labelClass = "block text-sm font-medium text-slate-700 mb-1";
const fieldClass = "w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 focus:border-blue-500 focus:outline-none";
const errorClass = "text-sm text-rose-600 mt-1";

const MovieForm = ({onAdded} : MovieFormProps) => {
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState : {errors},    
  } = useForm<movieSchemaType>({
    resolver : zodResolver(movieSchema),  
    defaultValues : {
      title : "",
      ListOfActors : [],
      ReleaseYear : 2024,
    }
  });

  const onSubmit : SubmitHandler<movieSchemaType> = async (data) => {
    setServerError("");
    const response = await fetch("/api/movies" , {
      method : "POST",
      headers : {"Content-Type" : "application/json"},
      body : JSON.stringify(data),
    });

    if (response.ok){
      const created:Movie = await response.json();
      onAdded(created);
      reset();
    }

    else{
      setServerError("The server refused it (" + response.status + ").");
    }
  };

  return (
    <form onSubmit= {handleSubmit(onSubmit)} className="bg-white rounded-xl border border-slate-200 p-6">

       <div className="mb-4">
        <label className={labelClass}>Your name</label>
        <input {...register("title")} className={fieldClass} />
        {errors.title && <p className={errorClass}>{errors.title.message}</p>}
      </div>

        <div className="mb-4">
        <label className={labelClass}>Title</label>
        <input {...register("ListOfActors")} className={fieldClass} />
        {errors.ListOfActors && <p className={errorClass}>{errors.ListOfActors.message}</p>}
      </div>

      <div className="mb-4">
        <label className={labelClass}>Abstract</label>
        <textarea {...register("ReleaseYear")} rows={4} className={fieldClass} />
        {errors.ReleaseYear && <p className={errorClass}>{errors.ReleaseYear.message}</p>}
      </div>

      <p className="text-sm text-rose-700 mb-2">{serverError}</p>

      <button
        type="submit"
        className="w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 transition cursor-pointer"
      >
        Add Movie
      </button>
    </form>
  )
};

export default MovieForm;
