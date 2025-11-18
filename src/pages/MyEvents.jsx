import React, { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Loader2, Calendar as CalendarIcon, Clock, History } from "lucide-react";
import { motion } from "framer-motion";
import EventCard from "../components/EventCard";
import CalendarView from "../components/CalendarView";
import { parseISO, isPast } from "date-fns";

export default function MyEvents() {
  const [userEmail, setUserEmail] = useState(null);
  const [isOrganizer, setIsOrganizer] = useState(false);

  useEffect(() => {
    const getUser = async () => {
      try {
        const user = await base44.auth.me();
        setUserEmail(user.email);
        setIsOrganizer(user.user_type === "organizer");
      } catch (error) {
        console.error("Error fetching user:", error);
      }
    };
    getUser();
  }, []);

  // Events created by user (organizers only)
  const { data: myCreatedEvents, isLoading: loadingCreated, refetch: refetchCreated } = useQuery({
    queryKey: ['myCreatedEvents', userEmail],
    queryFn: () => base44.entities.Event.filter({ created_by: userEmail }, "-created_date"),
    enabled: !!userEmail && isOrganizer,
    initialData: [],
  });

  // Events saved by user
  const { data: allEvents, isLoading: loadingAll, refetch: refetchAll } = useQuery({
    queryKey: ['allEvents'],
    queryFn: () => base44.entities.Event.list("-created_date"),
    enabled: !!userEmail,
    initialData: [],
  });

  const savedEvents = allEvents.filter(event => event.saved_by?.includes(userEmail));
  const interestedEvents = allEvents.filter(event => 
    event.reactions?.some(r => r.user_email === userEmail && r.reaction === 'interested')
  );

  // Separate future and past events
  const futureCreatedEvents = myCreatedEvents.filter(event => 
    !isPast(parseISO(`${event.date}T${event.time}`))
  );
  const pastCreatedEvents = myCreatedEvents.filter(event => 
    isPast(parseISO(`${event.date}T${event.time}`))
  );

  const futureSavedEvents = savedEvents.filter(event => 
    !isPast(parseISO(`${event.date}T${event.time}`))
  );
  const pastSavedEvents = savedEvents.filter(event => 
    isPast(parseISO(`${event.date}T${event.time}`))
  );

  const handleRefetch = () => {
    refetchCreated();
    refetchAll();
  };

  if (loadingCreated || loadingAll) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-12 h-12 animate-spin text-purple-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-8 flex justify-between items-start"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-2 text-gray-800 dark:text-gray-200">
              My Events
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              {isOrganizer ? "Manage your events and see what you're interested in" : "Events you've saved and are interested in"}
            </p>
          </div>
          {isOrganizer && (
            <Link to={createPageUrl("PostEvent")}>
              <Button className="clay-button text-white rounded-2xl">
                <Plus className="w-4 h-4 mr-2" />
                New Event
              </Button>
            </Link>
          )}
        </motion.div>

        {/* Tabs */}
        <Tabs defaultValue={isOrganizer ? "created" : "saved"} className="w-full">
          <TabsList className="clay-card rounded-2xl mb-6 p-1">
            {isOrganizer && (
              <TabsTrigger value="created" className="rounded-xl data-[state=active]:clay-button data-[state=active]:text-white">
                <CalendarIcon className="w-4 h-4 mr-2" />
                My Created Events
              </TabsTrigger>
            )}
            <TabsTrigger value="saved" className="rounded-xl data-[state=active]:clay-button data-[state=active]:text-white">
              <Clock className="w-4 h-4 mr-2" />
              Saved & Interested
            </TabsTrigger>
            <TabsTrigger value="calendar" className="rounded-xl data-[state=active]:clay-button data-[state=active]:text-white">
              <CalendarIcon className="w-4 h-4 mr-2" />
              Calendar View
            </TabsTrigger>
            <TabsTrigger value="past" className="rounded-xl data-[state=active]:clay-button data-[state=active]:text-white">
              <History className="w-4 h-4 mr-2" />
              Past Events
            </TabsTrigger>
          </TabsList>

          {/* Created Events Tab (Organizers Only) */}
          {isOrganizer && (
            <TabsContent value="created">
              {futureCreatedEvents.length === 0 ? (
                <motion.div
                  className="clay-card rounded-3xl p-12 text-center"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">
                    You haven't posted any upcoming events yet
                  </p>
                  <Link to={createPageUrl("PostEvent")}>
                    <Button className="clay-button text-white rounded-2xl">
                      <Plus className="w-4 h-4 mr-2" />
                      Post Your First Event
                    </Button>
                  </Link>
                </motion.div>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {futureCreatedEvents.map((event, index) => (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <EventCard event={event} onUpdate={handleRefetch} />
                    </motion.div>
                  ))}
                </div>
              )}
            </TabsContent>
          )}

          {/* Saved & Interested Tab */}
          <TabsContent value="saved">
            {futureSavedEvents.length === 0 && interestedEvents.length === 0 ? (
              <motion.div
                className="clay-card rounded-3xl p-12 text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">
                  No saved or interested events yet
                </p>
                <Link to={createPageUrl("Discover")}>
                  <Button className="clay-button text-white rounded-2xl">
                    Discover Events
                  </Button>
                </Link>
              </motion.div>
            ) : (
              <>
                {futureSavedEvents.length > 0 && (
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">
                      Saved Events ({futureSavedEvents.length})
                    </h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {futureSavedEvents.map((event, index) => (
                        <motion.div
                          key={event.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <EventCard event={event} onUpdate={handleRefetch} />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {interestedEvents.length > 0 && (
                  <div>
                    <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">
                      Interested Events ({interestedEvents.length})
                    </h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {interestedEvents.map((event, index) => (
                        <motion.div
                          key={event.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <EventCard event={event} onUpdate={handleRefetch} />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </TabsContent>

          {/* Calendar View Tab */}
          <TabsContent value="calendar">
            <CalendarView 
              events={[...savedEvents, ...interestedEvents, ...(isOrganizer ? myCreatedEvents : [])]}
            />
          </TabsContent>

          {/* Past Events Tab */}
          <TabsContent value="past">
            {(pastCreatedEvents.length === 0 && pastSavedEvents.length === 0) ? (
              <motion.div
                className="clay-card rounded-3xl p-12 text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <p className="text-xl text-gray-600 dark:text-gray-400">
                  No past events yet
                </p>
              </motion.div>
            ) : (
              <>
                {isOrganizer && pastCreatedEvents.length > 0 && (
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">
                      Past Created Events ({pastCreatedEvents.length})
                    </h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {pastCreatedEvents.map((event, index) => (
                        <motion.div
                          key={event.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="opacity-75"
                        >
                          <EventCard event={event} onUpdate={handleRefetch} />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {pastSavedEvents.length > 0 && (
                  <div>
                    <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">
                      Past Attended Events ({pastSavedEvents.length})
                    </h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {pastSavedEvents.map((event, index) => (
                        <motion.div
                          key={event.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="opacity-75"
                        >
                          <EventCard event={event} onUpdate={handleRefetch} />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}