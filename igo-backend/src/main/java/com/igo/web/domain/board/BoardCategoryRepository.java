package com.igo.web.domain.board;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BoardCategoryRepository extends JpaRepository<BoardCategory, Long> {
    List<BoardCategory> findByBoardCodeOrderByCategoryNameAsc(BoardCode boardCode);
}
