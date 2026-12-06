<!--
  APP.VUE (root component)
  The main page of the app. It gets the players from the Express API,
  handles searching and the watchlist button, and passes the players
  down to PlayerList to be displayed.
-->

<template>
  <!-- Page title -->
  <header>
    <h1>StatcastHub</h1>
    <p>2026 MLB hitters from Baseball Savant</p>
  </header>

  <main>
    <!-- Search box. When the user searches, run searchPlayers() -->
    <SearchBar @search="searchPlayers" />

    <!-- Shown while waiting for the API -->
    <p v-if="loading" class="message">Loading players...</p>

    <!-- Shown if the API request fails -->
    <div v-else-if="error" class="message error">
      <p>{{ error }}</p>
      <button @click="fetchPlayers">Retry</button>
    </div>

    <!-- The player cards. "players" is passed down as a prop -->
    <PlayerList v-else :players="players" @toggle-watch="toggleWatch" />
  </main>
</template>

<script>
import SearchBar from './components/SearchBar.vue';
import PlayerList from './components/PlayerList.vue';

// Address of the deployed Express API (no slash at the end)
const API_URL = 'http://localhost:3000';

export default {
  name: 'App',
  components: { SearchBar, PlayerList },

  // Data this page keeps track of
  data() {
    return {
      players: [], // players from the API
      search: '', // current search text
      loading: false, // true while waiting for the API
      error: '', // error message to show, if any
    };
  },

  // Runs once when the page first loads
  created() {
    this.fetchPlayers();
  },

  methods: {
    // Gets players from the API.
    // No search = all players (GET /api). With a search = matching players only.
    async fetchPlayers() {
      this.loading = true;
      this.error = '';
      try {
        const url = this.search
          ? `${API_URL}/api/players?search=${encodeURIComponent(this.search)}`
          : `${API_URL}/api`;
        const res = await fetch(url);
        if (!res.ok) throw new Error(`Server responded with ${res.status}`);
        this.players = await res.json(); // save the players so they show on screen
      } catch (err) {
        this.error = 'Could not load players. Please try again.';
      } finally {
        this.loading = false; // hide the loading message either way
      }
    },

    // Runs when SearchBar sends a search
    searchPlayers(text) {
      this.search = text;
      this.fetchPlayers();
    },

    // Adds or removes a player from the watchlist.
    // Sends a PUT request so the change is saved in MongoDB.
    async toggleWatch(player) {
      try {
        const res = await fetch(`${API_URL}/api/players/${player._id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ watchlisted: !player.watchlisted }), // flip true/false
        });
        if (!res.ok) throw new Error(`Server responded with ${res.status}`);
        const updated = await res.json();

        // Replace the old player with the updated one so the card changes
        this.players = this.players.map((p) => (p._id === updated._id ? updated : p));
      } catch (err) {
        alert('Could not update the watchlist. Please try again.');
      }
    },
  },
};
</script>

<!-- Styles for the whole app  -->
<style>
body {
  margin: 0;
  font-family: Arial, Helvetica, sans-serif;
  background: #f2f4f7;
  color: #1c2430;
}

header {
  background: #0c2340;
  color: white;
  text-align: center;
  padding: 1.5rem 1rem;
}

header h1 {
  margin: 0;
}

header p {
  margin: 0.25rem 0 0;
  opacity: 0.8;
}

/* Centers the content and keeps it from getting too wide */
main {
  max-width: 1100px;
  margin: 0 auto;
  padding: 1.5rem 1rem;
}

button {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 6px;
  background: #0c2340;
  color: white;
  font-size: 0.95rem;
  cursor: pointer;
}

/* Loading and error messages */
.message {
  text-align: center;
  font-size: 1.1rem;
  margin-top: 2rem;
}

.error {
  color: #c8102e;
}
</style>