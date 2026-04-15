//package com.student_exam_portal.Student_Exam_Portal.Repo;
//
//import java.util.List;
//import java.util.Optional;
//
//import org.springframework.data.jpa.repository.JpaRepository;
//
//import com.student_exam_portal.Student_Exam_Portal.model.StudentExamModel;
//
//public interface StudentExamRepo extends JpaRepository<StudentExamModel, Long>{
//	
//	 List<StudentExamModel> findByStudentId(Long studentId);
//	 Optional<StudentExamModel> findByStudentIdAndExamId(Long studentId, Long examId);
//	 
//	 List<StudentExamModel> findByExamId(Long examId);
//
//}
package com.student_exam_portal.Student_Exam_Portal.Repo;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.student_exam_portal.Student_Exam_Portal.model.StudentExamModel;

public interface StudentExamRepo extends JpaRepository<StudentExamModel, Long> {
    
    List<StudentExamModel> findByStudentId(Long studentId);
    
    List<StudentExamModel> findByStudentIdAndExamId(Long studentId, Long examId);
    
    List<StudentExamModel> findByExamId(Long examId);
    @Query("SELECT s FROM StudentExamModel s WHERE s.student.id = :studentId AND s.exam.id = :examId AND s.completed = false ORDER BY s.startTime DESC")
    Optional<StudentExamModel> findLatestIncompleteExam(@Param("studentId") Long studentId, @Param("examId") Long examId);
}