<script setup lang="ts">
import originalLogo from '../assets/header-picture-logo.png';
import originalRoom from '../assets/seating.jpg';
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { content, languages } from '../i18n';
import paths from '../paths.json';
import WhatsAppLink from '../components/WhatsAppLink.vue';

const { locale } = useI18n();
const page = computed(() => content[locale.value as keyof typeof content]);
const portraitSources = process.env.NODE_ENV === 'production'
  ? '/media/erika-360.webp 360w, /media/erika-768.webp 768w, /media/erika-1100.webp 1100w'
  : undefined;
const logo = process.env.NODE_ENV === 'production' ? '/media/logo.webp' : originalLogo;
const room = process.env.NODE_ENV === 'production' ? '/media/room.webp' : originalRoom;
const privacyPath = computed(() => paths[locale.value as keyof typeof paths] + 'privacy/');
const links = computed(() => ({
  services: page.value.services, aboutMe: page.value.aboutTitle,
  work: page.value.work, faq: page.value.faq.nav, contacts: page.value.contactNav
}));
</script>

<template>
  <header>
    <div class="wrap bar">
      <a href="#top" class="logo"><img :src="logo" width="476" height="181" alt="TeoPath"></a>
      <button aria-controls="navigation" aria-expanded="false">{{ page.menu }} <span aria-hidden="true">☰</span></button>
      <nav id="navigation">
        <a v-for="(label,id) in links" :key="id" :href="'#'+id">{{ label }}</a>
      </nav>
      <div class="languages" role="group" :aria-label="page.language">
        <a v-for="(label, code) in languages" :key="code" :lang="code" :hreflang="code"
           :href="paths[code]" :aria-current="code===locale ? 'page' : undefined"
           :aria-label="code.toUpperCase() + ' – ' + label" :title="label">{{ code.toUpperCase() }}</a>
      </div>
    </div>
  </header>
  <main id="top">
    <div class="sand">
      <section class="wrap hero">
        <div>
          <div class="name">{{ page.name }}</div>
          <h1>{{ page.title }}</h1>
          <p class="lead">{{ page.intro }}</p>
          <p>{{ page.offer }}</p>
          <p class="first-call">{{ page.firstCall }}</p>
          <div class="actions"><WhatsAppLink /><a href="#contacts">{{ page.contact }} ↓</a></div>
        </div>
        <img class="portrait" :srcset="portraitSources" sizes="(max-width:760px) 44vw, (max-width:1244px) 29vw, 364px" src="../assets/profile-image-1.jpeg" :alt="page.name" width="1366" height="2048" fetchpriority="high">
      </section>
    </div>
    <section id="services" class="wrap">
      <h2>{{ page.services }}</h2>
      <div class="cards">
        <details v-for="(topic,i) in page.topics" :key="i">
          <summary><span class="index">0{{ i+1 }}</span><strong>{{ topic.title }}</strong>
            <span class="preview">{{ topic.preview }}</span>
          </summary>
          <p v-for="line in topic.body" :key="line">{{ line }}</p>
        </details>
      </div>
    </section>
    <div class="sand">
      <section id="aboutMe" class="wrap split">
        <div><h2>{{ page.aboutTitle }}</h2><p v-for="line in page.about" :key="line">{{ line }}</p></div>
        <aside>
          <h3>{{ page.members }}</h3>
          <strong lang="en">{{ page.bps[0] }}</strong>
          <ul lang="en"><li v-for="item in page.bps.slice(1)" :key="item">{{ item }}</li></ul>
          <strong>{{ page.college }}</strong>
          <ul><li v-for="item in page.fields" :key="item">{{ item }}</li></ul>
        </aside>
      </section>
    </div>
    <section class="wrap" id="work">
      <img class="room" :src="room" :alt="page.room" loading="lazy" width="1024" height="236">
      <div class="split methods">
        <h2>{{ page.work }}</h2>
        <div><p v-for="line in page.methods" :key="line">{{ line }}</p></div>
      </div>
      <h2>{{ page.why }}</h2>
      <ul class="reasons">
        <li v-for="item in page.reasons" :key="item"><strong>{{ item.split(': ')[0] }}</strong> · {{ item.split(': ')[1] }}</li>
      </ul>
    </section>
    <div class="sand">
      <section id="faq" class="wrap split methods-faq" aria-labelledby="faq-title">
        <div>
          <h2 id="faq-title">{{ page.faq.title }}</h2>
          <p class="lead">{{ page.faq.intro }}</p>
          <WhatsAppLink />
        </div>
        <div>
          <details v-for="(item,index) in page.faq.items" :key="index">
            <summary>{{ item.question }}</summary>
            <p>{{ item.answer }}</p>
          </details>
        </div>
      </section>
    </div>
    <section id="contacts">
      <div class="wrap">
        <h2>{{ page.start }}</h2><p>{{ page.closing }}</p>
        <p><a :href="privacyPath">{{ page.privacy }}</a></p>
        <WhatsAppLink />
        <div class="actions"><WhatsAppLink show-number /><a href="mailto:era@teopath.com">era@teopath.com</a><a href="https://www.instagram.com/teopath/">Instagram ↗</a></div>
      </div>
    </section>
  </main>
  <footer>© TeoPath · {{ page.name }}
    <div><a :href="privacyPath">{{ page.privacy }}</a></div>
  </footer>
  <WhatsAppLink floating />
</template>

<style src="../page.css"></style>
