import { getCountryIso2 } from "@/utils/countryFlag";

interface CountryFlagProps {
  country: string | null | undefined;
  className?: string;
}

/** An SVG flag from flag-icons, not a Unicode emoji: Windows' emoji font has
 *  no flag glyphs, so every browser there showed two letters instead.
 *  Renders nothing for an unmapped country. */
export default function CountryFlag({ country, className }: CountryFlagProps) {
  const iso2 = getCountryIso2(country);
  if (!iso2) return null;
  return <span aria-hidden className={`fi fi-${iso2}${className ? ` ${className}` : ""}`} />;
}
