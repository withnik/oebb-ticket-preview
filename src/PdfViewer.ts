import type { FC } from 'react';

/**
 * The only thing the ticket page knows about a PDF viewer.
 *
 * Deliberately one property: an implementation that is nothing but
 * `<iframe src={fileUrl} />` has to be able to satisfy this. That rules out
 * `onError` — an iframe cannot report a failed load — so error rendering
 * belongs to each implementation, as does sizing.
 */
export type PdfViewer = FC<{ fileUrl: string }>;
