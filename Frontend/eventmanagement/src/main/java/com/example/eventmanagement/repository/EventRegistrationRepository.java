package com.example.eventmanagement.repository;

import com.example.eventmanagement.entity.EventRegistration;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EventRegistrationRepository
        extends JpaRepository<EventRegistration, Long> {

    long countByEventId(Long eventId);

    boolean existsByVolunteerIdAndEventId(Long volunteerId, Long eventId);
}