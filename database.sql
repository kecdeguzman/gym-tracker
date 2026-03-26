CREATE TABLE IF NOT EXISTS public.user_routines (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  routines jsonb DEFAULT '{}'::jsonb,
  updated_at timestamp with time zone DEFAULT now(),
  CONSTRAINT user_routines_user_id_key UNIQUE (user_id)
);

-- Enable Row Level Security (RLS) to ensure users only see their own data
ALTER TABLE public.user_routines ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users can view their own routines"
ON public.user_routines FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own routines"
ON public.user_routines FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own routines"
ON public.user_routines FOR UPDATE
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);
