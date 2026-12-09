import { useState } from "react";
import { Expand, ZoomIn, ZoomOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

export default function ScreenshotViewer({ src, caption }: { src: string; caption: string }) {
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  return <>
    <Button variant="secondary" size="icon" className="absolute top-3 right-3 min-h-11 min-w-11 border border-border shadow-sm" aria-label={`${caption} vergrößern`} title="Screenshot vergrößern" onClick={() => setOpen(true)}>
      <Expand aria-hidden="true" />
    </Button>
    <Dialog open={open} onOpenChange={value => { setOpen(value); setZoomed(false); }}>
      <DialogContent className="w-[calc(100%-1rem)] max-w-6xl max-h-[94dvh] gap-3 p-3 sm:p-5">
        <DialogTitle className="pr-10 text-base break-words">{caption}</DialogTitle>
        <DialogDescription className="sr-only">Screenshot in Originalauflösung.</DialogDescription>
        <div className="max-h-[72dvh] overflow-auto bg-secondary/30 border border-border">
          <img src={src} alt={caption} decoding="async" className={zoomed ? "block max-w-none" : "block w-full max-h-[72dvh] object-contain"} />
        </div>
        <Button variant="outline" className="justify-self-start min-h-11" aria-pressed={zoomed} onClick={() => setZoomed(value => !value)}>
          {zoomed ? <ZoomOut aria-hidden="true" /> : <ZoomIn aria-hidden="true" />}{zoomed ? "Ganzes Bild" : "Originalgröße"}
        </Button>
      </DialogContent>
    </Dialog>
  </>;
}