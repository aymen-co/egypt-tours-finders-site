/** Format a price the way the design shows it, e.g. 644 -> "$644,00". */
export const money = (amount) => `$${amount.toFixed(2).replace('.', ',')}`;
