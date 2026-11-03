package com.igo.web.domain.partner;

import java.util.List;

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
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.igo.web.common.ApiResponse;
import com.igo.web.common.BulkDeleteRequest;
import com.igo.web.domain.file.AttachFile;
import com.igo.web.domain.file.AttachFileRepository;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/admin/partners")
@RequiredArgsConstructor
public class AdminPartnerController {

  private final PartnerService partnerService;

  private final AttachFileRepository attachFileRepository;

  @GetMapping
  public ApiResponse<Page<PartnerDto.Response>> list(
          @RequestParam(required = false) PartnerCategory category,
          @RequestParam(required = false) String keyword,
          Pageable pageable
  ) {
      return ApiResponse.ok(partnerService.searchForAdmin(category, keyword, pageable).map(PartnerDto.Response::from));
  }

  @PostMapping
  public ApiResponse<PartnerDto.Response> create(
    @Valid @RequestPart("history")  PartnerDto.SaveRequest request, 
    @RequestPart(value = "files", required = false) List<MultipartFile> files) {
        Partner partner = partnerService.create(request, files);
        List<AttachFile> saved = attachFileRepository.findByRefTypeAndRefId("BOARD", partner.getPartnerId());
        return ApiResponse.ok(PartnerDto.Response.from(partner, saved));
  }

  @PutMapping("/{id}")
  public ApiResponse<PartnerDto.Response> update(
      @PathVariable Long id,
      @Valid @RequestPart("history") PartnerDto.SaveRequest request, 
      @RequestPart(value = "files", required = false) List<MultipartFile> files,
      @RequestParam(value = "deleteFileIds", required = false) List<Long> deleteFileIds
    ) {
        Partner partner = partnerService.update(id, request, files, deleteFileIds);
        List<AttachFile> saved = attachFileRepository.findByRefTypeAndRefId("BOARD", partner.getPartnerId());
        return ApiResponse.ok(PartnerDto.Response.from(partner,saved));
  }

  @DeleteMapping 
  public ApiResponse<Void> deleteMany(@Valid @RequestBody BulkDeleteRequest request) {
    partnerService.deleteAll(request.ids());
    return ApiResponse.ok();
  }


}
