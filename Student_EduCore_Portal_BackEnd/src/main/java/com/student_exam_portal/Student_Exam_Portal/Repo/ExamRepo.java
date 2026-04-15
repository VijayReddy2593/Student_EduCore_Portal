package com.student_exam_portal.Student_Exam_Portal.Repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.student_exam_portal.Student_Exam_Portal.model.ExamModel;

public interface ExamRepo extends JpaRepository<ExamModel, Long>  {

}
