package com.botrixai.widgetpro.api;

import com.botrixai.widgetpro.api.dto.PublicWidgetResponse;
import com.botrixai.widgetpro.service.WidgetService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/public/widgets")
public class PublicWidgetController {

    private final WidgetService service;

    public PublicWidgetController(WidgetService service) {
        this.service = service;
    }

    @GetMapping("/{id}")
    public PublicWidgetResponse getById(@PathVariable String id) {
        return service.getPublicWidget(id);
    }
}
