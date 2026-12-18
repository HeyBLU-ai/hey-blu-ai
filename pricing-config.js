/**
 * HeyBLU subscription — single source for public website pricing copy.
 * Keep in sync with App Store Connect / RevenueCat when showPublicAmounts is true.
 * App paywall shows live store prices (may differ during App Store price tests).
 *
 * App Store A/B test settled Sep 2026 — $12.99/mo, $79.99/yr is standard
 * pricing (not a launch/intro rate); not expected to change for a while.
 */
window.HEYBLU_PRICING = {
    trialDays: 14,
    /** false while the Dec 2026 RevenueCat price test runs ($79.99/$12.99 vs $149.99/$24.99): no $ on the site. */
    showPublicAmounts: false,
    monthlyUSD: 12.99,
    annualUSD: 79.99,
    /** Empty hides the "Launch pricing" badge — current price is standard, not introductory. */
    launchRateLabel: '',
    currencySymbol: '$',

    /**
     * Annual savings badge. In-app paywall messaging says "Save 50%" — use that
     * exact figure for consistency instead of the raw computed ~49% (rounding).
     */
    annualSavingsPercent: function () {
        return 50;
    },

    formatUSD: function (amount) {
        return this.currencySymbol + amount.toFixed(2);
    },

    annualPerMonthUSD: function () {
        return this.annualUSD / 12;
    },

    /** Teaser / soft public line when dollar amounts must stay off the site. */
    softTrialLine: function () {
        return 'HeyBLU — ' + this.trialDays + '-day free trial, then monthly — or save ' +
            this.annualSavingsPercent() + '% with yearly.';
    }
};
