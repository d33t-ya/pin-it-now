import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Loader2, CheckCircle, Tag, Zap } from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

export default function AIEventEnhancer() {
  const queryClient = useQueryClient();
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0 });
  const [enhancedCount, setEnhancedCount] = useState(0);

  const { data: events = [], isLoading } = useQuery({
    queryKey: ['events-for-enhancement'],
    queryFn: () => base44.entities.Event.list('-created_date', 100),
  });

  // Find events that need enhancement (missing keywords or poor categorization)
  const eventsNeedingEnhancement = events.filter(e => 
    !e.keywords || e.keywords.length < 3 || !e.category || e.category === 'other'
  );

  const enhanceEvent = async (event) => {
    const prompt = `Analyze this event and provide enhanced categorization and keywords for better searchability.

Event Details:
- Title: ${event.title}
- Description: ${event.description || 'No description'}
- Location: ${event.location_name}
- Current Category: ${event.category}
- Age Range: ${event.age_range}
- Is Free: ${event.is_free}
- Pet Friendly: ${event.is_pet_friendly}

Task: Return a JSON object with:
1. "category" - Select the BEST category from: pet_friendly, music, food, garage_sale, religious, sports, arts, community, other
2. "keywords" - Array of 8-12 searchable keywords/phrases that describe this event
3. "suggested_age_range" - Verify or suggest better age_range: all_ages, family_friendly, 13+, 18+, 21+
4. "is_family_friendly" - Boolean indicating if this is appropriate for families with children

Consider:
- Event content, tone, and activities
- Location type and venue
- Time of day and duration
- Target audience signals in title/description`;

    try {
      const response = await base44.integrations.Core.InvokeLLM({
        prompt,
        response_json_schema: {
          type: "object",
          properties: {
            category: { type: "string" },
            keywords: { 
              type: "array",
              items: { type: "string" }
            },
            suggested_age_range: { type: "string" },
            is_family_friendly: { type: "boolean" }
          }
        }
      });

      // Update the event with AI enhancements
      await base44.entities.Event.update(event.id, {
        category: response.category || event.category,
        keywords: response.keywords || [],
        age_range: response.suggested_age_range || event.age_range,
        // Store family-friendly flag in a custom field if needed
      });

      return { success: true, event: event.id, enhancements: response };
    } catch (error) {
      console.error(`Error enhancing event ${event.id}:`, error);
      return { success: false, event: event.id, error: error.message };
    }
  };

  const enhanceAllEvents = async () => {
    setIsEnhancing(true);
    setProgress({ current: 0, total: eventsNeedingEnhancement.length });
    setEnhancedCount(0);

    let successCount = 0;

    for (let i = 0; i < eventsNeedingEnhancement.length; i++) {
      const event = eventsNeedingEnhancement[i];
      setProgress({ current: i + 1, total: eventsNeedingEnhancement.length });

      const result = await enhanceEvent(event);
      if (result.success) {
        successCount++;
        setEnhancedCount(successCount);
      }

      // Small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 500));
    }

    setIsEnhancing(false);
    queryClient.invalidateQueries(['events-for-enhancement']);
    queryClient.invalidateQueries(['events']);
    
    toast.success(`Enhanced ${successCount} events with AI categorization and keywords!`);
  };

  const enhanceSingleEvent = async (event) => {
    toast.info(`Enhancing "${event.title}"...`);
    const result = await enhanceEvent(event);
    
    if (result.success) {
      queryClient.invalidateQueries(['events-for-enhancement']);
      queryClient.invalidateQueries(['events']);
      toast.success(`Enhanced "${event.title}" successfully!`);
    } else {
      toast.error(`Failed to enhance event: ${result.error}`);
    }
  };

  return (
    <Card className="clay-card rounded-3xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-purple-600" />
          AI Event Enhancement
        </CardTitle>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Automatically improve categorization, tagging, and searchability using AI
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-2xl">
            <p className="text-2xl font-bold text-blue-600">{events.length}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Total Events</p>
          </div>
          <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-2xl">
            <p className="text-2xl font-bold text-orange-600">{eventsNeedingEnhancement.length}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Need Enhancement</p>
          </div>
          <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-2xl">
            <p className="text-2xl font-bold text-green-600">{events.length - eventsNeedingEnhancement.length}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Well Categorized</p>
          </div>
        </div>

        {/* Enhancement Features */}
        <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-2xl">
          <h4 className="font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-purple-600" />
            AI Enhancement Features
          </h4>
          <div className="grid md:grid-cols-2 gap-2 text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span>Smart categorization</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span>Keyword extraction (8-12 per event)</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span>Age range verification</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span>Family-friendly detection</span>
            </div>
          </div>
        </div>

        {/* Bulk Enhancement */}
        {eventsNeedingEnhancement.length > 0 && (
          <div className="space-y-3">
            <Button
              onClick={enhanceAllEvents}
              disabled={isEnhancing}
              className="clay-button text-white rounded-2xl w-full"
            >
              {isEnhancing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Enhancing {progress.current} / {progress.total}
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Enhance All {eventsNeedingEnhancement.length} Events
                </>
              )}
            </Button>

            {isEnhancing && (
              <div className="space-y-2">
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all"
                    style={{ width: `${(progress.current / progress.total) * 100}%` }}
                  />
                </div>
                <p className="text-sm text-center text-gray-600 dark:text-gray-400">
                  Enhanced {enhancedCount} events successfully
                </p>
              </div>
            )}
          </div>
        )}

        {/* Events Needing Enhancement */}
        {!isEnhancing && eventsNeedingEnhancement.length > 0 && (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            <h4 className="font-semibold text-sm">Events Needing Enhancement:</h4>
            <AnimatePresence>
              {eventsNeedingEnhancement.slice(0, 20).map((event) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-3 border border-gray-200 dark:border-gray-700 rounded-2xl bg-white dark:bg-gray-800"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <h5 className="font-medium text-sm truncate">{event.title}</h5>
                      <div className="flex gap-2 mt-1 flex-wrap">
                        <Badge variant="outline" className="text-xs">
                          {event.category || 'No category'}
                        </Badge>
                        {(!event.keywords || event.keywords.length === 0) && (
                          <Badge variant="outline" className="text-xs text-orange-600">
                            <Tag className="w-3 h-3 mr-1" />
                            No keywords
                          </Badge>
                        )}
                        {event.keywords && event.keywords.length > 0 && (
                          <Badge variant="outline" className="text-xs text-blue-600">
                            {event.keywords.length} keywords
                          </Badge>
                        )}
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => enhanceSingleEvent(event)}
                      className="rounded-2xl flex-shrink-0"
                    >
                      <Sparkles className="w-3 h-3 mr-1" />
                      Enhance
                    </Button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {eventsNeedingEnhancement.length === 0 && (
          <div className="text-center py-12">
            <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
            <p className="text-gray-500">All events are well categorized and tagged!</p>
            <p className="text-sm text-gray-400 mt-1">New events will be automatically enhanced</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}