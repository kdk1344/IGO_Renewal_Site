package com.igo.web.domain.recruit;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.igo.web.common.ApiResponse;
import lombok.RequiredArgsConstructor;

@RestController 
@RequestMapping ("/api/recruits")
@RequiredArgsConstructor 
public class PublicRecruitController {

    private final RecruitService recruitService;

    @GetMapping 
    public ApiResponse<Page<RecruitDto.Response>> list(
      @RequestParam(required = false) String condition,
      @RequestParam(required = false) String keyword,
      Pageable pageable) {
        return ApiResponse.ok(recruitService.searchForPublic(keyword, condition, pageable).map(RecruitDto.Response::from));
    }

    @GetMapping("/{id}")
    public ApiResponse<RecruitDto.Response> detail(@PathVariable Long id) {
        return ApiResponse.ok(RecruitDto.Response.from(recruitService.getForPublic(id)));
    }
}