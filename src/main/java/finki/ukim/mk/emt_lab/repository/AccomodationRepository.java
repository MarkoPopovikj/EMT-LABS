package finki.ukim.mk.emt_lab.repository;

import finki.ukim.mk.emt_lab.model.domain.Accomodation;
import finki.ukim.mk.emt_lab.model.enums.AccommodationCategory;
import finki.ukim.mk.emt_lab.model.projections.AccomodationExpandedProjection;
import finki.ukim.mk.emt_lab.model.projections.AccomodationShortProjection;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface AccomodationRepository extends JpaRepository<Accomodation, Long> {

    @EntityGraph(attributePaths = {"host", "host.country"})
    @Query("""
                SELECT a FROM Accomodation a 
                WHERE (:accommodationCategory IS NULL OR a.accommodationCategory = :accommodationCategory)
                  AND (:hostId IS NULL OR a.host.id = :hostId)
                  AND (:hostCountryId IS NULL OR a.host.country.id = :hostCountryId)
                  AND (:numRooms IS NULL OR a.numRooms = :numRooms)
                  AND (:hasAvailableRooms IS NULL 
                       OR (:hasAvailableRooms = true AND a.numRooms > 0) 
                       OR (:hasAvailableRooms = false AND a.numRooms <= 0))
            """)
    Page<Accomodation> filter(@Param("accommodationCategory") AccommodationCategory accommodationCategory,
                              @Param("hostId") Long hostId,
                              @Param("hostCountryId") Long hostCountryId,
                              @Param("numRooms") Integer numRooms,
                              @Param("hasAvailableRooms") Boolean hasAvailableRooms,
                              Pageable pageable);

    @Query("select a.id as id, a.name as name, a.accommodationCategory as accomodationCategory, a.numRooms as numRooms from Accomodation a")
    Page<AccomodationShortProjection> findAllShortProjection(Pageable pageable);

    @Query("select a.id as id, a.name as name, a.accommodationCategory as accomodationCategory, a.numRooms as numRooms, concat(a.host.name, ' ', a.host.surname) as hostFullName, a.host.country.name as hostCountryName from Accomodation a")
    Page<AccomodationExpandedProjection> findAllExpandedProjection(Pageable pageable);
}
