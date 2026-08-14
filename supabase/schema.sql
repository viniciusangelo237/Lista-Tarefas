-- ==============================================================================
-- Schema SQL para o FlowTask no Supabase
-- Copie e cole este script no SQL Editor do seu projeto Supabase
-- ==============================================================================

-- 1. Criar a tabela tasks
CREATE TABLE IF NOT EXISTS public.tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT,
    category TEXT NOT NULL DEFAULT 'TRABALHO',
    priority TEXT NOT NULL DEFAULT 'MEDIA' CHECK (priority IN ('ALTA', 'MEDIA', 'BAIXA')),
    due_date DATE,
    completed BOOLEAN NOT NULL DEFAULT FALSE,
    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Habilitar Row Level Security (RLS)
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;

-- 3. Política para permitir acesso anônimo/autenticado para demo
CREATE POLICY "Permitir leitura para todos" ON public.tasks
    FOR SELECT USING (true);

CREATE POLICY "Permitir inserção para todos" ON public.tasks
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Permitir atualização para todos" ON public.tasks
    FOR UPDATE USING (true);

CREATE POLICY "Permitir exclusão para todos" ON public.tasks
    FOR DELETE USING (true);

-- 4. Trigger para atualizar o campo updated_at automaticamente
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER on_tasks_updated
    BEFORE UPDATE ON public.tasks
    FOR EACH ROW
    EXECUTE PROCEDURE public.handle_updated_at();
