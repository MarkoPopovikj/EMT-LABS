package finki.ukim.mk.emt_lab.model.domain;

import finki.ukim.mk.emt_lab.model.common.BaseAuditableEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@Entity
@NoArgsConstructor
public class Host extends BaseAuditableEntity {

    private String name;

    private String surname;

    @ManyToOne(fetch = FetchType.LAZY)
    private Country country;

    public Host(String name, String surname, Country country) {
        this.name = name;
        this.surname = surname;
        this.country = country;
    }
}
