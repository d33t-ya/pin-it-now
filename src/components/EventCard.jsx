import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Flame, X, MapPin, Clock, MessageCircle, Calendar, Eye, Share2, DollarSign, Instagram, Bookmark, Trash2, Sparkles, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { format, parseISO, differenceInHours } from "date-fns";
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

const ADMIN_EMAILS = ["lawv159@uw.edu", "deets.ry@gmail.com", "dazaara87@gmail.com", "khalid23@uw.edu", "aracelixdaza@gmail.com", "whatlife67@gmail.com", "solimpola@gmail.com", "bhuang97@uw.edu"];

// LOGIN DISABLED - set to true to disable
const LOGIN_DISABLED = false;

const categoryIcons = {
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

const categoryColors = {
  pet_friendly: "bg-green-100 text-green-800 border-green-200",
  music: "bg-purple-100 text-purple-800 border-purple-200",
  food: "bg-orange-100 text-orange-800 border-orange-200",
  garage_sale: "bg-pink-100 text-pink-800 border-pink-200",
  religious: "bg-blue-100 text-blue-800 border-blue-200",
  sports: "bg-red-100 text-red-800 border-red-200",
  arts: "bg-indigo-100 text-indigo-800 border-indigo-200",
  community: "bg-teal-100 text-teal-800 border-teal-200",
  other: "bg-gray-100 text-gray-800 border-gray-200"
};

const ageRangeLabels = {
  "all_ages": "All Ages",
  "family_friendly": "Family Friendly",
  "13+": "Ages 13+",
  "18+": "Ages 18+",
  "21+": "Ages 21+"
};

function formatTime(time24) {
  if (!time24) return "";
  const [hours, minutes] = time24.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minutes} ${ampm}`;
}

export default function EventCard({ event, onUpdate, onClick }) {
  const [isReacting, setIsReacting] = useState(false);
  const [userReaction, setUserReaction] = useState(null);
  const [isSaved, setIsSaved] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [canDelete, setCanDelete] = useState(false);
  const [currentUserEmail, setCurrentUserEmail] = useState(null);
  const [hasTrackedView, setHasTrackedView] = useState(false);

  React.useEffect(() => {
    if (!LOGIN_DISABLED) {
      checkIfSaved();
      checkDeletePermission();
    }
  }, [event]);

  const checkIfSaved = async () => {
    try {
      const user = await base44.auth.me();
      setCurrentUserEmail(user.email);
      setIsSaved(event.saved_by?.includes(user.email));
      
      const userReactionObj = event.reactions?.find(r => r.user_email === user.email);
      setUserReaction(userReactionObj?.reaction || null);
    } catch (error) {
      // User not logged in
    }
  };

  const checkDeletePermission = async () => {
    try {
      const user = await base44.auth.me();
      const isAdmin = user.role === 'admin' || ADMIN_EMAILS.includes(user.email);
      const isCreator = event.created_by === user.email;
      
      setCanDelete(isAdmin || isCreator);
    } catch (error) {
      setCanDelete(false);
    }
  };

  const trackView = async () => {
    if (hasTrackedView || LOGIN_DISABLED) return;
    
    try {
      const user = await base44.auth.me();
      
      // Update event view count
      const uniqueViewers = event.unique_viewers || [];
      const isUniqueView = !uniqueViewers.includes(user.email);
      
      const updatedEventData = {
        view_count: (event.view_count || 0) + 1,
      };

      if (isUniqueView) {
        updatedEventData.unique_viewers = [...uniqueViewers, user.email];
      } else {
        updatedEventData.repeat_viewers = (event.repeat_viewers || 0) + 1;
      }
      
      await base44.entities.Event.update(event.id, updatedEventData);

      // Update user's viewing history
      const viewedEvents = user.viewed_events || [];
      const newView = {
        event_id: event.id,
        viewed_at: new Date().toISOString(),
        category: event.category
      };
      
      // Keep only last 50 views
      const updatedViews = [newView, ...viewedEvents].slice(0, 50);
      
      await base44.auth.updateMe({
        viewed_events: updatedViews
      });
      
      setHasTrackedView(true);
    } catch (error) {
      // User not logged in, skip tracking
    }
  };

  const handleCardClick = (e) => {
    trackView();
    if (onClick) onClick(e);
  };

  const handleReaction = async (reactionType, e) => {
    e.stopPropagation();
    
    if (LOGIN_DISABLED) {
      toast.error("Login is temporarily disabled");
      return;
    }
    
    setIsReacting(true);
    try {
      const user = await base44.auth.me();
      
      const reactions = event.reactions || [];
      const existingReaction = reactions.find(r => r.user_email === user.email);

      let newReactions;
      let updates = {
        cool_count: event.cool_count || 0,
        never_count: event.never_count || 0
      };

      if (existingReaction) {
        if (existingReaction.reaction === 'cool') updates.cool_count--;
        if (existingReaction.reaction === 'never') updates.never_count--;

        if (existingReaction.reaction === reactionType) {
          newReactions = reactions.filter(r => r.user_email !== user.email);
          setUserReaction(null);
        } else {
          newReactions = reactions.map(r => 
            r.user_email === user.email 
              ? { ...r, reaction: reactionType }
              : r
          );
          if (reactionType === 'cool') updates.cool_count++;
          if (reactionType === 'never') updates.never_count++;
          setUserReaction(reactionType);
        }
      } else {
        newReactions = [...reactions, { user_email: user.email, reaction: reactionType }];
        if (reactionType === 'cool') updates.cool_count++;
        if (reactionType === 'never') updates.never_count++;
        setUserReaction(reactionType);
      }

      await base44.entities.Event.update(event.id, {
        ...updates,
        reactions: newReactions
      });

      if (onUpdate) onUpdate();
    } catch (error) {
      console.error("Error updating reaction:", error);
      toast.error("Please log in to react to events");
      base44.auth.redirectToLogin(window.location.pathname);
    }
    setIsReacting(false);
  };

  const handleSaveEvent = async (e) => {
    e.stopPropagation();
    
    if (LOGIN_DISABLED) {
      toast.error("Login is temporarily disabled");
      return;
    }

    try {
      const user = await base44.auth.me();
      const savedBy = event.saved_by || [];
      
      let newSavedBy;
      if (isSaved) {
        newSavedBy = savedBy.filter(email => email !== user.email);
        setIsSaved(false);
        toast.success("Event removed from saved");
      } else {
        newSavedBy = [...savedBy, user.email];
        setIsSaved(true);
        toast.success("Event saved! View it in My Events");
      }

      await base44.entities.Event.update(event.id, {
        saved_by: newSavedBy
      });

      if (onUpdate) onUpdate();
    } catch (error) {
      console.error("Error saving event:", error);
      toast.error("Please log in to save events");
      base44.auth.redirectToLogin(window.location.pathname);
    }
  };

  const handleShare = async (e) => {
    e.stopPropagation();
    const shareUrl = `${window.location.origin}${window.location.pathname}?event=${event.id}`;
    
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast.success("Event link copied to clipboard!");
    } catch (clipboardError) {
      const tempInput = document.createElement('input');
      tempInput.value = shareUrl;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
      toast.success("Event link copied!");
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await base44.entities.Event.delete(event.id);
      toast.success("Event deleted successfully");
      if (onUpdate) onUpdate();
      setShowDeleteDialog(false);
    } catch (error) {
      console.error("Error deleting event:", error);
      toast.error("Failed to delete event");
    }
    setIsDeleting(false);
  };

  const getTimeUntil = () => {
    try {
      const eventDate = new Date(`${event.date}T${event.time}`);
      const now = new Date();
      const hours = differenceInHours(eventDate, now);
      
      if (hours < 0) return "Started";
      if (hours < 1) return "Starting soon!";
      if (hours < 24) return `In ${hours}h`;
      return `In ${Math.floor(hours / 24)}d`;
    } catch {
      return "Soon";
    }
  };

  const isAIEvent = event.source_type === 'ai';

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -5 }}
        transition={{ duration: 0.3 }}
        onClick={handleCardClick}
        className="cursor-pointer event-card-glow"
      >
        <Card className="clay-card glossy rounded-3xl overflow-hidden border-none h-full">
          {/* Only show image for non-AI events */}
          {event.image_url && !isAIEvent && (
            <div className="relative h-48 overflow-hidden">
              <img 
                src={event.image_url} 
                alt={event.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 right-3 flex flex-col gap-2">
                <Badge className={`${categoryColors[event.category]} border rounded-2xl px-3 py-1`}>
                  {categoryIcons[event.category]} {event.category.replace(/_/g, ' ')}
                </Badge>
              </div>
              <div className="absolute top-3 left-3 flex flex-col gap-2">
                <Badge className="bg-[#1a4161] text-[#fff3d2] border-none rounded-2xl px-3 py-1 backdrop-blur-sm">
                  <Clock className="w-3 h-3 mr-1" />
                  {getTimeUntil()}
                </Badge>
                {event.is_free ? (
                  <Badge className="bg-green-500/90 text-white border-none rounded-2xl px-3 py-1 backdrop-blur-sm">
                    FREE
                  </Badge>
                ) : (
                  <Badge className="bg-blue-500/90 text-white border-none rounded-2xl px-3 py-1 backdrop-blur-sm">
                    <DollarSign className="w-3 h-3 mr-1" />
                    ${event.price}
                  </Badge>
                )}
              </div>
              <div className="absolute bottom-3 left-3 flex gap-2">
                {event.age_range === "family_friendly" && (
                  <Badge className="bg-[#1177b6]/90 text-white border-none rounded-2xl px-3 py-1 backdrop-blur-sm">
                    Family Friendly
                  </Badge>
                )}
              </div>
            </div>
          )}

          <CardHeader className="pb-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-xl font-bold text-[#1a4161] dark:text-[#fff3d2] line-clamp-2">
                    {event.title}
                  </h3>
                </div>
                {isAIEvent && (
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge className={`${categoryColors[event.category]} border rounded-2xl px-3 py-1`}>
                      {categoryIcons[event.category]} {event.category.replace(/_/g, ' ')}
                    </Badge>
                    <Badge className="bg-[#134766] text-[#fff3d2] border-none rounded-2xl px-3 py-1">
                      <Sparkles className="w-3 h-3 mr-1" />
                      AI-Verified
                    </Badge>
                  </div>
                )}
              </div>
              {canDelete && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowDeleteDialog(true);
                  }}
                  className="rounded-2xl flex-shrink-0 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              )}
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="space-y-2 text-sm text-[#1a4161] dark:text-[#fff3d2]">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#134766]" />
                <span>{event.location_name}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#134766]" />
                <span>{format(parseISO(event.date), "MMM d, yyyy")} at {formatTime(event.time)}</span>
              </div>
              {!isAIEvent && (
                <div className="flex items-center gap-2 text-xs">
                  <Eye className="w-3 h-3 text-gray-400" />
                  <span>{event.view_count || 0} views</span>
                </div>
              )}
            </div>

            {event.description && (
              <p className="text-sm text-[#1a4161] dark:text-[#fff3d2] line-clamp-3">
                {event.description}
              </p>
            )}

            {/* Button - External Link for AI events, Save for others */}
            {isAIEvent && event.external_url ? (
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  window.open(event.external_url, '_blank');
                }}
                className="w-full clay-button glossy rounded-2xl"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                View Official Event Page
              </Button>
            ) : (
              <Button
                onClick={handleSaveEvent}
                className={`w-full rounded-2xl glossy ${
                  isSaved 
                    ? 'clay-button' 
                    : 'bg-[#134766] hover:bg-[#1a4161] text-[#fff3d2]'
                }`}
              >
                <Bookmark className={`w-4 h-4 mr-2 ${isSaved ? 'fill-current' : ''}`} />
                {isSaved ? 'Saved' : 'Save Event'}
              </Button>
            )}

            {/* Interactions - Only for non-AI events */}
            {!isAIEvent && (
              <div className="flex items-center gap-2 pt-2 flex-wrap">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => handleReaction('cool', e)}
                  disabled={isReacting}
                  className={`rounded-2xl ${userReaction === 'cool' ? 'bg-orange-100 dark:bg-orange-900/30' : ''}`}
                >
                  <Flame className={`w-4 h-4 mr-1 ${userReaction === 'cool' ? 'text-orange-600 fill-orange-600' : ''}`} />
                  {event.cool_count || 0}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => handleReaction('never', e)}
                  disabled={isReacting}
                  className={`rounded-2xl ${userReaction === 'never' ? 'bg-red-100 dark:bg-red-900/30' : ''}`}
                >
                  <X className={`w-4 h-4 mr-1 ${userReaction === 'never' ? 'text-red-600' : ''}`} />
                  {event.never_count || 0}
                </Button>
                
                <Button
                  variant="ghost"
                  size="sm"
                  className="rounded-2xl ml-auto"
                  onClick={handleShare}
                >
                  <Share2 className="w-4 h-4" />
                </Button>
                
                {event.organizer_contact && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="rounded-2xl"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (event.organizer_contact.includes('@')) {
                        window.location.href = `mailto:${event.organizer_contact}`;
                      } else {
                        window.location.href = `tel:${event.organizer_contact}`;
                      }
                    }}
                  >
                    <MessageCircle className="w-4 h-4" />
                  </Button>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent className="clay-card rounded-3xl">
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
  );
}