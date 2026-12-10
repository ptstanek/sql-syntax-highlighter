<script lang="ts" setup>
  import { ref } from 'vue';
  import { KEYWORDS } from '../types/types';
  const textmodel = ref(' ');

  const highlight = (code: string): string => {
    const highlighted: string = code.split(' ').map((word) => KEYWORDS.includes(word.toUpperCase()) ? '<span style="color: #4e42f5">' + word + '</span>' : word);
    return highlighted.join(' ').concat('|'); // this bar is like a cursor
  };

</script>

<template>
  <v-app>
    <v-app-bar>
      <template v-slot:prepend>
        <v-app-bar-nav-icon> </v-app-bar-nav-icon>
      </template>

      <v-app-bar-title>SQL SYNTAX HIGHLIGHT</v-app-bar-title>
    </v-app-bar>

    <v-main>
      <v-container>
        <p class="font-mono" style="position: absolute; user-select: none" v-html="highlight(textmodel)"></p>
        <textarea v-model="textmodel" class="elevation-1 w-full h-full font-mono" label="SQL" style="color: white; caret-colour: black"></textarea>
      </v-container>
    </v-main>
  </v-app>
</template>
