
package com.vcube.rentspace.config;

import java.util.Arrays;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;


@Configuration
public class SecurityConfig {

    private final JwtFilter jwtFilter;

    public SecurityConfig(JwtFilter jwtFilter) {
        this.jwtFilter = jwtFilter;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
    
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http)
            throws Exception {

        http
            .csrf(csrf -> csrf.disable())

            .cors(Customizer.withDefaults())

            .sessionManagement(session ->
                session.sessionCreationPolicy(
                    SessionCreationPolicy.STATELESS
                )
            )

            .authorizeHttpRequests(auth -> auth

                // Public endpoints
                .requestMatchers("/auth/**").permitAll()
                .requestMatchers(
                    "/swagger-ui/**",
                    "/swagger-ui.html",
                    "/v3/api-docs/**"
                ).permitAll()

                .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()

                // USER: View own properties
                .requestMatchers(
                    HttpMethod.GET,
                    "/rentproperty/get/user/**"
                ).hasRole("USER")

                // ADMIN: View all properties
                .requestMatchers(
                    HttpMethod.GET,
                    "/rentproperty/get"
                ).hasRole("ADMIN")

                // ADMIN and User: Search properties
                .requestMatchers(
                    HttpMethod.GET,
                    "/rentproperty/get/pname/**",
                    "/rentproperty/get/ptype/**",
                    "/rentproperty/get/id/**"
                ).hasAnyRole("USER","ADMIN")

               

                // USER: Add property
                .requestMatchers(
                    HttpMethod.POST,
                    "/rentproperty/save"
                ).hasRole("USER")

                // USER: Update own property
                // Service checks ownership for USER
                .requestMatchers(
                    HttpMethod.PUT,
                    "/rentproperty/update/**"
                ).hasRole("USER")

                // ADMIN: Update availability
                .requestMatchers(
                    HttpMethod.PATCH,
                    "/rentproperty/parupdate/**"
                ).hasRole("ADMIN")

                // ADMIN: Delete property
                .requestMatchers(
                    HttpMethod.DELETE,
                    "/rentproperty/delete/**"
                ).hasRole("ADMIN")

                // All other requests require authentication
                .anyRequest().authenticated()
            )

            .addFilterBefore(
                jwtFilter,
                UsernamePasswordAuthenticationFilter.class
            );

        return http.build();
    }

    // CORS configuration
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration configuration = new CorsConfiguration();

        configuration.setAllowedOrigins(
            Arrays.asList("http://localhost:5173")
        );

        configuration.setAllowedMethods(
            Arrays.asList(
                "GET",
                "POST",
                "PUT",
                "PATCH",
                "DELETE",
                "OPTIONS"
            )
        );

        configuration.setAllowedHeaders(
            Arrays.asList(
                "Authorization",
                "Content-Type"
            )
        );

        configuration.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source =
                new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration("/**", configuration);

        return source;
    }
}
