import { defineStore } from "pinia";
import { ref } from "vue";

import type { Ref } from "vue"
import type { Pokemon } from './api_pokemon.ts'
import type { NamedAPIResource, NamedAPIResourceList } from './api_generics.ts'
import type { api_param } from './internal_types.ts'

import { make_param } from './internal_types'
import { 
    request_named_resource_list, 
    request_named_resource_list_count,
    request_pokemon_by_name,
} from './requests'
import { api_base_endpoints } from './requests'

export const pokemon_data = defineStore('pokemon_data', ()=> {
    const pokemon_named_resource_list: Ref<NamedAPIResourceList | null> = ref(null)

    let initialize_no_error: boolean = false
    let dex_position: number = 0
    let dex_window_size: number = 0;
    let dex_size: number = 0;

    //const data_needs_needs_update: Ref<boolean> = ref(false)
    //const pokemon_data_cached: Map<string, Pokemon> = new Map([])
    const pokemon_data_window: Ref<Pokemon[]> = ref([])

    async function check_init(val: Promise<boolean>){
        initialize_no_error = await val
    }

    async function assign_named_resource_list(): Promise<boolean> {
        const endpoint: string = api_base_endpoints.pokemon
        const p: api_param[] = [make_param("limit", dex_size)]
        
        pokemon_named_resource_list.value = await request_named_resource_list(p, endpoint)
        if(!pokemon_named_resource_list.value){
            console.error("Failed to fetch resource list")
            return false
        } else {
            return true 
        }
    }

    async function assign_dex_size(): Promise<boolean> {
        const _dex_size: number | null = await request_named_resource_list_count(api_base_endpoints.pokemon)
        if(_dex_size === null){
            console.error("Failed to get pokemon count")
            return false
        } else {
            dex_size = _dex_size
            return true
        }
    }

    async function initialize(_dex_position: number, _dex_window_size: number): Promise<boolean> {
        dex_position = _dex_position
        dex_window_size = _dex_window_size

        if(!await assign_dex_size()){
            return false
        }

        if(!await assign_named_resource_list()) {
            return false
        }

        if(!await pokemon_data_fill_from_position()) {
            return false
        }
        return true
    }

    function data_iteration_cond(i: number, ws: number, dp: number, ds: number, len: number): boolean {
        return i < ws && (i + dp) < ds && (i + dp) < len
    }

    async function pokemon_data_fill_from_position(): Promise<boolean> {
        if(pokemon_named_resource_list.value === null) {
            console.error("Bad resource list value")
            return false
        }
        const resources: NamedAPIResource[] = pokemon_named_resource_list.value.results
        
        // need to cache existing members before clearing
        pokemon_data_window.value.length = 0
        for(let i: number = 0; data_iteration_cond(i, dex_window_size, dex_position, dex_size, resources.length); i++){
            const pokemon_name: string = resources[i + dex_position].name
            const pokemon: Pokemon | null = await request_pokemon_by_name(pokemon_name)
            if(pokemon === null) {
                continue
            }
            pokemon_data_window.value.push(pokemon)
        }
        return true
    }

    function position_decrement() {
        dex_position += -1
    }

    function position_increment() {
        dex_position += 1
    }

    function get_pokemon_data(): readonly Pokemon[] {
        return pokemon_data_window.value
    }

    function get_dex_position(): number {
        return dex_position
    }

    function get_dex_window_size(): number {
        return dex_window_size
    }

    function set_dex_size(n: number) {
        dex_size = n
    }

    function get_dex_size(): number {
        return dex_size
    }

    return { get_pokemon_data, position_decrement, position_increment, initialize, check_init, set_dex_size, get_dex_size, get_dex_position, get_dex_window_size }
})
