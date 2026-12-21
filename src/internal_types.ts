
export interface api_param {
    name: string,
    value: string | number
}

export function make_param(_name: string, _value: string | number): api_param {
    return { name: _name, value: _value }
}
