import { defineComponent, ref, onReady } from '@vue-mini/core';

defineComponent(() => {
  const greeting = ref('欢迎使用 Vue Mini');

  onReady(() => {
    console.log('ready!');
  });

  return {
    greeting,
  };
});
