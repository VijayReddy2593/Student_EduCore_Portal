//package com.student_exam_portal.Student_Exam_Portal.service;
//
//import java.time.LocalDateTime;
//import java.util.List;
//import java.util.Map;
//import org.springframework.stereotype.Service;
//import com.student_exam_portal.Student_Exam_Portal.Repo.ExamRepo;
//import com.student_exam_portal.Student_Exam_Portal.Repo.QuestionRepo;
//import com.student_exam_portal.Student_Exam_Portal.Repo.ResultRepo;
//import com.student_exam_portal.Student_Exam_Portal.Repo.StudentAnswerRepo;
//import com.student_exam_portal.Student_Exam_Portal.Repo.StudentExamRepo;
//import com.student_exam_portal.Student_Exam_Portal.Repo.StudentRepo;
//import com.student_exam_portal.Student_Exam_Portal.dto.ExamResult;
//import com.student_exam_portal.Student_Exam_Portal.dto.SubmitExamRequest;
//import com.student_exam_portal.Student_Exam_Portal.model.ExamModel;
//import com.student_exam_portal.Student_Exam_Portal.model.QuestionModel;
//import com.student_exam_portal.Student_Exam_Portal.model.StudentAnswerModel;
//import com.student_exam_portal.Student_Exam_Portal.model.StudentExamModel;
//import com.student_exam_portal.Student_Exam_Portal.model.StudentModel;
//import lombok.RequiredArgsConstructor;
//
//@Service
//@RequiredArgsConstructor
//public class StudentService {
//
//    private final StudentRepo studentRepository;
//    private final ExamRepo examRepository;
//    private final QuestionRepo questionRepository;
//    private final StudentExamRepo studentExamRepository;
//    private final ResultRepo resultRepository;
//    private final StudentAnswerRepo studentAnswerRepository;
//
//    // ================= LOGIN =================
//    public StudentModel login(String username, String password) {
//        return studentRepository.findByUsername(username)
//                .filter(student -> student.getPassword().equals(password))
//                .orElseThrow(() -> new RuntimeException("Invalid Credentials"));
//    }
//
//    // ================= VIEW EXAMS =================
//    public List<ExamModel> getAllExams() {
//        return examRepository.findAll();
//    }
//    
//    // ================= GET EXAM BY ID =================
//    public ExamModel getExamById(Long examId) {
//        return examRepository.findById(examId)
//                .orElseThrow(() -> new RuntimeException("Exam not found"));
//    }
//
//    // ================= GET QUESTIONS =================
//    public List<QuestionModel> getQuestions(Long examId) {
//        return questionRepository.findByExamId(examId);
//    }
//
//    // ================= START EXAM =================
//    public StudentExamModel startExam(Long studentId, Long examId) {
//        StudentModel student = studentRepository.findById(studentId)
//                .orElseThrow(() -> new RuntimeException("Student not found"));
//
//        ExamModel exam = examRepository.findById(examId)
//                .orElseThrow(() -> new RuntimeException("Exam not found"));
//
//        // Check if already started
//        var existing = studentExamRepository.findByStudentIdAndExamId(studentId, examId);
//        if (existing.isPresent() && !existing.get().isCompleted()) {
//            return existing.get(); // Return existing incomplete exam
//        }
//
//        StudentExamModel studentExamModel = new StudentExamModel();
//        studentExamModel.setStudent(student);
//        studentExamModel.setExam(exam);
//        studentExamModel.setStartTime(LocalDateTime.now());
//        studentExamModel.setCompleted(false);
//        studentExamModel.setStatus("IN_PROGRESS");
//        studentExamModel.setScore(0);
//
//        return studentExamRepository.save(studentExamModel);
//    }
//
//    // ================= SUBMIT EXAM =================
//    public StudentExamModel submitExam(SubmitExamRequest request) {
//        StudentExamModel studentExam = studentExamRepository
//                .findById(request.getStudentExamId())
//                .orElseThrow(() -> new RuntimeException("Exam attempt not found"));
//
//        if (studentExam.getStatus().equals("COMPLETED")) {
//            throw new RuntimeException("Exam already submitted");
//        }
//
//        int totalScore = 0;
//
//        for (Map.Entry<Long, String> entry : request.getAnswers().entrySet()) {
//            Long questionId = entry.getKey();
//            String selectedAnswer = entry.getValue();
//
//            QuestionModel question = questionRepository.findById(questionId)
//                    .orElseThrow(() -> new RuntimeException("Question not found"));
//
//            boolean isCorrect = question.getCorrectAnswer().equalsIgnoreCase(selectedAnswer);
//
//            if (isCorrect) {
//                totalScore += question.getMarks();
//            }
//
//            StudentAnswerModel answer = new StudentAnswerModel();
//            answer.setStudentExam(studentExam);
//            answer.setQuestion(question);
//            answer.setSelectedAnswer(selectedAnswer);
//            answer.setCorrect(isCorrect);
//
//            studentAnswerRepository.save(answer);
//        }
//
//        studentExam.setScore(totalScore);
//        studentExam.setEndTime(LocalDateTime.now());
//        studentExam.setStatus("COMPLETED");
//        studentExam.setCompleted(true);
//
//        return studentExamRepository.save(studentExam);
//    }
//
//    // ================= VIEW MY RESULTS =================
//    public List<StudentExamModel> getMyResults(Long studentId) {
//        return studentExamRepository.findByStudentId(studentId);
//    }
//    
//    // ================= GET SPECIFIC RESULT =================
//    public ExamResult getStudentResult(Long studentExamId) {
//        StudentExamModel studentExam = studentExamRepository.findById(studentExamId)
//                .orElseThrow(() -> new RuntimeException("Result not found"));
//
//        ExamModel exam = studentExam.getExam();
//
//        // Calculate total marks from questions
//        List<QuestionModel> questions = questionRepository.findByExamId(exam.getId());
//        int totalMarks = questions.stream()
//                .mapToInt(QuestionModel::getMarks)
//                .sum();
//
//        int obtainedMarks = studentExam.getScore();
//        double percentage = totalMarks > 0 ? (obtainedMarks * 100.0) / totalMarks : 0;
//
//        ExamResult dto = new ExamResult();
//        dto.setStudentName(studentExam.getStudent().getName());
//        dto.setExamTitle(exam.getTitle());
//        dto.setTotalMarks(totalMarks);
//        dto.setObtainedMarks(obtainedMarks);
//        dto.setPercentage(percentage);
//        dto.setResult(percentage >= 40 ? "PASS" : "FAIL");
//
//        return dto;
//    }
//}
//package com.student_exam_portal.Student_Exam_Portal.service;
//
//import java.time.LocalDateTime;
//import java.util.List;
//import java.util.Map;
//import org.springframework.stereotype.Service;
//import com.student_exam_portal.Student_Exam_Portal.Repo.ExamRepo;
//import com.student_exam_portal.Student_Exam_Portal.Repo.QuestionRepo;
//import com.student_exam_portal.Student_Exam_Portal.Repo.StudentAnswerRepo;
//import com.student_exam_portal.Student_Exam_Portal.Repo.StudentExamRepo;
//import com.student_exam_portal.Student_Exam_Portal.Repo.StudentRepo;
//import com.student_exam_portal.Student_Exam_Portal.dto.ExamResult;
//import com.student_exam_portal.Student_Exam_Portal.dto.SubmitExamRequest;
//import com.student_exam_portal.Student_Exam_Portal.model.ExamModel;
//import com.student_exam_portal.Student_Exam_Portal.model.QuestionModel;
//import com.student_exam_portal.Student_Exam_Portal.model.StudentAnswerModel;
//import com.student_exam_portal.Student_Exam_Portal.model.StudentExamModel;
//import com.student_exam_portal.Student_Exam_Portal.model.StudentModel;
//import lombok.RequiredArgsConstructor;
//
//@Service
//@RequiredArgsConstructor
//public class StudentService {
//
//    private final StudentRepo studentRepository;
//    private final ExamRepo examRepository;
//    private final QuestionRepo questionRepository;
//    private final StudentExamRepo studentExamRepository;
//    private final StudentAnswerRepo studentAnswerRepository;
//
//    // ================= LOGIN =================
//    public StudentModel login(String username, String password) {
//        return studentRepository.findByUsername(username)
//                .filter(student -> student.getPassword().equals(password))
//                .orElseThrow(() -> new RuntimeException("Invalid Credentials"));
//    }
//
//    // ================= GET ALL EXAMS =================
//    public List<ExamModel> getAllExams() {
//        return examRepository.findAll();
//    }
//    
//    // ================= GET EXAM BY ID =================
//    public ExamModel getExamById(Long examId) {
//        return examRepository.findById(examId)
//                .orElseThrow(() -> new RuntimeException("Exam not found with id: " + examId));
//    }
//
//    // ================= GET QUESTIONS BY EXAM ID =================
//    public List<QuestionModel> getQuestionsByExamId(Long examId) {
//        return questionRepository.findByExamId(examId);
//    }
//
//    // ================= START EXAM =================
//    public StudentExamModel startExam(Long studentId, Long examId) {
//        // Check if student exists
//        StudentModel student = studentRepository.findById(studentId)
//                .orElseThrow(() -> new RuntimeException("Student not found with id: " + studentId));
//
//        // Check if exam exists
//        ExamModel exam = examRepository.findById(examId)
//                .orElseThrow(() -> new RuntimeException("Exam not found with id: " + examId));
//
//        // Check if already started and not completed
//        var existingExam = studentExamRepository.findByStudentIdAndExamId(studentId, examId);
//        
//        if (existingExam.isPresent()) {
//            StudentExamModel existing = existingExam.get();
//            if (!existing.isCompleted()) {
//                // Return existing incomplete exam
//                return existing;
//            } else {
//                throw new RuntimeException("You have already completed this exam");
//            }
//        }
//
//        // Create new exam attempt
//        StudentExamModel studentExamModel = new StudentExamModel();
//        studentExamModel.setStudent(student);
//        studentExamModel.setExam(exam);
//        studentExamModel.setStartTime(LocalDateTime.now());
//        studentExamModel.setCompleted(false);
//        studentExamModel.setStatus("IN_PROGRESS");
//        studentExamModel.setScore(0);
//
//        return studentExamRepository.save(studentExamModel);
//    }
//
//    // ================= SUBMIT EXAM =================
//    public StudentExamModel submitExam(SubmitExamRequest request) {
//        // Find the exam attempt
//        StudentExamModel studentExam = studentExamRepository
//                .findById(request.getStudentExamId())
//                .orElseThrow(() -> new RuntimeException("Exam attempt not found with id: " + request.getStudentExamId()));
//
//        // Check if already completed
//        if (studentExam.isCompleted() || "COMPLETED".equals(studentExam.getStatus())) {
//            throw new RuntimeException("Exam already submitted");
//        }
//
//        int totalScore = 0;
//        Map<Long, String> answers = request.getAnswers();
//
//        // Calculate score for each answer
//        for (Map.Entry<Long, String> entry : answers.entrySet()) {
//            Long questionId = entry.getKey();
//            String selectedAnswer = entry.getValue();
//
//            QuestionModel question = questionRepository.findById(questionId)
//                    .orElseThrow(() -> new RuntimeException("Question not found with id: " + questionId));
//
//            boolean isCorrect = question.getCorrectAnswer().equalsIgnoreCase(selectedAnswer);
//
//            if (isCorrect) {
//                totalScore += question.getMarks();
//            }
//
//            // Save individual answer
//            StudentAnswerModel answer = new StudentAnswerModel();
//            answer.setStudentExam(studentExam);
//            answer.setQuestion(question);
//            answer.setSelectedAnswer(selectedAnswer);
//            answer.setCorrect(isCorrect);
//
//            studentAnswerRepository.save(answer);
//        }
//
//        // Update student exam record
//        studentExam.setScore(totalScore);
//        studentExam.setEndTime(LocalDateTime.now());
//        studentExam.setStatus("COMPLETED");
//        studentExam.setCompleted(true);
//
//        return studentExamRepository.save(studentExam);
//    }
//
//    // ================= GET STUDENT RESULTS =================
//    public List<StudentExamModel> getMyResults(Long studentId) {
//        return studentExamRepository.findByStudentId(studentId);
//    }
//    
//    // ================= GET SPECIFIC RESULT =================
//    public ExamResult getStudentResult(Long studentExamId) {
//        StudentExamModel studentExam = studentExamRepository.findById(studentExamId)
//                .orElseThrow(() -> new RuntimeException("Result not found with id: " + studentExamId));
//
//        ExamModel exam = studentExam.getExam();
//
//        // Calculate total marks from questions
//        List<QuestionModel> questions = questionRepository.findByExamId(exam.getId());
//        int totalMarks = questions.stream()
//                .mapToInt(QuestionModel::getMarks)
//                .sum();
//
//        int obtainedMarks = studentExam.getScore();
//        double percentage = totalMarks > 0 ? (obtainedMarks * 100.0) / totalMarks : 0;
//
//        ExamResult dto = new ExamResult();
//        dto.setStudentName(studentExam.getStudent().getName());
//        dto.setExamTitle(exam.getTitle());
//        dto.setTotalMarks(totalMarks);
//        dto.setObtainedMarks(obtainedMarks);
//        dto.setPercentage(Math.round(percentage * 100.0) / 100.0); // Round to 2 decimal places
//        dto.setResult(percentage >= 40 ? "PASS" : "FAIL");
//
//        return dto;
//    }
//}

