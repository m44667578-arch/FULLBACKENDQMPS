import { useQuery } from "@tanstack/react-query";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Calendar, TrendingUp, CheckCircle, Book } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import type { User, Result, Attendance, ProgressReport, HomeTask } from "@shared/schema";

export default function StudentDashboard() {
  const { data: currentUser } = useQuery<User>({
    queryKey: ["/api/auth/me"],
  });

  const { data: results } = useQuery<Result[]>({
    queryKey: ["/api/results/student", currentUser?.studentId],
    enabled: !!currentUser?.studentId,
  });

  const { data: attendance } = useQuery<Attendance[]>({
    queryKey: ["/api/attendance/student", currentUser?.studentId],
    enabled: !!currentUser?.studentId,
  });

  const { data: progressReports } = useQuery<ProgressReport[]>({
    queryKey: ["/api/progress-reports/student", currentUser?.studentId],
    enabled: !!currentUser?.studentId,
  });

  const { data: homeTasks } = useQuery<HomeTask[]>({
    queryKey: ["/api/home-tasks/class", currentUser?.classLevel],
    enabled: !!currentUser?.classLevel,
  });

  const menuItems = [
    { title: "Dashboard", url: "/dashboard/student", icon: FileText },
    { title: "Results", url: "/dashboard/student/results", icon: FileText },
    { title: "Attendance", url: "/dashboard/student/attendance", icon: Calendar },
    { title: "Progress", url: "/dashboard/student/progress", icon: TrendingUp },
    { title: "Home Tasks", url: "/dashboard/student/tasks", icon: Book },
  ];

  const latestResult = results?.[0];
  const attendancePercentage = attendance
    ? (attendance.filter((a) => a.status === "present").length / attendance.length) * 100
    : 0;

  return (
    <DashboardLayout
      menuItems={menuItems}
      userInfo={{
        name: currentUser?.fullName || "Student",
        role: "Student",
      }}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-serif font-bold" data-testid="text-dashboard-title">Student Dashboard</h1>
          {currentUser?.studentId && (
            <p className="text-muted-foreground">Student ID: {currentUser.studentId} | Class: {currentUser.classLevel}</p>
          )}
        </div>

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
              <CardTitle className="text-sm font-medium">Position</CardTitle>
              <TrendingUp className="w-4 h-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {latestResult?.position ? `#${latestResult.position}` : "N/A"}
              </div>
              <p className="text-xs text-muted-foreground">Class rank</p>
            </CardContent>
          </Card>

          <Card className="hover-elevate">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Tasks</CardTitle>
              <CheckCircle className="w-4 h-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-pending-tasks">
                {homeTasks?.length || 0}
              </div>
              <p className="text-xs text-muted-foreground">Assignments</p>
            </CardContent>
          </Card>
        </div>

        {/* Latest Result Details */}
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
                  <p className="text-sm text-muted-foreground">Obtained Marks</p>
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

        {/* Home Tasks */}
        {homeTasks && homeTasks.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Pending Home Tasks</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {homeTasks.map((task) => (
                <Card key={task.id} className="p-4" data-testid={`card-task-${task.id}`}>
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <h4 className="font-semibold">{task.title}</h4>
                        <Badge variant="outline" className="mt-1">{task.subject}</Badge>
                      </div>
                      {task.dueDate && (
                        <Badge variant="secondary">
                          Due: {new Date(task.dueDate).toLocaleDateString()}
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{task.description}</p>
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
      </div>
    </DashboardLayout>
  );
}
