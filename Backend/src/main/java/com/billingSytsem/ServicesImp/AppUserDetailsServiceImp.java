package com.billingSytsem.ServicesImp;

import java.util.Collections;

import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.billingSytsem.Entities.UserEntity;
import com.billingSytsem.Repositories.UserRepository;


import lombok.RequiredArgsConstructor;


@Service
@RequiredArgsConstructor																
public class AppUserDetailsServiceImp implements UserDetailsService { //🏫 This class is like a "teacher" that Spring Security asks
	//"Hey, do we know this user? What’s their password & role?"


// 📦 We need the UserRepository to look up users from the database
private final UserRepository userRepository;

// 📚 This method is required by Spring Security
// It loads a user when they try to log in using their email
@Override
public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {

   // 🔍 Look for the user in the database by their email
   UserEntity existingUser = userRepository.findByEmail(email)
           // 🚨 If not found, throw an error
           .orElseThrow(() -> new UsernameNotFoundException("Email not found for the email: " + email));

   // ✅ If found, return a Spring Security "User" object
   //   - email → username
   //   - password → encoded password
   //   - authorities → roles (like USER, ADMIN)
   return new User(
           existingUser.getEmail(),
           existingUser.getPassword(),
           Collections.singleton(new SimpleGrantedAuthority(existingUser.getRole()))
   );
}
}


