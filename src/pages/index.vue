<script lang="ts" setup>
  import { ref } from 'vue';
  import { SYNTAX } from '../types/types';
  const textmodel = ref(' ');

  // TODO: Clean this up somehow
  // TODO: More keywords
  // TODO: catching string literals ('') and highlighting the text in red.
  const highlight = (code: string): string => {
    const split: string[] = code.split(' ');

    const highlighted: string[] = split.map((word) => {
      if (SYNTAX.keywords.includes(word.toUpperCase())) { // keywords
        return '<span style="color: #4e42f5">' + word + '</span>';
      } else if (SYNTAX.functions.includes(word.toUpperCase().slice(0, word.indexOf('(')))) { // functions
        return '<span style="color: #f542ef">' + word.slice(0, word.indexOf('(')) + '</span>' + word.slice(word.indexOf('('));
      } else {
        return word;
      }
    });

    // const highlighted: string = code
    //   .split(" ")
    //   .map((word) =>
    //     SYNTAX.keywords.includes(word.toUpperCase())
    //       ? '<span style="color: #4e42f5">' + word + "</span>"
    //       : SYNTAX.functions.includes(word.toUpperCase().slice(0, word.indexOf('(')))
    //         ? '<span style="color: #f542ef">' + word.slice(0, word.indexOf('(')) + "</span>" + word.slice(word.indexOf('('))
    //         : word);
    //   );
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
        <p
          class="font-mono"
          style="position: absolute; user-select: none"
          v-html="highlight(textmodel)"
        ></p>
        <textarea
          v-model="textmodel"
          class="elevation-1 w-full h-full font-mono"
          label="SQL"
          style="color: white; caret-colour: black"
        ></textarea>
      </v-container>
    </v-main>
  </v-app>
</template>
