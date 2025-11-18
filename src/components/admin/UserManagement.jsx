import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Ban, UserX, UserCheck, Mail, Calendar, LogIn } from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";

export default function UserManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [actionDialog, setActionDialog] = useState({ open: false, action: null, user: null });
  const [reason, setReason] = useState("");
  const queryClient = useQueryClient();

  const { data: users = [], isLoading } = useQuery({
    queryKey: ['admin-users'],
    queryFn: () => base44.entities.User.list('-created_date'),
  });

  const updateUserMutation = useMutation({
    mutationFn: ({ userId, data }) => base44.entities.User.update(userId, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['admin-users']);
      toast.success("User updated successfully");
      setActionDialog({ open: false, action: null, user: null });
      setReason("");
    },
  });

  const handleSuspend = (user) => {
    setActionDialog({ open: true, action: 'suspend', user });
  };

  const handleBan = (user) => {
    setActionDialog({ open: true, action: 'ban', user });
  };

  const handleUnsuspend = async (user) => {
    updateUserMutation.mutate({
      userId: user.id,
      data: { is_suspended: false, is_banned: false, suspension_reason: null, suspension_until: null }
    });
  };

  const confirmAction = () => {
    const { action, user } = actionDialog;
    
    if (action === 'suspend') {
      const suspensionUntil = new Date();
      suspensionUntil.setDate(suspensionUntil.getDate() + 7); // 7 days suspension
      
      updateUserMutation.mutate({
        userId: user.id,
        data: {
          is_suspended: true,
          suspension_reason: reason,
          suspension_until: suspensionUntil.toISOString()
        }
      });
    } else if (action === 'ban') {
      updateUserMutation.mutate({
        userId: user.id,
        data: {
          is_banned: true,
          is_suspended: true,
          suspension_reason: reason
        }
      });
    }
  };

  const filteredUsers = users.filter(user =>
    user.full_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (isLoading) {
    return <div className="flex justify-center p-8"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div></div>;
  }

  return (
    <>
      <Card className="clay-card rounded-3xl border-none">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>User Management</span>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 rounded-2xl"
              />
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredUsers.map((user) => (
              <div
                key={user.id}
                className="p-4 rounded-2xl bg-gray-50 dark:bg-slate-800/50 border border-gray-200 dark:border-slate-700"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-lg">{user.full_name || "Unknown"}</h3>
                      {user.role === 'admin' && (
                        <Badge className="bg-red-500 text-white">Admin</Badge>
                      )}
                      {user.user_type === 'organizer' && (
                        <Badge className="bg-purple-500 text-white">Organizer</Badge>
                      )}
                      {user.is_banned && (
                        <Badge className="bg-black text-white">Banned</Badge>
                      )}
                      {user.is_suspended && !user.is_banned && (
                        <Badge className="bg-orange-500 text-white">Suspended</Badge>
                      )}
                    </div>
                    
                    <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        {user.email}
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        Joined {format(new Date(user.created_date), "MMM d, yyyy")}
                      </div>
                      {user.last_login && (
                        <div className="flex items-center gap-2">
                          <LogIn className="w-4 h-4" />
                          Last login: {format(new Date(user.last_login), "MMM d, yyyy")}
                        </div>
                      )}
                      {user.suspension_reason && (
                        <div className="text-red-600 dark:text-red-400 mt-2">
                          Reason: {user.suspension_reason}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {!user.is_suspended && !user.is_banned && user.role !== 'admin' && (
                      <>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleSuspend(user)}
                          className="rounded-2xl border-orange-500 text-orange-600 hover:bg-orange-50"
                        >
                          <Ban className="w-4 h-4 mr-1" />
                          Suspend
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleBan(user)}
                          className="rounded-2xl border-red-500 text-red-600 hover:bg-red-50"
                        >
                          <UserX className="w-4 h-4 mr-1" />
                          Ban
                        </Button>
                      </>
                    )}
                    {(user.is_suspended || user.is_banned) && user.role !== 'admin' && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleUnsuspend(user)}
                        className="rounded-2xl border-green-500 text-green-600 hover:bg-green-50"
                      >
                        <UserCheck className="w-4 h-4 mr-1" />
                        Restore
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Action Confirmation Dialog */}
      <Dialog open={actionDialog.open} onOpenChange={(open) => setActionDialog({ ...actionDialog, open })}>
        <DialogContent className="clay-card rounded-3xl">
          <DialogHeader>
            <DialogTitle>
              {actionDialog.action === 'suspend' ? 'Suspend User' : 'Ban User'}
            </DialogTitle>
            <DialogDescription>
              {actionDialog.action === 'suspend'
                ? 'This will suspend the user for 7 days. They will not be able to access the platform.'
                : 'This will permanently ban the user from the platform.'}
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Textarea
              placeholder="Reason for this action..."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="rounded-2xl"
            />
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setActionDialog({ open: false, action: null, user: null })}
              className="rounded-2xl"
            >
              Cancel
            </Button>
            <Button
              onClick={confirmAction}
              disabled={!reason}
              className="rounded-2xl bg-red-500 hover:bg-red-600 text-white"
            >
              Confirm {actionDialog.action === 'suspend' ? 'Suspension' : 'Ban'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}