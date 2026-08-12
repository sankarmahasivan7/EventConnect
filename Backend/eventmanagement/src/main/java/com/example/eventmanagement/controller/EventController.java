package com.example.eventmanagement.controller;

import com.example.eventmanagement.entity.Event;
import com.example.eventmanagement.repository.EventRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/events")
@CrossOrigin(origins = "http://localhost:5173")
public class EventController {

    private final EventRepository eventRepository;

    public EventController(EventRepository eventRepository) {
        this.eventRepository = eventRepository;
    }

    // Get all events
    @GetMapping
    public List<Event> getAllEvents() {
        return eventRepository.findAll();
    }

    // Get one event
    @GetMapping("/{id}")
    public ResponseEntity<?> getEventById(@PathVariable Long id) {

        return eventRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Create event
    @PostMapping
    public Event createEvent(@RequestBody Event event) {

        if (event.getStatus() == null || event.getStatus().isEmpty()) {
            event.setStatus("UPCOMING");
        }

        return eventRepository.save(event);
    }

    // Update event
    @PutMapping("/{id}")
    public ResponseEntity<?> updateEvent(
            @PathVariable Long id,
            @RequestBody Event updatedEvent) {

        return eventRepository.findById(id)
                .map(event -> {

                    event.setTitle(updatedEvent.getTitle());
                    event.setDescription(updatedEvent.getDescription());
                    event.setLocation(updatedEvent.getLocation());
                    event.setEventDate(updatedEvent.getEventDate());
                    event.setVolunteerRequired(
                            updatedEvent.getVolunteerRequired()
                    );
                    event.setCategory(updatedEvent.getCategory());
                    event.setStatus(updatedEvent.getStatus());

                    return ResponseEntity.ok(
                            eventRepository.save(event)
                    );

                })
                .orElse(ResponseEntity.notFound().build());
    }

    // Delete event
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteEvent(@PathVariable Long id) {

        if (!eventRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        eventRepository.deleteById(id);

        return ResponseEntity.ok("Event deleted successfully");
    }
}