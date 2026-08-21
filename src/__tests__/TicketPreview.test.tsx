import { expect, test } from '../../playwright/test';
import { App } from '../App.tsx';

test('shows the ticket document when preview is chosen', async ({ mount }) => {
    const component = await mount(<App />, '/');

    await component.getByRole('button', { name: 'Preview' }).click();

    await expect(component.getByText('EURegio Ticket Slovakia')).toBeVisible();
});

test('hides the ticket document when preview is chosen again', async ({
    mount,
}) => {
    const component = await mount(<App />, '/');
    const preview = component.getByRole('button', { name: 'Preview' });
    await preview.click();
    await expect(component.getByText('EURegio Ticket Slovakia')).toBeVisible();

    await preview.click();

    await expect(component.getByText('EURegio Ticket Slovakia')).toBeHidden();
});

test('announces whether the ticket document is showing', async ({ mount }) => {
    const component = await mount(<App />, '/');
    const preview = component.getByRole('button', { name: 'Preview' });
    await expect(preview).toHaveAttribute('aria-expanded', 'false');

    await preview.click();

    await expect(preview).toHaveAttribute('aria-expanded', 'true');
});
