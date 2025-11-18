import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Clock, MapPin } from "lucide-react";
import { parseISO, format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";

const categoryColors = {
  pet_friendly: "bg-green-500",
  music: "bg-purple-500",
  food: "bg-orange-500",
  garage_sale: "bg-pink-500",
  religious: "bg-blue-500",
  sports: "bg-red-500",
  arts: "bg-indigo-500",
  community: "bg-teal-500",
  other: "bg-gray-500"
};

function formatTime(time24) {
  if (!time24) return "";
  const [hours, minutes] = time24.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minutes} ${ampm}`;
}

export default function CalendarView({ events }) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  // Get events for a specific date
  const getEventsForDate = (date) => {
    return events.filter(event => {
      try {
        const eventDate = parseISO(event.date);
        return isSameDay(eventDate, date);
      } catch {
        return false;
      }
    });
  };

  const selectedDateEvents = selectedDate ? getEventsForDate(selectedDate) : [];

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  return (
    <div className="space-y-6">
      {/* Calendar Header */}
      <Card className="clay-card rounded-3xl">
        <CardHeader>
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="icon"
              onClick={prevMonth}
              className="rounded-2xl hover:bg-purple-100 dark:hover:bg-purple-900/30"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            
            <CardTitle className="text-2xl text-gray-800 dark:text-gray-200">
              {format(currentMonth, "MMMM yyyy")}
            </CardTitle>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={nextMonth}
              className="rounded-2xl hover:bg-purple-100 dark:hover:bg-purple-900/30"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </CardHeader>

        <CardContent>
          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-2">
            {/* Day headers */}
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="text-center text-sm font-semibold text-gray-600 dark:text-gray-400 py-2">
                {day}
              </div>
            ))}

            {/* Calendar days */}
            {daysInMonth.map((day, index) => {
              const dayEvents = getEventsForDate(day);
              const hasEvents = dayEvents.length > 0;
              const isSelected = selectedDate && isSameDay(day, selectedDate);
              const isToday = isSameDay(day, new Date());

              return (
                <motion.button
                  key={index}
                  onClick={() => setSelectedDate(day)}
                  className={`
                    relative p-2 rounded-2xl min-h-[80px] flex flex-col items-center justify-start
                    transition-all duration-200
                    ${!isSameMonth(day, currentMonth) ? 'opacity-30' : ''}
                    ${isSelected ? 'clay-button text-white' : 'hover:bg-purple-100 dark:hover:bg-purple-900/30'}
                    ${isToday && !isSelected ? 'border-2 border-purple-400 dark:border-purple-600' : ''}
                  `}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className={`text-sm font-medium mb-1 ${isSelected ? 'text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                    {format(day, 'd')}
                  </span>
                  
                  {hasEvents && (
                    <div className="flex flex-wrap gap-1 justify-center">
                      {dayEvents.slice(0, 3).map((event, idx) => (
                        <div
                          key={idx}
                          className={`w-2 h-2 rounded-full ${categoryColors[event.category]} ${isSelected ? 'opacity-100' : 'opacity-70'}`}
                        />
                      ))}
                      {dayEvents.length > 3 && (
                        <span className={`text-xs ${isSelected ? 'text-white' : 'text-gray-500'}`}>
                          +{dayEvents.length - 3}
                        </span>
                      )}
                    </div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Selected Date Events */}
      <AnimatePresence mode="wait">
        {selectedDate && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Card className="clay-card rounded-3xl">
              <CardHeader>
                <CardTitle className="text-xl text-gray-800 dark:text-gray-200">
                  Events on {format(selectedDate, "MMMM d, yyyy")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {selectedDateEvents.length === 0 ? (
                  <p className="text-center text-gray-500 dark:text-gray-400 py-8">
                    No events on this date
                  </p>
                ) : (
                  <div className="space-y-4">
                    {selectedDateEvents.map((event) => (
                      <motion.div
                        key={event.id}
                        className="p-4 rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 hover:shadow-lg transition-shadow"
                        whileHover={{ scale: 1.02 }}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge className={`${categoryColors[event.category]} text-white border-none rounded-2xl px-3 py-1`}>
                                {event.category.replace(/_/g, ' ')}
                              </Badge>
                              {event.is_free && (
                                <Badge className="bg-green-500 text-white border-none rounded-2xl px-3 py-1">
                                  FREE
                                </Badge>
                              )}
                            </div>
                            
                            <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-2">
                              {event.title}
                            </h3>
                            
                            <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                              <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4" />
                                <span>{formatTime(event.time)}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4" />
                                <span>{event.location_name}</span>
                              </div>
                            </div>
                          </div>

                          {event.image_url && (
                            <img
                              src={event.image_url}
                              alt={event.title}
                              className="w-24 h-24 rounded-2xl object-cover"
                            />
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}