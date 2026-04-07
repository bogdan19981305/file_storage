"use client";

import gsap from "gsap";
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { toast } from "sonner";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { createClient } from "@/lib/supabase/client";
import { formatBytes } from "@/lib/format-bytes";
import {
  DEFAULT_STORAGE_QUOTA_BYTES,
  parsePositiveBigInt,
} from "@/lib/storage-quota";

type FileRow = {
  id: string;
  name: string;
  size: number;
  updatedAt: string;
  animateIn?: boolean;
};

type ProfileQuota = {
  storageUsedBytes: bigint;
  storageQuotaBytes: bigint;
};

function fileIcon(name: string) {
  const ext = name.split(".").pop()?.toLowerCase() ?? "";
  if (["zip", "rar", "7z"].includes(ext)) return "archive";
  if (["png", "jpg", "jpeg", "webp", "gif"].includes(ext)) return "image";
  if (["pdf"].includes(ext)) return "pdf";
  return "file";
}

function FileTypeIcon({ kind }: { kind: string }) {
  if (kind === "image") {
    return (
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
        <svg
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      </span>
    );
  }
  if (kind === "pdf") {
    return (
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-50 text-red-600">
        <svg
          className="h-5 w-5"
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden
        >
          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zm-1 2l5 5h-5V4zM8 12h8v2H8v-2zm0 4h8v2H8v-2z" />
        </svg>
      </span>
    );
  }
  if (kind === "archive") {
    return (
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
        <svg
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"
          />
        </svg>
      </span>
    );
  }
  return (
    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
      <svg
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
    </span>
  );
}

function sanitizeStorageFileName(name: string) {
  return (
    name
      .replace(/[^\w.\-()\s]+/g, "_")
      .trim()
      .slice(0, 180) || "file"
  );
}

