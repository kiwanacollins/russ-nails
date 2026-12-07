import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/payload-client";
import { services } from "@/lib/static-content";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
  const products = await getProducts();

  const paths = [
    "",
    "/services",
    "/gallery",
    "/products",
    "/contact",
    ...services.map((service) => `/services/${service.slug}`),
    ...products.map((product) => `/products/${product.slug}`),
  ];

  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
