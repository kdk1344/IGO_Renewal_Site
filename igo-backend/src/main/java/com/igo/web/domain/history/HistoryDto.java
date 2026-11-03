package com.igo.web.domain.history;

import jakarta.validation.constraints.NotBlank;

public class HistoryDto {

    public record SaveRequest(@NotBlank String histYear, String histMonth, @NotBlank String content) {
    }

    public record Response(Long historyId, String histYear, String histMonth, String content) {
        public static Response from(History h) {
            return new Response(h.getHistoryId(), h.getHistYear(), h.getHistMonth(), h.getContent());
        }
    }
}
