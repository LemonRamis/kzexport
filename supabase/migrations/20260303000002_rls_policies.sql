-- ============================================
-- Миграция 2: Row Level Security (RLS) + Триггер
-- ============================================

-- ===== Включаем RLS =====
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE lots ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE calculator_configs ENABLE ROW LEVEL SECURITY;

-- ===== PROFILES =====

-- Пользователь видит только свой профиль
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

-- Пользователь может редактировать только свой профиль
CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- Админ видит все профили
CREATE POLICY "Admin can view all profiles"
  ON profiles FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  );

-- ===== LOTS =====

-- Публичное чтение каталога (анонимные + авторизованные)
CREATE POLICY "Public can read lots"
  ON lots FOR SELECT
  TO anon, authenticated
  USING (true);

-- Admin и Manager могут управлять лотами
CREATE POLICY "Admin and manager can insert lots"
  ON lots FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role IN ('admin', 'manager')
    )
  );

CREATE POLICY "Admin and manager can update lots"
  ON lots FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role IN ('admin', 'manager')
    )
  );

CREATE POLICY "Admin can delete lots"
  ON lots FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- ===== ORDERS =====

-- Клиент видит только свои заказы, админ — все
CREATE POLICY "Clients see own orders, admin sees all"
  ON orders FOR SELECT
  USING (
    auth.uid() = client_id
    OR EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Клиент может создавать заказы только на себя
CREATE POLICY "Clients can create own orders"
  ON orders FOR INSERT
  WITH CHECK (auth.uid() = client_id);

-- Админ и менеджер могут обновлять заказы
CREATE POLICY "Admin and manager can update orders"
  ON orders FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role IN ('admin', 'manager')
    )
  );

-- ===== CALCULATOR_CONFIGS =====

-- Публичное чтение конфигов калькулятора
CREATE POLICY "Public can read calculator configs"
  ON calculator_configs FOR SELECT
  TO anon, authenticated
  USING (true);

-- Только админ может изменять конфиги
CREATE POLICY "Admin can manage calculator configs"
  ON calculator_configs FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- ===== ТРИГГЕР: Автоматическое создание профиля =====

CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', '')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();
