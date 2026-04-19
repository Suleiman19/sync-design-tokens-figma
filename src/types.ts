import { EventHandler } from '@create-figma-plugin/utilities'

export type Token = {
    name: string;
    value: string;
}

export type JsonObject = Record<string, unknown>

export interface FetchJsonHandler extends EventHandler {
    name: 'FETCH_JSON';
    handler: (casing: string, tokenData: JsonObject) => void;
}