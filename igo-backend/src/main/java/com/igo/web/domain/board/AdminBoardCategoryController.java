package com.igo.web.domain.board;

import com.igo.web.common.ApiResponse;
import com.igo.web.common.BusinessException;
import jakarta.validation.constraints.NotBlank;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/boards/categories")
@RequiredArgsConstructor
public class AdminBoardCategoryController {

    private final BoardCategoryRepository boardCategoryRepository;

    @GetMapping
    public ApiResponse<List<BoardCategory>> list(@RequestParam BoardCode boardCode) {
        return ApiResponse.ok(boardCategoryRepository.findByBoardCodeOrderByCategoryNameAsc(boardCode));
    }

    @PostMapping
    public ApiResponse<BoardCategory> create(@RequestBody CategoryRequest request) {
        BoardCategory saved = boardCategoryRepository.save(new BoardCategory(request.categoryName(), request.boardCode()));
        return ApiResponse.ok(saved);
    }

    @PutMapping("/{categoryId}")
    public ApiResponse<BoardCategory> rename(@PathVariable Long categoryId, @RequestBody CategoryRequest request) {
        BoardCategory category = boardCategoryRepository.findById(categoryId)
                .orElseThrow(() -> BusinessException.notFound("분류를 찾을 수 없습니다."));
        category.rename(request.categoryName());
        return ApiResponse.ok(category);
    }

    @DeleteMapping("/{categoryId}")
    public ApiResponse<Void> delete(@PathVariable Long categoryId) {
        boardCategoryRepository.deleteById(categoryId);
        return ApiResponse.ok();
    }

    public record CategoryRequest(@NotBlank String categoryName, BoardCode boardCode) {
    }
}
