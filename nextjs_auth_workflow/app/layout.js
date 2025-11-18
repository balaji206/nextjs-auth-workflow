// Root layout shared across the entire application.
// The Provider will eventually be added here.
// Placeholder only.
import { Providers } from "@/utils/provider";

import "../styles/globals.css";

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <Providers>
          {children}
          </Providers>
      </body>
    </html>
  );
}
