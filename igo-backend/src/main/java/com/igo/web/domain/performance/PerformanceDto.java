package com.igo.web.domain.performance;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class PerformanceDto {

    public record SaveRequest(
            @NotNull PerformanceCategory category,
            @NotBlank String clientName,
            @NotNull LocalDate startDate,
            LocalDate endDate,              // null이면 진행중
            @NotBlank String title,
            String content,
            String displayYn
    ) {
    }

    public record Response(
            Long perfId, String category, String clientName, LocalDate startDate, LocalDate endDate, String title,
            String content, String displayYn, LocalDateTime regDate
    ) {
        public static Response from(Performance p) {
            return new Response(p.getPerfId(), p.getCategory().name(), p.getClientName(), p.getStartDate(), p.getEndDate(),
                    p.getTitle(), p.getContent(), p.getDisplayYn(), p.getRegDate());
        }
    }
}