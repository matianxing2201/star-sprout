<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'

import { ListenButton } from '@/features/audio'
import { publicAsset } from '@/shared/utils'
import { KButton, KTag } from '@/ui'

type Step = 0 | 1 | 2 | 3 | 4
type LetterOption = 'A' | 'B' | 'C'
type WordId = 'apple' | 'ant' | 'ball'
type FinalOption = 'separate' | 'same'

const router = useRouter()
const steps = ['救援任务', '认识 A 和 a', '听声音找伙伴', '最后挑战', '任务完成']
const step = ref<Step>(0)
const storyRoute = [
  { place: '字母森林入口', task: '找到 A 路牌', icon: '🪧' },
  { place: '苹果果园', task: '锁定苹果伙伴', icon: '🍎' },
  { place: '野餐营地', task: '报告字母声音', icon: '📻' },
]
const storyBeats = [
  {
    speaker: 'Ryder',
    role: '救援指挥员',
    image: 'images/characters/paw-patrol/ryder.png',
    line: 'Skye 到森林入口了！地图上标着大写 A。找到 A 路牌，她才能沿着正确的小路飞去果园。',
  },
  {
    speaker: 'Skye',
    role: '果园搜寻员',
    image: 'images/characters/paw-patrol/skye.png',
    line: '我顺着 A 路牌到果园啦！雷达听见 apple、ant 和 ball。请帮我找出开头声音和 apple 一样的伙伴。',
  },
  {
    speaker: 'Ryder',
    role: '营地接应员',
    image: 'images/characters/paw-patrol/ryder.png',
    line: '苹果都装上车啦！回野餐营地前，告诉我：字母名 A 和 apple 开头的声音一样吗？',
  },
]

const letters: LetterOption[] = ['B', 'A', 'C']
const pickedLetter = ref<LetterOption | null>(null)
const letterFeedback = ref<'idle' | 'hint' | 'correct'>('idle')
const letterAttempts = ref(0)

const words: Array<{ id: WordId, word: string, icon: string, clip: string }> = [
  { id: 'apple', word: 'apple', icon: '🍎', clip: 'english-alphabet-a-apple' },
  { id: 'ball', word: 'ball', icon: '⚽', clip: 'english-alphabet-a-ball' },
  { id: 'ant', word: 'ant', icon: '🐜', clip: 'english-alphabet-a-ant' },
]
const pickedWords = ref<WordId[]>([])
const soundFeedback = ref<'idle' | 'hint' | 'correct'>('idle')
const soundAttempts = ref(0)

const finalOptions: Array<{ id: FinalOption, title: string, description: string }> = [
  { id: 'separate', title: '名字和声音分开记', description: '字母名 A /eɪ/；apple 里的 A 发短音 /æ/' },
  { id: 'same', title: '名字和声音总是一样', description: 'A 和 apple 里的开头音完全一样' },
]
const pickedFinal = ref<FinalOption | null>(null)
const finalFeedback = ref<'idle' | 'hint' | 'correct'>('idle')
const finalAttempts = ref(0)
const mistakes = ref<string[]>([])

const progress = computed(() => Math.round((step.value / (steps.length - 1)) * 100))
const starCount = computed(() => [letterFeedback.value, soundFeedback.value, finalFeedback.value].filter(value => value === 'correct').length)
const currentStoryStep = computed(() => Math.max(0, Math.min(step.value - 1, storyRoute.length - 1)))
const storyMilestones = computed(() => [
  letterFeedback.value === 'correct',
  soundFeedback.value === 'correct',
  finalFeedback.value === 'correct',
])
const currentStoryBeat = computed(() => storyBeats[step.value - 1])

function recordMistake(id: string): void {
  if (!mistakes.value.includes(id))
    mistakes.value.push(id)
}

function checkLetter(): void {
  if (!pickedLetter.value || letterFeedback.value === 'correct')
    return
  letterAttempts.value += 1
  if (pickedLetter.value === 'A') {
    letterFeedback.value = 'correct'
    return
  }
  recordMistake('字母路牌：找到大写 A')
  letterFeedback.value = 'hint'
}

function toggleWord(id: WordId): void {
  if (soundFeedback.value === 'correct')
    return
  pickedWords.value = pickedWords.value.includes(id)
    ? pickedWords.value.filter(word => word !== id)
    : [...pickedWords.value, id]
  soundFeedback.value = 'idle'
}

function checkSoundWords(): void {
  if (soundFeedback.value === 'correct')
    return
  soundAttempts.value += 1
  const expected: WordId[] = ['apple', 'ant']
  const selectionMatches = expected.every(id => pickedWords.value.includes(id))
    && pickedWords.value.length === expected.length
  if (selectionMatches) {
    soundFeedback.value = 'correct'
    return
  }
  recordMistake('声音侦察：找出以 /æ/ 开头的单词')
  soundFeedback.value = 'hint'
}

function checkFinalAnswer(): void {
  if (!pickedFinal.value || finalFeedback.value === 'correct')
    return
  finalAttempts.value += 1
  if (pickedFinal.value === 'separate') {
    finalFeedback.value = 'correct'
    return
  }
  recordMistake('最后挑战：分清字母名和单词里的发音')
  finalFeedback.value = 'hint'
}

function nextStep(): void {
  if (step.value === 1 && letterFeedback.value !== 'correct')
    return
  if (step.value === 2 && soundFeedback.value !== 'correct')
    return
  if (step.value === 3 && finalFeedback.value !== 'correct')
    return
  step.value = Math.min(step.value + 1, 4) as Step
}

function restart(): void {
  step.value = 0
  pickedLetter.value = null
  letterFeedback.value = 'idle'
  letterAttempts.value = 0
  pickedWords.value = []
  soundFeedback.value = 'idle'
  soundAttempts.value = 0
  pickedFinal.value = null
  finalFeedback.value = 'idle'
  finalAttempts.value = 0
  mistakes.value = []
}
</script>

