<script setup lang="ts">
import { ref, onMounted } from 'vue'

interface User {
  [key: string]: unknown
}

const users = ref<User[]>([])
const columns = ref<string[]>([])
const loading = ref(true)
const error = ref<string | null>(null)

const newName = ref('')
const submitting = ref(false)
const formError = ref<string | null>(null)
const formSuccess = ref(false)

async function loadUsers() {
  loading.value = true
  error.value = null
  try {
    const response = await fetch('api/users')
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }
    const data: User[] = await response.json()
    users.value = data
    if (data.length > 0) {
      columns.value = Object.keys(data[0])
    }
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Okänt fel'
  } finally {
    loading.value = false
  }
}

async function addUser() {
  formError.value = null
  formSuccess.value = false
  submitting.value = true
  try {
    const response = await fetch('api/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newName.value }),
    })
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }
    newName.value = ''
    formSuccess.value = true
    await loadUsers()
  } catch (err) {
    formError.value = err instanceof Error ? err.message : 'Okänt fel'
  } finally {
    submitting.value = false
  }
}

onMounted(async () => {
  try {
    await loadUsers()
  } catch (err) {
    // loadUsers sets its own error
  }
})
</script>

<template>
  <div class="users-table-wrapper">
    <h2>Lägg till användare</h2>

    <form class="add-form" @submit.prevent="addUser">
      <label for="name">Namn</label>
      <input
        id="name"
        v-model="newName"
        type="text"
        placeholder="Ange namn"
        required
        :disabled="submitting"
      />
      <button type="submit" :disabled="submitting || !newName.trim()">
        {{ submitting ? 'Sparar...' : 'Lägg till' }}
      </button>
    </form>
    <p v-if="formSuccess" class="status success">Användaren skapades!</p>
    <p v-if="formError" class="status error">Fel: {{ formError }}</p>

    <h2>Användare</h2>

    <p v-if="loading" class="status">Laddar...</p>
    <p v-else-if="error" class="status error">Fel: {{ error }}</p>
    <p v-else-if="users.length === 0" class="status">Inga användare hittades.</p>

    <table v-else>
      <thead>
        <tr>
          <th v-for="col in columns" :key="col">{{ col }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(user, index) in users" :key="index">
          <td v-for="col in columns" :key="col">{{ user[col] }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.users-table-wrapper {
  padding: 2rem;
  max-width: 900px;
  margin: 0 auto;
}

h2 {
  font-size: 1.4rem;
  margin-bottom: 1rem;
  color: var(--text-h, #08060d);
}

.status {
  color: var(--text, #6b6375);
  font-style: italic;
}

.status.error {
  color: #c0392b;
  font-style: normal;
}

.status.success {
  color: #27ae60;
  font-style: normal;
}

.add-form {
  display: flex;
  gap: 0.75rem;
  align-items: flex-end;
  flex-wrap: wrap;
  margin-bottom: 0.5rem;
}

.add-form label {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  font-size: 0.9rem;
  color: var(--text-h, #08060d);
  font-weight: 500;
}

.add-form input {
  padding: 0.5rem 0.75rem;
  border: 1px solid var(--border, #e5e4e7);
  border-radius: 6px;
  font-size: 0.95rem;
  font-family: inherit;
  color: var(--text-h, #08060d);
  background: var(--bg, #fff);
  min-width: 220px;
}

.add-form input:focus {
  outline: 2px solid var(--accent, #aa3bff);
  outline-offset: 1px;
}

.add-form button {
  padding: 0.5rem 1.25rem;
  background-color: var(--accent, #aa3bff);
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 0.95rem;
  font-family: inherit;
  cursor: pointer;
  transition: opacity 0.15s;
}

.add-form button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.95rem;
  box-shadow: var(--shadow, 0 2px 8px rgba(0, 0, 0, 0.08));
  border-radius: 8px;
  overflow: hidden;
}

thead {
  background-color: var(--accent, #aa3bff);
  color: #fff;
}

th {
  text-align: left;
  padding: 0.75rem 1rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: capitalize;
}

tbody tr {
  border-bottom: 1px solid var(--border, #e5e4e7);
  transition: background-color 0.15s;
}

tbody tr:last-child {
  border-bottom: none;
}

tbody tr:hover {
  background-color: var(--accent-bg, rgba(170, 59, 255, 0.05));
}

td {
  padding: 0.65rem 1rem;
  color: var(--text, #6b6375);
}
</style>

