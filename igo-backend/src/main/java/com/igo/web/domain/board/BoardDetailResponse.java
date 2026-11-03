package com.igo.web.domain.board;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import com.igo.web.domain.file.AttachFile;
import com.igo.web.domain.file.AttachFileResponse;

public record BoardDetailResponse(
        Long boardId,
        String boardCode,
        String title,
        String content,
        String category,
        String publisher,
        String sourceUrl,
        LocalDate pressDate,
        String displayYn,
        long viewCount,
        String importantYn,
        LocalDateTime regDate,
        LocalDateTime modDate,
        String regId,
        List<AttachFileResponse> attachFiles
) {
    public static BoardDetailResponse from(Board b, List<AttachFile> files
    ) {
        return new BoardDetailResponse(
                b.getBoardId(), b.getBoardCode().name(), b.getTitle(), b.getContent(), b.getCategory(),
                b.getPublisher(), b.getSourceUrl(), b.getPressDate(), b.getDisplayYn(),
                b.getViewCount(), b.getImportantYn(), b.getRegDate(), b.getModDate(), b.getRegId(),
                files.stream().map(AttachFileResponse::from).toList()
        );
    }
}
