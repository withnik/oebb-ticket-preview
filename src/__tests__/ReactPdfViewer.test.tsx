import { expect, test } from '../../playwright/test';
import { ReactPdfViewer } from '../ReactPdfViewer.tsx';

test('displays the purchased ticket document', async ({ mount }) => {
    const component = await mount(<ReactPdfViewer fileUrl="/ticket.pdf" />);

    await expect(component.getByText('EURegio Ticket Slovakia')).toBeVisible();
});

test('renders the ticket document at the width available to it', async ({
    mount,
}) => {
    const component = await mount(<ReactPdfViewer fileUrl="/ticket.pdf" />);
    await expect(component.getByText('EURegio Ticket Slovakia')).toBeVisible();

    const document = await component.locator('canvas').boundingBox();
    const available = await component.boundingBox();

    expect(document?.width).toBeCloseTo(available?.width ?? 0, 0);
});
