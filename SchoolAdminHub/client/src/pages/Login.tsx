import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GraduationCap } from "lucide-react";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export default function Login() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("student");
  const [loading, setLoading] = useState(false);

  // Form states
  const [studentForm, setStudentForm] = useState({ studentId: "", password: "" });
  const [staffForm, setStaffForm] = useState({ code: "", password: "" });
  const [principalForm, setPrincipalForm] = useState({ email: "", password: "" });

  const handleStudentLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await apiRequest("POST", "/api/auth/login", {
        ...studentForm,
        type: "student"
      });
      toast({ title: "Login Successful", description: "Welcome back!" });
      setLocation("/dashboard/student");
    } catch (error: any) {
      toast({
        title: "Login Failed",
        description: error.message || "Invalid credentials or account not approved",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleStaffLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await apiRequest("POST", "/api/auth/login", {
        ...staffForm,
        type: "staff"
      });
      toast({ title: "Login Successful", description: "Welcome back!" });
      // Check role and redirect accordingly
      setLocation("/dashboard/teacher");
    } catch (error: any) {
      toast({
        title: "Login Failed",
        description: error.message || "Invalid School Master Code",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handlePrincipalLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await apiRequest("POST", "/api/auth/login", {
        ...principalForm,
        type: "principal"
      });
      toast({ title: "Login Successful", description: "Welcome, Principal!" });
      setLocation("/dashboard/principal");
    } catch (error: any) {
      toast({
        title: "Login Failed",
        description: error.message || "Invalid credentials",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-primary/10 via-background to-accent/10 p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Logo */}
        <div className="text-center space-y-2">
          <Link href="/">
            <a className="inline-flex items-center gap-2 hover-elevate rounded-md px-3 py-2">
              <GraduationCap className="w-10 h-10 text-primary" />
              <div className="flex flex-col items-start">
                <span className="font-serif font-bold text-2xl leading-none">QMPS</span>
                <span className="text-sm text-muted-foreground leading-none">School Management System</span>
              </div>
            </a>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Login to Your Account</CardTitle>
            <CardDescription>Select your role and enter your credentials</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="student" data-testid="tab-student">Student/Parent</TabsTrigger>
                <TabsTrigger value="staff" data-testid="tab-staff">Staff</TabsTrigger>
                <TabsTrigger value="principal" data-testid="tab-principal">Principal</TabsTrigger>
              </TabsList>

              <TabsContent value="student" className="space-y-4 mt-4">
                <form onSubmit={handleStudentLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="student-id">Student ID</Label>
                    <Input
                      id="student-id"
                      placeholder="QMPS-PG-001"
                      value={studentForm.studentId}
                      onChange={(e) => setStudentForm({ ...studentForm, studentId: e.target.value })}
                      data-testid="input-student-id"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="student-password">Password</Label>
                    <Input
                      id="student-password"
                      type="password"
                      value={studentForm.password}
                      onChange={(e) => setStudentForm({ ...studentForm, password: e.target.value })}
                      data-testid="input-student-password"
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={loading} data-testid="button-student-login">
                    {loading ? "Logging in..." : "Login as Student"}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="staff" className="space-y-4 mt-4">
                <form onSubmit={handleStaffLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="staff-code">School Master Code</Label>
                    <Input
                      id="staff-code"
                      placeholder="QMPS-512&786"
                      value={staffForm.code}
                      onChange={(e) => setStaffForm({ ...staffForm, code: e.target.value })}
                      data-testid="input-staff-code"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="staff-password">Password</Label>
                    <Input
                      id="staff-password"
                      type="password"
                      value={staffForm.password}
                      onChange={(e) => setStaffForm({ ...staffForm, password: e.target.value })}
                      data-testid="input-staff-password"
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={loading} data-testid="button-staff-login">
                    {loading ? "Logging in..." : "Login as Staff"}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="principal" className="space-y-4 mt-4">
                <form onSubmit={handlePrincipalLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="principal-email">Email</Label>
                    <Input
                      id="principal-email"
                      type="email"
                      placeholder="principalqmps@gmail.com"
                      value={principalForm.email}
                      onChange={(e) => setPrincipalForm({ ...principalForm, email: e.target.value })}
                      data-testid="input-principal-email"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="principal-password">Password</Label>
                    <Input
                      id="principal-password"
                      type="password"
                      value={principalForm.password}
                      onChange={(e) => setPrincipalForm({ ...principalForm, password: e.target.value })}
                      data-testid="input-principal-password"
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={loading} data-testid="button-principal-login">
                    {loading ? "Logging in..." : "Login as Principal"}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>

            <div className="mt-6 text-center text-sm">
              <p className="text-muted-foreground">
                Don't have an account?{" "}
                <Link href="/signup">
                  <a className="text-primary hover:underline" data-testid="link-signup">
                    Sign up here
                  </a>
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="text-center">
          <Link href="/">
            <a className="text-sm text-muted-foreground hover:text-foreground" data-testid="link-back-home">
              ← Back to Home
            </a>
          </Link>
        </div>
      </div>
    </div>
  );
}
