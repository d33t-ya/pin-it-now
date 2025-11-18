import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, CheckCircle, Globe, Shield, Zap, Calendar } from "lucide-react";
import { motion } from "framer-motion";

export default function AIAggregationInstructions() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-6"
    >
      <Card className="clay-card rounded-3xl border-2 border-blue-300 dark:border-blue-700">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-blue-600" />
            <div>
              <CardTitle className="text-2xl">AI Event Discovery System</CardTitle>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Automatically find and post family-friendly events from across the internet
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* How it Works */}
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-2xl">
            <h4 className="font-semibold mb-3 flex items-center gap-2">
              <Zap className="w-5 h-5 text-blue-600" />
              How It Works
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-3">
                <Globe className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">1. Web Discovery (100-mile radius)</p>
                  <p className="text-gray-600 dark:text-gray-400">
                    AI scans Eventbrite, Meetup, Facebook Events, local calendars, and more
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">2. Safety Verification</p>
                  <p className="text-gray-600 dark:text-gray-400">
                    Every event is analyzed for family-friendliness and appropriateness
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">3. Content Generation</p>
                  <p className="text-gray-600 dark:text-gray-400">
                    AI writes clear event descriptions, extracts keywords, and categorizes
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">4. Auto-Publishing</p>
                  <p className="text-gray-600 dark:text-gray-400">
                    Events with 80+ safety score are published immediately as "AI-Recommended"
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">5. Auto-Cleanup</p>
                  <p className="text-gray-600 dark:text-gray-400">
                    Past AI events are automatically removed to keep the platform fresh
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* What Gets Posted */}
          <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-2xl">
            <h4 className="font-semibold mb-3 text-green-800 dark:text-green-400">
              ✓ Events That Get Auto-Posted
            </h4>
            <div className="grid md:grid-cols-2 gap-2 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Community festivals & fairs</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Family-friendly concerts</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Food markets & tastings</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Sports games & activities</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Art exhibitions & theater</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Pet-friendly gatherings</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Educational workshops</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Charity & volunteer events</span>
              </div>
            </div>
          </div>

          {/* Display on Discover */}
          <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-2xl">
            <h4 className="font-semibold mb-3 text-purple-800 dark:text-purple-400">
              📍 How Events Appear on Discover Page
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                  1st Priority
                </Badge>
                <span>Organizer-posted events (shown as "Sponsored Content")</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
                  <Sparkles className="w-3 h-3 mr-1" />
                  2nd Priority
                </Badge>
                <span>AI-discovered events (marked "AI-Recommended")</span>
              </div>
              <p className="text-gray-600 dark:text-gray-400 pl-24">
                Each AI event includes a link to the official event page
              </p>
            </div>
          </div>

          {/* Next Steps */}
          <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-2xl border-2 border-yellow-300 dark:border-yellow-700">
            <h4 className="font-semibold mb-2 text-yellow-800 dark:text-yellow-400">
              🚀 Ready to Start?
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Go to the <strong>AI Aggregation</strong> tab, configure your location and radius (default: 100 miles), 
              then click <strong>"Start Discovery Scan"</strong>. The AI will begin finding events immediately!
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}