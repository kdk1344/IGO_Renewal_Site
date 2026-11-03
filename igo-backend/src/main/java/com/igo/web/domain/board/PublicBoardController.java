package com.igo.web.domain.board;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.igo.web.common.ApiResponse;
import com.igo.web.domain.file.AttachFile;
import com.igo.web.domain.file.AttachFileRepository;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/boards/{boardCode}")
@RequiredArgsConstructor 
public class PublicBoardController {

    private final BoardService boardService;

    private final AttachFileRepository attachFileRepository;

    @GetMapping
    public ApiResponse<Page<BoardListItemResponse>> list(
            @PathVariable BoardCode boardCode,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String condition,
            Pageable pageable
    ) {
        Page<Board> page = boardService.searchForPublic(boardCode, keyword, condition, pageable);
        List<Long> ids = page.getContent().stream().map(Board::getBoardId).toList();
        Map<Long, List<AttachFile>> filesByBoard = ids.isEmpty() ? Map.of()
        : attachFileRepository.findByRefTypeAndRefIdIn("BOARD", ids)
        .stream().collect(Collectors.groupingBy(AttachFile::getRefId));
        Page<BoardListItemResponse> response = page.map(b ->
            BoardListItemResponse.from(b, filesByBoard.getOrDefault(b.getBoardId(), List.of())));
        return ApiResponse.ok(response);
    }

    @GetMapping("/{boardId}")
    public ApiResponse<BoardDetailResponse> detail(@PathVariable BoardCode boardCode, @PathVariable Long boardId) {
        Board board = boardService.getForPublic(boardCode, boardId);
        List<AttachFile> files = attachFileRepository.findByRefTypeAndRefId("BOARD", boardId);
        return ApiResponse.ok(BoardDetailResponse.from(board, files));
    }
}