package com.student_exam_portal.Student_Exam_Portal.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import org.springframework.stereotype.Service;
import com.student_exam_portal.Student_Exam_Portal.Repo.ExamRepo;
import com.student_exam_portal.Student_Exam_Portal.Repo.QuestionRepo;
import com.student_exam_portal.Student_Exam_Portal.Repo.StudentAnswerRepo;
import com.student_exam_portal.Student_Exam_Portal.Repo.StudentExamRepo;
import com.student_exam_portal.Student_Exam_Portal.Repo.StudentRepo;
import com.student_exam_portal.Student_Exam_Portal.dto.ExamResult;
import com.student_exam_portal.Student_Exam_Portal.dto.SubmitExamRequest;
import com.student_exam_portal.Student_Exam_Portal.model.ExamModel;
import com.student_exam_portal.Student_Exam_Portal.model.QuestionModel;
import com.student_exam_portal.Student_Exam_Portal.model.StudentAnswerModel;
import com.student_exam_portal.Student_Exam_Portal.model.StudentExamModel;
import com.student_exam_portal.Student_Exam_Portal.model.StudentModel;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class StudentService {

    private final StudentRepo studentRepository;
    private final ExamRepo examRepository;
    private final QuestionRepo questionRepository;
    private final StudentExamRepo studentExamRepository;
    private final StudentAnswerRepo studentAnswerRepository;

    // ================= LOGIN =================
    public StudentModel login(String username, String password) {
        Optional<StudentModel> studentOpt = studentRepository.findByUsername(username);
        
        if (studentOpt.isEmpty()) {
            throw new RuntimeException("Student not found with username: " + username);
        }
        
        StudentModel student = studentOpt.get();
        
        if (!student.getPassword().equals(password)) {
            throw new RuntimeException("Invalid password");
        }
        
        return student;
    }

    // ================= GET ALL EXAMS =================
    public List<ExamModel> getAllExams() {
        List<ExamModel> exams = examRepository.findAll();
        System.out.println("Found " + exams.size() + " exams in database");
        return exams;
    }
    
    // ================= GET EXAM BY ID =================
    public ExamModel getExamById(Long examId) {
        return examRepository.findById(examId)
                .orElseThrow(() -> new RuntimeException("Exam not found with id: " + examId));
    }

    // ================= GET QUESTIONS BY EXAM ID =================
    public List<QuestionModel> getQuestionsByExamId(Long examId) {
        return questionRepository.findByExamId(examId);
    }

 // ================= START EXAM =================
    public StudentExamModel startExam(Long studentId, Long examId) {
        System.out.println("Starting exam for student: " + studentId + ", exam: " + examId);
        
        try {
            // Check if student exists
            StudentModel student = studentRepository.findById(studentId)
                    .orElseThrow(() -> new RuntimeException("Student not found with id: " + studentId));

            // Check if exam exists
            ExamModel exam = examRepository.findById(examId)
                    .orElseThrow(() -> new RuntimeException("Exam not found with id: " + examId));

            // Check if there's an existing incomplete exam attempt
            List<StudentExamModel> existingExams = studentExamRepository.findByStudentIdAndExamId(studentId, examId);
            
            System.out.println("Found " + existingExams.size() + " existing exam attempts");
            
            // If there are existing attempts
            if (!existingExams.isEmpty()) {
                // Look for an incomplete exam
                for (StudentExamModel existingExam : existingExams) {
                    if (!existingExam.isCompleted() && "IN_PROGRESS".equals(existingExam.getStatus())) {
                        System.out.println("Found incomplete exam with id: " + existingExam.getId());
                        return existingExam;
                    }
                }
                
                // If all are completed, prevent starting a new one
                throw new RuntimeException("You have already completed this exam");
            }

            // Create new exam attempt
            StudentExamModel studentExamModel = new StudentExamModel();
            studentExamModel.setStudent(student);
            studentExamModel.setExam(exam);
            studentExamModel.setStartTime(LocalDateTime.now());
            studentExamModel.setCompleted(false);
            studentExamModel.setStatus("IN_PROGRESS");
            studentExamModel.setScore(0);

            System.out.println("Created new exam attempt");
            return studentExamRepository.save(studentExamModel);
            
        } catch (Exception e) {
            System.err.println("Error starting exam: " + e.getMessage());
            e.printStackTrace();
            throw new RuntimeException("Failed to start exam: " + e.getMessage());
        }
    }

    // ================= SUBMIT EXAM =================
 // ================= SUBMIT EXAM =================
    public StudentExamModel submitExam(SubmitExamRequest request) {
        System.out.println("========== SUBMITTING EXAM ==========");
        System.out.println("StudentExamId: " + request.getStudentExamId());
        
        // Find the exam attempt
        StudentExamModel studentExam = studentExamRepository
                .findById(request.getStudentExamId())
                .orElseThrow(() -> new RuntimeException("Exam attempt not found with id: " + request.getStudentExamId()));

        // Check if already completed
        if (studentExam.isCompleted() || "COMPLETED".equals(studentExam.getStatus())) {
            throw new RuntimeException("Exam already submitted");
        }

        Map<Long, String> answers = request.getAnswers();
        System.out.println("Processing " + (answers != null ? answers.size() : 0) + " answers");

        if (answers == null || answers.isEmpty()) {
            throw new RuntimeException("No answers provided");
        }

        int totalScore = 0;
        int totalPossibleMarks = 0;

        // Calculate score for each answer
        for (Map.Entry<Long, String> entry : answers.entrySet()) {
            Long questionId = entry.getKey();
            String selectedAnswer = entry.getValue();
            
            System.out.println("Processing Question ID: " + questionId + ", Answer: " + selectedAnswer);

            QuestionModel question = questionRepository.findById(questionId)
                    .orElseThrow(() -> new RuntimeException("Question not found with id: " + questionId));

            totalPossibleMarks += question.getMarks();
            
            boolean isCorrect = question.getCorrectAnswer().equalsIgnoreCase(selectedAnswer);
            System.out.println("Correct answer: " + question.getCorrectAnswer() + ", Is correct: " + isCorrect);

            if (isCorrect) {
                totalScore += question.getMarks();
            }

            // Save individual answer
            StudentAnswerModel answer = new StudentAnswerModel();
            answer.setStudentExam(studentExam);
            answer.setQuestion(question);
            answer.setSelectedAnswer(selectedAnswer);
            answer.setCorrect(isCorrect);

            studentAnswerRepository.save(answer);
            System.out.println("Answer saved for question: " + questionId);
        }

        // Update student exam record
        studentExam.setScore(totalScore);
        studentExam.setEndTime(LocalDateTime.now());
        studentExam.setStatus("COMPLETED");
        studentExam.setCompleted(true);

        System.out.println("Total Score: " + totalScore + " out of " + totalPossibleMarks);
        System.out.println("========== EXAM SUBMITTED ==========");
        
        return studentExamRepository.save(studentExam);
    }
//    public StudentExamModel submitExam(SubmitExamRequest request) {
//        System.out.println("Submitting exam with id: " + request.getStudentExamId());
//        
//        // Find the exam attempt
//        StudentExamModel studentExam = studentExamRepository
//                .findById(request.getStudentExamId())
//                .orElseThrow(() -> new RuntimeException("Exam attempt not found with id: " + request.getStudentExamId()));
//
//        // Check if already completed
//        if (studentExam.isCompleted() || "COMPLETED".equals(studentExam.getStatus())) {
//            throw new RuntimeException("Exam already submitted");
//        }
//
//        int totalScore = 0;
//        Map<Long, String> answers = request.getAnswers();
//        
//        System.out.println("Processing " + answers.size() + " answers");
//
//        // Calculate score for each answer
//        for (Map.Entry<Long, String> entry : answers.entrySet()) {
//            Long questionId = entry.getKey();
//            String selectedAnswer = entry.getValue();
//
//            QuestionModel question = questionRepository.findById(questionId)
//                    .orElseThrow(() -> new RuntimeException("Question not found with id: " + questionId));
//
//            boolean isCorrect = question.getCorrectAnswer().equalsIgnoreCase(selectedAnswer);
//
//            if (isCorrect) {
//                totalScore += question.getMarks();
//            }
//
//            // Save individual answer
//            StudentAnswerModel answer = new StudentAnswerModel();
//            answer.setStudentExam(studentExam);
//            answer.setQuestion(question);
//            answer.setSelectedAnswer(selectedAnswer);
//            answer.setCorrect(isCorrect);
//
//            studentAnswerRepository.save(answer);
//        }
//
//        // Update student exam record
//        studentExam.setScore(totalScore);
//        studentExam.setEndTime(LocalDateTime.now());
//        studentExam.setStatus("COMPLETED");
//        studentExam.setCompleted(true);
//
//        System.out.println("Exam submitted with score: " + totalScore);
//        return studentExamRepository.save(studentExam);
//    }

    // ================= GET STUDENT RESULTS =================
    public List<StudentExamModel> getMyResults(Long studentId) {
        return studentExamRepository.findByStudentId(studentId);
    }
    
    // ================= GET SPECIFIC RESULT =================
//    public ExamResult getStudentResult(Long studentExamId) {
//        StudentExamModel studentExam = studentExamRepository.findById(studentExamId)
//                .orElseThrow(() -> new RuntimeException("Result not found with id: " + studentExamId));
//
//        ExamModel exam = studentExam.getExam();
//
//        // Calculate total marks from questions
//        List<QuestionModel> questions = questionRepository.findByExamId(exam.getId());
//        int totalMarks = questions.stream()
//                .mapToInt(QuestionModel::getMarks)
//                .sum();
//
//        int obtainedMarks = studentExam.getScore();
//        double percentage = totalMarks > 0 ? (obtainedMarks * 100.0) / totalMarks : 0;
//
//        ExamResult dto = new ExamResult();
//        dto.setStudentName(studentExam.getStudent().getName());
//        dto.setExamTitle(exam.getTitle());
//        dto.setTotalMarks(totalMarks);
//        dto.setObtainedMarks(obtainedMarks);
//        dto.setPercentage(Math.round(percentage * 100.0) / 100.0); // Round to 2 decimal places
//        dto.setResult(percentage >= 40 ? "PASS" : "FAIL");
//
//        return dto;
//    }
 // ================= GET SPECIFIC RESULT =================
    public ExamResult getStudentResult(Long studentExamId) {
        System.out.println("========== GETTING STUDENT RESULT ==========");
        System.out.println("StudentExamId: " + studentExamId);
        
        StudentExamModel studentExam = studentExamRepository.findById(studentExamId)
                .orElseThrow(() -> new RuntimeException("Result not found with id: " + studentExamId));

        ExamModel exam = studentExam.getExam();
        StudentModel student = studentExam.getStudent();

        // Calculate total marks from questions
        List<QuestionModel> questions = questionRepository.findByExamId(exam.getId());
        int totalMarks = questions.stream()
                .mapToInt(QuestionModel::getMarks)
                .sum();

        int obtainedMarks = studentExam.getScore();
        double percentage = totalMarks > 0 ? (obtainedMarks * 100.0) / totalMarks : 0;
        
        // Round to 2 decimal places
        percentage = Math.round(percentage * 100.0) / 100.0;

        String result = percentage >= 40 ? "PASS" : "FAIL";
        String grade = calculateGrade(percentage);

        System.out.println("Student: " + student.getName());
        System.out.println("Exam: " + exam.getTitle());
        System.out.println("Total Marks: " + totalMarks);
        System.out.println("Obtained Marks: " + obtainedMarks);
        System.out.println("Percentage: " + percentage + "%");
        System.out.println("Result: " + result);
        System.out.println("Grade: " + grade);
        System.out.println("======================================");

        ExamResult dto = new ExamResult();
        dto.setStudentName(student.getName());
        dto.setExamTitle(exam.getTitle());
        dto.setTotalMarks(totalMarks);
        dto.setObtainedMarks(obtainedMarks);
        dto.setPercentage(percentage);
        dto.setResult(result);
        dto.setGrade(grade);

        return dto;
    }

    private String calculateGrade(double percentage) {
        if (percentage >= 90) return "A+";
        if (percentage >= 80) return "A";
        if (percentage >= 70) return "B+";
        if (percentage >= 60) return "B";
        if (percentage >= 50) return "C";
        if (percentage >= 40) return "D";
        return "F";
    }
}