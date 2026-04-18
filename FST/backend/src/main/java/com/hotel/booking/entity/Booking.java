package com.hotel.booking.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "bookings")
public class Booking {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "room_id", nullable = false)
    private Room room;

    private String customerName;
    private String customerEmail;
    private String customerPhone;

    private LocalDate checkInDate;
    private LocalDate checkOutDate;

    private LocalDateTime bookingTime = LocalDateTime.now();
    
    private String status = "CONFIRMED"; // CONFIRMED, CANCELLED
}
