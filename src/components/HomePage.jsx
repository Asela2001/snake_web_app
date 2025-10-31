import { Link } from "react-router";
import {
  CameraIcon,
  MagnifyingGlassIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-green-900 via-green-800 to-blue-900 flex flex-col items-center justify-center p-4 text-white">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-6xl md:text-7xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-green-300">
          SnakeID
        </h1>
        <p className="text-xl md:text-2xl max-w-2xl mx-auto opacity-90">
          Empowering safe encounters with Sri Lanka's serpents. Detect, learn,
          and connect.
        </p>
      </div>

      {/* Buttons Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl w-full">
        {/* Detect Snake Button */}
        <Link
          to="/detect" // Route to your prediction page
          className="group flex flex-col items-center p-8 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 hover:border-white/40 transition-all duration-300 hover:scale-105 hover:bg-white/20"
        >
          <CameraIcon className="h-16 w-16 text-green-300 group-hover:text-green-200 mb-4 transition-colors" />
          <h2 className="text-2xl font-semibold mb-2">Detect Snake</h2>
          <p className="text-center opacity-80 text-sm">
            Upload an image and get instant identification with confidence
            scores.
          </p>
        </Link>

        {/* Search Snake Details Button */}
        <Link
          to="/snake-details"
          className="group flex flex-col items-center p-8 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 hover:border-white/40 transition-all duration-300 hover:scale-105 hover:bg-white/20"
        >
          <MagnifyingGlassIcon className="h-16 w-16 text-blue-300 group-hover:text-blue-200 mb-4 transition-colors" />
          <h2 className="text-2xl font-semibold mb-2">Search Snake Details</h2>
          <p className="text-center opacity-80 text-sm">
            Explore species info, habitats, and first aid in English or Sinhala.
          </p>
        </Link>

        {/* Collaborate Community Button */}
        <Link
          to="/community"
          className="group flex flex-col items-center p-8 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 hover:border-white/40 transition-all duration-300 hover:scale-105 hover:bg-white/20"
        >
          <UsersIcon className="h-16 w-16 text-purple-300 group-hover:text-purple-200 mb-4 transition-colors" />
          <h2 className="text-2xl font-semibold mb-2">Collaborate Community</h2>
          <p className="text-center opacity-80 text-sm">
            Join discussions, share sightings, and contribute to the dataset.
          </p>
        </Link>
      </div>

      {/* Footer Tagline */}
      <p className="mt-16 text-sm opacity-70">
        Built with ❤️ for safer wildlife interactions. Powered by YOLOv8 &
        FastAPI.
      </p>
    </div>
  );
};

export default HomePage;
