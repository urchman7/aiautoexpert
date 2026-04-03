import { createClient } from '@supabase/supabase-js';

// Use placeholders to prevent the app from crashing if secrets are not set yet.
// The form submission will fail gracefully until the real keys are added to the Secrets panel.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://pnjnltxthvuaktbqdnit.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBuam5sdHh0aHZ1YWt0YnFkbml0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUyMDYyNTEsImV4cCI6MjA5MDc4MjI1MX0.Q3ijoGG7zAGUUTGOcbTji31Zt38Mo8mywoOQit-39Ck';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
