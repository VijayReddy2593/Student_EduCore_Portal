//package com.student_exam_portal.Student_Exam_Portal.service;
//
//import java.util.List;
//
//import org.springframework.stereotype.Service;
//
//import com.student_exam_portal.Student_Exam_Portal.Repo.AdminRepo;
//import com.student_exam_portal.Student_Exam_Portal.Repo.ExamRepo;
//import com.student_exam_portal.Student_Exam_Portal.Repo.QuestionRepo;
//import com.student_exam_portal.Student_Exam_Portal.Repo.ResultRepo;
//import com.student_exam_portal.Student_Exam_Portal.Repo.StudentExamRepo;
//import com.student_exam_portal.Student_Exam_Portal.Repo.StudentRepo;
//import com.student_exam_portal.Student_Exam_Portal.dto.ExamAnalytics;
//import com.student_exam_portal.Student_Exam_Portal.model.AdminModel;
//import com.student_exam_portal.Student_Exam_Portal.model.ExamModel;
//import com.student_exam_portal.Student_Exam_Portal.model.QuestionModel;
//import com.student_exam_portal.Student_Exam_Portal.model.ResultModel;
//import com.student_exam_portal.Student_Exam_Portal.model.StudentExamModel;
//import com.student_exam_portal.Student_Exam_Portal.model.StudentModel;
//
//import lombok.RequiredArgsConstructor;
//
//@Service
//@RequiredArgsConstructor
//public class AdminService {
//
//    private final StudentExamRepo studentExamRepository;
//    private final AdminRepo adminRepository;
//    private final StudentRepo studentRepository;
//    private final ExamRepo examRepository;
//    private final QuestionRepo questionRepository;
//    private final ResultRepo resultRepository;
//
//    // ================= ADMIN LOGIN =================
//
//    public AdminModel login(String username, String password) {
//        return adminRepository.findByUsername(username)
//                .filter(admin -> admin.getPassword().equals(password))
//                .orElseThrow(() -> new RuntimeException("Invalid Admin Credentials"));
//    }
//
//    // ================= STUDENT MANAGEMENT =================
//
//    public StudentModel addStudent(StudentModel student) {
//        return studentRepository.save(student);
//    }
//
//    public List<StudentModel> getAllStudents() {
//        return studentRepository.findAll();
//    }
//
//    public void deleteStudent(Long id) {
//        studentRepository.deleteById(id);
//    }
//
//    // ================= EXAM MANAGEMENT =================
//
//    public ExamModel addExam(ExamModel exam) {
//        return examRepository.save(exam);
//    }
//
//    public List<ExamModel> getAllExams() {
//        return examRepository.findAll();
//    }
//
//    public void deleteExam(Long id) {
//        examRepository.deleteById(id);
//    }
//
//    // ================= QUESTION MANAGEMENT =================
//
//    public QuestionModel addQuestion(Long examId, QuestionModel question) {
//
//        ExamModel exam = examRepository.findById(examId)
//                .orElseThrow(() -> new RuntimeException("Exam not found"));
//
//        question.setExam(exam);
//
//        return questionRepository.save(question);
//    }
//
//    public List<QuestionModel> getQuestionsByExam(Long examId) {
//        return questionRepository.findByExamId(examId);
//    }
//
//    public void deleteQuestion(Long questionId) {
//        questionRepository.deleteById(questionId);
//    }
//
//    // ================= RESULT MANAGEMENT =================
//
//    public List<ResultModel> getAllResults() {
//        return resultRepository.findAll();
//    }
//
//    public List<ResultModel> getResultsByStudent(Long studentId) {
//        return resultRepository.findByStudentExamStudentId(studentId);
//    }
//
//    // ================= DASHBOARD =================
//
//    public long totalStudents() {
//        return studentRepository.count();
//    }
//
//    public long totalExams() {
//        return examRepository.count();
//    }
//
//    public long totalResults() {
//        return resultRepository.count();
//    }
//    
//    public ExamAnalytics getExamAnalytics(Long examId) {
//
//        ExamModel exam = examRepository.findById(examId)
//                .orElseThrow(() -> new RuntimeException("Exam not found"));
//
//        List<StudentExamModel> attempts =
//                (List<StudentExamModel>) studentExamRepository.findById(examId).orElseThrow();
//
//        if (attempts.isEmpty()) {
//            throw new RuntimeException("No attempts yet");
//        }
//
//        int totalStudents = attempts.size();
//
//        int highest = attempts.stream()
//                .mapToInt(StudentExamModel::getScore)
//                .max()
//                .orElse(0);
//
//        int lowest = attempts.stream()
//                .mapToInt(StudentExamModel::getScore)
//                .min()
//                .orElse(0);
//
//        double average = attempts.stream()
//                .mapToInt(StudentExamModel::getScore)
//                .average()
//                .orElse(0);
//
//        long passCount = attempts.stream()
//                .filter(a -> a.getScore() >= 40)
//                .count();
//
//        double passPercentage = (passCount * 100.0) / totalStudents;
//
//        ExamAnalytics dto = new ExamAnalytics();
//        dto.setExamTitle(exam.getTitle());
//        dto.setTotalStudents(totalStudents);
//        dto.setAverageScore(average);
//        dto.setHighestScore(highest);
//        dto.setLowestScore(lowest);
//        dto.setPassPercentage(passPercentage);
//
//        return dto;
//    }
//}
package com.student_exam_portal.Student_Exam_Portal.service;

