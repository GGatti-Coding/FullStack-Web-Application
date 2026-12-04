/*
 * File: app/api/movies/[id]/route.ts
 * Name: Tejanpreet Singh Dherdi
 * Date: December 1, 2026
 * Description: API route for one movie (/api/movies/[id]). It handles editing and
 * deleting a single movie.
 * Input: The movie id comes from the URL. A PUT request also needs a JSON body with
 * title, actors and release_year. A DELETE request needs no body.
 * Processing: Both handlers first check that the id is a positive whole number. PUT
 * checks the body is valid JSON, validates it with movieSchema and updates the matching
 * row. DELETE removes the matching row. Both report when no movie has that id.
 * Output: PUT returns the updated movie (200). DELETE returns { message: "Deleted" }.
 * Failures return a JSON { error } message with status 400 (bad input), 404 (movie not
 * found) or 500 (database error).
 */

import { supabase } from "@/lib/supabase";
import { movieSchema } from "@/schemas/movie";
import { z } from "zod";
import { getAdminClient } from "@/lib/requireAdmin";

// Next.js gives the id from the URL through params
interface RouteProps {
  params: Promise<{ id: string }>;
}

// PUT: validate the id and body, then update one movie
export const PUT = async (request: Request, { params }: RouteProps) => {
  const { id } = await params;

  const db = await getAdminClient(request);
  if (!db) {
    return Response.json(
      { error: "Admins only. Please log in." },
      { status: 403 },
    );
  }

  // Step 1: the id must be a positive whole number
  const idResult = z.coerce.number().int().positive().safeParse(id);

  if (!idResult.success) {
    return Response.json(
      { error: "id is invalid, must be a positive integer." },
      { status: 400 },
    );
  }

  // Step 2: read the body and reject it if it is not
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "Body must be valid JSON." },
      { status: 400 },
    );
  }

  // Step 3: validate the data with the Zod schema
  const result = movieSchema.safeParse(body);

  if (!result.success) {
    return Response.json(
      { error: result.error.issues[0].message },
      { status: 400 },
    );
  }

  // Step 4: update the row; maybeSingle gives null when no movie matches
  const { data, error } = await supabase
    .from("movies")
    .update(result.data)
    .eq("id", id)
    .select()
    .maybeSingle();

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  if (!data) {
    return Response.json({ error: "No movie with that id." }, { status: 404 });
  }

  return Response.json(data, { status: 200 });
};

// DELETE: validate the id, then remove one movie
export const DELETE = async (request: Request, { params }: RouteProps) => {
  const { id } = await params;

  const db = await getAdminClient(request);
  if (!db) {
    return Response.json(
      { error: "Admins only. Please log in." },
      { status: 403 },
    );
  }

  // Step 1: the id must be a positive whole number
  const idResult = z.coerce.number().int().positive().safeParse(id);

  if (!idResult.success) {
    return Response.json(
      { error: "id is invalid, must be a positive integer." },
      { status: 400 },
    );
  }

  // Step 2: delete the row and check that a movie was actually removed
  const { data, error } = await supabase
    .from("movies")
    .delete()
    .eq("id", id)
    .select();

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  if (data.length === 0) {
    return Response.json({ error: "No movie with that id." }, { status: 404 });
  }

  return Response.json({ message: "Deleted" });
};