<template>
  <main class="english-a-page">
    <div class="lesson-shell">
      <header class="lesson-topbar">
        <button class="back-link" type="button" @click="router.back()">
          <span aria-hidden="true">←</span> 字母训练营
        </button>
        <div class="topbar-meta">
          <span class="sequence-chip"><b>01</b> / 26 个字母</span>
          <span class="sequence-caption">按 A → Z 顺序闯关</span>
        </div>
      </header>

      <section class="lesson-card" aria-label="英文字母 A 互动专题课">
        <div class="lesson-heading">
          <div>
            <KTag tone="english" size="sm">
              幼儿园英语启蒙 · 字母专题
            </KTag>
            <h1>Letter A <span>字母 A 的苹果救援</span></h1>
            <p class="lesson-subtitle">
              和 Skye 一起找回苹果，听清字母的名字与声音。
            </p>
          </div>
          <div class="star-meter" aria-label="已获得星星">
            <span class="star-icon" aria-hidden="true">★</span>
            <strong>{{ starCount }}</strong><small>/ 3</small>
          </div>
        </div>

        <div class="progress-row">
          <div class="progress-copy">
            <span>第 {{ step + 1 }} / {{ steps.length }} 站</span><strong>{{ steps[step] }}</strong>
          </div>
          <span class="progress-percent">{{ progress }}%</span>
        </div>
        <div
          class="progress-track"
          role="progressbar"
          :aria-valuenow="progress"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-label="字母 A 学习进度"
        >
          <div class="progress-fill" :style="{ width: `${progress}%` }" />
        </div>

        <section v-if="step < 4" class="story-route-panel" aria-label="苹果救援故事路线">
          <div class="story-route-heading">
            <span>苹果救援路线</span>
            <strong>{{ storyRoute[currentStoryStep]?.place }}</strong>
          </div>
          <ol class="story-route-list">
            <li
              v-for="(scene, index) in storyRoute"
              :key="scene.place"
              class="story-route-stop"
              :class="{ current: currentStoryStep === index, completed: storyMilestones[index] }"
            >
              <span class="story-stop-icon" aria-hidden="true">{{ storyMilestones[index] ? '✓' : scene.icon }}</span>
              <span class="story-stop-copy"><b>{{ scene.place }}</b><small>{{ scene.task }}</small></span>
            </li>
          </ol>
          <div v-if="currentStoryBeat" class="story-dialogue" aria-live="polite">
            <img :src="publicAsset(currentStoryBeat.image)" :alt="currentStoryBeat.speaker">
            <div class="story-dialogue-copy">
              <div><strong>{{ currentStoryBeat.speaker }}</strong><span>{{ currentStoryBeat.role }}</span></div>
              <p>“{{ currentStoryBeat.line }}”</p>
            </div>
          </div>
        </section>

        <section v-if="step === 0" class="lesson-stage intro-stage">
          <div class="story-scene" aria-label="Skye 和 Ryder 正在寻找散落的苹果">
            <div class="scene-sun" />
            <div class="scene-cloud cloud-one" />
            <div class="scene-cloud cloud-two" />
            <div class="scene-hill hill-back" />
            <div class="scene-hill hill-front" />
            <div class="scene-route" aria-hidden="true">
              ··············
            </div>
            <div class="scene-character skye-character">
              <img :src="publicAsset('images/characters/paw-patrol/skye.png')" alt="Skye，今天的救援队长">
              <span>Skye</span>
            </div>
            <div class="scene-character ryder-character">
              <img :src="publicAsset('images/characters/paw-patrol/ryder.png')" alt="Ryder，正在发布任务">
              <span>Ryder</span>
            </div>
            <span class="scene-apple apple-one" aria-hidden="true">🍎</span>
            <span class="scene-apple apple-two" aria-hidden="true">🍎</span>
            <span class="scene-apple apple-three" aria-hidden="true">🍎</span>
            <div class="scene-bubble">
              A → ORCHARD
            </div>
            <div class="scene-stamp">
              ALPHABET<br>RESCUE
            </div>
          </div>

          <div class="mission-copy">
            <div class="mission-kicker">
              <span class="mission-dot" /> 今日任务 · 01
            </div>
            <h2>大风把野餐苹果吹进字母森林啦！</h2>
            <p>Skye 负责去果园搜寻，Ryder 留在野餐营地指挥。我们要先找到 A 路牌，让 Skye 飞对方向；再用声音雷达找出 apple 的伙伴，最后把苹果安全送回野餐营地。</p>
            <div class="say-card">
              <img :src="publicAsset('images/characters/paw-patrol/ryder.png')" alt="Ryder">
              <div><strong>Ryder · 救援指挥员</strong><span>“先认出 A 路牌，再帮 Skye 找回苹果！”</span></div>
            </div>
            <KButton tone="english" size="lg" @click="nextStep">
              出发去认识 A <span aria-hidden="true">→</span>
            </KButton>
            <p class="parent-note">
              家长提示：先让孩子观察字母，再听读示范；不要求背音标。
            </p>
          </div>
        </section>

        <section v-else-if="step === 1" class="lesson-stage learning-stage">
          <div class="stage-intro">
            <div class="stage-illustration letter-illustration">
              <div class="letter-pair">
                <span>A</span><span>a</span>
              </div>
              <div class="letter-caption">
                Big A <i>meets</i> little a
              </div>
              <div class="letter-stars" aria-hidden="true">
                ✦ · ✦ · ✦
              </div>
            </div>
            <div class="stage-copy">
              <span class="eyebrow">LOOK · LISTEN · SAY</span>
              <h2>大写 A 和小写 a 是一对好朋友</h2>
              <p>它们长得不一样，却有同一个字母名字：<b>A /eɪ/</b>。点击喇叭听一听，再跟着读。</p>
              <ListenButton clip-id="english-alphabet-a-letter-name" label="听字母名称 A" tone="english" />
            </div>
          </div>

          <div class="letter-choice-panel">
            <div class="choice-heading">
              <div><span class="eyebrow">MISSION 1</span><h3>帮 Skye 找到大写 A 路牌</h3></div><span class="tiny-counter">找到后再继续</span>
            </div>
            <div class="letter-options" role="group" aria-label="选择大写字母 A">
              <button
                v-for="letter in letters"
                :key="letter"
                type="button"
                class="letter-option"
                :class="{ selected: pickedLetter === letter, correct: letterFeedback === 'correct' && letter === 'A' }"
                :aria-pressed="pickedLetter === letter"
                @click="pickedLetter = letter; letterFeedback = 'idle'"
              >
                <span>{{ letter }}</span><small>{{ letter }}</small>
              </button>
            </div>
            <div class="feedback-line" aria-live="polite">
              <p v-if="letterFeedback === 'hint'" class="hint-feedback">
                <span>再观察一下</span> 大写 A 像两条斜斜的山坡在顶端相遇，中间有一条小横线。再找找看。
              </p>
              <p v-else-if="letterFeedback === 'correct'" class="success-feedback">
                <span>路牌找到了！</span> Big A 和 little a 是同一个字母的两种写法。<ListenButton clip-id="english-alphabet-a-letter-name" label="再听一次" size="sm" tone="english" />
              </p>
              <p v-else class="neutral-feedback">
                点一张字母卡，再按“我找到啦”。
              </p>
            </div>
            <KButton v-if="letterFeedback !== 'correct'" tone="english" :disabled="!pickedLetter" @click="checkLetter">
              我找到啦
            </KButton>
            <KButton v-else tone="english" @click="nextStep">
              去听 A 的声音 <span aria-hidden="true">→</span>
            </KButton>
          </div>
        </section>

        <section v-else-if="step === 2" class="lesson-stage learning-stage">
          <div class="sound-lesson">
            <div class="sound-art">
              <div class="sound-ring ring-one" /><div class="sound-ring ring-two" />
              <div class="apple-orb">
                🍎
              </div>
              <span class="sound-label label-name">A <small>字母名</small><b>/eɪ/</b></span>
              <span class="sound-label label-sound">/æ/ <small>apple 里的声音</small></span>
              <span class="sound-wave">a · a · apple</span>
            </div>
            <div class="sound-copy">
              <span class="eyebrow">HEAR THE FIRST SOUND</span>
              <h2>名字和声音，是两件事</h2>
              <p>字母 A 的名字读 <b>/eɪ/</b>。在 <b>apple</b> 里，A 发短音 <b>/æ/</b>。我们听单词开头，不把字母名和单词里的声音混在一起。</p>
              <div class="sound-example">
                <div><span class="sound-letter">A</span><span class="sound-rest">pple</span></div><ListenButton clip-id="english-alphabet-a-apple" label="听 apple" tone="english" />
              </div>
              <p class="mouth-tip">
                <span aria-hidden="true">☺</span> 试着自然张开嘴巴，轻轻说 apple；不需要夸张咧嘴。
              </p>
            </div>
          </div>

          <div class="rescue-panel">
            <div class="choice-heading">
              <div><span class="eyebrow">MISSION 2 · SOUND SCANNER</span><h3>选出开头有 /æ/ 声音的词卡</h3></div><span class="tiny-counter">可多选 · 先听再选</span>
            </div>
            <div class="word-options" role="group" aria-label="选择以短 A 音开头的单词">
              <div v-for="word in words" :key="word.id" class="word-option" :class="{ selected: pickedWords.includes(word.id), correct: soundFeedback === 'correct' && pickedWords.includes(word.id) }">
                <button type="button" class="word-select" :aria-pressed="pickedWords.includes(word.id)" @click="toggleWord(word.id)">
                  <span class="word-picture" aria-hidden="true">{{ word.icon }}</span><span class="word-name">{{ word.word }}</span><span class="select-mark" aria-hidden="true">{{ pickedWords.includes(word.id) ? '✓' : '+' }}</span>
                </button>
                <ListenButton :clip-id="word.clip" :label="`听 ${word.word}`" size="sm" tone="english" />
              </div>
            </div>
            <div class="feedback-line" aria-live="polite">
              <p v-if="soundFeedback === 'hint'" class="hint-feedback">
                <span>再听一轮</span> 先听 apple，再把每张词卡的开头慢慢说出来。哪两张和 apple 开头的声音相同？
              </p>
              <p v-else-if="soundFeedback === 'correct'" class="success-feedback">
                <span>救援雷达亮起来了！</span> apple 和 ant 都以短音 /æ/ 开头。<ListenButton clip-id="english-alphabet-a-mission" label="听 Skye 的鼓励" size="sm" tone="english" />
              </p>
              <p v-else class="neutral-feedback">
                点喇叭听单词，再选择词卡。选好后放进救援篮。
              </p>
            </div>
            <KButton v-if="soundFeedback !== 'correct'" tone="english" :disabled="pickedWords.length === 0" @click="checkSoundWords">
              放进救援篮 <span aria-hidden="true">↓</span>
            </KButton>
            <KButton v-else tone="english" @click="nextStep">
              进入最后挑战 <span aria-hidden="true">→</span>
            </KButton>
          </div>
        </section>

        <section v-else-if="step === 3" class="lesson-stage final-stage">
          <div class="final-scene">
            <img :src="publicAsset('images/characters/paw-patrol/skye.png')" alt="Skye 完成苹果救援">
            <div class="final-scene-copy">
              <span>RETURN TO PICNIC CAMP</span><strong>苹果已经装上救援车！</strong><p>出发回野餐营地前，向 Ryder 报告你听到的字母声音。</p>
            </div>
            <div class="final-apples" aria-hidden="true">
              🍎 · 🍎
            </div>
          </div>
          <div class="final-quiz">
            <div class="choice-heading">
              <div><span class="eyebrow">MISSION 3 · RADIO REPORT</span><h2>哪张提示卡能准确回报？</h2></div><span class="tiny-counter">选好后检查</span>
            </div>
            <div class="final-options" role="group" aria-label="分辨字母名称与发音">
              <button
                v-for="option in finalOptions"
                :key="option.id"
                type="button"
                class="final-option"
                :class="{ selected: pickedFinal === option.id, correct: finalFeedback === 'correct' && option.id === 'separate' }"
                :aria-pressed="pickedFinal === option.id"
                @click="pickedFinal = option.id; finalFeedback = 'idle'"
              >
                <span class="final-option-icon">{{ option.id === 'separate' ? 'A/a' : 'Aa' }}</span>
                <span><b>{{ option.title }}</b><small>{{ option.description }}</small></span><span class="select-mark" aria-hidden="true">{{ pickedFinal === option.id ? '✓' : '+' }}</span>
              </button>
            </div>
            <div class="feedback-line" aria-live="polite">
              <p v-if="finalFeedback === 'hint'" class="hint-feedback">
                <span>想一想</span> 先听字母名 A，再听 apple。它们听起来完全一样吗？
              </p>
              <p v-else-if="finalFeedback === 'correct'" class="success-feedback">
                <span>Ryder 收到啦！</span> 记住：字母名 A /eɪ/，apple 开头是 /æ/。
              </p>
              <p v-else class="neutral-feedback">
                选一张提示卡，通过无线电把答案告诉 Ryder。
              </p>
            </div>
            <KButton v-if="finalFeedback !== 'correct'" tone="english" :disabled="!pickedFinal" @click="checkFinalAnswer">
              检查一下
            </KButton>
            <KButton v-else tone="english" @click="nextStep">
              领取救援徽章 <span aria-hidden="true">✦</span>
            </KButton>
          </div>
        </section>

        <section v-else class="lesson-stage completion-stage">
          <div class="confetti" aria-hidden="true">
            <i v-for="piece in 18" :key="piece" :style="{ '--piece': piece, '--left': `${(piece * 17) % 97}%`, '--delay': `${piece * 0.08}s` }" />
          </div>
          <div class="completion-art">
            <img :src="publicAsset('images/characters/paw-patrol/skye.png')" alt="Skye 为你庆祝">
            <div class="completion-medal">
              ★<small>A</small>
            </div>
          </div>
          <div class="completion-copy">
            <KTag tone="english" size="sm">
              A 字母救援队 · 新队员
            </KTag>
            <h2>苹果平安送回野餐营地！</h2>
            <p>你帮 Skye 找到 A 路牌，用声音雷达找回 apple 和 ant，再把字母名和单词开头音报告给 Ryder。救援任务圆满完成！</p>
            <div class="recap-grid">
              <div><span>字母名</span><strong>A <small>/eɪ/</small></strong></div>
              <div><span>常见发音</span><strong>/æ/ <small>apple · ant</small></strong></div>
              <div><span>救援星星</span><strong>★ {{ starCount }} <small>/ 3</small></strong></div>
            </div>
            <div v-if="mistakes.length" class="review-card">
              <strong>再复习一次就更稳了</strong>
              <ul>
                <li v-for="mistake in mistakes" :key="mistake">
                  {{ mistake }}
                </li>
              </ul>
              <p>你已经自己改正了这些任务。Skye 和 Ryder 一起为你的坚持点赞！</p>
            </div>
            <p v-else class="perfect-note">
              三项救援任务一次通过，苹果平安送回野餐营地。Skye 和 Ryder 为你点亮三颗星！
            </p>
            <div class="completion-actions">
              <KButton tone="english" @click="restart">
                再玩一次
              </KButton><span class="next-letter">下一站：Letter B <span aria-hidden="true">🔒</span></span>
            </div>
          </div>
        </section>
      </section>

      <footer class="lesson-footer">
        <div class="footer-characters">
          <img :src="publicAsset('images/characters/paw-patrol/skye.png')" alt=""><img :src="publicAsset('images/characters/paw-patrol/ryder.png')" alt="">
        </div>
        <span>听一听 · 看一看 · 自己试一试</span>
        <span class="footer-session">Letter A <b>•</b> 01 / 26</span>
      </footer>
    </div>
  </main>
