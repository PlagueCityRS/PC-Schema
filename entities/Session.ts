/* eslint-disable indent */
import { Entity, ManyToOne, PrimaryKey, Property } from '@mikro-orm/decorators/es';
import { Character } from '../SchemaExports.js';

@Entity()
export class Session {
    @PrimaryKey({ type: 'string' })
    uuid!: string;

    @ManyToOne(() => Character, { primary: true, joinColumn: 'character_id' })
    character!: Character;

    @Property({ type: 'string' })
    profile!: string;

    @Property({ type: 'number' })
    world!: number;

    @Property({ type: 'datetime' })
    timestamp!: Date;

    @Property({ type: 'number' })
    uid!: number;

    @Property({ type: 'string', nullable: true })
    ip: string | null = null;
}
