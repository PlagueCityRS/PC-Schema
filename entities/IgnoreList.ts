/* eslint-disable indent */
import { sql, Opt, PrimaryKeyProp } from '@mikro-orm/core';
import { Entity, ManyToOne, PrimaryKey, Property } from '@mikro-orm/decorators/es';
import { Character } from '../SchemaExports.js';

@Entity()
export class IgnoreList {
    [PrimaryKeyProp]?: ['profile', 'character', 'value'];

    @ManyToOne(() => Character, { primary: true, joinColumn: 'character_id' })
    character!: Character;

    @PrimaryKey({ type: 'string' })
    value!: string;

    @PrimaryKey({ type: 'string', default: 'main' })
    profile: string & Opt = 'main';

    @Property({ type: 'datetime', defaultRaw: sql.now() })
    created?: Date & Opt;
}
