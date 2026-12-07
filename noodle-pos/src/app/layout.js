export const metadata = {
  title: "ระบบร้านก๋วยเตี๋ยวเรือ & ต้มเลือดหมู",
  description: "POS & KDS Next.js + MongoDB + NextAuth",
};

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body style={{ margin: 0, backgroundColor: "#f8fafc", color: "#0f172a" }}>
        {children}
      </body>
    </html>
  );
}
