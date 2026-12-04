import React from "react";
import { HistoryPanel } from "../../components/HistoryPanel";
import { CanvasOutlineDrawer } from "../../components/CanvasOutlineDrawer";
import type { DrawingSnapshotFull } from "../../api";

type EditorDialogsProps = {
  drawingId?: string;
  excalidrawAPI: React.MutableRefObject<any>;
  historyButtonRef: React.RefObject<HTMLButtonElement>;
  getCurrentVersion: () => number | null;
  isHistoryOpen: boolean;
  isOutlineOpen: boolean;
  outlineRevision: number;
  onPreviewHistory: (snapshot: DrawingSnapshotFull | null) => void;
  onRestoreSnapshot: (snapshotId: string) => Promise<void>;
  onCloseHistory: () => void;
  onCloseOutline: () => void;
};

export const EditorDialogs: React.FC<EditorDialogsProps> = ({
  drawingId,
  excalidrawAPI,
  historyButtonRef,
  getCurrentVersion,
  isHistoryOpen,
  isOutlineOpen,
  outlineRevision,
  onPreviewHistory,
  onRestoreSnapshot,
  onCloseHistory,
  onCloseOutline,
}) => {
  if (!drawingId) return null;

  return (
    <>
      <HistoryPanel
        drawingId={drawingId}
        anchorRef={historyButtonRef}
        getCurrentVersion={getCurrentVersion}
        isOpen={isHistoryOpen}
        onClose={onCloseHistory}
        onPreview={onPreviewHistory}
        onRestoreSnapshot={onRestoreSnapshot}
        onRestore={() => window.location.reload()}
      />
      <CanvasOutlineDrawer
        isOpen={isOutlineOpen}
        onClose={onCloseOutline}
        excalidrawAPI={excalidrawAPI}
        sceneRevision={outlineRevision}
      />
    </>
  );
};
