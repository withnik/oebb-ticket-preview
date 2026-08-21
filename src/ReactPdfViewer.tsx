import { lazy, Suspense } from 'react';
import type { PdfViewer } from './PdfViewer.ts';

// react-pdf and pdf.js are the bulk of the bundle, and most visitors read the
// ticket summary without ever previewing. Loading them here keeps the split
// behind the PdfViewer contract, so the ticket page never learns about it.
const ReactPdfDocument = lazy(() =>
    import('./ReactPdfDocument.tsx').then((module) => ({
        default: module.ReactPdfDocument,
    })),
);

export const ReactPdfViewer: PdfViewer = ({ fileUrl }) => {
    return (
        <Suspense fallback="Loading the ticket…">
            <ReactPdfDocument fileUrl={fileUrl} />
        </Suspense>
    );
};
