<script setup lang="ts">
import { ROUTE_NAMES } from '@/app/router/route-names'
import { publicAsset } from '@/shared/utils'
import { KButton, KIcon, KIconTile, KSectionTitle, KTag } from '@/ui'
</script>

<template>
  <main class="kindergarten-page">
    <section class="kindergarten-hero">
      <div class="hero-copy">
        <KTag tone="english" size="sm">
          幼儿园 · 启蒙阶段
        </KTag>
        <h1>幼儿园探索小站</h1>
        <p>从孩子熟悉的故事、声音和游戏开始，轻松发现新知识。这里会逐步收录适合幼儿园阶段的启蒙课程。</p>
      </div>
      <div class="hero-partners" aria-label="英语启蒙故事伙伴 Skye 和 Ryder">
        <img :src="publicAsset('images/characters/paw-patrol/skye.png')" alt="Skye">
        <div>
          <span>今天的故事搭档</span>
          <strong>Skye &amp; Ryder</strong>
          <small>一起出发去字母森林</small>
        </div>
        <img :src="publicAsset('images/characters/paw-patrol/ryder.png')" alt="Ryder">
      </div>
    </section>

    <section class="course-section">
      <KSectionTitle
        eyebrow="启蒙课程"
        title="幼儿园的两门大课程"
        description="英语启蒙和故事表演并列呈现，各自有独立的学习内容与课程路线。"
        tone="star"
      />

      <div class="kindergarten-courses">
        <article class="course-card english-course-card">
          <div class="course-icon">
            <KIconTile icon="translate" tone="english" size="lg" />
            <span class="course-letter" aria-hidden="true">Aa</span>
          </div>
          <div class="course-copy">
            <KTag tone="english" size="sm">
              幼儿园课程 · 英语启蒙
            </KTag>
            <h2>英语字母训练营</h2>
            <p>从 A 开始，跟着 Skye 和 Ryder 完成苹果救援故事：找到 A 路牌、听出 apple 的开头音，再向 Ryder 报告任务结果。</p>
            <ul class="course-highlights">
              <li><KIcon name="speaker" size="xs" /> 标准英语发音</li>
              <li><KIcon name="puzzle" size="xs" /> 听说互动闯关</li>
              <li><KIcon name="map" size="xs" /> A → Z 顺序探索</li>
            </ul>
          </div>
          <KButton :to="{ name: ROUTE_NAMES.kindergartenEnglish }" tone="english" size="lg">
            进入英语启蒙
            <KIcon name="arrow-right" size="sm" />
          </KButton>
        </article>

        <article class="course-card story-course-card">
          <div class="course-icon">
            <KIconTile icon="microphone" tone="language" size="lg" />
            <span class="course-letter story-mark" aria-hidden="true">读</span>
          </div>
          <div class="course-copy">
            <KTag tone="language" size="sm">
              幼儿园课程 · 故事表演
            </KTag>
            <h2>故事表演</h2>
            <p>第一课《两只老鼠比胆子》：看漫画、练台词，和伙伴一起演。</p>
          </div>
          <KButton :to="{ name: ROUTE_NAMES.kindergartenStory }" tone="language" size="lg">
            开始第一课
            <KIcon name="arrow-right" size="sm" />
          </KButton>
        </article>
      </div>
    </section>
  </main>
</template>

<style scoped>
.kindergarten-page {
  display: grid;
  gap: 32px;
  color: #2c4142;
}
.kindergarten-hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(260px, 0.78fr);
  gap: 24px;
  align-items: center;
  overflow: hidden;
  padding: clamp(22px, 4vw, 36px);
  border: 2px solid #d6e8e2;
  border-radius: 30px;
  background:
    radial-gradient(circle at 90% 15%, rgb(255 255 255 / 76%) 0 2px, transparent 3px) 0 0 / 25px 25px,
    linear-gradient(120deg, #fffdf6 0%, #f1f8eb 58%, #e3f2ed 100%);
  box-shadow:
    0 4px 0 rgb(42 76 74 / 7%),
    0 18px 42px -30px rgb(31 66 67 / 36%);
}
.hero-copy h1 {
  margin: 13px 0 8px;
  color: #215760;
  font:
    700 clamp(29px, 4vw, 40px)/1.15 'ZCOOL KuaiLe',
    'Noto Sans SC',
    sans-serif;
}
.hero-copy p {
  max-width: 590px;
  margin: 0;
  color: #687c76;
  font-size: 14px;
  line-height: 1.8;
}
.hero-partners {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 144px;
  padding: 18px;
  border: 1px solid #d8e8dd;
  border-radius: 24px;
  background: rgb(255 255 255 / 76%);
}
.hero-partners img {
  width: 72px;
  height: 72px;
  border: 4px solid #fff;
  border-radius: 21px;
  object-fit: cover;
  box-shadow: 0 4px 12px rgb(42 82 75 / 13%);
}
.hero-partners div {
  display: grid;
  gap: 4px;
  text-align: center;
}
.hero-partners span,
.hero-partners small {
  color: #89958a;
  font-size: 10px;
}
.hero-partners strong {
  color: #34746c;
  font:
    700 18px 'Baloo 2',
    sans-serif;
}
.course-section {
  display: grid;
  gap: 16px;
}
.kindergarten-courses {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}
.course-card {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 18px;
  align-items: start;
  padding: 20px;
  border: 2px solid #dce6dd;
  border-radius: 25px;
  background: #fffdf8;
  box-shadow:
    0 4px 0 rgb(42 76 74 / 7%),
    0 15px 32px -28px rgb(31 66 67 / 38%);
}
.english-course-card {
  border-color: #cde2dc;
}
.story-course-card {
  border-color: #eadfc8;
  background: linear-gradient(145deg, #fffdf8, #fff9ee);
}
.english-course-card {
  min-height: 100%;
}
.course-icon {
  position: relative;
}
.course-letter {
  position: absolute;
  right: -12px;
  bottom: -10px;
  padding: 3px 8px;
  border: 2px solid white;
  border-radius: 12px;
  background: #f4cf74;
  color: #775421;
  font:
    700 15px 'Baloo 2',
    sans-serif;
}
.course-copy h2 {
  margin: 9px 0 5px;
  color: #285a60;
  font:
    700 23px/1.3 'ZCOOL KuaiLe',
    'Noto Sans SC',
    sans-serif;
}
.course-copy p {
  max-width: 700px;
  margin: 0;
  color: #708079;
  font-size: 13px;
  line-height: 1.75;
}
.course-highlights {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 15px;
  margin: 13px 0 0;
  padding: 0;
  color: #528079;
  font-size: 11px;
  list-style: none;
}
.course-highlights li {
  display: flex;
  align-items: center;
  gap: 5px;
}
.course-card > :last-child {
  grid-column: 1 / -1;
  align-self: end;
}
@media (max-width: 760px) {
  .kindergarten-hero {
    grid-template-columns: 1fr;
  }
  .hero-partners {
    min-height: 120px;
  }
  .kindergarten-courses {
    grid-template-columns: 1fr;
  }
  .course-card {
    min-height: 0;
  }
  .course-card > :last-child {
    justify-self: start;
  }
}
@media (max-width: 480px) {
  .hero-partners img {
    width: 60px;
    height: 60px;
  }
  .course-card {
    gap: 15px;
    padding: 17px;
  }
  .course-copy h2 {
    font-size: 20px;
  }
}
</style>
