package com.hotel.booking.repository;

import com.hotel.booking.entity.Room;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RoomRepository extends JpaRepository<Room, Long> {
    List<Room> findByTypeAndPriceBetween(String type, java.math.BigDecimal minPrice, java.math.BigDecimal maxPrice);
    List<Room> findByPriceBetween(java.math.BigDecimal minPrice, java.math.BigDecimal maxPrice);
}
