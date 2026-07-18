import HeroMobiel from "@/components/home/mobiel/HeroMobiel";
import RoutesMobiel from "@/components/home/mobiel/RoutesMobiel";
import HeroDesktop from "@/components/home/desktop/HeroDesktop";
import RoutesDesktop from "@/components/home/desktop/RoutesDesktop";

/**
 * HomeTop kiest de compositie op basis van schermbreedte.
 * Grens: lg = 1024px.
 *   < 1024px  -> mobiele compositie (block lg:hidden)
 *   >= 1024px -> desktop-compositie (hidden lg:block)
 * De twee delen NIETS behalve de content uit lib/homeContent.js.
 */
export default function HomeTop() {
  return (
    <>
      <div className="block lg:hidden">
        <HeroMobiel />
        <RoutesMobiel />
      </div>
      <div className="tw-desktop-home hidden lg:block">
        <HeroDesktop />
        <RoutesDesktop />
      </div>
    </>
  );
}
