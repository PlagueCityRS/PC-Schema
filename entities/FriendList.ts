/* eslint-disable indent */
import { sql, Opt, PrimaryKeyProp } from '@mikro-orm/core';
import { Entity, ManyToOne, PrimaryKey, Property } from '@mikro-orm/decorators/es';
import { Character } from '../SchemaExports.js';

@Entity()
export class FriendList {
    [PrimaryKeyProp]?: ['profile', 'character', 'friend'];

    @ManyToOne(() => Character, { primary: true, joinColumn: 'character_id' })
    character!: Character;

    @ManyToOne(() => Character, { primary: true, joinColumn: 'friend_id' })
    friend!: Character;

    @PrimaryKey({ type: 'string', default: 'main' })
    profile: string & Opt = 'main';

    @Property({ type: 'datetime', defaultRaw: sql.now() })
    created?: Date & Opt;
}
