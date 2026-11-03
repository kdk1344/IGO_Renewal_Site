package com.igo.web.domain.board;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface BoardRepository extends JpaRepository<Board, Long> {

    @Query("select b from Board b where b.boardCode = :boardCode " +
        // "and (:keyword is null or " +
        // "     (:condition = 'TITLE' and b.title like %:keyword%) or " +
        // "     (:condition = 'CONTENT' and b.content like %:keyword%) or " +
        // "     (:condition = 'ALL' and (b.title like %:keyword% or b.content like %:keyword%))" +
        "and (cast(:keyword as string) is null or " +
        "     (:condition = 'TITLE' and lower(b.title) like lower(concat('%', cast(:keyword as string), '%'))) or " +
        "     (:condition = 'CONTENT' and lower(b.content) like lower(concat('%', cast(:keyword as string), '%'))) or " +
        "     (:condition = 'ALL' and (lower(b.title) like lower(concat('%', cast(:keyword as string), '%')) or lower(b.content) like lower(concat('%', cast(:keyword as string), '%'))))" +
        ") " +
        "order by b.importantYn desc, b.boardId desc")
    Page<Board> searchForAdmin(@Param("boardCode") BoardCode boardCode, 
                                @Param("keyword") String keyword, 
                                @Param("condition") String condition,
                                Pageable pageable);

    @Query("select b from Board b where b.boardCode = :boardCode and b.displayYn = 'Y' " +
        // "and (:keyword is null or " +
        // "     (:condition = 'TITLE' and b.title like %:keyword%) or " +
        // "     (:condition = 'CONTENT' and b.content like %:keyword%) or " +
        // "     (:condition = 'ALL' and (b.title like %:keyword% or b.content like %:keyword%))" +
            "and (cast(:keyword as string) is null or " +
        "     (:condition = 'TITLE' and lower(b.title) like lower(concat('%', cast(:keyword as string), '%'))) or " +
        "     (:condition = 'CONTENT' and lower(b.content) like lower(concat('%', cast(:keyword as string), '%'))) or " +
        "     (:condition = 'ALL' and (lower(b.title) like lower(concat('%', cast(:keyword as string), '%')) or lower(b.content) like lower(concat('%', cast(:keyword as string), '%'))))" +
        ") " +
        "order by b.importantYn desc, b.boardId desc")
    Page<Board> searchForPublic(@Param("boardCode") BoardCode boardCode, 
                                @Param("keyword") String keyword, 
                                @Param("condition") String condition,
                                Pageable pageable);

    // 홈 화면 "뉴스룸 최신글" 카드용 - 지정한 게시판코드들(보통 공지+보도자료) 통합 최신 N건
    @Query("select b from Board b where b.displayYn = 'Y' order by b.regDate desc")
    List<Board> findLatestNews(Pageable pageable);
}
