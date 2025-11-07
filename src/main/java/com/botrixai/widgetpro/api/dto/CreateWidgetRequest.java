package com.botrixai.widgetpro.api.dto;

import com.fasterxml.jackson.databind.JsonNode;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record CreateWidgetRequest(
        @NotBlank String ownerId,
        @NotBlank String platform,          // whatsapp | telegram | email | custom
        @NotNull  JsonNode iconConfig,      // JSON object
        @NotNull  JsonNode widgetConfig     // JSON object
) {}
