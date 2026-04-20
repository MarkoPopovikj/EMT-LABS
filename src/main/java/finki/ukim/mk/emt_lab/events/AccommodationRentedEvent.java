package finki.ukim.mk.emt_lab.events;

public record AccommodationRentedEvent(
        Long accommodationId,
        String accommodationName,
        Integer remainingRooms
) {
}