import {
  Info,
  Maximize,
  FileImage,
  Layers,
  Grid3X3,
  HardDrive,
  Scan,
} from "lucide-react";

function ImageInfo({ imageInfo }) {

  const details = imageInfo
    ? [
        {
          icon: Maximize,
          label: "Resolution",
          value: `${imageInfo.width} × ${imageInfo.height}`,
        },
        {
          icon: HardDrive,
          label: "File Size",
          value:
            imageInfo.file_size_kb != null
              ? `${imageInfo.file_size_kb.toFixed(2)} KB`
              : "N/A",
        },
        {
          icon: Layers,
          label: "Channels",
          value: imageInfo.channels,
        },
        {
          icon: Grid3X3,
          label: "Total Pixels",
          value: imageInfo.total_pixels?.toLocaleString(),
        },
        {
          icon: Scan,
          label: "Megapixels",
          value: `${imageInfo.megapixels} MP`,
        },
        {
          icon: FileImage,
          label: "Color Mode",
          value: imageInfo.mode,
        },
      ]
    : [];

  return (
    <div className="card">

      {/* Header */}

      <div className="mb-5 flex items-center gap-3">

        <div className="rounded-xl bg-primary/10 p-3">
          <Info size={22} className="text-primary" />
        </div>

        <div>
          <h2 className="text-lg font-semibold">
            Image Information
          </h2>

          <p className="mt-1 text-xs text-muted">
            Technical details of the input image
          </p>
        </div>

      </div>


      {/* Empty State */}

      {!imageInfo ? (

        <div className="flex min-h-[180px] flex-col items-center justify-center rounded-xl border border-dashed border-border bg-background p-6 text-center">

          <FileImage
            size={36}
            className="mb-3 text-muted"
          />

          <p className="text-sm font-medium text-muted">
            No image information available
          </p>

          <p className="mt-2 text-xs text-muted">
            Upload an image to view its technical details.
          </p>

        </div>

      ) : (

        /* Image Metadata */

        <div className="grid grid-cols-2 gap-3">

          {details.map((detail) => {

            const Icon = detail.icon;

            return (
              <div
                key={detail.label}
                className="rounded-xl border border-border bg-background p-4 transition-colors hover:border-primary/30"
              >

                <div className="mb-3 flex items-center gap-2">

                  <Icon
                    size={16}
                    className="shrink-0 text-primary"
                  />

                  <span className="text-xs text-muted">
                    {detail.label}
                  </span>

                </div>

                <p className="break-words text-base font-semibold text-white">

                  {detail.value ?? "N/A"}

                </p>

              </div>
            );
          })}

        </div>

      )}

    </div>
  );
}

export default ImageInfo;