package com.student_exam_portal.Student_Exam_Portal.Repo;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.student_exam_portal.Student_Exam_Portal.model.StudentModel;

public interface StudentRepo extends JpaRepository<StudentModel, Long> {
	
	Optional<StudentModel> findByUsername(String username);

}
