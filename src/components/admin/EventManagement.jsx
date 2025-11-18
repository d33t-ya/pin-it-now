import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Trash2, Edit, Eye, CheckCircle, XCircle, Calendar } from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";

export default function EventManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const queryClient = useQueryClient();

  const { data: events = [], isLoading: eventsLoading } = useQuery({
    queryKey: ['admin-events'],
    queryFn: () => base44.entities.Event.list('-created_date'),
  });

  const { data: flaggedEvents = [], isLoading: flagsLoading } = useQuery({
    queryKey: ['admin-flagged-events'],
    queryFn: () => base44.entities.FlaggedEvent.filter({ status: 'pending' }, '-created_date'),
  });

  const deleteEventMutation = useMutation({
    mutationFn: (eventId) => base44.entities.Event.delete(eventId),
    onSuccess: () => {
      queryClient.invalidateQueries(['admin-events']);
      toast.success("Event deleted successfully");
    },
  });

  const resolveFlagMutation = useMutation({
    mutationFn: ({ flagId, status, eventId, shouldDeleteEvent }) => {
      const updates = [
        base44.entities.FlaggedEvent.update(flagId, {
          status,
          resolved_by: 'admin',
          resolved_date: new Date().toISOString()
        })
      ];
      
      if (shouldDeleteEvent) {
        updates.push(base44.entities.Event.delete(eventId));
      }
      
      return Promise.all(updates);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['admin-flagged-events']);
      queryClient.invalidateQueries(['admin-events']);
      toast.success("Flag resolved successfully");
    },
  });

  const filteredEvents = events.filter(event =>
    event.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.location_name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (eventsLoading || flagsLoading) {
    return <div className="flex justify-center p-8"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div></div>;
  }

  return (
    <Card className="clay-card rounded-3xl border-none">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Event Management</span>
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 rounded-2xl"
            />
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all">
          <TabsList className="mb-6">
            <TabsTrigger value="all">All Events ({events.length})</TabsTrigger>
            <TabsTrigger value="flagged">
              Flagged ({flaggedEvents.length})
              {flaggedEvents.length > 0 && (
                <span className="ml-2 px-2 py-0.5 rounded-full bg-red-500 text-white text-xs">
                  {flaggedEvents.length}
                </span>
              )}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <div className="space-y-4">
              {filteredEvents.map((event) => (
                <div
                  key={event.id}
                  className="p-4 rounded-2xl bg-gray-50 dark:bg-slate-800/50 border border-gray-200 dark:border-slate-700"
                >
                  <div className="flex items-start gap-4">
                    {event.image_url && (
                      <img
                        src={event.image_url}
                        alt={event.title}
                        className="w-24 h-24 rounded-xl object-cover"
                      />
                    )}
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-2">{event.title}</h3>
                      <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {format(new Date(event.date), "MMM d, yyyy")} at {event.time}
                        </div>
                        <div>Location: {event.location_name}</div>
                        <div>Created by: {event.created_by}</div>
                        <div className="flex gap-2 mt-2">
                          <Badge>{event.category}</Badge>
                          {event.is_free ? (
                            <Badge className="bg-green-500">Free</Badge>
                          ) : (
                            <Badge className="bg-blue-500">${event.price}</Badge>
                          )}
                          <Badge variant="outline">👍 {event.interested_count || 0}</Badge>
                          <Badge variant="outline">🔥 {event.cool_count || 0}</Badge>
                          <Badge variant="outline">👁️ {event.view_count || 0}</Badge>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => deleteEventMutation.mutate(event.id)}
                        className="rounded-2xl border-red-500 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="flagged">
            <div className="space-y-4">
              {flaggedEvents.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  No flagged events pending review
                </div>
              ) : (
                flaggedEvents.map((flag) => {
                  const event = events.find(e => e.id === flag.event_id);
                  if (!event) return null;

                  return (
                    <div
                      key={flag.id}
                      className="p-4 rounded-2xl bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800"
                    >
                      <div className="flex items-start gap-4">
                        {event.image_url && (
                          <img
                            src={event.image_url}
                            alt={event.title}
                            className="w-24 h-24 rounded-xl object-cover"
                          />
                        )}
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg mb-2">{event.title}</h3>
                          <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                            <div className="text-red-600 dark:text-red-400 font-medium">
                              Flagged for: {flag.reason.replace(/_/g, ' ')}
                            </div>
                            <div>Flagged by: {flag.flagged_by}</div>
                            <div>Event by: {event.created_by}</div>
                            {flag.ai_moderation_score && (
                              <div>AI Risk Score: {(flag.ai_moderation_score * 100).toFixed(0)}%</div>
                            )}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => resolveFlagMutation.mutate({
                              flagId: flag.id,
                              status: 'approved',
                              eventId: event.id,
                              shouldDeleteEvent: false
                            })}
                            className="rounded-2xl bg-green-500 hover:bg-green-600"
                          >
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => resolveFlagMutation.mutate({
                              flagId: flag.id,
                              status: 'removed',
                              eventId: event.id,
                              shouldDeleteEvent: true
                            })}
                            className="rounded-2xl bg-red-500 hover:bg-red-600"
                          >
                            <XCircle className="w-4 h-4 mr-1" />
                            Remove Event
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}