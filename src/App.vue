<script setup lang="ts">

import { onMounted } from 'vue'
import { pokemon_data } from './pokemon_data'

const pd = pokemon_data()

onMounted(async()=>{
    await pd.check_init(pd.initialize(0, 4))
})

</script>

<template>
    <div>


    </div>
</template>