function AnimatedFileRow({
  file,
  onDeleteRequest,
  onRemoved,
}: {
  file: FileRow;
  onDeleteRequest: (id: string) => Promise<boolean>;
  onRemoved: (id: string) => void;
}) {
  const rowRef = useRef<HTMLTableRowElement>(null);
  const greenBarRef = useRef<HTMLSpanElement>(null);
  const redBarRef = useRef<HTMLSpanElement>(null);
  const enterDoneRef = useRef(false);
  const reducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    if (reducedMotion || !file.animateIn || enterDoneRef.current) return;
    const row = rowRef.current;
    const green = greenBarRef.current;
    if (!row) return;
    enterDoneRef.current = true;

    const ctx = gsap.context(() => {
      gsap.set(row, { x: -36, opacity: 0, force3D: true });
      if (green) {
        gsap.set(green, { scaleY: 0, opacity: 1, transformOrigin: "50% 0%" });
      }

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.to(row, { x: 0, opacity: 1, duration: 0.58 }, 0);
      if (green) {
        tl.to(green, { scaleY: 1, duration: 0.38 }, 0.02);
        tl.to(
          green,
          { opacity: 0, duration: 0.55, ease: "power2.inOut" },
          0.42,
        );
      }
    }, row);

    return () => {
      ctx.revert();
      enterDoneRef.current = false;
    };
  }, [file.animateIn, reducedMotion]);

  const runExitAndRemove = useCallback(() => {
    const row = rowRef.current;
    const red = redBarRef.current;
    if (!row) {
      onRemoved(file.id);
      return;
    }
    if (reducedMotion) {
      onRemoved(file.id);
      return;
    }

    const shift = Math.min(
      96,
      typeof window !== "undefined" ? window.innerWidth * 0.2 : 96,
    );

    const tl = gsap.timeline({
      onComplete: () => onRemoved(file.id),
    });

    if (red) {
      gsap.set(red, { scaleY: 0, opacity: 1, transformOrigin: "50% 0%" });
      tl.to(red, { scaleY: 1, duration: 0.22, ease: "power2.out" }, 0);
    }
    tl.to(
      row,
      {
        x: -shift,
        opacity: 0,
        duration: 0.52,
        ease: "power3.in",
      },
      red ? 0.06 : 0,
    );
  }, [file.id, onRemoved, reducedMotion]);

  const handleDeleteClick = useCallback(async () => {
    const ok = await onDeleteRequest(file.id);
    if (!ok) return;
    runExitAndRemove();
  }, [file.id, onDeleteRequest, runExitAndRemove]);

  return (
    <tr ref={rowRef} className="relative hover:bg-slate-50/80">
      <td className="relative px-4 py-4 sm:px-6">
        {file.animateIn ? (
          <span
            ref={greenBarRef}
            className="pointer-events-none absolute left-0 top-3 bottom-3 w-[4px] rounded-r-full bg-emerald-500 shadow-[2px_0_12px_rgba(16,185,129,0.35)]"
            aria-hidden
          />
        ) : null}
        <span
          ref={redBarRef}
          className="pointer-events-none absolute left-0 top-3 bottom-3 w-[4px] rounded-r-full bg-red-500 opacity-0 shadow-[2px_0_12px_rgba(239,68,68,0.35)]"
          aria-hidden
        />
        <div className="flex items-center gap-3">
          <FileTypeIcon kind={fileIcon(file.name)} />
          <div className="min-w-0">
            <p className="truncate font-medium text-slate-900">{file.name}</p>
            <p className="text-xs text-slate-500 sm:hidden">
              {formatBytes(file.size)} · {file.updatedAt}
            </p>
          </div>
        </div>
      </td>
      <td className="hidden whitespace-nowrap px-4 py-4 tabular-nums text-slate-600 sm:table-cell sm:px-6">
        {formatBytes(file.size)}
      </td>
      <td className="hidden whitespace-nowrap px-4 py-4 text-slate-600 md:table-cell md:px-6">
        {file.updatedAt}
      </td>
      <td className="px-4 py-4 text-right sm:px-6">
        <button
          type="button"
          onClick={handleDeleteClick}
          className="inline-flex items-center justify-center rounded-lg border border-transparent px-2 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

export function DashboardPageContent() {
  const inputId = useId();
  const supabase = createClient();
  const [files, setFiles] = useState<FileRow[]>([]);
  const [profile, setProfile] = useState<ProfileQuota | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  const quotaBytes = profile?.storageQuotaBytes ?? DEFAULT_STORAGE_QUOTA_BYTES;
  const usedBytes = profile?.storageUsedBytes ?? BigInt(0);

  const usedPercent = useMemo(() => {
    const q = Number(quotaBytes);
    const u = Number(usedBytes);
    if (q <= 0) return 0;
    return Math.min(100, (u / q) * 100);
  }, [quotaBytes, usedBytes]);

  const refreshFiles = useCallback(async () => {
    const res = await fetch("/api/files");
    if (!res.ok) {
      if (res.status === 401) {
        toast.error("Session expired", { description: "Sign in again." });
      } else {
        toast.error("Could not load files");
      }
      return;
    }
    const data = (await res.json()) as {
      files: Array<{
        id: string;
        name: string;
        size: number;
        updatedAt: string;
      }>;
      profile: { storageUsedBytes: string; storageQuotaBytes: string };
    };
    const u = parsePositiveBigInt(data.profile.storageUsedBytes);
    const q = parsePositiveBigInt(data.profile.storageQuotaBytes);
    setProfile({
      storageUsedBytes: u ?? BigInt(0),
      storageQuotaBytes: q ?? DEFAULT_STORAGE_QUOTA_BYTES,
    });
    setFiles(
      data.files.map((f) => ({
        id: f.id,
        name: f.name,
        size: f.size,
        updatedAt: f.updatedAt,
      })),
    );
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      await refreshFiles();
      if (!cancelled) setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [refreshFiles]);

  const handleDeleteRequest = useCallback(async (id: string) => {
    const res = await fetch(`/api/files/${id}`, { method: "DELETE" });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      toast.error("Delete failed", {
        description: typeof body.error === "string" ? body.error : "Try again.",
      });
      return false;
    }
    const data = (await res.json()) as {
      profile: { storageUsedBytes: string; storageQuotaBytes: string } | null;
    };
    if (data.profile) {
      const u = parsePositiveBigInt(data.profile.storageUsedBytes);
      const q = parsePositiveBigInt(data.profile.storageQuotaBytes);
      if (u !== null && q !== null) {
        setProfile({ storageUsedBytes: u, storageQuotaBytes: q });
      }
    }
    toast.success("File removed");
    return true;
  }, []);

  const handleRemoved = useCallback((id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  }, []);

  const addFilesFromList = useCallback(
    async (list: FileList | null) => {
      if (!list?.length) return;

      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        toast.error("Not signed in");
        return;
      }

      setUploading(true);
      try {
        for (let i = 0; i < list.length; i += 1) {
          const file = list[i];
          const safe = sanitizeStorageFileName(file.name);
          const objectPath = `${user.id}/${crypto.randomUUID()}_${safe}`;

          const { error: upErr } = await supabase.storage
            .from("uploads")
            .upload(objectPath, file, { cacheControl: "3600", upsert: false });

          if (upErr) {
            toast.error(`Upload failed: ${file.name}`, {
              description: upErr.message,
            });
            continue;
          }

          const res = await fetch("/api/files", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: file.name,
              sizeBytes: String(file.size),
              storagePath: objectPath,
              mimeType: file.type || null,
            }),
          });

          const body = await res.json().catch(() => ({}));

          if (res.status === 413) {
            toast.error("Not enough space", {
              description: "Delete files to free space, then try again.",
            });
            await supabase.storage.from("uploads").remove([objectPath]);
            break;
          }

          if (!res.ok) {
            toast.error(`Save failed: ${file.name}`, {
              description:
                typeof body.error === "string" ? body.error : "Try again.",
            });
            await supabase.storage.from("uploads").remove([objectPath]);
            continue;
          }

          const data = body as {
            file: { id: string; name: string; size: number; updatedAt: string };
            profile: { storageUsedBytes: string; storageQuotaBytes: string };
          };

          const u = parsePositiveBigInt(data.profile.storageUsedBytes);
          const q = parsePositiveBigInt(data.profile.storageQuotaBytes);
          if (u !== null && q !== null) {
            setProfile({ storageUsedBytes: u, storageQuotaBytes: q });
          }

          setFiles((prev) => [
            {
              id: data.file.id,
              name: data.file.name,
              size: data.file.size,
              updatedAt: data.file.updatedAt,
              animateIn: true,
            },
            ...prev,
          ]);
          toast.success(`Uploaded ${file.name}`);
        }
      } catch (error) {
        console.error("Error uploading files", error);
      } finally {
        setUploading(false);
      }
    },
    [supabase],
  );

  return (
    <>
      <DashboardHeader
        title="My files"
        description="Files are tied to your account. Storage usage and limit are shown below."
      />

      <div className="px-4 py-8 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-5xl space-y-8">
          <section
            className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
            aria-labelledby="storage-heading"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2
                  id="storage-heading"
                  className="text-sm font-semibold text-slate-900"
                >
                  Storage used
                </h2>
                <p className="mt-1 text-2xl font-bold tabular-nums text-slate-900">
                  {formatBytes(Number(usedBytes))}
                  <span className="text-base font-medium text-slate-400">
                    {" "}
                    / {formatBytes(Number(quotaBytes))}
                  </span>
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  {loading
                    ? "Loading…"
                    : `${files.length} ${files.length === 1 ? "file" : "files"} in this workspace`}
                </p>
              </div>
              <div className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                Your quota
              </div>
            </div>
            <div className="mt-5">
              <div
                className="h-2.5 overflow-hidden rounded-full bg-slate-100"
                role="progressbar"
                aria-valuenow={Math.round(usedPercent)}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Storage used"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 to-sky-400 transition-[width] duration-300"
                  style={{ width: `${usedPercent}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-slate-500">
                {usedPercent < 0.1 ? "<0.1" : usedPercent.toFixed(1)}% of quota
                used
              </p>
            </div>
          </section>

          <section aria-labelledby="upload-heading">
            <h2 id="upload-heading" className="sr-only">
              Upload files
            </h2>
            <label
              htmlFor={inputId}
              className={`group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-white px-6 py-12 text-center transition hover:border-blue-300 hover:bg-blue-50/30 ${uploading ? "pointer-events-none opacity-60" : ""}`}
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-500 transition group-hover:bg-blue-100">
                <svg
                  className="h-7 w-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  />
                </svg>
              </span>
              <span className="mt-4 text-base font-semibold text-slate-900">
                Drop files here or browse
              </span>
              <span className="mt-1 max-w-sm text-sm text-slate-500">
                Files are private to your account. You can select several at
                once; uploads count toward your storage quota above.
              </span>
              <span className="mt-6 inline-flex rounded-full bg-blue-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition group-hover:bg-blue-600">
                {uploading ? "Uploading…" : "Choose files"}
              </span>
              <input
                id={inputId}
                type="file"
                className="sr-only"
                multiple
                disabled={uploading}
                onChange={(e) => {
                  addFilesFromList(e.target.files).then(() => {
                    e.target.value = "";
                  });
                }}
              />
            </label>
          </section>

          <section aria-labelledby="files-heading">
            <div className="mb-4 flex items-center justify-between gap-4">
              <h2
                id="files-heading"
                className="text-lg font-semibold text-slate-900"
              >
                Uploaded files
              </h2>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-100 bg-slate-50/80 text-xs font-semibold uppercase tracking-wide text-slate-500">
                      <th className="px-4 py-3 sm:px-6">Name</th>
                      <th className="hidden px-4 py-3 sm:table-cell sm:px-6">
                        Size
                      </th>
                      <th className="hidden px-4 py-3 md:table-cell md:px-6">
                        Updated
                      </th>
                      <th className="px-4 py-3 text-right sm:px-6">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {loading ? (
                      <tr>
                        <td
                          colSpan={4}
                          className="px-6 py-12 text-center text-slate-500"
                        >
                          Loading files…
                        </td>
                      </tr>
                    ) : files.length === 0 ? (
                      <tr>
                        <td
                          colSpan={4}
                          className="px-6 py-12 text-center text-slate-500"
                        >
                          No files yet. Upload something above.
                        </td>
                      </tr>
                    ) : (
                      files.map((file) => (
                        <AnimatedFileRow
                          key={file.id}
                          file={file}
                          onDeleteRequest={handleDeleteRequest}
                          onRemoved={handleRemoved}
                        />
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
