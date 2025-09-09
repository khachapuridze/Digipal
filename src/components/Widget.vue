<template>
  <div class="widget-container">
    <h3>Widget ID: {{ widgetData.id }}</h3>
    <View :view-data="widgetData.view" :widget-id="widgetData.id" />
  </div>
</template>

<script setup>
import View from './View.vue';
defineProps({
  widgetData: { type: Object, required: true }
});
</script>