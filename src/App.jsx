import React, { useState, useCallback, useEffect } from "react";

// Function to generate a random string
const generateRandomString = (length = 8) => {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

export default function App() {
  const [randomString, setRandomString] = useState("");

  // useCallback ensures the function is memoized and doesn't get recreated unnecessarily
  const handleGenerate = useCallback(() => {
    const newString = generateRandomString(10);
    setRandomString(newString);
  }, []);

  // useEffect to generate an initial string when component mounts
  useEffect(() => {
    handleGenerate();
  }, [handleGenerate]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-2xl font-bold mb-4">🎲 Random String Generator</h1>
      <div className="p-4 bg-white rounded-2xl shadow-md text-xl font-mono mb-4">
        {randomString}
      </div>
      <button
        onClick={handleGenerate}
        className="px-6 py-2 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition"
      >
        Generate New String
      </button>
    </div>
  );
}
