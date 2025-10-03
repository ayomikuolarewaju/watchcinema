import "../../app/(app)/globals.css";

const LoggerLayout = ({ children }) => {
  return (
    <html>
      <body className="bg-white">{children}</body>;
    </html>
  );
};

export default LoggerLayout;
