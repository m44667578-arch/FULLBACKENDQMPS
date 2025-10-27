import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileText, Plus, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

export function UploadResults() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    studentId: "",
    examName: "",
    classLevel: "",
    totalMarks: "",
    obtainedMarks: "",
    percentage: "",
    position: "",
    remarks: "",
    subjects: [{ subject: "", marks: "", totalMarks: "" }],
  });

  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("POST", "/api/results", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/results"] });
      toast({ title: "Results Uploaded", description: "Student results have been added successfully." });
      setFormData({
        studentId: "",
        examName: "",
        classLevel: "",
        totalMarks: "",
        obtainedMarks: "",
        percentage: "",
        position: "",
        remarks: "",
        subjects: [{ subject: "", marks: "", totalMarks: "" }],
      });
    },
    onError: () => {
      toast({ title: "Upload Failed", description: "Please try again.", variant: "destructive" });
    },
  });

  const addSubject = () => {
    setFormData({
      ...formData,
      subjects: [...formData.subjects, { subject: "", marks: "", totalMarks: "" }],
    });
  };

  const removeSubject = (index: number) => {
    setFormData({
      ...formData,
      subjects: formData.subjects.filter((_, i) => i !== index),
    });
  };

  const updateSubject = (index: number, field: string, value: string) => {
    const updated = [...formData.subjects];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, subjects: updated });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const subjectsJson = JSON.stringify(formData.subjects.map(s => ({
      subject: s.subject,
      marks: parseFloat(s.marks),
      totalMarks: parseFloat(s.totalMarks),
    })));

    const data = {
      studentId: formData.studentId,
      examName: formData.examName,
      classLevel: formData.classLevel,
      totalMarks: parseInt(formData.totalMarks),
      obtainedMarks: parseInt(formData.obtainedMarks),
      percentage: formData.percentage,
      position: formData.position ? parseInt(formData.position) : null,
      remarks: formData.remarks,
      subjects: subjectsJson,
    };

    createMutation.mutate(data);
  };

  const classLevels = ["PG", "KG", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Upload Student Results</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="student-id">Student ID *</Label>
                <Input
                  id="student-id"
                  placeholder="QMPS-PG-001"
                  value={formData.studentId}
                  onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                  data-testid="input-result-student-id"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="exam-name">Exam Name *</Label>
                <Input
                  id="exam-name"
                  placeholder="Mid-Term Exam 2024"
                  value={formData.examName}
                  onChange={(e) => setFormData({ ...formData, examName: e.target.value })}
                  data-testid="input-result-exam-name"
                  required
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="class-level">Class Level *</Label>
                <Select
                  value={formData.classLevel}
                  onValueChange={(value) => setFormData({ ...formData, classLevel: value })}
                >
                  <SelectTrigger id="class-level" data-testid="select-result-class">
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
                <Label htmlFor="position">Position in Class</Label>
                <Input
                  id="position"
                  type="number"
                  placeholder="1"
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                  data-testid="input-result-position"
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Subject-wise Marks</Label>
                <Button type="button" variant="outline" size="sm" onClick={addSubject} data-testid="button-add-subject">
                  <Plus className="w-4 h-4 mr-1" />
                  Add Subject
                </Button>
              </div>
              {formData.subjects.map((subject, index) => (
                <Card key={index} className="p-4">
                  <div className="grid md:grid-cols-4 gap-3 items-end">
                    <div className="space-y-2">
                      <Label htmlFor={`subject-${index}`}>Subject</Label>
                      <Input
                        id={`subject-${index}`}
                        placeholder="Mathematics"
                        value={subject.subject}
                        onChange={(e) => updateSubject(index, "subject", e.target.value)}
                        data-testid={`input-subject-name-${index}`}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor={`marks-${index}`}>Marks Obtained</Label>
                      <Input
                        id={`marks-${index}`}
                        type="number"
                        placeholder="85"
                        value={subject.marks}
                        onChange={(e) => updateSubject(index, "marks", e.target.value)}
                        data-testid={`input-subject-marks-${index}`}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor={`total-${index}`}>Total Marks</Label>
                      <Input
                        id={`total-${index}`}
                        type="number"
                        placeholder="100"
                        value={subject.totalMarks}
                        onChange={(e) => updateSubject(index, "totalMarks", e.target.value)}
                        data-testid={`input-subject-total-${index}`}
                        required
                      />
                    </div>
                    {formData.subjects.length > 1 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => removeSubject(index)}
                        data-testid={`button-remove-subject-${index}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </Card>
              ))}
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="total-marks">Total Marks *</Label>
                <Input
                  id="total-marks"
                  type="number"
                  placeholder="500"
                  value={formData.totalMarks}
                  onChange={(e) => setFormData({ ...formData, totalMarks: e.target.value })}
                  data-testid="input-result-total-marks"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="obtained-marks">Obtained Marks *</Label>
                <Input
                  id="obtained-marks"
                  type="number"
                  placeholder="425"
                  value={formData.obtainedMarks}
                  onChange={(e) => setFormData({ ...formData, obtainedMarks: e.target.value })}
                  data-testid="input-result-obtained-marks"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="percentage">Percentage *</Label>
                <Input
                  id="percentage"
                  placeholder="85.00"
                  value={formData.percentage}
                  onChange={(e) => setFormData({ ...formData, percentage: e.target.value })}
                  data-testid="input-result-percentage"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="remarks">Remarks</Label>
              <Textarea
                id="remarks"
                placeholder="Excellent performance!"
                value={formData.remarks}
                onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
                data-testid="input-result-remarks"
              />
            </div>

            <div className="flex justify-end">
              <Button type="submit" disabled={createMutation.isPending} data-testid="button-submit-result">
                <FileText className="w-4 h-4 mr-2" />
                {createMutation.isPending ? "Uploading..." : "Upload Results"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
