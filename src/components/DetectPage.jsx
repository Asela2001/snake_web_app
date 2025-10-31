// src/components/DetectPage.jsx
import React, { useState, useCallback } from "react";
import { useNavigate } from "react-router"; // Fixed: useNavigate instead of { Link, useNavigate }
import axios from "axios";
import { useDropzone } from "react-dropzone"; // New: For drag-and-drop

const DetectPage = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null); // New: For thumbnail
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // New: Drag-and-drop handler
  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
    if (file && file.type.startsWith("image/")) {
      setSelectedImage(file);
      setImagePreview(URL.createObjectURL(file)); // Create preview URL
      setError(""); // Clear previous errors
    } else {
      setError("Please drop a valid image file.");
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    multiple: false, // Single file only
  });

  const handleDetect = async () => {
    if (!selectedImage) {
      setError("Please select an image first.");
      return;
    }

    setLoading(true);
    setError("");

    const formData = new FormData();
    formData.append("file", selectedImage);

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/predict",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      setPredictions(response.data.predictions || []);
      if (response.data.message) {
        setPredictions([]);
        setError(response.data.message);
      }
    } catch (err) {
      console.error("Detection error:", err);
      setError(
        "Failed to detect snake. Check if backend is running on localhost:8000."
      );
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-green-800 to-blue-900 flex flex-col items-center justify-start p-8 text-white">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-5xl font-bold mb-4">Detect Snake</h1>
        <p className="text-xl opacity-90">
          Upload an image and let AI identify the species.
        </p>
      </div>

      {/* Drag-and-Drop Upload Section */}
      <div className="mb-8 text-center">
        <div
          {...getRootProps()}
          className={`w-96 h-64 border-2 border-dashed border-white/30 rounded-2xl p-8 flex flex-col items-center justify-center transition-all duration-300 cursor-pointer ${
            isDragActive
              ? "border-green-400 bg-green-500/20 scale-105"
              : "hover:border-white/50 hover:bg-white/10"
          }`}
        >
          <input {...getInputProps()} />{" "}
          {/* Hidden input for click-to-browse */}
          {isDragActive ? (
            <p className="text-green-300">📥 Drop the image here...</p>
          ) : (
            <>
              <p className="text-2xl mb-2">🐍</p>
              <p className="text-lg font-semibold">
                Drag & drop your snake image here
              </p>
              <p className="text-sm opacity-80 mt-2">or click to browse</p>
            </>
          )}
        </div>
        {selectedImage && (
          <div className="mt-4">
            <p className="text-green-300 mb-2">
              Selected: {selectedImage.name}
            </p>
            {imagePreview && (
              <img
                src={imagePreview}
                alt="Preview"
                className="w-32 h-32 object-cover rounded-lg border border-white/20"
              />
            )}
          </div>
        )}
      </div>

      {/* Detect Button */}
      <button
        onClick={handleDetect}
        disabled={!selectedImage || loading}
        className="mb-8 px-8 py-4 bg-green-600 hover:bg-green-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-semibold transition-all duration-300 shadow-lg"
      >
        {loading ? "🔍 Analyzing..." : "🚀 Detect"}
      </button>

      {/* Error Message */}
      {error && (
        <div className="mb-8 p-4 bg-red-500/20 border border-red-400 rounded-lg">
          ⚠️ {error}
        </div>
      )}

      {/* Results Display */}
      {predictions.length > 0 && (
        <div className="w-full max-w-2xl bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
          <h2 className="text-2xl font-semibold mb-4">Detection Results</h2>
          <ul className="space-y-2">
            {predictions.map((pred, index) => (
              <li key={index} className="p-3 bg-white/5 rounded-lg">
                <strong>{pred.label}</strong> - Confidence:{" "}
                {(pred.confidence * 100).toFixed(1)}%
                <br />
                <small>
                  Bounding Box:{" "}
                  {pred.bbox.map((coord) => coord.toFixed(1)).join(", ")}
                </small>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Back Button */}
      <button
        onClick={() => navigate("/")}
        className="mt-8 px-6 py-3 bg-white/10 hover:bg-white/20 rounded-lg border border-white/20 transition-all duration-300"
      >
        ← Back to Home
      </button>
    </div>
  );
};

export default DetectPage;
