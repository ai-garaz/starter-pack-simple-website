// Helper function to format dates
export function formatDate(date: Date, language: "en" | "sk"): string {
  const locale = language === "en" ? "en-US" : "sk-SK";
  if (locale === "sk-SK") {
    return (
      date.toLocaleDateString(locale, { day: "numeric" }) +
      " " +
      date.toLocaleDateString(locale, { month: "short" }) +
      " " +
      date.toLocaleDateString(locale, { year: "numeric" })
    );
  }
  return date.toLocaleDateString(locale, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

// Helper function to format date range
export function formatDateRange(
  from: Date,
  to: Date,
  language: "en" | "sk"
): string {
  const locale = language === "en" ? "en-US" : "sk-SK";

  // if date is same day, return only day and year
  if (
    from.getFullYear() === to.getFullYear() &&
    from.getMonth() === to.getMonth() &&
    from.getDate() === to.getDate()
  ) {
    return `${formatDate(from, language)}`;
  }

  // if month is same, return only day and year
  if (
    from.getFullYear() === to.getFullYear() &&
    from.getMonth() === to.getMonth()
  ) {
    if (locale === "sk-SK") {
      return `${from
        .toLocaleDateString(locale, { day: "numeric" })
        .replace(".", "")}-${to.toLocaleDateString(locale, {
        day: "numeric",
      })} ${to.toLocaleDateString(locale, {
        month: "short",
      })} ${to.getFullYear()}`;
    } else {
      return `${from.toLocaleDateString(locale, {
        month: "short",
        day: "numeric",
      })}-${to.toLocaleDateString(locale, {
        day: "numeric",
      })}, ${to.getFullYear()}`;
    }
  }

  const fromStr = formatDate(from, language);
  const toStr = formatDate(to, language);
  return `${fromStr} - ${toStr}`;
}
