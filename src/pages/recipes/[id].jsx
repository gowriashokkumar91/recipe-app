import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Image from "next/image";
import { recipeAPI } from "../../lib/api";
import CommentSection from "../../components/CommentSection";
import { ShoppingBag, ChefHat } from "lucide-react";

export default function RecipeDetails() {
  const router = useRouter();
  const { id } = router.query;

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (!id) return;
    
    const fetchRecipe = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await recipeAPI.getById(id);
        setRecipe(data.recipe ?? data);
      } catch (err) {
        setError(err.message || "Failed to fetch recipe.");
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-10 animate-pulse">
        <div className="h-80 bg-orange-100 rounded-2xl mb-8" />
        <div className="h-8 bg-gray-200 rounded w-1/2 mb-4" />
        <div className="h-4 bg-gray-100 rounded w-full mb-2" />
        <div className="h-4 bg-gray-100 rounded w-3/4 mb-8" />
      </div>
    );
  }

  if (error || !recipe) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Oops!</h1>
        <p className="text-red-500 mb-6">{error || "Recipe not found."}</p>
        <button onClick={() => router.back()} className="btn-primary">
          Go Back
        </button>
      </div>
    );
  }

  const renderVideo = (url) => {
    if (!url) return null;
    
    const ytMatch = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/);
    
    if (ytMatch && ytMatch[1]) {
      return (
        <div className="w-full aspect-video overflow-hidden rounded-3xl shadow-sm border border-gray-100 bg-gray-50">
          <iframe 
            src={`https://www.youtube.com/embed/${ytMatch[1]}`} 
            className="w-full h-full"
            allowFullScreen 
            title="Recipe Video"
          />
        </div>
      );
    }

    return (
      <div className="w-full aspect-video overflow-hidden rounded-3xl shadow-sm border border-gray-100 bg-gray-50 flex items-center justify-center">
        <video controls className="w-full h-auto max-h-full" src={url}>
          Your browser does not support the video tag.
        </video>
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <button 
        onClick={() => router.back()} 
        className="mb-6 text-gray-500 hover:text-saffron-600 transition flex items-center gap-2 text-sm font-medium"
      >
        <span>←</span> Back
      </button>

      {/* Media Section (Image & Video) */}
      <div className={`grid ${recipe.video ? 'lg:grid-cols-2 gap-6' : 'grid-cols-1'} mb-6 max-w-6xl mx-auto`}>
        {/* Left Side: Image */}
        <div className="w-full aspect-video relative rounded-3xl shadow-sm border border-gray-100 overflow-hidden bg-orange-50">
          {recipe.image && !imgError ? (
            <Image
              src={recipe.image}
              alt={recipe.title}
              fill
              className="object-cover"
              onError={() => setImgError(true)}
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-400">
              <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
              </svg>
            </div>
          )}
          {recipe.category && (
            <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-saffron-600 shadow-sm">
              {recipe.category}
            </span>
          )}
        </div>

        {/* Right Side: Video */}
        {recipe.video && renderVideo(recipe.video)}
      </div>

      {/* Info Section (Title & Meta) */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 max-w-6xl mx-auto">
        <div>
          <h1 className="font-display text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-saffron-600 to-saffron-500 mb-3 tracking-tight">
            {recipe.title}
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl">{recipe.description}</p>
        </div>
        <div className="flex gap-6 items-center justify-center text-sm font-semibold text-saffron-700 bg-saffron-50 border border-saffron-200 shadow-sm px-6 py-3 rounded-2xl shrink-0">
          {recipe.cookTime && (
            <div className="flex flex-col items-center">
              <span className="text-xl mb-1">⏱</span>
              <span>{recipe.cookTime}</span>
            </div>
          )}
          {recipe.cookTime && recipe.servings && (
            <div className="w-px h-10 bg-saffron-200" />
          )}
          {recipe.servings && (
            <div className="flex flex-col items-center">
              <span className="text-xl mb-1">👤</span>
              <span>{recipe.servings} serv</span>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="grid md:grid-cols-3 gap-10">
        {/* Ingredients */}
        <div className="md:col-span-1">
          <div className="bg-white/80 backdrop-blur-xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-3xl p-6 lg:p-8 sticky top-6">
            <h2 className="text-2xl font-display font-extrabold text-gray-900 mb-6 flex items-center gap-3">
              <div className="p-2.5 bg-gradient-to-br from-saffron-100 to-saffron-200 rounded-xl shadow-sm">
                <ShoppingBag className="w-5 h-5 text-saffron-700" />
              </div>
              Ingredients
            </h2>
            <ul className="space-y-4">
              {recipe.ingredients?.map((ing, i) => (
                <li key={i} className="flex gap-3 text-gray-600">
                  <span className="text-saffron-400 mt-1">•</span>
                  <span>{ing}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Instructions */}
        <div className="md:col-span-2">
          <div className="bg-white/80 backdrop-blur-xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-3xl p-6 lg:p-10">
            <h2 className="text-2xl font-display font-extrabold text-gray-900 mb-8 flex items-center gap-3">
              <div className="p-2.5 bg-gradient-to-br from-saffron-100 to-saffron-200 rounded-xl shadow-sm">
                <ChefHat className="w-5 h-5 text-saffron-700" />
              </div>
              Instructions
            </h2>
            <div className="space-y-8">
              {recipe.instructions?.map((step, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-saffron-100 text-saffron-600 font-bold flex items-center justify-center">
                    {i + 1}
                  </div>
                  <p className="text-gray-600 pt-1 leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Comment Section */}
      <div className="mt-12">
        <CommentSection recipeId={recipe._id} />
      </div>
    </div>
  );
}