declare module "react-fast-marquee" {
  import * as React from "react";

  export interface MarqueeProps {
    speed?: number;
    direction?: "left" | "right";
    gradient?: boolean;
    pauseOnHover?: boolean;
    className?: string;
    style?: React.CSSProperties;
  }

  const Marquee: React.FC<React.PropsWithChildren<MarqueeProps>>;
  export default Marquee;
}


