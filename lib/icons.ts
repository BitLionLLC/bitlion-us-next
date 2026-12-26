/**
 * Font Awesome icon data, without the Font Awesome React runtime.
 *
 * The catalog names its icons the way the `FontAwesomeIcon` component wants
 * them (`["fas", "leaf"]`). All we need from that component is the path data,
 * and `IconDefinition` already carries it — so the icons are looked up here
 * and rendered as plain <svg> on the server. That keeps the icon set in the
 * HTML response, and ships no client JavaScript to draw it.
 */

import type { IconDefinition } from "@fortawesome/free-solid-svg-icons";
import {
  faCartShopping,
  faDollarSign,
  faFileCircleCheck,
  faGem,
  faHourglassHalf,
  faLeaf,
  faMoon,
  faPills,
  faRocket,
} from "@fortawesome/free-solid-svg-icons";

/** Every solid icon the catalog and the extra links between them refer to. */
const SOLID: Record<string, IconDefinition> = {
  "cart-shopping": faCartShopping,
  "dollar-sign": faDollarSign,
  "file-circle-check": faFileCircleCheck,
  gem: faGem,
  "hourglass-half": faHourglassHalf,
  leaf: faLeaf,
  moon: faMoon,
  pills: faPills,
  rocket: faRocket,
};

/**
 * A `["fas", "leaf"]` pair as it appears in the catalog. Typed as a loose
 * string array because that is what the manifest's JSON widens to.
 */
export type IconName = readonly string[];

export function lookupIcon(name: IconName | null | undefined): IconDefinition | null {
  if (!name) return null;
  const [prefix, key] = name;
  // Only the solid set is bundled; anything else would be a silent blank box.
  return prefix === "fas" ? (SOLID[key] ?? null) : null;
}
