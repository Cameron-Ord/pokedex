<script setup lang="ts">

import type { NamedAPIResourceList} from './api_generics.ts'
import { api_requests } from './requests.ts'
import { ref, onMounted } from 'vue'

const requests = api_requests()


onMounted(async()=>{
	const result: NamedAPIResourceList = await requests.resolve_promise(requests.request_pokemon_list(30000, 0))
    console.log(result)
})

</script>

<template>
    <div>


    </div>
</template>
