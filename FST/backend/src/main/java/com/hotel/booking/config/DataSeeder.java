package com.hotel.booking.config;

import com.hotel.booking.entity.Room;
import com.hotel.booking.repository.RoomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final RoomRepository roomRepository;
    private final com.hotel.booking.repository.BookingRepository bookingRepository;

    @Override
    public void run(String... args) throws Exception {
        bookingRepository.deleteAll();
        roomRepository.deleteAll();
        if (roomRepository.count() == 0) {
            Room r1 = new Room();
            r1.setName("Ocean View Suite");
            r1.setType("Suite");
            r1.setPrice(new BigDecimal("350.00"));
            r1.setDescription("Experience luxury with a breathtaking view of the ocean. Includes a king-size bed, private balcony, and complimentary breakfast.");
            r1.setImageUrl("https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&auto=format&fit=crop");

            Room r2 = new Room();
            r2.setName("Executive Double");
            r2.setType("Double");
            r2.setPrice(new BigDecimal("200.00"));
            r2.setDescription("Perfect for couples or business travelers. Features two comfortable beds, a spacious work desk, and high-speed Wi-Fi.");
            r2.setImageUrl("https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&auto=format&fit=crop");

            Room r3 = new Room();
            r3.setName("Cozy Single Room");
            r3.setType("Single");
            r3.setPrice(new BigDecimal("120.00"));
            r3.setDescription("A snug and comfortable room designed for solo travelers. Includes a single bed, en-suite bathroom, and smart TV.");
            r3.setImageUrl("https://images.unsplash.com/photo-1551882547-ff40c0d13c4a?w=800&auto=format&fit=crop");
            
            Room r4 = new Room();
            r4.setName("Presidential Penthouse");
            r4.setType("Suite");
            r4.setPrice(new BigDecimal("850.00"));
            r4.setDescription("The ultimate luxury experience. Features a private pool, multiple bedrooms, personal butler service, and panoramic city views.");
            r4.setImageUrl("https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&auto=format&fit=crop");

            Room r5 = new Room();
            r5.setName("Tropical Garden Villa");
            r5.setType("Suite");
            r5.setPrice(new BigDecimal("450.00"));
            r5.setDescription("Immerse yourself in nature. This standalone villa offers a private tropical garden, outdoor shower, and secluded patio.");
            r5.setImageUrl("https://images.unsplash.com/photo-1542314831-c6a4d4044a66?w=800&auto=format&fit=crop");

            Room r6 = new Room();
            r6.setName("Mountain Retreat Single");
            r6.setType("Single");
            r6.setPrice(new BigDecimal("150.00"));
            r6.setDescription("A rustic yet modern room with stunning views of the surrounding peaks. Features a fireplace and a plush single bed.");
            r6.setImageUrl("https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&auto=format&fit=crop");

            Room r7 = new Room();
            r7.setName("City Skyline Double");
            r7.setType("Double");
            r7.setPrice(new BigDecimal("280.00"));
            r7.setDescription("Experience the vibrant city life from high above. This modern double room features floor-to-ceiling windows and chic urban decor.");
            r7.setImageUrl("https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&auto=format&fit=crop");

            Room r8 = new Room();
            r8.setName("Royal Family Suite");
            r8.setType("Suite");
            r8.setPrice(new BigDecimal("600.00"));
            r8.setDescription("Spacious enough for the whole family. Includes two adjoining bedrooms, a massive living area, and kid-friendly amenities.");
            r8.setImageUrl("https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&auto=format&fit=crop");

            roomRepository.saveAll(List.of(r1, r2, r3, r4, r5, r6, r7, r8));
            System.out.println("Sample rooms seeded into the database.");
        }
    }
}
