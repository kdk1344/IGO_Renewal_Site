package com.igo.web.domain.recruit;

import java.time.LocalDate;
import java.time.LocalDateTime;

import jakarta.validation.constraints.NotBlank;

public class RecruitDto {

    public record SaveRequest(
            @NotBlank String title,
            @NotBlank String department,
            String careerType,
            LocalDate endDate,
            String content,
            String applyUrl,
            String displayYn
    ) {
    }

    public record Response(
            Long recruitId, String title, String department, String careerType,
            LocalDate endDate, String status, String content, String applyUrl, LocalDateTime regDate
    ) {
        public static Response from(Recruit r) {
            return new Response(r.getRecruitId(), r.getTitle(), r.getDepartment(), r.getCareerType(),
                    r.getEndDate(), r.computeStatus().name(), r.getContent(), r.getApplyUrl(), r.getRegDate());
        }
    }
}
