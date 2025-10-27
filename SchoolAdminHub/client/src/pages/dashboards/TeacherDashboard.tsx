import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, AlertCircle, CheckCircle2, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { User } from "@shared/schema";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function TeacherDashboard() {
  const { toast } = useToast();
  const [attendanceOpen, setAttendanceOpen] = useState(false);
  const [complaintOpen, setComplaintOpen] = useState(false);
  
  const [attendanceForm, setAttendanceForm] = useState({
    studentId: "",
    classLevel: "",
    date: new Date().toISOString().split("T")[0],
    status: "present",
  });

  const [complaintForm, setComplaintForm] = useState({
    studentId: "",
    studentName: "",
    classLevel: "",
    complaintText: "",
  });

  const { data: currentUser } = useQuery<User>({
    queryKey: ["/api/auth/me"],
  });

  const attendanceMutation = useMutation({
    mutationFn: async (data: typeof attendanceForm) => {
      return await apiRequest("POST", "/api/attendance", data);
    },
    onSuccess: () => {
      toast({ title: "Attendance Marked", description: "Student attendance has been recorded." });
      setAttendanceForm({
        studentId: "",
        classLevel: "",
        date: new Date().toISOString().split("T")[0],
        status: "present",
      });
      setAttendanceOpen(false);
    },
    onError: () => {
      toast({ title: "Marking Failed", description: "Please try again.", variant: "destructive" });
    },
  });

  const complaintMutation = useMutation({
    mutationFn: async (data: typeof complaintForm) => {
      return await apiRequest("POST", "/api/complaints", data);
    },
    onSuccess: () => {
      toast({ title: "Complaint Filed", description: "The complaint has been sent to the parent." });
      setComplaintForm({
        studentId: "",
        studentName: "",
        classLevel: "",
        complaintText: "",
      });
      setComplaintOpen(false);
    },
    onError: () => {
      toast({ title: "Filing Failed", description: "Please try again.", variant: "destructive" });
    },
  });

  const handleAttendanceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!attendanceForm.studentId || !attendanceForm.classLevel) {
      toast({ title: "Missing Information", description: "Please fill in all required fields.", variant: "destructive" });
      return;
    }
    attendanceMutation.mutate(attendanceForm);
  };

  const handleComplaintSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!complaintForm.studentId || !complaintForm.studentName || !complaintForm.classLevel || !complaintForm.complaintText) {
      toast({ title: "Missing Information", description: "Please fill in all required fields.", variant: "destructive" });
      return;
    }
    complaintMutation.mutate(complaintForm);
  };

  const menuItems = [
    { title: "Dashboard", url: "/dashboard/teacher", icon: Calendar },
    { title: "Mark Attendance", url: "/dashboard/teacher/attendance", icon: CheckCircle2 },
    { title: "File Complaint", url: "/dashboard/teacher/complaint", icon: AlertCircle },
  ];

  const classLevels = ["PG", "KG", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"];

  return (
    <DashboardLayout
      menuItems={menuItems}
      userInfo={{
        name: currentUser?.fullName || "Teacher",
        role: "Teacher",
      }}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-serif font-bold" data-testid="text-dashboard-title">Teacher Dashboard</h1>
          <p className="text-muted-foreground">Manage student attendance and file complaints</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="hover-elevate">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                Mark Attendance
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Record student attendance for today's classes
              </p>
              <Dialog open={attendanceOpen} onOpenChange={setAttendanceOpen}>
                <DialogTrigger asChild>
                  <Button className="w-full" data-testid="button-open-attendance">
                    <Calendar className="w-4 h-4 mr-2" />
                    Mark Attendance
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Mark Student Attendance</DialogTitle>
                    <DialogDescription>Record attendance for a student</DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleAttendanceSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="attendance-student-id">Student ID *</Label>
                      <Input
                        id="attendance-student-id"
                        placeholder="QMPS-PG-001"
                        value={attendanceForm.studentId}
                        onChange={(e) => setAttendanceForm({ ...attendanceForm, studentId: e.target.value })}
                        data-testid="input-attendance-student-id"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="attendance-class">Class Level *</Label>
                      <Select
                        value={attendanceForm.classLevel}
                        onValueChange={(value) => setAttendanceForm({ ...attendanceForm, classLevel: value })}
                      >
                        <SelectTrigger id="attendance-class" data-testid="select-attendance-class">
                          <SelectValue placeholder="Select class" />
                        </SelectTrigger>
                        <SelectContent>
                          {classLevels.map((level) => (
                            <SelectItem key={level} value={level}>{level}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="attendance-date">Date *</Label>
                      <Input
                        id="attendance-date"
                        type="date"
                        value={attendanceForm.date}
                        onChange={(e) => setAttendanceForm({ ...attendanceForm, date: e.target.value })}
                        data-testid="input-attendance-date"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="attendance-status">Status *</Label>
                      <Select
                        value={attendanceForm.status}
                        onValueChange={(value) => setAttendanceForm({ ...attendanceForm, status: value })}
                      >
                        <SelectTrigger id="attendance-status" data-testid="select-attendance-status">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="present">Present</SelectItem>
                          <SelectItem value="absent">Absent</SelectItem>
                          <SelectItem value="leave">Leave</SelectItem>
                          <SelectItem value="holiday">Holiday</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 justify-end">
                      <Button type="button" variant="outline" onClick={() => setAttendanceOpen(false)}>Cancel</Button>
                      <Button type="submit" disabled={attendanceMutation.isPending} data-testid="button-submit-attendance">
                        {attendanceMutation.isPending ? "Marking..." : "Mark Attendance"}
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>

          <Card className="hover-elevate">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-primary" />
                File Complaint
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Send behavioral or academic concerns to parents
              </p>
              <Dialog open={complaintOpen} onOpenChange={setComplaintOpen}>
                <DialogTrigger asChild>
                  <Button className="w-full" variant="outline" data-testid="button-open-complaint">
                    <AlertCircle className="w-4 h-4 mr-2" />
                    File Complaint
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>File Student Complaint</DialogTitle>
                    <DialogDescription>Report concerns to the parent</DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleComplaintSubmit} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="complaint-student-id">Student ID *</Label>
                        <Input
                          id="complaint-student-id"
                          placeholder="QMPS-PG-001"
                          value={complaintForm.studentId}
                          onChange={(e) => setComplaintForm({ ...complaintForm, studentId: e.target.value })}
                          data-testid="input-complaint-student-id"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="complaint-student-name">Student Name *</Label>
                        <Input
                          id="complaint-student-name"
                          placeholder="John Doe"
                          value={complaintForm.studentName}
                          onChange={(e) => setComplaintForm({ ...complaintForm, studentName: e.target.value })}
                          data-testid="input-complaint-student-name"
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="complaint-class">Class Level *</Label>
                      <Select
                        value={complaintForm.classLevel}
                        onValueChange={(value) => setComplaintForm({ ...complaintForm, classLevel: value })}
                      >
                        <SelectTrigger id="complaint-class" data-testid="select-complaint-class">
                          <SelectValue placeholder="Select class" />
                        </SelectTrigger>
                        <SelectContent>
                          {classLevels.map((level) => (
                            <SelectItem key={level} value={level}>{level}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="complaint-text">Complaint *</Label>
                      <Textarea
                        id="complaint-text"
                        placeholder="Describe the behavioral or academic concern..."
                        value={complaintForm.complaintText}
                        onChange={(e) => setComplaintForm({ ...complaintForm, complaintText: e.target.value })}
                        rows={4}
                        data-testid="input-complaint-text"
                        required
                      />
                    </div>
                    <div className="flex gap-2 justify-end">
                      <Button type="button" variant="outline" onClick={() => setComplaintOpen(false)}>Cancel</Button>
                      <Button type="submit" disabled={complaintMutation.isPending} data-testid="button-submit-complaint">
                        {complaintMutation.isPending ? "Filing..." : "File Complaint"}
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        </div>

        {/* Information Card */}
        <Card>
          <CardContent className="p-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Teacher Responsibilities</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 text-green-500 flex-shrink-0" />
                  <span>Mark daily attendance for all students in your classes</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 text-green-500 flex-shrink-0" />
                  <span>File complaints to notify parents of behavioral or academic concerns</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 text-green-500 flex-shrink-0" />
                  <span>Ensure accurate Student IDs and class levels when recording information</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 text-green-500 flex-shrink-0" />
                  <span>Maintain professional communication with parents through the complaint system</span>
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
