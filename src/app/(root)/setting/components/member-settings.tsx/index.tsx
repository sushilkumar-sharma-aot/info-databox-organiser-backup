"use client"
import React, { useState } from 'react';

// Member Settings Component
interface MemberSettingsProps {
  className?: string;
}

export const MemberSettings: React.FC<MemberSettingsProps> = ({ className = '' }) => {
  const [selectedOption, setSelectedOption] = useState('People with registered email domain');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [googleSignIn, setGoogleSignIn] = useState(false);
  const [appleSignIn, setAppleSignIn] = useState(false);

  const options = [
    'People with registered email domain',
    'Anyone can be invited'
  ];

  return (
    <div className={`w-full bg-white rounded-lg border border-gray-200 ${className}`}>
      <div className="border-b border-gray-200 px-6 py-4">
        <h2 className="text-sm font-semibold text-gray-900 tracking-wide uppercase">
          Member Settings
        </h2>
      </div>

      <div className="px-6 py-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div className="flex-1">
            <h3 className="text-base font-semibold text-gray-900 mb-1">
              Who can be invited
            </h3>
            <p className="text-sm text-gray-600">
              Choose if anyone can be invited or only people with your team's registered email domain.
            </p>
          </div>
          <div className="relative md:w-80">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-full flex items-center justify-between px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-sm text-gray-900 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            >
              <span>{selectedOption}</span>
              <svg
                className={`w-5 h-5 text-gray-500 transition-transform ${
                  isDropdownOpen ? 'rotate-180' : ''
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            {isDropdownOpen && (
              <div className="absolute z-10 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg">
                {options.map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      setSelectedOption(option);
                      setIsDropdownOpen(false);
                    }}
                    className="w-full px-4 py-2.5 text-left text-sm text-gray-900 hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg transition-colors"
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pt-6 border-t border-gray-200">
          <div className="flex-1">
            <h3 className="text-base font-semibold text-gray-900 mb-1">
              Google sign-in
            </h3>
            <p className="text-sm text-gray-600">
              Allow members to sign-in using their Google or Dropbox credentials.
            </p>
          </div>
          <button
            onClick={() => setGoogleSignIn(!googleSignIn)}
            className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
              googleSignIn ? 'bg-blue-600' : 'bg-gray-200'
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                googleSignIn ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pt-6 border-t border-gray-200">
          <div className="flex-1">
            <h3 className="text-base font-semibold text-gray-900 mb-1">
              Apple sign-in
            </h3>
            <p className="text-sm text-gray-600">
              Members can sign in with either their Apple or Dropbox account credentials. Apple and Dropbox email addresses must match for sign-in to work.
            </p>
          </div>
          <button
            onClick={() => setAppleSignIn(!appleSignIn)}
            className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
              appleSignIn ? 'bg-blue-600' : 'bg-gray-200'
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                appleSignIn ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
};