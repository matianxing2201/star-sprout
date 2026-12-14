<script setup lang="ts">
import { computed, ref } from 'vue'

import { ROUTE_NAMES } from '@/app/router/route-names'
import { mouseGames, mouseScenes } from '@/content/kindergarten/two-mice'
import { publicAsset } from '@/shared/utils'
import { KButton } from '@/ui'

const sceneIndex = ref(0)
const lineIndex = ref(0)
const scene = computed(() => mouseScenes[sceneIndex.value]!)
const currentLine = computed(() => scene.value.lines[lineIndex.value]!)

function changeScene(index: number) {
  sceneIndex.value = index
  lineIndex.value = 0
}

const gameIndex = ref<number | null>(null)
const game = computed(() => gameIndex.value === null ? null : mouseGames[gameIndex.value])
const actionIndex = ref(0)

function openGame(index: number) {
  gameIndex.value = index
  actionIndex.value = 0
}
</script>

<template>
  <div class="mx-auto grid max-w-4xl gap-5">
    <KButton class="justify-self-start" variant="ghost" :to="{ name: ROUTE_NAMES.kindergarten }">
      ← 返回幼儿园
    </KButton>
    <header>
      <p class="text-ink-soft">故事表演 · 第一课 · 3–6 岁</p>
      <h1 class="font-display text-3xl text-ink">两只老鼠比胆子</h1>
      <p class="mt-2 text-ink-soft">准备两张老鼠角色牌、一张猫咪角色牌和两个站位标记。老师读旁白，孩子轮流扮演角色。</p>
    </header>

    <section class="grid gap-4 rounded-card border-2 border-line bg-surface p-5 shadow-sticker" aria-label="故事分镜">
      <p class="text-sm text-ink-soft">第 {{ sceneIndex + 1 }} / {{ mouseScenes.length }} 幕</p>
      <figure class="overflow-hidden rounded-tile border-2 border-ink bg-paper-deep">
        <img
          :key="sceneIndex"
          :src="publicAsset(`images/kindergarten/two-mice/scene-${sceneIndex + 1}.jpg`)"
          :alt="scene.drawing"
          class="block h-auto w-full"
          width="960"
          height="640"
        >
        <figcaption class="grid gap-1 border-t-2 border-ink bg-surface px-4 py-3 text-center" aria-live="polite">
          <strong class="text-sm text-ink-soft">{{ currentLine[0] }}</strong>
          <span class="font-display text-lg leading-relaxed text-ink">{{ currentLine[1] }}</span>
        </figcaption>
      </figure>
      <section class="grid gap-3 rounded-tile bg-paper-deep p-4" aria-label="本幕台词">
        <h3 class="font-display text-lg">{{ scene.title }}</h3>
        <div class="flex flex-wrap items-center justify-between gap-2">
          <KButton variant="soft" :disabled="sceneIndex === 0" @click="changeScene(sceneIndex - 1)">
            上一幕
          </KButton>
          <KButton variant="soft" :disabled="lineIndex === 0" @click="lineIndex--">
            上一句
          </KButton>
          <span class="text-sm">{{ lineIndex + 1 }} / {{ scene.lines.length }}</span>
          <KButton tone="language" :disabled="lineIndex >= scene.lines.length - 1" @click="lineIndex++">
            下一句
          </KButton>
          <KButton tone="language" :disabled="sceneIndex >= mouseScenes.length - 1" @click="changeScene(sceneIndex + 1)">
            下一幕
          </KButton>
        </div>
      </section>
      <details class="rounded-tile border border-line p-3">
        <summary class="cursor-pointer font-bold">老师用剧本 · 第 {{ sceneIndex + 1 }} 幕</summary>
        <ul class="grid gap-2">
          <li v-for="([role, line], index) in scene.lines" :key="index" class="rounded-tile bg-paper-deep p-3 leading-relaxed">
            <strong>{{ role }}</strong>
            <p v-if="sceneIndex === 2 && index >= 2">
              在这个世界上，<strong>我</strong>{{ role }}的胆子<strong>最大</strong>！
            </p>
            <p v-else>{{ line }}</p>
          </li>
        </ul>
        <p><strong>语气秘籍</strong> {{ scene.cue }}</p>
        <p class="rounded-tile border border-line bg-paper-deep p-3"><strong>老师说</strong> “{{ scene.teacher }}”</p>
      </details>
    </section>

    <section class="grid gap-4 rounded-card border-2 border-line bg-surface p-5 shadow-sticker">
      <h2 class="font-display text-2xl">表演小游戏</h2>
      <div class="flex flex-wrap gap-2">
        <KButton v-for="(item, index) in mouseGames" :key="item.title" variant="soft" :aria-pressed="gameIndex === index" @click="openGame(index)">
          {{ item.goal }}
        </KButton>
      </div>
      <div v-if="game" class="grid gap-3 rounded-tile bg-paper-deep p-4">
        <h3 class="font-display text-xl">{{ game.title }}</h3>
        <p><strong>老师说</strong> “{{ game.teacher }}”</p>
        <p class="text-xl font-bold" aria-live="polite">{{ game.actions[actionIndex] }}</p>
        <div>
          <KButton v-if="actionIndex < game.actions.length - 1" tone="language" @click="actionIndex++">
            {{ gameIndex === 1 && actionIndex === 1 ? '老师点这里出暗号' : '下一个动作' }}
          </KButton>
          <KButton v-else variant="soft" @click="actionIndex = 0">再练一次</KButton>
        </div>
      </div>
    </section>

    <section class="rounded-card border-2 border-line bg-surface p-5">
      <h2 class="font-display text-2xl">一起上台</h2>
      <p class="mt-2 leading-relaxed">老师翻漫画卡，三位小演员轮流接台词。其他孩子当节奏小队，接说“脚丫～耳朵～”。小一点的孩子可以只说“最大！”或跟着做动作。</p>
      <p class="mt-3"><strong>老师说</strong> “谁能做一个动作，让大家看出小老鼠刚才害怕了？演完一起鞠躬，给今天的小演员拍拍手！”</p>
    </section>
  </div>
</template>
