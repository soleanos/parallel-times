/** Structural TypeScript contracts for the static edition. Runtime checks live in model.mjs. */
export type Horizon = 0 | 1 | 5 | 25 | 60;
export type Reality = 'main' | 'alternate';
export type Metric = 'energy' | 'temp' | 'pop' | 'tension';
export type WorldState = Record<Metric, number>;
export interface Source { id:string; publisher:string; title:string; summary:string; url:string; publishedAt:string }
export interface WorldNode { id:string; horizon:Horizon; reality:Reality|'shared'; label:string; detail:string; sourceIds:string[]; delta:Partial<WorldState> }
export interface Edge { source:string; target:string; type:'CAUSES'|'ENABLES'|'INFLUENCES' }
export interface Graph { initial:WorldState; divergence:string; nodes:WorldNode[]; edges:Edge[] }
export interface Article { id:number; title:string; summary:string; paragraphs:string[]; sourceIds:string[]; nodeIds:string[]; image:string }
export interface EditionView { horizon:Horizon; reality:Reality; articles:Article[]; market:{name:string;value:number;change:number}[]; weather:{city:string;temp:number;condition:string}[]; ad:{brand:string;slogan:string} }
export interface Edition { schemaVersion:2; date:string; demo:boolean; sources:Source[]; graph:Graph; editions:EditionView[] }
