import { Migration } from '@mikro-orm/migrations';

export class Migration20261202000347 extends Migration {

  override name = 'Migration20261202000347';

  override up(): void | Promise<void> {
    this.addSql(`create table \`friend_list\` (\`character_id\` integer not null, \`friend_id\` integer not null, \`profile\` text not null default 'main', \`created\` datetime not null default current_timestamp, primary key (\`character_id\`, \`friend_id\`, \`profile\`), constraint \`friend_list_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`), constraint \`friend_list_friend_id_foreign\` foreign key (\`friend_id\`) references \`character\` (\`id\`));`);
    this.addSql(`create index \`friend_list_character_id_index\` on \`friend_list\` (\`character_id\`);`);
    this.addSql(`create index \`friend_list_friend_id_index\` on \`friend_list\` (\`friend_id\`);`);

    this.addSql(`create table \`hiscore\` (\`character_id\` integer not null, \`profile\` text not null default 'main', \`type\` integer not null, \`level\` integer not null, \`value\` integer not null, \`date\` datetime not null default current_timestamp, primary key (\`character_id\`, \`profile\`, \`type\`), constraint \`hiscore_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`));`);
    this.addSql(`create index \`hiscore_character_id_index\` on \`hiscore\` (\`character_id\`);`);

    this.addSql(`create table \`hiscore_large\` (\`character_id\` integer not null, \`profile\` text not null default 'main', \`type\` integer not null, \`level\` integer not null, \`value\` bigint not null, \`date\` datetime not null default current_timestamp, primary key (\`character_id\`, \`profile\`, \`type\`), constraint \`hiscore_large_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`));`);
    this.addSql(`create index \`hiscore_large_character_id_index\` on \`hiscore_large\` (\`character_id\`);`);

    this.addSql(`create table \`ignore_list\` (\`character_id\` integer not null, \`value\` text not null, \`profile\` text not null default 'main', \`created\` datetime not null default current_timestamp, primary key (\`character_id\`, \`value\`, \`profile\`), constraint \`ignore_list_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`));`);
    this.addSql(`create index \`ignore_list_character_id_index\` on \`ignore_list\` (\`character_id\`);`);

    this.addSql(`create table \`input_report\` (\`id\` integer not null primary key autoincrement, \`session_uuid\` text not null, \`timestamp\` datetime not null, \`data\` blob not null);`);

    this.addSql(`create table \`ip_ban\` (\`ip\` text not null primary key);`);

    this.addSql(`create table \`private_chat\` (\`id\` integer not null, \`character_id\` integer not null, \`recipient_id\` integer not null, \`profile\` text not null, \`timestamp\` datetime not null, \`coord\` integer not null, \`message\` text not null, primary key (\`id\`, \`character_id\`, \`recipient_id\`), constraint \`private_chat_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`), constraint \`private_chat_recipient_id_foreign\` foreign key (\`recipient_id\`) references \`character\` (\`id\`));`);
    this.addSql(`create unique index \`private_chat_id_unique\` on \`private_chat\` (\`id\`);`);
    this.addSql(`create index \`private_chat_character_id_index\` on \`private_chat\` (\`character_id\`);`);
    this.addSql(`create index \`private_chat_recipient_id_index\` on \`private_chat\` (\`recipient_id\`);`);

    this.addSql(`create table \`public_chat\` (\`id\` integer not null primary key autoincrement, \`session_uuid\` text not null, \`timestamp\` datetime not null, \`coord\` integer not null, \`message\` text not null);`);

    this.addSql(`create table \`session\` (\`uuid\` text not null, \`character_id\` integer not null, \`profile\` text not null, \`world\` integer not null, \`timestamp\` datetime not null, \`uid\` integer not null, \`ip\` text null, primary key (\`uuid\`, \`character_id\`), constraint \`session_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`));`);
    this.addSql(`create index \`session_character_id_index\` on \`session\` (\`character_id\`);`);

    this.addSql(`create table \`session_log\` (\`id\` integer not null primary key autoincrement, \`session_uuid\` text not null, \`timestamp\` datetime not null, \`coord\` integer not null, \`event\` text not null, \`event_type\` integer not null default -1);`);

    this.addSql(`create table \`session_wealth\` (\`id\` integer not null primary key autoincrement, \`session_uuid\` text not null, \`timestamp\` datetime not null, \`coord\` integer not null, \`event_type\` integer not null default -1, \`character_items\` mediumtext not null, \`character_value\` integer not null, \`recipient_session\` text null, \`recipient_items\` mediumtext null, \`recipient_value\` integer null);`);

    this.addSql(`pragma foreign_keys = off;`);
    this.addSql(`create table \`character_login__temp_alter\` (\`character_id\` integer not null primary key, \`profile\` text not null, \`logged_in\` integer not null default 0, \`login_time\` datetime not null, \`logged_out\` integer not null default 0, \`logout_time\` datetime not null, constraint \`character_login_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`) on update cascade on delete cascade);`);
    this.addSql(`insert into \`character_login__temp_alter\` select \`character_id\`, \`profile\`, \`logged_in\`, \`login_time\`, \`logged_out\`, \`logout_time\` from \`character_login\`;`);
    this.addSql(`drop table \`character_login\`;`);
    this.addSql(`alter table \`character_login__temp_alter\` rename to \`character_login\`;`);
    this.addSql(`pragma foreign_keys = on;`);

    this.addSql(`alter table \`offence_report\` drop column \`loc_x\`;`);
    this.addSql(`alter table \`offence_report\` drop column \`loc_y\`;`);
    this.addSql(`alter table \`offence_report\` drop column \`loc_z\`;`);
    this.addSql(`alter table \`offence_report\` add column \`reported\` text not null;`);
    this.addSql(`alter table \`offence_report\` add column \`uuid\` text not null;`);
    this.addSql(`alter table \`offence_report\` add column \`coord\` integer not null;`);
  }

  override down(): void | Promise<void> {
    this.addSql(`drop table if exists \`friend_list\`;`);
    this.addSql(`drop table if exists \`hiscore\`;`);
    this.addSql(`drop table if exists \`hiscore_large\`;`);
    this.addSql(`drop table if exists \`ignore_list\`;`);
    this.addSql(`drop table if exists \`input_report\`;`);
    this.addSql(`drop table if exists \`ip_ban\`;`);
    this.addSql(`drop table if exists \`private_chat\`;`);
    this.addSql(`drop table if exists \`public_chat\`;`);
    this.addSql(`drop table if exists \`session\`;`);
    this.addSql(`drop table if exists \`session_log\`;`);
    this.addSql(`drop table if exists \`session_wealth\`;`);

    this.addSql(`pragma foreign_keys = off;`);
    this.addSql(`create table \`character_login__temp_alter\` (\`character_id\` integer not null primary key, \`logged_in\` integer not null, \`logged_out\` integer not null, \`login_time\` datetime not null, \`logout_time\` datetime not null, \`profile\` text not null, constraint \`character_login_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`) on update cascade on delete cascade);`);
    this.addSql(`insert into \`character_login__temp_alter\` select \`character_id\`, \`logged_in\`, \`logged_out\`, \`login_time\`, \`logout_time\`, \`profile\` from \`character_login\`;`);
    this.addSql(`drop table \`character_login\`;`);
    this.addSql(`alter table \`character_login__temp_alter\` rename to \`character_login\`;`);
    this.addSql(`pragma foreign_keys = on;`);

    this.addSql(`alter table \`offence_report\` drop column \`reported\`;`);
    this.addSql(`alter table \`offence_report\` drop column \`uuid\`;`);
    this.addSql(`alter table \`offence_report\` add column \`loc_y\` integer not null;`);
    this.addSql(`alter table \`offence_report\` add column \`loc_z\` integer not null;`);
    this.addSql(`alter table \`offence_report\` rename column \`coord\` to \`loc_x\`;`);
  }

}
