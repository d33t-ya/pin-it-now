import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, DollarSign, Zap, Globe } from "lucide-react";

export default function OperationalControls() {
  return (
    <div className="grid gap-6">
      {/* System Status */}
      <Card className="clay-card rounded-3xl border-none">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-green-500" />
            System Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <StatusItem label="API Status" value="Operational" status="success" />
            <StatusItem label="Database" value="Healthy" status="success" />
            <StatusItem label="Storage" value="75% Used" status="warning" />
          </div>
        </CardContent>
      </Card>

      {/* Usage Metrics */}
      <Card className="clay-card rounded-3xl border-none">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-500" />
            Usage Metrics (This Month)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <MetricRow label="API Calls" value="45,231" limit="100,000" />
            <MetricRow label="Storage Used" value="2.3 GB" limit="10 GB" />
            <MetricRow label="Bandwidth" value="15.7 GB" limit="50 GB" />
            <MetricRow label="Active Users" value="1,234" limit="Unlimited" />
          </div>
        </CardContent>
      </Card>

      {/* Financial Overview */}
      <Card className="clay-card rounded-3xl border-none">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-green-500" />
            Financial Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Monthly Revenue</p>
              <p className="text-3xl font-bold text-gray-800 dark:text-gray-200">$0</p>
              <p className="text-sm text-green-600 mt-1">+12% from last month</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Operating Costs</p>
              <p className="text-3xl font-bold text-gray-800 dark:text-gray-200">$50</p>
              <p className="text-sm text-blue-600 mt-1">Platform + Infrastructure</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Feature Toggles */}
      <Card className="clay-card rounded-3xl border-none">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-blue-500" />
            Feature Toggles
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <FeatureToggle feature="Event Creation" enabled={true} />
            <FeatureToggle feature="AI Moderation" enabled={true} />
            <FeatureToggle feature="User Registration" enabled={true} />
            <FeatureToggle feature="Instagram Integration" enabled={true} />
            <FeatureToggle feature="Premium Features" enabled={false} />
          </div>
        </CardContent>
      </Card>
    </div>);

}

function StatusItem({ label, value, status }) {
  const statusColors = {
    success: "bg-green-500",
    warning: "bg-yellow-500",
    error: "bg-red-500"
  };

  return (
    <div className="p-4 rounded-2xl bg-gray-50 dark:bg-slate-800/50">
      <div className="flex items-center gap-2 mb-2">
        <div className={`w-2 h-2 rounded-full ${statusColors[status]}`} />
        <p className="text-sm text-gray-600 dark:text-gray-400">{label}</p>
      </div>
      <p className="text-lg font-semibold">{value}</p>
    </div>);

}

function MetricRow({ label, value, limit }) {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-sm text-gray-600 dark:text-gray-400">{label}</span>
        <span className="text-sm font-medium">{value} / {limit}</span>
      </div>
      <div className="h-2 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"
          style={{ width: `${Math.min(parseInt(value) / parseInt(limit) * 100, 100)}%` }} />

      </div>
    </div>);

}

function FeatureToggle({ feature, enabled }) {
  return (
    <div className="flex items-center justify-between p-3 rounded-2xl bg-gray-50 dark:bg-slate-800/50">
      <span className="text-sm font-medium">{feature}</span>
      <Badge className={enabled ? "bg-green-500" : "bg-gray-400"}>
        {enabled ? "Enabled" : "Disabled"}
      </Badge>
    </div>);

}