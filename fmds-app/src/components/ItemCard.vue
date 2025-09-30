<template>
  <v-card class="ma-3" outlined>
    <v-card-title>
      <div>
        <div class="text-subtitle-1">{{ item.titulo }}</div>
        <div class="text-caption">Gênero: {{ item.genero }}</div>
      </div>
      <v-spacer></v-spacer>
      <div class="text-h6">{{ item.nota ?? '-' }}</div>
    </v-card-title>

    <v-card-actions>
      <v-btn small variant="outlined" @click="$emit('edit', item)">Editar</v-btn>
      <v-btn small color="error" variant="outlined" @click="$emit('delete', item)">Excluir</v-btn>
    </v-card-actions>
  </v-card>
</template>

<script>
export default {
  name: 'ItemCard',
  props: {
    item: { type: Object, required: true }
  }
}
</script>
