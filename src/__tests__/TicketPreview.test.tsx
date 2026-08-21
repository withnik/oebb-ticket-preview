import { expect, test } from '../../playwright/test';
import { App } from '../App.tsx';

test('shows the ticket document when preview is chosen', async ({ mount }) => {
    const component = await mount(<App />, '/');

    await component.getByRole('button', { name: 'Preview' }).click();

    await expect(component.getByText('EURegio Ticket Slovakia')).toBeVisible();
});
