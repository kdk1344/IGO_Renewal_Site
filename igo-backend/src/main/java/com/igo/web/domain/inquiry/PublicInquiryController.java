package com.igo.web.domain.inquiry;

import java.util.List;

import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.igo.web.common.ApiResponse;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/inquiries")
@RequiredArgsConstructor
public class PublicInquiryController {

    private final InquiryService inquiryService;

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ApiResponse<InquiryDto.Response> create(
           @Valid @RequestPart("inquiry") InquiryDto.CreateRequest request,      
           @RequestPart(value = "files", required = false) List<MultipartFile> files) {
        return ApiResponse.ok(InquiryDto.Response.from(inquiryService.create(request, files)));
    }
}
