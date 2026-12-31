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
    <img v-if="floating || showNumber" src="@/assets/contacts/whatsapp-button.png" alt="" width="30" height="30" />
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

.whatsapp-floating img {
  width: 56px;
  height: 56px;
}
</style>
