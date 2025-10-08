"use client";

import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-gray-200 bg-gray-900  py-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 text-sm text-white">
        {/* Left side */}
        <div>
        © Enso Webworks Private Limited {new Date().getFullYear()}. All Rights Reserved
        </div>

        {/* Right side */}
        <div className="flex space-x-4">
          <a href="#" className="hover:text-gray-900">
          About Us
          </a>
          <a href="#" className="hover:text-gray-900">
          Privacy Policy
          </a>
          <a href="#" className="hover:text-gray-900">
          Terms & Conditions
          </a>
          <a href="#" className="hover:text-gray-900">
          FAQ
          </a>
          <a href="#" className="hover:text-gray-900">
            CContact Us
          </a>
          <a href="#" className="hover:text-gray-900">
          Community guidelines
          </a>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;
