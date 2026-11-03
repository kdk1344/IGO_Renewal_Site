package com.igo.web.domain.history;

import com.igo.web.common.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/histories")
@RequiredArgsConstructor
public class PublicHistoryController {

    private final HistoryService historyService;

    @GetMapping
    public ApiResponse<List<HistoryDto.Response>> list() {
        return ApiResponse.ok(historyService.listAll().stream().map(HistoryDto.Response::from).toList());
    }
}
