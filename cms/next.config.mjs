import { withPayload } from "@payloadcms/next/withPayload";

const nextConfig = {
  output: "standalone",
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [{ source: "/", destination: "/admin", permanent: false }];
  },
};


export default withPayload(nextConfig);
