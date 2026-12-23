import type { NamedAPIResource } from './api_generics.ts'

// Abilities
export interface PokemonAbility {
	is_hidden: boolean,
	slot: number,
	ability: NamedAPIResource
}

export interface PokemonAbilityPast {
	generation: NamedAPIResource,
	abilities: PokemonAbility[],
}

// Held items
export interface PokemonHeldItemVersion {
	version: NamedAPIResource,
	rarity: number,
}

export interface PokemonHeldItem {
	item: NamedAPIResource,
	version_details: PokemonHeldItemVersion[],
}

// Versions
export interface VersionGameIndex {
	game_index: number,
	version: NamedAPIResource[],
}

// Moves
export interface PokemonMoveVersion {
	move_learn_method: NamedAPIResource,
	version_group: NamedAPIResource,
	level_learned_at: number,
	order: number,
	enhancement_level: number,
}

export interface PokemonMove {
	move: NamedAPIResource
	version_group_details: PokemonMoveVersion[]	
}

// Types
export interface PokemonType {
	slot: number,
	type: NamedAPIResource,
}

export interface PokemonTypePast {
	generation: NamedAPIResource,
	types: PokemonType[]
}
// Stats

export interface PokemonStat {
	stat: NamedAPIResource,
	effort: number,
	base_stat: number,
}

export interface PokemonStatPast {
	generation: NamedAPIResource,
	stats: PokemonStat[],
}

// Pokemon Sprites

export interface PokemonSpritesOtherDreamWorld {
	front_default: string,
	front_female: string,
}

export interface PokemonSpritesOtherHome {
	front_default: string,
	front_female: string,
	front_shiny: string,
	front_shiny_female: string,
}

export interface PokemonSpritesOtherShowdown {
	front_default: string,
	front_female: string,
	front_shiny: string,
	front_shiny_female: string,
	back_default: string,
	back_female: string,
	back_shiny: string,
	back_shiny_female: string,
}

export interface PokemonSpritesOtherOfficialArtwork {
	front_default: string,
	front_shiny: string,
	versions: {},
}

export interface PokemonSpritesOther {
	dream_world: PokemonSpritesOtherDreamWorld,
	home: PokemonSpritesOtherHome,
	showdown: PokemonSpritesOtherShowdown,
	official_artwork: PokemonSpritesOtherOfficialArtwork,
}

export interface PokemonSprites {
	front_default: string,
	front_shiny: string,
	front_female: string,
	front_shiny_female: string,
	back_default: string,
	back_shint: string,
	back_female: string,
	back_shiny_female: string,
	other: PokemonSpritesOther,
	versions: {}
}

// Pokemon Cries
export interface PokemonCries {
	latest: string,
	legacy: string,
}

// Pokemon entity
export interface Pokemon {
	id: number,
	name: string,
	base_experience: number,
	height: number,
	id_default: boolean,
	order: number,
	weight: number,
	abilities: PokemonAbility[],
	forms: NamedAPIResource[],
	game_indices: VersionGameIndex[],
	held_items: PokemonHeldItem[],
	location_area_encounters: string,
	moves: PokemonMove[]
	past_types: PokemonTypePast[]
	past_abilities: PokemonAbilityPast[],
	past_stats: PokemonStatPast[],
	sprites: PokemonSprites,
	cries: PokemonCries,
	species: NamedAPIResource,
	stats: PokemonStat[],
	types: PokemonType[],	
}
