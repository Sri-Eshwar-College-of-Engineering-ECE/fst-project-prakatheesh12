package com.hotel.booking.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;

@Data
@Entity
@Table(name = "rooms")
public class Room {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String type; // e.g., Single, Double, Suite
    private BigDecimal price;
    private String description;
    private String imageUrl;
    
    @Column(name = "is_available")
    private boolean available = true;
}
