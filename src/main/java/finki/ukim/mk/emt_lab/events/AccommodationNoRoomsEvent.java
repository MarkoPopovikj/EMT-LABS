package finki.ukim.mk.emt_lab.events;

public record AccommodationNoRoomsEvent(
        Long accommodationId,
        String accommodationName
) {
}