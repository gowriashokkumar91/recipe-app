// components/recipe/RecipeCard.jsx
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { recipeAPI } from "../lib/api";
import { useAuth } from "../context/AuthContext";
import { Clock, Users, Heart, Image as ImageIcon } from "lucide-react";

export default function RecipeCard({ recipe, onLikeUpdate }) {
  const { user } = useAuth();
  const [likes, setLikes]   = useState(recipe.likes?.length ?? 0);
  const [liked, setLiked]   = useState(recipe.likes?.includes(user?._id));
  const [busy, setBusy]     = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleLike = async (e) => {
    e.preventDefault();
    if (!user || busy) return;
    setBusy(true);
    try {
      if (liked) {
        await recipeAPI.unlike(recipe._id);
        setLikes((l) => l - 1);
        setLiked(false);
      } else {
        await recipeAPI.like(recipe._id);
        setLikes((l) => l + 1);
        setLiked(true);
      }
      onLikeUpdate?.();
    } catch (err) {
      console.error(err);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Link href={`/recipes/${recipe._id}`} className="card group block">
      {/* Image */}
      <div className="relative h-48 bg-orange-100 overflow-hidden">
        {recipe.image && !imgError ? (
          <Image
            src={recipe.image}
            alt={recipe.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            onError={() => setImgError(true)}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            priority
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-400">
            <ImageIcon className="w-12 h-12" />
          </div>
        )}
        {/* Category badge */}
        {recipe.category && (
          <span className="absolute top-3 left-3 badge">{recipe.category}</span>
        )}
      </div>

      {/* Body */}
      <div className="p-4">
        <h3 className="font-display text-lg font-semibold text-gray-800 line-clamp-1 mb-1">
          {recipe.title}
        </h3>
        <p className="text-sm text-gray-500 line-clamp-2 mb-3">{recipe.description}</p>

        {/* Meta row */}
        <div className="flex items-center justify-between text-xs text-gray-400">
          <div className="flex items-center gap-4">
            {recipe.cookTime && (
              <span className="flex items-center text-gray-500"><Clock className="w-4 h-4 mr-1.5" /> {recipe.cookTime}</span>
            )}
            {recipe.servings && (
              <span className="flex items-center text-gray-500"><Users className="w-4 h-4 mr-1.5" /> {recipe.servings}</span>
            )}
          </div>

          {/* Like button */}
          <button
            onClick={handleLike}
            disabled={!user || busy}
            className={`flex items-center gap-1 px-2 py-1 rounded-lg transition-colors duration-150
              ${liked ? "text-red-500 bg-red-50" : "text-gray-400 hover:text-red-400 hover:bg-red-50"}
              ${!user ? "cursor-default opacity-60" : "cursor-pointer"}`}
          >
            <span>{liked ? <Heart className="w-4 h-4 text-red-500 fill-current" /> : <Heart className="w-4 h-4 text-gray-400" />}</span>
            <span className="font-semibold">{likes}</span>
          </button>
        </div>

      </div>
    </Link>
  );
}