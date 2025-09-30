<template>
  <v-container>
    <h1>Sobre / Informações do Sistema</h1>
    <p>Aplicação de exemplo para a Avaliação 1 — Frameworks Modernos (Vue 3 + Vuetify 3)</p>

    <v-card class="pa-4" outlined>
      <div><strong>Versão:</strong> 1.0.0</div>
      <div><strong>Autor(es):</strong> Coloque aqui os nomes e matrículas</div>
      <div class="mt-2"><strong>Estatísticas:</strong></div>
      <div>Quantidade de itens salvos: <strong>{{ count }}</strong></div>
    </v-card>
  </v-container>
</template>

<script>
import { readItems } from '../services/storage'
export default {
  setup() {
    const items = readItems()
    return { count: items.length }
  }
}
</script>
