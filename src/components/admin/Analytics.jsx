import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { TrendingUp, Users, Calendar, Eye } from "lucide-react";

const COLORS = ['#8B7FD6', '#A8E6CF', '#FFB5C2', '#A8D8EA', '#FFD4B5'];

export default function Analytics() {
  const { data: events = [] } = useQuery({
    queryKey: ['admin-events'],
    queryFn: () => base44.entities.Event.list(),
    initialData: [],
  });

  const { data: users = [] } = useQuery({
    queryKey: ['admin-users'],
    queryFn: () => base44.entities.User.list(),
    initialData: [],
  });

  // Calculate analytics
  const categoryData = events.reduce((acc, event) => {
    const category = event.category || 'other';
    acc[category] = (acc[category] || 0) + 1;
    return acc;
  }, {});

  const categoryChartData = Object.entries(categoryData).map(([name, value]) => ({
    name: name.replace(/_/g, ' '),
    value
  }));

  const userTypeData = users.reduce((acc, user) => {
    const type = user.user_type || 'attendee';
    acc[type] = (acc[type] || 0) + 1;
    return acc;
  }, {});

  const userTypeChartData = Object.entries(userTypeData).map(([name, value]) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1),
    value
  }));

  const totalViews = events.reduce((sum, event) => sum + (event.view_count || 0), 0);
  const totalInteractions = events.reduce((sum, event) => 
    sum + (event.interested_count || 0) + (event.cool_count || 0), 0
  );

  return (
    <div className="grid gap-6">
      {/* Key Metrics */}
      <div className="grid md:grid-cols-4 gap-6">
        <MetricCard
          title="Total Events"
          value={events.length}
          icon={Calendar}
          color="purple"
        />
        <MetricCard
          title="Total Users"
          value={users.length}
          icon={Users}
          color="blue"
        />
        <MetricCard
          title="Total Views"
          value={totalViews}
          icon={Eye}
          color="green"
        />
        <MetricCard
          title="Interactions"
          value={totalInteractions}
          icon={TrendingUp}
          color="pink"
        />
      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Events by Category */}
        <Card className="clay-card rounded-3xl border-none">
          <CardHeader>
            <CardTitle>Events by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryChartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => entry.name}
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

        {/* Users by Type */}
        <Card className="clay-card rounded-3xl border-none">
          <CardHeader>
            <CardTitle>User Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={userTypeChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#8B7FD6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Top Events */}
      <Card className="clay-card rounded-3xl border-none">
        <CardHeader>
          <CardTitle>Most Popular Events</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {events
              .sort((a, b) => (b.interested_count || 0) - (a.interested_count || 0))
              .slice(0, 5)
              .map((event, index) => (
                <div key={event.id} className="flex items-center justify-between p-3 rounded-2xl bg-gray-50 dark:bg-slate-800/50">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-semibold">{event.title}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{event.location_name}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {event.interested_count || 0} interested
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {event.view_count || 0} views
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function MetricCard({ title, value, icon: Icon, color }) {
  const colorClasses = {
    purple: "from-purple-400 to-pink-400",
    blue: "from-blue-400 to-cyan-400",
    green: "from-green-400 to-emerald-400",
    pink: "from-pink-400 to-rose-400"
  };

  return (
    <Card className="clay-card rounded-3xl border-none">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{title}</p>
            <p className="text-3xl font-bold">{value}</p>
          </div>
          <div className={`p-3 rounded-2xl bg-gradient-to-br ${colorClasses[color]}`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}