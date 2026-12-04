/*
 * File: lib/requireAdmin.ts
 * Name: Guilherme Gatti
 * Date: December 4, 2026
 * Description: Helper that checks that an API request comes from a logged-in admin.
 * Input: The incoming Request, which must have an "Authorization: Bearer <token>" header.
 * Processing: It reads the token, asks Supabase Auth which user it belongs to, and
 * checks that the user's app_metadata role is "admin". If so, it builds a Supabase
 * client that sends that token, so the database policies see the admin user.
 * Output: A Supabase client for the admin, or null when the request is not from an admin.
 */

import { createClient } from "@supabase/supabase-js";

export const getAdminClient = async (request: Request) => {
  // Step 1: read the token from the Authorization header
  const header = request.headers.get("Authorization");
  if (!header || !header.startsWith("Bearer ")) {
    return null;
  }
  const token = header.slice(7);

  // Step 2: build a client that sends the user's token with every query
  const db = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    { global: { headers: { Authorization: header } } },
  );

  // Step 3: confirm the token is valid and belongs to an admin
  const { data, error } = await db.auth.getUser(token);
  if (error || data.user?.app_metadata?.role !== "admin") {
    return null;
  }

  return db;
};
