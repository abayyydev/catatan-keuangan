import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.cashflow",
  appName: "Cash Flow",
  webDir: "out",
  server: {
    url: "https://catatan-keuangan-snowy-nine.vercel.app/",
    cleartext: true,
  },
};

export default config;
