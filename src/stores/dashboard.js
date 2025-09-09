import { defineStore } from 'pinia';
import { reactive, toRaw } from 'vue';
import { cloneDeep, isEqual } from 'lodash';
// import { supabase } from '../supabase'; // Your Supabase client instance

export const useDashboardStore = defineStore('dashboard', {
  state: () => ({
    currentDashboard: reactive({
      widgets: []
    }),
    savedDashboard: null
  }),
  getters: {
    isDirty(state) {
      return !isEqual(toRaw(state.currentDashboard), state.savedDashboard);
    }
  },
  actions: {
    loadDashboard(dashboardConfig) {
      this.currentDashboard = reactive(dashboardConfig);
      this.savedDashboard = cloneDeep(dashboardConfig);
    },
    addWidget(newWidget) {
      this.currentDashboard.widgets.push(newWidget);
    },
    updateWidgetView(widgetId, viewData) {
      const widget = this.currentDashboard.widgets.find(w => w.id === widgetId);
      if (widget) {
        Object.assign(widget.view, viewData);
      }
    },
    saveDashboard() {
      this.savedDashboard = cloneDeep(this.currentDashboard);

    },

    subscribeToChanges() {
      supabase
        .from('widgets')
        .on('*', payload => {
          const widgetId = payload.old?.id || payload.new?.id;

          const index = this.currentDashboard.widgets.findIndex(w => w.id === widgetId);

          if (payload.eventType === 'INSERT') {
            if (index === -1) {
              this.currentDashboard.widgets.push(payload.new);
            }
          } else if (payload.eventType === 'UPDATE') {
            if (index !== -1) {
              Object.assign(this.currentDashboard.widgets[index], payload.new);
            }
          } else if (payload.eventType === 'DELETE') {
            if (index !== -1) {
              this.currentDashboard.widgets.splice(index, 1);
            }
          }
        })
        .subscribe();
    }
  }
});

// Here, the isDirty getter is the hero. It's a simple, reliable check that automatically updates whenever the currentDashboard state changes. The savedDashboard is our reference point for the last known "clean" state.

