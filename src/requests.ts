import { defineStore } from "pinia";
import { computed, ref } from "vue";
import type { Pokemon } from './api_pokemon.ts'
import type { NamedAPIResourceList } from './api_generics.ts'

import axios from "axios";

export const api_requests = defineStore('api_requests', ()=> {

    const url_base: string = "https://pokeapi.co"

	const endpoints = {
		pokemon: "/api/v2/pokemon/",
        berry: "/api/v2/berry/",
        generation: "/api/v2/generation/",
        item: "/api/v2/item/",
	} as const


    function endpoint_concatentate(ep: string): string {
        return url_base + ep
    }

	async function request_pokemon_list(_limit: number, _offset: number): Promise<NamedAPIResourceList | null> {
		try {
			const resp: T = await axios.get(endpoint_concatentate(endpoints.pokemon), {
				params: {
					limit: _limit,
					offset: _offset
				} 
			})
			return resp['data']
		} catch (error) {
			return null
		}
	}

	return { request_pokemon_list }
})
