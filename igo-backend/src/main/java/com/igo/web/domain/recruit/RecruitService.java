package com.igo.web.domain.recruit;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.igo.web.common.BusinessException;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class RecruitService {

    private final RecruitRepository recruitRepository;

    public Page<Recruit> searchForPublic(String keyword, String condition, Pageable pageable) {
        LocalDate today = LocalDate.now();
        LocalDate threeDaysLater = today.plusDays(3);
        return recruitRepository.searchForPublic(blankToNull(keyword), condition, today, threeDaysLater, pageable);
    }

    @Transactional
    public Recruit getForPublic(Long id) {
        return recruitRepository.findById(id)
                .orElseThrow(() -> BusinessException.notFound("채용공고를 찾을 수 없습니다."));
    }
    
    @Transactional 
    public Recruit create(RecruitDto.SaveRequest req, String adminId){
        return recruitRepository.save(Recruit.create(
                req.title(), req.department(), req.careerType(), req.endDate(),
                req.content(), req.applyUrl(), adminId));
    }

    @Transactional 
    public Recruit update(Long id, RecruitDto.SaveRequest req){
        Recruit r = getForPublic(id);
        r.update(req.title(), req.department(), req.careerType(), req.endDate(), req.content(), req.applyUrl());
        return r;
    }

    @Transactional 
    public void deleteAll(List<Long> ids) {
        recruitRepository.deleteAllByIdInBatch(ids);
    }

    private String blankToNull(String v) {
        return (v == null || v.isBlank()) ? null : v;
    }
}
