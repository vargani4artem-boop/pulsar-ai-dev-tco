'use strict';

/**
 * Deterministic 36-month TCO & effective cost-per-deliverable estimator
 * for AI App Builders and Generative Video pipelines.
 */
module.exports = {
  activate() {},
  deactivate() {},

  estimateAppBuilderAnnualCost({ seats = 5, monthlyPromptsPerSeat = 450, retryMultiplier = 2.4, overagePer100PromptsUsd = 8.0, baseSeatUsd = 20.0, includedPromptsPerSeat = 150 }) {
    const effectivePrompts = monthlyPromptsPerSeat * retryMultiplier;
    const billableOveragePrompts = Math.max(0, effectivePrompts - includedPromptsPerSeat);
    const monthlyPerSeat = baseSeatUsd + (billableOveragePrompts / 100.0) * overagePer100PromptsUsd;
    return {
      effectivePromptsPerSeatMonth: Math.round(effectivePrompts),
      monthlyTotalUsd: Number((monthlyPerSeat * seats).toFixed(2)),
      threeYearTcoUsd: Number((monthlyPerSeat * seats * 36).toFixed(2))
    };
  },

  estimateVideoCostPerUsableClip({ rawCreditUsdPerClip = 0.65, rejectionRate = 0.68, upscaleMultiplier = 1.35, monthlyUsableClips = 120 }) {
    const attemptsPerUsable = 1.0 / Math.max(0.05, 1.0 - rejectionRate);
    const effectiveCostPerClip = rawCreditUsdPerClip * attemptsPerUsable * upscaleMultiplier;
    return {
      attemptsPerUsableClip: Number(attemptsPerUsable.toFixed(2)),
      effectiveUsdPerUsableClip: Number(effectiveCostPerClip.toFixed(2)),
      monthlySpendUsd: Number((effectiveCostPerClip * monthlyUsableClips).toFixed(2))
    };
  }
};
