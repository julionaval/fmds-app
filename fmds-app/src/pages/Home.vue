<template>
  <v-container>
    <v-row align="center">
      <v-col cols="8">
        <h1>Biblioteca — itens</h1>
      </v-col>
      <v-col cols="4" class="text-right">
        <v-btn color="primary" @click="$router.push('/cadastro')">Novo item</v-btn>
        <v-btn variant="outlined" @click="clearAll">Limpar todos</v-btn>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12" md="6">
        <v-text-field v-model="search" label="Buscar por título" />
      </v-col>
      <v-col cols="12" md="3">
        <v-select :items="genres" label="Filtrar por gênero" v-model="filterGenre" clearable />
      </v-col>
      <v-col cols="12" md="3">
        <v-select :items="['Mais recente','Maior nota']" v-model="order" label="Ordenar" />
      </v-col>
    </v-row>

    <v-row>
      <v-col v-for="item in displayed" :key="item.id" cols="12" sm="6" md="4">
        <ItemCard :item="item" @edit="openEdit" @delete="confirmDelete" />
      </v-col>
    </v-row>

    <!-- Dialog de edição -->
    <v-dialog v-model="dialogEdit" width="600">
      <ItemForm :model-value="editing" @save="saveEdit" @cancel="dialogEdit=false" />
    </v-dialog>

    <!-- Snackbar -->
    <v-snackbar v-model="snackbar.show" :timeout="3000">{{ snackbar.text }}</v-snackbar>

    <!-- Confirma exclusão -->
    <v-dialog v-model="confirmShow" width="400">
      <v-card>
        <v-card-title>Confirma exclusão?</v-card-title>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn variant="outlined" @click="confirmShow=false">Cancelar</v-btn>
          <v-btn color="error" @click="doDelete">Excluir</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script>
import { ref, computed } from 'vue'
import ItemCard from '../components/ItemCard.vue'
import ItemForm from '../components/ItemForm.vue'
import { readItems, saveItems } from '../services/storage'
import { genId } from '../services/storage'

export default {
  components: { ItemCard, ItemForm },
  setup() {
    const items = ref(readItems())
    const search = ref('')
    const filterGenre = ref(null)
    const order = ref(null)

    const dialogEdit = ref(false)
    const editing = ref(null)
    const confirmShow = ref(false)
    const toDelete = ref(null)
    const snackbar = ref({ show: false, text: '' })

    function persist() {
      saveItems(items.value)
    }

    const genres = computed(() => {
      const s = new Set(items.value.map(i => i.genero).filter(Boolean))
      return Array.from(s)
    })

    const displayed = computed(() => {
      let list = items.value.slice()
      if (search.value) {
        list = list.filter(i => i.titulo.toLowerCase().includes(search.value.toLowerCase()))
      }
      if (filterGenre.value) list = list.filter(i => i.genero === filterGenre.value)
      if (order.value === 'Mais recente') {
        list.sort((a,b) => (b._created||0) - (a._created||0))
      } else if (order.value === 'Maior nota') {
        list.sort((a,b) => (b.nota || 0) - (a.nota || 0))
      }
      return list
    })

    function openEdit(item) {
      editing.value = { ...item }
      dialogEdit.value = true
    }

    function saveEdit(payload) {
      if (payload.id) {
        const idx = items.value.findIndex(i => i.id === payload.id)
        if (idx >= 0) {
          items.value[idx] = { ...items.value[idx], ...payload }
          snackbar.value = { show: true, text: 'Item atualizado' }
        }
      } else {
        const newItem = { ...payload, id: genId(), _created: Date.now() }
        items.value.push(newItem)
        snackbar.value = { show: true, text: 'Item criado' }
      }
      persist()
      dialogEdit.value = false
      editing.value = null
    }

    function confirmDelete(item) {
      toDelete.value = item
      confirmShow.value = true
    }

    function doDelete() {
      if (!toDelete.value) return
      items.value = items.value.filter(i => i.id !== toDelete.value.id)
      persist()
      snackbar.value = { show: true, text: 'Item removido' }
      confirmShow.value = false
      toDelete.value = null
    }

    function clearAll() {
      if (!confirm(`Deseja realmente limpar todos os itens?`)) return
      items.value = []
      persist()
      snackbar.value = { show: true, text: 'Todos os itens removidos' }
    }

    // Caso queira criar novo a partir da lista
    function createQuick() {
      const newItem = { id: genId(), titulo: 'Novo item', genero: '', nota: '', _created: Date.now() }
      items.value.push(newItem)
      persist()
    }

    return {
      items, search, filterGenre, order, displayed, genres,
      dialogEdit, editing, openEdit, saveEdit, confirmDelete, doDelete, confirmShow,
      snackbar, clearAll, createQuick
    }
  }
}
</script>
