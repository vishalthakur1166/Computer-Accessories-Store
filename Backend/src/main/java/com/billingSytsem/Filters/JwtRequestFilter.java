package com.billingSytsem.Filters;

import java.io.IOException;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import com.billingSytsem.ServicesImp.AppUserDetailsServiceImp;
import com.billingSytsem.Util.JwtUtil;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class JwtRequestFilter extends OncePerRequestFilter {
	
	
	private final AppUserDetailsServiceImp appUserDetailsService;
	private final JwtUtil jwtUtil;
	

	@Override
	protected void doFilterInternal(HttpServletRequest request,
	                                HttpServletResponse response,
	                                FilterChain filterChain) throws ServletException, IOException {

	    final String authorizationHeader = request.getHeader("Authorization");

	    String email = null;
	    String jwt = null;

	    // ✅ Extract JWT from Authorization header
	    if (authorizationHeader != null && authorizationHeader.startsWith("Bearer ")) {
	        jwt = authorizationHeader.substring(7); // remove "Bearer " prefix
	        email = jwtUtil.extractUsername(jwt);   // get username/email from token
	    }

	    // ✅ Authenticate only if email is not null and no authentication is set
	    if (email != null && SecurityContextHolder.getContext().getAuthentication() == null) {
	        UserDetails userDetails = appUserDetailsService.loadUserByUsername(email);

	        if (jwtUtil.validateToken(jwt, userDetails)) {
	            UsernamePasswordAuthenticationToken authenticationToken =
	                    new UsernamePasswordAuthenticationToken(
	                            userDetails, null, userDetails.getAuthorities());

	            authenticationToken.setDetails(
	                    new WebAuthenticationDetailsSource().buildDetails(request));

	            SecurityContextHolder.getContext().setAuthentication(authenticationToken);
	        }
	    }

	    // ✅ Continue filter chain
	    filterChain.doFilter(request, response);
	}
}


/*
 * ⚡ Explanation:
 * 
 * Reads the Authorization header.
 * 
 * Extracts JWT and parses username/email from it.
 * 
 * Loads user from DB using UserDetailsService.
 * 
 * Validates token with your jwtUtil.
 * 
 * Creates an Authentication object and sets it in SecurityContext.
 * 
 * Proceeds with filterChain.
 */
