// pages/recipes/search.jsx
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { recipeAPI } from "../../lib/api";
import RecipeCard from "../../components/RecipeCard";
import SearchBar from "../../components/SearchBar";

export default function SearchPage() {
  const router = useRouter();
  const { q } = router.query;
  
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!q) return;
    
    const searchRecipes = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await recipeAPI.search(q);
        setRecipes(data.recipes ?? data ?? []);
      } catch (err) {
        setError(err.message || "Search failed");
        setRecipes([]);
      } finally {
        setLoading(false);
      }
    };

    searchRecipes();
  }, [q]);

  const handleSearch = (searchQuery) => {
    if (searchQuery.trim()) {
      router.push(`/recipes/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* Hero */}
      <div className="text-center mb-10">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-gray-800 mb-3">
          Search <span className="text-saffron-500">Recipes</span>
        </h1>
        <p className="text-gray-500 text-lg mb-7">
          {q ? `Results for "${q}"` : "Find your favorite recipes"}
        </p>
        <SearchBar onSearch={handleSearch} loading={loading} />
      </div>

      {/* Error state */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-3 text-sm mb-6 text-center">
          {error}
        </div>
      )}

      {/* Loading state */}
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
          <p className="text-5xl mb-3">🔍</p>
          <p className="text-lg font-medium">
            {q ? "No recipes found" : "Enter a search term"}
          </p>
          <p className="text-sm mt-1">
            {q ? `Try searching for something else` : "Search for recipes, ingredients, or cuisines"}
          </p>
        </div>
      ) : (
        <div>
          <p className="text-gray-500 text-sm mb-6">
            Found <span className="font-semibold">{recipes.length}</span> recipe{recipes.length !== 1 ? "s" : ""}
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe._id} recipe={recipe} onLikeUpdate={() => {}} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
