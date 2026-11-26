import { PORTFOLIO_CONFIG } from "../data/portfolio";

/**
 * Opens `/resume.pdf` if present in `public/`, otherwise navigates to the
 * interactive print-ready `/resume` route.
 */
export async function handleResumeAction(
  navigate: (path: string) => void
): Promise<void> {
  const pdfPath = PORTFOLIO_CONFIG.personal.resumePdfPath;
  try {
    const res = await fetch(pdfPath, { method: "HEAD" });
    const contentType = res.headers.get("content-type") || "";
    if (res.ok && contentType.includes("pdf")) {
      window.open(pdfPath, "_blank", "noopener,noreferrer");
      return;
    }
  } catch {
    // Fallback to print-ready resume route
  }
  navigate(PORTFOLIO_CONFIG.personal.resumeFallbackRoute);
}
