package com.billingSytsem.Controller;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.billingSytsem.Services.UserService;
import com.billingSytsem.ServicesImp.AppUserDetailsServiceImp;
import com.billingSytsem.Util.JwtUtil;
import com.billingSytsem.io.AuthRequest;
import com.billingSytsem.io.AuthResponse;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
//🚪 Controller that handles Authentication (login requests)
public class AuthController {

 // 🧂 Used to encode & verify passwords safely (BCrypt, etc.)
 private final PasswordEncoder passwordEncoder;

 // 👮 The big boss that checks if login details are correct
 private final AuthenticationManager authenticationManager;
 
 private final AppUserDetailsServiceImp appUserDetailsService;
 
 private final JwtUtil jwtutil;
 
 private final UserService userService;

 // 🎯 Endpoint for login → called when user sends POST request to "/login"
 @PostMapping("/login")
 public AuthResponse login(@RequestBody AuthRequest request) throws Exception {
     // 🔍 First, try to authenticate the user using email + password
     authenticate(request.getEmail(), request.getPassword());
     final UserDetails userDetails = appUserDetailsService.loadUserByUsername(request.getEmail());
     final String jwtToken=jwtutil.generateToken(userDetails);
     // fetch the role from Repo...................................................................................
     String role = userService.getUserRole(request.getEmail());
     return new AuthResponse(request.getEmail(), jwtToken,role);
 }

 // 🔑 This method does the actual authentication
 private void authenticate(String email, String password) throws Exception {
     try {
         // 🧑‍💻 Pass the email & password to Spring Security
         // It will check them using UserDetailsService + PasswordEncoder
         authenticationManager.authenticate(
             new UsernamePasswordAuthenticationToken(email, password)
         );
     } catch (DisabledException e) {
         // 🚫 If the account is disabled, throw an error
         throw new Exception("User account is disabled", e);
     } catch (BadCredentialsException e) {
         // ❌ If the email or password is wrong, throw an error
         throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Email or password is Incorrect");
     }
 }
 
 @PostMapping("/encode")
 public String encodePassword(@RequestBody Map<String, String> request) {
	 return passwordEncoder.encode(request.get("password"));
 }
 
 
 
}
