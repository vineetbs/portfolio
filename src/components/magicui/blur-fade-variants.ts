import { Variants } from "framer-motion";

export type BlurFadeVariant = {
  hidden: { y: number; opacity?: number; filter?: string };
  visible: { y: number; opacity?: number; filter?: string };
};

export function createBlurFadeVariants(yOffset: number, blur: string): Variants {
  return {
    hidden: { y: yOffset, opacity: 0, filter: `blur(${blur})` },
    visible: { y: 0, opacity: 1, filter: "blur(0px)" },
  };
}
