import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Eye, Flame, MapPin, Calendar, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { format, parseISO } from "date-fns";

function formatTime(time24) {
  if (!time24) return "";
  const [hours, minutes] = time24.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minutes} ${ampm}`;
}

export default function TrendingEvents({ events, onEventClick }) {
  // Calculate trending score based on views, reactions, and recency
  const trendingEvents = events
    .map(event => {
      const viewScore = (event.view_count || 0) * 1;
      const reactionScore = ((event.cool_count || 0) * 2) + ((event.interested_count || 0) * 1.5);
      const saveScore = (event.saved_by?.length || 0) * 3;
      const recencyScore = (() => {
        try {
          const eventDate = new Date(`${event.date}T${event.time || '00:00'}`);
          const now = new Date();
          const daysUntil = Math.ceil((eventDate - now) / (1000 * 60 * 60 * 24));
          if (daysUntil < 0) return 0;
          if (daysUntil <= 7) return 10;
          if (daysUntil <= 14) return 5;
          return 2;
        } catch {
          return 0;
        }
      })();
      
      const trendingScore = viewScore + reactionScore + saveScore + recencyScore;
      return { ...event, trendingScore };
    })
    .filter(e => e.trendingScore > 0)
    .sort((a, b) => b.trendingScore - a.trendingScore)
    .slice(0, 5);

  if (trendingEvents.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-8"
    >
      <Card className="clay-card rounded-3xl border-2 border-orange-300 dark:border-orange-700">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-orange-600" />
              Trending Near You
            </CardTitle>
            <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
              Hot Right Now 🔥
            </Badge>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Most popular events based on views, reactions, and upcoming dates
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {trendingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => onEventClick(event)}
                className="p-4 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-2xl cursor-pointer hover:shadow-lg transition-all hover:scale-[1.02] border border-orange-200 dark:border-orange-800"
              >
                <div className="flex items-start gap-4">
                  {/* Ranking Badge */}
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                    index === 0 ? 'bg-gradient-to-br from-yellow-400 to-orange-500' :
                    index === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-400' :
                    index === 2 ? 'bg-gradient-to-br from-orange-400 to-amber-600' :
                    'bg-gradient-to-br from-orange-300 to-red-400'
                  }`}>
                    {index + 1}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2 line-clamp-1">
                      {event.title}
                    </h4>
                    
                    <div className="flex flex-wrap gap-2 text-xs text-gray-600 dark:text-gray-400 mb-2">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        <span className="line-clamp-1">{event.location_name}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>{format(parseISO(event.date), "MMM d")} • {formatTime(event.time)}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-xs">
                      <div className="flex items-center gap-1">
                        <Eye className="w-3 h-3 text-gray-500" />
                        <span>{event.view_count || 0}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Flame className="w-3 h-3 text-orange-600" />
                        <span>{event.cool_count || 0}</span>
                      </div>
                      {event.source_type === 'ai' && event.external_url && (
                        <a
                          href={event.external_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:underline ml-auto"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span>Official Page</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {event.image_url && (
                    <img 
                      src={event.image_url} 
                      alt={event.title}
                      className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                    />
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}