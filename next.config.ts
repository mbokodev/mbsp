import type { NextConfig } from "next";
const config: NextConfig = {
 output: "standalone",
 async redirects() { return [{ source: "/mbsp", destination: "/", permanent: true }]; },
};
export default config;
