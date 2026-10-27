<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import DriverStandings, { type Driver } from '@/api/DriverStandings'
import ConstructorStandings, { type Constructor } from '@/api/ConstructorStandings'
import StandingsTable from '@/components/StandingsTable.vue'

const drivers = ref<Driver[]>([])
const constructors = ref<Constructor[]>([])
const search = ref('')
const loading = ref(true)
const error = ref('')
const tab = ref<'drivers' | 'constructors'>('drivers')

const tabs = [
  { value: 'drivers', label: 'Drivers' },
  { value: 'constructors', label: 'Constructors' },
] as const

const leader = computed(() => {
  if (tab.value === 'drivers') {
    const d = drivers.value[0]
    return d
      ? { position: d.position, name: d.full_name, team: d.team_name, points: d.points, wins: d.wins }
      : null
  }
  const c = constructors.value[0]
  return c
    ? {
        position: c.position,
        name: c.team_name,
        team: `${c.power_unit_supplier} power unit`,
        points: c.points,
        wins: c.wins,
      }
    : null
})

async function load() {
  loading.value = true
  error.value = ''
  try {
    ;[drivers.value, constructors.value] = await Promise.all([
      DriverStandings(search.value),
      ConstructorStandings(search.value),
    ])
  } catch {
    error.value = 'Could not load standings. Is the API running on :8080?'
  } finally {
    loading.value = false
  }
}

onMounted(load)
</script>

<template>
  <div class="relative min-h-screen overflow-x-hidden">
    <div class="bg-grid pointer-events-none fixed inset-0" aria-hidden="true"></div>
    <div
      class="pointer-events-none fixed -top-56 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-red-600/20 blur-[140px]"
      aria-hidden="true"
    ></div>

    <header class="sticky top-0 z-20 border-b border-white/5 bg-[#08080a]/75 backdrop-blur-xl">
      <div class="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3">
        <div class="flex h-8 w-8 -skew-x-12 items-center justify-center rounded-[3px] bg-red-600">
          <span class="skew-x-12 text-sm font-black italic">F1</span>
        </div>
        <span class="text-sm font-bold uppercase tracking-[0.25em] text-zinc-200">Dashboard</span>
        <span
          class="rounded-full bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400 ring-1 ring-white/10"
        >
          2026 Season
        </span>

        <form class="ml-auto flex w-full items-center gap-2 sm:w-auto" @submit.prevent="load">
          <label class="relative w-full sm:w-64">
            <svg
              class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" stroke-linecap="round" />
            </svg>
            <input
              v-model="search"
              type="search"
              placeholder="Search driver or team"
              class="w-full rounded-full bg-white/5 py-2 pl-9 pr-4 text-sm text-zinc-100 ring-1 ring-white/10 outline-none transition placeholder:text-zinc-500 focus:bg-white/10 focus:ring-red-500/60"
            />
          </label>
          <button
            type="submit"
            class="rounded-full bg-red-600 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-red-500 hover:shadow-[0_0_24px_rgba(220,38,38,0.45)]"
          >
            Go
          </button>
        </form>
      </div>
    </header>

    <main class="relative mx-auto max-w-6xl px-4 pb-16 pt-10">
      <section class="rise">
        <p class="text-[11px] font-semibold uppercase tracking-[0.4em] text-red-500">
          World Championship
        </p>
        <h1 class="mt-2 text-4xl font-black uppercase italic leading-none tracking-tight md:text-6xl">
          Season <span class="text-red-500">Standings</span>
        </h1>
        <div class="mt-4 h-1 w-28 bg-gradient-to-r from-red-600 to-transparent"></div>
      </section>

      <section
        v-if="leader"
        class="rise mt-8 overflow-hidden rounded-2xl bg-gradient-to-r from-red-600/50 via-white/10 to-transparent p-px"
        style="animation-delay: 80ms"
      >
        <div
          class="flex flex-col gap-4 rounded-[15px] bg-[#0c0c0f]/95 px-6 py-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6"
        >
          <div class="flex items-center gap-6">
            <span class="text-5xl font-black italic leading-none text-red-500 tabular-nums">
              {{ String(leader.position).padStart(2, '0') }}
            </span>
            <div class="min-w-0">
              <p class="text-[10px] font-semibold uppercase tracking-[0.3em] text-zinc-500">
                Championship Leader
              </p>
              <p class="truncate text-xl font-bold">{{ leader.name }}</p>
              <p class="text-xs uppercase tracking-widest text-zinc-500">{{ leader.team }}</p>
            </div>
          </div>
          <div class="flex gap-8 sm:ml-auto">
            <div class="text-right">
              <p class="text-3xl font-black tabular-nums">{{ leader.points }}</p>
              <p class="text-[10px] uppercase tracking-[0.25em] text-zinc-500">Points</p>
            </div>
            <div class="text-right">
              <p class="text-3xl font-black tabular-nums">{{ leader.wins }}</p>
              <p class="text-[10px] uppercase tracking-[0.25em] text-zinc-500">Wins</p>
            </div>
          </div>
        </div>
      </section>

      <div class="mt-8 inline-flex gap-1 rounded-full bg-white/5 p-1 ring-1 ring-white/10">
        <button
          v-for="t in tabs"
          :key="t.value"
          type="button"
          class="rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider transition-all"
          :class="
            tab === t.value
              ? 'bg-red-600 text-white shadow-[0_0_20px_rgba(220,38,38,0.45)]'
              : 'text-zinc-400 hover:text-white'
          "
          @click="tab = t.value"
        >
          {{ t.label }}
        </button>
      </div>

      <p
        v-if="error"
        class="mt-6 rounded-xl bg-red-950/50 px-5 py-4 text-sm text-red-300 ring-1 ring-red-500/30"
      >
        {{ error }}
      </p>

      <div v-if="loading" class="mt-6 space-y-2">
        <div v-for="i in 8" :key="i" class="h-11 animate-pulse rounded-lg bg-white/5"></div>
      </div>

      <div v-else :key="tab" class="rise mt-6">
        <StandingsTable
          v-if="tab === 'drivers'"
          title="Driver Standings"
          position-key="position"
          team-key="team_name"
          :rows="drivers"
          :columns="[
            { key: 'position', label: 'Pos' },
            { key: 'full_name', label: 'Driver' },
            { key: 'driver_code', label: 'Code', class: 'hidden sm:table-cell' },
            { key: 'driver_number', label: 'No', class: 'hidden sm:table-cell' },
            { key: 'team_name', label: 'Team' },
            { key: 'points', label: 'Pts' },
            { key: 'wins', label: 'Wins', class: 'hidden sm:table-cell' },
          ]"
        />

        <StandingsTable
          v-else
          title="Constructor Standings"
          position-key="position"
          team-key="team_name"
          :rows="constructors"
          :columns="[
            { key: 'position', label: 'Pos' },
            { key: 'team_name', label: 'Team' },
            { key: 'power_unit_supplier', label: 'Power Unit' },
            { key: 'points', label: 'Pts' },
            { key: 'wins', label: 'Wins', class: 'hidden sm:table-cell' },
          ]"
        />
      </div>
    </main>
  </div>
</template>
