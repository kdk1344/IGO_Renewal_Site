package com.igo.web.domain.board;

import com.igo.web.auth.SessionKeys;
import com.igo.web.common.ApiResponse;
import com.igo.web.common.BulkDeleteRequest;
import com.igo.web.domain.file.AttachFileRepository;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;

import com.igo.web.domain.file.AttachFile;

import lombok.RequiredArgsConstructor;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/admin/boards/{boardCode}")
@RequiredArgsConstructor
public class AdminBoardController {

    private final BoardService boardService;

    private final AttachFileRepository attachFileRepository;

    @GetMapping
    public ApiResponse<Page<BoardListItemResponse>> list (
        @PathVariable BoardCode boardCode,
        @RequestParam(required = false) String keyword,
        @RequestParam(required = false) String condition,
        Pageable pageable
    ) {
        Page<Board> page = boardService.searchForAdmin(boardCode, keyword, condition, pageable);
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
        Board board = boardService.getForAdmin(boardId);
        List<AttachFile> files = attachFileRepository.findByRefTypeAndRefId("BOARD", boardId);
        return ApiResponse.ok(BoardDetailResponse.from(board, files));
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ApiResponse<BoardDetailResponse> create(
            @PathVariable BoardCode boardCode,
            @Valid @RequestPart("board") BoardSaveRequest request, 
            @RequestPart(value = "files", required = false) List<MultipartFile> files,
            HttpServletRequest httpRequest
    ) {
        Board board = boardService.create(boardCode, request, files, currentAdminId(httpRequest));
        List<AttachFile> saved = attachFileRepository.findByRefTypeAndRefId("BOARD", board.getBoardId());
        return ApiResponse.ok(BoardDetailResponse.from(board, saved));
    }

    @PutMapping(value = "/{boardId}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ApiResponse<BoardDetailResponse> update(
            @PathVariable BoardCode boardCode,
            @PathVariable Long boardId,
            @Valid @RequestPart("board") BoardSaveRequest request, 
            @RequestPart(value = "files", required = false) List<MultipartFile> files,
            @RequestParam(value = "deleteFileIds", required = false) List<Long> deleteFileIds,
            HttpServletRequest httpRequest
    ) {
        Board board = boardService.update(boardCode, boardId, request, files, deleteFileIds,  currentAdminId(httpRequest));
        List<AttachFile> saved = attachFileRepository.findByRefTypeAndRefId("BOARD", board.getBoardId());
        return ApiResponse.ok(BoardDetailResponse.from(board, saved));
    }

    @DeleteMapping
    public ApiResponse<Void> deleteMany(@Valid @RequestBody BulkDeleteRequest request){
        boardService.deleteAll(request.ids());
        return ApiResponse.ok();
    }

    private String currentAdminId(HttpServletRequest request) {
        Object adminId = request.getSession().getAttribute(SessionKeys.ADMIN_ID);
        return adminId == null ? null : adminId.toString();
    }

}