</template>

<style scoped>
.english-a-page {
  --english: #267c91;
  --english-deep: #165d70;
  min-height: 100%;
  padding: 10px 0 36px;
  color: #293a3d;
  background:
    radial-gradient(circle at 8px 8px, rgb(67 144 156 / 9%) 1.1px, transparent 1.3px) 0 0 / 23px 23px,
    linear-gradient(180deg, #eff8f7 0%, #f7f3e9 100%);
}
.lesson-shell {
  max-width: 1120px;
  margin: 0 auto;
}
.lesson-topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin: 0 4px 16px;
}
.back-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 13px;
  border: 1.5px solid #c7dedf;
  border-radius: 999px;
  background: #fffdf6;
  color: var(--english-deep);
  font:
    700 14px/1 'Noto Sans SC',
    sans-serif;
  cursor: pointer;
}
.back-link span {
  font-size: 19px;
  line-height: 12px;
}
.topbar-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #6c8586;
  font-size: 12px;
}
.sequence-chip {
  padding: 7px 11px;
  border-radius: 999px;
  background: #fff;
  box-shadow: 0 2px 0 #dce9e7;
}
.sequence-chip b {
  margin-right: 3px;
  color: var(--english);
  font-family: 'Baloo 2', sans-serif;
}
.sequence-caption {
  display: none;
}
.lesson-card {
  overflow: hidden;
  border: 2px solid #d9e7e3;
  border-radius: 30px;
  background: #fffdf8;
  box-shadow:
    0 4px 0 rgb(42 76 74 / 8%),
    0 18px 42px -28px rgb(31 66 67 / 35%);
}
.lesson-heading {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  padding: 23px 25px 18px;
}
.lesson-heading h1 {
  margin: 10px 0 0;
  color: #1e4d56;
  font:
    700 clamp(27px, 4vw, 37px)/1.05 'Baloo 2',
    'ZCOOL KuaiLe',
    sans-serif;
  letter-spacing: 0.015em;
}
.lesson-heading h1 span {
  margin-left: 8px;
  color: #657b78;
  font:
    700 clamp(16px, 2.3vw, 21px)/1.2 'Noto Sans SC',
    sans-serif;
  letter-spacing: 0;
}
.lesson-subtitle {
  margin: 8px 0 0;
  color: #6b7c78;
  font-size: 14px;
}
.star-meter {
  display: flex;
  align-items: baseline;
  gap: 2px;
  min-width: 82px;
  padding: 9px 11px;
  border: 1px solid #f1dda5;
  border-radius: 16px;
  background: #fff7df;
  color: #75521c;
}
.star-meter .star-icon {
  margin-right: 3px;
  color: #e2a82b;
  font-size: 20px;
  line-height: 1;
}
.star-meter strong {
  font:
    700 20px/1 'Baloo 2',
    sans-serif;
}
.star-meter small {
  color: #9c8050;
  font-size: 11px;
}
.progress-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 26px;
  color: #7a8882;
  font-size: 12px;
}
.progress-copy {
  display: flex;
  gap: 8px;
  align-items: center;
}
.progress-copy strong {
  color: var(--english-deep);
  font-weight: 700;
}
.progress-percent {
  color: var(--english);
  font:
    700 13px 'Baloo 2',
    sans-serif;
}
.progress-track {
  height: 8px;
  margin: 9px 26px 0;
  overflow: hidden;
  border-radius: 999px;
  background: #e7efeb;
}
.progress-fill {
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, #60b7a1, #efbd58);
  transition: width 420ms cubic-bezier(0.22, 1, 0.36, 1);
}
.story-route-panel {
  margin: 16px 26px 0;
  padding: 14px 16px;
  border: 1px solid #e3e9d9;
  border-radius: 20px;
  background: linear-gradient(110deg, #fbfaed, #f2f8f1);
}
.story-route-heading {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 10px;
  margin-bottom: 11px;
  color: #819084;
  font-size: 11px;
}
.story-route-heading span {
  font-weight: 700;
  letter-spacing: 0.08em;
}
.story-route-heading strong {
  color: #3d7168;
  font-size: 12px;
}
.story-route-list {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.story-route-stop {
  display: flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
  padding: 8px 10px;
  border: 1px solid #e5e9dc;
  border-radius: 14px;
  background: rgb(255 255 255 / 72%);
  opacity: 0.68;
  transition:
    border-color 180ms ease,
    background 180ms ease,
    opacity 180ms ease,
    transform 180ms ease;
}
.story-route-stop.current {
  border-color: #8fc3ae;
  background: #fff;
  box-shadow: 0 3px 0 #d8eadb;
  opacity: 1;
  transform: translateY(-1px);
}
.story-route-stop.completed {
  border-color: #c8e0c9;
  background: #f1f8e9;
  opacity: 1;
}
.story-stop-icon {
  display: grid;
  flex: 0 0 30px;
  width: 30px;
  height: 30px;
  place-items: center;
  border-radius: 10px;
  background: #edf2e3;
  color: #55836d;
  font-size: 16px;
}
.story-route-stop.completed .story-stop-icon {
  background: #d8edd7;
  color: #41815b;
  font-size: 14px;
  font-weight: 800;
}
.story-stop-copy {
  display: grid;
  min-width: 0;
  gap: 2px;
}
.story-stop-copy b {
  overflow: hidden;
  color: #51665c;
  font-size: 11px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.story-stop-copy small {
  overflow: hidden;
  color: #8b978a;
  font-size: 10px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.story-dialogue {
  display: flex;
  align-items: center;
  gap: 11px;
  margin-top: 10px;
  padding: 9px 11px;
  border: 1px solid #e5eadf;
  border-radius: 15px;
  background: rgb(255 255 255 / 84%);
  animation: dialogue-arrive 260ms ease both;
}
.story-dialogue img {
  flex: 0 0 44px;
  width: 44px;
  height: 44px;
  border: 2px solid #fff;
  border-radius: 13px;
  object-fit: cover;
  box-shadow: 0 2px 6px rgb(43 82 80 / 12%);
}
.story-dialogue-copy {
  min-width: 0;
}
.story-dialogue-copy > div {
  display: flex;
  align-items: baseline;
  gap: 7px;
}
.story-dialogue-copy strong {
  color: #426f66;
  font-size: 11px;
}
.story-dialogue-copy span {
  color: #99a092;
  font-size: 10px;
}
.story-dialogue-copy p {
  margin: 3px 0 0;
  color: #66766e;
  font-size: 12px;
  line-height: 1.6;
}
.lesson-stage {
  padding: 23px 26px 28px;
}
.intro-stage {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(280px, 0.95fr);
  gap: clamp(20px, 4vw, 48px);
  align-items: center;
}
.story-scene {
  position: relative;
  min-height: 330px;
  overflow: hidden;
  border: 2px solid #d2e5e2;
  border-radius: 27px;
  background: linear-gradient(180deg, #8ed2ed 0%, #d7f0ed 72%, #d3ebc0 73%);
  isolation: isolate;
}
.scene-sun {
  position: absolute;
  top: 28px;
  right: 54px;
  width: 47px;
  height: 47px;
  border-radius: 50%;
  background: #ffe18d;
  box-shadow: 0 0 0 10px rgb(255 225 141 / 18%);
}
.scene-cloud {
  position: absolute;
  z-index: -1;
  width: 70px;
  height: 20px;
  border-radius: 99px;
  background: rgb(255 255 255 / 83%);
}
.scene-cloud::before,
.scene-cloud::after {
  position: absolute;
  bottom: 4px;
  width: 27px;
  height: 26px;
  border-radius: 50%;
  background: inherit;
  content: '';
}
.scene-cloud::before {
  left: 10px;
}
.scene-cloud::after {
  right: 9px;
  width: 34px;
  height: 32px;
}
.cloud-one {
  top: 67px;
  left: 16%;
}
.cloud-two {
  top: 118px;
  right: 13%;
  transform: scale(0.68);
}
.scene-hill {
  position: absolute;
  z-index: -1;
  bottom: -52px;
  width: 78%;
  height: 145px;
  border-radius: 50% 50% 0 0;
}
.hill-back {
  left: -20%;
  background: #9bc987;
  transform: rotate(-7deg);
}
.hill-front {
  right: -27%;
  bottom: -70px;
  background: #78b982;
  transform: rotate(8deg);
}
.scene-route {
  position: absolute;
  right: 21%;
  bottom: 91px;
  color: #fff6cf;
  font:
    700 28px/1 'Baloo 2',
    sans-serif;
  letter-spacing: 5px;
  transform: rotate(-10deg);
}
.scene-character {
  position: absolute;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  color: #175b66;
  font:
    700 11px 'Baloo 2',
    sans-serif;
}
.scene-character img {
  width: 120px;
  height: 120px;
  border: 4px solid #fff;
  border-radius: 24px;
  object-fit: cover;
  box-shadow: 0 6px 16px rgb(43 82 80 / 18%);
}
.skye-character {
  bottom: 29px;
  left: 10%;
  transform: rotate(-3deg);
}
.ryder-character {
  right: 9%;
  bottom: 19px;
  transform: rotate(3deg) scale(0.82);
}
.scene-apple {
  position: absolute;
  z-index: 3;
  font-size: 29px;
  filter: drop-shadow(0 3px 0 rgb(157 88 37 / 19%));
  animation: apple-bob 2.6s ease-in-out infinite;
}
.apple-one {
  top: 125px;
  left: 49%;
}
.apple-two {
  top: 177px;
  right: 21%;
  animation-delay: 0.35s;
}
.apple-three {
  bottom: 77px;
  left: 55%;
  animation-delay: 0.7s;
}
.scene-bubble {
  position: absolute;
  z-index: 4;
  top: 19px;
  left: 20px;
  padding: 9px 13px;
  border: 2px solid #fff;
  border-radius: 15px 15px 15px 4px;
  background: #fffdf4;
  color: #266e78;
  font:
    700 15px 'Baloo 2',
    sans-serif;
  box-shadow: 0 3px 0 rgb(35 89 93 / 11%);
  transform: rotate(-3deg);
}
.scene-stamp {
  position: absolute;
  z-index: 4;
  top: 22px;
  right: 18px;
  display: grid;
  place-content: center;
  width: 54px;
  height: 54px;
  border: 2px dashed #fff;
  border-radius: 50%;
  background: #e58566;
  color: #fff;
  text-align: center;
  font:
    700 8px/1.2 'Baloo 2',
    sans-serif;
  transform: rotate(9deg);
}
.mission-copy {
  max-width: 460px;
}
.mission-kicker {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #72908c;
  font:
    700 11px 'Baloo 2',
    'Noto Sans SC',
    sans-serif;
  letter-spacing: 0.12em;
}
.mission-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #ecab50;
  box-shadow: 0 0 0 4px #fff0cc;
}
.mission-copy h2,
.stage-copy h2,
.final-quiz h2,
.completion-copy h2 {
  margin: 13px 0 10px;
  color: #254c52;
  font:
    700 26px/1.3 'ZCOOL KuaiLe',
    'Noto Sans SC',
    sans-serif;
}
.mission-copy > p {
  margin: 0;
  color: #687875;
  font-size: 14px;
  line-height: 1.85;
}
.say-card {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 19px 0 18px;
  padding: 11px 13px;
  border: 1px solid #e3e9dc;
  border-radius: 18px;
  background: #f8f8ec;
}
.say-card img {
  width: 51px;
  height: 51px;
  border: 2px solid white;
  border-radius: 14px;
  object-fit: cover;
}
.say-card div {
  display: grid;
  gap: 4px;
}
.say-card strong {
  color: #506a57;
  font-size: 12px;
}
.say-card span {
  color: #6b7971;
  font-size: 12px;
}
.parent-note {
  margin: 12px 0 0;
  color: #9a9a86;
  font-size: 11px;
  line-height: 1.6;
}
.learning-stage {
  max-width: 950px;
  margin: auto;
}
.stage-intro {
  display: grid;
  grid-template-columns: minmax(230px, 0.7fr) minmax(300px, 1.3fr);
  gap: 28px;
  align-items: center;
}
.stage-illustration {
  position: relative;
  display: grid;
  place-content: center;
  min-height: 200px;
  overflow: hidden;
  border: 1.5px solid #d6e9e6;
  border-radius: 25px;
  background: linear-gradient(145deg, #e7f5f0, #fff2d8);
}
.letter-pair {
  display: flex;
  justify-content: center;
  gap: 20px;
  color: var(--english-deep);
  font:
    700 78px/0.9 'Baloo 2',
    sans-serif;
  text-shadow: 0 3px 0 #fff;
}
.letter-pair span:last-child {
  color: #e99a61;
}
.letter-caption {
  margin-top: 16px;
  color: #66837b;
  text-align: center;
  font:
    700 12px 'Baloo 2',
    sans-serif;
}
.letter-caption i {
  color: #9eaa93;
  font-weight: 500;
}
.letter-stars {
  position: absolute;
  right: 17px;
  top: 15px;
  color: #e6b84c;
  font-size: 13px;
  transform: rotate(8deg);
}
.eyebrow {
  color: #6c9492;
  font:
    700 10px 'Baloo 2',
    'Noto Sans SC',
    sans-serif;
  letter-spacing: 0.15em;
}
.stage-copy h2 {
  margin-top: 7px;
  font-size: 24px;
}
.stage-copy p {
  margin: 0 0 16px;
  color: #667875;
  font-size: 14px;
  line-height: 1.85;
}
.stage-copy p b {
  color: #216879;
}
.letter-choice-panel,
.rescue-panel,
.final-quiz {
  margin-top: 24px;
  padding: 18px 20px;
  border: 1.5px solid #e4e8dc;
  border-radius: 22px;
  background: #fffef9;
}
.choice-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
}
.choice-heading h3,
.choice-heading h2 {
  margin: 4px 0 0;
  color: #385c5e;
  font-size: 17px;
}
.tiny-counter {
  color: #9a9d8b;
  font-size: 11px;
  white-space: nowrap;
}
.letter-options {
  display: flex;
  gap: 13px;
  margin: 17px 0 10px;
}
.letter-option {
  display: grid;
  place-items: center;
  width: 88px;
  height: 93px;
  border: 2px solid #d9e7e3;
  border-radius: 19px;
  background: #f8fbf6;
  color: #597a78;
  cursor: pointer;
  transition: 0.18s ease;
}
.letter-option:hover {
  transform: translateY(-2px);
  border-color: #85b9b6;
}
.letter-option span {
  font:
    700 37px/0.8 'Baloo 2',
    sans-serif;
}
.letter-option small {
  margin-top: 4px;
  color: #9aa69e;
  font-size: 10px;
}
.letter-option.selected {
  border-color: #69aeb0;
  background: #e9f6f4;
  box-shadow: 0 3px 0 #c1e0db;
}
.letter-option.correct {
  border-color: #71b389;
  background: #eaf6e9;
  color: #316c4a;
}
.feedback-line {
  min-height: 49px;
  margin: 10px 0;
}
.feedback-line p {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
  margin: 0;
  font-size: 13px;
  line-height: 1.7;
}
.feedback-line p > span {
  flex: 0 0 auto;
  font-weight: 800;
}
.hint-feedback {
  color: #8f6b38;
}
.hint-feedback > span {
  color: #bf8440;
}
.success-feedback {
  color: #4d7560;
}
.success-feedback > span {
  color: #39845d;
}
.neutral-feedback {
  color: #8d9690;
}
.sound-lesson {
  display: grid;
  grid-template-columns: minmax(245px, 0.8fr) minmax(320px, 1.2fr);
  gap: clamp(20px, 4vw, 45px);
  align-items: center;
}
.sound-art {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 265px;
  overflow: hidden;
  border: 1.5px solid #d4e7e4;
  border-radius: 25px;
  background:
    radial-gradient(circle at 50% 49%, #fff7da 0 30%, transparent 31%), linear-gradient(150deg, #e0f3f2, #f5f7e6);
}
.sound-ring {
  position: absolute;
  width: 176px;
  height: 176px;
  border: 1px solid rgb(58 148 153 / 22%);
  border-radius: 50%;
}
.ring-one {
  animation: ring-pulse 3s ease-out infinite;
}
.ring-two {
  animation: ring-pulse 3s 1.5s ease-out infinite;
}
.apple-orb {
  z-index: 1;
  display: grid;
  place-items: center;
  width: 106px;
  height: 106px;
  border: 5px solid white;
  border-radius: 36px;
  background: #fce7c8;
  font-size: 58px;
  box-shadow: 0 6px 18px rgb(42 83 75 / 12%);
  transform: rotate(-5deg);
}
.sound-label {
  position: absolute;
  z-index: 2;
  display: grid;
  gap: 2px;
  min-width: 74px;
  padding: 7px 9px;
  border: 1px solid #d7e3d5;
  border-radius: 12px;
  background: #fffefa;
  color: #276b7a;
  text-align: center;
  font:
    700 14px 'Baloo 2',
    sans-serif;
  box-shadow: 0 3px 0 rgb(46 80 71 / 8%);
}
.sound-label small {
  color: #88958b;
  font:
    500 9px 'Noto Sans SC',
    sans-serif;
}
.sound-label b {
  color: #579a8e;
  font:
    700 11px 'Baloo 2',
    sans-serif;
}
.label-name {
  top: 22px;
  left: 17px;
  transform: rotate(-5deg);
}
.label-sound {
  right: 15px;
  bottom: 36px;
  transform: rotate(4deg);
}
.sound-wave {
  position: absolute;
  bottom: 15px;
  left: 19px;
  color: #7ba5a0;
  font:
    700 12px 'Baloo 2',
    sans-serif;
  letter-spacing: 0.08em;
}
.sound-copy h2 {
  margin: 7px 0 9px;
  color: #254c52;
  font:
    700 25px 'ZCOOL KuaiLe',
    'Noto Sans SC',
    sans-serif;
}
.sound-copy > p {
  color: #687b76;
  font-size: 13px;
  line-height: 1.9;
}
.sound-copy > p b {
  color: #266d79;
}
.sound-example {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  max-width: 350px;
  margin: 14px 0;
  padding: 11px 12px;
  border: 1px solid #e3e9d9;
  border-radius: 16px;
  background: #faf9ef;
}
.sound-example > div {
  font:
    700 29px 'Baloo 2',
    sans-serif;
}
.sound-letter {
  color: #267d8b;
}
.sound-rest {
  color: #607571;
}
.mouth-tip {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #84938b !important;
  font-size: 11px !important;
}
.mouth-tip span {
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: #fff2d5;
  color: #d3983f;
  font-size: 16px;
}
.word-options {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 11px;
  margin: 17px 0 8px;
}
.word-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 5px;
  min-width: 0;
  padding: 9px;
  border: 1.5px solid #e1e8dc;
  border-radius: 18px;
  background: #fbfcf5;
  transition: 0.18s ease;
}
.word-option.selected {
  border-color: #78b6ad;
  background: #eff8f2;
  box-shadow: 0 3px 0 #d6eade;
}
.word-option.correct {
  border-color: #7db58a;
}
.word-select {
  display: grid;
  grid-template-columns: 39px auto;
  flex: 1;
  align-items: center;
  gap: 3px 7px;
  min-width: 0;
  padding: 0;
  border: 0;
  background: transparent;
  text-align: left;
  cursor: pointer;
}
.word-picture {
  grid-row: span 2;
  display: grid;
  place-items: center;
  width: 39px;
  height: 39px;
  border-radius: 12px;
  background: #f5f0dc;
  font-size: 24px;
}
.word-name {
  overflow: hidden;
  color: #425b56;
  font:
    700 14px 'Baloo 2',
    sans-serif;
  text-overflow: ellipsis;
}
.select-mark {
  color: #8aa79b;
  font:
    700 14px 'Noto Sans SC',
    sans-serif;
}
.word-option.selected .select-mark {
  color: #43896d;
}
.final-stage {
  max-width: 810px;
  margin: 0 auto;
}
.final-scene {
  position: relative;
  display: flex;
  align-items: center;
  gap: 15px;
  min-height: 144px;
  overflow: hidden;
  padding: 15px 20px;
  border: 1.5px solid #cfe4de;
  border-radius: 23px;
  background: linear-gradient(105deg, #e4f3ef, #fbf1d9);
}
.final-scene img {
  z-index: 1;
  width: 108px;
  height: 108px;
  border: 4px solid white;
  border-radius: 25px;
  object-fit: cover;
  box-shadow: 0 5px 13px rgb(52 95 77 / 12%);
}
.final-scene-copy {
  z-index: 1;
  display: grid;
  gap: 4px;
}
.final-scene-copy span {
  color: #6c9890;
  font:
    700 9px 'Baloo 2',
    sans-serif;
  letter-spacing: 0.15em;
}
.final-scene-copy strong {
  color: #27555a;
  font:
    700 22px 'ZCOOL KuaiLe',
    'Noto Sans SC',
    sans-serif;
}
.final-scene-copy p {
  margin: 0;
  color: #6c7c73;
  font-size: 12px;
}
.final-apples {
  position: absolute;
  right: 25px;
  bottom: 5px;
  font-size: 37px;
  opacity: 0.9;
  transform: rotate(-12deg);
}
.final-quiz {
  margin-top: 17px;
}
.final-options {
  display: grid;
  gap: 9px;
  margin-top: 16px;
}
.final-option {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 13px;
  border: 1.5px solid #e0e7de;
  border-radius: 16px;
  background: #fcfcf7;
  color: #596f68;
  text-align: left;
  cursor: pointer;
  transition: 0.18s ease;
}
.final-option:hover {
  border-color: #99c4bc;
}
.final-option.selected {
  border-color: #72b2aa;
  background: #f1f8f4;
}
.final-option.correct {
  border-color: #73b187;
}
.final-option-icon {
  display: grid;
  place-items: center;
  flex: 0 0 53px;
  height: 43px;
  border-radius: 13px;
  background: #eaf4ec;
  color: #286c75;
  font:
    700 17px 'Baloo 2',
    sans-serif;
}
.final-option > span:nth-child(2) {
  display: grid;
  gap: 3px;
  flex: 1;
}
.final-option b {
  color: #45665d;
  font-size: 13px;
}
.final-option small {
  color: #849088;
  font-size: 11px;
  line-height: 1.5;
}
.completion-stage {
  position: relative;
  display: grid;
  grid-template-columns: 230px 1fr;
  gap: 24px;
  align-items: center;
  min-height: 370px;
  overflow: hidden;
}
.completion-art {
  position: relative;
  display: grid;
  place-items: center;
}
.completion-art > img {
  width: 180px;
  height: 180px;
  border: 6px solid #fff;
  border-radius: 40px;
  object-fit: cover;
  box-shadow: 0 8px 25px rgb(38 85 77 / 13%);
  transform: rotate(-3deg);
}
.completion-medal {
  position: absolute;
  right: 12px;
  top: -9px;
  display: grid;
  place-items: center;
  width: 65px;
  height: 65px;
  border: 4px solid #fff;
  border-radius: 50%;
  background: #f1c355;
  color: #fff9db;
  font-size: 30px;
  line-height: 1;
  box-shadow: 0 4px 0 #d5a83f;
  animation: medal-pop 0.55s cubic-bezier(0.2, 1.6, 0.4, 1) both;
}
.completion-medal small {
  position: absolute;
  color: #986d22;
  font:
    700 15px 'Baloo 2',
    sans-serif;
}
.completion-copy {
  max-width: 590px;
}
.completion-copy h2 {
  margin: 11px 0 8px;
  font-size: 29px;
}
.completion-copy > p {
  margin: 0;
  color: #708079;
  font-size: 13px;
  line-height: 1.75;
}
.recap-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin: 16px 0;
}
.recap-grid > div {
  display: grid;
  gap: 7px;
  padding: 11px 12px;
  border: 1px solid #e4eadb;
  border-radius: 15px;
  background: #fbfaf0;
}
.recap-grid span {
  color: #8a9382;
  font-size: 10px;
}
.recap-grid strong {
  color: #2e6c78;
  font:
    700 18px 'Baloo 2',
    sans-serif;
}
.recap-grid small {
  color: #7f8d82;
  font:
    500 10px 'Noto Sans SC',
    sans-serif;
}
.review-card,
.perfect-note {
  margin: 9px 0 15px;
  padding: 12px 14px;
  border: 1px solid #f0e4c7;
  border-radius: 15px;
  background: #fff9e9;
  color: #877549;
  font-size: 11px;
  line-height: 1.65;
}
.review-card strong {
  color: #8b7040;
}
.review-card ul {
  margin: 6px 0;
  padding-left: 17px;
}
.review-card p {
  margin: 5px 0 0;
}
.perfect-note {
  border-color: #d8e9d9;
  background: #f0f8eb;
  color: #5d8364;
}
.completion-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 15px;
}
.next-letter {
  color: #85928b;
  font-size: 12px;
}
.next-letter span {
  filter: grayscale(0.4);
}
.confetti {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}
.confetti i {
  position: absolute;
  top: -15px;
  left: var(--left);
  width: 7px;
  height: 12px;
  border-radius: 3px;
  background: hsl(calc(var(--piece) * 31), 65%, 67%);
  animation: confetti-fall 2.5s var(--delay) ease-in both;
  transform: rotate(calc(var(--piece) * 29deg));
}
.lesson-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin: 13px 7px 0;
  color: #8b9890;
  font-size: 11px;
}
.footer-characters {
  display: flex;
}
.footer-characters img {
  width: 28px;
  height: 28px;
  margin-right: -6px;
  border: 2px solid #f5f8ef;
  border-radius: 50%;
  object-fit: cover;
}
.footer-session {
  font-family: 'Baloo 2', sans-serif;
}
.footer-session b {
  padding: 0 3px;
  color: #e0b44c;
}
@keyframes apple-bob {
  0%,
  100% {
    transform: translateY(0) rotate(-3deg);
  }
  50% {
    transform: translateY(-5px) rotate(4deg);
  }
}
@keyframes ring-pulse {
  0% {
    opacity: 0.45;
    transform: scale(0.82);
  }
  100% {
    opacity: 0;
    transform: scale(1.35);
  }
}
@keyframes medal-pop {
  from {
    opacity: 0;
    transform: scale(0.3) rotate(-22deg);
  }
  to {
    opacity: 1;
    transform: scale(1) rotate(8deg);
  }
}
@keyframes confetti-fall {
  0% {
    opacity: 0;
    transform: translateY(-10px) rotate(0);
  }
  15% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    transform: translateY(410px) rotate(280deg);
  }
}
@keyframes dialogue-arrive {
  from {
    opacity: 0;
    transform: translateY(5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@media (min-width: 640px) {
  .sequence-caption {
    display: inline;
  }
}
@media (max-width: 760px) {
  .english-a-page {
    padding-top: 4px;
  }
  .lesson-shell {
    width: 100%;
  }
  .lesson-topbar {
    margin: 0 2px 11px;
  }
  .lesson-heading {
    padding: 18px 17px 14px;
  }
  .lesson-heading h1 span {
    display: block;
    margin: 5px 0 0;
  }
  .progress-row {
    padding: 0 18px;
  }
  .progress-track {
    margin-right: 18px;
    margin-left: 18px;
  }
  .story-route-panel {
    margin-right: 17px;
    margin-left: 17px;
  }
  .lesson-stage {
    padding: 18px 17px 23px;
  }
  .intro-stage,
  .stage-intro,
  .sound-lesson {
    grid-template-columns: 1fr;
  }
  .story-scene {
    min-height: 290px;
  }
  .mission-copy {
    max-width: none;
  }
  .stage-illustration {
    min-height: 170px;
  }
  .stage-copy h2 {
    margin-top: 5px;
  }
  .sound-art {
    min-height: 220px;
  }
  .completion-stage {
    grid-template-columns: 1fr;
    gap: 15px;
    text-align: center;
  }
  .completion-art > img {
    width: 135px;
    height: 135px;
    border-radius: 31px;
  }
  .completion-medal {
    right: calc(50% - 88px);
    top: -8px;
    width: 54px;
    height: 54px;
    font-size: 25px;
  }
  .completion-copy {
    margin: auto;
  }
  .completion-actions {
    justify-content: center;
  }
  .review-card {
    text-align: left;
  }
  .lesson-footer {
    margin-right: 3px;
    margin-left: 3px;
  }
}
@media (max-width: 480px) {
  .topbar-meta {
    gap: 0;
  }
  .story-route-panel {
    padding: 11px;
  }
  .story-route-list {
    gap: 5px;
  }
  .story-route-stop {
    flex-direction: column;
    align-items: flex-start;
    gap: 5px;
    padding: 7px;
  }
  .story-stop-icon {
    flex-basis: 26px;
    width: 26px;
    height: 26px;
  }
  .story-stop-copy b {
    font-size: 10px;
  }
  .story-stop-copy small {
    font-size: 9px;
  }
  .story-dialogue-copy p {
    font-size: 11px;
  }
  .sequence-chip {
    padding: 7px 9px;
  }
  .story-scene {
    min-height: 255px;
  }
  .scene-character img {
    width: 100px;
    height: 100px;
    border-radius: 20px;
  }
  .skye-character {
    left: 5%;
    bottom: 28px;
  }
  .ryder-character {
    right: 3%;
    bottom: 16px;
    transform: rotate(3deg) scale(0.76);
  }
  .scene-apple {
    font-size: 23px;
  }
  .apple-one {
    top: 112px;
    left: 47%;
  }
  .apple-two {
    top: 160px;
    right: 19%;
  }
  .apple-three {
    bottom: 67px;
    left: 52%;
  }
  .scene-route {
    right: 19%;
    bottom: 76px;
    font-size: 23px;
  }
  .scene-stamp {
    width: 47px;
    height: 47px;
    font-size: 7px;
  }
  .lesson-heading h1 {
    font-size: 29px;
  }
  .lesson-subtitle {
    max-width: 260px;
    font-size: 12px;
    line-height: 1.6;
  }
  .star-meter {
    min-width: 68px;
    padding: 8px;
  }
  .star-meter .star-icon {
    font-size: 17px;
  }
  .letter-choice-panel,
  .rescue-panel,
  .final-quiz {
    padding: 15px 13px;
  }
  .word-options {
    grid-template-columns: 1fr;
  }
  .word-option {
    padding: 8px 10px;
  }
  .word-select {
    grid-template-columns: 42px 1fr;
  }
  .word-picture {
    width: 39px;
    height: 39px;
  }
  .tiny-counter {
    max-width: 86px;
    white-space: normal;
    text-align: right;
  }
  .final-scene {
    align-items: flex-start;
    min-height: 132px;
    padding: 13px;
  }
  .final-scene img {
    width: 88px;
    height: 88px;
    border-radius: 21px;
  }
  .final-scene-copy strong {
    font-size: 18px;
  }
  .final-apples {
    right: 9px;
    bottom: -1px;
    font-size: 25px;
  }
  .final-option {
    gap: 8px;
    padding: 10px;
  }
  .final-option-icon {
    flex-basis: 46px;
    height: 39px;
    font-size: 15px;
  }
  .final-option small {
    font-size: 10px;
  }
  .recap-grid {
    grid-template-columns: 1fr;
  }
  .recap-grid > div {
    grid-template-columns: 90px 1fr;
    align-items: center;
    gap: 5px;
    text-align: left;
  }
  .lesson-footer {
    font-size: 10px;
  }
  .footer-characters img {
    width: 25px;
    height: 25px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .story-dialogue {
    animation: none;
  }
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
