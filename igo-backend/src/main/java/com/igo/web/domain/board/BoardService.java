package com.igo.web.domain.board;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import com.igo.web.common.BusinessException;
import com.igo.web.domain.file.AttachFile;
import com.igo.web.domain.file.AttachFileRepository;
import com.igo.web.domain.file.AttachFileService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class BoardService {

    private static final String REF_TYPE = "BOARD";

    private final BoardRepository boardRepository;

    private final AttachFileRepository attachFileRepository;

    private final AttachFileService attachFileService;

    public Page<Board> searchForAdmin(BoardCode boardCode, String keyword, String condition, Pageable pageable) {
        return boardRepository.searchForAdmin(boardCode, blankToNull(keyword), condition, pageable);
    }

    public Page<Board> searchForPublic(BoardCode boardCode, String keyword, String condition, Pageable pageable) {
        return boardRepository.searchForPublic(boardCode, blankToNull(keyword), condition, pageable);
    }

    @Transactional
    public Board getForAdmin(Long boardId) {
        return boardRepository.findById(boardId)
                .orElseThrow(() -> BusinessException.notFound("게시글을 찾을 수 없습니다."));
    }

    @Transactional
    public Board getForPublic(BoardCode boardCode, Long boardId) {
        Board board = getValidatedBoard(boardCode, boardId);
        if (!"Y".equals(board.getDisplayYn())) {
            throw BusinessException.notFound("게시글을 찾을 수 없습니다.");
        }
        board.increaseViewCount();
        return board;
    }

    @Transactional
    public Board create(BoardCode boardCode, BoardSaveRequest req, List<MultipartFile> files, String adminId) {
        Board board = boardRepository.save(Board.create(
                boardCode, req.title(), req.content(), req.category(), req.publisher(),
                req.sourceUrl(), req.pressDate(), req.displayYn(), req.importantYn(), adminId
        ));
        saveFiles(board.getBoardId(), files);
        return board;
    }

    @Transactional
    public Board update(BoardCode boardCode, Long boardId, BoardSaveRequest req, List<MultipartFile> files, List<Long> deleteFileIds, String adminId) {
        Board board = getForAdmin(boardId);
        // 파라미터가 null일 경우 기본값 'N'으로 세팅
        String importantYn = (req.importantYn() != null) ? req.importantYn() : "N";
        board.update(
                boardCode, req.title(), req.content(), req.category(), req.publisher(), req.sourceUrl(),
                req.pressDate(), req.displayYn(), importantYn, adminId
        );
        removeFiles(boardId, deleteFileIds);
        saveFiles(board.getBoardId(), files);
        return board;
    }

    @Transactional 
    public void deleteAll(List<Long> ids){
        boardRepository.deleteAllByIdInBatch(ids);
    }

    private void saveFiles(Long boardId, List<MultipartFile> files) {
        if (files == null) return;
        for (MultipartFile f : files) {
            if (f != null && !f.isEmpty()) attachFileService.upload(f, REF_TYPE, boardId, "ATTACH");
        }
    }

    private void removeFiles(Long boardId, List<Long> fileIds) {
        if (fileIds == null || fileIds.isEmpty()) return;
        Set<Long> owned = attachFileRepository.findByRefTypeAndRefId(REF_TYPE, boardId).stream()
                .map(AttachFile::getFileId).collect(Collectors.toSet());
        for (Long id : fileIds) {
            if (!owned.contains(id)) throw new BusinessException("이 게시글의 첨부파일이 아닙니다.");
            attachFileService.delete(id);
        }
    }

    private String blankToNull(String v) {
        return (v == null || v.isBlank()) ? null : v;
    }

    private Board getValidatedBoard(BoardCode boardCode, Long boardId) {
        Board board = boardRepository.findById(boardId)
                .orElseThrow(() -> BusinessException.notFound("게시글을 찾을 수 없습니다."));
        if (board.getBoardCode() != boardCode) {
            throw BusinessException.notFound("게시글을 찾을 수 없습니다.");
        }
        return board;
    }
}
