package com.igo.web.domain.file;

import com.igo.web.common.BusinessException;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.UUID;

/**
 * 회사 소개 사이트 규모라 S3 등 외부 스토리지 없이 로컬(또는 마운트된 볼륨) 디스크에 저장한다.
 * TODO: 운영 서버가 다중 인스턴스로 스케일아웃되면 공유 스토리지(NFS/S3)로 교체 검토
 */
@Service
@RequiredArgsConstructor 
public class AttachFileService {

    private final AttachFileRepository attachFileRepository;

    @Value("${file.upload-dir}")
    private String uploadDir;

    @Transactional
    public AttachFile upload(MultipartFile file, String refType, Long refId, String fileType) {
        if (file == null || file.isEmpty()) {
            throw new BusinessException("업로드할 파일이 없습니다.");
        }
        
        String originalName = file.getOriginalFilename();
        String ext = extractExt(originalName);
        String savedName = UUID.randomUUID() + (ext.isEmpty() ? "" : "." + ext);
        String datePath = LocalDate.now().format(DateTimeFormatter.ofPattern("yyyy/MM/dd"));
        Path targetDir = Paths.get(uploadDir, datePath);

        try {
            Files.createDirectories(targetDir);
            Path targetPath = targetDir.resolve(savedName);
            Files.copy(file.getInputStream(), targetPath, StandardCopyOption.REPLACE_EXISTING);

            AttachFile attachFile = new AttachFile(
                    refType, refId, fileType, originalName, savedName,
                    datePath + "/" + savedName, file.getSize(), ext
            );
            return attachFileRepository.save(attachFile);
        } catch (IOException e) {
            throw new BusinessException("파일 저장 중 오류가 발생했습니다: " + e.getMessage());
        }
    }

    public InputStream download(Long fileId) {
        AttachFile attachFile = attachFileRepository.findById(fileId)
                .orElseThrow(() -> BusinessException.notFound("파일을 찾을 수 없습니다."));
        attachFile.increaseDownloadCount();
        try {
            return Files.newInputStream(Paths.get(uploadDir, attachFile.getFilePath()));
        } catch (IOException e) {
            throw new BusinessException("파일을 읽을 수 없습니다: " + e.getMessage());
        }
    }

    @Transactional
    public void delete(Long fileId) {
        AttachFile attachFile = attachFileRepository.findById(fileId)
                .orElseThrow(() -> BusinessException.notFound("파일을 찾을 수 없습니다."));
        try {
            Files.deleteIfExists(Paths.get(uploadDir, attachFile.getFilePath()));
        } catch (IOException ignored) {
            // 물리 파일 삭제 실패해도 메타데이터는 지운다 (운영 로그로만 남기면 충분)
        }
        attachFileRepository.delete(attachFile);
    }

    public AttachFile getMeta(Long fileId) {
        return attachFileRepository.findById(fileId)
                .orElseThrow(() -> BusinessException.notFound("파일을 찾을 수 없습니다."));
    }

    private String extractExt(String filename) {
        if (filename == null || !filename.contains(".")) return "";
        return filename.substring(filename.lastIndexOf('.') + 1).toLowerCase();
    }
}
