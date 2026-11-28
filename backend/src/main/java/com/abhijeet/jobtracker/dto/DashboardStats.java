package com.abhijeet.jobtracker.dto;

import com.abhijeet.jobtracker.Entity.ApplicationStatus;

import java.util.Map;

public record DashboardStats(long total, Map<ApplicationStatus, Long> byStatus) {
}
