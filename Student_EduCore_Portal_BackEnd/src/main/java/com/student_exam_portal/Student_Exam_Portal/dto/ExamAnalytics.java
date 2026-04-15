package com.student_exam_portal.Student_Exam_Portal.dto;

import lombok.Data;

@Data
public class ExamAnalytics {

    private String examTitle;

    private int totalStudents;
    private double averageScore;
    private int highestScore;
    private int lowestScore;
    private double passPercentage;
}
