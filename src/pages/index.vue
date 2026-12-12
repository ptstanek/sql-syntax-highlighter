<script lang="ts" setup>
  import { ref } from 'vue';
  import { SYNTAX } from '../types/types';
  const textmodel = ref(' ');

  // TODO: Clean this up somehow
  // TODO: More keywords
  // TODO: catching string literals ('') and highlighting the text in red.
  const highlight = (code: string): string => {
    const split: string[] = code.split(' ');

    // split the word by (
    // check each substring and see if it's in the functions list
    // apply the styling to the words
    // join the array into a string again

    const highlighted: string[] = split.map((word) => {
      if (SYNTAX.keywords.includes(word.toUpperCase())) { // keywords
        return '<span style="color: #4e42f5">' + word + '</span>';
      } else {
        const subsplit: string[] = word.split(/\(/); // terrible work
        return subsplit.map((s) => 
          SYNTAX.functions.includes(s) ? s = '<span style="color: #f542ef">' + s + '</span>' : s
        ).join('(');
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
