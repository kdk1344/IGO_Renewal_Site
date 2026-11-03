package com.igo.web.domain.file;



public record AttachFileResponse(Long fileId, String originalName, long fileSize, long downloadCount) {
    public static AttachFileResponse from(AttachFile f) {
        return new AttachFileResponse(f.getFileId(), f.getOriginalName(), f.getFileSize(), f.getDownloadCount());
    }
}
