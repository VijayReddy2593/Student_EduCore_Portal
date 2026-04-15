package com.student_exam_portal.Student_Exam_Portal.controller;



import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.student_exam_portal.Student_Exam_Portal.dto.ExamAnalytics;
//import com.examportal.model.*;
import com.student_exam_portal.Student_Exam_Portal.model.AdminModel;
import com.student_exam_portal.Student_Exam_Portal.model.ExamModel;
import com.student_exam_portal.Student_Exam_Portal.model.QuestionModel;
import com.student_exam_portal.Student_Exam_Portal.model.ResultModel;
import com.student_exam_portal.Student_Exam_Portal.model.StudentModel;
import com.student_exam_portal.Student_Exam_Portal.service.AdminService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin
@RequiredArgsConstructor
public class AdminController {

    private final AdminService adminService;

    // ================= LOGIN =================

    @PostMapping("/login")
    public AdminModel login(@RequestBody AdminModel admin) {
        return adminService.login(admin.getUsername(), admin.getPassword());
    }

    // ================= STUDENTS =================

    @PostMapping("/students")
    public StudentModel addStudent(@RequestBody StudentModel student) {
        return adminService.addStudent(student);
    }

//    @GetMapping("/students")
//    public List<StudentModel> getAllStudents() {
//        return adminService.getAllStudents();
//    }

    @DeleteMapping("/students/{id}")
    public String deleteStudent(@PathVariable Long id) {
        adminService.deleteStudent(id);
        return "Student deleted successfully";
    }

    // ================= EXAMS =================

    @PostMapping("/exams")
    public ExamModel addExam(@RequestBody ExamModel exam) {
        return adminService.addExam(exam);
    }

    @GetMapping("/exams")
    public List<ExamModel> getAllExams() {
        return adminService.getAllExams();
    }

    @DeleteMapping("/exams/{id}")
    public String deleteExam(@PathVariable Long id) {
        adminService.deleteExam(id);
        return "Exam deleted successfully";
    }

    // ================= QUESTIONS =================

    @PostMapping("/exams/{examId}/questions")
    public QuestionModel addQuestion(@PathVariable Long examId,
                                @RequestBody QuestionModel question) {
        return adminService.addQuestion(examId, question);
    }

    @GetMapping("/exams/{examId}/questions")
    public List<QuestionModel> getQuestions(@PathVariable Long examId) {
        return adminService.getQuestionsByExam(examId);
    }

    @DeleteMapping("/questions/{id}")
    public String deleteQuestion(@PathVariable Long id) {
        adminService.deleteQuestion(id);
        return "Question deleted successfully";
    }

    // ================= RESULTS =================

    @GetMapping("/results")
    public List<ResultModel> getAllResults() {
        return adminService.getAllResults();
    }

    @GetMapping("/results/student/{studentId}")
    public List<ResultModel> getResultsByStudent(@PathVariable Long studentId) {
        return adminService.getResultsByStudent(studentId);
    }

    // ================= DASHBOARD =================

    @GetMapping("/dashboard")
    public String dashboard() {
        return "Total Students: " + adminService.totalStudents()
                + ", Total Exams: " + adminService.totalExams()
                + ", Total Results: " + adminService.totalResults();
    }
    
    @GetMapping("/analytics/{examId}")
    public ExamAnalytics getAnalytics(@PathVariable Long examId) {
        return adminService.getExamAnalytics(examId);
    }
    @GetMapping("/students")
    public ResponseEntity<?> getAllStudents() {
        try {
            List<StudentModel> students = adminService.getAllStudents();
            System.out.println("Returning " + students.size() + " students");
            return ResponseEntity.ok(students);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body(List.of());
        }
    }
}