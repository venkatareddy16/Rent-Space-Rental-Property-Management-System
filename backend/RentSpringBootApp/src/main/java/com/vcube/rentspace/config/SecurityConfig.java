
package com.vcube.rentspace.config;


import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    private final JwtFilter jwtFilter;

    public SecurityConfig(JwtFilter jwtFilter) {
        this.jwtFilter = jwtFilter;
    }

    // 1. Password Encoder Bean
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    // 2. Security Filter Chain
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http)
            throws Exception {

        http
            // Disable CSRF for REST APIs
            .csrf(csrf -> csrf.disable())

            // Enable CORS
            .cors(Customizer.withDefaults())

            // Stateless JWT authentication
            .sessionManagement(session ->
                session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            )

            // Authorization Rules
            .authorizeHttpRequests(auth -> auth

                // A. PUBLIC ENDPOINTS
                .requestMatchers(
                    "/auth/**",
                    "/swagger-ui/**",
                    "/swagger-ui.html",
                    "/v3/api-docs/**"
                ).permitAll()

                // Allow OPTIONS requests
                .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()

                // B. ADMIN ONLY
                .requestMatchers(HttpMethod.GET, "/rentproperty/get")
                    .hasRole("ADMIN")

                .requestMatchers(HttpMethod.PATCH, "/rentproperty/parupdate/**")
                    .hasRole("ADMIN")

                .requestMatchers(HttpMethod.DELETE, "/rentproperty/delete/**")
                    .hasRole("ADMIN")

                // C. USER AND ADMIN
                .requestMatchers(HttpMethod.GET, "/rentproperty/get/user/**")
                    .hasAnyRole("USER", "ADMIN")

                .requestMatchers(
                    HttpMethod.GET,
                    "/rentproperty/get/id/**",
                    "/rentproperty/get/pname/**",
                    "/rentproperty/get/ptype/**"
                ).hasAnyRole("USER", "ADMIN")

                // D. USER ONLY
                .requestMatchers(HttpMethod.POST, "/rentproperty/save")
                    .hasRole("USER")

                .requestMatchers(HttpMethod.PUT, "/rentproperty/update/**")
                    .hasRole("USER")

                // E. OTHER AUTHENTICATED ENDPOINTS
                .anyRequest().authenticated()
            )

            // Add JWT Filter
            .addFilterBefore(
                jwtFilter,
                UsernamePasswordAuthenticationFilter.class
            );

        return http.build();
    }

}
