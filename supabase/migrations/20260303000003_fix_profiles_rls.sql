-- ============================================
-- Миграция 3: Исправление RLS для profiles
-- Проблема: "Admin can view all profiles" вызывала
-- infinite recursion, т.к. обращалась к profiles внутри
-- политики на profiles.
-- Решение: использовать auth.jwt() для проверки роли.
-- ============================================

-- Удаляем проблемную политику
DROP POLICY IF EXISTS "Admin can view all profiles" ON profiles;

-- Создаём функцию для безопасного получения роли из JWT
CREATE OR REPLACE FUNCTION public.get_user_role()
RETURNS user_role AS $$
  SELECT role FROM public.profiles WHERE id = auth.uid();
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- Пересоздаём политику: админ видит все профили через security definer функцию
CREATE POLICY "Admin can view all profiles"
  ON profiles FOR SELECT
  USING (
    auth.uid() = id
    OR public.get_user_role() = 'admin'
  );

-- Удаляем дублирующую политику (она теперь поглощена новой)
DROP POLICY IF EXISTS "Users can view own profile" ON profiles;
