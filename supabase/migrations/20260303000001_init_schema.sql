-- ============================================
-- Миграция 1: Базовая схема данных
-- Таблицы: profiles, lots, orders
-- ============================================

-- 1. ENUM типы
CREATE TYPE user_role AS ENUM ('admin', 'manager', 'client');
CREATE TYPE auction_source AS ENUM ('copart', 'iaai');
CREATE TYPE order_status AS ENUM (
  'bidding',
  'won',
  'shipping_usa',
  'ocean_transit',
  'customs_kz',
  'delivered_almaty'
);

-- 2. Таблица profiles (расширение auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role user_role NOT NULL DEFAULT 'client',
  phone VARCHAR(20),
  full_name VARCHAR(255),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

COMMENT ON TABLE profiles IS 'Профили пользователей, расширение auth.users';

-- 3. Таблица lots (каталог авто с аукционов)
CREATE TABLE lots (
  vin VARCHAR(17) PRIMARY KEY,
  make VARCHAR(100) NOT NULL,
  model VARCHAR(100) NOT NULL,
  year INT NOT NULL CHECK (year >= 1980 AND year <= 2030),
  auction_source auction_source NOT NULL,
  current_bid NUMERIC(12, 2),
  images TEXT[] DEFAULT '{}',
  engine_volume_l NUMERIC(3, 1),
  fuel_type VARCHAR(50),
  color VARCHAR(50),
  mileage_km INT,
  description TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

COMMENT ON TABLE lots IS 'Каталог автомобилей с аукционов Copart/IAAI';

-- 4. Таблица orders (заказы клиентов)
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  vin VARCHAR(17) NOT NULL REFERENCES lots(vin),
  status order_status NOT NULL DEFAULT 'bidding',
  total_price_kzt NUMERIC(14, 2),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

COMMENT ON TABLE orders IS 'Заказы клиентов на покупку и доставку авто';

-- 5. Таблица calculator_configs (конфиги калькулятора)
CREATE TABLE calculator_configs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key VARCHAR(100) UNIQUE NOT NULL,
  value NUMERIC NOT NULL,
  description TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

COMMENT ON TABLE calculator_configs IS 'Конфигурация ставок для калькулятора растаможки';

-- Начальные значения для калькулятора
INSERT INTO calculator_configs (key, value, description) VALUES
  ('freight_usd', 1500, 'Стоимость фрахта (морская доставка) в USD'),
  ('customs_duty_pct', 15, 'Таможенная пошлина в процентах'),
  ('vat_pct', 12, 'НДС в процентах'),
  ('utilization_fee_kzt', 540000, 'Утилизационный сбор в тенге'),
  ('registration_fee_kzt', 25000, 'Сбор за первичную регистрацию в тенге'),
  ('usa_logistics_usd', 500, 'Логистика по территории США в USD');

-- 6. Индексы для производительности
CREATE INDEX idx_lots_make_model ON lots(make, model);
CREATE INDEX idx_lots_year ON lots(year);
CREATE INDEX idx_lots_is_active ON lots(is_active) WHERE is_active = true;
CREATE INDEX idx_orders_client_id ON orders(client_id);
CREATE INDEX idx_orders_status ON orders(status);

-- 7. Функция обновления updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Триггеры updated_at
CREATE TRIGGER set_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER set_lots_updated_at
  BEFORE UPDATE ON lots
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER set_orders_updated_at
  BEFORE UPDATE ON orders
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
