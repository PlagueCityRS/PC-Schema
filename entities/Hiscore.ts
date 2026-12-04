/* eslint-disable indent */
import { sql, Opt, PrimaryKeyProp } from '@mikro-orm/core';
import { Entity, ManyToOne, PrimaryKey, Property } from '@mikro-orm/decorators/es';
import { Character } from '../SchemaExports.js';

@Entity()
export class Hiscore {
    [PrimaryKeyProp]?: ['profile', 'type', 'character'];

    @ManyToOne(() => Character, { primary: true, joinColumn: 'character_id' })
    character!: Character;

    @PrimaryKey({ type: 'string', default: 'main' })
    profile: string & Opt = 'main';

    @PrimaryKey({ type: 'number' })
    type!: number;

    @Property({ type: 'number' })
    level!: number;

    @Property({ type: 'number' })
    value!: number;

    @Property({ type: 'datetime', defaultRaw: sql.now(), onUpdate: () => new Date() })
    date?: Date & Opt;
}
