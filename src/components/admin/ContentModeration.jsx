import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Sparkles, AlertTriangle, Shield } from "lucide-react";
import { toast } from "sonner";

export default function ContentModeration() {
  const [testText, setTestText] = useState("");
  const [moderationResult, setModerationResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const analyzeMutation = useMutation({
    mutationFn: async (text) => {
      setIsAnalyzing(true);
      const result = await base44.integrations.Core.InvokeLLM({
        prompt: `Analyze this event description for inappropriate content, spam, offensive language, or safety concerns. Rate the risk level (low, medium, high) and explain why.

Event Description: "${text}"

Provide your analysis in the following format:
- Risk Level: [low/medium/high]
- Concerns: [list any concerns found]
- Recommendation: [approve/flag for review/reject]
- Explanation: [detailed explanation]`,
        response_json_schema: {
          type: "object",
          properties: {
            risk_level: { type: "string", enum: ["low", "medium", "high"] },
            concerns: { type: "array", items: { type: "string" } },
            recommendation: { type: "string" },
            explanation: { type: "string" }
          }
        }
      });
      setIsAnalyzing(false);
      return result;
    },
    onSuccess: (data) => {
      setModerationResult(data);
      toast.success("Analysis complete");
    },
    onError: () => {
      setIsAnalyzing(false);
      toast.error("Analysis failed");
    }
  });

  return (
    <div className="grid gap-6">
      {/* AI Content Analyzer */}
      <Card className="clay-card rounded-3xl border-none">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-500" />
            AI Content Moderation
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Test Content</Label>
            <Textarea
              placeholder="Enter event description to analyze..."
              value={testText}
              onChange={(e) => setTestText(e.target.value)}
              className="rounded-2xl min-h-[120px] mt-2"
            />
          </div>
          
          <Button
            onClick={() => analyzeMutation.mutate(testText)}
            disabled={!testText || isAnalyzing}
            className="clay-button text-white rounded-2xl"
          >
            {isAnalyzing ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 mr-2" />
                Analyze Content
              </>
            )}
          </Button>

          {moderationResult && (
            <div className="mt-6 p-4 rounded-2xl bg-gray-50 dark:bg-slate-800/50 border border-gray-200 dark:border-slate-700">
              <div className="flex items-center gap-2 mb-3">
                <Shield className="w-5 h-5" />
                <h3 className="font-semibold">Analysis Result</h3>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Risk Level:</span>
                  <Badge className={
                    moderationResult.risk_level === 'low' ? 'bg-green-500' :
                    moderationResult.risk_level === 'medium' ? 'bg-yellow-500' :
                    'bg-red-500'
                  }>
                    {moderationResult.risk_level.toUpperCase()}
                  </Badge>
                </div>

                <div>
                  <span className="text-sm text-gray-600 dark:text-gray-400 block mb-2">Recommendation:</span>
                  <p className="text-sm font-medium">{moderationResult.recommendation}</p>
                </div>

                {moderationResult.concerns && moderationResult.concerns.length > 0 && (
                  <div>
                    <span className="text-sm text-gray-600 dark:text-gray-400 block mb-2">Concerns Found:</span>
                    <ul className="list-disc list-inside space-y-1">
                      {moderationResult.concerns.map((concern, i) => (
                        <li key={i} className="text-sm text-red-600 dark:text-red-400">{concern}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div>
                  <span className="text-sm text-gray-600 dark:text-gray-400 block mb-2">Explanation:</span>
                  <p className="text-sm">{moderationResult.explanation}</p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Moderation Guidelines */}
      <Card className="clay-card rounded-3xl border-none">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-orange-500" />
            Moderation Guidelines
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 text-sm">
            <div>
              <h4 className="font-semibold mb-2 text-red-600 dark:text-red-400">Automatic Rejection:</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-400">
                <li>Explicit sexual content or nudity</li>
                <li>Hate speech or discrimination</li>
                <li>Violence or threats</li>
                <li>Illegal activities</li>
                <li>Spam or scams</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2 text-yellow-600 dark:text-yellow-400">Requires Review:</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-400">
                <li>Controversial topics</li>
                <li>Age-restricted content</li>
                <li>Commercial promotions</li>
                <li>Political events</li>
                <li>Unclear descriptions</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-2 text-green-600 dark:text-green-400">Generally Approved:</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-400">
                <li>Community gatherings</li>
                <li>Educational workshops</li>
                <li>Family-friendly activities</li>
                <li>Sports and fitness</li>
                <li>Arts and culture</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}