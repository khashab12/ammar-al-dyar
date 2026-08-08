import type { NextConfig } from "next";

// The project lives on F: while Next writes its telemetry config to C:\Users\...\AppData.
// Next's atomic rename across drives fails with EXDEV on Windows, which kills `next dev`.
// Disabling telemetry skips that write entirely.
process.env.NEXT_TELEMETRY_DISABLED = "1";

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
