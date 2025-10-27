import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { User, FileText, Calendar, AlertCircle, TrendingUp } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import type { User as UserType, Child, Result, Attendance, Complaint, ProgressReport } from "@shared/schema";

export default function ParentDashboard() {
  const [selectedChildId, setSelectedChildId] = useState<string>("");

  const { data: currentUser } = useQuery<UserType>({
    queryKey: ["/api/auth/me"],
  });

  const { data: children } = useQuery<Child[]>({
    queryKey: ["/api/children", currentUser?.id],
    enabled: !!currentUser?.id,
  });

  const selectedChild = children?.find((c) => c.id === selectedChildId);

  const { data: results } = useQuery<Result[]>({
    queryKey: ["/api/results/student", selectedChild?.studentId],
    enabled: !!selectedChild?.studentId,
  });

  const { data: attendance } = useQuery<Attendance[]>({
    queryKey: ["/api/attendance/student", selectedChild?.studentId],
    enabled: !!selectedChild?.studentId,
  });

  const { data: complaints } = useQuery<Complaint[]>({
    queryKey: ["/api/complaints/student", selectedChild?.studentId],
    enabled: !!selectedChild?.studentId,
  });

  const { data: progressReports } = useQuery<ProgressReport[]>({
    queryKey: ["/api/progress-reports/student", selectedChild?.studentId],
    enabled: !!selectedChild?.studentId,
  });

  const menuItems = [
    { title: "Dashboard", url: "/dashboard/parent", icon: User },
    { title: "Results", url: "/dashboard/parent/results", icon: FileText },
    { title: "Attendance", url: "/dashboard/parent/attendance", icon: Calendar },
    { title: "Progress", url: "/dashboard/parent/progress", icon: TrendingUp },
    { title: "Complaints", url: "/dashboard/parent/complaints", icon: AlertCircle },
  ];

  const latestResult = results?.[0];
  const attendancePercentage = attendance
    ? (attendance.filter((a) => a.status === "present").length / attendance.length) * 100
    : 0;

  // Auto-select first child if not selected
  if (children && children.length > 0 && !selectedChildId) {
    setSelectedChildId(children[0].id);
  }

  return (
    <DashboardLayout
      menuItems={menuItems}
      userInfo={{
        name: currentUser?.fullName || "Parent",
        role: "Parent",
      }}
    >
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-serif font-bold" data-testid="text-dashboard-title">Parent Dashboard</h1>
            <p className="text-muted-foreground">Monitor your child's academic progress</p>
          </div>

          {/* Child Selector */}
          {children && children.length > 0 && (
            <div className="w-full md:w-auto">
              <Select value={selectedChildId} onValueChange={setSelectedChildId}>
                <SelectTrigger className="min-w-[200px]" data-testid="select-child">
                  <SelectValue placeholder="Select a child" />
                </SelectTrigger>
                <SelectContent>
                  {children.map((child) => (
                    <SelectItem key={child.id} value={child.id}>
                      {child.childName} - Class {child.classLevel}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
        </div>

        {!selectedChild ? (
          <Card>
            <CardContent className="p-12 text-center">
              <User className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Child Selected</h3>
              <p className="text-muted-foreground">Please select a child from the dropdown to view their information</p>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="hover-elevate">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Latest Result</CardTitle>
                  <FileText className="w-4 h-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold" data-testid="text-latest-percentage">
                    {latestResult?.percentage || "N/A"}%
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {latestResult?.examName || "No results yet"}
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-elevate">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Attendance</CardTitle>
                  <Calendar className="w-4 h-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold" data-testid="text-attendance-percentage">
                    {attendancePercentage.toFixed(0)}%
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {attendance?.filter((a) => a.status === "present").length || 0} / {attendance?.length || 0} days
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-elevate">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Class Position</CardTitle>
                  <TrendingUp className="w-4 h-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {latestResult?.position ? `#${latestResult.position}` : "N/A"}
                  </div>
                  <p className="text-xs text-muted-foreground">Current rank</p>
                </CardContent>
              </Card>

              <Card className="hover-elevate">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Complaints</CardTitle>
                  <AlertCircle className="w-4 h-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold" data-testid="text-complaints-count">
                    {complaints?.length || 0}
                  </div>
                  <p className="text-xs text-muted-foreground">From teachers</p>
                </CardContent>
              </Card>
            </div>

            {/* Latest Result */}
            {latestResult && (
              <Card>
                <CardHeader>
                  <CardTitle>Latest Result: {latestResult.examName}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Marks</p>
                      <p className="text-2xl font-bold">{latestResult.totalMarks}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Obtained</p>
                      <p className="text-2xl font-bold">{latestResult.obtainedMarks}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Percentage</p>
                      <p className="text-2xl font-bold">{latestResult.percentage}%</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Position</p>
                      <p className="text-2xl font-bold">#{latestResult.position}</p>
                    </div>
                  </div>

                  {latestResult.subjects && (
                    <div className="space-y-3">
                      <h3 className="font-semibold">Subject-wise Performance</h3>
                      <div className="grid md:grid-cols-2 gap-3">
                        {JSON.parse(latestResult.subjects).map((subject: any, index: number) => (
                          <Card key={index} className="p-4">
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <h4 className="font-semibold">{subject.subject}</h4>
                                <p className="text-sm text-muted-foreground">
                                  {subject.marks} / {subject.totalMarks}
                                </p>
                              </div>
                              <Badge>{((subject.marks / subject.totalMarks) * 100).toFixed(0)}%</Badge>
                            </div>
                            <Progress value={(subject.marks / subject.totalMarks) * 100} />
                          </Card>
                        ))}
                      </div>
                    </div>
                  )}

                  {latestResult.remarks && (
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <p className="text-sm font-semibold mb-1">Remarks:</p>
                      <p className="text-muted-foreground">{latestResult.remarks}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Complaints */}
            {complaints && complaints.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Teacher Complaints</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {complaints.map((complaint) => (
                    <Card key={complaint.id} className="p-4 bg-orange-50 dark:bg-orange-950/20 border-orange-200 dark:border-orange-800" data-testid={`card-complaint-${complaint.id}`}>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Badge variant="destructive">Complaint</Badge>
                          <span className="text-sm text-muted-foreground">
                            {new Date(complaint.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-sm">{complaint.complaintText}</p>
                      </div>
                    </Card>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Progress Report */}
            {progressReports && progressReports.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Latest Progress Report</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {progressReports.slice(0, 1).map((report) => (
                    <div key={report.id} className="space-y-3">
                      <div>
                        <h4 className="font-semibold mb-1">Term: {report.term}</h4>
                      </div>
                      {report.academicStrength && (
                        <div>
                          <p className="text-sm font-semibold text-green-600 dark:text-green-400">Academic Strengths:</p>
                          <p className="text-sm text-muted-foreground">{report.academicStrength}</p>
                        </div>
                      )}
                      {report.areasOfImprovement && (
                        <div>
                          <p className="text-sm font-semibold text-orange-600 dark:text-orange-400">Areas for Improvement:</p>
                          <p className="text-sm text-muted-foreground">{report.areasOfImprovement}</p>
                        </div>
                      )}
                      {report.teacherComments && (
                        <div>
                          <p className="text-sm font-semibold">Teacher Comments:</p>
                          <p className="text-sm text-muted-foreground">{report.teacherComments}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
