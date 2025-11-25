package com.botrixai.widgetpro.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig {

    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {

                // Allow every path (API, embed, etc.)
                registry.addMapping("/**")
                        .allowedOrigins("*") // allow all origins (any device, any URL)
                        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH")
                        .allowedHeaders("*") // allow all headers
                        .allowCredentials(false); // set to true only if specific origins are used
            }
        };
    }
}
