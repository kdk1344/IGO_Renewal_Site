package com.igo.web.domain.history;

import com.igo.web.common.ApiResponse;
import com.igo.web.common.BulkDeleteRequest;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/histories")
@RequiredArgsConstructor
public class AdminHistoryController {

    private final HistoryService historyService;

    @GetMapping
    public ApiResponse<Page<HistoryDto.Response>> list(@RequestParam(required = false) String keyword, Pageable pageable) {
        return ApiResponse.ok(historyService.search(keyword, pageable).map(HistoryDto.Response::from));
    }

    @PostMapping
    public ApiResponse<HistoryDto.Response> create(@Valid @RequestBody HistoryDto.SaveRequest request) {
        return ApiResponse.ok(HistoryDto.Response.from(historyService.create(request)));
    }

    @PutMapping("/{id}")
    public ApiResponse<HistoryDto.Response> update(@PathVariable Long id, @Valid @RequestBody HistoryDto.SaveRequest request) {
        return ApiResponse.ok(HistoryDto.Response.from(historyService.update(id, request)));
    }

    @DeleteMapping
    public ApiResponse<Void> deleteMany(@Valid @RequestBody BulkDeleteRequest request) {
        historyService.deleteAll(request.ids());
        return ApiResponse.ok();
    }

}
