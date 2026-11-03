package com.igo.web.domain.faq;

import com.igo.web.auth.SessionKeys;
import com.igo.web.common.ApiResponse;
import com.igo.web.common.BulkDeleteRequest;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/faqs")
@RequiredArgsConstructor
public class AdminFaqController {

    private final FaqService faqService;

    @GetMapping
    public ApiResponse<Page<FaqDto.Response>> list(
        @RequestParam(required = false) String category,
        @RequestParam(required = false) String keyword, 
        Pageable pageable) {
        return ApiResponse.ok(faqService.searchForAdmin(category, keyword, pageable).map(FaqDto.Response::from));
    }

    @GetMapping("/{id}")
    public ApiResponse<FaqDto.Response> detail(@PathVariable Long id) {
        return ApiResponse.ok(FaqDto.Response.from(faqService.get(id)));
    }

    @PostMapping
    public ApiResponse<FaqDto.Response> create(@Valid @RequestBody  FaqDto.SaveRequest request, HttpServletRequest httpRequest) {
        return ApiResponse.ok(FaqDto.Response.from(faqService.create(request, currentAdminId(httpRequest))));
    }

    @PutMapping("/{id}")
    public ApiResponse<FaqDto.Response> update(
        @PathVariable Long id, @Valid @RequestBody  FaqDto.SaveRequest request, HttpServletRequest httpRequest) {
        return ApiResponse.ok(FaqDto.Response.from(faqService.update(id, request, currentAdminId(httpRequest))));
    }

    @DeleteMapping 
    public ApiResponse<Void> deleteMany(@Valid @RequestBody BulkDeleteRequest request) {
        faqService.deleteAll(request.ids());
        return ApiResponse.ok();
    }

    private String currentAdminId(HttpServletRequest request) {
        Object adminId = request.getSession().getAttribute(SessionKeys.ADMIN_ID);
        return adminId == null ? null : adminId.toString();
    }
}
