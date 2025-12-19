import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ddjsdsghvbtugbedorlq.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRkanNkc2dodmJ0dWdiZWRvcmxxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjYxNTU3MTYsImV4cCI6MjA4MTczMTcxNn0.d9i02aubguxLHDk7XA2tQf4R7XP6RyjMgGk-GDbkhNQ';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
