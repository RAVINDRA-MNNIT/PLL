package com.prolearner.all.dto;

import com.prolearner.all.entity.StudentWarning;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Getter
@Setter
public class StudentVerificationResponse {

    private Long studentId;
    private String fullName;
    private String mobileNumber;

    private BigDecimal allowedDiscount;
    private BigDecimal availableBalance;

    private Long batchId;
    private String batchName;
    private String batchAlias;

    private Long seatId;
    private String seatNumber;

    private BigDecimal submittedAmount;
    private BigDecimal discountAmount;
    private BigDecimal pendingAmount;

    private String paymentMode;
    private String transactionId;
    private String paymentRemark;

    private LocalDate fromDate;
    private LocalDate tillDate;
    private Integer offerCount;
    private String enrollmentStatus;

    private Long pendingCount;
    private List<StudentWarning> warnings;

    public StudentVerificationResponse(
            Long studentId,
            String fullName,
            String mobileNumber,
            BigDecimal allowedDiscount,
            BigDecimal availableBalance,
            Long batchId,
            String batchName,
            String batchAlias,
            Long seatId,
            String seatNumber,
            BigDecimal submittedAmount,
            BigDecimal discountAmount,
            BigDecimal pendingAmount,
            String paymentMode,
            String transactionId,
            String paymentRemark,
            LocalDate fromDate,
            LocalDate tillDate,
            Integer offerCount,
            String enrollmentStatus
    ) {
        this.studentId = studentId;
        this.fullName = fullName;
        this.mobileNumber = mobileNumber;

        this.allowedDiscount = allowedDiscount;
        this.availableBalance = availableBalance;
        this.batchId = batchId;
        this.batchName = batchName;
        this.batchAlias = batchAlias;

        this.seatId = seatId;
        this.seatNumber = seatNumber;

        this.submittedAmount = submittedAmount;
        this.discountAmount = discountAmount;
        this.pendingAmount = pendingAmount;

        this.paymentMode = paymentMode;
        this.transactionId = transactionId;
        this.paymentRemark = paymentRemark;

        this.fromDate = fromDate;
        this.tillDate = tillDate;
        this.offerCount = offerCount;
        this.enrollmentStatus = enrollmentStatus;
    }
}