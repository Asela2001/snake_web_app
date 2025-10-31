import React, { useState } from "react";
import axios from "axios";



const SnakeDetailsPage = () => {
  const [snakeName, setSnakeName] = useState("");
  const [detailType, setDetailType] = useState("facts"); // Default to 'facts'
  const [country, setCountry] = useState("general"); // Optional, default
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGetDetails = async () => {
    if (!snakeName.trim()) {
      setError("Please enter a snake name.");
      return;
    }

    setLoading(true);
    setError("");
    setResponse("");

    try {
      const res = await axios.post("http://localhost:8000/snake-details", {
        snake_name: snakeName.trim(),
        detail_type: detailType.trim(),
        country: country.trim(),
      });
      setResponse(res.data.details);
    } catch (err) {
      setError("Failed to fetch details. Check backend and try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 flex flex-col items-center">
      <h1 className="text-2xl font-bold text-green-800 mb-6">Snake Details</h1>

      {/* Snake Name Input */}
      <div className="w-full max-w-md mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Snake Name
        </label>
        <input
          type="text"
          value={snakeName}
          onChange={(e) => setSnakeName(e.target.value)}
          placeholder="e.g., Eastern Brown Snake"
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
        />
      </div>

      {/* Detail Type Input */}
      <div className="w-full max-w-md mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Detail Type
        </label>
        <input
          type="text"
          value={detailType}
          onChange={(e) => setDetailType(e.target.value)}
          placeholder="e.g., facts or info"
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
        />
      </div>

      {/* Country Input (Optional) */}
      <div className="w-full max-w-md mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Country/Region (Optional)
        </label>
        <input
          type="text"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          placeholder="e.g., Australia or general"
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
        />
      </div>

      {/* Get Details Button */}
      <button
        onClick={handleGetDetails}
        disabled={loading}
        className="w-full max-w-md bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed mb-6"
      >
        {loading ? "Fetching..." : "Get Details"}
      </button>

      {/* Error Display */}
      {error && (
        <div className="w-full max-w-md bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {/* Response Display */}
      {response && (
        <div className="w-full max-w-md bg-white border border-gray-200 rounded-lg shadow-md p-4">
          <h2 className="text-lg font-semibold text-green-800 mb-3">
            Details:
          </h2>
          <pre className="whitespace-pre-wrap text-sm text-gray-800">
            {response}
          </pre>
        </div>
      )}
    </div>
  );
};

export default SnakeDetailsPage;
