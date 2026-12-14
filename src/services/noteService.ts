import axios from "axios";
import type { NewNote, Note } from "../types/note";

export interface FetchNotesParams {
  page?: number;
  perPage?: number;
  search?: string;
}

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

const noteApi = axios.create({
  baseURL: "https://notehub-public.goit.study/api",
});

noteApi.interceptors.request.use((config) => {
  const token = import.meta.env.VITE_NOTEHUB_TOKEN;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export async function fetchNotes(
  params: FetchNotesParams = {},
): Promise<FetchNotesResponse> {
  const { page = 1, perPage = 12, search } = params;
  const response = await noteApi.get<FetchNotesResponse>("/notes", {
    params: {
      page,
      perPage,
      ...(search ? { search } : {}),
    },
  });

  return response.data;
}

export async function createNote(newNote: NewNote): Promise<Note> {
  const response = await noteApi.post<Note>("/notes", newNote);
  return response.data;
}

export async function deleteNote(noteId: string): Promise<Note> {
  const response = await noteApi.delete<Note>(`/notes/${noteId}`);
  return response.data;
}
