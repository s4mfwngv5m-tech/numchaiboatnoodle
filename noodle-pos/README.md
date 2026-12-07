# ระบบร้านก๋วยเตี๋ยวเรือ & ต้มเลือดหมู (Next.js + MongoDB + NextAuth)

## วิธีเริ่มต้นใช้งานบนเครื่อง (MacBook)

1. แตกไฟล์ ZIP นี้จะได้โฟลเดอร์ `noodle-pos`
2. คัดลอกไฟล์ `.env.local.example` แล้วเปลี่ยนชื่อเป็น `.env.local`
3. เปิดไฟล์ `.env.local` แล้วแก้คำว่า `YOUR_PASSWORD` ในบรรทัด `MONGODB_URI` ให้เป็นรหัสผ่านจริงของ MongoDB Atlas
4. เปิด Terminal แล้วเข้าไปในโฟลเดอร์ `noodle-pos`:
   ```bash
   cd ~/Desktop/noodle-pos
   npm install
   npm run dev
   ```
5. เปิดเบราว์เซอร์ไปที่ `http://localhost:3000/api/health` หากขึ้น `"ok": true` แสดงว่าเชื่อมต่อ MongoDB Atlas สำเร็จแล้ว
