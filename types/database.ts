// types/database.ts
export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export interface Database {
  public: {
    Tables: {
      buyers: {
        Row: {
          id: string;
          ownerId: string;
          name: string;
          email: string | null;
          phone: string | null;
          company: string | null;
          status: Database['public']['Enums']['buyer_status'];
          tags: string[] | null;
          budget: string | null;
          notes: string | null;
          createdAt: string;
          updatedAt: string;
        };
        Insert: {
          id?: string;
          ownerId: string;
          name: string;
          email?: string | null;
          phone?: string | null;
          company?: string | null;
          status?: Database['public']['Enums']['buyer_status'];
          tags?: string[] | null;
          budget?: string | null;
          notes?: string | null;
          createdAt?: string;
          updatedAt?: string;
        };
        Update: Partial<Database['public']['Tables']['buyers']['Insert']>;
      };

      buyer_history: {
        Row: {
          id: string;
          buyerId: string;
          changes: Json;
          changedAt: string;
        };
        Insert: {
          id?: string;
          buyerId: string;
          changes: Json;
          changedAt?: string;
        };
        Update: Partial<Database['public']['Tables']['buyer_history']['Insert']>;
      };
    };
    Views: {};
    Functions: {};
    Enums: {
      buyer_status: 'NEW' | 'CONTACTED' | 'QUALIFIED' | 'LOST' | 'WON';
    };
  };
}
