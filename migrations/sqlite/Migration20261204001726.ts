import { Migration } from '@mikro-orm/migrations';

export class Migration20261204001726 extends Migration {

  override name = 'Migration20261204001726';

  override up(): void | Promise<void> {
    this.addSql(`pragma foreign_keys = off;`);
    this.addSql(`create table \`character__temp_alter\` (\`id\` integer not null primary key autoincrement, \`username\` text not null, \`password\` text not null, \`staffmodlevel\` integer not null default 0, \`password_updated\` datetime null, \`registration_ip\` text null, \`registration_date\` datetime not null default current_timestamp, \`muted_until\` datetime null, \`banned_until\` datetime null, \`members\` datetime null, \`account_id\` integer null, \`post_count\` integer not null default 0, \`forum_muted_until\` datetime null, \`signature\` text null, constraint \`character_account_id_foreign\` foreign key (\`account_id\`) references \`account\` (\`id\`) on delete set null);`);
    this.addSql(`insert into \`character__temp_alter\` select \`id\`, \`username\`, \`password\`, \`staffmodlevel\`, \`password_updated\`, \`registration_ip\`, \`registration_date\`, \`muted_until\`, \`banned_until\`, \`members\`, \`account_id\`, \`post_count\`, \`forum_muted_until\`, \`signature\` from \`character\`;`);
    this.addSql(`drop table \`character\`;`);
    this.addSql(`alter table \`character__temp_alter\` rename to \`character\`;`);
    this.addSql(`create unique index \`character_username_unique\` on \`character\` (\`username\`);`);
    this.addSql(`create index \`character_account_id_index\` on \`character\` (\`account_id\`);`);
    this.addSql(`pragma foreign_keys = on;`);

    this.addSql(`pragma foreign_keys = off;`);
    this.addSql(`create table \`character_login__temp_alter\` (\`character_id\` integer not null primary key, \`profile\` text not null, \`logged_in\` integer not null default 0, \`login_time\` datetime null, \`logged_out\` integer not null default 0, \`logout_time\` datetime null, constraint \`character_login_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`) on update cascade on delete cascade);`);
    this.addSql(`insert into \`character_login__temp_alter\` select \`character_id\`, \`profile\`, \`logged_in\`, \`login_time\`, \`logged_out\`, \`logout_time\` from \`character_login\`;`);
    this.addSql(`drop table \`character_login\`;`);
    this.addSql(`alter table \`character_login__temp_alter\` rename to \`character_login\`;`);
    this.addSql(`pragma foreign_keys = on;`);

    this.addSql(`pragma foreign_keys = off;`);
    this.addSql(`create table \`offence__temp_alter\` (\`id\` integer not null primary key autoincrement, \`module\` integer not null default 2, \`character_id\` integer not null, \`appeal_id\` integer null, \`appeal_offence_id\` bigint null, \`created_at\` datetime not null, \`created_by_id\` integer not null, \`date\` integer not null, \`type\` integer not null, \`status\` integer not null, \`ip\` text not null, \`blackmarks\` real not null, \`evidence\` text null, \`hide_evidence\` integer not null default false, \`penalty_type\` integer null, \`penalty_expires\` datetime null, \`expires\` datetime null, constraint \`offence_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`), constraint \`offence_appeal_id_appeal_offence_id_foreign\` foreign key (\`appeal_id\`, \`appeal_offence_id\`) references \`offence_appeal\` (\`id\`, \`offence_id\`) on update cascade on delete set null, constraint \`offence_created_by_id_foreign\` foreign key (\`created_by_id\`) references \`character\` (\`id\`));`);
    this.addSql(`insert into \`offence__temp_alter\` select \`id\`, \`module\`, \`character_id\`, \`appeal_id\`, \`appeal_offence_id\`, \`created_at\`, \`created_by_id\`, \`date\`, \`type\`, \`status\`, \`ip\`, \`blackmarks\`, \`evidence\`, \`hide_evidence\`, \`penalty_type\`, \`penalty_expires\`, \`expires\` from \`offence\`;`);
    this.addSql(`drop table \`offence\`;`);
    this.addSql(`alter table \`offence__temp_alter\` rename to \`offence\`;`);
    this.addSql(`create index \`offence_character_id_index\` on \`offence\` (\`character_id\`);`);
    this.addSql(`create index \`offence_created_by_id_index\` on \`offence\` (\`created_by_id\`);`);
    this.addSql(`create index \`offence_appeal_id_appeal_offence_id_index\` on \`offence\` (\`appeal_id\`, \`appeal_offence_id\`);`);
    this.addSql(`pragma foreign_keys = on;`);

    this.addSql(`pragma foreign_keys = off;`);
    this.addSql(`create table \`offence_appeal__temp_alter\` (\`id\` integer not null, \`offence_id\` bigint not null, \`status\` integer not null, \`appeal_text\` text not null, \`appeal_response\` text null, \`appeal_date\` datetime not null, primary key (\`id\`, \`offence_id\`), constraint \`offence_appeal_offence_id_foreign\` foreign key (\`offence_id\`) references \`offence\` (\`id\`));`);
    this.addSql(`insert into \`offence_appeal__temp_alter\` select \`id\`, \`offence_id\`, \`status\`, \`appeal_text\`, \`appeal_response\`, \`appeal_date\` from \`offence_appeal\`;`);
    this.addSql(`drop table \`offence_appeal\`;`);
    this.addSql(`alter table \`offence_appeal__temp_alter\` rename to \`offence_appeal\`;`);
    this.addSql(`create unique index \`offence_appeal_id_unique\` on \`offence_appeal\` (\`id\`);`);
    this.addSql(`create index \`offence_appeal_offence_id_index\` on \`offence_appeal\` (\`offence_id\`);`);
    this.addSql(`pragma foreign_keys = on;`);

    this.addSql(`pragma foreign_keys = off;`);
    this.addSql(`create table \`offence_report__temp_alter\` (\`id\` integer not null primary key autoincrement, \`offence_id\` bigint null, \`datetime\` datetime not null default current_timestamp, \`p_mod_mute\` integer not null default false, \`reporter_id\` integer not null, \`offender_id\` integer null, \`reported\` text not null, \`profile\` text not null, \`uuid\` text not null, \`world\` integer null, \`coord\` integer null, \`reason\` integer null, \`reviewed\` integer not null default false, \`reviewed_at\` datetime not null default current_timestamp, \`reviewed_by_id\` integer null, \`review_feedback\` text null, constraint \`offence_report_offence_id_foreign\` foreign key (\`offence_id\`) references \`offence\` (\`id\`) on delete set null, constraint \`offence_report_reporter_id_foreign\` foreign key (\`reporter_id\`) references \`character\` (\`id\`), constraint \`offence_report_offender_id_foreign\` foreign key (\`offender_id\`) references \`character\` (\`id\`) on delete set null, constraint \`offence_report_reviewed_by_id_foreign\` foreign key (\`reviewed_by_id\`) references \`character\` (\`id\`) on delete set null);`);
    this.addSql(`insert into \`offence_report__temp_alter\` select \`id\`, \`offence_id\`, \`datetime\`, \`p_mod_mute\`, \`reporter_id\`, \`offender_id\`, \`reported\`, \`profile\`, \`uuid\`, \`world\`, \`coord\`, \`reason\`, \`reviewed\`, \`reviewed_at\`, \`reviewed_by_id\`, \`review_feedback\` from \`offence_report\`;`);
    this.addSql(`drop table \`offence_report\`;`);
    this.addSql(`alter table \`offence_report__temp_alter\` rename to \`offence_report\`;`);
    this.addSql(`create unique index \`offence_report_offence_id_unique\` on \`offence_report\` (\`offence_id\`);`);
    this.addSql(`create index \`offence_report_reporter_id_index\` on \`offence_report\` (\`reporter_id\`);`);
    this.addSql(`create index \`offence_report_offender_id_index\` on \`offence_report\` (\`offender_id\`);`);
    this.addSql(`create index \`offence_report_reviewed_by_id_index\` on \`offence_report\` (\`reviewed_by_id\`);`);
    this.addSql(`pragma foreign_keys = on;`);
  }

  override down(): void | Promise<void> {
    this.addSql(`pragma foreign_keys = off;`);
    this.addSql(`create table \`character__temp_alter\` (\`account_id\` integer not null, \`banned_until\` datetime null, \`forum_muted_until\` datetime null, \`id\` integer not null primary key autoincrement, \`members\` datetime null, \`muted_until\` datetime null, \`password\` text not null, \`password_updated\` datetime null, \`post_count\` integer not null default 0, \`registration_date\` datetime not null default current_timestamp, \`registration_ip\` text not null, \`signature\` text null, \`staffmodlevel\` integer not null default 0, \`username\` text not null, constraint \`character_account_id_foreign\` foreign key (\`account_id\`) references \`account\` (\`id\`));`);
    this.addSql(`insert into \`character__temp_alter\` select \`account_id\`, \`banned_until\`, \`forum_muted_until\`, \`id\`, \`members\`, \`muted_until\`, \`password\`, \`password_updated\`, \`post_count\`, \`registration_date\`, \`registration_ip\`, \`signature\`, \`staffmodlevel\`, \`username\` from \`character\`;`);
    this.addSql(`drop table \`character\`;`);
    this.addSql(`alter table \`character__temp_alter\` rename to \`character\`;`);
    this.addSql(`create index \`character_account_id_index\` on \`character\` (\`account_id\`);`);
    this.addSql(`create unique index \`character_username_unique\` on \`character\` (\`username\`);`);
    this.addSql(`pragma foreign_keys = on;`);

    this.addSql(`pragma foreign_keys = off;`);
    this.addSql(`create table \`character_login__temp_alter\` (\`character_id\` integer not null primary key, \`logged_in\` integer not null default 0, \`logged_out\` integer not null default 0, \`login_time\` datetime not null, \`logout_time\` datetime not null, \`profile\` text not null, constraint \`character_login_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`) on update cascade on delete cascade);`);
    this.addSql(`insert into \`character_login__temp_alter\` select \`character_id\`, \`logged_in\`, \`logged_out\`, \`login_time\`, \`logout_time\`, \`profile\` from \`character_login\`;`);
    this.addSql(`drop table \`character_login\`;`);
    this.addSql(`alter table \`character_login__temp_alter\` rename to \`character_login\`;`);
    this.addSql(`pragma foreign_keys = on;`);

    this.addSql(`pragma foreign_keys = off;`);
    this.addSql(`create table \`offence__temp_alter\` (\`appeal_id\` integer null, \`appeal_offence_id\` bigint null, \`appeal_offence_ip\` text null, \`blackmarks\` real not null, \`character_id\` integer not null, \`created_at\` datetime not null, \`created_by_id\` integer not null, \`date\` integer not null, \`evidence\` text null, \`expires\` datetime null, \`hide_evidence\` integer not null default false, \`id\` bigint not null primary key, \`ip\` text not null primary key, \`module\` integer not null default 2, \`penalty_expires\` datetime null, \`penalty_type\` integer null, \`status\` integer not null, \`type\` integer not null, primary key (\`id\`, \`ip\`), constraint \`offence_appeal_id_foreign\` foreign key (\`appeal_id\`) references \`offence_appeal\` (\`id\`) on update cascade on delete set null, constraint \`offence_appeal_offence_id_foreign\` foreign key (\`appeal_offence_id\`) references \`offence_appeal\` (\`offence_id\`) on update cascade on delete set null, constraint \`offence_appeal_offence_ip_foreign\` foreign key (\`appeal_offence_ip\`) references \`offence_appeal\` (\`offence_ip\`) on update cascade on delete set null, constraint \`offence_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`), constraint \`offence_created_by_id_foreign\` foreign key (\`created_by_id\`) references \`character\` (\`id\`));`);
    this.addSql(`insert into \`offence__temp_alter\` select \`appeal_id\`, \`appeal_offence_id\`, null as \`appeal_offence_ip\`, \`blackmarks\`, \`character_id\`, \`created_at\`, \`created_by_id\`, \`date\`, \`evidence\`, \`expires\`, \`hide_evidence\`, \`id\`, \`ip\`, \`module\`, \`penalty_expires\`, \`penalty_type\`, \`status\`, \`type\` from \`offence\`;`);
    this.addSql(`drop table \`offence\`;`);
    this.addSql(`alter table \`offence__temp_alter\` rename to \`offence\`;`);
    this.addSql(`create index \`offence_appeal_id_appeal_offence_id_appeal_offence_ip_index\` on \`offence\` (\`appeal_id\`, \`appeal_offence_id\`, \`appeal_offence_ip\`);`);
    this.addSql(`create index \`offence_character_id_index\` on \`offence\` (\`character_id\`);`);
    this.addSql(`create index \`offence_created_by_id_index\` on \`offence\` (\`created_by_id\`);`);
    this.addSql(`create unique index \`offence_id_unique\` on \`offence\` (\`id\`);`);
    this.addSql(`pragma foreign_keys = on;`);

    this.addSql(`pragma foreign_keys = off;`);
    this.addSql(`create table \`offence_appeal__temp_alter\` (\`appeal_date\` datetime not null, \`appeal_response\` text null, \`appeal_text\` text not null, \`id\` integer not null primary key, \`offence_id\` bigint not null primary key, \`offence_ip\` text not null primary key, \`status\` integer not null, primary key (\`id\`, \`offence_id\`, \`offence_ip\`), constraint \`offence_appeal_offence_id_foreign\` foreign key (\`offence_id\`) references \`offence\` (\`id\`) on update cascade, constraint \`offence_appeal_offence_ip_foreign\` foreign key (\`offence_ip\`) references \`offence\` (\`ip\`) on update cascade);`);
    this.addSql(`insert into \`offence_appeal__temp_alter\` select \`appeal_date\`, \`appeal_response\`, \`appeal_text\`, \`id\`, \`offence_id\`, null as \`offence_ip\`, \`status\` from \`offence_appeal\`;`);
    this.addSql(`drop table \`offence_appeal\`;`);
    this.addSql(`alter table \`offence_appeal__temp_alter\` rename to \`offence_appeal\`;`);
    this.addSql(`create unique index \`offence_appeal_id_unique\` on \`offence_appeal\` (\`id\`);`);
    this.addSql(`create index \`offence_appeal_offence_id_offence_ip_index\` on \`offence_appeal\` (\`offence_id\`, \`offence_ip\`);`);
    this.addSql(`pragma foreign_keys = on;`);

    this.addSql(`pragma foreign_keys = off;`);
    this.addSql(`create table \`offence_report__temp_alter\` (\`coord\` integer not null, \`datetime\` datetime not null default current_timestamp, \`id\` integer not null primary key autoincrement, \`offence_id\` bigint null, \`offence_ip\` text null, \`offender_id\` integer not null, \`p_mod_mute\` integer not null default false, \`profile\` text not null, \`reason\` integer not null, \`reported\` text not null, \`reporter_id\` integer not null, \`review_feedback\` text not null, \`reviewed\` integer not null default false, \`reviewed_at\` datetime not null default current_timestamp, \`reviewed_by_id\` integer null, \`uuid\` text not null, \`world\` integer not null, constraint \`offence_report_offence_id_foreign\` foreign key (\`offence_id\`) references \`offence\` (\`id\`) on update cascade on delete set null, constraint \`offence_report_offence_ip_foreign\` foreign key (\`offence_ip\`) references \`offence\` (\`ip\`) on update cascade on delete set null, constraint \`offence_report_offender_id_foreign\` foreign key (\`offender_id\`) references \`character\` (\`id\`), constraint \`offence_report_reporter_id_foreign\` foreign key (\`reporter_id\`) references \`character\` (\`id\`), constraint \`offence_report_reviewed_by_id_foreign\` foreign key (\`reviewed_by_id\`) references \`character\` (\`id\`) on delete set null);`);
    this.addSql(`insert into \`offence_report__temp_alter\` select \`coord\`, \`datetime\`, \`id\`, \`offence_id\`, null as \`offence_ip\`, \`offender_id\`, \`p_mod_mute\`, \`profile\`, \`reason\`, \`reported\`, \`reporter_id\`, \`review_feedback\`, \`reviewed\`, \`reviewed_at\`, \`reviewed_by_id\`, \`uuid\`, \`world\` from \`offence_report\`;`);
    this.addSql(`drop table \`offence_report\`;`);
    this.addSql(`alter table \`offence_report__temp_alter\` rename to \`offence_report\`;`);
    this.addSql(`create unique index \`offence_report_offence_id_offence_ip_unique\` on \`offence_report\` (\`offence_id\`, \`offence_ip\`);`);
    this.addSql(`create index \`offence_report_offender_id_index\` on \`offence_report\` (\`offender_id\`);`);
    this.addSql(`create index \`offence_report_reporter_id_index\` on \`offence_report\` (\`reporter_id\`);`);
    this.addSql(`create index \`offence_report_reviewed_by_id_index\` on \`offence_report\` (\`reviewed_by_id\`);`);
    this.addSql(`pragma foreign_keys = on;`);
  }

}
