package com.billingSytsem.Config;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.ProviderManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.filter.CorsFilter;

import com.billingSytsem.Filters.JwtRequestFilter;
import com.billingSytsem.ServicesImp.AppUserDetailsServiceImp;

import lombok.RequiredArgsConstructor;

@Configuration   // 📌 This tells Spring: "This is a configuration class"
@EnableWebSecurity   // 📌 Turns on Spring Security features
@RequiredArgsConstructor
public class SecurityConfig {
	
	private final AppUserDetailsServiceImp appUserDetailsService;
	
	private final JwtRequestFilter jwtRequestFilter;
	
	@Bean
	public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

	    // 🚪 Allow requests from other places (like React frontend) to talk to our backend
	    http.cors(Customizer.withDefaults())

	        // ❌ Turn OFF CSRF (Cross-Site Request Forgery) protection
	        // because we are not using sessions (we use tokens instead)
	        .csrf(AbstractHttpConfigurer::disable)

	        // 🔒 Control which requests are allowed and which need login
	        .authorizeHttpRequests(auth -> auth

	            // 🟢 Allow anyone to use "/login" without logging in
	            .requestMatchers("/login","/encode","/admin/register").permitAll()

	            // 🟡 Only people with role USER or ADMIN can access "/category" or "/items"
	            .requestMatchers("/category", "/items").hasAnyRole("USER", "ADMIN")
	            .requestMatchers("/admin/**").hasRole("ADMIN")

	            // 🔴 Everything else must be authenticated (you must be logged in)
	            .anyRequest().authenticated()
	        )

	        // ⚙️ Session management: say "we don’t want to store sessions on server"
	        // STATLESS = every request must bring its own token (like JWT)
	        .sessionManagement(session ->
	            session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
	        .addFilterBefore(jwtRequestFilter, UsernamePasswordAuthenticationFilter.class);

	    // ✅ Finally, build and return this security configuration
	    return http.build();
	}


	@Bean
	public PasswordEncoder passwordEncoder() {
	    // 🔐 BCryptPasswordEncoder is a special tool that makes passwords safe
	    // 👉 It scrambles (hashes) the password so no one can read it directly
	    // Example: "mypassword" becomes something like "$2a$10$9Qsdf...."
	    // This means even if hackers see the database, they cannot know the real password

	    return new BCryptPasswordEncoder(); 
	    // ✅ Here we give Spring a PasswordEncoder bean
	    // So whenever we save or check a password, it will use BCrypt to handle it
	}

	
	
	
	
    // 📌 This method creates a "filter" to allow frontend (React) to talk to backend (Spring)
    @Bean
    public CorsFilter corsFilter() {
        return new CorsFilter(corsConfigurationSource()); // 🧩 plug in the CORS rules
    }

    // 📌 This method sets up the rules for CORS (who can talk to backend, what they can do)
    private UrlBasedCorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();

        // ✅ 1. Which frontend addresses are allowed?
        // Example: React runs on http://localhost:5173
        config.setAllowedOrigins(List.of("http://localhost:5173"));

        // ✅ 2. Which HTTP methods are allowed? (like doors you open)
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"));

        // ✅ 3. Which request headers are allowed?
        config.setAllowedHeaders(List.of("Authorization", "Content-Type"));

        // ✅ 4. Can cookies/credentials be sent? Yes
        config.setAllowCredentials(true);

        // ✅ 5. Apply this CORS config to all URLs in backend ("/*" means all endpoints)
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);

        return source; // 🎁 give back to Spring
    }
    
    
    
    
    
 // 🏫 This method creates an AuthenticationManager
 // Think of it like the "Principal" 👨‍🏫 who decides if a student can enter school (login)

 @Bean
 public AuthenticationManager authenticationManager() {
     
     // 📦 Create a new DaoAuthenticationProvider
     // This provider checks the username/email & password against our database
     DaoAuthenticationProvider authProvider = new DaoAuthenticationProvider();

     // 🧑‍🏫 Tell the provider to use our custom AppUserDetailsService
     // (this is the "teacher" that knows how to find users in DB)
     authProvider.setUserDetailsService(appUserDetailsService);

     // 🔑 Tell the provider to use our passwordEncoder (like BCrypt)
     // This makes sure passwords are checked safely (hashed, not plain text)
     authProvider.setPasswordEncoder(passwordEncoder());

     // 🎯 Return an AuthenticationManager with our provider
     // The AuthenticationManager is the "big boss" that Spring Security calls during login
     return new ProviderManager(authProvider);
 }

    
    
}
