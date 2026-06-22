CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  code VARCHAR(50) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS stock (
  id SERIAL PRIMARY KEY,
  product_id INTEGER UNIQUE REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMP DEFAULT NOW()
);

INSERT INTO products (code, name, price) VALUES
  ('P001', 'กาแฟดำ 3in1 เนสกาแฟ', 25.00),
  ('P002', 'น้ำดื่มสิงห์ 1.5L', 15.00),
  ('P003', 'ขนมปังแฟร์เวย์สไลด์', 35.00),
  ('P004', 'นมโฟร์โมสต์ 200ml', 12.00),
  ('P005', 'ช็อกโกแลต KitKat 4 แท่ง', 30.00),
  ('P006', 'มาม่าต้มยำกุ้ง', 8.00),
  ('P007', 'เป๊ปซี่กระป๋อง 325ml', 20.00),
  ('P008', 'ผงซักฟอก ATTACK 1kg', 89.00)
ON CONFLICT (code) DO NOTHING;

INSERT INTO stock (product_id, quantity)
SELECT p.id, v.qty
FROM (VALUES
  ('P001'::varchar, 50),
  ('P002', 100),
  ('P003', 30),
  ('P004', 80),
  ('P005', 25),
  ('P006', 200),
  ('P007', 60),
  ('P008', 15)
) AS v(code, qty)
JOIN products p ON p.code = v.code
ON CONFLICT (product_id) DO NOTHING;
