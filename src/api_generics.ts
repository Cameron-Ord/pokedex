export interface NamedAPIResource {
 name: string,
 url: string,	
}

export interface Name {
	name: string,
	language: NamedAPIResource
}

export interface Description {
	description: string,
	language: NamedAPIResource,
}

export interface NamedAPIResourceList {
 count: number,
 next: string,
 previous: string,
 results: NamedAPIResource[]
}
