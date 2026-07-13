import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm'
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

export async function getUserProfile(userId) {
    const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single()
    
    if (error && error.code !== 'PGRST116') {
        console.error('Error fetching profile:', error)
        return null
    }
    return data
}

export async function createUserProfile(userId, username, avatarColor = '#48bb78') {
    const { data, error } = await supabase
        .from('profiles')
        .insert([{
            id: userId,
            username: username,
            bio: '🌿 New to NebulaChat!',
            avatar_color: avatarColor,
            online: true,
            last_seen: new Date().toISOString(),
            followers: [],
            following: [],
            friend_requests: []
        }])
        .select()
        .single()
    
    if (error) {
        console.error('Error creating profile:', error)
        return null
    }
    return data
}

export async function updateUserOnlineStatus(userId, isOnline) {
    const { error } = await supabase
        .from('profiles')
        .update({ 
            online: isOnline,
            last_seen: new Date().toISOString()
        })
        .eq('id', userId)
    
    if (error) console.error('Error updating online status:', error)
}