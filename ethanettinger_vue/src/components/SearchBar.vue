<!--
  SEARCHBAR.VUE
  A search box with Search and Clear buttons.
  It sends the search text up to App.vue, which asks the API for matching players.
-->

<template>
  <!-- .prevent stops the page from reloading when the form is submitted -->
  <form class="search-bar" @submit.prevent="$emit('search', text)">
    <input v-model.trim="text" type="text" placeholder="Search by player name..." />
    <button type="submit">Search</button>
    <button type="button" class="clear" @click="clear">Clear</button>
  </form>
</template>

<script>
export default {
  name: 'SearchBar',
  emits: ['search'], // the event this component sends to App.vue

  data() {
    return {
      text: '', // whatever is typed in the search box
    };
  },

  methods: {
    // Empties the box and shows all players again
    clear() {
      this.text = '';
      this.$emit('search', '');
    },
  },
};
</script>

<style scoped>
/* Flexbox puts the input and buttons in one row */
.search-bar {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

/* The input takes up the leftover space */
input {
  flex: 1;
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 1rem;
}

.clear {
  background: #777;
}
</style>