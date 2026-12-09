export interface KeyedRecord {
  field_0: string;
  isActive: boolean;
}

export class BaseClientService<T extends KeyedRecord> {
  private items: T[] = [];

  constructor(initial: T[] = []) {
    this.items = [...initial];
  }

  public add(item: T): T {
    this.items.push(item);
    return item;
  }

  public findByKey(key: string): T | undefined {
    return this.items.find((item) => item.field_0 === key);
  }

  public removeByKey(key: string): boolean {
    const before = this.items.length;
    this.items = this.items.filter((item) => item.field_0 !== key);
    return this.items.length < before;
  }

  public summary(): { total: number; active: number; inactive: number } {
    const active = this.items.filter((item) => item.isActive).length;
    return { total: this.items.length, active, inactive: this.items.length - active };
  }
}
