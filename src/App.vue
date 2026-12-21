<script setup lang="ts">

import { api_requests } from './requests'
import { make_param } from './internal_types'
import { onMounted } from 'vue'

import type { NamedAPIResourceList } from './api_generics'

const requests = api_requests()

onMounted(async()=>{
    const n: number | null = await requests.request_pokemon_count()
    if(!n){
        return
    }
    
    const pokemon: NamedAPIResourceList | null = await requests.request_pokemon_list([make_param("limit", n)])
    if(!pokemon) {
        return
    }
})

</script>

<template>
    <div>


    </div>
</template>
