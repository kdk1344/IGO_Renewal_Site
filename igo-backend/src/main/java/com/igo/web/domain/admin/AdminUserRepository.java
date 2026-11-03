package com.igo.web.domain.admin;

import org.springframework.data.jpa.repository.JpaRepository;

public interface AdminUserRepository extends JpaRepository<AdminUser, String> {
    boolean existsByAdminRole(AdminRole adminRole);
}
