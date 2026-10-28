<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import DriverStandings, { type Driver } from '@/api/DriverStandings'
import ConstructorStandings, { type Constructor } from '@/api/ConstructorStandings'
import StandingsTable from '@/components/StandingsTable.vue'

const router = useRouter()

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

function openDriver(row: Driver) {
  router.push({ name: 'driver', params: { name: row.full_name } })
}

function openConstructor(row: Constructor) {
  router.push({ name: 'constructor', params: { name: row.team_name } })
}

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
  <main class="relative mx-auto max-w-6xl px-4 pb-16 pt-10">
    <section class="rise flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div>
        <p class="text-[11px] font-semibold uppercase tracking-[0.4em] text-red-500">
          World Championship
        </p>
        <h1 class="mt-2 text-4xl font-black uppercase italic leading-none tracking-tight md:text-6xl">
          Season <span class="text-red-500">Standings</span>
        </h1>
        <div class="mt-4 h-1 w-28 bg-gradient-to-r from-red-600 to-transparent"></div>
      </div>

      <form class="flex w-full items-center gap-2 md:w-auto" @submit.prevent="load">
        <label class="relative w-full md:w-64">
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
        clickable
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
        @select="openDriver"
      />

      <StandingsTable
        v-else
        title="Constructor Standings"
        position-key="position"
        team-key="team_name"
        clickable
        :rows="constructors"
        :columns="[
          { key: 'position', label: 'Pos' },
          { key: 'team_name', label: 'Team' },
          { key: 'power_unit_supplier', label: 'Power Unit' },
          { key: 'points', label: 'Pts' },
          { key: 'wins', label: 'Wins', class: 'hidden sm:table-cell' },
        ]"
        @select="openConstructor"
      />
    </div>
  </main>
</template>
