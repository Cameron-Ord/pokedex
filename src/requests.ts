import { defineStore } from "pinia";

import type { api_param } from './internal_types.ts'
import type { NamedAPIResourceList } from './api_generics.ts'
import type { AxiosResponse } from 'axios'

import { make_param } from './internal_types'
import axios from "axios";

export const api_requests = defineStore('api_requests', ()=> {
    const url_base: string = "https://pokeapi.co"

	const endpoints = {
		pokemon: "/api/v2/pokemon/",
        berry: "/api/v2/berry/",
        generation: "/api/v2/generation/",
        item: "/api/v2/item/",
	} as const

    function endpoint_concatenate(ep: string): string {
        return url_base + ep
    }

    function param_list_to_obj(list: api_param[]): { [key: string]: string | number } {
        const params: { [key: string]: string | number }  = {}
        for(let i = 0; i < list.length; i++){
            const name: string = list[i].name
            const value: string | number = list[i].value
            params[name] = value
        }
        return params
    }

    async function get_request(list: api_param[], endpoint: string): Promise<AxiosResponse | null> {
        const params = param_list_to_obj(list)
        try {
            return axios.get(endpoint_concatenate(endpoint), { params })
        } catch (err) {
            return null
        }
    }

    async function request_pokemon_count(): Promise<number | null> {
        const param_list: api_param[] = [make_param("limit", 1)]
        const resp: AxiosResponse | null = await get_request(param_list, endpoints.pokemon)
        if(!resp){
            return null
        }
        const resp_data: NamedAPIResourceList = resp.data
        return resp_data.count
    }

	async function request_pokemon_list(list: api_param[]): Promise<NamedAPIResourceList | null> {
        const resp: AxiosResponse | null = await get_request(list, endpoints.pokemon)
        if(!resp){
            return null
        }
        return resp.data
	}

	return { request_pokemon_count, request_pokemon_list }
})
