/* eslint-disable indent */
import { sql, Opt, PrimaryKeyProp, BigIntType } from '@mikro-orm/core';
import { Entity, ManyToOne, PrimaryKey, Property } from '@mikro-orm/decorators/es';
import { Character } from '../SchemaExports.js';

@Entity()
export class HiscoreLarge {
    [PrimaryKeyProp]?: ['profile', 'type', 'character'];

    @ManyToOne(() => Character, { primary: true, joinColumn: 'character_id' })
    character!: Character;

    @PrimaryKey({ type: 'string', default: 'main' })
    profile: string & Opt = 'main';

    @PrimaryKey({ type: 'number' })
    type!: number;

    @Property({ type: 'number' })
    level!: number;

    @Property({ type: new BigIntType('number') })
    value!: number;

    @Property({ type: 'datetime', defaultRaw: sql.now(), onUpdate: () => new Date() })
    date?: Date & Opt;
}
