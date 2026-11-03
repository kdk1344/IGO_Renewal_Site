package com.igo.web.domain.board;

import jakarta.validation.constraints.NotBlank;

import java.time.LocalDate;

public record BoardSaveRequest(
        @NotBlank(message = "제목을 입력해주세요.") String title,
        String content,
        String category,
        String publisher,
        String sourceUrl,
        LocalDate pressDate,
        String displayYn,
        LocalDate startDate,
        LocalDate endDate,
        String importantYn
) {
}
