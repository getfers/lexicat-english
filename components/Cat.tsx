import { useId } from "react";
import { mascotSrc } from "@/lib/paths";

const head =
  "M236 407 C212 307 231 231 291 240 Q325 242 408 282 Q502 255 593 280 Q690 221 733 245 Q774 273 753 408 Q799 481 806 589 Q848 583 850 600 Q850 611 836 606 Q826 603 808 604 L807 621 Q852 628 849 645 Q847 655 834 647 Q824 641 799 637 C749 871 235 858 180 637 Q154 638 136 648 Q120 656 123 641 Q127 626 174 621 L173 604 Q152 601 129 607 Q120 609 123 597 Q127 584 172 589 Q175 495 233 407Z";

export function Cat() {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg viewBox="114 231 744 590" className="cat" aria-hidden>
      <clipPath id={id}>
        <path d={head} />
      </clipPath>
      <image
        href={mascotSrc}
        width="1000"
        height="1000"
        clipPath={`url(#${id})`}
      />
    </svg>
  );
}
