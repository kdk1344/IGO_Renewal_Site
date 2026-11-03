package com.igo.web.domain.inquiry;

import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;

public class InquiryDto {

    public record CreateRequest(
            @NotBlank(message = "이름을 입력해주세요.") String name,
            String companyName,
            @NotBlank @Email(message = "이메일 형식이 올바르지 않습니다.") String email,
            @NotBlank(message = "연락처를 입력해주세요.") String phone,
            @NotNull(message = "문의 유형을 입력해주세요.") String inquiryType,
            @NotBlank(message = "문의 내용을 입력해주세요.") String content,
            @AssertTrue(message = "개인정보 수집 및 이용에 동의해주세요.") boolean agree
    ) {
    }

    public record Response(
            Long inquiryId, String name, String companyName, String email, String phone,
            String inquiryType, String content, LocalDateTime regDate
    ) {
        public static Response from(Inquiry i) {
            return new Response(i.getInquiryId(), i.getName(), i.getCompanyName(), i.getEmail(), i.getPhone(),
                    i.getInquiryType(), i.getContent(),  i.getRegDate());
        }
    }
}
