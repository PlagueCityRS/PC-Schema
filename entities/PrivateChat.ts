/* eslint-disable indent */
import { Entity, ManyToOne, PrimaryKey, Property } from '@mikro-orm/decorators/es';
import { Character } from '../SchemaExports.js';

@Entity()
export class PrivateChat {
    @PrimaryKey({ unique: true, type: 'number' })
    id!: number;

    @ManyToOne(() => Character, { primary: true, joinColumn: 'character_id' })
    character!: Character;

    @Property({ type: 'string' })
    profile!: string;

    @Property({ type: 'datetime' })
    timestamp!: Date;

    @Property({ type: 'number' })
    coord!: number;

    @ManyToOne(() => Character, { primary: true, joinColumn: 'recipient_id' })
    recipient!: Character;

    @Property({ type: 'string' })
    message!: string;
}
