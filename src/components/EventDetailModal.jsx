
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X, MapPin, Calendar, Clock, Mail, Phone, ThumbsUp, Flame, ExternalLink, Trash2 } from "lucide-react";
import { format, parseISO } from "date-fns";
import { base44 } from "@/api/base44Client";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const categoryColors = {
  pet_friendly: "from-green-300 to-emerald-400",
  music: "from-purple-300 to-violet-400",
  food: "from-orange-300 to-amber-400",
  garage_sale: "from-pink-300 to-rose-400",
  religious: "from-blue-300 to-sky-400",
  sports: "from-red-300 to-rose-400",
  arts: "from-indigo-300 to-purple-400",
  community: "from-teal-300 to-cyan-400",
  other: "from-gray-300 to-slate-400"
};

const categoryEmojis = {
  pet_friendly: "🐾",
  music: "🎶",
  food: "🍔",
  garage_sale: "🛍️",
  religious: "🙏",
  sports: "⚽",
  arts: "🎨",
  community: "🤝",
  other: "📌"
};

function formatTime(time24) {
  if (!time24) return "";
  const [hours, minutes] = time24.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minutes} ${ampm}`;
}

export default function EventDetailModal({ event, isOpen, onClose, onUpdate }) {
  const [canDelete, setCanDelete] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (event) {
      checkDeletePermission();
    }
  }, [event]);

  const checkDeletePermission = async () => {
    try {
      const user = await base44.auth.me();
      setCanDelete(event.created_by === user.email || user.role === 'admin');
    } catch (error) {
      console.error("Error checking delete permission:", error);
      setCanDelete(false);
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await base44.entities.Event.delete(event.id);
      toast.success("Event deleted successfully");
      setShowDeleteDialog(false);
      onClose();
      if (onUpdate) onUpdate();
    } catch (error) {
      console.error("Error deleting event:", error);
      toast.error("Failed to delete event");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}?event=${event.id}`;
    const shareText = `Check out this event: ${event.title}`;
    
    // Try native share first, but with better error handling
    if (navigator.share && navigator.canShare) {
      try {
        await navigator.share({ 
          title: event.title, 
          text: shareText, 
          url: shareUrl 
        });
        return;
      } catch (error) {
        // User cancelled or share failed - fall through to copy
        if (error.name !== 'AbortError') {
          console.warn('Share failed:', error);
        }
      }
    }
    
    // Fallback to clipboard
    try {
      await navigator.clipboard.writeText(shareUrl);
      alert('Event link copied to clipboard!');
    } catch (clipboardError) {
      // Final fallback - create a temporary input
      const tempInput = document.createElement('input');
      tempInput.value = shareUrl;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
      alert('Event link copied!');
    }
  };

  if (!event) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="clay-card rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto pointer-events-auto"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25 }}
            >
              {/* Close Button and Delete Button */}
              <div className="absolute top-4 right-4 z-10 flex gap-2">
                {canDelete && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation(); // Prevent modal from closing when delete button is clicked
                      setShowDeleteDialog(true);
                    }}
                    className="w-10 h-10 rounded-full bg-red-500/90 backdrop-blur-sm flex items-center justify-center hover:bg-red-600 transition-colors shadow-lg"
                  >
                    <Trash2 className="w-5 h-5 text-white" />
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="w-10 h-10 rounded-full bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm flex items-center justify-center hover:bg-white dark:hover:bg-slate-800 transition-colors shadow-lg"
                >
                  <X className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                </button>
              </div>

              {/* Event Image */}
              {event.image_url && (
                <div className="relative h-64 md:h-80 rounded-t-3xl overflow-hidden">
                  <img 
                    src={event.image_url} 
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <Badge className={`bg-gradient-to-r ${categoryColors[event.category]} text-white border-none rounded-2xl px-4 py-2 text-base`}>
                      {categoryEmojis[event.category]} {event.category.replace(/_/g, ' ')}
                    </Badge>
                  </div>
                </div>
              )}

              {/* Content */}
              <div className="p-6 md:p-8">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-200 mb-4">
                  {event.title}
                </h2>

                {/* Reactions */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <ThumbsUp className="w-5 h-5 text-blue-500" />
                    <span className="font-medium">{event.interested_count || 0} interested</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <Flame className="w-5 h-5 text-orange-500" />
                    <span className="font-medium">{event.cool_count || 0} cool</span>
                  </div>
                </div>

                {/* Event Details */}
                <div className="space-y-4 mb-6">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-purple-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-gray-800 dark:text-gray-200">
                        {format(parseISO(event.date), "EEEE, MMMM d, yyyy")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-gray-800 dark:text-gray-200">
                        {formatTime(event.time)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-pink-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-gray-800 dark:text-gray-200">
                        {event.location_name}
                      </p>
                      {event.address && (
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {event.address}
                        </p>
                      )}
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.address || event.location_name)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-purple-600 dark:text-purple-400 hover:underline mt-1 inline-flex items-center gap-1"
                      >
                        Get Directions
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  {event.organizer_contact && (
                    <div className="flex items-start gap-3">
                      {event.organizer_contact.includes('@') ? (
                        <Mail className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      ) : (
                        <Phone className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      )}
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Contact Organizer</p>
                        <a
                          href={event.organizer_contact.includes('@') 
                            ? `mailto:${event.organizer_contact}` 
                            : `tel:${event.organizer_contact}`}
                          className="font-medium text-purple-600 dark:text-purple-400 hover:underline"
                        >
                          {event.organizer_contact}
                        </a>
                      </div>
                    </div>
                  )}
                </div>

                {/* Description */}
                {event.description && (
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">
                      About This Event
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-3 flex-wrap">
                  <Button className="clay-button text-white rounded-2xl flex-1 min-w-[200px]">
                    I'm Interested
                  </Button>
                  <Button 
                    variant="outline" 
                    className="rounded-2xl border-2 border-purple-300 dark:border-purple-700 flex-1 min-w-[200px]"
                    onClick={handleShare}
                  >
                    Share Event
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Delete Confirmation Dialog */}
          <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
            <AlertDialogContent className="clay-card rounded-3xl z-[60]">
              <AlertDialogHeader>
                <AlertDialogTitle>Delete Event?</AlertDialogTitle>
                <AlertDialogDescription>
                  Are you sure you want to delete "{event.title}"? This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="rounded-2xl">Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="rounded-2xl bg-red-500 hover:bg-red-600 text-white"
                >
                  {isDeleting ? "Deleting..." : "Delete"}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </>
      )}
    </AnimatePresence>
  );
}
