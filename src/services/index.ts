import { isSupabaseConfigured } from './supabaseClient';
import { localStorageTaskService } from './localStorageService';
import { supabaseTaskService } from './supabaseService';
import { ITaskService } from './taskService';

export const taskService: ITaskService = isSupabaseConfigured
  ? supabaseTaskService
  : localStorageTaskService;

export * from './taskService';
export * from './localStorageService';
export * from './supabaseService';
export * from './supabaseClient';
