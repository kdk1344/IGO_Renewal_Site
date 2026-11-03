package com.igo.web.domain.history;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface HistoryRepository extends JpaRepository<History, Long> {

    // @Query("select h from History h where (:keyword is null or h.content like %:keyword%) " +
    //         "order by h.histYear desc, h.histMonth desc")
    @Query("select h from History h where (cast(:keyword as string) is null or lower(h.content) like lower(concat('%', cast(:keyword as string), '%'))) " +
            "order by h.histYear desc, h.histMonth desc nulls last")
    Page<History> search(@Param("keyword") String keyword, Pageable pageable);

    // java.util.List<History> findAllByOrderByHistYearDescHistMonthDesc();
    @Query("select h from History h order by h.histYear desc, h.histMonth desc nulls last")
    java.util.List<History> findAllOrdered();

}
