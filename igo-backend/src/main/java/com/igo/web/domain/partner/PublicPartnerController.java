package com.igo.web.domain.partner;

import com.igo.web.common.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/partners")
@RequiredArgsConstructor
public class PublicPartnerController {

    private final PartnerService partnerService;

    @GetMapping
    public ApiResponse<List<PartnerDto.Response>> list(@RequestParam(required = false) PartnerCategory category) {
        return ApiResponse.ok(partnerService.searchForPublic(category).stream().map(PartnerDto.Response::from).toList());
    }
}
