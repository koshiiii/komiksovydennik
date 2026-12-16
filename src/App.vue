<script setup lang="ts"></script>

<template>
  <v-app>
    <v-app-bar title="Komiksový denník">
      <v-btn to="/">Domov</v-btn>
      <v-btn to="/about">O projekte</v-btn>
    </v-app-bar>
    <v-main>
      <v-container>
        <RouterView />
      </v-container>
    </v-main>
  </v-app>
</template>
