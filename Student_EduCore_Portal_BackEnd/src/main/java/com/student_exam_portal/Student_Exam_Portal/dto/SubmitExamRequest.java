package com.student_exam_portal.Student_Exam_Portal.dto;

import java.util.Map;

import lombok.Data;

@Data
public class SubmitExamRequest {

    private Long studentExamId;

    // key = questionId
    // value = selectedAnswer
    private Map<Long, String> answers;
}