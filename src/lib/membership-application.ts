/**
 * Check whether a membership category ID can be
 * safely used in an application URL.
 */
export function isValidMembershipCategoryId(
  categoryId: unknown
): categoryId is number {
  return (
    typeof categoryId === "number" &&
    Number.isSafeInteger(categoryId) &&
    categoryId > 0
  );
}

/**
 * Convert a category query parameter into a valid ID.
 *
 * Reject missing, negative, decimal, malformed and
 * excessively large values.
 */
export function parseMembershipCategoryId(
  value: string | null
): number | null {
  if (value === null || !/^[1-9]\d*$/.test(value)) {
    return null;
  }

  const categoryId = Number(value);

  return isValidMembershipCategoryId(categoryId)
    ? categoryId
    : null;
}

/**
 * Build the application URL for a real category.
 *
 * Preview plans do not have database category IDs
 * and cannot be used to submit applications.
 */
export function getMembershipApplicationHref(
  categoryId: number | null
): string | null {
  if (!isValidMembershipCategoryId(categoryId)) {
    return null;
  }

  return `/membership/apply?category=${categoryId}`;
}

/**
 * Preserve the selected application when an
 * unauthenticated user needs to sign in.
 */
export function getMembershipApplicationLoginHref(
  categoryId: number
): string | null {
  const applicationHref =
    getMembershipApplicationHref(categoryId);

  if (applicationHref === null) {
    return null;
  }

  return `/login?next=${encodeURIComponent(
    applicationHref
  )}`;
}