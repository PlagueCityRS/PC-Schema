import { Migration } from '@mikro-orm/migrations';

export class Migration20261202000409 extends Migration {

  override name = 'Migration20261202000409';

  override up(): void | Promise<void> {
    this.addSql(`create table \`friend_list\` (\`character_id\` int unsigned not null, \`friend_id\` int unsigned not null, \`profile\` varchar(255) not null default 'main', \`created\` datetime not null default current_timestamp, primary key (\`character_id\`, \`friend_id\`, \`profile\`)) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`friend_list\` add index \`friend_list_character_id_index\` (\`character_id\`);`);
    this.addSql(`alter table \`friend_list\` add index \`friend_list_friend_id_index\` (\`friend_id\`);`);

    this.addSql(`create table \`hiscore\` (\`character_id\` int unsigned not null, \`profile\` varchar(255) not null default 'main', \`type\` int unsigned not null, \`level\` int not null, \`value\` int not null, \`date\` datetime not null default current_timestamp, primary key (\`character_id\`, \`profile\`, \`type\`)) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`hiscore\` add index \`hiscore_character_id_index\` (\`character_id\`);`);

    this.addSql(`create table \`hiscore_large\` (\`character_id\` int unsigned not null, \`profile\` varchar(255) not null default 'main', \`type\` int unsigned not null, \`level\` int not null, \`value\` bigint not null, \`date\` datetime not null default current_timestamp, primary key (\`character_id\`, \`profile\`, \`type\`)) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`hiscore_large\` add index \`hiscore_large_character_id_index\` (\`character_id\`);`);

    this.addSql(`create table \`ignore_list\` (\`character_id\` int unsigned not null, \`value\` varchar(255) not null, \`profile\` varchar(255) not null default 'main', \`created\` datetime not null default current_timestamp, primary key (\`character_id\`, \`value\`, \`profile\`)) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`ignore_list\` add index \`ignore_list_character_id_index\` (\`character_id\`);`);

    this.addSql(`create table \`input_report\` (\`id\` int unsigned not null auto_increment primary key, \`session_uuid\` varchar(255) not null, \`timestamp\` datetime not null, \`data\` blob not null) default character set utf8mb4 engine = InnoDB;`);

    this.addSql(`create table \`ip_ban\` (\`ip\` varchar(255) not null, primary key (\`ip\`)) default character set utf8mb4 engine = InnoDB;`);

    this.addSql(`create table \`private_chat\` (\`id\` int unsigned not null, \`character_id\` int unsigned not null, \`recipient_id\` int unsigned not null, \`profile\` varchar(255) not null, \`timestamp\` datetime not null, \`coord\` int not null, \`message\` varchar(255) not null, primary key (\`id\`, \`character_id\`, \`recipient_id\`)) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`private_chat\` add unique \`private_chat_id_unique\` (\`id\`);`);
    this.addSql(`alter table \`private_chat\` add index \`private_chat_character_id_index\` (\`character_id\`);`);
    this.addSql(`alter table \`private_chat\` add index \`private_chat_recipient_id_index\` (\`recipient_id\`);`);

    this.addSql(`create table \`public_chat\` (\`id\` int unsigned not null auto_increment primary key, \`session_uuid\` varchar(255) not null, \`timestamp\` datetime not null, \`coord\` int not null, \`message\` varchar(255) not null) default character set utf8mb4 engine = InnoDB;`);

    this.addSql(`create table \`session\` (\`uuid\` varchar(255) not null, \`character_id\` int unsigned not null, \`profile\` varchar(255) not null, \`world\` int not null, \`timestamp\` datetime not null, \`uid\` int not null, \`ip\` varchar(255) null, primary key (\`uuid\`, \`character_id\`)) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`session\` add index \`session_character_id_index\` (\`character_id\`);`);

    this.addSql(`create table \`session_log\` (\`id\` int unsigned not null auto_increment primary key, \`session_uuid\` varchar(255) not null, \`timestamp\` datetime not null, \`coord\` int not null, \`event\` varchar(255) not null, \`event_type\` int not null default -1) default character set utf8mb4 engine = InnoDB;`);

    this.addSql(`create table \`session_wealth\` (\`id\` int unsigned not null auto_increment primary key, \`session_uuid\` varchar(255) not null, \`timestamp\` datetime not null, \`coord\` int not null, \`event_type\` int not null default -1, \`character_items\` mediumtext not null, \`character_value\` int not null, \`recipient_session\` varchar(255) null, \`recipient_items\` mediumtext null, \`recipient_value\` int null) default character set utf8mb4 engine = InnoDB;`);

    this.addSql(`alter table \`account\` modify \`email\` varchar(255) null;`);

    this.addSql(`alter table \`character\` modify \`signature\` text null;`);

    this.addSql(`alter table \`character_login\` modify \`logged_in\` int not null default 0;`);
    this.addSql(`alter table \`character_login\` modify \`logged_out\` int not null default 0;`);

    this.addSql(`alter table \`forum\` modify \`forum_rules\` text null;`);

    this.addSql(`alter table \`forum_group\` modify \`display_string\` varchar(255) null;`);
    this.addSql(`alter table \`forum_group\` modify \`permissions\` bigint not null default '0';`);
    this.addSql(`alter table \`forum_group\` modify \`post_decoration_class\` varchar(255) null;`);

    this.addSql(`alter table \`forum_thread\` modify \`escalation_reason\` varchar(255) null;`);

    this.addSql(`alter table \`forum_post\` modify \`display_string\` varchar(255) null;`);
    this.addSql(`alter table \`forum_post\` modify \`post_decoration_class\` varchar(255) null;`);

    this.addSql(`alter table \`kbase_item\` modify \`display_image\` varchar(255) null;`);

    this.addSql(`alter table \`news_post\` modify \`description\` text null;`);
    this.addSql(`alter table \`news_post\` modify \`icon\` varchar(255) null;`);
    this.addSql(`alter table \`news_post\` modify \`slug\` varchar(255) null;`);

    this.addSql(`alter table \`offence\` modify \`appeal_offence_ip\` varchar(255) null;`);
    this.addSql(`alter table \`offence\` modify \`evidence\` text null;`);

    this.addSql(`alter table \`offence_appeal\` modify \`appeal_response\` text null;`);

    this.addSql(`alter table \`offence_report\` drop column \`loc_x\`, drop column \`loc_y\`, drop column \`loc_z\`;`);
    this.addSql(`alter table \`offence_report\` add \`reported\` varchar(255) not null, add \`uuid\` varchar(255) not null, add \`coord\` int not null;`);
    this.addSql(`alter table \`offence_report\` modify \`offence_ip\` varchar(255) null;`);

    this.addSql(`alter table \`ticketing_message\` modify \`post_decoration_class\` varchar(255) null;`);

    this.addSql(`alter table \`friend_list\` add constraint \`friend_list_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`);`);
    this.addSql(`alter table \`friend_list\` add constraint \`friend_list_friend_id_foreign\` foreign key (\`friend_id\`) references \`character\` (\`id\`);`);

