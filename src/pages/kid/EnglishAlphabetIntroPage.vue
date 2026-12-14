<script setup lang="ts">
import { ROUTE_NAMES } from '@/app/router/route-names'
import { publicAsset } from '@/shared/utils'
import { KButton, KTag } from '@/ui'

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
</script>

<template>
  <main class="english-outline">
    <section class="intro-hero">
      <div class="hero-copy">
        <KTag tone="english" size="sm">
          幼儿园英语启蒙 · 字母专题
        </KTag>
        <h1>英语字母训练营</h1>
        <p class="hero-lead">
          先认识字母，再跟着每个字母的小故事听一听、说一说。
        </p>
        <div class="hero-story">
          <img :src="publicAsset('images/characters/paw-patrol/skye.png')" alt="Skye，字母救援队长">
          <div>
            <strong>Skye 的字母任务</strong>
            <p>一阵大风把野餐苹果吹进字母森林。Ryder 留在营地指挥，Skye 按 A 路牌飞去果园；你来操作声音雷达，帮他们把苹果送回野餐篮。</p>
          </div>
          <img class="ryder" :src="publicAsset('images/characters/paw-patrol/ryder.png')" alt="Ryder">
        </div>
        <div class="learning-route">
          <span>学习路线</span>
          <strong>A → B → C → … → Z</strong>
          <small>学会一个，再解锁下一个</small>
        </div>
      </div>
      <div class="hero-art" aria-hidden="true">
        <div class="sun" />
        <div class="hill hill-back" />
        <div class="hill hill-front" />
        <span class="apple apple-one">🍎</span>
        <span class="apple apple-two">🍎</span>
        <div class="big-letter">
          A<span>a</span>
        </div>
        <span class="sound-bubble">apple · /æ/</span>
      </div>
    </section>

    <section class="alphabet-section">
      <div class="section-heading">
        <div>
          <span class="section-eyebrow">LETTER MAP</span>
          <h2>字母探险路线</h2>
        </div>
        <span class="unlock-count">已开放 <b>1</b> / 26</span>
      </div>

      <div class="letter-row" aria-label="A 到 Z 字母进度">
        <RouterLink
          :to="{ name: ROUTE_NAMES.kindergartenEnglishAlphabetASample }"
          class="letter-node available"
          aria-label="开始学习字母 A"
        >
          <span>A</span>
          <small>开始</small>
        </RouterLink>
        <button
          v-for="letter in alphabet.slice(1)"
          :key="letter"
          class="letter-node locked"
          type="button"
          disabled
          :aria-label="`字母 ${letter} 尚未解锁`"
        >
          <span>{{ letter }}</span>
          <small aria-hidden="true">🔒</small>
        </button>
      </div>

      <RouterLink
        :to="{ name: ROUTE_NAMES.kindergartenEnglishAlphabetASample }"
        class="first-lesson-card"
      >
        <div class="first-lesson-badge">
          A
        </div>
        <div class="first-lesson-copy">
          <span class="lesson-order">第一站 · LETTER A</span>
          <h3>苹果救援小队</h3>
          <p>找 A 路牌 → 用雷达找出 apple 和 ant → 向 Ryder 报告 A 的字母名与开头音。</p>
        </div>
        <span class="lesson-arrow" aria-hidden="true">→</span>
      </RouterLink>

      <div class="outline-footer">
        <span>每课围绕一个字母和一个故事任务</span>
        <KButton
          :to="{ name: ROUTE_NAMES.kindergartenEnglishAlphabetASample }"
          tone="english"
        >
          开始 A 字母课 <span aria-hidden="true">→</span>
        </KButton>
      </div>
    </section>
  </main>
</template>

