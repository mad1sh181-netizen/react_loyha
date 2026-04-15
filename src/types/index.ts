export interface Talaba {
    id: number;
    ism: string;
    familiya: string;
    yosh: number;
    guruh: string;
    baho: number;
    aktiv: boolean;
  }
  
  export interface TalabaFormMalumot {
    ism: string;
    familiya: string;
    yosh: string;
    guruh: string;
    baho: string;
  }
  
  export interface FormXatolar {
    ism?: string;
    familiya?: string;
    yosh?: string;
    guruh?: string;
    baho?: string;
  }
  
  export type SortTuri = "ism" | "yosh" | "baho" | "guruh";
  
  export interface FilterMalumot {
    qidiruv: string;
    guruh: string;
    aktiv: boolean | null;
  }