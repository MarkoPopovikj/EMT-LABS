package finki.ukim.mk.emt_lab.model.views;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import org.hibernate.annotations.Immutable;

import java.math.BigDecimal;

@Entity
@Getter
@Immutable
@Table(name = "accomodation_stats_mview")
public class CategoryStatisticsView {

    @Id
    private String category;

    private Long totalAccommodations;

    private Long totalRooms;

    private BigDecimal avgRooms;
}