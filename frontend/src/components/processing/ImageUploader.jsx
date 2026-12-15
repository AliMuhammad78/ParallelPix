import { useState, useRef, useEffect } from "react";

import {
  UploadCloud,
  Image as ImageIcon,
  X,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

const MAX_FILE_SIZE = 20 * 1024 * 1024;
const ALLOWED_EXTENSIONS = /\.(jpg|jpeg|png)$/i;

function ImageUploader({
  file,
  onFileChange,
  disabled = false,
}) {
  const inputRef = useRef(null);

  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const [preview, setPreview] = useState(null);


  // Generate image preview
  useEffect(() => {
    if (!file) {
      setPreview(null);
      return;
    }

    const url = URL.createObjectURL(file);

    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);


  // Validate selected image
  const handleFile = (selectedFile) => {
    if (!selectedFile || disabled) return;

    setError("");

    if (!ALLOWED_EXTENSIONS.test(selectedFile.name)) {
      setError("Only JPG, JPEG and PNG images are supported.");
      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setError("Image size must not exceed 20 MB.");
      return;
    }

    onFileChange(selectedFile);
  };


  // Drag and drop handlers
  const handleDragOver = (event) => {
    event.preventDefault();

    if (!disabled) {
      setDragging(true);
    }
  };

  const handleDragLeave = (event) => {
    event.preventDefault();
    setDragging(false);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setDragging(false);

    if (disabled) return;

    handleFile(event.dataTransfer.files[0]);
  };


  // Remove selected image
  const removeImage = () => {
    onFileChange(null);
    setError("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };


  return (
    <div className="card">

      {/* Header */}

      <div className="mb-5 flex items-center gap-3">

        <div className="rounded-xl bg-primary/10 p-3">
          <UploadCloud size={22} className="text-primary" />
        </div>

        <div>
          <h2 className="text-lg font-semibold">
            Upload Image
          </h2>

          <p className="mt-1 text-xs text-muted">
            Select an image to begin processing
          </p>
        </div>

      </div>


      {/* Hidden File Input */}

      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg,.png"
        disabled={disabled}
        className="hidden"
        onChange={(event) => {
          handleFile(event.target.files[0]);
          event.target.value = "";
        }}
      />


      {/* Upload Area */}

      {!file ? (

        <button
          type="button"
          disabled={disabled}
          onClick={() => inputRef.current?.click()}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`
            flex min-h-[260px] w-full flex-col
            items-center justify-center rounded-2xl
            border-2 border-dashed p-6 text-center
            transition-all duration-300
            ${
              dragging
                ? "border-primary bg-primary/10"
                : "border-border bg-background hover:border-primary/50 hover:bg-primary/5"
            }
          `}
        >

          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10">

            <UploadCloud
              size={32}
              className="text-primary"
            />

          </div>

          <p className="font-semibold text-white">
            Drag and drop your image here
          </p>

          <p className="mt-2 text-sm text-muted">
            or click to browse files
          </p>

          <span className="mt-5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-black">
            Browse Files
          </span>

          <p className="mt-4 text-xs text-muted">
            JPG, JPEG, PNG · Maximum 20 MB
          </p>

        </button>

      ) : (

        /* Image Preview */

        <div className="overflow-hidden rounded-2xl border border-border bg-background">

          <div className="relative flex min-h-[220px] items-center justify-center p-4">

            {preview && (
              <img
                src={preview}
                alt="Uploaded image preview"
                className="max-h-[320px] w-full rounded-lg object-contain"
              />
            )}

            <button
              type="button"
              aria-label="Remove image"
              disabled={disabled}
              onClick={removeImage}
              className="absolute right-3 top-3 rounded-lg bg-black/80 p-2 text-white transition-colors hover:bg-red-500"
            >
              <X size={18} />
            </button>

          </div>


          {/* File Details */}

          <div className="flex items-center gap-3 border-t border-border p-4">

            <div className="rounded-lg bg-primary/10 p-2.5">

              <ImageIcon
                size={20}
                className="text-primary"
              />

            </div>

            <div className="min-w-0 flex-1">

              <p className="truncate text-sm font-medium">
                {file.name}
              </p>

              <p className="mt-1 text-xs text-muted">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>

            </div>

            <CheckCircle2
              size={22}
              className="shrink-0 text-primary"
            />

          </div>

          <div className="border-t border-border p-4">

            <button
              type="button"
              disabled={disabled}
              onClick={() => inputRef.current?.click()}
              className="btn-secondary w-full text-sm"
            >
              <UploadCloud size={17} />
              Change Image
            </button>

          </div>

        </div>

      )}


      {/* Error Message */}

      {error && (
        <div
          role="alert"
          className="mt-4 flex items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400"
        >

          <AlertCircle size={18} className="shrink-0" />

          {error}

        </div>
      )}

    </div>
  );
}

export default ImageUploader;