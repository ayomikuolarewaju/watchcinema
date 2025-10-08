import "@/app/(app)/globals.css";
import { ReactNode } from "react";

interface RootLayoutProps {
  children: ReactNode;
}

const LoggerLayout = ({ children }: RootLayoutProps) => {
  return (
    <html>
      <body className="bg-white">{children}</body>;
    </html>
  );
};

export default LoggerLayout;
