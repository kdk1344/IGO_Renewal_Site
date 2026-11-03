package com.igo.web.domain.partner;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface PartnerRepository extends JpaRepository<Partner, Long> {

    //@Query("select p from Partner p where (:keyword is null or p.partnerName like %:keyword%) " +
    @Query("select p from Partner p where (cast(:keyword as string) is null or lower(p.partnerName) like lower(concat('%', cast(:keyword as string), '%'))) " +
                "and (:category is null or p.category = :category) " +
            "order by p.importantYn desc, p.partnerId desc")
    Page<Partner> searchForAdmin(@Param("category") PartnerCategory category, @Param("keyword") String keyword, Pageable pageable);

    @Query("select p from Partner p where (:category is null or p.category = :category) " +
            "order by p.importantYn desc, p.partnerId desc")
    java.util.List<Partner> searchForPublic(@Param("category") PartnerCategory category);

    long countByImportantYn(String importantYn);
}
