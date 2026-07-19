// pages/index.jsx
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { recipeAPI } from "../lib/api";
import RecipeCard from "../components/RecipeCard";
import SearchBar from "../components/SearchBar";
import { UtensilsCrossed } from "lucide-react";

const CATEGORIES = ["All", "Breakfast", "Lunch", "Dinner", "Dessert", "Snack", "Vegan"];

export default function HomePage() {
  const [recipes, setRecipes]       = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState("");
  const [activeCategory, setActive] = useState("All");
  const router = useRouter();

  const loadRecipes = async (params = {}) => {
    setLoading(true);
    setError("");
    try {
      const data = await recipeAPI.getAll(params);
      setRecipes(data.recipes ?? data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    queueMicrotask(() => loadRecipes());
  }, []);

  const handleSearch = (q) => {
    if (!q) return;
    router.push(`/recipes/search?q=${encodeURIComponent(q)}`);
  };

  const handleCategory = (cat) => {
    setActive(cat);
    loadRecipes(cat !== "All" ? { category: cat } : {});
  };

  return (
    <div className="w-full px-4 sm:px-8 lg:px-16 py-10">
      {/* Hero */}
      <div className="text-center mb-12">
        <h1 className="font-display text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-4">
          Discover & Share <span className="text-transparent bg-clip-text bg-gradient-to-r from-saffron-500 to-saffron-600">Recipes</span>
        </h1>
        <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto mb-8 font-light">
          Home-cooked meals, real stories, shared with love.
        </p>
        <SearchBar onSearch={handleSearch} loading={false} />
      </div>

      {/* Category filter */}
      <div className="flex gap-2 flex-wrap justify-center mb-8">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategory(cat)}
            className={`px-5 py-2 rounded-full text-sm font-semibold border transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-md
              ${activeCategory === cat
                ? "bg-saffron-500 text-white border-saffron-500 shadow-md"
                : "bg-white text-gray-600 border-gray-200 hover:border-saffron-400 hover:text-saffron-600"}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* States */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-3 text-sm mb-6 text-center">
          {error}
        </div>
      )}

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="card animate-pulse">
              <div className="h-48 bg-orange-100" />
              <div className="p-4 space-y-3">
                <div className="h-4 bg-gray-100 rounded w-3/4" />
                <div className="h-3 bg-gray-100 rounded w-full" />
                <div className="h-3 bg-gray-100 rounded w-2/3" />
              </div>
            </div>
          ))}
        </div>
      ) : recipes.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <UtensilsCrossed className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p className="text-xl font-medium text-gray-600">No recipes found</p>
          <p className="text-sm mt-1">Try a different search or category</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recipes.map((r) => (
            <RecipeCard key={r._id} recipe={r} onLikeUpdate={() => loadRecipes()} />
          ))}
        </div>
      )}
    </div>
  );
}