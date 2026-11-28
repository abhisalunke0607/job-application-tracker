package com.abhijeet.jobtracker.dto;

public record AuthResponse(String token, String fullName, String email) {
}
