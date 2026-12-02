/*
 * File: app/page.tsx
 * Name: Tejanpreet Singh Dherdi
 * Date: December 1, 2026
 * Description: Home page of the IMR movie portal, shown at the "/" address.
 * Input: It takes no props and reads no data itself.
 * Processing: It does no processing. It only places the MovieBoard component, which
 * contains the movie logic, on the page. This keeps the page a simple server component
 * while the interactive code lives in a client component.
 * Output: It displays the MovieBoard component, which shows the movie form and list.
 */

import MovieBoard from "@/components/MovieBoard";

const Home = () => {
  return <MovieBoard/>;
};


export default Home;