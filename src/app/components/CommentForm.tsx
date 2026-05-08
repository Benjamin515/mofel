import { useState } from "react";
import { Star } from "lucide-react";
import { useComments } from "../contexts/CommentsContext";
import { useAuth } from "../contexts/AuthContext";
import { useNotifications } from "../contexts/NotificationContext";
import { toast } from "sonner";

interface CommentFormProps {
  category: "rooms" | "restaurant" | "service" | "bar" | "general";
  onSuccess?: () => void;
}

export function CommentForm({ category, onSuccess }: CommentFormProps) {
  const { user, isAuthenticated } = useAuth();
  const { addComment } = useComments();
  const { addNotification } = useNotifications();

  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");
  const [hoveredRating, setHoveredRating] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!isAuthenticated || !user) {
      toast.error("Please log in to submit a review");
      return;
    }

    addComment({
      userEmail: user.email,
      userName: `${user.firstName} ${user.lastName}`,
      rating,
      title,
      comment,
      category,
    });

    addNotification({
      type: "comment",
      title: "Review Submitted!",
      message: `Thank you for sharing your experience! Your review has been published.`,
      data: {
        commentId: Date.now().toString(),
      },
    });

    toast.success("Review submitted successfully!");

    // Reset form
    setRating(5);
    setTitle("");
    setComment("");

    if (onSuccess) {
      onSuccess();
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="text-center py-8 text-[#222222]/70">
        Please <a href="/login" className="text-[#D4AF37] hover:underline">log in</a> to write a review.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block mb-2">Your Rating</label>
        <div className="flex items-center space-x-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoveredRating(star)}
              onMouseLeave={() => setHoveredRating(0)}
              className="transition-transform hover:scale-110"
            >
              <Star
                size={32}
                className={`${
                  star <= (hoveredRating || rating)
                    ? "text-[#D4AF37] fill-[#D4AF37]"
                    : "text-gray-300"
                } transition-colors`}
              />
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block mb-2">Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          placeholder="Sum up your experience"
          className="w-full px-4 py-3 bg-[#F5F0E1] rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
        />
      </div>

      <div>
        <label className="block mb-2">Your Review</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          required
          rows={5}
          placeholder="Share your experience..."
          className="w-full px-4 py-3 bg-[#F5F0E1] rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
        />
      </div>

      <button
        type="submit"
        className="w-full px-6 py-3 bg-[#D4AF37] text-black hover:bg-[#c49d2f] transition-colors rounded-full"
      >
        Submit Review
      </button>
    </form>
  );
}
