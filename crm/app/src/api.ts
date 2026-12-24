import type { Bootstrap, Contact, Interaction, Opportunity, Progress } from "./types";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    headers: { "Content-Type": "application/json", ...(options?.headers || {}) },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data as T;
}

export const api = {
  bootstrap: () => request<Bootstrap>("/api/bootstrap"),
  createContact: (body: Partial<Contact>) =>
    request<{ contact: Contact; progress: Progress; xpGained: number; levelUp?: boolean; questJustCompleted?: boolean }>("/api/contacts", {
      method: "POST",
      body: JSON.stringify(body),
    }),
  updateContact: (id: string, body: Partial<Contact>) =>
    request<{ contact: Contact }>(`/api/contacts/${id}`, {
      method: "PATCH",
      body: JSON.stringify(body),
    }),
  deleteContact: (id: string) =>
    request<{ ok: true }>(`/api/contacts/${id}`, {
      method: "DELETE",
      body: JSON.stringify({ confirm: true }),
    }),
  createOpportunity: (body: Partial<Opportunity>) =>
    request<{ opportunity: Opportunity }>("/api/opportunities", {
      method: "POST",
      body: JSON.stringify(body),
    }),
  updateOpportunity: (id: string, body: Partial<Opportunity>) =>
    request<{
      opportunity: Opportunity;
      progress: Progress;
      questJustCompleted: boolean;
      moved: boolean;
    }>(`/api/opportunities/${id}`, {
      method: "PATCH",
      body: JSON.stringify(body),
    }),
  deleteOpportunity: (id: string) =>
    request<{ ok: true }>(`/api/opportunities/${id}`, {
      method: "DELETE",
      body: JSON.stringify({ confirm: true }),
    }),
  createInteraction: (body: Partial<Interaction> & { nextFollowUp?: string }) =>
    request<{
      interaction: Interaction;
      contact: Contact;
      progress: Progress;
      questJustCompleted: boolean;
      levelUp: boolean;
      xpGained: number;
    }>("/api/interactions", {
      method: "POST",
      body: JSON.stringify(body),
    }),
  deleteInteraction: (id: string) =>
    request<{ ok: true }>(`/api/interactions/${id}`, {
      method: "DELETE",
      body: JSON.stringify({ confirm: true }),
    }),
};
