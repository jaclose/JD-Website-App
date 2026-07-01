// Reusable CSS gradient strings for page and hero atmospheres.
/** Named multi-layer gradient backgrounds used across the site. */
export const gradients = {
  bodyAtmosphere:
    "radial-gradient(circle at 50% 0%, rgba(62, 116, 197, 0.18), transparent 30%), radial-gradient(circle at 82% 18%, rgba(127, 168, 217, 0.1), transparent 28%), radial-gradient(circle at 24% 58%, rgba(200, 169, 107, 0.08), transparent 32%), linear-gradient(180deg, #07111D 0%, #0B1726 42%, #09131F 100%)",
  heroAtmosphere:
    "radial-gradient(circle at 56% 18%, rgba(62, 116, 197, 0.24), transparent 22%), radial-gradient(circle at 80% 30%, rgba(127, 168, 217, 0.12), transparent 22%), radial-gradient(circle at 38% 72%, rgba(200, 169, 107, 0.08), transparent 26%), linear-gradient(180deg, rgba(7,17,29,0.66), rgba(7,17,29,0.94))",
  pageBloom:
    "radial-gradient(circle at 15% 15%, rgba(127, 168, 217, 0.14), transparent 30%), radial-gradient(circle at 85% 10%, rgba(200, 169, 107, 0.08), transparent 24%)",
  warmPanel:
    "radial-gradient(circle at 18% 10%, rgba(224, 200, 147, 0.11), transparent 30%), linear-gradient(180deg, rgba(20,38,59,0.82), rgba(10,20,33,0.72))",
};

/** Joins multiple gradient layers into a single CSS value. */
export function composeGradients(...layers: string[]) {
  return layers.join(", ");
}
