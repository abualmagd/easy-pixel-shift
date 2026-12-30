import type { DragEvent } from "react";
import { notify } from "../services/utils";

function matchesAccept(file: File, accept: string) {
  const fileType = file.type.toLowerCase();
  const fileName = file.name.toLowerCase();

  return accept.split(",").some((value) => {
    const rule = value.trim().toLowerCase();
    if (rule.startsWith(".")) return fileName.endsWith(rule);
    if (rule.endsWith("/*")) return fileType.startsWith(rule.slice(0, -1));
    return fileType === rule;
  });
}

export function handleFileDrop<T extends HTMLElement>(
  event: DragEvent<T>,
  accept: string,
  onFiles: (files: File[]) => void,
  multiple = false,
) {
  event.preventDefault();
  const droppedFiles = Array.from(event.dataTransfer.files);
  const acceptedFiles = droppedFiles.filter((file) =>
    matchesAccept(file, accept),
  );

  if (acceptedFiles.length === 0) {
    notify("Please drop a supported file.", true);
    return;
  }

  if (acceptedFiles.length < droppedFiles.length) {
    notify("Unsupported files were skipped.", true);
  }

  onFiles(multiple ? acceptedFiles : acceptedFiles.slice(0, 1));
}
