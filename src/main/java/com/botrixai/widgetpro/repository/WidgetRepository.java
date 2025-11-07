package com.botrixai.widgetpro.repository;

import com.botrixai.widgetpro.domain.WidgetEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface WidgetRepository extends JpaRepository<WidgetEntity, String> {
}
