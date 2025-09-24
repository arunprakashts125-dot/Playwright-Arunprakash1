import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.google.com/sorry/index?continue=https://www.google.com/search%3Fq%3Devershop%26oq%3Devershop%26gs_lcrp%3DEgZjaHJvbWUyBggAEEUYOdIBCDU2ODdqMGoyqAIAsAIB%26sourceid%3Dchrome%26ie%3DUTF-8%26sei%3DZmukaMSFPMyOseMPjLOp8AE&q=EhAkBQIB4CLAWDlxXyn8V71pGOfWkcUGIjDKXStzIYsP_oH9Hg-0MWbmQmX_wUNnewDFsTVtRzfKhsNH1FL6rKb9XIU7m-JeqQ0yAVJaAUM');
});