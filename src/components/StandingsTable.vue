<script setup lang="ts" generic="T extends Record<string, unknown>">
defineProps<{
  title: string
  columns: { key: keyof T & string; label: string; class?: string }[]
  rows: T[]
  positionKey?: keyof T & string
  teamKey?: keyof T & string
}>()

const TEAM_COLORS: Record<string, string> = {
  'Mercedes-AMG PETRONAS F1 Team': '#27F4D2',
  'Scuderia Ferrari': '#E8002D',
  'Red Bull Racing': '#3671C6',
  'McLaren Formula 1 Team': '#FF8000',
  'Visa Cash App Racing Bulls': '#6692FF',
  'Alpine F1 Team': '#FF87BC',
  'MoneyGram Haas F1 Team': '#B6BABD',
  'Audi F1 Team': '#F50537',
  'Atlassian Williams F1 Team': '#64C4FF',
  'Aston Martin Aramco F1 Team': '#229971',
  'Cadillac Formula 1 Team': '#D4AF37',
}

function teamColor(name: string) {
  return TEAM_COLORS[name] ?? '#52525b'
}

function posClass(pos: unknown) {
  const p = Number(pos)
  if (p === 1) return 'bg-red-600 text-white'
  if (p <= 3) return 'bg-white/10 text-white'
  return 'text-zinc-500'
}
</script>

<template>
  <section class="overflow-hidden rounded-2xl bg-[#0c0c0f]/90 ring-1 ring-white/10">
    <div class="flex items-center justify-between border-b border-white/5 px-5 py-4">
      <h2 class="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-zinc-200">
        <span class="h-4 w-1 -skew-x-12 bg-red-600"></span>
        {{ title }}
      </h2>
      <span class="text-[10px] uppercase tracking-[0.2em] text-zinc-600">{{ rows.length }} entries</span>
    </div>

    <div class="overflow-x-auto">
      <table class="w-full text-sm">
        <thead>
          <tr class="bg-white/2 text-left text-[10px] uppercase tracking-[0.2em] text-zinc-500">
            <th
              v-for="col in columns"
              :key="col.key"
              class="whitespace-nowrap px-3 py-3 font-semibold sm:px-5"
              :class="col.class"
            >
              {{ col.label }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="rows.length === 0">
            <td :colspan="columns.length" class="px-5 py-12 text-center text-zinc-500">No results</td>
          </tr>
          <tr
            v-for="(row, i) in rows"
            :key="i"
            class="group border-t border-white/5 transition-colors hover:bg-red-500/5"
          >
            <td v-for="col in columns" :key="col.key" class="px-3 py-2.5 sm:px-5" :class="col.class">
              <span
                v-if="col.key === positionKey"
                class="inline-flex h-7 w-7 items-center justify-center rounded-md text-sm font-bold tabular-nums"
                :class="posClass(row[col.key])"
              >
                {{ row[col.key] }}
              </span>
              <span v-else-if="col.key === teamKey" class="flex items-center gap-2.5">
                <span
                  class="h-2 w-2 shrink-0 rounded-full"
                  :style="{ backgroundColor: teamColor(String(row[col.key])) }"
                ></span>
                <span class="text-zinc-300 transition-colors group-hover:text-white">
                  {{ row[col.key] }}
                </span>
              </span>
              <span
                v-else
                class="tabular-nums"
                :class="col.key === 'points' ? 'font-bold text-white' : 'text-zinc-300'"
              >
                {{ row[col.key] }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
