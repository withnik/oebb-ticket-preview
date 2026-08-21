import { useCallback, useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import workerSource from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import type { PdfViewer } from './PdfViewer.ts';
import 'react-pdf/dist/Page/TextLayer.css';
import 'react-pdf/dist/Page/AnnotationLayer.css';

// react-pdf defaults workerSrc to the bare path 'pdf.worker.mjs', which the
// browser resolves against the page URL and fails to find.
pdfjs.GlobalWorkerOptions.workerSrc = workerSource;

export const ReactPdfDocument: PdfViewer = ({ fileUrl }) => {
    const [availableWidth, setAvailableWidth] = useState<number>();

    const measure = useCallback((element: HTMLDivElement | null) => {
        setAvailableWidth(element?.clientWidth);
    }, []);

    return (
        <div ref={measure}>
            <Document
                file={fileUrl}
                loading="Loading the ticket…"
                error="Could not display the ticket. Try downloading it instead."
            >
                <Page pageNumber={1} width={availableWidth} />
            </Document>
        </div>
    );
};
