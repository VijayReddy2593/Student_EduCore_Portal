package com.student_exam_portal.Student_Exam_Portal.Repo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.student_exam_portal.Student_Exam_Portal.model.ResultModel;

public interface ResultRepo extends JpaRepository<ResultModel, Long> {

    List<ResultModel> findByStudentExamStudentId(Long studentId); 

}
