import type { Item } from '@__APP_NAME__/types';

import type { IdGenerator } from './IdGenerator';
import type { ItemRepository } from './ItemRepository';

export class ItemService {
    constructor(
        private readonly repository: ItemRepository,
        private readonly idGenerator: IdGenerator
    ) {}

    // fallow-ignore-next-line unused-class-member -- called through the DI container
    listItems(): Promise<Array<Item>> {
        return this.repository.getAll();
    }

    // fallow-ignore-next-line unused-class-member -- called through the DI container
    getItem(id: string): Promise<Item | null> {
        return this.repository.getById(id);
    }

    // fallow-ignore-next-line unused-class-member -- called through the DI container
    async createItem(name: string): Promise<Item> {
        const item: Item = {
            id: this.idGenerator.generate(),
            name,
            createdAt: new Date().toISOString(),
        };

        await this.repository.insert(item);

        return item;
    }

    // fallow-ignore-next-line unused-class-member -- called through the DI container
    deleteItem(id: string): Promise<boolean> {
        return this.repository.delete(id);
    }
}
