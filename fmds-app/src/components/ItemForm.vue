<template>
  <v-card>
    <v-card-title>{{ isEdit ? 'Editar item' : 'Novo item' }}</v-card-title>
    <v-card-text>
      <v-form ref="formRef" v-model="valid">
        <v-text-field label="Título" v-model="local.titulo" :rules="[r => !!r || 'Obrigatório']" />
        <v-text-field label="Gênero" v-model="local.genero" />
        <v-text-field label="Nota (0-10)" v-model="local.nota" type="number" :rules="[r => r === '' || (r >=0 && r <=10) || '0-10']" />
      </v-form>
    </v-card-text>
    <v-card-actions>
      <v-btn variant="outlined" @click="$emit('cancel')">Cancelar</v-btn>
      <v-btn :disabled="!valid" @click="submit" color="primary">{{ isEdit ? 'Salvar' : 'Adicionar' }}</v-btn>
    </v-card-actions>
  </v-card>
</template>

<script>
import { ref, reactive, watch } from 'vue'

export default {
  name: 'ItemForm',
  props: {
    modelValue: { type: Object, default: null } // edit: receives item
  },
  emits: ['update:modelValue', 'save', 'cancel'],
  setup(props, { emit }) {
    const formRef = ref(null)
    const valid = ref(true)

    const local = reactive({
      id: null,
      titulo: '',
      genero: '',
      nota: ''
    })

    const isEdit = ref(false)

    watch(
      () => props.modelValue,
      (v) => {
        if (v) {
          local.id = v.id
          local.titulo = v.titulo
          local.genero = v.genero
          local.nota = v.nota
          isEdit.value = true
        } else {
          local.id = null
          local.titulo = ''
          local.genero = ''
          local.nota = ''
          isEdit.value = false
        }
      },
      { immediate: true }
    )

    function submit() {
      // valida title mínimo
      if (!local.titulo) return
      emit('save', { ...local })
    }

    return { formRef, valid, local, submit, isEdit }
  }
}
</script>
