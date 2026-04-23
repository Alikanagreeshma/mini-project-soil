import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://jxwsflmjzgwvxxduniez.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp4d3NmbG1qemd3dnh4ZHVuaWV6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYyNTgxNjEsImV4cCI6MjA5MTgzNDE2MX0.D7AfXlRt7Rklm12S9m0Jsg4Xw1OrejhqDuXyFnkGyDo'

export const supabase = createClient(supabaseUrl, supabaseKey)

