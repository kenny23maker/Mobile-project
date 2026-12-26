// Supabase ne baca gresku nego je vraca u odgovoru, pa je ovde bacamo sami.
export async function run(query) {
  const { data, error } = await query;
  if (error) throw error;
  return data;
}
