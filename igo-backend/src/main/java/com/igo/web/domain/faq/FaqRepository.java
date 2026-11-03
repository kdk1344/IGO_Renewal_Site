package com.igo.web.domain.faq;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface FaqRepository extends JpaRepository<Faq, Long> {

    @Query("select f from Faq f where "+
        //"(:keyword is null or f.question like %:keyword%) " + 
        "(cast(:keyword as string) is null or lower(f.question) like lower(concat('%', cast(:keyword as string), '%'))) " +
        "and (:category is null or f.category = :category) " +
        "order by f.faqId desc")
    Page<Faq> searchForAdmin(@Param("category") String category, @Param("keyword") String keyword, Pageable pageable);

    @Query("select f from Faq f where f.displayYn = 'Y' "+
        //"and (:keyword is null or f.question like %:keyword%) " + 
        "and (cast(:keyword as string) is null or lower(f.question) like lower(concat('%', cast(:keyword as string), '%'))) " +
        "and (:category is null or f.category = :category) " +
        "order by f.faqId desc")
    Page<Faq> searchForPublic(@Param("category") String category, @Param("keyword") String keyword, Pageable pageable);
}