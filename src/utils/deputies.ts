import type { DeputyRecord, FactionId, PortraitType } from '../types/historical';

export const PORTRAIT_TYPE_META: Record<
  PortraitType,
  { labelFa: string; labelEn: string; colorClass: string; borderClass: string }
> = {
  authentic: {
    labelFa: 'پرترهٔ تاریخی اصیل',
    labelEn: 'Authentic Historical Portrait',
    colorClass: 'text-[#9EC0DA]',
    borderClass: 'border-[#5D89AB]/45',
  },
  reconstruction: {
    labelFa: 'بازسازی هنری بر پایهٔ اسناد تاریخی',
    labelEn: 'Artistic Reconstruction',
    colorClass: 'text-[#DFBE82]',
    borderClass: 'border-[#B08D4F]/45',
  },
  unavailable: {
    labelFa: 'تصویر به‌طور قابل‌اتکا شناسایی نشده است',
    labelEn: 'Portrait not reliably identified',
    colorClass: 'text-[#B5ABA0]',
    borderClass: 'border-[#7D756B]/40',
  },
};

/**
 * Pure search and political-group filter for the interactive Deputies Directory.
 * Matches Persian name, French name, department/role, or seating location.
 */
export function filterDeputies(
  deputies: DeputyRecord[],
  query: string,
  factionFilter: FactionId | 'all'
): DeputyRecord[] {
  const normalized = query.trim().toLowerCase();

  return deputies.filter((deputy) => {
    if (factionFilter !== 'all' && deputy.faction !== factionFilter) {
      return false;
    }
    if (!normalized) return true;

    const haystack = [
      deputy.nameFa,
      deputy.nameFr,
      deputy.shortLabel,
      deputy.roleTitle,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalized);
  });
}

/**
 * Counts deputies in each political group deterministically.
 */
export function countDeputiesByFaction(
  deputies: DeputyRecord[]
): Record<FactionId | 'all', number> {
  const counts: Record<FactionId | 'all', number> = {
    all: deputies.length,
    montagnards: 0,
    girondins: 0,
    plain: 0,
    uncertain: 0,
  };

  for (const deputy of deputies) {
    counts[deputy.faction] += 1;
  }

  return counts;
}
