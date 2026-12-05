/* eslint-disable indent */
import { Entity, PrimaryKey, Property } from '@mikro-orm/decorators/es';

@Entity()
export class KbaseView {
    @PrimaryKey({ primary: true, type: 'number' })
    item_id!: number;

    @PrimaryKey({ primary: true, type: 'string', length: 255 })
    referrer!: number;

    @Property({ type: 'number', columnType: 'int' })
    views: number = 1;

    // @ManyToOne(() => KbaseItem, { joinColumn: 'item_id' })
    // kbaseItem!: KbaseItem;
}
