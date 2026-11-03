package com.igo.web.domain.board;

import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.List;

import com.igo.web.domain.file.AttachFile;

public record BoardListItemResponse(
        Long boardId,
        String title,
        String category,
        String publisher,
        String displayYn,
        long viewCount,
        String importantYn,
        LocalDateTime regDate,
        boolean hasAttachment,
        String attachFileName, 
        long downloadCount
        
) {
    public static BoardListItemResponse from(Board b, List<AttachFile> af) {
        List<AttachFile> sorted = af.stream().sorted(Comparator.comparing(AttachFile::getFileId)).toList();
        return new BoardListItemResponse(
                b.getBoardId(), b.getTitle(), b.getCategory(), b.getPublisher(),
                b.getDisplayYn(), b.getViewCount(), b.getImportantYn(), b.getRegDate(),
                !sorted.isEmpty(), sorted.isEmpty() ? null : sorted.get(0).getOriginalName(), sorted.stream().mapToLong(AttachFile::getDownloadCount).sum()
        );
    }
}
