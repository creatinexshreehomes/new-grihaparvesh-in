export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5";
  };
  public: {
    Tables: {
      agents: {
        Row: {
          agency_name: string | null;
          bio: string | null;
          created_at: string | null;
          districts: string[] | null;
          experience_years: number | null;
          id: string;
          languages: string[] | null;
          lead_quota: number | null;
          leads_used: number | null;
          photo_url: string | null;
          plan_expiry: string | null;
          plan_type: string | null;
          rating: number | null;
          rera_number: string | null;
          total_deals: number | null;
          user_id: string | null;
          verified: boolean | null;
        };
        Insert: {
          agency_name?: string | null;
          bio?: string | null;
          created_at?: string | null;
          districts?: string[] | null;
          experience_years?: number | null;
          id?: string;
          languages?: string[] | null;
          lead_quota?: number | null;
          leads_used?: number | null;
          photo_url?: string | null;
          plan_expiry?: string | null;
          plan_type?: string | null;
          rating?: number | null;
          rera_number?: string | null;
          total_deals?: number | null;
          user_id?: string | null;
          verified?: boolean | null;
        };
        Update: {
          agency_name?: string | null;
          bio?: string | null;
          created_at?: string | null;
          districts?: string[] | null;
          experience_years?: number | null;
          id?: string;
          languages?: string[] | null;
          lead_quota?: number | null;
          leads_used?: number | null;
          photo_url?: string | null;
          plan_expiry?: string | null;
          plan_type?: string | null;
          rating?: number | null;
          rera_number?: string | null;
          total_deals?: number | null;
          user_id?: string | null;
          verified?: boolean | null;
        };
        Relationships: [
          {
            foreignKeyName: "agents_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      leads: {
        Row: {
          budget_max: number | null;
          budget_min: number | null;
          buyer_email: string | null;
          buyer_name: string;
          buyer_phone: string;
          created_at: string | null;
          id: string;
          message: string | null;
          property_id: string | null;
          status: string | null;
        };
        Insert: {
          budget_max?: number | null;
          budget_min?: number | null;
          buyer_email?: string | null;
          buyer_name: string;
          buyer_phone: string;
          created_at?: string | null;
          id?: string;
          message?: string | null;
          property_id?: string | null;
          status?: string | null;
        };
        Update: {
          budget_max?: number | null;
          budget_min?: number | null;
          buyer_email?: string | null;
          buyer_name?: string;
          buyer_phone?: string;
          created_at?: string | null;
          id?: string;
          message?: string | null;
          property_id?: string | null;
          status?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "leads_property_id_fkey";
            columns: ["property_id"];
            isOneToOne: false;
            referencedRelation: "properties";
            referencedColumns: ["id"];
          },
        ];
      };
      profiles: {
        Row: {
          avatar_url: string | null;
          created_at: string | null;
          email: string | null;
          id: string;
          name: string | null;
          phone: string | null;
          role: string | null;
        };
        Insert: {
          avatar_url?: string | null;
          created_at?: string | null;
          email?: string | null;
          id: string;
          name?: string | null;
          phone?: string | null;
          role?: string | null;
        };
        Update: {
          avatar_url?: string | null;
          created_at?: string | null;
          email?: string | null;
          id?: string;
          name?: string | null;
          phone?: string | null;
          role?: string | null;
        };
        Relationships: [];
      };
      properties: {
        Row: {
          age_years: number | null;
          amenities: string[] | null;
          area_sqft: number | null;
          bhk: number | null;
          city: string;
          contact_name: string | null;
          contact_phone: string | null;
          created_at: string | null;
          description: string | null;
          district: string;
          facing: string | null;
          featured: boolean | null;
          flood_risk: string | null;
          floor_no: number | null;
          furnishing: string | null;
          id: string;
          images: string[] | null;
          locality: string | null;
          parking: boolean | null;
          pincode: string | null;
          posted_by: string | null;
          price: number;
          purpose: string | null;
          rera_number: string | null;
          status: string | null;
          title: string;
          total_floors: number | null;
          type: string | null;
          user_id: string | null;
          vastu_score: number | null;
          verified: boolean | null;
          views: number | null;
        };
        Insert: {
          age_years?: number | null;
          amenities?: string[] | null;
          area_sqft?: number | null;
          bhk?: number | null;
          city: string;
          contact_name?: string | null;
          contact_phone?: string | null;
          created_at?: string | null;
          description?: string | null;
          district: string;
          facing?: string | null;
          featured?: boolean | null;
          flood_risk?: string | null;
          floor_no?: number | null;
          furnishing?: string | null;
          id?: string;
          images?: string[] | null;
          locality?: string | null;
          parking?: boolean | null;
          pincode?: string | null;
          posted_by?: string | null;
          price: number;
          purpose?: string | null;
          rera_number?: string | null;
          status?: string | null;
          title: string;
          total_floors?: number | null;
          type?: string | null;
          user_id?: string | null;
          vastu_score?: number | null;
          verified?: boolean | null;
          views?: number | null;
        };
        Update: {
          age_years?: number | null;
          amenities?: string[] | null;
          area_sqft?: number | null;
          bhk?: number | null;
          city?: string;
          contact_name?: string | null;
          contact_phone?: string | null;
          created_at?: string | null;
          description?: string | null;
          district?: string;
          facing?: string | null;
          featured?: boolean | null;
          flood_risk?: string | null;
          floor_no?: number | null;
          furnishing?: string | null;
          id?: string;
          images?: string[] | null;
          locality?: string | null;
          parking?: boolean | null;
          pincode?: string | null;
          posted_by?: string | null;
          price?: number;
          purpose?: string | null;
          rera_number?: string | null;
          status?: string | null;
          title?: string;
          total_floors?: number | null;
          type?: string | null;
          user_id?: string | null;
          vastu_score?: number | null;
          verified?: boolean | null;
          views?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: "properties_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      reviews: {
        Row: {
          agent_id: string | null;
          comment: string | null;
          created_at: string | null;
          id: string;
          rating: number | null;
          reviewer_name: string | null;
        };
        Insert: {
          agent_id?: string | null;
          comment?: string | null;
          created_at?: string | null;
          id?: string;
          rating?: number | null;
          reviewer_name?: string | null;
        };
        Update: {
          agent_id?: string | null;
          comment?: string | null;
          created_at?: string | null;
          id?: string;
          rating?: number | null;
          reviewer_name?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "reviews_agent_id_fkey";
            columns: ["agent_id"];
            isOneToOne: false;
            referencedRelation: "agents";
            referencedColumns: ["id"];
          },
        ];
      };
      saved_properties: {
        Row: {
          created_at: string | null;
          property_id: string;
          user_id: string;
        };
        Insert: {
          created_at?: string | null;
          property_id: string;
          user_id: string;
        };
        Update: {
          created_at?: string | null;
          property_id?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "saved_properties_property_id_fkey";
            columns: ["property_id"];
            isOneToOne: false;
            referencedRelation: "properties";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "saved_properties_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      search_alerts: {
        Row: {
          active: boolean | null;
          bhk: number | null;
          budget_max: number | null;
          city: string | null;
          created_at: string | null;
          id: string;
          property_type: string | null;
          purpose: string | null;
          user_id: string | null;
        };
        Insert: {
          active?: boolean | null;
          bhk?: number | null;
          budget_max?: number | null;
          city?: string | null;
          created_at?: string | null;
          id?: string;
          property_type?: string | null;
          purpose?: string | null;
          user_id?: string | null;
        };
        Update: {
          active?: boolean | null;
          bhk?: number | null;
          budget_max?: number | null;
          city?: string | null;
          created_at?: string | null;
          id?: string;
          property_type?: string | null;
          purpose?: string | null;
          user_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "search_alerts_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      site_visits: {
        Row: {
          created_at: string | null;
          id: string;
          property_id: string | null;
          scheduled_date: string;
          scheduled_time: string | null;
          status: string | null;
          visitor_name: string;
          visitor_phone: string;
        };
        Insert: {
          created_at?: string | null;
          id?: string;
          property_id?: string | null;
          scheduled_date: string;
          scheduled_time?: string | null;
          status?: string | null;
          visitor_name: string;
          visitor_phone: string;
        };
        Update: {
          created_at?: string | null;
          id?: string;
          property_id?: string | null;
          scheduled_date?: string;
          scheduled_time?: string | null;
          status?: string | null;
          visitor_name?: string;
          visitor_phone?: string;
        };
        Relationships: [
          {
            foreignKeyName: "site_visits_property_id_fkey";
            columns: ["property_id"];
            isOneToOne: false;
            referencedRelation: "properties";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      increment_views: { Args: { prop_id: string }; Returns: undefined };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {},
  },
} as const;