import java.util.List;
import org.springframework.stereotype.Service;
import com.student_exam_portal.Student_Exam_Portal.Repo.AdminRepo;
import com.student_exam_portal.Student_Exam_Portal.Repo.ExamRepo;
import com.student_exam_portal.Student_Exam_Portal.Repo.QuestionRepo;
import com.student_exam_portal.Student_Exam_Portal.Repo.ResultRepo;
import com.student_exam_portal.Student_Exam_Portal.Repo.StudentExamRepo;
import com.student_exam_portal.Student_Exam_Portal.Repo.StudentRepo;
import com.student_exam_portal.Student_Exam_Portal.dto.ExamAnalytics;
import com.student_exam_portal.Student_Exam_Portal.model.AdminModel;
import com.student_exam_portal.Student_Exam_Portal.model.ExamModel;
import com.student_exam_portal.Student_Exam_Portal.model.QuestionModel;
import com.student_exam_portal.Student_Exam_Portal.model.ResultModel;
import com.student_exam_portal.Student_Exam_Portal.model.StudentExamModel;
import com.student_exam_portal.Student_Exam_Portal.model.StudentModel;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final StudentExamRepo studentExamRepository;
    private final AdminRepo adminRepository;
    private final StudentRepo studentRepository;
    private final ExamRepo examRepository;
    private final QuestionRepo questionRepository;
    private final ResultRepo resultRepository;

    // ================= ADMIN LOGIN =================
    public AdminModel login(String username, String password) {
        return adminRepository.findByUsername(username)
                .filter(admin -> admin.getPassword().equals(password))
                .orElseThrow(() -> new RuntimeException("Invalid Admin Credentials"));
    }

    // ================= STUDENT MANAGEMENT =================
    public StudentModel addStudent(StudentModel student) {
        return studentRepository.save(student);
    }

    public List<StudentModel> getAllStudents() {
        return studentRepository.findAll();
    }

    public void deleteStudent(Long id) {
        studentRepository.deleteById(id);
    }

    // ================= EXAM MANAGEMENT =================
    public ExamModel addExam(ExamModel exam) {
        System.out.println("Saving exam: " + exam.getTitle());
        ExamModel savedExam = examRepository.save(exam);
        System.out.println("Exam saved with ID: " + savedExam.getId());
        return savedExam;
    }

    public List<ExamModel> getAllExams() {
        List<ExamModel> exams = examRepository.findAll();
        System.out.println("Retrieved " + exams.size() + " exams from database");
        return exams;
    }

    public void deleteExam(Long id) {
        examRepository.deleteById(id);
    }

    // ================= QUESTION MANAGEMENT =================
    public QuestionModel addQuestion(Long examId, QuestionModel question) {
        ExamModel exam = examRepository.findById(examId)
                .orElseThrow(() -> new RuntimeException("Exam not found with id: " + examId));

        question.setExam(exam);
        System.out.println("Adding question to exam: " + examId);
        return questionRepository.save(question);
    }

    public List<QuestionModel> getQuestionsByExam(Long examId) {
        return questionRepository.findByExamId(examId);
    }

    public void deleteQuestion(Long questionId) {
        questionRepository.deleteById(questionId);
    }

    // ================= RESULT MANAGEMENT =================
    public List<ResultModel> getAllResults() {
        return resultRepository.findAll();
    }

    public List<ResultModel> getResultsByStudent(Long studentId) {
        return resultRepository.findByStudentExamStudentId(studentId);
    }

    // ================= DASHBOARD =================
    public long totalStudents() {
        return studentRepository.count();
    }

    public long totalExams() {
        return examRepository.count();
    }

    public long totalResults() {
        return resultRepository.count();
    }
    
    public ExamAnalytics getExamAnalytics(Long examId) {
        ExamModel exam = examRepository.findById(examId)
                .orElseThrow(() -> new RuntimeException("Exam not found"));

        List<StudentExamModel> attempts = studentExamRepository.findByExamId(examId);

        if (attempts.isEmpty()) {
            throw new RuntimeException("No attempts yet for this exam");
        }

        int totalStudents = attempts.size();

        int highest = attempts.stream()
                .mapToInt(StudentExamModel::getScore)
                .max()
                .orElse(0);

        int lowest = attempts.stream()
                .mapToInt(StudentExamModel::getScore)
                .min()
                .orElse(0);

        double average = attempts.stream()
                .mapToInt(StudentExamModel::getScore)
                .average()
                .orElse(0);

        long passCount = attempts.stream()
                .filter(a -> a.getScore() >= 40)
                .count();

        double passPercentage = (passCount * 100.0) / totalStudents;

        ExamAnalytics dto = new ExamAnalytics();
        dto.setExamTitle(exam.getTitle());
        dto.setTotalStudents(totalStudents);
        dto.setAverageScore(average);
        dto.setHighestScore(highest);
        dto.setLowestScore(lowest);
        dto.setPassPercentage(passPercentage);

        return dto;
    }
}