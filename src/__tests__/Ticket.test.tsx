import { expect, test } from '../../playwright/test';
import { App } from '../App.tsx';

test('see ticket details', async ({ mount }) => {
    const component = await mount(<App />, '/');

    await expect(
        component.getByRole('heading', { name: 'Your train ticket' }),
    ).toBeVisible();

    await expect(
        component.getByText('Valid from: August 19, 2026'),
    ).toBeVisible();
    await expect(
        component.getByText('Directions: Vienna, AT → Bratislava, SK'),
    ).toBeVisible();
    await expect(component.getByText('Price: €19.00')).toBeVisible();

    await expect(
        component.getByRole('link', { name: 'Download' }),
    ).toHaveAttribute('download', 'ticket.pdf');
});

test('preview the ticket without downloading it', async ({ mount }) => {
    const component = await mount(<App />, '/');

    const preview = component.getByRole('button', { name: 'Preview' });
    await expect(preview).toBeVisible();

    await preview.click();

    await expect(component.getByText('EURegio Ticket Slovakia')).toBeVisible();
    await expect(component.getByText('CTRL 9F3A-27B1-KE')).toBeVisible();
});

test('close the preview once done looking at it', async ({ mount }) => {
    const component = await mount(<App />, '/');
    const preview = component.getByRole('button', { name: 'Preview' });

    await preview.click();
    await expect(component.getByText('EURegio Ticket Slovakia')).toBeVisible();
    await expect(
        component.getByRole('button', { name: 'Preview', expanded: true }),
    ).toBeVisible();

    await preview.click();
    await expect(component.getByText('EURegio Ticket Slovakia')).toBeHidden();
    await expect(
        component.getByRole('button', { name: 'Preview', expanded: false }),
    ).toBeVisible();
});

test('tell me when the ticket cannot be previewed', async ({ mount, page }) => {
    await page.route('**/ticket.pdf', (route) => route.abort());

    const component = await mount(<App />, '/');
    await component.getByRole('button', { name: 'Preview' }).click();

    await expect(
        component.getByText(
            'We could not load your ticket. Try downloading it instead.',
        ),
    ).toBeVisible();

    await expect(
        component.getByRole('link', { name: 'Download' }),
    ).toBeVisible();
});
