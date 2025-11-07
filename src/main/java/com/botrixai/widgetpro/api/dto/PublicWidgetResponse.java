package com.botrixai.widgetpro.api.dto;

public record PublicWidgetResponse(
        String id,
        String platform,
        String iconConfigJson,
        String widgetConfigJson
) {}
