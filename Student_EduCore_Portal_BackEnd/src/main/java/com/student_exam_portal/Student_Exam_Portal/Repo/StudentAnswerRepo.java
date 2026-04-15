package com.student_exam_portal.Student_Exam_Portal.Repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.student_exam_portal.Student_Exam_Portal.model.StudentAnswerModel;

public interface StudentAnswerRepo   extends JpaRepository<StudentAnswerModel, Long> {

}
