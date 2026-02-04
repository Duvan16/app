import Link from "next/link";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="bg-forest-950 border-t border-forest-800">
      {/* Main Footer */}
      <Container>
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {/* Tagline */}
          <div className="lg:col-span-1">
            <h3 className="font-display text-3xl text-cream-50 italic mb-4">
              Timeless recipes to savor & enjoy
            </h3>
            <p className="font-body text-sm text-cream-400 leading-relaxed">
              Experience refined dining where craftsmanship meets comfort, and
              every detail tells a story.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-ui text-sm font-medium tracking-widest uppercase text-copper-500 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/menu", label: "Our Menu" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-cream-400 hover:text-cream-50 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-ui text-sm font-medium tracking-widest uppercase text-copper-500 mb-4">
              Contact
            </h4>
            <address className="not-italic space-y-3 text-sm text-cream-400">
              <p className="flex items-start gap-3">
                <svg
                  className="w-5 h-5 text-copper-500 mt-0.5 flex-shrink-0"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>
                  123 North Avenue
                  <br />
                  Adelaide, SA 5000
                </span>
              </p>
              <p className="flex items-center gap-3">
                <svg
                  className="w-5 h-5 text-copper-500 flex-shrink-0"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <a
                  href="mailto:hello@oakbarrel.com"
                  className="hover:text-cream-50 transition-colors"
                >
                  hello@oakbarrel.com
                </a>
              </p>
              <p className="flex items-center gap-3">
                <svg
                  className="w-5 h-5 text-copper-500 flex-shrink-0"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <a
                  href="tel:+61412345678"
                  className="hover:text-cream-50 transition-colors"
                >
                  +61 412 345 678
                </a>
              </p>
            </address>

            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              {[
                {
                  label: "Instagram",
                  href: "#",
                  icon: (
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M4 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" />
                  ),
                },
                {
                  label: "Facebook",
                  href: "#",
                  icon: (
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  ),
                },
                {
                  label: "Twitter",
                  href: "#",
                  icon: (
                    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
                  ),
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-forest-800 text-cream-400 hover:bg-copper-500 hover:text-cream-50 transition-all"
                  aria-label={social.label}
                >
                  <svg
                    className="w-5 h-5"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {social.icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </Container>

      {/* Copyright Bar */}
      <div className="bg-forest-900 border-t border-forest-800">
        <Container>
          <div className="py-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream-500">
            <p>
              &copy; {new Date().getFullYear()} The Oak & Barrel. All rights
              reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="#"
                className="hover:text-cream-50 transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="#"
                className="hover:text-cream-50 transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
