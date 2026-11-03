package com.igo.web.domain.inquiry;

import lombok.RequiredArgsConstructor;

import java.util.List;
import java.util.Set;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import com.igo.web.common.BusinessException;

@Service
@RequiredArgsConstructor
public class InquiryService {

    private final InquiryRepository inquiryRepository;
    private final InquiryMailService inquiryMailService;

    private static final int MAX_FILES = 5;
    private static final long MAX_TOTAL_BYTES = 20L * 1024 * 1024;
    private static final Set<String> ALLOWED_EXT =
        Set.of("pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx", "hwp", "hwpx", "txt", "jpg", "jpeg", "png", "gif");


    @Transactional
    public Inquiry create(InquiryDto.CreateRequest req, List<MultipartFile> files) {
        List<MultipartFile> valid = validateFiles(files);
        Inquiry inquiry = new Inquiry(
                req.name(), req.companyName(), req.email(), req.phone(),
                req.inquiryType(), req.content(), req.agree() ? "Y" : "N"
        );
        Inquiry saved = inquiryRepository.save(inquiry);
        inquiryMailService.sendNotification(saved, valid);
        return saved;
    }

    private List<MultipartFile> validateFiles(List<MultipartFile> files) {
        if (files == null) return List.of();
        List<MultipartFile> valid = files.stream().filter(f -> f != null && !f.isEmpty()).toList();
        if (valid.size() > MAX_FILES) throw new BusinessException("첨부파일은 최대 " + MAX_FILES + "개까지 첨부할 수 있습니다.");
        long total = 0;
        for (MultipartFile f : valid) {
            String name = f.getOriginalFilename();
            String ext = (name != null && name.contains(".")) ? name.substring(name.lastIndexOf('.') + 1).toLowerCase() : "";
            if (!ALLOWED_EXT.contains(ext)) throw new BusinessException("첨부할 수 없는 파일 형식입니다: " + name);
            total += f.getSize();
        }
        if (total > MAX_TOTAL_BYTES) throw new BusinessException("첨부파일 총 용량은 20MB 이하여야 합니다.");
        return valid;
    }
}
