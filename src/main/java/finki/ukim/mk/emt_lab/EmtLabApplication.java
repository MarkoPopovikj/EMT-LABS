package finki.ukim.mk.emt_lab;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

@SpringBootApplication
@EnableJpaAuditing
public class EmtLabApplication {

	public static void main(String[] args) {
		SpringApplication.run(EmtLabApplication.class, args);
	}

}
