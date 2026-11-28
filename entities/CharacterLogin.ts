import { Entity, Property, OneToOne } from '@mikro-orm/decorators/es';
import { Character } from '../SchemaExports.js';

@Entity()
export class CharacterLogin {
    @OneToOne(() => Character, { primary: true })
    character!: Character;

    @Property({ type: 'text' })
    profile!: String;

    @Property({ type: 'number', default: 0 })
    loggedIn: number = 0;

    @Property({ type: 'datetime' })
    loginTime?: Date;

    @Property({ type: 'number', default: 0 })
    loggedOut: number = 0;

    @Property({ type: 'datetime' })
    logoutTime?: Date;
}
