<script setup lang="ts">
import { pokemon_data } from '../pokemon_data'
import { computed } from 'vue'

import type { Pokemon } from '../api_pokemon.ts'
import type { ComputedRef } from 'vue'

const pd = pokemon_data()
const list: ComputedRef<readonly Pokemon[]> = computed(()=>pd.get_pokemon_data()) 

</script>

<template>
    <div class="grid centered grid_templ_col">
        <div v-for="item in list" class="grid centered">
            <img :src="item.sprites.front_default" class="poke_image" alt="pokemon sprite">
            <p>{{ item.name }}</p>
        </div>
    </div>
</template>
