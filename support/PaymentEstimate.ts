import { expect, Locator, Page } from '@playwright/test';

/** What a page object passes in so PaymentEstimate can report what it read. */
export type PaymentEstimateDeps = {
  report: (message: string, value?: unknown) => Promise<void>;
};

/** Reads a "$425,990"-style amount as a number, or NaN when there is none. */
function parseDollars(text: string): number {
  const match = text.match(/\$\s?([\d,]+(?:\.\d+)?)/);
  return match ? Number(match[1].replace(/,/g, '')) : Number.NaN;
}

/**
 * The "Estimated P&I $2,051" line plan and QMI pages show under the price. A monthly principal
 * and interest figure stays well under 1% of the price at any realistic rate, which catches a
 * payment computed from the wrong price or shown in the wrong unit.
 */
export class PaymentEstimate {
  private readonly page: Page;
  private readonly deps: PaymentEstimateDeps;

  /** Sets up the payment-estimate helper for one page. */
  constructor(page: Page, deps: PaymentEstimateDeps) {
    this.page = page;
    this.deps = deps;
  }

  /** The on-screen estimated payment line; desktop and phone title blocks both render one. */
  get estimatedPayment(): Locator {
    return this.page.getByText(/^Estimated P&I\s*\$[\d,]+/i).filter({ visible: true });
  }

  /** Checks the estimated payment is a positive amount consistent with the price beside it. */
  async verify(): Promise<void> {
    const payment = this.estimatedPayment.first();
    // The estimate sits beside a calculator icon; the price is the "$" paragraph higher in the same block.
    const priceParagraph = 'p[starts-with(normalize-space(.), "$")]';
    const price = payment
      .locator(`xpath=ancestor::*[${priceParagraph}][1]`)
      .locator(`xpath=./${priceParagraph}`)
      .first();

    const paymentValue = parseDollars(await payment.innerText());
    const priceValue = parseDollars(await price.innerText());

    expect(paymentValue, 'Estimated P&I should show a dollar amount').toBeGreaterThan(0);
    expect(priceValue, 'The price should sit beside the estimated payment').toBeGreaterThan(0);
    expect(
      paymentValue,
      `Estimated P&I $${paymentValue} should be under 1% of the $${priceValue} price`,
    ).toBeLessThan(priceValue / 100);

    await this.deps.report('Estimated P&I', `$${paymentValue} on a $${priceValue} price`);
  }
}
