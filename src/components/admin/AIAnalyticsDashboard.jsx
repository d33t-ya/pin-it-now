import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, TrendingUp, Clock, CheckCircle, XCircle, AlertTriangle, Target } from "lucide-react";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { motion } from "framer-motion";

const COLORS = ['#8B7FD6', '#FF9CCF', '#A5E1F2', '#A8E6CF', '#FFB5C2', '#6B5FB6', '#FFD4B5', '#5BC4A0'];

export default function AIAnalyticsDashboard() {
  const { data: aiMetadata = [], isLoading: loadingMeta } = useQuery({
    queryKey: ['ai-metadata-analytics'],
    queryFn: () => base44.entities.AIEventMetadata.list('-created_date', 500)
  });

  const { data: allEvents = [], isLoading: loadingEvents } = useQuery({
    queryKey: ['events-analytics'],
    queryFn: () => base44.entities.Event.list('-created_date', 1000)
  });

  if (loadingMeta || loadingEvents) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  // Calculate metrics
  const aiEvents = allEvents.filter(e => e.source_type === 'ai');
  const totalImported = aiEvents.length;
  const pending = aiMetadata.filter(m => m.requires_review && !m.approved_by && !m.rejected).length;
  const approved = aiMetadata.filter(m => m.approved_by).length;
  const rejected = aiMetadata.filter(m => m.rejected).length;
  const autoApproved = aiMetadata.filter(m => !m.requires_review && !m.rejected).length;
  
  const approvalRate = approved + autoApproved > 0 
    ? Math.round(((approved + autoApproved) / (approved + rejected + autoApproved)) * 100)
    : 0;

  const avgSafetyScore = aiMetadata.length > 0
    ? Math.round(aiMetadata.reduce((acc, m) => acc + (m.safety_score || 0), 0) / aiMetadata.length)
    : 0;

  const avgQualityScore = aiMetadata.length > 0
    ? Math.round(aiMetadata.reduce((acc, m) => acc + (m.quality_score || 0), 0) / aiMetadata.length)
    : 0;

  // Category distribution
  const categoryData = aiEvents.reduce((acc, event) => {
    const cat = event.category || 'other';
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {});

  const categoryChartData = Object.entries(categoryData).map(([name, value]) => ({
    name: name.replace(/_/g, ' '),
    value,
    percentage: Math.round((value / totalImported) * 100)
  }));

  // Source distribution
  const sourceData = aiMetadata.reduce((acc, meta) => {
    const source = meta.source || 'unknown';
    acc[source] = (acc[source] || 0) + 1;
    return acc;
  }, {});

  const sourceChartData = Object.entries(sourceData).map(([name, value]) => ({
    name,
    value
  }));

  // Timeline data (events per day over last 30 days)
  const timelineData = [];
  for (let i = 29; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    
    const eventsOnDay = aiMetadata.filter(m => {
      const metaDate = new Date(m.discovered_at).toISOString().split('T')[0];
      return metaDate === dateStr;
    }).length;
    
    timelineData.push({
      date: `${date.getMonth() + 1}/${date.getDate()}`,
      events: eventsOnDay
    });
  }

  // Safety score distribution
  const safetyBuckets = { 'High (80+)': 0, 'Medium (60-79)': 0, 'Low (<60)': 0 };
  aiMetadata.forEach(m => {
    if (m.safety_score >= 80) safetyBuckets['High (80+)']++;
    else if (m.safety_score >= 60) safetyBuckets['Medium (60-79)']++;
    else safetyBuckets['Low (<60)']++;
  });

  const safetyChartData = Object.entries(safetyBuckets).map(([name, value]) => ({
    name,
    value
  }));

  // Top keywords
  const keywordCount = {};
  aiEvents.forEach(event => {
    event.keywords?.forEach(keyword => {
      keywordCount[keyword] = (keywordCount[keyword] || 0) + 1;
    });
  });

  const topKeywords = Object.entries(keywordCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([keyword, count]) => ({ keyword, count }));

  // Moderation flags
  const flagData = {};
  aiMetadata.forEach(m => {
    m.moderation_flags?.forEach(flag => {
      flagData[flag] = (flagData[flag] || 0) + 1;
    });
  });

  const flagChartData = Object.entries(flagData)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, value]) => ({ name, value }));

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard
          title="Events Imported"
          value={totalImported}
          icon={Sparkles}
          color="purple"
        />
        <MetricCard
          title="Approval Rate"
          value={`${approvalRate}%`}
          icon={CheckCircle}
          color="green"
        />
        <MetricCard
          title="Pending Review"
          value={pending}
          icon={Clock}
          color="orange"
        />
        <MetricCard
          title="Avg Safety Score"
          value={avgSafetyScore}
          icon={Target}
          color="blue"
        />
      </div>

      {/* Status Overview */}
      <Card className="clay-card rounded-3xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-purple-600" />
            Status Breakdown
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4">
            <StatusCard label="Auto-Approved" count={autoApproved} color="green" />
            <StatusCard label="Manually Approved" count={approved} color="blue" />
            <StatusCard label="Pending Review" count={pending} color="yellow" />
            <StatusCard label="Rejected" count={rejected} color="red" />
          </div>
        </CardContent>
      </Card>

      {/* Charts Row 1 */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Category Distribution */}
        <Card className="clay-card rounded-3xl">
          <CardHeader>
            <CardTitle className="text-lg">Events by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryChartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percentage }) => `${name}: ${percentage}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Source Distribution */}
        <Card className="clay-card rounded-3xl">
          <CardHeader>
            <CardTitle className="text-lg">Events by Source</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={sourceChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#8B7FD6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Timeline Chart */}
      <Card className="clay-card rounded-3xl">
        <CardHeader>
          <CardTitle className="text-lg">Event Discovery Timeline (Last 30 Days)</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={timelineData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="events" stroke="#8B7FD6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Charts Row 2 */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Safety Score Distribution */}
        <Card className="clay-card rounded-3xl">
          <CardHeader>
            <CardTitle className="text-lg">Safety Score Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={safetyChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#A8E6CF" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Top Moderation Flags */}
        {flagChartData.length > 0 && (
          <Card className="clay-card rounded-3xl">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-500" />
                Top Moderation Flags
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={flagChartData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis type="category" dataKey="name" width={100} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#FF9CCF" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Top Keywords */}
      {topKeywords.length > 0 && (
        <Card className="clay-card rounded-3xl">
          <CardHeader>
            <CardTitle className="text-lg">Top Event Keywords</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              {topKeywords.map((item, idx) => (
                <motion.div
                  key={item.keyword}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Badge 
                    className="text-base px-4 py-2"
                    style={{ 
                      backgroundColor: COLORS[idx % COLORS.length],
                      color: 'white'
                    }}
                  >
                    {item.keyword} ({item.count})
                  </Badge>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Performance Metrics */}
      <Card className="clay-card rounded-3xl">
        <CardHeader>
          <CardTitle className="text-lg">Quality Metrics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Average Quality Score</p>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                    style={{ width: `${avgQualityScore}%` }}
                  />
                </div>
                <span className="text-2xl font-bold text-purple-600">{avgQualityScore}</span>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Average Safety Score</p>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
                    style={{ width: `${avgSafetyScore}%` }}
                  />
                </div>
                <span className="text-2xl font-bold text-green-600">{avgSafetyScore}</span>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Auto-Approval Rate</p>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-500"
                    style={{ width: `${Math.round((autoApproved / totalImported) * 100)}%` }}
                  />
                </div>
                <span className="text-2xl font-bold text-blue-600">
                  {Math.round((autoApproved / totalImported) * 100)}%
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function MetricCard({ title, value, icon: Icon, color }) {
  const colorClasses = {
    purple: "from-purple-400 to-pink-400",
    green: "from-green-400 to-emerald-400",
    orange: "from-orange-400 to-yellow-400",
    blue: "from-blue-400 to-cyan-400"
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Card className="clay-card rounded-2xl">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600 dark:text-gray-400">{title}</p>
            <div className={`p-2 rounded-lg bg-gradient-to-br ${colorClasses[color]}`}>
              <Icon className="w-4 h-4 text-white" />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-800 dark:text-gray-200">{value}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function StatusCard({ label, count, color }) {
  const colorClasses = {
    green: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
    blue: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
    yellow: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
    red: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
  };

  return (
    <div className="text-center">
      <div className={`${colorClasses[color]} rounded-2xl p-4`}>
        <p className="text-3xl font-bold mb-1">{count}</p>
        <p className="text-sm font-medium">{label}</p>
      </div>
    </div>
  );
}