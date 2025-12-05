
/**
 * Calculates the dynamic odds for a betting option based on the Parimutuel betting logic.
 * 
 * Formula: Total Pool / Option Pool
 * 
 * @param optionPool - The total amount of points bet on this specific option.
 * @param totalPool - The total amount of points bet on all options in the category.
 * @returns The calculated multiplier (odds). Returns 1.0 if optionPool is 0 to avoid division by zero.
 */
export function calculateDynamicOdds(optionPool: number, totalPool: number): number {
  // Prevent division by zero. If no one has bet on this option, return a base odd (e.g., 1.0 or 2.0).
  // Returning 1.0 implies you just get your money back, which is a safe default.
  if (optionPool === 0) return 1.0;

  // Calculate odds
  const odds = totalPool / optionPool;

  // Round to 2 decimal places for display
  return Math.round(odds * 100) / 100;
}
