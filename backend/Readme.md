# json

- raw เหมือนพ่อค้าเอาเมล็ดมาให้
- standard เหมือนมาตรฐานเราว่าเมล็ดที่เอามาอยู่เกณไหน

## MethodURLDescription

- GET http://localhost:5000/ Test server
- GET http://localhost:5000/api/standard ดึง list standard
- POST http://localhost:5000/api/history สร้าง inspection
- GET http://localhost:5000/api/history ดึง history list (option: pagination)
- GET http://localhost:5000/api/history/:id ดึง inspection เดี่ยว
- PUT http://localhost:5000/api/history/:id อัปเดต Note / optional fields
- DELETE http://localhost:5000/api/history/:id ลบ inspection
