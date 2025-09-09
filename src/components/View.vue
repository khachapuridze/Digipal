<template>
  <div class="view-container">
    <p>Current Date Range: {{ viewData.dateRange }}</p>
    <button @click="changeDateRange">Change to last 90 days</button>
  </div>
</template>

<script setup>
import { useDashboardStore } from '../stores/dashboard';

const props = defineProps({
  viewData: { type: Object, required: true },
  widgetId: { type: String, required: true }
});

const dashboardStore = useDashboardStore();

function changeDateRange() {
  dashboardStore.updateWidgetView(props.widgetId, { dateRange: 'last 90 days' });
}
</script>