import React, { useRef, useState } from 'react';

export interface FileDropZoneProps {
  accept: string;
  multiple?: boolean;
  maxSizeMB?: number;
  label?: string;
  helperText?: string;
  onFilesSelected: (files: File[]) => void;
  onError?: (message: string) => void;
}

export const FileDropZone: React.FC<FileDropZoneProps> = ({
  accept,
  multiple = false,
  maxSizeMB = 50,
  label = 'Drop files here or click to browse',
  helperText,
  onFilesSelected,
  onError
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const validateAndEmit = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const files = Array.from(fileList);
    const maxBytes = maxSizeMB * 1024 * 1024;

    const oversized = files.find((f) => f.size > maxBytes);
    if (oversized) {
      onError?.(`"${oversized.name}" exceeds the ${maxSizeMB} MB browser safety limit.`);
      return;
    }

    onFilesSelected(multiple ? files : [files[0]]);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => inputRef.current?.click()}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          inputRef.current?.click();
        }
      }}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        validateAndEmit(e.dataTransfer.files);
      }}
      className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 text-center transition ${
        dragging
          ? 'border-[var(--ftn-accent)] bg-[var(--ftn-accent-soft)]'
          : 'border-[var(--ftn-border)] bg-[var(--ftn-surface-alt)] hover:border-[var(--ftn-accent)]'
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        className="hidden"
        onChange={(e) => {
          validateAndEmit(e.target.files);
          e.target.value = '';
        }}
      />
      <p className="text-sm font-semibold text-[var(--ftn-text)]">{label}</p>
      {helperText && <p className="mt-1 text-xs text-[var(--ftn-muted)]">{helperText}</p>}
    </div>
  );
};
