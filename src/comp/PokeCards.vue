<script setup lang="ts">
import { pokemon_data } from '../pokemon_data'
import { computed } from 'vue'

import type { Pokemon } from '../api_pokemon.ts'
import type { ComputedRef } from 'vue'

const pd = pokemon_data()
const list: ComputedRef<readonly Pokemon[]> = computed(()=>pd.get_pokemon_data()) 

</script>

<template>
    <div>
        <div v-for="item in list">
            <img :src="item.sprites.front_default" alt="pokemon sprite">
        </div>
    </div>
</template>
