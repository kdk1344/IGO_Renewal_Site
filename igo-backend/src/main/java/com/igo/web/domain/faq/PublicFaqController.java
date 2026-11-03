package com.igo.web.domain.faq;

import com.igo.web.common.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/faqs")
@RequiredArgsConstructor
public class PublicFaqController {

    private final FaqService faqService;

    @GetMapping
    public ApiResponse<Page<FaqDto.Response>> list(
        @RequestParam(required = false) String category,
        @RequestParam(required = false) String keyword, 
        Pageable pageable) {
        return ApiResponse.ok(faqService.searchForPublic(category, keyword, pageable).map(FaqDto.Response::from));
    }
}
