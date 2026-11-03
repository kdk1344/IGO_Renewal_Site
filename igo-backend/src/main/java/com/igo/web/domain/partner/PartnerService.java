package com.igo.web.domain.partner;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import com.igo.web.common.BusinessException;
import com.igo.web.domain.file.AttachFile;
import com.igo.web.domain.file.AttachFileRepository;
import com.igo.web.domain.file.AttachFileService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class PartnerService {

    private static final String REF_TYPE = "PARTNER";

    private final PartnerRepository partnerRepository;

    private final AttachFileRepository attachFileRepository;

    private final AttachFileService attachFileService;

    public Page<Partner> searchForAdmin(PartnerCategory category, String keyword, Pageable pageable) {
        return partnerRepository.searchForAdmin(category, blankToNull(keyword), pageable);
    }

    public List<Partner> searchForPublic(PartnerCategory category) {
        return partnerRepository.searchForPublic(category);
    }

    

    @Transactional 
    public Partner create(PartnerDto.SaveRequest req, List<MultipartFile> files){
        if ("Y".equals(req.importantYn())
            && partnerRepository.countByImportantYn("Y") > 20) {
            throw new BusinessException("중요 협력사는 최대 " + 20 + "개까지 등록할 수 있습니다.");
        }
        Partner parter = partnerRepository.save(new Partner(req.partnerName(), req.category(), req.importantYn(), null));
        applyLogo(parter, saveFiles(parter.getPartnerId(), files));
        return parter;
    }

    @Transactional 
    public Partner update(Long id, PartnerDto.SaveRequest req, List<MultipartFile> files, List<Long> deleteFileIds){
        Partner parter = partnerRepository.findById(id)
                .orElseThrow(() -> BusinessException.notFound("협력사를 찾을 수 없습니다."));
        if ("Y".equals(req.importantYn())
            && partnerRepository.countByImportantYn("Y") > 20) {
            throw new BusinessException("중요 협력사는 최대 " + 20 + "개까지 등록할 수 있습니다.");
        }
        parter.update(req.partnerName(), req.category(), req.importantYn(), null);
        removeFiles(id, deleteFileIds);
        applyLogo(parter, saveFiles(parter.getPartnerId(), files));
        return parter;
    }

    private List<AttachFile> saveFiles(Long partnerId, List<MultipartFile> files) {
        List<AttachFile> saved = new ArrayList<>();
        if (files == null) return saved;
        for (MultipartFile f : files) {
            if (f != null && !f.isEmpty()) saved.add(attachFileService.upload(f, REF_TYPE, partnerId, "THUMBNAIL"));
        }
        return saved;
    }

    private void removeFiles(Long partnerId, List<Long> fileIds) {
        if (fileIds == null || fileIds.isEmpty()) return;
        Set<Long> owned = attachFileRepository.findByRefTypeAndRefId(REF_TYPE, partnerId).stream()
                .map(AttachFile::getFileId).collect(Collectors.toSet());
        for (Long id : fileIds) {
            if (!owned.contains(id)) throw new BusinessException("이 게시글의 첨부파일이 아닙니다.");
            attachFileService.delete(id);
        }
    }

    private void applyLogo(Partner p, List<AttachFile> saved) {
        if (saved.isEmpty()) return;
        String logoPath = "/uploads/" + saved.get(saved.size() - 1).getFilePath();   
        p.update(p.getPartnerName(), p.getCategory(), p.getImportantYn(), logoPath);
    }

    @Transactional 
    public void deleteAll(List<Long> ids) {
        partnerRepository.deleteAllByIdInBatch(ids);
    }

    private String blankToNull(String v) {
        return (v == null || v.isBlank()) ? null : v;
    }
}
