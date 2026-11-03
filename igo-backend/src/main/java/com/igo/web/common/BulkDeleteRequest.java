package com.igo.web.common;

import jakarta.validation.constraints.NotEmpty;

import java.util.List;

public record BulkDeleteRequest(
        @NotEmpty(message = "삭제할 항목을 선택해주세요.") List<Long> ids
) {
}
