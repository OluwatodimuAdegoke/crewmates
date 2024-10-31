import { createClient } from "@supabase/supabase-js";

const URL = "https://djmejdzbvnxzxojbnhep.supabase.co";
const API_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRqbWVqZHpidm54enhvamJuaGVwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzAyNDkxMzgsImV4cCI6MjA0NTgyNTEzOH0.zRi8VvJX30rl6j0WIWvmR6KvEgaWzK3oxDRM1ubrMkA";
const supabase = createClient(URL, API_KEY);

export default supabase;
