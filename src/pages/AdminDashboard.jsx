import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { useQuery } from "@tanstack/react-query";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Users, Flag, BarChart3, Shield, Settings, Map, DollarSign, Bell, FileText, Activity, Sparkles, Eye, Bookmark } from "lucide-react";
import { motion } from "framer-motion";
import UserManagement from "../components/admin/UserManagement";
import EventManagement from "../components/admin/EventManagement";
import ContentModeration from "../components/admin/ContentModeration";
import Analytics from "../components/admin/Analytics";
import AISettings from "../components/admin/AISettings";
import SecurityAudit from "../components/admin/SecurityAudit";
import OperationalControls from "../components/admin/OperationalControls";
import EventAggregation from "../components/admin/EventAggregation";
import AIAnalyticsDashboard from "../components/admin/AIAnalyticsDashboard";
import AIEventEnhancer from "../components/admin/AIEventEnhancer";
import AIAggregationInstructions from "../components/admin/AIAggregationInstructions";

// Admin emails - hardcoded for automatic admin assignment
const ADMIN_EMAILS = [
  "lawv159@uw.edu",
  "deets.ry@gmail.com",
  "dazaara87@gmail.com",
  "khalid23@uw.edu",
  "aracelixdaza@gmail.com",
  "whatlife67@gmail.com",
  "solimpola@gmail.com",
  "bhuang97@uw.edu"
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("aggregation");

  // Fetch real data for overview
  const { data: users = [] } = useQuery({
    queryKey: ['admin-users'],
    queryFn: () => base44.entities.User.list(),
    enabled: isAdmin
  });

  const { data: events = [] } = useQuery({
    queryKey: ['admin-events'],
    queryFn: () => base44.entities.Event.list(),
    enabled: isAdmin
  });

  const { data: flags = [] } = useQuery({
    queryKey: ['admin-flags'],
    queryFn: () => base44.entities.FlaggedEvent.filter({ status: 'pending' }),
    enabled: isAdmin
  });

  useEffect(() => {
    checkAdminAccess();
  }, []);

  const checkAdminAccess = async () => {
    try {
      const user = await base44.auth.me();
      const hasAdminAccess = user.role === 'admin' || (user.email && ADMIN_EMAILS.includes(user.email));
      
      if (!hasAdminAccess) {
        navigate(createPageUrl("Discover"));
        return;
      }
      setIsAdmin(true);
    } catch (error) {
      navigate(createPageUrl("Landing"));
    }
    setIsLoading(false);
  };

  // Calculate real stats
  const totalUsers = users.length;
  const activeEvents = events.filter(e => new Date(e.date) >= new Date()).length;
  const pendingFlags = flags.length;
  const totalViews = events.reduce((sum, e) => sum + (e.view_count || 0), 0);
  const totalSaves = events.reduce((sum, e) => sum + (e.saved_by?.length || 0), 0);

  const tabs = [
    { value: "aggregation", label: "AI Discovery", icon: Sparkles },
    { value: "overview", label: "Overview", icon: Activity },
    { value: "users", label: "Users", icon: Users },
    { value: "events", label: "Events", icon: Flag },
    { value: "moderation", label: "Moderation", icon: Shield },
    { value: "analytics", label: "Analytics", icon: BarChart3 },
    { value: "ai", label: "AI Settings", icon: Settings },
    { value: "security", label: "Security", icon: FileText },
    { value: "operational", label: "Operations", icon: Bell },
    { value: "ai-analytics", label: "AI Analytics", icon: BarChart3 },
    { value: "ai-enhancer", label: "AI Enhancer", icon: Sparkles }
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  if (!isAdmin) return null;

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-200">
              Admin Dashboard
            </h1>
            <div className="flex items-center gap-2">
              <div className="px-4 py-2 rounded-2xl bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20">
                <Shield className="w-4 h-4 inline mr-2" />
                Admin Access
              </div>
            </div>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Comprehensive platform management and analytics
          </p>
        </motion.div>

        {/* Tab Selector Dropdown */}
        <div className="mb-6">
          <Select value={activeTab} onValueChange={setActiveTab}>
            <SelectTrigger className="clay-card rounded-2xl border-none h-14">
              <SelectValue>
                <div className="flex items-center gap-2">
                  {tabs.find(t => t.value === activeTab)?.icon && 
                    React.createElement(tabs.find(t => t.value === activeTab).icon, { className: "w-4 h-4" })}
                  <span>{tabs.find(t => t.value === activeTab)?.label}</span>
                </div>
              </SelectValue>
            </SelectTrigger>
            <SelectContent className="clay-card">
              {tabs.map(tab => (
                <SelectItem key={tab.value} value={tab.value} className="cursor-pointer">
                  <div className="flex items-center gap-2">
                    <tab.icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Tab Content */}
        <Tabs value={activeTab} className="w-full">
          {/* AI Aggregation Tab */}
          <TabsContent value="aggregation">
            <AIAggregationInstructions />
            <EventAggregation />
          </TabsContent>

          {/* Overview Tab */}
          <TabsContent value="overview">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatsCard title="Total Users" value={totalUsers.toLocaleString()} icon={Users} color="blue" />
              <StatsCard title="Active Events" value={activeEvents.toLocaleString()} icon={Flag} color="green" />
              <StatsCard title="Total Views" value={totalViews.toLocaleString()} icon={Eye} color="purple" />
              <StatsCard title="Total Saves" value={totalSaves.toLocaleString()} icon={Bookmark} color="pink" />
            </div>
          </TabsContent>

          {/* User Management Tab */}
          <TabsContent value="users">
            <UserManagement />
          </TabsContent>

          {/* Event Management Tab */}
          <TabsContent value="events">
            <EventManagement />
          </TabsContent>

          {/* Content Moderation Tab */}
          <TabsContent value="moderation">
            <ContentModeration />
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics">
            <Analytics />
          </TabsContent>

          {/* AI Settings Tab */}
          <TabsContent value="ai">
            <AISettings />
          </TabsContent>

          {/* Security Audit Tab */}
          <TabsContent value="security">
            <SecurityAudit />
          </TabsContent>

          {/* Operational Controls Tab */}
          <TabsContent value="operational">
            <OperationalControls />
          </TabsContent>

          {/* AI Analytics Tab */}
          <TabsContent value="ai-analytics">
            <AIAnalyticsDashboard />
          </TabsContent>

          {/* AI Event Enhancer Tab */}
          <TabsContent value="ai-enhancer">
            <AIEventEnhancer />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function StatsCard({ title, value, icon: Icon, color }) {
  const colorClasses = {
    blue: "from-blue-400 to-cyan-400",
    green: "from-green-400 to-emerald-400",
    red: "from-red-400 to-pink-400",
    purple: "from-[#1177b6] to-[#134766]",
    pink: "from-pink-400 to-rose-400"
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="clay-card rounded-3xl border-none">
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{title}</p>
              <p className="text-3xl font-bold text-gray-800 dark:text-gray-200">{value}</p>
            </div>
            <div className={`p-3 rounded-2xl bg-gradient-to-br ${colorClasses[color]}`}>
              <Icon className="w-6 h-6 text-white" />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}