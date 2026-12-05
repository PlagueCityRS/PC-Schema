/* eslint-disable indent */
import { Entity, PrimaryKey, Property } from '@mikro-orm/decorators/es';

@Entity()
export class SessionWealth {
    @PrimaryKey({ unique: true, type: 'number' })
    id!: number;

    @Property({ type: 'string' })
    session_uuid!: string;

    @Property({ type: 'datetime' })
    timestamp!: Date;

    @Property({ type: 'number' })
    coord!: number;

    @Property({ type: 'number', default: -1 })
    event_type: number = -1;

    @Property({ type: 'string', columnType: 'mediumtext' })
    character_items!: string;

    @Property({ type: 'number' })
    character_value!: number;

    @Property({ type: 'string', nullable: true })
    recipient_session: string | null = null;

    @Property({ type: 'string', columnType: 'mediumtext', nullable: true })
    recipient_items: string | null = null;

    @Property({ type: 'number', nullable: true })
    recipient_value: number | null = null;
}
