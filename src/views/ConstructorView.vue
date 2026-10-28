<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import ConstructorDetail, { type Constructor as Constructor } from '@/api/ConstructorDetail'
import { teamColor } from '@/lib/teamColors'

const route = useRoute()
const name = computed(() => String(route.params.name ?? ''))

const constructor = ref<Constructor | null>(null)
const loading = ref(true)
const error = ref('')

async function load() {
  loading.value = true
  error.value = ''
  try {
    const rows = await ConstructorDetail(name.value)
    constructor.value = rows[0] ?? null
  } catch {
    error.value = 'Could not load constructor. Is the API running on :8080?'
  } finally {
    loading.value = false
  }
}

onMounted(load)
</script>

<template>
  <main class="relative mx-auto max-w-6xl px-4 pb-16 pt-8">
    <RouterLink
      to="/"
      class="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.25em] text-zinc-400 transition-colors hover:text-white"
    >
      <span aria-hidden="true">←</span> Back to standings
    </RouterLink>

    <div v-if="loading" class="mt-8 space-y-4">
      <div class="h-40 animate-pulse rounded-2xl bg-white/5"></div>
      <div class="grid grid-cols-3 gap-3">
        <div v-for="i in 3" :key="i" class="h-24 animate-pulse rounded-2xl bg-white/5"></div>
      </div>
    </div>

    <p
      v-else-if="error"
      class="mt-8 rounded-xl bg-red-950/50 px-5 py-4 text-sm text-red-300 ring-1 ring-red-500/30"
    >
      {{ error }}
    </p>

    <p
      v-else-if="!constructor"
      class="mt-8 rounded-2xl bg-[#0c0c0f]/90 px-5 py-12 text-center text-sm text-zinc-500 ring-1 ring-white/10"
    >
      No constructor found for “{{ name }}”.
    </p>

    <template v-else>
      <section
        class="rise mt-8 overflow-hidden rounded-2xl bg-gradient-to-r from-red-600/50 via-white/10 to-transparent p-px"
      >
        <div class="rounded-[15px] bg-[#0c0c0f]/95 px-6 py-8 sm:px-10 sm:py-10">
          <p class="text-[10px] font-semibold uppercase tracking-[0.35em] text-zinc-500">
            Driver Profile
          </p>
          <h1
            class="mt-3 break-words text-4xl font-black uppercase italic leading-none tracking-tight sm:text-5xl"
          >
            {{ constructor.name }}
          </h1>

          <div class="mt-5 flex flex-wrap items-center gap-3 text-xs uppercase tracking-widest">
            <span
              class="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5 text-zinc-300 ring-1 ring-white/10"
            >
              <span
                class="h-2 w-2 rounded-full"
                :style="{ backgroundColor: teamColor(constructor.name) }"
              ></span>
              {{ constructor.name }}
            </span>
            <span class="rounded-full bg-white/5 px-3 py-1.5 text-zinc-400 ring-1 ring-white/10">
              {{ constructor.power_unit_supplier }}
            </span>
          </div>
        </div>
      </section>

      <section class="rise mt-4 grid grid-cols-3 gap-3" style="animation-delay: 80ms">
        <div class="rounded-2xl bg-[#0c0c0f]/90 px-5 py-6 ring-1 ring-white/10">
          <p class="text-3xl font-black tabular-nums sm:text-4xl">{{ constructor.points }}</p>
          <p class="mt-1 text-[10px] uppercase tracking-[0.25em] text-zinc-500">Points</p>
        </div>
        <div class="rounded-2xl bg-[#0c0c0f]/90 px-5 py-6 ring-1 ring-white/10">
          <p class="text-3xl font-black tabular-nums sm:text-4xl">{{ constructor.wins }}</p>
          <p class="mt-1 text-[10px] uppercase tracking-[0.25em] text-zinc-500">Wins</p>
        </div>
        <div class="rounded-2xl bg-[#0c0c0f]/90 px-5 py-6 ring-1 ring-white/10">
          <p class="text-3xl font-black tabular-nums text-red-500 sm:text-4xl">
            {{ constructor.world_championships }}
          </p>
          <p class="mt-1 text-[10px] uppercase tracking-[0.25em] text-zinc-500">Titles</p>
        </div>
      </section>
    </template>
  </main>
</template>
