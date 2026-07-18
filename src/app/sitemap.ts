import type { MetadataRoute } from "next"
import { APP_URL } from "@/config"

export default function sitemap(): MetadataRoute.Sitemap {
  const publicRoutes = [
    "",
    "/features",
    "/business-categories",
    "/pricing",
    "/demo",
    "/about",
    "/contact",
    "/help",
    "/privacy",
    "/terms",
    "/login",
    "/register",
    "/forgot-password",
  ]

  return publicRoutes.map((route) => ({
    url: `${APP_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }))
}
