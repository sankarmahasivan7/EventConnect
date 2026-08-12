package com.example.eventmanagement.controller;

import com.example.eventmanagement.entity.Event;
import com.example.eventmanagement.entity.EventRegistration;
import com.example.eventmanagement.entity.User;
import com.example.eventmanagement.repository.EventRegistrationRepository;
import com.example.eventmanagement.repository.EventRepository;
import com.example.eventmanagement.repository.UserRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/registrations")
@CrossOrigin(origins = "http://localhost:5173")
public class RegistrationController {

    private final EventRegistrationRepository registrationRepository;
    private final UserRepository userRepository;
    private final EventRepository eventRepository;

    public RegistrationController(
            EventRegistrationRepository registrationRepository,
            UserRepository userRepository,
            EventRepository eventRepository) {

        this.registrationRepository = registrationRepository;
        this.userRepository = userRepository;
        this.eventRepository = eventRepository;
    }

    @GetMapping
    public List<EventRegistration> getAllRegistrations() {
        return registrationRepository.findAll();
    }

    @PostMapping
    public ResponseEntity<?> registerForEvent(
            @RequestParam Long userId,
            @RequestParam Long eventId) {

        User user = userRepository.findById(userId)
                .orElse(null);

        Event event = eventRepository.findById(eventId)
                .orElse(null);

        if (user == null || event == null) {
            return ResponseEntity.badRequest()
                    .body("User or event not found");
        }

        if (registrationRepository
                .existsByVolunteerIdAndEventId(userId, eventId)) {

            return ResponseEntity.badRequest()
                    .body("Already registered");
        }

        EventRegistration registration =
                EventRegistration.builder()
                        .volunteer(user)
                        .event(event)
                        .registeredAt(LocalDateTime.now())
                        .status("REGISTERED")
                        .build();

        return ResponseEntity.ok(
                registrationRepository.save(registration));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> cancelRegistration(
            @PathVariable Long id) {

        if (!registrationRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        registrationRepository.deleteById(id);

        return ResponseEntity.ok("Registration cancelled");
    }
}