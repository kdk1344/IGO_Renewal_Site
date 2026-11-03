package com.igo.web.domain.file;

import java.util.Map;
import java.util.Set;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.igo.web.common.ApiResponse;
import com.igo.web.common.BusinessException;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/admin/files")
@RequiredArgsConstructor
public class AdminFileController {

    private final AttachFileService fileService;

    private static final Set<String> IMAGE_EXT = Set.of("jpg", "jpeg", "png", "gif", "webp");

    @Value ("${file.upload-dir}")
    private String uploadDir;
    
    @PostMapping(value = "/editor-image", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ApiResponse<Map<String, String>> uploadEditorImage(@RequestPart("file") MultipartFile file) {
        String name = file.getOriginalFilename();
        String ext = (name != null && name.contains(".")) ? name.substring(name.lastIndexOf('.') + 1).toLowerCase() : "";
        String type = file.getContentType();
        if (!IMAGE_EXT.contains(ext) || type == null || !type.startsWith("image/")) {
            throw new BusinessException("이미지 파일(jpg, png, gif, webp)만 올릴 수 있습니다.");
        }
        // 새 글은 아직 글 번호가 없으므로 refId는 0으로 둔다
        AttachFile saved = fileService.upload(file, "EDITOR", 0L, "EDITOR");
        
        String relativePath = "/uploads/" + saved.getFilePath();
        relativePath = relativePath.replace("\\", "/");

        return ApiResponse.ok(Map.of("url", relativePath));
    }
}
