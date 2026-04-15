package com.student_exam_portal.Student_Exam_Portal.Repo;

import java.util.List;

import org.aspectj.weaver.patterns.TypePatternQuestions.Question;
import org.springframework.data.jpa.repository.JpaRepository;

import com.student_exam_portal.Student_Exam_Portal.model.QuestionModel;

public interface QuestionRepo extends JpaRepository<QuestionModel, Long> {

    List<QuestionModel> findByExamId(Long examId);

}
