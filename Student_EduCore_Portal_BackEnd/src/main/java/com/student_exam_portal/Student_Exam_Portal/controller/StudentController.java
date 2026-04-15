//package com.student_exam_portal.Student_Exam_Portal.controller;
//
//import org.springframework.web.bind.annotation.*;
//import com.student_exam_portal.Student_Exam_Portal.dto.ExamResult;
//import com.student_exam_portal.Student_Exam_Portal.dto.SubmitExamRequest;
//import com.student_exam_portal.Student_Exam_Portal.model.ExamModel;
//import com.student_exam_portal.Student_Exam_Portal.model.QuestionModel;
//import com.student_exam_portal.Student_Exam_Portal.model.StudentExamModel;
//import com.student_exam_portal.Student_Exam_Portal.model.StudentModel;
//import com.student_exam_portal.Student_Exam_Portal.service.StudentService;
//import lombok.RequiredArgsConstructor;
//import java.util.List;
//
//@RestController
//@RequestMapping("/api/student")
//@CrossOrigin(origins = "*")
//@RequiredArgsConstructor
//public class StudentController {
//    
//    private final StudentService studentService;
//    
//    @PostMapping("/login")
//    public StudentModel login(@RequestBody StudentModel student) {
//        return studentService.login(student.getUsername(), student.getPassword());
//    }
//    
//    // GET ALL AVAILABLE EXAMS
//    @GetMapping("/exams")
//    public List<ExamModel> getAllExams() {
//        return studentService.getAllExams();
//    }
//    
//    // GET EXAM BY ID
//    @GetMapping("/exams/{examId}")
//    public ExamModel getExamById(@PathVariable Long examId) {
//        return studentService.getExamById(examId);
//    }
//    
//    // GET QUESTIONS FOR AN EXAM
//    @GetMapping("/exams/{examId}/questions")
//    public List<QuestionModel> getExamQuestions(@PathVariable Long examId) {
//        return studentService.getQuestions(examId);
//    }
//    
//    // START EXAM
//    @PostMapping("/start-exam")
//    public StudentExamModel startExam(@RequestBody StartExamRequest request) {
//        return studentService.startExam(request.getStudentId(), request.getExamId());
//    }
//    
//    // SUBMIT EXAM
//    @PostMapping("/submit-exam")
//    public StudentExamModel submitExam(@RequestBody SubmitExamRequest request) {
//        return studentService.submitExam(request);
//    }
//    
//    // GET STUDENT RESULTS
//    @GetMapping("/results/{studentId}")
//    public List<StudentExamModel> getStudentResults(@PathVariable Long studentId) {
//        return studentService.getMyResults(studentId);
//    }
//    
//    // GET SPECIFIC RESULT
//    @GetMapping("/result/{studentExamId}")
//    public ExamResult getResult(@PathVariable Long studentExamId) {
//        return studentService.getStudentResult(studentExamId);
//    }
//}
//
//// Add this DTO class at the bottom of the file or create a separate file
//class StartExamRequest {
//    private Long studentId;
//    private Long examId;
//    
//    // Getters and setters
//    public Long getStudentId() { return studentId; }
//    public void setStudentId(Long studentId) { this.studentId = studentId; }
//    public Long getExamId() { return examId; }
//    public void setExamId(Long examId) { this.examId = examId; }
//}

package com.student_exam_portal.Student_Exam_Portal.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.student_exam_portal.Student_Exam_Portal.dto.ExamResult;
import com.student_exam_portal.Student_Exam_Portal.dto.SubmitExamRequest;
import com.student_exam_portal.Student_Exam_Portal.model.ExamModel;
import com.student_exam_portal.Student_Exam_Portal.model.QuestionModel;
import com.student_exam_portal.Student_Exam_Portal.model.StudentExamModel;
import com.student_exam_portal.Student_Exam_Portal.model.StudentModel;
import com.student_exam_portal.Student_Exam_Portal.service.StudentService;
import lombok.RequiredArgsConstructor;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/student")
@CrossOrigin(origins = "http://localhost:3000")
@RequiredArgsConstructor
public class StudentController {
    
    private final StudentService studentService;
    
    // ================= LOGIN =================
    @PostMapping("/login")
    public StudentModel login(@RequestBody StudentModel student) {
        return studentService.login(student.getUsername(), student.getPassword());
    }
    
    // ================= GET ALL EXAMS =================
    @GetMapping("/exams")
    public List<ExamModel> getAllExams() {
        return studentService.getAllExams();
    }
    
    // ================= GET EXAM BY ID =================
    @GetMapping("/exams/{examId}")
    public ExamModel getExamById(@PathVariable Long examId) {
        return studentService.getExamById(examId);
    }
    
    // ================= GET QUESTIONS FOR EXAM =================
    @GetMapping("/exams/{examId}/questions")
    public List<QuestionModel> getExamQuestions(@PathVariable Long examId) {
        return studentService.getQuestionsByExamId(examId);
    }
    
    // ================= START EXAM =================
    @PostMapping("/start-exam")
    public ResponseEntity<?> startExam(@RequestBody Map<String, Long> request) {
        try {
            Long studentId = request.get("studentId");
            Long examId = request.get("examId");
            
            if (studentId == null || examId == null) {
                return ResponseEntity.badRequest().body(Map.of("message", "studentId and examId are required"));
            }
            
            StudentExamModel studentExam = studentService.startExam(studentId, examId);
            return ResponseEntity.ok(studentExam);
        } catch (RuntimeException e) {
            e.printStackTrace();
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }
    
    // ================= SUBMIT EXAM =================
    @PostMapping("/submit-exam")
    public ResponseEntity<?> submitExam(@RequestBody SubmitExamRequest request) {
        try {
            StudentExamModel studentExam = studentService.submitExam(request);
            return ResponseEntity.ok(studentExam);
        } catch (RuntimeException e) {
            e.printStackTrace();
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }
    
    // ================= GET STUDENT RESULTS =================
    @GetMapping("/results/{studentId}")
    public List<StudentExamModel> getStudentResults(@PathVariable Long studentId) {
        return studentService.getMyResults(studentId);
    }
    
    // ================= GET SPECIFIC RESULT =================
    @GetMapping("/result/{studentExamId}")
    public ExamResult getResult(@PathVariable Long studentExamId) {
        return studentService.getStudentResult(studentExamId);
    }
}