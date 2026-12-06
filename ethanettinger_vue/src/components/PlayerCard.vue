<!--
  PLAYERCARD.VUE
  Shows one player's name and stats, plus a button to add or
  remove them from the watchlist. The player comes from PlayerList as a prop.
-->

<template>
  <!-- Adds the "watched" style (gold border) when the player is on the watchlist -->
  <div class="card" :class="{ watched: player.watchlisted }">
    <h2>{{ player.name }}</h2>
    <p class="season">{{ player.season }} season</p>

    <!-- Player stats. toFixed(3) shows 3 decimal places, like 0.316 -->
    <ul class="stats">
      <li><span>AVG</span> {{ player.avg.toFixed(3) }}</li>
      <li><span>OBP</span> {{ player.obp.toFixed(3) }}</li>
      <li><span>SLG</span> {{ player.slg.toFixed(3) }}</li>
      <li><span>OPS</span> {{ player.ops.toFixed(3) }}</li>
      <li><span>RBI</span> {{ player.rbi }}</li>
      <li><span>Exit Velo</span> {{ player.avgExitVelo }} mph</li>
      <li><span>Barrel %</span> {{ player.barrelPct }}%</li>
      <li><span>xwOBA</span> {{ player.xwOBA.toFixed(3) }}</li>
    </ul>

    <!-- Tells App.vue to add/remove this player from the watchlist -->
    <button @click="$emit('toggle-watch', player)">
      {{ player.watchlisted ? '★ On Watchlist' : '☆ Add to Watchlist' }}
    </button>
  </div>
</template>

<script>
export default {
  name: 'PlayerCard',

  // The player passed in from PlayerList
  props: {
    player: { type: Object, required: true },
  },

  // The event sent when the watchlist button is clicked
  emits: ['toggle-watch'],
};
</script>

<style scoped>
/* Flexbox stacks the card contents top to bottom */
.card {
  display: flex;
  flex-direction: column;
  padding: 1rem;
  background: white;
  border-radius: 8px;
  border-top: 4px solid #0c2340;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
}

/* Gold top border for watchlisted players */
.card.watched {
  border-top-color: #e0a100;
}

h2 {
  margin: 0;
  font-size: 1.2rem;
}

.season {
  margin: 0.25rem 0 0.75rem;
  color: #666;
}

/* CSS Grid shows the stats in two columns */
.stats {
  list-style: none;
  padding: 0;
  margin: 0 0 1rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.4rem;
}

/* Small gray stat labels */
.stats span {
  display: block;
  font-size: 0.75rem;
  color: #666;
}

/* Gold button for watchlisted players */
.watched button {
  background: #e0a100;
}

/* Pushes the button to the bottom of the card */
button {
  margin-top: auto;
}
</style>