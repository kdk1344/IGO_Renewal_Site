package com.igo.web.domain.performance;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.igo.web.common.ApiResponse;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/performances")
@RequiredArgsConstructor
public class PublicPerformanceController {

  private final PerformanceService performanceService;

  @GetMapping
  public ApiResponse<Page<PerformanceDto.Response>> list(
          @RequestParam(required = false) PerformanceCategory category,
          @RequestParam(required = false) String period,
          @RequestParam(required = false) String keyword,
          Pageable pageable
  ) {
    String yearFrom = null;
    String yearTo = null;
    if(period != null && period.contains("-")){
      String[] parts = period.split("-");
      yearFrom = parts[0];
      yearTo = parts[1];
    }
      return ApiResponse.ok(performanceService.searchForPublic(category, yearFrom, yearTo, keyword, pageable).map(PerformanceDto.Response::from));
  }
}
