package finki.ukim.mk.emt_lab.repository;

import finki.ukim.mk.emt_lab.model.domain.Host;
import finki.ukim.mk.emt_lab.model.projection.CountryHostStatisticsProjection;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface HostRepository extends JpaRepository<Host, Long> {

    @Query(
            value = "SELECT h.country.id AS id, h.country.name AS name, COUNT(h.id) AS hostCounter " +
                    "FROM Host h " +
                    "GROUP BY h.country.id, h.country.name " +
                    "ORDER BY hostCounter DESC",
            countQuery = "SELECT COUNT(DISTINCT h.country.id) FROM Host h"
    )
    Page<CountryHostStatisticsProjection> findAllCountryHostStatisticsProjection(Pageable pageable);
}
