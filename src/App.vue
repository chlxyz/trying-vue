<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="relative min-h-screen overflow-x-hidden">
    <div class="bg-grid pointer-events-none fixed inset-0" aria-hidden="true"></div>
    <div
      class="pointer-events-none fixed -top-56 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-red-600/20 blur-[140px]"
      aria-hidden="true"
    ></div>

    <header class="sticky top-0 z-20 border-b border-white/5 bg-[#08080a]/75 backdrop-blur-xl">
      <div class="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
        <RouterLink to="/" class="flex items-center gap-3 transition-opacity hover:opacity-80">
          <div class="flex h-8 w-8 -skew-x-12 items-center justify-center rounded-[3px] bg-red-600">
            <span class="skew-x-12 text-sm font-black italic">F1</span>
          </div>
          <span class="text-sm font-bold uppercase tracking-[0.25em] text-zinc-200">Dashboard</span>
        </RouterLink>
        <span
          class="rounded-full bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400 ring-1 ring-white/10"
        >
          2026 Season
        </span>
      </div>
    </header>

    <RouterView />
  </div>
</template>
