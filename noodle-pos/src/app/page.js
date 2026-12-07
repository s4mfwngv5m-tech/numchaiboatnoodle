export default function HomePage() {
  return (
    <main
      style={{
        maxWidth: 640,
        margin: "40px auto",
        padding: 24,
        fontFamily: "sans-serif",
        backgroundColor: "#ffffff",
        borderRadius: 12,
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
      }}
    >
      <h1 style={{ marginTop: 0 }}>ระบบร้านก๋วยเตี๋ยวเรือ & ต้มเลือดหมู</h1>
      <p>โครงสร้างเริ่มต้น Next.js + MongoDB Atlas + NextAuth พร้อมใช้งานแล้ว</p>
      <ul>
        <li>
          ทดสอบเชื่อมฐานข้อมูลได้ที่{" "}
          <a href="/api/health">/api/health</a>
        </li>
        <li>
          เส้นทางระบบยืนยันตัวตน NextAuth อยู่ที่{" "}
          <a href="/api/auth/session">/api/auth/session</a>
        </li>
      </ul>
    </main>
  );
}
