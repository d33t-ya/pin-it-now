import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Map, List, Search, Sparkles, ArrowUpDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import EventCard from "../components/EventCard";
import EventFilters from "../components/EventFilters";
import InteractiveMap from "../components/InteractiveMap";
import AdPlaceholder from "../components/AdPlaceholder";
import AnimatedFigure from "../components/AnimatedFigure";
import EventDetailModal from "../components/EventDetailModal";
import PersonalizedRecommendations from "../components/PersonalizedRecommendations";
import TrendingEvents from "../components/TrendingEvents";
import { motion } from "framer-motion";

// Helper function to calculate distance between two points (Haversine formula)
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 3959; // Earth's radius in miles
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

export default function Discover() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [dateRange, setDateRange] = useState({ from: "", to: "" });
  const [priceFilter, setPriceFilter] = useState("all");
  const [ageRangeFilter, setAgeRangeFilter] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  
  // Default user location (Bothell area)
  const userLocation = { lat: 47.7523, lon: -122.2054 };

  const { data: events, isLoading, refetch } = useQuery({
    queryKey: ['events'],
    queryFn: () => base44.entities.Event.list("-created_date"),
    initialData: [],
  });

  const filteredEvents = events.filter(event => {
    // Category filter
    const categoryMatch = selectedCategory === "all" || event.category === selectedCategory;
    
    // Search filter
    const searchMatch = searchQuery === "" || 
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.location_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.address?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.keywords?.some(k => k.toLowerCase().includes(searchQuery.toLowerCase()));
    
    // Date range filter
    let dateMatch = true;
    if (dateRange.from || dateRange.to) {
      const eventDate = new Date(event.date);
      if (dateRange.from) {
        dateMatch = eventDate >= new Date(dateRange.from);
      }
      if (dateRange.to && dateMatch) {
        dateMatch = eventDate <= new Date(dateRange.to);
      }
    }
    
    // Price filter
    let priceMatch = true;
    if (priceFilter === "free") {
      priceMatch = event.is_free === true;
    } else if (priceFilter === "paid") {
      priceMatch = event.is_free === false;
    }
    
    // Age range filter
    let ageMatch = true;
    if (ageRangeFilter !== "all") {
      ageMatch = event.age_range === ageRangeFilter;
    }
    
    return categoryMatch && searchMatch && dateMatch && priceMatch && ageMatch;
  });

  // Add distance to events for sorting
  const eventsWithDistance = filteredEvents.map(event => {
    let eventDistance = 0;
    if (event.latitude && event.longitude) {
      eventDistance = calculateDistance(
        userLocation.lat,
        userLocation.lon,
        event.latitude,
        event.longitude
      );
    }
    return { ...event, distance: eventDistance };
  });

  // Sort events based on sortBy selection
  let sortedEvents = [...eventsWithDistance];
  
  if (sortBy === "date-asc") {
    sortedEvents.sort((a, b) => new Date(a.date) - new Date(b.date));
  } else if (sortBy === "date-desc") {
    sortedEvents.sort((a, b) => new Date(b.date) - new Date(a.date));
  } else if (sortBy === "popularity") {
    sortedEvents.sort((a, b) => {
      const aPopularity = (a.view_count || 0) + ((a.saved_by?.length || 0) * 2) + ((a.cool_count || 0) * 1.5);
      const bPopularity = (b.view_count || 0) + ((b.saved_by?.length || 0) * 2) + ((b.cool_count || 0) * 1.5);
      return bPopularity - aPopularity;
    });
  } else if (sortBy === "distance") {
    sortedEvents.sort((a, b) => a.distance - b.distance);
  } else {
    // Default: Organizer events first, then AI events, then others
    const organizerEvents = sortedEvents.filter(e => e.source_type === 'user' && e.created_by);
    const aiEvents = sortedEvents.filter(e => e.source_type === 'ai');
    const otherEvents = sortedEvents.filter(e => !e.source_type || (e.source_type === 'user' && !e.created_by));
    sortedEvents = [...organizerEvents, ...aiEvents, ...otherEvents];
  }

  // Separate by type for display sections
  const organizerEvents = sortedEvents.filter(e => e.source_type === 'user' && e.created_by);
  const aiEvents = sortedEvents.filter(e => e.source_type === 'ai');
  const otherEvents = sortedEvents.filter(e => !e.source_type || (e.source_type === 'user' && !e.created_by));

  const handleEventClick = (event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen p-4 md:p-8 relative">
      {/* Animated Figures */}
      <AnimatedFigure 
        type="cheer" 
        className="absolute top-20 right-10 w-24 h-32 hidden xl:block pointer-events-none" 
      />
      <AnimatedFigure 
        type="dance" 
        className="absolute bottom-40 left-10 w-20 h-28 hidden xl:block pointer-events-none" 
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-2 text-gray-800 dark:text-gray-200">
            Discover Events
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Find amazing local events happening around you
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          className="mb-4"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search events, locations, or cities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 clay-card rounded-2xl border-none h-12 text-base"
            />
          </div>
        </motion.div>

        {/* Filters - Right below search bar */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <EventFilters
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            dateRange={dateRange}
            onDateRangeChange={setDateRange}
            priceFilter={priceFilter}
            onPriceFilterChange={setPriceFilter}
            ageRangeFilter={ageRangeFilter}
            onAgeRangeFilterChange={setAgeRangeFilter}
          />
        </motion.div>

        {/* Results Count and Sort */}
        <motion.div
          className="mb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Showing {sortedEvents.length} event{sortedEvents.length !== 1 ? 's' : ''}
            </p>
            <div className="flex gap-2 flex-wrap">
              {organizerEvents.length > 0 && (
                <Badge variant="outline" className="border-purple-300">
                  {organizerEvents.length} Sponsored
                </Badge>
              )}
              {aiEvents.length > 0 && (
                <Badge variant="outline" className="border-blue-300">
                  <Sparkles className="w-3 h-3 mr-1" />
                  {aiEvents.length} AI-Recommended
                </Badge>
              )}
            </div>
          </div>
          
          {/* Sort Dropdown */}
          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-4 h-4 text-gray-500" />
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px] rounded-2xl clay-card border-none">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="default">Default</SelectItem>
                <SelectItem value="date-asc">Date (Earliest)</SelectItem>
                <SelectItem value="date-desc">Date (Latest)</SelectItem>
                <SelectItem value="popularity">Popularity</SelectItem>
                <SelectItem value="distance">Distance</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </motion.div>

        {/* Ad Placeholder - Sidebar Style */}
        <div className="mb-6">
          <AdPlaceholder variant="sidebar" />
        </div>

        {/* Tabs */}
        <Tabs defaultValue="feed" className="w-full">
          <TabsList className="clay-card rounded-2xl mb-6 p-1">
            <TabsTrigger value="feed" className="rounded-xl data-[state=active]:clay-button data-[state=active]:text-white">
              <List className="w-4 h-4 mr-2" />
              Feed
            </TabsTrigger>
            <TabsTrigger value="map" className="rounded-xl data-[state=active]:clay-button data-[state=active]:text-white">
              <Map className="w-4 h-4 mr-2" />
              Map
            </TabsTrigger>
          </TabsList>

          {/* Feed View */}
          <TabsContent value="feed">
            {isLoading ? (
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
              </div>
            ) : sortedEvents.length === 0 ? (
              <motion.div
                className="clay-card rounded-3xl p-12 text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <p className="text-xl text-gray-600 dark:text-gray-400">
                  No events found. Try adjusting your filters!
                </p>
              </motion.div>
            ) : sortBy === "default" ? (
              <div className="space-y-8">
                {/* 1. Sponsored Content Section - FIRST */}
                {organizerEvents.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                        Sponsored Content
                      </Badge>
                      <p className="text-sm text-gray-500">Community organizers near you</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {organizerEvents.map((event, index) => (
                        <motion.div
                          key={event.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <EventCard 
                            event={event} 
                            onUpdate={refetch}
                            onClick={() => handleEventClick(event)}
                          />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 2. Personalized Recommendations - SECOND */}
                <PersonalizedRecommendations
                  allEvents={events}
                  onEventClick={handleEventClick}
                  onUpdate={refetch}
                />

                {/* 3. Trending Events - THIRD */}
                <TrendingEvents
                  events={events}
                  onEventClick={handleEventClick}
                />

                {/* AI-Recommended Events Section */}
                {aiEvents.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Badge className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
                        <Sparkles className="w-3 h-3 mr-1" />
                        AI-Recommended Events
                      </Badge>
                      <p className="text-sm text-gray-500">Verified family-friendly events discovered across the web</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {aiEvents.map((event, index) => (
                        <React.Fragment key={event.id}>
                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                          >
                            <EventCard 
                              event={event} 
                              onUpdate={refetch}
                              onClick={() => handleEventClick(event)}
                            />
                          </motion.div>
                          
                          {(index + 1) % 4 === 0 && (
                            <motion.div
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: index * 0.1 }}
                            >
                              <AdPlaceholder variant="card" />
                            </motion.div>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                )}

                {/* Other Events Section */}
                {otherEvents.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Badge variant="outline">Community Events</Badge>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {otherEvents.map((event, index) => (
                        <motion.div
                          key={event.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <EventCard 
                            event={event} 
                            onUpdate={refetch}
                            onClick={() => handleEventClick(event)}
                          />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedEvents.map((event, index) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <EventCard 
                      event={event} 
                      onUpdate={refetch}
                      onClick={() => handleEventClick(event)}
                    />
                  </motion.div>
                ))}
              </div>
            )}

            {sortedEvents.length > 0 && (
              <div className="mt-8">
                <AdPlaceholder variant="banner" />
              </div>
            )}
          </TabsContent>

          {/* Map View */}
          <TabsContent value="map">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <InteractiveMap events={sortedEvents} />
              
              <div className="mt-6">
                <AdPlaceholder variant="horizontal" />
              </div>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Event Detail Modal */}
      <EventDetailModal 
        event={selectedEvent}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedEvent(null);
        }}
        onUpdate={refetch}
      />
    </div>
  );
}