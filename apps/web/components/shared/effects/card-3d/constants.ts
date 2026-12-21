export const CARD_VARIANTS = {
  compact: {
    glareIntensity: 0.6,
    parallaxIntensity: 0.01,
    rotationIntensity: 2,
    thickness: 4,
  },
  standard: {
    glareIntensity: 0.8,
    parallaxIntensity: 0,
    rotationIntensity: 3,
    thickness: 10,
  },
  text: {
    glareIntensity: 0.8,
    parallaxIntensity: 0,
    rotationIntensity: 2,
    thickness: 8,
  },
};

export type CardVariant = keyof typeof CARD_VARIANTS;
