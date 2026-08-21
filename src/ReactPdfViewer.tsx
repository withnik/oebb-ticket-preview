import { Document, Page, pdfjs } from 'react-pdf';
import workerSource from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import 'react-pdf/dist/Page/TextLayer.css';
import 'react-pdf/dist/Page/AnnotationLayer.css';

// react-pdf defaults workerSrc to the bare path 'pdf.worker.mjs', which the
// browser resolves against the page URL and fails to find.
pdfjs.GlobalWorkerOptions.workerSrc = workerSource;

type ReactPdfViewerProps = {
    fileUrl: string;
};

export const ReactPdfViewer = ({ fileUrl }: ReactPdfViewerProps) => {
    return (
        <Document file={fileUrl}>
            <Page pageNumber={1} />
        </Document>
    );
};
