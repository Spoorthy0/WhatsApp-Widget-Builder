package com.botrixai.widgetpro.domain;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "widgets")
public class WidgetEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(columnDefinition = "CHAR(36)", updatable = false, nullable = false)
    private String id;

    @Column(nullable = false)
    private String ownerId;

    @Column(nullable = false)
    private String platform;

    @Lob
    @Column(nullable = false, columnDefinition = "LONGTEXT")
    private String iconConfigJson;

    @Lob
    @Column(nullable = false, columnDefinition = "LONGTEXT")
    private String widgetConfigJson;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private WidgetStatus status = WidgetStatus.DRAFT;

    @Version
    private Long version;

    @Column(nullable = false)
    private Instant createdAt = Instant.now();

    @Column(nullable = false)
    private Instant updatedAt = Instant.now();

    @PreUpdate
    public void preUpdate() {
        this.updatedAt = Instant.now();
    }

    // Getters and Setters

    public String getId() { return id; }

    public String getOwnerId() { return ownerId; }

    public void setOwnerId(String ownerId) { this.ownerId = ownerId; }

    public String getPlatform() { return platform; }

    public void setPlatform(String platform) { this.platform = platform; }

    public String getIconConfigJson() { return iconConfigJson; }

    public void setIconConfigJson(String iconConfigJson) { this.iconConfigJson = iconConfigJson; }

    public String getWidgetConfigJson() { return widgetConfigJson; }

    public void setWidgetConfigJson(String widgetConfigJson) { this.widgetConfigJson = widgetConfigJson; }

    public WidgetStatus getStatus() { return status; }

    public void setStatus(WidgetStatus status) { this.status = status; }

    public Long getVersion() { return version; }

    public Instant getCreatedAt() { return createdAt; }

    public Instant getUpdatedAt() { return updatedAt; }
}
