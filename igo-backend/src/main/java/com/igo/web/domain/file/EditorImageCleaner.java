package com.igo.web.domain.file;

import java.time.LocalDateTime;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import com.igo.web.domain.board.BoardRepository;
import com.igo.web.domain.faq.FaqRepository;
import com.igo.web.domain.recruit.RecruitRepository;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Component 
@RequiredArgsConstructor 
public class EditorImageCleaner {
    // private final AttachFileRepository attachFileRepository;
    // private final AttachFileService attachFileService;
    // private final RecruitRepository recruitRepository;
    // private final BoardRepository boardRepository;
    // private final FaqRepository faqRepository;

    // @Scheduled (cron = "0 30 3 * * *")   // 매일 새벽 3시 30분
    // @Transactional 
    // public void clean() {
    //     LocalDateTime limit = LocalDateTime.now().minusDays(1);   // 작성 중인 글의 이미지는 하루 동안 보존
    //     for (AttachFile f : attachFileRepository.findByRefTypeAndRegDateBefore("EDITOR", limit)) {
    //         String url = "/api/files/" + f.getFileId() + "/view";
    //         boolean used = recruitRepository.existsByContentContaining(url)
    //                 || boardRepository.existsByContentContaining(url)
    //                 || faqRepository.existsByAnswerContaining(url);
    //         if (!used) attachFileService.delete(f.getFileId());
    //     }
    // }
}