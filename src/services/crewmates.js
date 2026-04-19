import { supabase } from '../lib/supabaseClient'

const TABLE_NAME = 'crewmates'

export async function getAllCrewmates() {
    const { data, error } = await supabase
        .from(TABLE_NAME)
        .select('*')
        .order('created_at', { ascending: false })

    if (error) throw error
    return data
}

export async function getCrewmateById(id) {
    const { data, error } = await supabase
        .from(TABLE_NAME)
        .select('*')
        .eq('id', Number(id))
        .maybeSingle()

    if (error) throw error
    return data
}

export async function createCrewmate(payload) {
    const newCrewmate = {
        name: payload.name,
        role: payload.role,
        speed: payload.speed,
        color: payload.color,
        hometown: payload.hometown,
        catchphrase: payload.catchphrase,
    }

    const { data, error } = await supabase
        .from(TABLE_NAME)
        .insert([newCrewmate])
        .select()
        .single()

    if (error) throw error
    return data
}

export async function updateCrewmate(id, payload) {
    // 兜底过滤：即使外面误传了 id / created_at，也不会进入 update
    const {
        id: _ignoreId,
        created_at: _ignoreCreatedAt,
        ...rest
    } = payload || {}

    const updatedCrewmate = {
        name: rest.name,
        role: rest.role,
        speed: rest.speed,
        color: rest.color,
        hometown: rest.hometown,
        catchphrase: rest.catchphrase,
    }

    const { data, error } = await supabase
        .from(TABLE_NAME)
        .update(updatedCrewmate)
        .eq('id', Number(id))
        .select()
        .single()

    if (error) throw error
    return data
}

export async function deleteCrewmate(id) {
    const { error } = await supabase
        .from(TABLE_NAME)
        .delete()
        .eq('id', Number(id))

    if (error) throw error
}