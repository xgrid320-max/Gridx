"use client";

import SmartImage from "@/components/ui/SmartImage";
import { AnimatePresence, motion } from "framer-motion";
import type { Project } from "@/lib/supabase/types";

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
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-gx-navy-deep no-scrollbar"
          >
            <button
              onClick={onClose}
              className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-gx-white/90 hover:bg-black/60"
              aria-label="Close"
            >
              ✕
            </button>
            <div className="relative aspect-[16/10] w-full">
              <SmartImage
                src={project.cover_image_url}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gx-orange">
                {project.category} · {project.location} · {project.year}
              </p>
              <h3 className="mt-2 text-2xl font-bold">{project.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-gx-white/70 sm:text-base">
                {project.description}
              </p>
              {project.video_url && (
                <video
                  src={project.video_url}
                  controls
                  playsInline
                  className="mt-6 w-full rounded-lg border border-white/10"
                />
              )}
              {project.gallery.length > 1 && (
                <div className="mt-6 grid grid-cols-3 gap-2">
                  {project.gallery.map((src, i) => (
                    <div key={i} className="relative aspect-square overflow-hidden rounded-lg">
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
