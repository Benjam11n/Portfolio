import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

interface FullscreenVideoProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  src: string;
}
export const FullscreenVideo = ({
  open,
  onOpenChange,
  src,
}: FullscreenVideoProps) => (
  <Dialog onOpenChange={onOpenChange} open={open}>
    <DialogContent className="h-[calc(100vh-2rem)] max-w-[calc(100vw-2rem)] border-0 bg-black/95 p-4 text-white shadow-none sm:rounded-2xl md:p-10 [&>button]:bg-white/10 [&>button]:text-white [&>button]:hover:bg-white/20">
      <DialogTitle className="sr-only">Fullscreen media preview</DialogTitle>
      <DialogDescription className="sr-only">
        Enlarged project media preview.
      </DialogDescription>
      <video
        aria-label="Fullscreen project video preview"
        autoPlay
        className="h-full w-full rounded-2xl object-contain shadow-2xl"
        controls
        loop
        muted
        playsInline
        src={src}
      />
    </DialogContent>
  </Dialog>
);
