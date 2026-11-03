package com.igo.web.domain.history;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.igo.web.common.BusinessException;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class HistoryService {

    private final HistoryRepository historyRepository;

    public Page<History> search(String keyword, Pageable pageable) {
        return historyRepository.search(blankToNull(keyword), pageable);
    }

    public List<History> listAll() {
        //return historyRepository.findAllByOrderByHistYearDescHistMonthDesc();
        return historyRepository.findAllOrdered();
    }

    @Transactional 
    public History create(HistoryDto.SaveRequest req){
        return historyRepository.save(new History(req.histYear(), req.histMonth(), req.content()));
    }

    @Transactional 
    public History update(Long id, HistoryDto.SaveRequest req){
        History h = historyRepository.findById(id)
                .orElseThrow(() -> BusinessException.notFound("협력사를 찾을 수 없습니다."));
        h.update(req.histYear(), req.histMonth(), req.content());
        return h;
    }

    @Transactional 
    public void deleteAll(List<Long> ids) {
        historyRepository.deleteAllByIdInBatch(ids);
    }

    private String blankToNull(String v) {
        return (v == null || v.isBlank()) ? null : v;
    }
}
