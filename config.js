// Configuração pública do app. Nunca coloque aqui chaves privadas (service_role, secret, ANTHROPIC_API_KEY).
export default {
  // Vazio: tudo fica salvo só neste aparelho. Preenchido: o app pede senha ao abrir. Veja docs/SUPABASE.md.
  supabase: { url: 'https://tmuxtncmmbdvhqwamcek.supabase.co', anonKey: 'sb_publishable_wAWsbjE0Zm86w1TEA9_Tcg_pz9iX8Jr' },
  // Com um e-mail aqui, a tela de entrada pede só a senha. Este arquivo é público: use um e-mail inventado.
  loginEmail: '',
  // 'servidor' = server.mjs neste computador; 'supabase' = função closet-ai (para o site publicado)
  ai: 'supabase',
  // false quando a pasta assets/textures/tattoos não for publicada
  tattoos: false,
};