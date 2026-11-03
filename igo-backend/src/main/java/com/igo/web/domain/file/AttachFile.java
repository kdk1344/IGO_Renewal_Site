package com.igo.web.domain.file;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "ATTACH_FILE")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class AttachFile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "FILE_ID")
    private Long fileId;

    @Column(name = "REF_TYPE", nullable = false, length = 20)
    private String refType; // BOARD, PERFORMANCE, INQUIRY ...

    @Column(name = "REF_ID", nullable = false)
    private Long refId;

    @Column(name = "FILE_TYPE", nullable = false, length = 20)
    private String fileType; // THUMBNAIL, ATTACH

    @Column(name = "ORIGINAL_NAME", nullable = false)
    private String originalName;

    @Column(name = "SAVED_NAME", nullable = false)
    private String savedName;

    @Column(name = "FILE_PATH", nullable = false)
    private String filePath;

    @Column(name = "FILE_SIZE", nullable = false)
    private long fileSize;

    @Column(name = "FILE_EXT", length = 20)
    private String fileExt;

    @Column(name = "DOWNLOAD_COUNT", nullable = false)
    private long downloadCount = 0;

    @Column(name = "REG_DATE", nullable = false, updatable = false)
    private LocalDateTime regDate;

    @PrePersist
    void prePersist() {
        this.regDate = LocalDateTime.now();
    }

    public AttachFile(String refType, Long refId, String fileType, String originalName,
                       String savedName, String filePath, long fileSize, String fileExt) {
        this.refType = refType;
        this.refId = refId;
        this.fileType = fileType;
        this.originalName = originalName;
        this.savedName = savedName;
        this.filePath = filePath;
        this.fileSize = fileSize;
        this.fileExt = fileExt;
    }

    public void increaseDownloadCount() {
        this.downloadCount++;
    }
}