/* eslint-disable indent */
import { Entity, PrimaryKey } from '@mikro-orm/decorators/es';

@Entity()
export class IpBan {
    @PrimaryKey({ type: 'string' })
    ip!: string;
}
