package com.student_exam_portal.Student_Exam_Portal.Repo;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.student_exam_portal.Student_Exam_Portal.model.AdminModel;

public interface AdminRepo  extends JpaRepository<AdminModel, Long> {

    Optional<AdminModel> findByUsername(String username);

}
