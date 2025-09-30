<template>
  <v-container>
    <h1>Cadastro</h1>

    <v-row>
      <v-col cols="12" md="6">
        <ItemForm @save="onSave" @cancel="onCancel" />
      </v-col>

      <v-col cols="12" md="6">
        <h3>Itens atuais</h3>
        <v-list>
          <v-list-item v-for="it in items" :key="it.id">
            <v-list-item-content>
              <v-list-item-title>{{ it.titulo }}</v-list-item-title>
              <v-list-item-subtitle>Gênero: {{ it.genero }} — Nota: {{ it.nota }}</v-list-item-subtitle>
            </v-list-item-content>
          </v-list-item>
        </v-list>
      </v-col>
    </v-row>

    <v-snackbar v-model="snack.show" :timeout="3000">{{ snack.text }}</v-snackbar>
  </v-container>
</template>

<script>
import ItemForm from '../components/ItemForm.vue'
import { readItems, saveItems, genId } from '../services/storage'
import { ref } from 'vue'

export default {
  components: { ItemForm },
  setup() {
    const items = ref(readItems())
    const snack = ref({ show: false, text: '' })

    function onSave(payload) {
      const newItem = { ...payload, id: genId(), _created: Date.now() }
      items.value.push(newItem)
      saveItems(items.value)
      snack.value = { show: true, text: 'Item criado' }
    }
    function onCancel() {
      // nada
    }
    return { items, onSave, onCancel, snack }
  }
}
</script>
