"use client";

import { useEffect, useRef, useState } from "react";
import { FileInput, Label } from "flowbite-react";
import type { Config } from "@imgly/background-removal";
import { handleFileDrop } from "@/app/src/components/fileDrop";

const accept = "image/*";

export default function RemoveBackgroundPage() {
  const [file, setFile] = useState<File | null>(null);
  const [sourceUrl, setSourceUrl] = useState<string | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState("");
  const sourceUrlRef = useRef<string | null>(null);
  const resultUrlRef = useRef<string | null>(null);

  useEffect(
    () => () => {
      if (sourceUrlRef.current) URL.revokeObjectURL(sourceUrlRef.current);
      if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
    },
    [],
  );

  const clearResult = () => {
    if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
    resultUrlRef.current = null;
    setResultUrl(null);
  };

  const clearSource = () => {
    if (sourceUrlRef.current) URL.revokeObjectURL(sourceUrlRef.current);
    sourceUrlRef.current = null;
    setSourceUrl(null);
    setFile(null);
    clearResult();
    setError("");
    setProgress("");
  };

  const selectFile = (nextFile: File | undefined) => {
    if (!nextFile) return;
    if (sourceUrlRef.current) URL.revokeObjectURL(sourceUrlRef.current);
    const nextSourceUrl = URL.createObjectURL(nextFile);
    sourceUrlRef.current = nextSourceUrl;
    setSourceUrl(nextSourceUrl);
    setFile(nextFile);
    clearResult();
    setError("");
    setProgress("");
  };

  const removeBackground = async () => {
    if (!file) return;

    setProcessing(true);
    setError("");
    setProgress("Loading the background-removal model...");

    try {
      const { removeBackground } = await import("@imgly/background-removal");
      const config: Config = {
        model: "isnet_quint8",
        device: "cpu",
        output: { format: "image/png" },
        progress: (key, current, total) => {
          const percentage =
            total > 0 ? ` ${Math.round((current / total) * 100)}%` : "";
          setProgress(`${key}${percentage}`);
        },
      };
      const result = await removeBackground(file, config);
      clearResult();
      const nextResultUrl = URL.createObjectURL(result);
      resultUrlRef.current = nextResultUrl;
      setResultUrl(nextResultUrl);
      setProgress("Background removed.");
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "Background removal failed. Please try another image.",
      );
    } finally {
      setProcessing(false);
    }
  };

  const downloadName = file
    ? `${file.name.replace(/\.[^.]+$/, "")}-no-background.png`
    : "image-no-background.png";

  return (
    <main className="min-h-screen bg-zinc-50 px-4 py-10 dark:bg-zinc-950 sm:px-6">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <header className="text-center">
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 sm:text-4xl">
            Remove image background
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-300">
            Remove the background and download your image as a transparent PNG.
            Processing happens in your browser; your image is not uploaded.
          </p>
        </header>

        {!file ? (
          <Label
            htmlFor="background-removal-file"
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) =>
              handleFileDrop(event, accept, (files) => selectFile(files[0]))
            }
            className="flex min-h-64 w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-zinc-300 bg-white p-8 text-center transition-colors hover:border-blue-400 hover:bg-blue-50 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800"
          >
            <span className="text-lg font-semibold text-zinc-800 dark:text-zinc-100">
              Click to choose or drag and drop an image
            </span>
            <span className="mt-2 text-sm text-zinc-500">
              PNG, JPEG, WebP, and other browser-supported image formats
            </span>
            <FileInput
              id="background-removal-file"
              accept={accept}
              className="hidden"
              onChange={(event) => selectFile(event.target.files?.[0])}
            />
          </Label>
        ) : (
          <section className="space-y-5 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p
                className="max-w-full truncate text-sm font-medium text-zinc-700 dark:text-zinc-200"
                title={file.name}
              >
                {file.name}
              </p>
              <button
                type="button"
                onClick={clearSource}
                disabled={processing}
                className="rounded-lg border border-zinc-300 px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                Choose another image
              </button>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <Preview title="Original image" src={sourceUrl} alt={file.name} />
              {resultUrl ? (
                <Preview
                  title="Transparent result"
                  src={resultUrl}
                  alt="Image with its background removed"
                  transparent
                />
              ) : (
                <div className="flex min-h-56 items-center justify-center rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-6 text-center text-sm text-zinc-500 dark:border-zinc-700 dark:bg-zinc-950">
                  Your transparent result will appear here.
                </div>
              )}
            </div>

            {progress && (
              <p className="text-sm text-zinc-600 dark:text-zinc-300" role="status">
                {progress}
              </p>
            )}
            {error && (
              <p className="text-sm text-red-600" role="alert">
                {error}
              </p>
            )}

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={removeBackground}
                disabled={processing}
                className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800 disabled:cursor-wait disabled:opacity-60"
              >
                {processing ? "Removing background..." : "Remove background"}
              </button>
              {resultUrl && (
                <a
                  href={resultUrl}
                  download={downloadName}
                  className="rounded-lg border border-zinc-300 px-5 py-3 font-semibold text-zinc-800 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800"
                >
                  Download transparent PNG
                </a>
              )}
            </div>
          </section>
        )}

        <p className="text-center text-xs leading-5 text-zinc-500">
          The first run downloads the AI model to your browser. The image itself
          stays on your device.
        </p>
      </div>
    </main>
  );
}

function Preview({
  title,
  src,
  alt,
  transparent = false,
}: {
  title: string;
  src: string | null;
  alt: string;
  transparent?: boolean;
}) {
  return (
    <div>
      <h2 className="mb-2 text-sm font-semibold text-zinc-700 dark:text-zinc-200">
        {title}
      </h2>
      <div
        className="flex min-h-56 items-center justify-center overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100 p-2 dark:border-zinc-700 dark:bg-zinc-800"
        style={
          transparent
            ? {
                backgroundImage:
                  "linear-gradient(45deg, #d4d4d8 25%, transparent 25%), linear-gradient(-45deg, #d4d4d8 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #d4d4d8 75%), linear-gradient(-45deg, transparent 75%, #d4d4d8 75%)",
                backgroundPosition: "0 0, 0 12px, 12px -12px, -12px 0",
                backgroundSize: "24px 24px",
              }
            : undefined
        }
      >
        {src && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={alt}
            className="max-h-96 max-w-full object-contain"
          />
        )}
      </div>
    </div>
  );
}
