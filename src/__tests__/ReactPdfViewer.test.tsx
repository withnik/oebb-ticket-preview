import { expect, test } from '../../playwright/test';
import { ReactPdfViewer } from '../ReactPdfViewer.tsx';

test('displays the purchased ticket document', async ({ mount }) => {
    const component = await mount(<ReactPdfViewer fileUrl="/ticket.pdf" />);

    await expect(
        component.getByText('EURegio Ticket Slovakia'),
    ).toBeVisible();
});
