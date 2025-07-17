export function multilang(content: any, currentLanguage: "en" | "sk") {
  return (
    content[currentLanguage] ||
    content.uni ||
    content.en ||
    "[NO CONTENT WAS FOUND]"
  );
}