<style scoped>
.english-outline {
  --english: #267c91;
  --english-deep: #165d70;
  color: #2c4142;
}
.intro-hero {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(260px, 0.85fr);
  gap: 26px;
  align-items: center;
  overflow: hidden;
  padding: clamp(20px, 4vw, 36px);
  border: 2px solid #d6e8e2;
  border-radius: 30px;
  background: linear-gradient(120deg, #fffdf6 0%, #f2f8ed 58%, #e4f3f0 100%);
  box-shadow:
    0 4px 0 rgb(42 76 74 / 7%),
    0 18px 42px -30px rgb(31 66 67 / 36%);
}
.hero-copy h1 {
  margin: 13px 0 6px;
  color: #215760;
  font:
    700 clamp(29px, 4vw, 42px)/1.12 'ZCOOL KuaiLe',
    'Noto Sans SC',
    sans-serif;
}
.hero-lead {
  max-width: 520px;
  margin: 0;
  color: #687c76;
  font-size: 15px;
  line-height: 1.8;
}
.hero-story {
  display: flex;
  align-items: center;
  gap: 13px;
  margin-top: 23px;
  padding: 12px 14px;
  border: 1px solid #e1e9da;
  border-radius: 18px;
  background: rgb(255 255 255 / 78%);
}
.hero-story > img {
  flex: 0 0 auto;
  width: 55px;
  height: 55px;
  border: 3px solid #fff;
  border-radius: 15px;
  object-fit: cover;
  box-shadow: 0 3px 9px rgb(45 81 73 / 12%);
}
.hero-story .ryder {
  width: 45px;
  height: 45px;
}
.hero-story div {
  flex: 1;
  min-width: 0;
}
.hero-story strong {
  color: #356961;
  font-size: 13px;
}
.hero-story p {
  margin: 4px 0 0;
  color: #718079;
  font-size: 12px;
  line-height: 1.65;
}
.learning-route {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 9px;
  margin-top: 16px;
  color: #819187;
  font-size: 11px;
}
.learning-route strong {
  color: #438c85;
  font:
    700 14px 'Baloo 2',
    sans-serif;
  letter-spacing: 0.08em;
}
.learning-route small {
  color: #9a9d89;
  font-size: 10px;
}
.hero-art {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 260px;
  overflow: hidden;
  border: 1.5px solid #d0e7df;
  border-radius: 27px;
  background: linear-gradient(180deg, #9ed9ec 0%, #e0f2e7 70%, #c5e2b7 71%);
}
.sun {
  position: absolute;
  top: 26px;
  right: 35px;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #ffe194;
  box-shadow: 0 0 0 10px rgb(255 225 141 / 22%);
}
.hill {
  position: absolute;
  bottom: -52px;
  width: 80%;
  height: 132px;
  border-radius: 50% 50% 0 0;
}
.hill-back {
  left: -17%;
  background: #9cc987;
  transform: rotate(-8deg);
}
.hill-front {
  right: -25%;
  bottom: -67px;
  background: #79ba81;
  transform: rotate(7deg);
}
.big-letter {
  z-index: 1;
  color: #fffdf1;
  font:
    700 145px/0.85 'Baloo 2',
    sans-serif;
  text-shadow:
    0 5px 0 #4f9c98,
    0 10px 20px rgb(35 99 96 / 17%);
  transform: rotate(-6deg);
}
.big-letter span {
  margin-left: 10px;
  color: #ffdc94;
  font-size: 88px;
}
.apple {
  position: absolute;
  z-index: 2;
  font-size: 31px;
  filter: drop-shadow(0 3px 0 rgb(157 88 37 / 16%));
  animation: bob 2.4s ease-in-out infinite;
}
.apple-one {
  top: 32%;
  left: 15%;
}
.apple-two {
  right: 15%;
  bottom: 29%;
  animation-delay: 0.7s;
}
.sound-bubble {
  position: absolute;
  z-index: 2;
  bottom: 20px;
  left: 50%;
  padding: 7px 12px;
  border: 2px solid #fff;
  border-radius: 999px;
  background: #fffaf0;
  color: #36827e;
  font:
    700 13px 'Baloo 2',
    sans-serif;
  white-space: nowrap;
  box-shadow: 0 3px 0 rgb(45 89 77 / 9%);
  transform: translateX(-50%) rotate(-2deg);
}
.alphabet-section {
  margin-top: 23px;
  padding: clamp(18px, 3vw, 26px);
  border: 2px solid #e4e8db;
  border-radius: 27px;
  background: #fffdf8;
  box-shadow: 0 3px 0 rgb(42 76 74 / 6%);
}
.section-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;
}
.section-eyebrow {
  color: #87a09a;
  font:
    700 10px 'Baloo 2',
    sans-serif;
  letter-spacing: 0.18em;
}
.section-heading h2 {
  margin: 4px 0 0;
  color: #315b5d;
  font:
    700 23px 'ZCOOL KuaiLe',
    'Noto Sans SC',
    sans-serif;
}
.unlock-count {
  padding: 7px 11px;
  border: 1px solid #e8e5d5;
  border-radius: 999px;
  background: #fbf8ec;
  color: #878d7d;
  font-size: 11px;
}
.unlock-count b {
  color: #288397;
  font:
    700 16px 'Baloo 2',
    sans-serif;
}
.letter-row {
  display: grid;
  grid-template-columns: repeat(13, minmax(0, 1fr));
  gap: 7px;
}
.letter-node {
  display: grid;
  place-items: center;
  gap: 1px;
  min-width: 0;
  min-height: 56px;
  padding: 5px 2px;
  border: 1.5px solid #e4e9df;
  border-radius: 13px;
  background: #fafbf5;
  color: #82908a;
  text-decoration: none;
}
.letter-node span {
  font:
    700 17px 'Baloo 2',
    sans-serif;
}
.letter-node small {
  min-height: 10px;
  color: #a6aca0;
  font-size: 8px;
}
.letter-node.available {
  border-color: #8dc2b4;
  background: #eaf6ee;
  color: #247b77;
  box-shadow: 0 3px 0 #d0e7d8;
  transition: 0.18s ease;
}
.letter-node.available:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 0 #d0e7d8;
}
.letter-node.available small {
  color: #5f9e82;
  font-weight: 700;
}
.letter-node.locked {
  opacity: 0.62;
  cursor: not-allowed;
}
.first-lesson-card {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-top: 18px;
  padding: 15px 17px;
  border: 1.5px solid #dce9df;
  border-radius: 20px;
  background: linear-gradient(100deg, #f2f8ed, #fff9e9);
  color: inherit;
  text-decoration: none;
  transition: 0.18s ease;
}
.first-lesson-card:hover {
  border-color: #9bc8b5;
  box-shadow: 0 4px 0 #e1eddf;
  transform: translateY(-2px);
}
.first-lesson-badge {
  display: grid;
  place-items: center;
  flex: 0 0 52px;
  height: 52px;
  border: 3px solid #fff;
  border-radius: 16px;
  background: #5ba99c;
  color: white;
  font:
    700 28px 'Baloo 2',
    sans-serif;
  box-shadow: 0 3px 0 #41867e;
}
.first-lesson-copy {
  flex: 1;
  min-width: 0;
}
.lesson-order {
  color: #7e9b8c;
  font:
    700 9px 'Baloo 2',
    sans-serif;
  letter-spacing: 0.13em;
}
.first-lesson-copy h3 {
  margin: 2px 0 3px;
  color: #315e59;
  font:
    700 17px 'ZCOOL KuaiLe',
    'Noto Sans SC',
    sans-serif;
}
.first-lesson-copy p {
  margin: 0;
  color: #79867d;
  font-size: 11px;
  line-height: 1.6;
}
.lesson-arrow {
  color: #52958b;
  font:
    700 27px 'Baloo 2',
    sans-serif;
  transition: transform 0.18s ease;
}
.first-lesson-card:hover .lesson-arrow {
  transform: translateX(4px);
}
.outline-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-top: 17px;
  color: #9aa195;
  font-size: 11px;
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0) rotate(-3deg);
  }
  50% {
    transform: translateY(-5px) rotate(4deg);
  }
}
@media (max-width: 760px) {
  .intro-hero {
    grid-template-columns: 1fr;
  }
  .hero-art {
    min-height: 210px;
  }
  .big-letter {
    font-size: 115px;
  }
  .big-letter span {
    font-size: 72px;
  }
  .letter-row {
    grid-template-columns: repeat(7, minmax(0, 1fr));
  }
  .outline-footer {
    flex-wrap: wrap;
  }
}
@media (max-width: 430px) {
  .hero-story {
    gap: 9px;
    padding: 10px;
  }
  .hero-story > img {
    width: 44px;
    height: 44px;
  }
  .hero-story .ryder {
    width: 36px;
    height: 36px;
  }
  .section-heading h2 {
    font-size: 21px;
  }
  .letter-node {
    min-height: 49px;
    border-radius: 10px;
  }
  .letter-node span {
    font-size: 15px;
  }
  .first-lesson-card {
    gap: 10px;
    padding: 12px;
  }
  .first-lesson-badge {
    flex-basis: 44px;
    height: 44px;
    font-size: 24px;
  }
  .first-lesson-copy p {
    font-size: 10px;
  }
}
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
  }
}
</style>
