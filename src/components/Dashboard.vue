<template>
  <div class="dashboard-container">
    <h1 class="title">My Dashboard</h1>
    <button v-if="isDirty" @click="dashboardStore.saveDashboard" class="save-button">
      Save Changes
    </button>

    <div class="widgets-container">
      <Widget
        v-for="widget in currentDashboard.widgets"
        :key="widget.id"
        :widget-data="widget"
      />
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { useDashboardStore } from '../stores/dashboard';
import Widget from './Widget.vue';

const dashboardStore = useDashboardStore();
const { isDirty, currentDashboard } = storeToRefs(dashboardStore);

onMounted(() => {
  dashboardStore.loadDashboard({
    widgets: [
      { id: 'widget-1', type: 'chart', view: { dateRange: 'last 7 days' } },
      { id: 'widget-2', type: 'table', view: { dateRange: 'last 30 days' } }
    ]
  });
});
// onMounted(() => {
//   dashboardStore.subscribeToChanges();
// });
</script>

<!-- The Dashboard Component: This is the top-level container. It only needs to know one thing: if the isDirty flag is true. If so, it displays a "Save" button. -->
<!-- This approach centralizes all state management, avoids props all over used )), and makes your components clean and focused. The entire application reacts automatically when the state changes, making it robust and easy to maintain. 
 I had similiar issue for old code in our project but this approach is good solution -->