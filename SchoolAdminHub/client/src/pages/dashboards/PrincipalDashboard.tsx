import { useQuery } from "@tanstack/react-query";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, UserCheck, UserX, Image as ImageIcon, Calendar, MessageSquare, FileText } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PendingApprovals } from "@/components/principal/PendingApprovals";
import { ManageUsers } from "@/components/principal/ManageUsers";
import { ManageGallery } from "@/components/principal/ManageGallery";
import { ManageEvents } from "@/components/principal/ManageEvents";
import { ManageTestimonials } from "@/components/principal/ManageTestimonials";
import { UploadResults } from "@/components/principal/UploadResults";
import type { User, SystemSetting } from "@shared/schema";

export default function PrincipalDashboard() {
  const { data: currentUser } = useQuery<User>({
    queryKey: ["/api/auth/me"],
  });

  const { data: pendingUsers } = useQuery<User[]>({
    queryKey: ["/api/users/pending"],
  });

  const { data: settings } = useQuery<SystemSetting[]>({
    queryKey: ["/api/system-settings"],
  });

  const studentCount = settings?.find((s) => s.key === "student_count")?.value || "0";
  const pendingCount = pendingUsers?.length || 0;

  const menuItems = [
    { title: "Overview", url: "/dashboard/principal", icon: Users },
    { title: "Approvals", url: "/dashboard/principal/approvals", icon: UserCheck },
    { title: "Manage Users", url: "/dashboard/principal/users", icon: Users },
    { title: "Gallery", url: "/dashboard/principal/gallery", icon: ImageIcon },
    { title: "Events", url: "/dashboard/principal/events", icon: Calendar },
    { title: "Testimonials", url: "/dashboard/principal/testimonials", icon: MessageSquare },
    { title: "Results", url: "/dashboard/principal/results", icon: FileText },
  ];

  return (
    <DashboardLayout
      menuItems={menuItems}
      userInfo={{
        name: currentUser?.fullName || "Principal",
        role: "Principal",
      }}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-serif font-bold" data-testid="text-dashboard-title">Principal Dashboard</h1>
          <p className="text-muted-foreground">Manage your school operations</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="hover-elevate">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Students</CardTitle>
              <Users className="w-4 h-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-total-students">{studentCount}</div>
              <p className="text-xs text-muted-foreground">Enrolled students</p>
            </CardContent>
          </Card>

          <Card className="hover-elevate">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Approvals</CardTitle>
              <UserCheck className="w-4 h-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-pending-approvals">{pendingCount}</div>
              <p className="text-xs text-muted-foreground">Awaiting review</p>
            </CardContent>
          </Card>

          <Card className="hover-elevate">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Staff</CardTitle>
              <Users className="w-4 h-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">16+</div>
              <p className="text-xs text-muted-foreground">Dedicated staff</p>
            </CardContent>
          </Card>

          <Card className="hover-elevate">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Quick Actions</CardTitle>
              <UserCheck className="w-4 h-4 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Manage content & users</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Card>
          <CardContent className="p-6">
            <Tabs defaultValue="approvals" className="space-y-4">
              <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6">
                <TabsTrigger value="approvals" data-testid="tab-approvals">Approvals</TabsTrigger>
                <TabsTrigger value="users" data-testid="tab-users">Users</TabsTrigger>
                <TabsTrigger value="gallery" data-testid="tab-gallery">Gallery</TabsTrigger>
                <TabsTrigger value="events" data-testid="tab-events">Events</TabsTrigger>
                <TabsTrigger value="testimonials" data-testid="tab-testimonials">Testimonials</TabsTrigger>
                <TabsTrigger value="results" data-testid="tab-results">Results</TabsTrigger>
              </TabsList>

              <TabsContent value="approvals" className="space-y-4">
                <PendingApprovals />
              </TabsContent>

              <TabsContent value="users" className="space-y-4">
                <ManageUsers />
              </TabsContent>

              <TabsContent value="gallery" className="space-y-4">
                <ManageGallery />
              </TabsContent>

              <TabsContent value="events" className="space-y-4">
                <ManageEvents />
              </TabsContent>

              <TabsContent value="testimonials" className="space-y-4">
                <ManageTestimonials />
              </TabsContent>

              <TabsContent value="results" className="space-y-4">
                <UploadResults />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
