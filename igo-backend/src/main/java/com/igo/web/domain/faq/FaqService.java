package com.igo.web.domain.faq;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.igo.web.common.BusinessException;

import lombok.RequiredArgsConstructor;

@Service 
@RequiredArgsConstructor 
public class FaqService {

  private final FaqRepository faqRepository;

    public Page<Faq> searchForAdmin(String category, String keyword, Pageable pageable) {
        return faqRepository.searchForAdmin(category, blankToNull(keyword), pageable);
    }

    public Page<Faq> searchForPublic(String category, String keyword, Pageable pageable) {
        return faqRepository.searchForPublic(category,  blankToNull(keyword),pageable);
    }

    public Faq get(Long id) {
        return faqRepository.findById(id)
                .orElseThrow(() -> BusinessException.notFound("FAQ를 찾을 수 없습니다."));
    }

    @Transactional 
    public Faq create(FaqDto.SaveRequest req, String adminId){
        return faqRepository.save(Faq.create(req.category(), req.question(), req.answer(), req.displayYn(), adminId));
    }

    @Transactional 
    public Faq update(Long id, FaqDto.SaveRequest req, String adminId){
        Faq f = get(id);
        f.update(req.category(), req.question(), req.answer(), req.displayYn(), adminId);
        return f;
    }

    @Transactional 
    public void deleteAll(List<Long> ids) {
        faqRepository.deleteAllByIdInBatch(ids);
    }

    private String blankToNull(String v) {
        return (v == null || v.isBlank()) ? null : v;
    }
  
}
