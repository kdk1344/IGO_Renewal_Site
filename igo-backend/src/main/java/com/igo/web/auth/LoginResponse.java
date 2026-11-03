package com.igo.web.auth;

import com.igo.web.domain.admin.AdminRole;

public record LoginResponse(String adminId, String adminName, AdminRole role) {
}

