import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { GraduationCap } from "lucide-react";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export default function Signup() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("student");
  const [loading, setLoading] = useState(false);

  const [studentForm, setStudentForm] = useState({
    email: "",
    password: "",
    fullName: "",
    classLevel: "",
    phone: "",
    address: "",
  });

  const [parentForm, setParentForm] = useState({
    email: "",
    password: "",
    fullName: "",
    phone: "",
    address: "",
    children: [{ childName: "", classLevel: "", studentId: "" }],
  });

  const [teacherForm, setTeacherForm] = useState({
    email: "",
    password: "",
    fullName: "",
    phone: "",
    address: "",
  });

  const addChild = () => {
    setParentForm({
      ...parentForm,
      children: [...parentForm.children, { childName: "", classLevel: "", studentId: "" }],
    });
  };

  const removeChild = (index: number) => {
    setParentForm({
      ...parentForm,
      children: parentForm.children.filter((_, i) => i !== index),
    });
  };

  const updateChild = (index: number, field: string, value: string) => {
    const updated = [...parentForm.children];
    updated[index] = { ...updated[index], [field]: value };
    setParentForm({ ...parentForm, children: updated });
  };

  const handleStudentSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await apiRequest("POST", "/api/auth/signup", { ...studentForm, role: "student" });
      toast({
        title: "Account Created",
        description: "Your account is pending approval by the principal.",
      });
      setLocation("/login");
    } catch (error: any) {
      toast({
        title: "Signup Failed",
        description: error.message || "Please try again",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleParentSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await apiRequest("POST", "/api/auth/signup", { ...parentForm, role: "parent" });
      toast({
        title: "Account Created",
        description: "Your account is pending approval by the principal.",
      });
      setLocation("/login");
    } catch (error: any) {
      toast({
        title: "Signup Failed",
        description: error.message || "Please try again",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleTeacherSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await apiRequest("POST", "/api/auth/signup", { ...teacherForm, role: "teacher" });
      toast({
        title: "Account Created",
        description: "Your account is pending approval by the principal.",
      });
      setLocation("/login");
    } catch (error: any) {
      toast({
        title: "Signup Failed",
        description: error.message || "Please try again",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const classLevels = ["PG", "KG", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-primary/10 via-background to-accent/10 p-4">
      <div className="w-full max-w-2xl space-y-6 my-8">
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
            <CardTitle>Create an Account</CardTitle>
            <CardDescription>Select your role and fill in your details</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="student" data-testid="tab-student">Student</TabsTrigger>
                <TabsTrigger value="parent" data-testid="tab-parent">Parent</TabsTrigger>
                <TabsTrigger value="teacher" data-testid="tab-teacher">Teacher</TabsTrigger>
              </TabsList>

              <TabsContent value="student" className="space-y-4 mt-4">
                <form onSubmit={handleStudentSignup} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="student-name">Full Name</Label>
                      <Input
                        id="student-name"
                        value={studentForm.fullName}
                        onChange={(e) => setStudentForm({ ...studentForm, fullName: e.target.value })}
                        data-testid="input-student-name"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="student-class">Class Level</Label>
                      <Select
                        value={studentForm.classLevel}
                        onValueChange={(value) => setStudentForm({ ...studentForm, classLevel: value })}
                      >
                        <SelectTrigger id="student-class" data-testid="select-student-class">
                          <SelectValue placeholder="Select class" />
                        </SelectTrigger>
                        <SelectContent>
                          {classLevels.map((level) => (
                            <SelectItem key={level} value={level}>{level}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="student-email">Email</Label>
                    <Input
                      id="student-email"
                      type="email"
                      value={studentForm.email}
                      onChange={(e) => setStudentForm({ ...studentForm, email: e.target.value })}
                      data-testid="input-student-email"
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
                  <div className="space-y-2">
                    <Label htmlFor="student-phone">Phone</Label>
                    <Input
                      id="student-phone"
                      value={studentForm.phone}
                      onChange={(e) => setStudentForm({ ...studentForm, phone: e.target.value })}
                      data-testid="input-student-phone"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="student-address">Address</Label>
                    <Input
                      id="student-address"
                      value={studentForm.address}
                      onChange={(e) => setStudentForm({ ...studentForm, address: e.target.value })}
                      data-testid="input-student-address"
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={loading} data-testid="button-student-signup">
                    {loading ? "Creating Account..." : "Sign Up as Student"}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="parent" className="space-y-4 mt-4">
                <form onSubmit={handleParentSignup} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="parent-name">Full Name</Label>
                    <Input
                      id="parent-name"
                      value={parentForm.fullName}
                      onChange={(e) => setParentForm({ ...parentForm, fullName: e.target.value })}
                      data-testid="input-parent-name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="parent-email">Email</Label>
                    <Input
                      id="parent-email"
                      type="email"
                      value={parentForm.email}
                      onChange={(e) => setParentForm({ ...parentForm, email: e.target.value })}
                      data-testid="input-parent-email"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="parent-password">Password</Label>
                    <Input
                      id="parent-password"
                      type="password"
                      value={parentForm.password}
                      onChange={(e) => setParentForm({ ...parentForm, password: e.target.value })}
                      data-testid="input-parent-password"
                      required
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="parent-phone">Phone</Label>
                      <Input
                        id="parent-phone"
                        value={parentForm.phone}
                        onChange={(e) => setParentForm({ ...parentForm, phone: e.target.value })}
                        data-testid="input-parent-phone"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="parent-address">Address</Label>
                      <Input
                        id="parent-address"
                        value={parentForm.address}
                        onChange={(e) => setParentForm({ ...parentForm, address: e.target.value })}
                        data-testid="input-parent-address"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label>Children Details</Label>
                    {parentForm.children.map((child, index) => (
                      <Card key={index} className="p-4">
                        <div className="grid md:grid-cols-3 gap-3">
                          <Input
                            placeholder="Child Name"
                            value={child.childName}
                            onChange={(e) => updateChild(index, "childName", e.target.value)}
                            data-testid={`input-child-name-${index}`}
                            required
                          />
                          <Select
                            value={child.classLevel}
                            onValueChange={(value) => updateChild(index, "classLevel", value)}
                          >
                            <SelectTrigger data-testid={`select-child-class-${index}`}>
                              <SelectValue placeholder="Class" />
                            </SelectTrigger>
                            <SelectContent>
                              {classLevels.map((level) => (
                                <SelectItem key={level} value={level}>{level}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <Input
                            placeholder="Student ID (if enrolled)"
                            value={child.studentId}
                            onChange={(e) => updateChild(index, "studentId", e.target.value)}
                            data-testid={`input-child-id-${index}`}
                          />
                        </div>
                        {parentForm.children.length > 1 && (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => removeChild(index)}
                            className="mt-2"
                            data-testid={`button-remove-child-${index}`}
                          >
                            Remove
                          </Button>
                        )}
                      </Card>
                    ))}
                    <Button
                      type="button"
                      variant="outline"
                      onClick={addChild}
                      className="w-full"
                      data-testid="button-add-child"
                    >
                      Add Another Child
                    </Button>
                  </div>

                  <Button type="submit" className="w-full" disabled={loading} data-testid="button-parent-signup">
                    {loading ? "Creating Account..." : "Sign Up as Parent"}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="teacher" className="space-y-4 mt-4">
                <form onSubmit={handleTeacherSignup} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="teacher-name">Full Name</Label>
                    <Input
                      id="teacher-name"
                      value={teacherForm.fullName}
                      onChange={(e) => setTeacherForm({ ...teacherForm, fullName: e.target.value })}
                      data-testid="input-teacher-name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="teacher-email">Email</Label>
                    <Input
                      id="teacher-email"
                      type="email"
                      value={teacherForm.email}
                      onChange={(e) => setTeacherForm({ ...teacherForm, email: e.target.value })}
                      data-testid="input-teacher-email"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="teacher-password">Password</Label>
                    <Input
                      id="teacher-password"
                      type="password"
                      value={teacherForm.password}
                      onChange={(e) => setTeacherForm({ ...teacherForm, password: e.target.value })}
                      data-testid="input-teacher-password"
                      required
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="teacher-phone">Phone</Label>
                      <Input
                        id="teacher-phone"
                        value={teacherForm.phone}
                        onChange={(e) => setTeacherForm({ ...teacherForm, phone: e.target.value })}
                        data-testid="input-teacher-phone"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="teacher-address">Address</Label>
                      <Input
                        id="teacher-address"
                        value={teacherForm.address}
                        onChange={(e) => setTeacherForm({ ...teacherForm, address: e.target.value })}
                        data-testid="input-teacher-address"
                      />
                    </div>
                  </div>
                  <Button type="submit" className="w-full" disabled={loading} data-testid="button-teacher-signup">
                    {loading ? "Creating Account..." : "Sign Up as Teacher"}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>

            <div className="mt-6 text-center text-sm">
              <p className="text-muted-foreground">
                Already have an account?{" "}
                <Link href="/login">
                  <a className="text-primary hover:underline" data-testid="link-login">
                    Login here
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
