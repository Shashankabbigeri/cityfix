import { supabase } from './supabase';

// Reuse the Issue shape used by mock service for minimal code changes
export type { Issue } from './mockIssues';

// Supabase-backed Issues service
class SupabaseIssueService {
  async createIssue(issueData: Omit<import('./mockIssues').Issue, 'id' | 'created_at' | 'updated_at' | 'status'>): Promise<{ data: import('./mockIssues').Issue | null; error: { message: string } | null }> {
    try {
      const payload = {
        user_id: issueData.user_id,
        title: issueData.title,
        description: issueData.description,
        category: issueData.category,
        urgency: issueData.urgency,
        location: issueData.location, // jsonb
        photos: issueData.photos,     // text[] of URLs
        status: 'pending',
      };
      const { data, error } = await supabase
        .from('issues')
        .insert(payload)
        .select()
        .single();

      if (error) return { data: null, error: { message: error.message } };

      return { data: data as any, error: null };
    } catch (e: any) {
      return { data: null, error: { message: e?.message || 'Failed to create issue' } };
    }
  }

  async getIssues(userId?: string): Promise<{ data: import('./mockIssues').Issue[] | null; error: { message: string } | null }> {
    try {
      let query = supabase
        .from('issues')
        .select('*')
        .order('created_at', { ascending: false });

      if (userId) {
        query = query.eq('user_id', userId);
      }

      const { data, error } = await query;
      if (error) return { data: null, error: { message: error.message } };
      return { data: (data || []) as any, error: null };
    } catch (e: any) {
      return { data: null, error: { message: e?.message || 'Failed to fetch issues' } };
    }
  }

  async updateIssueStatus(issueId: string, status: 'pending' | 'in_progress' | 'resolved' | 'rejected') {
    try {
      const { data, error } = await supabase
        .from('issues')
        .update({ status, updated_at: new Date().toISOString() })
        .eq('id', issueId)
        .select()
        .single();

      if (error) return { data: null, error: { message: error.message } };
      return { data: data as any, error: null };
    } catch (e: any) {
      return { data: null, error: { message: e?.message || 'Failed to update issue status' } };
    }
  }

  async uploadPhoto(file: File): Promise<{ data: { publicUrl: string } | null; error: { message: string } | null }> {
    try {
      const bucket = 'issue-photos';
      const fileExt = file.name.split('.').pop() || 'jpg';
      const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`;

      const { error: uploadError } = await supabase.storage.from(bucket).upload(path, file, {
        cacheControl: '3600',
        upsert: false,
      });
      if (uploadError) return { data: null, error: { message: uploadError.message } };

      const { data: publicUrl } = supabase.storage.from(bucket).getPublicUrl(path);
      return { data: { publicUrl: publicUrl.publicUrl }, error: null };
    } catch (e: any) {
      return { data: null, error: { message: e?.message || 'Failed to upload photo' } };
    }
  }
}

export const supabaseIssueService = new SupabaseIssueService();
