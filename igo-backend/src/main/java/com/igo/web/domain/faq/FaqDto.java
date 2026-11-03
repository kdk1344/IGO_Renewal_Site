package com.igo.web.domain.faq;

import jakarta.validation.constraints.NotBlank;

import java.time.LocalDateTime;

public class FaqDto {

    public record SaveRequest(String category, @NotBlank String question, @NotBlank String answer, String displayYn) {
    }

    public record Response(Long faqId, String category, String question, String answer, String displayYn, LocalDateTime regDate) {
        public static Response from(Faq f) {
            return new Response(f.getFaqId(), f.getCategory(), f.getQuestion(), f.getAnswer(), f.getDisplayYn(), f.getRegDate());
        }
    }
}
