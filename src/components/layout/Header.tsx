"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "./Container";
import { Button } from "@/components/ui";

interface HeaderProps {
  onReservationClick?: () => void;
}

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/menu", label: "Menu" },
];

export function Header({ onReservationClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`
        fixed top-0 left-0 right-0 z-sticky
        transition-all duration-300
        ${
          isScrolled
            ? "bg-forest-900/95 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        }
      `}
    >
      <Container>
        <nav className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 group"
          >
            <svg
              className="w-8 h-8 text-copper-500 transition-transform duration-300 group-hover:scale-110"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M16 4C16 4 8 8 8 16C8 20 10 24 16 28C22 24 24 20 24 16C24 8 16 4 16 4Z"
                fill="currentColor"
                opacity="0.3"
              />
              <path
                d="M16 6C16 6 10 9 10 15C10 19 12 22 16 25C20 22 22 19 22 15C22 9 16 6 16 6Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M16 10V22"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M13 13C13 13 14.5 14 16 14C17.5 14 19 13 19 13"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <span className="font-display text-xl text-cream-50 group-hover:text-copper-400 transition-colors">
              The Oak & Barrel
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`
                  font-ui text-sm font-medium tracking-wide
                  transition-colors duration-200
                  ${
                    pathname === link.href
                      ? "text-copper-500"
                      : "text-cream-50 hover:text-copper-400"
                  }
                `}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button onClick={onReservationClick} size="sm">
              Reserve a Table
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-cream-50 hover:text-copper-400 transition-colors"
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-forest-900/98 backdrop-blur-md border-t border-forest-700 animate-slide-down">
            <div className="p-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`
                    block font-ui text-lg font-medium py-2
                    transition-colors duration-200
                    ${
                      pathname === link.href
                        ? "text-copper-500"
                        : "text-cream-50 hover:text-copper-400"
                    }
                  `}
                >
                  {link.label}
                </Link>
              ))}
              <Button
                onClick={onReservationClick}
                className="w-full mt-4"
              >
                Reserve a Table
              </Button>
            </div>
          </div>
        )}
      </Container>
    </header>
  );
}
