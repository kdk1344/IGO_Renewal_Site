package com.igo.web.domain.inquiry;

import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j 
@Service 
@RequiredArgsConstructor 
public class InquiryMailService {

  private final JavaMailSender mailSender;

  @Value ("${app.mail.inquiry-receiver}")
  private String receiver; // 담당자(또는 공용) 메일 주소

  public void sendNotification(Inquiry inquiry, List<MultipartFile> files) {
    try {
          MimeMessage message = mailSender.createMimeMessage();
          MimeMessageHelper helper = new MimeMessageHelper(message, true,"UTF-8");

          helper.setTo(receiver);
          helper.setReplyTo(inquiry.getEmail()); // 핵심: 답장 누르면 고객에게 바로 감
          helper.setSubject("[아이지오 홈페이지 문의] " + inquiry.getInquiryType() + " - " + inquiry.getName());
          helper.setText(buildBody(inquiry), false);

          // 첨부파일 처리
          if (files != null && !files.isEmpty()) {
              for (MultipartFile file : files) {
                  if (!file.isEmpty() && file.getOriginalFilename() != null) {
                      // helper.addAttachment(파일명, InputStreamSource)
                      helper.addAttachment(file.getOriginalFilename(), file);
                  }
              }
          }

          mailSender.send(message);

    } catch (MessagingException e) {
      log.error("문의 알림 메일 발송 실패 (inquiryId={})", inquiry.getInquiryId(), e);
    }
  }

  private String buildBody(Inquiry i) {
        return """
                홈페이지를 통해 새로운 문의가 접수되었습니다.

                [이름] %s
                [회사명] %s
                [이메일] %s
                [연락처] %s
                [문의유형] %s

                [문의 내용]
                %s

                ※ 이 메일에 바로 답장하시면 고객(%s)에게 전달됩니다.
                """.formatted(
                i.getName(), i.getCompanyName() != null ? i.getCompanyName() : "-",
                i.getEmail(), i.getPhone(), i.getInquiryType(), i.getContent(), i.getEmail()
        );
    }
  
}
