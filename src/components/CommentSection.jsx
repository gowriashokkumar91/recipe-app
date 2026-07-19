// components/recipe/CommentSection.jsx
import { useState } from "react";
import Link from "next/link";
import { commentAPI } from "../lib/api";
import { useAuth } from "../context/AuthContext";

export default function CommentSection({ recipeId, initialComments = [] }) {
  const { user } = useAuth();
  const [comments, setComments] = useState(initialComments);
  const [text, setText]         = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError]       = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setSubmitting(true);
    setError("");
    try {
      const data = await commentAPI.add(recipeId, { text });
      setComments((prev) => [data, ...prev]);
      setText("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (commentId) => {
    try {
      await commentAPI.delete(recipeId, commentId);
      setComments((prev) => prev.filter((c) => c._id !== commentId));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <section className="mt-10">
      <h2 className="font-display text-xl font-semibold text-gray-800 mb-5">
        Comments <span className="text-gray-400 text-base font-normal">({comments.length})</span>
      </h2>

      {/* Add comment */}
      {user ? (
        <form onSubmit={handleSubmit} className="flex gap-3 mb-8">
          <div className="w-9 h-9 rounded-full bg-saffron-100 flex items-center justify-center text-saffron-600 font-bold text-sm flex-shrink-0">
            {user.name[0].toUpperCase()}
          </div>
          <div className="flex-1 flex flex-col gap-2">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={2}
              placeholder="Share your thoughts on this recipe…"
              className="input-field resize-none"
            />
            {error && <p className="text-xs text-red-500">{error}</p>}
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={submitting || !text.trim()}
                className="btn-primary text-sm py-2 px-4 disabled:opacity-50"
              >
                {submitting ? "Posting…" : "Post comment"}
              </button>
            </div>
          </div>
        </form>
      ) : (
        <p className="text-sm text-gray-500 mb-6 bg-white rounded-xl p-4 border border-gray-100">
          <Link href="/auth/login" className="text-saffron-600 font-semibold hover:underline">Log in</Link> to leave a comment.
        </p>
      )}

      {/* Comment list */}
      <div className="flex flex-col gap-4">
        {comments.length === 0 && (
          <p className="text-sm text-gray-400 text-center py-6">No comments yet. Be the first!</p>
        )}
        {comments.map((c) => (
          <div key={c._id} className="flex gap-3">
            <div className="w-9 h-9 rounded-full bg-herb-100 flex items-center justify-center text-herb-700 font-bold text-sm flex-shrink-0">
              {c.author?.name?.[0]?.toUpperCase() ?? "?"}
            </div>
            <div className="flex-1 bg-white rounded-xl p-4 border border-gray-100">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-semibold text-gray-700">{c.author?.name ?? "Anonymous"}</span>
                <span className="text-xs text-gray-400">
                  {new Date(c.createdAt).toLocaleDateString()}
                </span>
              </div>
              <p className="text-sm text-gray-600">{c.text}</p>
              {user?._id === c.author?._id && (
                <button
                  onClick={() => handleDelete(c._id)}
                  className="text-xs text-red-400 hover:text-red-600 mt-2"
                >
                  Delete
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}