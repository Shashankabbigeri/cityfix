import { useMockAuth } from './supabase';
import { mockIssueService } from './mockIssues';
import { supabaseIssueService } from './supabaseIssues';

export type { Issue } from './mockIssues';

export const issuesService = useMockAuth ? mockIssueService : supabaseIssueService;
