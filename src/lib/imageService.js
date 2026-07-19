// lib/imageService.js
// Service to fetch relevant recipe images based on title/category

const IMAGE_APIS = {
  // Unsplash API - requires NEXT_PUBLIC_UNSPLASH_ACCESS_KEY
  unsplash: (query) => {
    const key = process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY;
    if (!key) return null;
    return `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&client_id=${key}&per_page=1`;
  },
  
  // Pexels API - requires NEXT_PUBLIC_PEXELS_API_KEY
  pexels: (query) => {
    const key = process.env.NEXT_PUBLIC_PEXELS_API_KEY;
    if (!key) return null;
    return `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=1`;
  },
  
  // Pixabay API - requires NEXT_PUBLIC_PIXABAY_API_KEY
  pixabay: (query) => {
    const key = process.env.NEXT_PUBLIC_PIXABAY_API_KEY;
    if (!key) return null;
    return `https://pixabay.com/api/?key=${key}&q=${encodeURIComponent(query)}&image_type=photo&per_page=1`;
  },
};

/**
 * Fetch an image URL based on recipe title or search term
 * Falls back to placeholder if no API key is configured
 */
export async function fetchRecipeImage(title, category = "") {
  const searchQuery = `${title} recipe food`;
  
  // Try Unsplash first (highest quality)
  try {
    const unsplashUrl = IMAGE_APIS.unsplash(searchQuery);
    if (unsplashUrl) {
      const res = await fetch(unsplashUrl);
      const data = await res.json();
      if (data.results?.[0]?.urls?.regular) {
        return data.results[0].urls.regular;
      }
    }
  } catch (err) {
    console.error("Unsplash fetch failed:", err);
  }

  // Try Pexels as fallback
  try {
    const pexelsUrl = IMAGE_APIS.pexels(searchQuery);
    if (pexelsUrl) {
      const res = await fetch(pexelsUrl, {
        headers: { "Authorization": process.env.NEXT_PUBLIC_PEXELS_API_KEY },
      });
      const data = await res.json();
      if (data.photos?.[0]?.src?.original) {
        return data.photos[0].src.original;
      }
    }
  } catch (err) {
    console.error("Pexels fetch failed:", err);
  }

  // Try Pixabay as fallback
  try {
    const pixabayUrl = IMAGE_APIS.pixabay(searchQuery);
    if (pixabayUrl) {
      const res = await fetch(pixabayUrl);
      const data = await res.json();
      if (data.hits?.[0]?.webformatURL) {
        return data.hits[0].webformatURL;
      }
    }
  } catch (err) {
    console.error("Pixabay fetch failed:", err);
  }

  // Fallback to placeholder with recipe title
  return `https://via.placeholder.com/400x300?text=${encodeURIComponent(title)}`;
}

/**
 * Get a category-based color for the fallback image
 */
export function getCategoryColor(category) {
  const colors = {
    "Breakfast": "FFE5B4",
    "Lunch": "FFDAB9",
    "Dinner": "FFB347",
    "Dessert": "FFC0CB",
    "Snack": "F0E68C",
    "Vegan": "90EE90",
    "Other": "D3D3D3",
  };
  return colors[category] || "D3D3D3";
}

/**
 * Generate a better placeholder URL with category-based color
 */
export function generatePlaceholderImage(title, category) {
  const bgColor = getCategoryColor(category);
  return `https://via.placeholder.com/400x300/${bgColor}?text=${encodeURIComponent(title)}`;
}
