/*
 * File: components/Navbar.tsx
 * Name: Tejanpreet Singh Dherdi
 * Date: December 1, 2026
 * Description: Static navigation bar shown at the top of every page.
 * Input: It takes no props and uses fixed text written in the component.
 * Processing: It does no processing. It lays out the portal name and a small "Movie
 * Handler" badge inside a centered container using Tailwind CSS classes.
 * Output: It displays a white header bar with the "IMR Movies" title on the left and
 * the "Movie Handler" badge on the right.
 */

const Navbar = () => {
  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-lg font-bold text-slate-900">IMR Movies</h1>
        <span className="text-xs font-semibold text-blue-700 bg-blue-100 px-3 py-1 rounded-full">
          Movie Handler
        </span>
      </div>
    </header>
  );
};

export default Navbar;
