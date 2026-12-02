/*
 * Name: Tejanpreet singh dherdi 
 * Date: November 30, 2026
 * Description: Footer component for the Internet Movies Rental Company (IMR) movie portal.
 * Input: It takes no props and uses the company and contact details stored in constants in this file.
 * Processing: It loops through the contact details and portal features to build each list item.
 * Output: It displays a responsive footer with company information, contact information,
 * portal features, a copyright notice, and a link back to the top of the page.
 */

// Copyright year is a constant because cacheComponents does not allow a plain new Date() during prerendering
const COPYRIGHT_YEAR = 2026;

// Contact details (sample values, replace if your group uses different ones)
const contactDetails = [
  { label: "Email", value: "support@imr.example.com", href: "mailto:support@imr.example.com" },
  { label: "Phone", value: "(403) 555-0123", href: "tel:+14035550123" },
  { label: "Address", value: "123 Cinema Avenue, Calgary, AB" },
  { label: "Hours", value: "Mon to Fri, 9:00 AM to 5:00 PM" },
];

// Features the portal provides for the movie database
const portalFeatures = [
  "Browse the movie list",
  "Add new movies",
  "Edit movie details",
  "Delete movies",
];

// Shared style for the column headings
const headingStyle = "text-xs font-semibold uppercase tracking-wider text-slate-900";

const Footer = () => {
  return (
    <footer className="mt-auto bg-white border-t border-slate-200">
      {/* Accent line */}
      <div className="h-1 bg-linear-to-r from-blue-700 via-blue-500 to-blue-100" />

      {/* Main footer columns */}
      <div className="max-w-5xl mx-auto px-6 py-10 grid gap-10 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1.2fr]">
        {/* Company information */}
        <section className="sm:col-span-2 md:col-span-1">
          <h2 className="text-lg font-bold text-slate-900">IMR Movies</h2>
          <span className="mt-2 inline-block text-xs font-semibold text-blue-700 bg-blue-100 px-3 py-1 rounded-full">
            IMR Movie Handler
          </span>
          <p className="mt-4 max-w-xs text-sm leading-6 text-slate-600">
            The Internet Movies Rental Company (IMR) portal for keeping our
            movie database accurate and up to date.
          </p>
        </section>

        {/* Portal features */}
        <section>
          <h3 className={headingStyle}>Portal Features</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            {portalFeatures.map((feature) => (
              <li key={feature} className="flex items-center gap-2">
                <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700" />
                {feature}
              </li>
            ))}
          </ul>
        </section>

        {/* Contact information */}
        <section>
          <h3 className={headingStyle}>Contact Us</h3>
          <address className="mt-4 not-italic">
            <dl className="space-y-3 text-sm">
              {contactDetails.map((contact) => (
                <div key={contact.label} className="grid grid-cols-[4.5rem_1fr] gap-2">
                  <dt className="font-medium text-slate-500">{contact.label}</dt>
                  <dd className="text-slate-700 wrap-break-word">
                    {contact.href ? (
                      <a
                        href={contact.href}
                        className="rounded-sm underline-offset-4 transition-colors hover:text-blue-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                      >
                        {contact.value}
                      </a>
                    ) : (
                      contact.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </address>
        </section>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-200 bg-slate-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex flex-col items-center justify-between gap-3 text-xs text-slate-500 sm:flex-row">
          <p className="text-center sm:text-left">
            &copy; {COPYRIGHT_YEAR} Internet Movies Rental Company. All rights reserved.
          </p>
          <a
            href="#"
            className="font-semibold text-blue-700 bg-blue-100 px-3 py-1 rounded-full transition-colors hover:bg-blue-700 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;