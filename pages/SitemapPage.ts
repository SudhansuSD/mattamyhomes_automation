import { type LandedUrl } from '../utils/web/sitemap';
import { BasePage } from './BasePage';

export class SitemapPage extends BasePage {
  /** Opens a sitemap URL in the browser and returns the URL it settled on. */
  async openSitemapUrl(sitemapUrl: string): Promise<LandedUrl> {
    return this.step(`Open ${new URL(sitemapUrl).pathname}`, async () => {
      try {
        const response = await this.gotoGuarded(sitemapUrl);

        // Country redirects can run client-side after hydration, so the URL is read once rendering stops.
        await this.waitForPageReady();

        const finalUrl = this.page.url();
        await this.reportValue('Landed on', finalUrl);

        return { sitemapUrl, finalUrl, status: response?.status() ?? 0 };
      } catch (error) {
        // A page that cannot be opened is returned with its error so the spec can fail on it.
        const message = error instanceof Error ? error.message.split('\n')[0] : String(error);
        await this.reportValue('Could not open', message);

        return { sitemapUrl, finalUrl: this.page.url(), status: 0, error: message };
      }
    });
  }
}
