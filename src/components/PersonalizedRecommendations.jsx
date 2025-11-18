import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Loader2, TrendingUp, Users, Briefcase } from "lucide-react";
import { motion } from "framer-motion";
import EventCard from "./EventCard";

export default function PersonalizedRecommendations({ allEvents, onEventClick, onUpdate }) {
  const [recommendations, setRecommendations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    loadRecommendations();
  }, [allEvents]);

  const loadRecommendations = async () => {
    try {
      const currentUser = await base44.auth.me();
      setUser(currentUser);

      // Gather user behavior data
      const savedEvents = allEvents.filter(e => e.saved_by?.includes(currentUser.email));
      const reactedEvents = allEvents.filter(e => 
        e.reactions?.some(r => r.user_email === currentUser.email)
      );
      const viewedEvents = currentUser.viewed_events || [];
      
      // Extract categories from user interactions
      const interactedCategories = [
        ...savedEvents.map(e => e.category),
        ...reactedEvents.map(e => e.category),
        ...viewedEvents.map(v => v.category)
      ];
      
      const categoryFrequency = interactedCategories.reduce((acc, cat) => {
        acc[cat] = (acc[cat] || 0) + 1;
        return acc;
      }, {});

      // User type specific recommendations context
      const userTypeContext = getUserTypeContext(currentUser.user_type);

      // Build enhanced AI prompt
      const prompt = `Analyze this user's event preferences and recommend 6 event IDs from the provided list.

User Profile:
- User Type: ${currentUser.user_type || 'attendee'} ${userTypeContext}
- Location: ${currentUser.location_preference || currentUser.zipcode || 'Not specified'}
- Saved Events: ${savedEvents.length}
- Top Categories: ${Object.entries(categoryFrequency).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([cat, count]) => `${cat} (${count})`).join(', ')}
- Recent Views: ${viewedEvents.slice(-5).map(v => v.event_id).join(', ')}
- Preferred Event Types: ${currentUser.preferred_categories?.join(', ') || 'Not specified'}

Available Events (JSON):
${JSON.stringify(allEvents.map(e => ({
  id: e.id,
  title: e.title,
  category: e.category,
  location_name: e.location_name,
  date: e.date,
  interested_count: e.interested_count || 0,
  cool_count: e.cool_count || 0,
  is_free: e.is_free,
  age_range: e.age_range,
  keywords: e.keywords || [],
  source_type: e.source_type
})))}

Return ONLY a JSON array of 6 event IDs that would be most relevant to this user. Consider:
1. Their user type and associated preferences (${userTypeContext})
2. Past category preferences and interaction patterns
3. Location proximity
4. Event popularity (interested_count + cool_count)
5. Variety (mix categories but favor user preferences)
6. Exclude events they've already saved
7. Prioritize upcoming events
8. Consider keywords that match user interests
9. Balance between user-posted and AI-discovered events

Exclude these already saved event IDs: ${savedEvents.map(e => e.id).join(', ')}`;

      const response = await base44.integrations.Core.InvokeLLM({
        prompt,
        response_json_schema: {
          type: "object",
          properties: {
            recommended_event_ids: {
              type: "array",
              items: { type: "string" }
            }
          }
        }
      });

      const recommendedIds = response.recommended_event_ids || [];
      const recommendedEvents = allEvents.filter(e => recommendedIds.includes(e.id));
      
      setRecommendations(recommendedEvents);
      setIsLoading(false);
    } catch (error) {
      console.error("Error loading recommendations:", error);
      // Enhanced fallback algorithm
      const fallbackRecs = allEvents
        .filter(e => !e.saved_by?.includes(user?.email))
        .sort((a, b) => {
          const scoreA = (a.interested_count || 0) + (a.cool_count || 0);
          const scoreB = (b.interested_count || 0) + (b.cool_count || 0);
          return scoreB - scoreA;
        })
        .slice(0, 6);
      setRecommendations(fallbackRecs);
      setIsLoading(false);
    }
  };

  const getUserTypeContext = (userType) => {
    switch(userType) {
      case 'organizer':
        return '(Focus on popular, well-attended events to inspire their own event planning)';
      case 'admin':
        return '(Show diverse event types for platform oversight and curation)';
      default:
        return '(Focus on engaging, family-friendly community events)';
    }
  };

  const getUserTypeIcon = (userType) => {
    switch(userType) {
      case 'organizer':
        return <Briefcase className="w-3 h-3 mr-1" />;
      default:
        return <Users className="w-3 h-3 mr-1" />;
    }
  };

  if (!user) return null;

  if (isLoading) {
    return (
      <Card className="clay-card rounded-3xl mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-600" />
            Recommended For You
          </CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-center py-8">
          <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
        </CardContent>
      </Card>
    );
  }

  if (recommendations.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-8"
    >
      <Card className="clay-card rounded-3xl border-2 border-purple-300 dark:border-purple-700">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-600" />
              Recommended For You
            </CardTitle>
            <div className="flex gap-2">
              <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                <TrendingUp className="w-3 h-3 mr-1" />
                AI Powered
              </Badge>
              {user.user_type && (
                <Badge variant="outline" className="border-purple-300">
                  {getUserTypeIcon(user.user_type)}
                  {user.user_type}
                </Badge>
              )}
            </div>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Based on your {user.user_type ? `${user.user_type} profile, ` : ''}saved events, viewing history, and preferences
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recommendations.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <EventCard 
                  event={event} 
                  onUpdate={onUpdate}
                  onClick={() => onEventClick(event)}
                />
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}