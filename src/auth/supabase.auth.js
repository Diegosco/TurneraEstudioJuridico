// src/auth/supabase.auth.js
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient('https://tcoigcvdyhylxoffpcbm.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRjb2lnY3ZkeWh5bHhvZmZwY2JtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDk5MjMwOTgsImV4cCI6MjA2NTQ5OTA5OH0.HYtBipzS0y_5GsO8wNp-U4g0QGRA8QPJbohqaa2np9U');