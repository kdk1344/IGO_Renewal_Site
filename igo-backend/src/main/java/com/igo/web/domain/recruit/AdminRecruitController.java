package com.igo.web.domain.recruit;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.igo.web.auth.SessionKeys;
import com.igo.web.common.ApiResponse;
import com.igo.web.common.BulkDeleteRequest;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/admin/recruits")
@RequiredArgsConstructor
public class AdminRecruitController {

  private final RecruitService recruitService;

  @PostMapping
  public ApiResponse<RecruitDto.Response> create(@Valid @RequestBody RecruitDto.SaveRequest request, HttpServletRequest httpRequest) {
    return ApiResponse.ok(RecruitDto.Response.from(recruitService.create(request, currentAdminId(httpRequest))));
  }

  @PutMapping("/{id}")
  public ApiResponse<RecruitDto.Response> update(
      @PathVariable Long id, @Valid @RequestBody RecruitDto.SaveRequest request) {
    return ApiResponse.ok(RecruitDto.Response.from(recruitService.update(id, request)));
  }

  @DeleteMapping 
  public ApiResponse<Void> deleteMany(@Valid @RequestBody BulkDeleteRequest request) {
    recruitService.deleteAll(request.ids());
    return ApiResponse.ok();
  }

    private String currentAdminId(HttpServletRequest request) {
      Object adminId = request.getSession().getAttribute(SessionKeys.ADMIN_ID);
      return adminId == null ? null : adminId.toString();
  }


}
