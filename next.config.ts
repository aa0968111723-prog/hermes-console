import type { NextConfig } from "next";
import path from "node:path";

const isDemoBuild = process.env.NEXT_PUBLIC_DEMO_MODE === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "standalone",
  outputFileTracingRoot: process.cwd(),
  serverExternalPackages: ["pg"],
  // 社團名冊／活動資料不進任何函式的檔案追蹤（.nft.json／standalone）
  outputFileTracingExcludes: {
    "*": ["data/**", "./data/**"],
  },
  // 示範 build：data/zenclub、data/tamkang 的 JSON import 一律換成空殼，資料內容不會被打包進 .next
  webpack: (config, { webpack }) => {
    if (isDemoBuild) {
      // 示範 build 不寫 webpack 持久快取（快取會保存原始碼裡的 data/ import 路徑字串）
      config.cache = false;
      config.plugins.push(
        new webpack.NormalModuleReplacementPlugin(
          /[\\/]data[\\/](zenclub|tamkang)[\\/][^\\/]+\.json$/,
          (resource: { request: string }) => {
            console.log("[demo] replaced data import:", resource.request);
            resource.request = path.resolve(process.cwd(), "lib/demo/empty-data.json");
          },
        ),
      );
    }
    return config;
  },
  // 示範 build 用不寫 tsbuildinfo 的 tsconfig（tsbuildinfo 會記錄 data/*.json 檔名）
  ...(isDemoBuild ? { typescript: { tsconfigPath: "tsconfig.demo.json" } } : {}),
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(self), geolocation=()",
          },
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline'" +
              (process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : "") +
              "; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://*.canva.com https://*.googleusercontent.com; connect-src 'self'; font-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
