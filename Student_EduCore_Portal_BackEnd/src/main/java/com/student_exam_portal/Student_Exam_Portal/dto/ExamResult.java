package com.student_exam_portal.Student_Exam_Portal.dto;

import lombok.Data;

@Data
public class ExamResult {

	
	 private String studentName;
	    private String examTitle;

	    private int totalMarks;
	    private int obtainedMarks;

	    private double percentage;
	    private String result; // PASS / FAIL
	    private String grade; // A+, A, B+, etc.
	    private String completionDate;
}
