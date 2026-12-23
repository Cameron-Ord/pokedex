
import type { api_param } from './internal_types.ts'
import type { NamedAPIResourceList } from './api_generics.ts'
import type { AxiosResponse } from 'axios'
import type { Pokemon } from './api_pokemon.ts'

import { make_param } from './internal_types'
import axios from "axios";

const url_base: string = "https://pokeapi.co"
const seperator: string = "/"

export const api_base_endpoints = {
    pokemon: "api/v2/pokemon",
} as const 

function str_join(str1: string, str2: string) {
    return str1 + str2
}

function endpoint_concatenate(ep: string): string {
    return url_base + seperator + ep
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

export async function request_pokemon_by_name(name: string): Promise<Pokemon | null> {
    const endpoint = str_join(str_join(api_base_endpoints.pokemon, seperator), name)
    const resp: AxiosResponse | null = await get_request([], endpoint)
    if(!resp) {
        return null
    }
    const resp_data: Pokemon = resp.data
    return resp_data
}

export async function request_named_resource_list_count(endpoint: string): Promise<number | null> {
    if(!endpoint){
        return null
    }

    const resp: AxiosResponse | null = await get_request([make_param("limit", 1)], endpoint)
    if(!resp){
        return null
    }
    
    const resp_data: NamedAPIResourceList = resp.data
    return resp_data.count
}

export async function request_named_resource_list(list: api_param[], endpoint: string): Promise<NamedAPIResourceList | null> {
    if(!endpoint){
        return null
    }

    const resp: AxiosResponse | null = await get_request(list, endpoint)
    if(!resp){
        return null
    }
    return resp.data
}

