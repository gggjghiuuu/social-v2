import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://vyoaqluxztkomgfphqpe.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ5b2FxbHV4enRrb21nZnBocXBlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTcwMDkxMjgsImV4cCI6MjA3MjU4NTEyOH0.TcmNweOjtLbXqQUksNaVIsTzzPMf-RnqjsxV5_GlF0Y";

export const supabase = createClient(supabaseUrl, supabaseKey);

// "CRUD"
