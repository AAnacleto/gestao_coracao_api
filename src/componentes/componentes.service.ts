import { Injectable } from '@nestjs/common';
import { getSupabaseClient } from '../lib/supabase';

@Injectable()
export class ComponentesService {
  private supabase = getSupabaseClient();

  private usuariosReais(query) {
    return query
      .not('nome_completo', 'ilike', '%teste%')
      .not('nome_completo', 'ilike', '%test%');
  }

   async listarPreInscritos() {
    let query = this.supabase
      .from('componentes')
      .select('*')
      .eq('status', 'pre-inscrito')
      .order('nome_completo', { ascending: true });

    query = this.usuariosReais(query);

    const { data, error } = await query;

    if (error) {
      throw new Error(error.message);
    }

    return data;
  }

  // 🔢 TOTAL DE INSCRITOS REAIS
  async totalPreInscritos() {
    let query = this.supabase
      .from('componentes')
      .select('id', { count: 'exact', head: true })
      .eq('status', 'pre-inscrito');

    query = this.usuariosReais(query);

    const { count, error } = await query;

    if (error) {
      throw new Error(error.message);
    }

    return count;
  }

  // 👩 DAMAS REAIS
  async listarDamas() {
    let query = this.supabase
      .from('componentes')
      .select('*')
      .eq('status', 'pre-inscrito')
      .eq('genero', 'dama')
      .order('nome_completo', { ascending: true });

    query = this.usuariosReais(query);

    const { data, error } = await query;

    if (error) {
      throw new Error(error.message);
    }

    return data;
  }

  // 🤵 CAVALEIROS REAIS
  async listarCavaleiros() {
    let query = this.supabase
      .from('componentes')
      .select('*')
      .eq('status', 'pre-inscrito')
      .eq('genero', 'cavalheiro')
      .order('nome_completo', { ascending: true });

    query = this.usuariosReais(query);

    const { data, error } = await query;

    if (error) {
      throw new Error(error.message);
    }

    return data;
  }

  async totalDamas() {
  let query = this.supabase
    .from('componentes')
    .select('id', { count: 'exact', head: true })
    .eq('status', 'pre-inscrito')
    .eq('genero', 'dama');

  query = this.usuariosReais(query);

  const { count, error } = await query;

  if (error) {
    throw new Error(error.message);
  }

  return count;
}

// 🤵 TOTAL DE CAVALEIROS REAIS
async totalCavaleiros() {
  let query = this.supabase
    .from('componentes')
    .select('id', { count: 'exact', head: true })
    .eq('status', 'pre-inscrito')
    .eq('genero', 'cavalheiro');

  query = this.usuariosReais(query);

  const { count, error } = await query;

  if (error) {
    throw new Error(error.message);
  }

  return count;
}
}
