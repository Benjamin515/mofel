import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { useNavigate } from "react-router";
import { BedDouble, UtensilsCrossed, Sparkles } from "lucide-react";

interface BookingCategoryDialogProps {
  open: boolean;
  onClose: () => void;
}

export function BookingCategoryDialog({ open, onClose }: BookingCategoryDialogProps) {
  const navigate = useNavigate();

  const handleSelect = (path: string) => {
    navigate(path);
    onClose();
  };

  const categories = [
    {
      id: "rooms",
      title: "Rooms",
      description: "Book your luxury accommodation",
      icon: BedDouble,
      path: "/booking",
      color: "from-amber-500 to-amber-600",
    },
    {
      id: "restaurant",
      title: "Restaurant",
      description: "Reserve a table for fine dining",
      icon: UtensilsCrossed,
      path: "/booking/restaurant",
      color: "from-emerald-500 to-emerald-600",
    },
    {
      id: "services",
      title: "Services",
      description: "Book spa, salon, and other services",
      icon: Sparkles,
      path: "/services",
      color: "from-purple-500 to-purple-600",
    },
  ];

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl text-center mb-4">What would you like to book?</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => handleSelect(category.path)}
                className="group relative overflow-hidden rounded-xl p-6 text-left transition-all hover:scale-105 hover:shadow-xl"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-90 group-hover:opacity-100 transition-opacity`}></div>
                <div className="relative z-10 text-white">
                  <Icon size={32} className="mb-3" />
                  <h3 className="text-xl mb-1">{category.title}</h3>
                  <p className="text-sm text-white/90">{category.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}
