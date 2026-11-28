package com.abhijeet.jobtracker;

import com.abhijeet.jobtracker.Entity.ApplicationStatus;
import com.abhijeet.jobtracker.Entity.JobApplication;
import com.abhijeet.jobtracker.Entity.User;
import com.abhijeet.jobtracker.Repository.JobApplicationRepository;
import com.abhijeet.jobtracker.Repository.UserRepository;
import com.abhijeet.jobtracker.Service.JobApplicationService;
import com.abhijeet.jobtracker.dto.JobApplicationRequest;
import com.abhijeet.jobtracker.dto.JobApplicationResponse;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class JobApplicationServiceTest {
    @Mock
    private JobApplicationRepository applicationRepository;

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private JobApplicationService service;

    private User user;

    @BeforeEach
    void setUp() {
        user = User.builder().id(1L).fullName("Test User")
                .email("test@example.com").password("hashed").build();
        SecurityContextHolder.getContext().setAuthentication(
                new UsernamePasswordAuthenticationToken("test@example.com", null, List.of()));
        lenient().when(userRepository.findByEmail("test@example.com"))
                .thenReturn(Optional.of(user));
    }

    @AfterEach
    void tearDown() {
        SecurityContextHolder.clearContext();
    }

    @Test
    void create_savesApplicationForCurrentUser() {
        when(applicationRepository.save(any(JobApplication.class)))
                .thenAnswer(inv -> inv.getArgument(0));
        JobApplicationRequest request = new JobApplicationRequest(
                "Infosys", "Java Developer", "Pune", null,
                ApplicationStatus.APPLIED, null, null, "Applied online");

        JobApplicationResponse response = service.create(request);

        assertEquals("Infosys", response.companyName());
        assertEquals(ApplicationStatus.APPLIED, response.status());
        verify(applicationRepository).save(argThat(a -> a.getUser() == user));
    }

    @Test
    void getAll_withoutStatus_returnsAllApplicationsOfUser() {
        JobApplication app = JobApplication.builder().id(5L).companyName("TCS")
                .jobTitle("Backend Developer").status(ApplicationStatus.INTERVIEW).user(user).build();
        when(applicationRepository.findByUser(user)).thenReturn(List.of(app));

        List<JobApplicationResponse> result = service.getAll(null);

        assertEquals(1, result.size());
        assertEquals("TCS", result.get(0).companyName());
    }

    @Test
    void getById_whenNotOwned_throwsNotFound() {
        when(applicationRepository.findByIdAndUser(99L, user)).thenReturn(Optional.empty());

        ResponseStatusException ex = assertThrows(ResponseStatusException.class,
                () -> service.getById(99L));

        assertEquals(HttpStatus.NOT_FOUND, ex.getStatusCode());
    }

    @Test
    void delete_removesOwnedApplication() {
        JobApplication app = JobApplication.builder().id(7L).companyName("Wipro")
                .jobTitle("Java Developer").status(ApplicationStatus.APPLIED).user(user).build();
        when(applicationRepository.findByIdAndUser(7L, user)).thenReturn(Optional.of(app));

        service.delete(7L);

        verify(applicationRepository).delete(app);
    }
}
