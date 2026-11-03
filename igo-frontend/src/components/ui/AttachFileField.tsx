import { ChangeEvent, InputHTMLAttributes } from "react";

// 서버에서 내려오는 첨부파일 인터페이스
export interface ServerAttachFile {
  fileId: number;
  originalName: string;
  fileSize: number;
}

interface AttachFileFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  label?: string;
  existingFiles?: ServerAttachFile[];              // 서버에서 불러온 기존 파일들
  onRemoveExistingFile?: (fileId: number) => void;  // 기존 파일 삭제 핸들러
  newFiles: File[];                                 // 새로 업로드 선택한 파일들
  onNewFilesChange: (files: File[]) => void;       // 새 파일 변경 핸들러
  required?: boolean;
}

// 파일 용량(Bytes) 단위를 읽기 좋은 문자열로 변환하는 유틸리티
function formatBytes(bytes: number) {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
}

export function AttachFileField({
  label = "",
  existingFiles = [],
  onRemoveExistingFile,
  newFiles,
  onNewFilesChange,
  required,
  className = "",
  ...rest
}: AttachFileFieldProps) {
  const totalCount = existingFiles.length + newFiles.length;

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const selectedList = Array.from(e.target.files);
    onNewFilesChange([...newFiles, ...selectedList]);
    e.target.value = "";
  };

  const handleRemoveNewFile = (indexToRemove: number) => {
    onNewFilesChange(newFiles.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div>
      {label && (
        <label className="block font-semibold text-slate-700 mb-1 text-xs">
          {label} 
          {label === "첨부파일" && ` (${totalCount}개)`}{" "}
          {required && <span className="text-danger-600">*</span>}
        </label>
      )}

      {/* 파일 업로드 Input */}
      <input
        type="file"
        multiple
        onChange={handleFileChange}
        className={`w-full text-xs text-slate-500 bg-slate-50 border border-slate-300 rounded-lg p-2 file:mr-3 file:py-1 file:px-2.5 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-slate-200 file:text-slate-700 hover:file:bg-slate-300 cursor-pointer transition ${className}`}
        {...rest}
      />

      {/* 파일 목록 (기존 + 신규) */}
      {totalCount > 0 && (
        <ul className="mt-2 space-y-1.5">
          {/* 1. 서버에 기존 저장되어 있던 파일 목록 */}
          {existingFiles.map((file) => (
            <li
              key={`existing-${file.fileId}`}
              className="flex items-center justify-between text-xs bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200"
            >
              <div className="flex items-center gap-1.5 truncate max-w-[85%]">
                <span className="truncate text-slate-700 font-medium">{file.originalName}</span>
                <span className="text-[10px] text-slate-400 shrink-0">
                  ({formatBytes(file.fileSize)})
                </span>
              </div>
              {onRemoveExistingFile && (
                <button
                  type="button"
                  onClick={() => onRemoveExistingFile(file.fileId)}
                  className="text-danger-600 hover:text-danger-800 font-bold ml-2 focus:outline-none transition"
                >
                  ✕
                </button>
              )}
            </li>
          ))}

          {/* 2. 사용자가 새로 업로드 추가한 파일 목록 */}
          {newFiles.map((file, index) => (
            <li
              key={`new-${file.name}-${index}`}
              className="flex items-center justify-between text-xs bg-blue-50/60 px-3 py-1.5 rounded-lg border border-blue-100"
            >
              <div className="flex items-center gap-1.5 truncate max-w-[85%]">
                <span className="truncate text-slate-700 font-medium">{file.name}</span>
                <span className="text-[10px] text-blue-500 shrink-0">
                  ({formatBytes(file.size)}) [새 파일]
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleRemoveNewFile(index)}
                className="text-danger-600 hover:text-danger-800 font-bold ml-2 focus:outline-none transition"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}