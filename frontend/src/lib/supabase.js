import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://osxzcuuwvhdzzanvbbvp.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9zeHpjdXV3dmhkenphbnZiYnZwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzcxMDYwMDgsImV4cCI6MjA5MjY4MjAwOH0.FIyF4S55dkTtcpWTiNNH1bX3UxxckGxYNUoF7wZlvBc";

export const supabase = createClient(
    supabaseUrl,
    supabaseAnonKey
);