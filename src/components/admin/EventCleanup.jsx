import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trash2, Archive, Calendar, CheckCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function EventCleanup() {
  const queryClient = useQueryClient();
  const [isArchiving, setIsArchiving] = useState(false);

  const { data: events = [], isLoading } = useQuery({
    queryKey: ['all-events-cleanup'],
    queryFn: () => base44.entities.Event.list('-date', 1000)
  });

  // Find past events
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const pastEvents = events.filter(event => {
    try {
      const eventDate = new Date(event.date);
      return eventDate < today;
    } catch {
      return false;
    }
  });

  const aiPastEvents = pastEvents.filter(e => e.source_type === 'ai');
  const userPastEvents = pastEvents.filter(e => e.source_type !== 'ai');

  const archivePastEvents = async () => {
    setIsArchiving(true);
    try {
      let archivedCount = 0;
      
      // Delete AI-generated past events
      for (const event of aiPastEvents) {
        await base44.entities.Event.delete(event.id);
        archivedCount++;
      }

      queryClient.invalidateQueries(['all-events-cleanup']);
      queryClient.invalidateQueries(['events']);
      toast.success(`Archived ${archivedCount} past AI-generated events`);
    } catch (error) {
      console.error("Error archiving events:", error);
      toast.error("Failed to archive some events");
    }
    setIsArchiving(false);
  };

  if (isLoading) {
    return (
      <Card className="clay-card rounded-3xl">
        <CardContent className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="clay-card rounded-2xl">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Past Events (AI)</p>
                <p className="text-2xl font-bold text-orange-600">{aiPastEvents.length}</p>
              </div>
              <Archive className="w-8 h-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="clay-card rounded-2xl">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Past Events (User)</p>
                <p className="text-2xl font-bold text-blue-600">{userPastEvents.length}</p>
              </div>
              <Calendar className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="clay-card rounded-2xl">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Past</p>
                <p className="text-2xl font-bold text-gray-600">{pastEvents.length}</p>
              </div>
              <Trash2 className="w-8 h-8 text-gray-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Auto-Archive Section */}
      <Card className="clay-card rounded-3xl border-2 border-orange-300 dark:border-orange-700">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Archive className="w-5 h-5 text-orange-600" />
            Automatic Event Cleanup
          </CardTitle>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Automatically remove past AI-generated events to keep your platform fresh
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-2xl">
            <h4 className="font-semibold mb-2 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-orange-600" />
              Auto-Archive Policy
            </h4>
            <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <li>• AI-generated events are automatically removed after their date passes</li>
              <li>• User-posted events are kept for historical reference</li>
              <li>• Run cleanup manually or set up scheduled task</li>
              <li>• Helps maintain platform freshness and database size</li>
            </ul>
          </div>

          <div className="flex gap-3">
            <Button
              onClick={archivePastEvents}
              disabled={isArchiving || aiPastEvents.length === 0}
              className="rounded-2xl bg-orange-500 hover:bg-orange-600 text-white"
            >
              {isArchiving ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Archiving...
                </>
              ) : (
                <>
                  <Archive className="w-4 h-4 mr-2" />
                  Archive {aiPastEvents.length} Past AI Events
                </>
              )}
            </Button>
          </div>

          {aiPastEvents.length === 0 && (
            <p className="text-sm text-green-600 dark:text-green-400 flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              All AI events are current - no cleanup needed
            </p>
          )}
        </CardContent>
      </Card>

      {/* Past Events Preview */}
      {pastEvents.length > 0 && (
        <Card className="clay-card rounded-3xl">
          <CardHeader>
            <CardTitle>Past Events Preview</CardTitle>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Showing first 10 past events
            </p>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {pastEvents.slice(0, 10).map((event) => (
                <div 
                  key={event.id} 
                  className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg flex items-center justify-between"
                >
                  <div className="flex-1">
                    <p className="font-medium text-sm">{event.title}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      {event.date} • {event.location_name}
                    </p>
                  </div>
                  <Badge variant={event.source_type === 'ai' ? 'default' : 'outline'}>
                    {event.source_type === 'ai' ? 'AI' : 'User'}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}