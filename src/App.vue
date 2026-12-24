<script setup lang="ts">
import PokeCards  from './comp/PokeCards.vue'

import { onMounted } from 'vue'
import { pokemon_data } from './pokemon_data'

const pd = pokemon_data()

onMounted(async()=>{
    pd.check_init(pd.initialize(0, 8))
})

</script>

<template>
    <div class="grid main">
        <PokeCards />
    </div>
</template>

<style lang="css"> 
#app{
    min-height: 100vh;
}
</style>
