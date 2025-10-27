import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, X, MessageSquare } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Testimonial } from "@shared/schema";

export function ManageTestimonials() {
  const { toast } = useToast();

  const { data: testimonials, isLoading } = useQuery<Testimonial[]>({
    queryKey: ["/api/testimonials/all"],
  });

  const approveMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("POST", `/api/testimonials/${id}/approve`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/testimonials/all"] });
      queryClient.invalidateQueries({ queryKey: ["/api/testimonials/approved"] });
      toast({ title: "Testimonial Approved", description: "The testimonial will now appear on the homepage." });
    },
    onError: () => {
      toast({ title: "Approval Failed", description: "Please try again.", variant: "destructive" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("DELETE", `/api/testimonials/${id}`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/testimonials/all"] });
      queryClient.invalidateQueries({ queryKey: ["/api/testimonials/approved"] });
      toast({ title: "Testimonial Deleted", description: "The testimonial has been removed." });
    },
    onError: () => {
      toast({ title: "Deletion Failed", description: "Please try again.", variant: "destructive" });
    },
  });

  if (isLoading) {
    return <div className="space-y-4">
      {[...Array(3)].map((_, i) => (
        <Card key={i} className="animate-pulse">
          <CardContent className="p-6">
            <div className="h-24 bg-muted rounded" />
          </CardContent>
        </Card>
      ))}
    </div>;
  }

  if (!testimonials || testimonials.length === 0) {
    return (
      <div className="text-center py-12">
        <MessageSquare className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold mb-2">No Testimonials</h3>
        <p className="text-muted-foreground">Waiting for visitors to submit testimonials</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {testimonials.map((testimonial) => (
        <Card key={testimonial.id} className="hover-elevate" data-testid={`card-testimonial-${testimonial.id}`}>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row justify-between gap-4">
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-semibold" data-testid={`text-testimonial-name-${testimonial.id}`}>{testimonial.name}</h3>
                  <Badge className="capitalize">{testimonial.role}</Badge>
                  {testimonial.approved ? (
                    <Badge variant="default" className="bg-green-500">Approved</Badge>
                  ) : (
                    <Badge variant="secondary">Pending</Badge>
                  )}
                </div>
                <p className="text-muted-foreground italic">"{testimonial.message}"</p>
              </div>
              <div className="flex gap-2">
                {!testimonial.approved && (
                  <Button
                    variant="default"
                    size="sm"
                    onClick={() => approveMutation.mutate(testimonial.id)}
                    disabled={approveMutation.isPending}
                    data-testid={`button-approve-testimonial-${testimonial.id}`}
                  >
                    <Check className="w-4 h-4" />
                  </Button>
                )}
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => deleteMutation.mutate(testimonial.id)}
                  disabled={deleteMutation.isPending}
                  data-testid={`button-delete-testimonial-${testimonial.id}`}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
