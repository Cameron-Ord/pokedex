<script setup lang="ts">
import PokeCards  from './comp/PokeCards.vue'

import { onMounted } from 'vue'
import { pokemon_data } from './pokemon_data'

const pd = pokemon_data()

onMounted(async()=>{
    console.log(await pd.check_init(pd.initialize(0, 16)))
})

</script>

<template>
    <div>
        <PokeCards />
    </div>
</template>
