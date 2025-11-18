import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, AlertTriangle, CheckCircle, Clock } from "lucide-react";
import { format } from "date-fns";

export default function SecurityAudit() {
  const { data: auditLogs = [], isLoading } = useQuery({
    queryKey: ['audit-logs'],
    queryFn: () => base44.entities.AuditLog.list('-created_date', 50),
    initialData: [],
  });

  const getActionIcon = (action) => {
    if (action.includes('delete') || action.includes('banned')) return AlertTriangle;
    if (action.includes('created') || action.includes('approved')) return CheckCircle;
    return Clock;
  };

  const getActionColor = (action) => {
    if (action.includes('delete') || action.includes('banned')) return 'text-red-500';
    if (action.includes('created') || action.includes('approved')) return 'text-green-500';
    return 'text-blue-500';
  };

  if (isLoading) {
    return <div className="flex justify-center p-8"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div></div>;
  }

  return (
    <Card className="clay-card rounded-3xl border-none">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-purple-500" />
          Security Audit Log
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {auditLogs.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              No audit logs yet
            </div>
          ) : (
            auditLogs.map((log) => {
              const Icon = getActionIcon(log.action);
              const colorClass = getActionColor(log.action);

              return (
                <div
                  key={log.id}
                  className="p-4 rounded-2xl bg-gray-50 dark:bg-slate-800/50 border border-gray-200 dark:border-slate-700"
                >
                  <div className="flex items-start gap-3">
                    <Icon className={`w-5 h-5 mt-0.5 ${colorClass}`} />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline">{log.entity_type}</Badge>
                        <Badge>{log.action.replace(/_/g, ' ')}</Badge>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Performed by: {log.performed_by}
                      </p>
                      {log.ip_address && (
                        <p className="text-xs text-gray-500 dark:text-gray-500">
                          IP: {log.ip_address}
                        </p>
                      )}
                      <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                        {format(new Date(log.created_date), "MMM d, yyyy 'at' h:mm a")}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </CardContent>
    </Card>
  );
}