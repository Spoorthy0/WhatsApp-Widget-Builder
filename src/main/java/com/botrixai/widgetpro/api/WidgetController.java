package com.botrixai.widgetpro.api;

import com.botrixai.widgetpro.api.dto.CreateWidgetRequest;
import com.botrixai.widgetpro.api.dto.EmbedCodeResponse;
import com.botrixai.widgetpro.service.WidgetService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/widgets")
public class WidgetController {

    private final WidgetService service;

    public WidgetController(WidgetService service) {
        this.service = service;
    }

    @PostMapping
    public EmbedCodeResponse create(
            @RequestBody @Valid CreateWidgetRequest req,
            HttpServletRequest http
    ) {
        // Build the base URL dynamically from request context
        String baseUrl = http.getScheme() + "://" + http.getServerName()
                + ((http.getServerPort() == 80 || http.getServerPort() == 443) ? "" : ":" + http.getServerPort());

        return service.create(req, baseUrl);
    }
}
