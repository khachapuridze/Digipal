import { defineStore } from 'pinia';

export const useUserStore = defineStore('user', {
  state: () => ({
    username: 'digipal',
    email: 'digipal@example.com',
    isAdmin: false
  }),

  actions: {
    setUsername(newUsername) {
      this.username = newUsername;
    },
    setEmail(newEmail) {
      this.email = newEmail;
    },
    setAdminStatus(status) {
      this.isAdmin = status;
    },
  }
});