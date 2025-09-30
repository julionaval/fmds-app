<template>
  <v-app>
    <v-app-bar app color="primary" dark>
      <v-toolbar-title @click="$router.push('/')">Biblioteca FMDS</v-toolbar-title>
      <v-spacer></v-spacer>
      <v-btn text @click="$router.push('/')">Home</v-btn>
      <v-btn text @click="$router.push('/cadastro')">Cadastro</v-btn>
      <v-btn text @click="$router.push('/sobre')">Sobre</v-btn>
    </v-app-bar>

    <v-main class="pa-4">
      <router-view />
    </v-main>
  </v-app>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
/* estilos mínimos */
html, body, #app {
  height: 100%;
  margin: 0;
}
</style>
