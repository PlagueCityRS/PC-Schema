import { Migration } from '@mikro-orm/migrations';

export class Migration20261205010500 extends Migration {

  override name = 'Migration20261205010500';

  override up(): void | Promise<void> {
    this.addSql(`pragma foreign_keys = off;`);
    this.addSql(`create table \`offence__temp_alter\` (\`id\` integer not null primary key autoincrement, \`module\` integer not null default 2, \`character_id\` integer not null, \`appeal_id\` integer null, \`created_at\` datetime not null, \`created_by_id\` integer not null, \`date\` integer not null, \`type\` integer not null, \`status\` integer not null, \`ip\` text not null, \`blackmarks\` real not null, \`evidence\` text null, \`hide_evidence\` integer not null default false, \`penalty_type\` integer null, \`penalty_expires\` datetime null, \`expires\` datetime null, constraint \`offence_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`), constraint \`offence_appeal_id_foreign\` foreign key (\`appeal_id\`) references \`offence_appeal\` (\`id\`) on delete set null, constraint \`offence_created_by_id_foreign\` foreign key (\`created_by_id\`) references \`character\` (\`id\`));`);
    this.addSql(`insert into \`offence__temp_alter\` select \`id\`, \`module\`, \`character_id\`, \`appeal_id\`, \`created_at\`, \`created_by_id\`, \`date\`, \`type\`, \`status\`, \`ip\`, \`blackmarks\`, \`evidence\`, \`hide_evidence\`, \`penalty_type\`, \`penalty_expires\`, \`expires\` from \`offence\`;`);
    this.addSql(`drop table \`offence\`;`);
    this.addSql(`alter table \`offence__temp_alter\` rename to \`offence\`;`);
    this.addSql(`create index \`offence_character_id_index\` on \`offence\` (\`character_id\`);`);
    this.addSql(`create index \`offence_appeal_id_index\` on \`offence\` (\`appeal_id\`);`);
    this.addSql(`create index \`offence_created_by_id_index\` on \`offence\` (\`created_by_id\`);`);
    this.addSql(`pragma foreign_keys = on;`);

    this.addSql(`pragma foreign_keys = off;`);
    this.addSql(`create table \`offence_appeal__temp_alter\` (\`id\` integer not null primary key autoincrement, \`offence_id\` bigint not null, \`status\` integer not null, \`appeal_text\` text not null, \`appeal_response\` text null, \`appeal_date\` datetime not null, constraint \`offence_appeal_offence_id_foreign\` foreign key (\`offence_id\`) references \`offence\` (\`id\`));`);
    this.addSql(`insert into \`offence_appeal__temp_alter\` select \`id\`, \`offence_id\`, \`status\`, \`appeal_text\`, \`appeal_response\`, \`appeal_date\` from \`offence_appeal\`;`);
    this.addSql(`drop table \`offence_appeal\`;`);
    this.addSql(`alter table \`offence_appeal__temp_alter\` rename to \`offence_appeal\`;`);
    this.addSql(`create index \`offence_appeal_offence_id_index\` on \`offence_appeal\` (\`offence_id\`);`);
    this.addSql(`pragma foreign_keys = on;`);
  }

  override down(): void | Promise<void> {
    this.addSql(`pragma foreign_keys = off;`);
    this.addSql(`create table \`offence__temp_alter\` (\`appeal_id\` integer null, \`appeal_offence_id\` bigint null, \`blackmarks\` real not null, \`character_id\` integer not null, \`created_at\` datetime not null, \`created_by_id\` integer not null, \`date\` integer not null, \`evidence\` text null, \`expires\` datetime null, \`hide_evidence\` integer not null default false, \`id\` integer not null primary key autoincrement, \`ip\` text not null, \`module\` integer not null default 2, \`penalty_expires\` datetime null, \`penalty_type\` integer null, \`status\` integer not null, \`type\` integer not null, constraint \`offence_appeal_id_foreign\` foreign key (\`appeal_id\`) references \`offence_appeal\` (\`id\`) on update cascade on delete set null, constraint \`offence_appeal_offence_id_foreign\` foreign key (\`appeal_offence_id\`) references \`offence_appeal\` (\`offence_id\`) on update cascade on delete set null, constraint \`offence_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`), constraint \`offence_created_by_id_foreign\` foreign key (\`created_by_id\`) references \`character\` (\`id\`));`);
    this.addSql(`insert into \`offence__temp_alter\` select \`appeal_id\`, null as \`appeal_offence_id\`, \`blackmarks\`, \`character_id\`, \`created_at\`, \`created_by_id\`, \`date\`, \`evidence\`, \`expires\`, \`hide_evidence\`, \`id\`, \`ip\`, \`module\`, \`penalty_expires\`, \`penalty_type\`, \`status\`, \`type\` from \`offence\`;`);
    this.addSql(`drop table \`offence\`;`);
    this.addSql(`alter table \`offence__temp_alter\` rename to \`offence\`;`);
    this.addSql(`create index \`offence_appeal_id_appeal_offence_id_index\` on \`offence\` (\`appeal_id\`, \`appeal_offence_id\`);`);
    this.addSql(`create index \`offence_character_id_index\` on \`offence\` (\`character_id\`);`);
    this.addSql(`create index \`offence_created_by_id_index\` on \`offence\` (\`created_by_id\`);`);
    this.addSql(`pragma foreign_keys = on;`);

    this.addSql(`pragma foreign_keys = off;`);
    this.addSql(`create table \`offence_appeal__temp_alter\` (\`appeal_date\` datetime not null, \`appeal_response\` text null, \`appeal_text\` text not null, \`id\` integer not null primary key, \`offence_id\` bigint not null primary key, \`status\` integer not null, primary key (\`id\`, \`offence_id\`), constraint \`offence_appeal_offence_id_foreign\` foreign key (\`offence_id\`) references \`offence\` (\`id\`));`);
    this.addSql(`insert into \`offence_appeal__temp_alter\` select \`appeal_date\`, \`appeal_response\`, \`appeal_text\`, \`id\`, \`offence_id\`, \`status\` from \`offence_appeal\`;`);
    this.addSql(`drop table \`offence_appeal\`;`);
    this.addSql(`alter table \`offence_appeal__temp_alter\` rename to \`offence_appeal\`;`);
    this.addSql(`create unique index \`offence_appeal_id_unique\` on \`offence_appeal\` (\`id\`);`);
    this.addSql(`create index \`offence_appeal_offence_id_index\` on \`offence_appeal\` (\`offence_id\`);`);
    this.addSql(`pragma foreign_keys = on;`);
  }

}
