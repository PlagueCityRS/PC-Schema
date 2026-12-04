/* eslint-disable indent */
import { Entity, PrimaryKey, Property } from '@mikro-orm/decorators/es';

@Entity()
export class PublicChat {
    @PrimaryKey({ unique: true, type: 'number' })
    id!: number;

    @Property({ type: 'string' })
    session_uuid!: string;

    @Property({ type: 'datetime' })
    timestamp!: Date;

    @Property({ type: 'number' })
    coord!: number;

    @Property({ type: 'string' })
    message!: string;
}
