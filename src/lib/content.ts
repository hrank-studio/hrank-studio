import pages from "@/data/pages.json";

export function getService(slug: string) {
  const service = pages.serviceDetails.find((item) => item.slug === slug);
  if (!service) throw new Error(`Missing configured service: ${slug}`);
  return service;
}
