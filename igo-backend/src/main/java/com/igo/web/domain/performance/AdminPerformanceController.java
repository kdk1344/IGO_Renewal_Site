package com.igo.web.domain.performance;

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

import com.igo.web.auth.SessionKeys;
import com.igo.web.common.ApiResponse;
import com.igo.web.common.BulkDeleteRequest;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/admin/performances")
@RequiredArgsConstructor
public class AdminPerformanceController {

  private final PerformanceService performanceService;

  @GetMapping
  public ApiResponse<Page<PerformanceDto.Response>> list(
          @RequestParam(required = false) PerformanceCategory category,
          @RequestParam(required = false) String keyword,
          Pageable pageable
  ) {
      return ApiResponse.ok(performanceService.searchForAdmin(category, keyword, pageable).map(PerformanceDto.Response::from));
  }

  @GetMapping("/{id}")
  public ApiResponse<PerformanceDto.Response> detail(@PathVariable Long id) {
    return ApiResponse.ok(PerformanceDto.Response.from(performanceService.get(id)));
  }

  @PostMapping
  public ApiResponse<PerformanceDto.Response> create(@Valid @RequestBody  PerformanceDto.SaveRequest request,HttpServletRequest httpRequest) {
    return ApiResponse.ok(PerformanceDto.Response.from(performanceService.create(request, currentAdminId(httpRequest))));
  }

  @PutMapping("/{id}")
  public ApiResponse<PerformanceDto.Response> update(
      @PathVariable Long id, @Valid @RequestBody  PerformanceDto.SaveRequest request,HttpServletRequest httpRequest) {
    return ApiResponse.ok(PerformanceDto.Response.from(performanceService.update(id, request, currentAdminId(httpRequest))));
  }

  @DeleteMapping 
  public ApiResponse<Void> deleteMany(@Valid @RequestBody BulkDeleteRequest request) {
    performanceService.deleteAll(request.ids());
    return ApiResponse.ok();
  }

  private String currentAdminId(HttpServletRequest request) {
    Object adminId = request.getSession().getAttribute(SessionKeys.ADMIN_ID);
    return adminId == null ? null : adminId.toString();
  }

}
