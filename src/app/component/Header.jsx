"use client";

import React from "react";

function Header() {
  // Smooth Scroll Function (Fixed)
  function handleScroll(e, targetId) {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <div>
      <div className="container">
        <nav className="bg-light shadow">
          <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
            <div className="relative flex h-16 items-center justify-between">
              <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
                <button
                  type="button"
                  className="relative inline-flex items-center justify-center rounded-md p-2 text-black hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                  aria-controls="mobile-menu"
                  aria-expanded="false"
                >
                  <span className="absolute -inset-0.5" />
                  <span className="sr-only">Open main menu</span>
                  <svg
                    className="block size-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                  </svg>
                </button>
              </div>

              {/* Logo and Navigation */}
              <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
                <div className="flex shrink-0 items-center">
                  <img
                    className="h-10 w-auto"
                    src="https://png.pngtree.com/png-clipart/20220604/original/pngtree-restaurant-logo-png-image_7932128.png"
                    alt="Your Company"
                  />
                </div>

                {/* Navigation Links (Fixed for Scrolling) */}
                <div className="hidden sm:ml-6 sm:block">
                  <div className="flex space-x-4">
                    <a href="/" className="rounded-md bg-gray-900 px-3 py-2 text-sm font-medium text-white">
                      Home
                    </a>
                    <a
                      href="#about"
                      onClick={(e) => handleScroll(e, "about")}
                      className="rounded-md px-3 py-2 text-sm font-medium text-black hover:bg-gray-700 hover:text-white"
                    >
                      About
                    </a>
                    <a
                      href="#menu"
                      onClick={(e) => handleScroll(e, "menu")}
                      className="rounded-md px-3 py-2 text-sm font-medium text-black hover:bg-gray-700 hover:text-white"
                    >
                      Menu
                    </a>
                    <a
                      href="#chef"
                      onClick={(e) => handleScroll(e, "chef")}
                      className="rounded-md px-3 py-2 text-sm font-medium text-black hover:bg-gray-700 hover:text-white"
                    >
                      Chef
                    </a>
                    <a
                      href="#contact"
                      onClick={(e) => handleScroll(e, "contact")}
                      className="rounded-md px-3 py-2 text-sm font-medium text-black hover:bg-gray-700 hover:text-white"
                    >
                      Contact Us
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Menu (Fixed for Scrolling) */}
          <div className="sm:hidden" id="mobile-menu">
            <div className="space-y-1 px-2 pb-3 pt-2">
              <a href="/" className="block rounded-md bg-gray-900 px-3 py-2 text-base font-medium text-white">
                Home
              </a>
              <a
                href="#about"
                onClick={(e) => handleScroll(e, "about")}
                className="block rounded-md px-3 py-2 text-base font-medium text-black hover:bg-gray-700 hover:text-white"
              >
                About
              </a>
              <a
                href="#menu"
                onClick={(e) => handleScroll(e, "menu")}
                className="block rounded-md px-3 py-2 text-base font-medium text-black hover:bg-gray-700 hover:text-white"
              >
                Menu
              </a>
              <a
                href="#chef"
                onClick={(e) => handleScroll(e, "chef")}
                className="block rounded-md px-3 py-2 text-base font-medium text-black hover:bg-gray-700 hover:text-white"
              >
                Chef
              </a>
              <a
                href="#contact"
                onClick={(e) => handleScroll(e, "contact")}
                className="block rounded-md px-3 py-2 text-base font-medium text-black hover:bg-gray-700 hover:text-white"
              >
                Contact Us
              </a>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}

export default Header;
