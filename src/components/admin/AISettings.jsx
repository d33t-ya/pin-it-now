import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Sparkles, Save } from "lucide-react";
import { toast } from "sonner";

export default function AISettings() {
  const [settings, setSettings] = useState({
    moderationThreshold: 70,
    autoRejectThreshold: 90,
    enableAutoModeration: true,
    enableRecommendations: true,
    recommendationWeight: 50,
    tagSuggestions: true,
    categorySuggestions: true
  });

  const handleSave = () => {
    // In production, save to SystemConfig entity
    toast.success("AI settings saved successfully");
  };

  return (
    <div className="grid gap-6">
      <Card className="clay-card rounded-3xl border-none">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-500" />
            AI Moderation Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Enable Auto-Moderation</Label>
              <Switch
                checked={settings.enableAutoModeration}
                onCheckedChange={(checked) => setSettings({...settings, enableAutoModeration: checked})}
              />
            </div>

            <div>
              <Label>Moderation Threshold ({settings.moderationThreshold}%)</Label>
              <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                Events above this score will be flagged for review
              </p>
              <Slider
                value={[settings.moderationThreshold]}
                onValueChange={([value]) => setSettings({...settings, moderationThreshold: value})}
                max={100}
                step={5}
                className="mt-2"
              />
            </div>

            <div>
              <Label>Auto-Reject Threshold ({settings.autoRejectThreshold}%)</Label>
              <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                Events above this score will be automatically rejected
              </p>
              <Slider
                value={[settings.autoRejectThreshold]}
                onValueChange={([value]) => setSettings({...settings, autoRejectThreshold: value})}
                max={100}
                step={5}
                className="mt-2"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="clay-card rounded-3xl border-none">
        <CardHeader>
          <CardTitle>AI Recommendation Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <Label>Enable Recommendations</Label>
            <Switch
              checked={settings.enableRecommendations}
              onCheckedChange={(checked) => setSettings({...settings, enableRecommendations: checked})}
            />
          </div>

          <div>
            <Label>Recommendation Weight ({settings.recommendationWeight}%)</Label>
            <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
              Balance between user preferences and popularity
            </p>
            <Slider
              value={[settings.recommendationWeight]}
              onValueChange={([value]) => setSettings({...settings, recommendationWeight: value})}
              max={100}
              step={5}
              className="mt-2"
            />
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Tag Suggestions</Label>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  AI suggests relevant tags for events
                </p>
              </div>
              <Switch
                checked={settings.tagSuggestions}
                onCheckedChange={(checked) => setSettings({...settings, tagSuggestions: checked})}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Category Suggestions</Label>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  AI suggests correct categories for events
                </p>
              </div>
              <Switch
                checked={settings.categorySuggestions}
                onCheckedChange={(checked) => setSettings({...settings, categorySuggestions: checked})}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Button onClick={handleSave} className="clay-button text-white rounded-2xl w-full">
        <Save className="w-4 h-4 mr-2" />
        Save AI Settings
      </Button>
    </div>
  );
}