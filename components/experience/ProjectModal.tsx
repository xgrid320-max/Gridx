"use client";

import SmartImage from "@/components/ui/SmartImage";
import BeforeAfterSlider from "./BeforeAfterSlider";
import { AnimatePresence, motion } from "framer-motion";
import type { Project } from "@/lib/supabase/types";

const EASE_ARCHITECTURAL = [0.16, 1, 0.3, 1] as const;

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(6% 6% 6% 6%)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ opacity: 0, clipPath: "inset(6% 6% 6% 6%)" }}
            transition={{ duration: 0.35, ease: EASE_ARCHITECTURAL }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto border border-white/15 bg-gx-navy-deep no-scrollbar"
          >
            <button
              onClick={onClose}
              className="font-mono absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center border border-white/20 bg-black/50 text-gx-white/90 hover:border-gx-orange hover:text-gx-orange"
              aria-label="Close"
            >
              ✕
            </button>

            {project.is_lightbox && project.before_image_url && project.after_image_url ? (
              <BeforeAfterSlider before={project.before_image_url} after={project.after_image_url} />
            ) : (
              <div className="relative aspect-[16/10] w-full">
                <SmartImage
                  src={project.cover_image_url}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-cover"
                />
              </div>
            )}

            <div className="p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-gx-orange">
                {project.category} · {project.location} · {project.year}
              </p>
              <h3 className="font-display mt-2 text-2xl uppercase tracking-tight">{project.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-gx-white/70 sm:text-base">
                {project.description}
              </p>
              {project.video_url && (
                <video
                  src={project.video_url}
                  controls
                  playsInline
                  className="mt-6 w-full border border-white/15"
                />
              )}
              {project.gallery.length > 1 && (
                <div className="mt-6 grid grid-cols-3 gap-2">
                  {project.gallery.map((src, i) => (
                    <div key={i} className="relative aspect-square overflow-hidden border border-white/10">
                      <SmartImage src={src} alt="" fill sizes="200px" className="object-cover" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
