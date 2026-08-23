import type { ChecklistItem } from "../../core/entities";
import type { IBackupsChecklistRepository } from "../../core/interfaces/IBackupsChecklistRepository";
import type { IHttpClient } from "../../core/interfaces/IHttpClient";

const DEFAULT_ITEMS: ChecklistItem[] = [
  { id: "bk-1", label: "Copias automáticas activas", description: "La empresa tiene copias programadas sin depender de una tarea manual.", checked: false },
  { id: "bk-2", label: "Restauración probada", description: "Al menos una restauración fue probada recientemente.", checked: false },
  { id: "bk-3", label: "Copia fuera del equipo principal", description: "Existe una copia separada del servidor o computador de producción.", checked: false },
  { id: "bk-4", label: "Responsable asignado", description: "Una persona revisa que las copias se completen y sean recuperables.", checked: false },
];

/**
 * Persists backup checklist state in the backend.
 */
export class ApiBackupsChecklistRepository implements IBackupsChecklistRepository {
  private readonly http: IHttpClient;
  private lastItems: ChecklistItem[] = [];

  public constructor(http: IHttpClient) {
    this.http = http;
  }

  /**
   * Loads persisted checklist state, seeding a practical default list when empty.
   * @returns Checklist items.
   */
  public async getChecklist(): Promise<ChecklistItem[]> {
    const items = await this.http.get<ChecklistItem[]>("/backups-checklist");
    this.lastItems = items.length > 0 ? items : DEFAULT_ITEMS;
    if (items.length === 0) {
      this.lastItems = await this.http.put<ChecklistItem[]>("/backups-checklist", { items: DEFAULT_ITEMS });
    }
    return this.lastItems;
  }

  /**
   * Persists one item toggle by sending the complete latest checklist state.
   * @param _companyId Kept for interface compatibility.
   * @param itemId Item id.
   * @param checked New checked value.
   */
  public async toggleItem(_companyId: string, itemId: string, checked: boolean): Promise<void> {
    const nextItems = this.lastItems.map((item) => (item.id === itemId ? { ...item, checked } : item));
    this.lastItems = await this.http.put<ChecklistItem[]>("/backups-checklist", { items: nextItems });
  }
}
