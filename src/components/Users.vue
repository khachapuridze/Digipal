

<template>
  <div class="view-container">
    <p>Current User Name: - {{  username }}</p>
    <button @click="updateUsername">Change userName</button>
  </div>
</template>

<script>
import { computed } from 'vue';
import { storeToRefs } from 'pinia'
import { useUserStore } from '../stores/user'

export default {
  setup() {
    const userStore = useUserStore();
    const { username, email, isAdmin } = storeToRefs(userStore) // Solution one
    const usernameComputed = computed(() => userStore.username) // solution two


    function updateUsername() {
      userStore.setUsername('newUsername')
      console.log(username.value, usernameComputed.value)
    }

    return {
      username,
      email,
      isAdmin,
      updateUsername,
    }
  }
}
</script>