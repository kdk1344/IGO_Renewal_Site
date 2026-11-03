package com.igo.web.domain.partner;

import java.util.List;

import com.igo.web.domain.file.AttachFile;
import com.igo.web.domain.file.AttachFileResponse;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class PartnerDto {

    public record SaveRequest(@NotBlank String partnerName, @NotNull PartnerCategory category, String importantYn, String logoPath) {
    }

    public record Response(Long partnerId, String partnerName, String category, String importantYn, String logoPath, List<AttachFileResponse> attachFiles) {
        // 저장, 수정 용도
        public static Response from(Partner p, List<AttachFile> files) {
            return new Response(p.getPartnerId(), p.getPartnerName(), p.getCategory().name(), p.getImportantYn(), p.getLogoPath(), files.stream().map(AttachFileResponse::from).toList());
        }

        // 파일이 필요 없는 목록용
        public static Response from(Partner p) {
            return from(p, List.of());
        }
    }
}
