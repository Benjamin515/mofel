import { createContext, useContext, useState, ReactNode, useEffect, useCallback } from "react";

export interface Comment {
  id: string;
  userEmail: string;
  userName: string;
  rating: number;
  title: string;
  comment: string;
  category: "rooms" | "restaurant" | "service" | "bar" | "general";
  timestamp: string;
  verified: boolean;
}

interface CommentsContextType {
  comments: Comment[];
  addComment: (comment: Omit<Comment, "id" | "timestamp" | "verified">) => void;
  getUserComments: (userEmail: string) => Comment[];
  getCommentsByCategory: (category: string) => Comment[];
  deleteComment: (id: string) => void;
}

const CommentsContext = createContext<CommentsContextType | undefined>(undefined);

const STORAGE_KEY = "mofel_comments";

export function CommentsProvider({ children }: { children: ReactNode }) {
  const [comments, setComments] = useState<Comment[]>([]);

  // Load comments from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setComments(parsed);
      } catch (error) {
        console.error("Failed to parse comments:", error);
      }
    } else {
      // Initialize with some demo comments
      const demoComments: Comment[] = [
        {
          id: "comment_1",
          userEmail: "demo@mofelhotel.com",
          userName: "John Doe",
          rating: 5,
          title: "Exceptional Experience",
          comment: "The rooftop bar exceeded all expectations. Stunning views and impeccable service!",
          category: "bar",
          timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
          verified: true,
        },
        {
          id: "comment_2",
          userEmail: "sarah.m@email.com",
          userName: "Sarah Martinez",
          rating: 5,
          title: "Perfect Stay",
          comment: "The Executive Suite was absolutely beautiful. Every detail was thoughtfully designed.",
          category: "rooms",
          timestamp: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
          verified: true,
        },
        {
          id: "comment_3",
          userEmail: "david.k@email.com",
          userName: "David Kim",
          rating: 4,
          title: "Great Dining Experience",
          comment: "The restaurant's tasting menu was incredible. Highly recommend the wine pairing!",
          category: "restaurant",
          timestamp: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString(),
          verified: true,
        },
      ];
      setComments(demoComments);
    }
  }, []);

  // Save to localStorage whenever comments change
  useEffect(() => {
    if (comments.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
    }
  }, [comments]);

  const addComment = useCallback((comment: Omit<Comment, "id" | "timestamp" | "verified">) => {
    const newComment: Comment = {
      ...comment,
      id: `comment_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString(),
      verified: true, // Auto-verify for logged-in users
    };

    setComments(prev => [newComment, ...prev]);
  }, []);

  const getUserComments = useCallback((userEmail: string) => {
    return comments.filter(c => c.userEmail.toLowerCase() === userEmail.toLowerCase());
  }, [comments]);

  const getCommentsByCategory = useCallback((category: string) => {
    return comments.filter(c => c.category === category);
  }, [comments]);

  const deleteComment = useCallback((id: string) => {
    setComments(prev => prev.filter(c => c.id !== id));
  }, []);

  return (
    <CommentsContext.Provider
      value={{
        comments,
        addComment,
        getUserComments,
        getCommentsByCategory,
        deleteComment,
      }}
    >
      {children}
    </CommentsContext.Provider>
  );
}

export function useComments() {
  const context = useContext(CommentsContext);
  if (context === undefined) {
    throw new Error("useComments must be used within a CommentsProvider");
  }
  return context;
}
