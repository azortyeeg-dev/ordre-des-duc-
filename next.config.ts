import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Autorise les images factices (picsum.photos) pour next/image.
  // Remplace ou complète par ton propre domaine quand tu ajoutes tes photos.
  images: {
    remotePatterns: [{ protocol: "https", hostname: "picsum.photos" }],
  },
};

export default nextConfig;