    this.addSql(`alter table \`hiscore\` add constraint \`hiscore_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`);`);

    this.addSql(`alter table \`hiscore_large\` add constraint \`hiscore_large_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`);`);

    this.addSql(`alter table \`ignore_list\` add constraint \`ignore_list_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`);`);

    this.addSql(`alter table \`private_chat\` add constraint \`private_chat_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`);`);
    this.addSql(`alter table \`private_chat\` add constraint \`private_chat_recipient_id_foreign\` foreign key (\`recipient_id\`) references \`character\` (\`id\`);`);

    this.addSql(`alter table \`session\` add constraint \`session_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`);`);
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

    this.addSql(`alter table \`account\` modify \`email\` varchar(255) null default 'NULL';`);

    this.addSql(`alter table \`character\` modify \`signature\` text null default ('NULL');`);

    this.addSql(`alter table \`character_login\` modify \`logged_in\` tinyint(1) not null;`);
    this.addSql(`alter table \`character_login\` modify \`logged_out\` tinyint(1) not null;`);

    this.addSql(`alter table \`forum\` modify \`forum_rules\` text null default ('NULL');`);

    this.addSql(`alter table \`forum_group\` modify \`post_decoration_class\` varchar(255) null default 'NULL';`);
    this.addSql(`alter table \`forum_group\` modify \`display_string\` varchar(255) null default 'NULL';`);
    this.addSql(`alter table \`forum_group\` modify \`permissions\` bigint not null default 0;`);

    this.addSql(`alter table \`forum_post\` modify \`post_decoration_class\` varchar(255) null default 'NULL';`);
    this.addSql(`alter table \`forum_post\` modify \`display_string\` varchar(255) null default 'NULL';`);

    this.addSql(`alter table \`forum_thread\` modify \`escalation_reason\` varchar(255) null default 'NULL';`);

    this.addSql(`alter table \`kbase_item\` modify \`display_image\` varchar(255) null default 'NULL';`);

    this.addSql(`alter table \`news_post\` modify \`description\` text null default ('NULL');`);
    this.addSql(`alter table \`news_post\` modify \`slug\` varchar(255) null default 'NULL';`);
    this.addSql(`alter table \`news_post\` modify \`icon\` varchar(255) null default 'NULL';`);

    this.addSql(`alter table \`offence\` modify \`appeal_offence_ip\` varchar(255) null default 'NULL';`);
    this.addSql(`alter table \`offence\` modify \`evidence\` text null default ('NULL');`);

    this.addSql(`alter table \`offence_appeal\` modify \`appeal_response\` text null default ('NULL');`);

    this.addSql(`alter table \`offence_report\` drop column \`reported\`, drop column \`uuid\`;`);
    this.addSql(`alter table \`offence_report\` add \`loc_y\` int not null, add \`loc_z\` int not null;`);
    this.addSql(`alter table \`offence_report\` modify \`offence_ip\` varchar(255) null default 'NULL';`);
    this.addSql(`alter table \`offence_report\` change \`coord\` \`loc_x\` int not null;`);

    this.addSql(`alter table \`ticketing_message\` modify \`post_decoration_class\` varchar(255) null default 'NULL';`);
  }

}
