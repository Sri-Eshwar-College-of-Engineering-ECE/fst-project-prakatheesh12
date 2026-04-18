package com.hotel.booking.controller;

import com.hotel.booking.repository.BookingRepository;
import com.hotel.booking.repository.RoomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/stats")
@RequiredArgsConstructor
public class StatsController {
    private final RoomRepository roomRepository;
    private final BookingRepository bookingRepository;

    @GetMapping
    public Map<String, Object> getStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalRooms", roomRepository.count());
        stats.put("totalBookings", bookingRepository.count());
        return stats;
    }
}
