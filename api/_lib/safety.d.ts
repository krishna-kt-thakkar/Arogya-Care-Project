export type Flag = 'crisis' | 'emergency' | 'dose';
export declare const REPLIES: Record<Flag, string>;
export declare function screen(text: string): Flag | null;
export declare function unsafeOutput(text: string): boolean;
