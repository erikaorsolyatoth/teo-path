<script lang="ts">
export default {
  props: { floating: Boolean, showNumber: Boolean },
  setup: () => ({ number: '447947572606' }),
};
</script>

<template>
  <a
    :href="'https://wa.me/' + number"
    target="_blank"
    rel="noopener noreferrer"
    :class="floating ? 'whatsapp-floating' : showNumber ? 'whatsapp-contact' : 'whatsapp-button'"
    :aria-label="floating ? $t('whatsapp') : undefined"
  >
    <svg v-if="floating || showNumber" width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="16" fill="#087654"/>
      <path d="M7 25l1.4-5A10 10 0 1 1 12 24Z" fill="none" stroke="white" stroke-width="1.7" stroke-linejoin="round"/>
      <path fill="white" d="M12 10q-3 1-1 5 2 5 8 7 3 0 3-3l-3.5-2-1.6 1.8q-3-1.3-4-4.1l1.6-1.3L13 10Z"/>
    </svg>
    <strong v-if="showNumber">WhatsApp: +{{ number }}</strong>
    <template v-else-if="!floating">{{ $t('whatsapp') }}</template>
  </a>
</template>

<style scoped>
.whatsapp-button, .whatsapp-floating, .whatsapp-contact {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.whatsapp-button {
  background: #086347;
  color: white;
  padding: 0.65rem 1rem;
  border-radius: 0.5rem;
  text-decoration: none;
  font-weight: 600;
}

.whatsapp-button:hover, .whatsapp-button:focus-visible {
  background: #054432;
  text-decoration: underline;
}

.whatsapp-floating {
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 1000;
  border-radius: 50%;
  background: white;
  box-shadow: 0 4px 8px rgb(0 0 0 / 25%);
}

.whatsapp-floating svg {
  width: 56px;
  height: 56px;
}
</style>
