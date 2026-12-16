package com.prolearner.all.dto;

import java.time.LocalDate;

public interface FullDayStrengthProjection {
    String getSeatNumber();
    Long getSeatId();
    Long getActualAllotedSeatId();
    Long getStudentId();
    String getFullName();
    String getMobileNumber();
    String getStatus();
    LocalDate getTillDate();
    Boolean getOccupied();
    String getBatchCategory();
}