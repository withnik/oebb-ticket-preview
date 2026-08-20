import workerSrc from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/TextLayer.css';
import 'react-pdf/dist/Page/AnnotationLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = workerSrc;

export const TicketPreview = () => (
    <div className="mt-5 border border-gray-200 rounded-md overflow-hidden">
        <Document file="/ticket.pdf">
            <Page pageNumber={1} width={520} />
        </Document>
    </div>
);
