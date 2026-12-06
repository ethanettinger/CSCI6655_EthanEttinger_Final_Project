<!--
  PLAYERLIST.VUE
  Receives the list of players from App.vue (as a prop) and shows
  one PlayerCard for each player in a grid.
-->

<template>
  <!-- Shown when the search matches nobody -->
  <p v-if="players.length === 0" class="empty">No players found.</p>

  <!-- One card per player. Each player is passed to PlayerCard as a prop -->
  <div v-else class="player-grid">
    <PlayerCard
      v-for="player in players"
      :key="player._id"
      :player="player"
      @toggle-watch="$emit('toggle-watch', $event)"
    />
  </div>
</template>

<script>
import PlayerCard from './PlayerCard.vue';

export default {
  name: 'PlayerList',
  components: { PlayerCard },

  // Data passed in from App.vue
  props: {
    players: { type: Array, required: true },
  },

  // Passes the watchlist click from PlayerCard up to App.vue
  emits: ['toggle-watch'],
};
</script>

<style scoped>
/* CSS Grid: fits as many 250px+ cards per row as the screen allows.
   On a phone this becomes one card per row. */
.player-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1rem;
}

.empty {
  text-align: center;
}
</style>