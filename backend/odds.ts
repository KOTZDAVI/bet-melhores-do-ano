
import { createClient } from '@supabase/supabase-js';
import { calculateDynamicOdds } from '../utils/bettingLogic';

// This is a simulated backend function that would run on Supabase Edge Functions or as a Database Trigger.
// In a real scenario, you would use the Supabase Admin Client to access the database.

const supabaseUrl = process.env.SUPABASE_URL || 'https://your-project.supabase.co';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'your-service-role-key';
const supabase = createClient(supabaseUrl, supabaseKey);

interface VotePayload {
    categoryId: string;
    candidateId: string;
    points: number;
}

export async function handleNewVote(payload: VotePayload) {
    const { categoryId, candidateId, points } = payload;

    console.log(`Processing new vote: ${points} points for candidate ${candidateId} in category ${categoryId}`);

    // 1. Fetch current pool state for the category
    // This is a simplified query. In production, you'd likely have a 'pools' table or aggregate 'votes' table.
    const { data: categoryData, error: fetchError } = await supabase
        .from('categories')
        .select('total_pool, candidates')
        .eq('id', categoryId)
        .single();

    if (fetchError || !categoryData) {
        console.error('Error fetching category data:', fetchError);
        return;
    }

    // 2. Update the pools
    // We need to update both the global category pool and the specific candidate's pool.
    // Note: In a real high-concurrency app, you would use atomic increments or stored procedures.

    const newTotalPool = (categoryData.total_pool || 0) + points;

    const updatedCandidates = categoryData.candidates.map((candidate: any) => {
        if (candidate.id === candidateId) {
            const currentOptionPool = candidate.pool || 0;
            const newOptionPool = currentOptionPool + points;

            // 3. Recalculate Odds
            // We calculate odds based on the NEW total pool and NEW option pool
            // Note: We might want to recalculate odds for ALL candidates since the Total Pool changed.
            return {
                ...candidate,
                pool: newOptionPool,
                // We will update odds for all in the next step, but we update the pool here.
            };
        }
        return candidate;
    });

    // 4. Recalculate Odds for ALL candidates in the category
    // Because the Total Pool increased, the odds for non-voted candidates will slightly increase (Total / Option).
    const finalCandidates = updatedCandidates.map((candidate: any) => {
        const optionPool = candidate.pool || 0;
        const newOdds = calculateDynamicOdds(optionPool, newTotalPool);
        return {
            ...candidate,
            odds: newOdds
        };
    });

    // 5. Save back to Database
    const { error: updateError } = await supabase
        .from('categories')
        .update({
            total_pool: newTotalPool,
            candidates: finalCandidates
        })
        .eq('id', categoryId);

    if (updateError) {
        console.error('Error updating odds:', updateError);
    } else {
        console.log('Odds updated successfully!');
    }
}
