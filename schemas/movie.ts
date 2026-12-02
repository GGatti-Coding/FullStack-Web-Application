/*
 * File: schemas/movie.ts
 * Name: Tejanpreet Singh Dherdi
 * Date: December 1, 2026
 * Description: Shared validation rules and types for movies, used by the form, the API
 * routes and the page components.
 * Input: It receives unchecked data, either from the form fields or from the body of
 * an API request.
 * Processing: The Zod schema checks that the title is 1 to 80 characters, that there
 * are 1 to 15 actors, and that the release year is a whole number from 1888 to 2100.
 * The TypeScript types are generated from the schema so there is only one definition.
 * Output: It exports movieSchema for validation, movieSchemaType for form data and
 * Movie, which is the form data plus the database id.
 */

import { z } from "zod";

// Validation rules for a movie. They match the check rules in supabase/schema.sql
export const movieSchema = z.object({
  title: z
    .string()
    .min(1, { error: "At least 1 character, so people know what it is." })
    .max(80, { error: "Keep the title under 80 characters." }),
  actors: z
    .string()
    .array()
    .min(1, { error: "Tell us the name of at least one actor." })
    .max(15, { error: "Keep it under 15 actors." }),

  release_year: z
    .number({error : "Enter a valid release year."})
    .int({ error: "Whole numbers only and in the format YYYY." })
    .min(1888, { error: "Format is YYYY" })
    .max(2100, { error: "Format is YYYY" }),
});

// Type of the form data, generated from the schema
export type movieSchemaType = z.infer<typeof movieSchema>;

// A saved movie: the form data plus the id given by the database
export type Movie = movieSchemaType & {
  id: number;
};

