import { useState } from "react";

export default function Newsletter() {
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const toggleNewsletter = () => {
    if (!isVisible) {
      // Show animation
      setIsVisible(true);
      setTimeout(() => setIsAnimating(true), 10);
    } else {
      // Hide animation
      setIsAnimating(false);
      setTimeout(() => setIsVisible(false), 300);
    }
  };

  // Add click handler to window to close newsletter when clicking the toggle link
  if (typeof window !== "undefined") {
    (window as any).toggleNewsletter = toggleNewsletter;
  }

  if (!isVisible) {
    return null;
  }

  return (
    <div
      className={`absolute z-10 top-0 left-0 right-0 border-t border-gray-200 bg-blue-100 transition-all duration-300 ease-in-out transform shadow-[0_-4px_6px_-1px_rgba(0,0,32,0.05)] ${
        isAnimating
          ? "translate-y-[-100%] opacity-100"
          : "translate-y-0 opacity-0"
      }`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-5">
        <div className="text-center">
          <div className="flex justify-end items-center mb-4">
            <button
              onClick={toggleNewsletter}
              className="text-gray-500 hover:text-gray-700 text-3xl cursor-pointer"
              aria-label="Close newsletter"
            >
              ×
            </button>
          </div>
          <p id="envelope" className="text-gray-600 mb-4">
            Get notifications about new posts via email:
          </p>

          <form className="max-w-lg mx-auto space-y-3">
            {/* Name and Email Row */}
            <div className="flex gap-2">
              <input
                type="text"
                name="name"
                placeholder="Your name"
                size={14}
                required
                className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500"
              />
              <input
                type="email"
                name="email"
                placeholder="Your email address"
                required
                size={24}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500"
              />
              <select
                name="language"
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500"
              >
                <option value="en">English</option>
                <option value="sk">Slovak</option>
              </select>
              <button
                type="submit"
                className="px-6 py-2 bg-gray-900 text-white rounded-md hover:bg-gray-800 font-medium"
              >
                Subscribe
              </button>
            </div>
          </form>

          <p className="text-xs text-gray-500 mt-3">
            Easy <strong>unsubscribe</strong> link in every email. We respect
            your privacy. Read our{" "}
            <a href="/privacy" className="underline">
              Privacy Policy
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
