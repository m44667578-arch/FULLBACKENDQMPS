import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, X, User as UserIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { User } from "@shared/schema";

export function PendingApprovals() {
  const { toast } = useToast();
  
  const { data: pendingUsers, isLoading } = useQuery<User[]>({
    queryKey: ["/api/users/pending"],
  });

  const approveMutation = useMutation({
    mutationFn: async (userId: string) => {
      return await apiRequest("POST", `/api/users/${userId}/approve`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/users/pending"] });
      queryClient.invalidateQueries({ queryKey: ["/api/system-settings"] });
      toast({ title: "User Approved", description: "The user can now access their dashboard." });
    },
    onError: () => {
      toast({ title: "Approval Failed", description: "Please try again.", variant: "destructive" });
    },
  });

  const rejectMutation = useMutation({
    mutationFn: async (userId: string) => {
      return await apiRequest("POST", `/api/users/${userId}/reject`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/users/pending"] });
      toast({ title: "User Rejected", description: "The application has been declined." });
    },
    onError: () => {
      toast({ title: "Rejection Failed", description: "Please try again.", variant: "destructive" });
    },
  });

  if (isLoading) {
    return <div className="space-y-4">
      {[...Array(3)].map((_, i) => (
        <Card key={i} className="animate-pulse">
          <CardContent className="p-6">
            <div className="h-20 bg-muted rounded" />
          </CardContent>
        </Card>
      ))}
    </div>;
  }

  if (!pendingUsers || pendingUsers.length === 0) {
    return (
      <div className="text-center py-12">
        <UserIcon className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold mb-2">No Pending Approvals</h3>
        <p className="text-muted-foreground">All applications have been reviewed</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {pendingUsers.map((user) => (
        <Card key={user.id} className="hover-elevate" data-testid={`card-pending-user-${user.id}`}>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-semibold" data-testid={`text-pending-name-${user.id}`}>{user.fullName}</h3>
                  <Badge className="capitalize">{user.role}</Badge>
                  {user.classLevel && <Badge variant="outline">Class: {user.classLevel}</Badge>}
                </div>
                <div className="text-sm text-muted-foreground space-y-1">
                  <p>Email: {user.email}</p>
                  {user.phone && <p>Phone: {user.phone}</p>}
                  {user.address && <p>Address: {user.address}</p>}
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="default"
                  size="sm"
                  onClick={() => approveMutation.mutate(user.id)}
                  disabled={approveMutation.isPending}
                  data-testid={`button-approve-${user.id}`}
                >
                  <Check className="w-4 h-4 mr-1" />
                  Approve
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => rejectMutation.mutate(user.id)}
                  disabled={rejectMutation.isPending}
                  data-testid={`button-reject-${user.id}`}
                >
                  <X className="w-4 h-4 mr-1" />
                  Reject
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
