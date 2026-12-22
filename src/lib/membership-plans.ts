import type {
  MembershipCategory,
  MembershipGroup,
  MembershipPlan,
} from "@/types/membership";

export const MEMBERSHIP_GROUPS: {
  id: MembershipGroup;
  title: string;
  description: string;
}[] = [
  {
    id: "student",
    title: "Student Memberships",
    description: "Membership options for university students.",
  },
  {
    id: "alumni",
    title: "Alumni Memberships",
    description: "Membership options for university alumni.",
  },
  {
    id: "other",
    title: "Other Memberships",
    description: "Additional membership options offered by the club.",
  },
];

export const SAMPLE_MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    categoryId: null,
    group: "student",
    number: "01",
    name: "Student Annual Membership",
    description:
      "Join the Mora Hiking Club as a student member with an annual membership.",
    durationMonths: 12,
    fee: null,
  },
  {
    categoryId: null,
    group: "student",
    number: "02",
    name: "Student Lifetime Membership",
    description:
      "Build a lasting connection with the club through a student lifetime membership.",
    durationMonths: null,
    fee: null,
  },
  {
    categoryId: null,
    group: "alumni",
    number: "03",
    name: "Alumni Annual Membership",
    description:
      "Stay connected with the hiking community after graduation through an annual membership.",
    durationMonths: 12,
    fee: null,
  },
  {
    categoryId: null,
    group: "alumni",
    number: "04",
    name: "Alumni Lifetime Membership",
    description:
      "Continue your journey with the Mora Hiking Club through a lifetime alumni membership.",
    durationMonths: null,
    fee: null,
  },
];

function getMembershipGroup(
  categoryName: string
): MembershipGroup {
  const name = categoryName.trim().toLowerCase();

  if (name.startsWith("student ")) {
    return "student";
  }

  if (name.startsWith("alumni ")) {
    return "alumni";
  }

  return "other";
}

export function toMembershipPlans(
  categories: MembershipCategory[]
): MembershipPlan[] {
  return categories
    .filter((category) => category.is_active)
    .map((category, index) => ({
      categoryId: category.category_id,
      group: getMembershipGroup(category.category_name),
      number: String(index + 1).padStart(2, "0"),
      name: category.category_name,
      description:
        category.description ??
        "Explore this membership option offered by the club.",
      durationMonths: category.duration_months,
      fee: category.membership_fee,
    }));
}

export function formatMembershipFee(
  fee: string | null
): string {
  if (fee === null || fee.trim() === "") {
    return "To be confirmed";
  }

  const amount = Number(fee);

  if (!Number.isFinite(amount) || amount < 0) {
    return "Unavailable";
  }

  return new Intl.NumberFormat("en-LK", {
    style: "currency",
    currency: "LKR",
    currencyDisplay: "code",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatMembershipDuration(
  months: number | null
): string {
  if (months === null) {
    return "Lifetime";
  }

  return `${months} ${months === 1 ? "month" : "months"}`;
}