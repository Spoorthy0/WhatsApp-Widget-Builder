package com.botrixai.widgetpro.service;

import com.botrixai.widgetpro.api.dto.CreateWidgetRequest;
import com.botrixai.widgetpro.api.dto.EmbedCodeResponse;
import com.botrixai.widgetpro.api.dto.PublicWidgetResponse;
import com.botrixai.widgetpro.domain.WidgetEntity;
import com.botrixai.widgetpro.domain.WidgetStatus;
import com.botrixai.widgetpro.repository.WidgetRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;

@Service
public class WidgetService {

    private final WidgetRepository repo;
    private final ObjectMapper objectMapper;

    public WidgetService(WidgetRepository repo, ObjectMapper objectMapper) {
        this.repo = repo;
        this.objectMapper = objectMapper;
    }

    public EmbedCodeResponse create(CreateWidgetRequest req, String baseUrl) {
        try {
            WidgetEntity e = new WidgetEntity();
            e.setOwnerId(req.ownerId());
            e.setPlatform(req.platform());
            e.setStatus(WidgetStatus.PUBLISHED); // ✅ AUTO-PUBLISH
            e.setIconConfigJson(objectMapper.writeValueAsString(req.iconConfig()));
            e.setWidgetConfigJson(objectMapper.writeValueAsString(req.widgetConfig()));
            e = repo.save(e);

            // ✅ Using /api/public/widgets/{id} via embed/widget.js loader
            String script = """
                <script src="%s/embed/widget.js" data-widget-id="%s" async></script>
                """.formatted(baseUrl, e.getId()).trim();

            return new EmbedCodeResponse(e.getId(), script);

        } catch (Exception ex) {
            throw new RuntimeException("Failed to create widget", ex);
        }
    }

    public PublicWidgetResponse getPublicWidget(String id) {
        WidgetEntity e = repo.findById(id)
                .orElseThrow(() -> new IllegalStateException("Widget not found"));

        if (e.getStatus() != WidgetStatus.PUBLISHED) {
            throw new IllegalStateException("Widget not published yet");
        }

        return new PublicWidgetResponse(
                e.getId(),
                e.getPlatform(),
                e.getIconConfigJson(),
                e.getWidgetConfigJson()
        );
    }
}
