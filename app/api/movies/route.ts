/*
 * File: app/api/movies/route.ts
 * Name: Tejanpreet Singh Dherdi
 * Date: December 1, 2026
 * Description: API route for the whole movie collection (/api/movies). It handles
 * getting all movies and adding a new one.
 * Input: A GET request needs no data. A POST request needs a JSON body with title,
 * actors and release_year.
 * Processing: GET reads every movie from the Supabase movies table, sorted by id. POST
 * checks the body is valid JSON, validates it with movieSchema, and then inserts the
 * new row into the table.
 * Output: GET returns the list of movies (200). POST returns the created movie (201).
 * Failures return a JSON { error } message with status 400 for bad input or 500 for a
 * database error.
 */

import { supabase } from "@/lib/supabase";
import { movieSchema } from "@/schemas/movie";
import { getAdminClient } from "@/lib/requireAdmin";

// GET: return every movie, sorted by id
export const GET = async () => {
  const { data, error } = await supabase.from("movies").select("*").order("id");

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  return Response.json(data);
};

// POST: validate the request body, then add a new movie to the table
export const POST = async (request: Request) => {
  // Step 0: only a logged-in admin may add movies
  const db = await getAdminClient(request);
  if (!db) {
    return Response.json(
      { error: "Admins only. Please log in." },
      { status: 403 },
    );
  }

  // Step 1: read the body and reject it if it is not valid JSON
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "Body must be a valid JSON." },
      { status: 400 },
    );
  }

  // Step 2: validate the data with the Zod schema
  const result = movieSchema.safeParse(body);

  if (!result.success) {
    return Response.json(
      { error: result.error.issues[0].message },
      { status: 400 },
    );
  }

  // Step 3: insert the row and return it

  const { data, error } = await db
    .from("movies")
    .insert(result.data)
    .select()
    .single();

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  return Response.json(data, { status: 201 });
};
