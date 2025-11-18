import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Loader2, Sparkles, CheckCircle, AlertCircle, MapPin, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

export default function EventAggregation() {
  const [location, setLocation] = useState("Seattle, WA");
  const [radius, setRadius] = useState(50);
  const [dateRange, setDateRange] = useState(30);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResults, setScanResults] = useState(null);

  const handleStartScan = async () => {
    setIsScanning(true);
    setScanResults(null);

    try {
      toast.info("Starting event discovery scan...", {
        description: "This may take 1-3 minutes"
      });

      const response = await base44.functions.invoke('discoverEvents', {
        location,
        radius,
        dateRange
      });

      if (response.data.success) {
        setScanResults(response.data);
        toast.success(`✅ Discovery complete!`, {
          description: `${response.data.saved} new events added, ${response.data.duplicates} duplicates skipped`
        });
      } else {
        throw new Error(response.data.error || "Discovery failed");
      }
    } catch (error) {
      console.error("Scan error:", error);
      toast.error("Discovery scan failed", {
        description: error.message
      });
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card className="clay-card rounded-3xl">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-purple-600" />
            <CardTitle>Continuous AI Event Discovery</CardTitle>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Automatically find, analyze, and post family-friendly events from across the web
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Configuration */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label className="text-gray-700 dark:text-gray-300">Location</Label>
              <div className="flex items-center gap-2 mt-2">
                <MapPin className="w-4 h-4 text-gray-500" />
                <Input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Seattle, WA"
                  className="rounded-2xl" />

              </div>
            </div>

            <div>
              <Label className="text-gray-700 dark:text-gray-300">
                Search Radius (miles)
              </Label>
              <Input
                type="number"
                value={radius}
                onChange={(e) => setRadius(parseInt(e.target.value))}
                className="rounded-2xl mt-2" />

            </div>
          </div>

          <div>
            <Label className="text-gray-700 dark:text-gray-300">Date Range</Label>
            <div className="flex items-center gap-2 mt-2">
              <Calendar className="w-4 h-4 text-gray-500" />
              <Input
                type="text"
                value={`Next ${dateRange} Days`}
                onChange={(e) => {
                  const match = e.target.value.match(/\d+/);
                  if (match) setDateRange(parseInt(match[0]));
                }}
                className="rounded-2xl" />

            </div>
          </div>

          {/* System Capabilities */}
          <div className="bg-purple-50 dark:bg-purple-900/20 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-purple-600" />
              <h3 className="font-semibold text-gray-800 dark:text-gray-200">
                System Capabilities
              </h3>
            </div>
            <div className="grid md:grid-cols-2 gap-3">
              {[
              "Web scraping & API integration",
              "Safety analysis & filtering",
              "Keyword extraction",
              "Smart categorization",
              "Duplicate prevention",
              "Auto-publish verified events"].
              map((capability, index) =>
              <div key={index} className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300">{capability}</span>
                </div>
              )}
            </div>
          </div>

          {/* Start Scan Button */}
          <Button
            onClick={handleStartScan}
            disabled={isScanning} className="bg-teal-400 text-white px-4 py-6 text-lg font-medium rounded-2xl inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow hover:bg-primary/90 h-9 w-full clay-button">


            {isScanning ?
            <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Scanning...
              </> :

            <>
                <Sparkles className="w-5 h-5 mr-2" />
                Start Discovery Scan
              </>
            }
          </Button>

          {/* Scan Results */}
          <AnimatePresence>
            {scanResults &&
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4">

                <div className="grid md:grid-cols-4 gap-4">
                  <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-blue-600">{scanResults.discovered}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Discovered</div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-green-600">{scanResults.saved}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Added</div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800">
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-yellow-600">{scanResults.duplicates}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Duplicates</div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800">
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-red-600">{scanResults.cleaned}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Cleaned</div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Event List */}
                {scanResults.events && scanResults.events.length > 0 &&
              <Card className="clay-card rounded-2xl">
                    <CardHeader>
                      <CardTitle className="text-lg">Newly Added Events</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {scanResults.events.map((event, index) =>
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-xl">

                            <div className="flex-1">
                              <div className="font-semibold text-gray-800 dark:text-gray-200">
                                {event.title}
                              </div>
                              <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                                {event.date} • {event.location}
                              </div>
                            </div>
                            {event.url &&
                      <a
                        href={event.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-700 text-xs">

                                View →
                              </a>
                      }
                          </div>
                    )}
                      </div>
                    </CardContent>
                  </Card>
              }
              </motion.div>
            }
          </AnimatePresence>
        </CardContent>
      </Card>
    </div>);

}