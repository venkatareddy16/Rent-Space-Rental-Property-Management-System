
package com.vcube.rentspace.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import com.vcube.rentspace.model.User;
import com.vcube.rentspace.repo.UserRepo;

@Configuration
public class AdminConfig {

    @Bean
    public CommandLineRunner createAdmin(
            UserRepo userRepo,
            BCryptPasswordEncoder passwordEncoder) {

        return args -> {

            if (!userRepo.existsByRole("ADMIN")) {

                User admin = new User();

                admin.setUsername("admin");
                admin.setEmail("admin@gmail.com");

                admin.setPassword(
                    passwordEncoder.encode("Admin@123")
                );

                admin.setRole("ADMIN");

                userRepo.save(admin);

                System.out.println(
                    "Default Admin Created Successfully!"
                );
            }
            else {
                System.out.println("Admin Already Exists!");
            }
        };
    }
}

