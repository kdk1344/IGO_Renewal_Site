package com.igo.web.domain.admin;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.time.LocalDateTime;

public class AdminAccountDto {

    // 권한(role)은 요청에서 받지 않는다. 이 API로 만드는 계정은 항상 ADMIN(하위 관리자)이다.
    public record CreateRequest(
            @NotBlank @Pattern(regexp = "^[a-zA-Z0-9_]{4,20}$", message = "아이디는 영문, 숫자, _ 로 4~20자까지 입력할 수 있습니다.")
            String adminId,
            @NotBlank @Size(max = 50) String adminName,
            @Email @Size(max = 100) String email,
            @NotBlank @Size(min = 8, max = 50, message = "비밀번호는 8~50자로 입력하세요.") String password
    ) {
    }

    public record Response(String adminId, String adminName, String adminRole, LocalDateTime regDate) {
        public static Response from(AdminUser a) {
            return new Response(a.getAdminId(), a.getAdminName(),  a.getAdminRole().name(), a.getRegDate());
        }
    }
}