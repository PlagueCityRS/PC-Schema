import { Migration } from '@mikro-orm/migrations';

export class Migration20261212193009 extends Migration {

  override name = 'Migration20261212193009';

  override up(): void | Promise<void> {
    this.addSql(`create table \`account\` (\`id\` int unsigned not null auto_increment primary key, \`email\` varchar(255) null, \`oauth\` varchar(255) not null, \`created_at\` datetime not null default current_timestamp, \`last_login\` datetime null, \`character_limit\` int not null default 3) default character set utf8mb4 engine = InnoDB;`);

    this.addSql(`create table \`character\` (\`id\` int unsigned not null auto_increment primary key, \`username\` varchar(255) not null, \`password\` varchar(255) not null, \`staffmodlevel\` int not null default 0, \`password_updated\` datetime null, \`registration_ip\` varchar(255) null, \`registration_date\` datetime not null default current_timestamp, \`muted_until\` datetime null, \`banned_until\` datetime null, \`members\` datetime null, \`account_id\` int unsigned null, \`post_count\` int not null default 0, \`forum_muted_until\` datetime null, \`signature\` text null) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`character\` add unique \`character_username_unique\` (\`username\`);`);
    this.addSql(`alter table \`character\` add index \`character_account_id_index\` (\`account_id\`);`);

    this.addSql(`create table \`character_login\` (\`character_id\` int unsigned not null, \`profile\` varchar(255) not null default 'main', \`logged_in\` int not null default 0, \`login_time\` datetime null, \`logged_out\` int not null default 0, \`logout_time\` datetime null, primary key (\`character_id\`, \`profile\`)) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`character_login\` add unique \`character_login_character_id_unique\` (\`character_id\`);`);

    this.addSql(`create table \`forum_category\` (\`id\` int unsigned not null auto_increment primary key, \`name\` varchar(255) not null, \`sort_order\` int not null) default character set utf8mb4 engine = InnoDB;`);

    this.addSql(`create table \`forum\` (\`id\` int unsigned not null auto_increment primary key, \`code\` int not null, \`name\` varchar(255) not null, \`last_post_at\` datetime null, \`description\` text not null, \`icon\` varchar(255) not null, \`sort_order\` int not null default 0, \`category_id\` int unsigned not null, \`forum_rules\` text null) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`forum\` add index \`forum_category_id_index\` (\`category_id\`);`);

    this.addSql(`create table \`forum_group\` (\`id\` int unsigned not null auto_increment primary key, \`sort_order\` int not null default 0, \`name\` varchar(255) not null, \`deletable\` tinyint(1) not null default true, \`post_decoration_class\` varchar(255) null, \`display_string\` varchar(255) null, \`permissions\` bigint not null default '0', \`max_title_chars\` int not null default 30, \`max_post_chars\` int not null default 2000) default character set utf8mb4 engine = InnoDB;`);

    this.addSql(`create table \`forum_group_characters\` (\`forum_group_id\` int unsigned not null, \`character_id\` int unsigned not null, primary key (\`forum_group_id\`, \`character_id\`)) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`forum_group_characters\` add index \`forum_group_characters_forum_group_id_index\` (\`forum_group_id\`);`);
    this.addSql(`alter table \`forum_group_characters\` add index \`forum_group_characters_character_id_index\` (\`character_id\`);`);

    this.addSql(`create table \`forum_permission\` (\`id\` int unsigned not null auto_increment primary key, \`forum_id\` int unsigned not null, \`user_group_id\` int unsigned null, \`is_public\` tinyint(1) not null default false, \`can_view\` tinyint(1) not null default true, \`can_create_thread\` tinyint(1) not null default true) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`forum_permission\` add index \`forum_permission_forum_id_index\` (\`forum_id\`);`);
    this.addSql(`alter table \`forum_permission\` add index \`forum_permission_user_group_id_index\` (\`user_group_id\`);`);

    this.addSql(`create table \`forum_thread\` (\`id\` int unsigned not null auto_increment primary key, \`code\` int not null, \`title\` varchar(255) not null, \`last_post_at\` datetime not null, \`last_post_by_id\` int unsigned not null, \`is_sticky\` tinyint(1) not null default false, \`auto_hide\` tinyint(1) not null default false, \`is_locked\` tinyint(1) not null default false, \`is_escalated\` tinyint(1) not null default false, \`escalated_at\` datetime null, \`escalated_by_id\` int unsigned null, \`escalation_reason\` varchar(255) null, \`is_moved\` tinyint(1) not null default false, \`created_at\` datetime not null, \`last_bump_at\` datetime not null, \`bump_count\` int not null default 0, \`moved_by_id\` int unsigned null, \`moved_at\` datetime null, \`author_id\` int unsigned not null, \`forum_id\` int unsigned not null, \`is_hidden\` int not null default 0, \`hidden_at\` datetime null, \`hidden_by_id\` int unsigned null, \`dormant\` tinyint(1) not null default false) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`forum_thread\` add index \`forum_thread_last_post_by_id_index\` (\`last_post_by_id\`);`);
    this.addSql(`alter table \`forum_thread\` add index \`forum_thread_escalated_by_id_index\` (\`escalated_by_id\`);`);
    this.addSql(`alter table \`forum_thread\` add index \`forum_thread_moved_by_id_index\` (\`moved_by_id\`);`);
    this.addSql(`alter table \`forum_thread\` add index \`forum_thread_author_id_index\` (\`author_id\`);`);
    this.addSql(`alter table \`forum_thread\` add index \`forum_thread_forum_id_index\` (\`forum_id\`);`);
    this.addSql(`alter table \`forum_thread\` add index \`forum_thread_hidden_by_id_index\` (\`hidden_by_id\`);`);

    this.addSql(`create table \`forum_post\` (\`id\` int unsigned not null auto_increment primary key, \`code\` int not null, \`author_id\` int unsigned not null, \`content\` text not null, \`created_at\` datetime not null, \`last_edit_date\` datetime null, \`last_edit_by_id\` int unsigned null, \`is_hidden\` int not null default 0, \`hidden_at\` datetime null, \`hidden_by_id\` int unsigned null, \`thread_id\` int unsigned not null, \`post_decoration_class\` varchar(255) null, \`display_string\` varchar(255) null) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`forum_post\` add index \`forum_post_author_id_index\` (\`author_id\`);`);
    this.addSql(`alter table \`forum_post\` add index \`forum_post_last_edit_by_id_index\` (\`last_edit_by_id\`);`);
    this.addSql(`alter table \`forum_post\` add index \`forum_post_hidden_by_id_index\` (\`hidden_by_id\`);`);
    this.addSql(`alter table \`forum_post\` add index \`forum_post_thread_id_index\` (\`thread_id\`);`);

    this.addSql(`create table \`forum_post_highlighted_by\` (\`forum_post_id\` int unsigned not null, \`character_id\` int unsigned not null, primary key (\`forum_post_id\`, \`character_id\`)) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`forum_post_highlighted_by\` add index \`forum_post_highlighted_by_forum_post_id_index\` (\`forum_post_id\`);`);
    this.addSql(`alter table \`forum_post_highlighted_by\` add index \`forum_post_highlighted_by_character_id_index\` (\`character_id\`);`);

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

    this.addSql(`create table \`kbase_item\` (\`id\` int unsigned not null auto_increment primary key, \`type\` tinyint not null, \`title\` varchar(255) not null, \`display_size\` tinyint null, \`display_image\` varchar(255) null, \`further_help\` longtext null) default character set utf8mb4 engine = InnoDB;`);

    this.addSql(`create table \`kbase_category\` (\`cat_id\` int unsigned not null, \`auto_sort\` tinyint(1) not null default false, primary key (\`cat_id\`)) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`kbase_category\` add index \`kbase_category_cat_id_index\` (\`cat_id\`);`);

    this.addSql(`create table \`kbase_article\` (\`article_id\` int unsigned not null, \`content\` longtext not null, primary key (\`article_id\`)) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`kbase_article\` add index \`kbase_article_article_id_index\` (\`article_id\`);`);

    this.addSql(`create table \`kbase_relationship\` (\`child_id\` int unsigned not null, \`parent_id\` int unsigned not null, \`sort_pos\` int null, primary key (\`child_id\`, \`parent_id\`)) default character set utf8mb4 engine = InnoDB;`);

    this.addSql(`create table \`kbase_view\` (\`item_id\` int unsigned not null, \`referrer\` varchar(255) not null, \`views\` int not null default 1, primary key (\`item_id\`, \`referrer\`)) default character set utf8mb4 engine = InnoDB;`);

    this.addSql(`create table \`news_post\` (\`id\` int unsigned not null auto_increment primary key, \`category\` int not null, \`title\` varchar(255) not null, \`description\` text null, \`content\` text not null, \`slug\` varchar(255) null, \`icon\` varchar(255) null, \`created\` datetime not null, \`updated\` datetime not null) default character set utf8mb4 engine = InnoDB;`);

    this.addSql(`create table \`offence\` (\`id\` int unsigned not null auto_increment primary key, \`module\` int not null default 2, \`character_id\` int unsigned not null, \`appeal_id\` int unsigned null, \`created_at\` datetime not null, \`created_by_id\` int unsigned not null, \`date\` int not null, \`type\` smallint not null, \`status\` smallint not null, \`ip\` varchar(255) not null, \`blackmarks\` float not null, \`evidence\` text null, \`hide_evidence\` tinyint(1) not null default false, \`penalty_type\` tinyint null, \`penalty_expires\` datetime null, \`expires\` datetime null) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`offence\` add index \`offence_character_id_index\` (\`character_id\`);`);
    this.addSql(`alter table \`offence\` add index \`offence_appeal_id_index\` (\`appeal_id\`);`);
    this.addSql(`alter table \`offence\` add index \`offence_created_by_id_index\` (\`created_by_id\`);`);

    this.addSql(`create table \`offence_appeal\` (\`id\` int unsigned not null auto_increment primary key, \`offence_id\` int unsigned not null, \`status\` int not null, \`appeal_text\` text not null, \`appeal_response\` text null, \`appeal_date\` datetime not null) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`offence_appeal\` add index \`offence_appeal_offence_id_index\` (\`offence_id\`);`);

    this.addSql(`create table \`offence_report\` (\`id\` int unsigned not null auto_increment primary key, \`offence_id\` int unsigned null, \`datetime\` datetime not null default current_timestamp, \`p_mod_mute\` tinyint(1) not null default false, \`reporter_id\` int unsigned not null, \`offender_id\` int unsigned null, \`reported\` varchar(255) not null, \`profile\` varchar(255) not null default 'main', \`uuid\` varchar(255) not null, \`world\` int null, \`coord\` int null, \`reason\` int null, \`reviewed\` tinyint(1) not null default false, \`reviewed_at\` datetime not null default current_timestamp, \`reviewed_by_id\` int unsigned null, \`review_feedback\` varchar(255) null) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`offence_report\` add unique \`offence_report_offence_id_unique\` (\`offence_id\`);`);
    this.addSql(`alter table \`offence_report\` add index \`offence_report_reporter_id_index\` (\`reporter_id\`);`);
    this.addSql(`alter table \`offence_report\` add index \`offence_report_offender_id_index\` (\`offender_id\`);`);
    this.addSql(`alter table \`offence_report\` add index \`offence_report_reviewed_by_id_index\` (\`reviewed_by_id\`);`);

    this.addSql(`create table \`private_chat\` (\`id\` int unsigned not null auto_increment primary key, \`character_id\` int unsigned not null, \`profile\` varchar(255) not null default 'main', \`timestamp\` datetime not null, \`coord\` int not null, \`recipient_id\` int unsigned not null, \`message\` varchar(255) not null) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`private_chat\` add index \`private_chat_character_id_index\` (\`character_id\`);`);
    this.addSql(`alter table \`private_chat\` add index \`private_chat_recipient_id_index\` (\`recipient_id\`);`);

    this.addSql(`create table \`public_chat\` (\`id\` int unsigned not null auto_increment primary key, \`session_uuid\` varchar(255) not null, \`timestamp\` datetime not null, \`coord\` int not null, \`message\` varchar(255) not null) default character set utf8mb4 engine = InnoDB;`);

    this.addSql(`create table \`session\` (\`uuid\` varchar(255) not null, \`character_id\` int unsigned not null, \`profile\` varchar(255) not null default 'main', \`world\` int not null, \`timestamp\` datetime not null, \`uid\` int not null, \`ip\` varchar(255) null, primary key (\`uuid\`, \`character_id\`)) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`session\` add index \`session_character_id_index\` (\`character_id\`);`);

    this.addSql(`create table \`session_log\` (\`id\` int unsigned not null auto_increment primary key, \`session_uuid\` varchar(255) not null, \`timestamp\` datetime not null, \`coord\` int not null, \`event\` varchar(255) not null, \`event_type\` int not null default -1) default character set utf8mb4 engine = InnoDB;`);

    this.addSql(`create table \`session_wealth\` (\`id\` int unsigned not null auto_increment primary key, \`session_uuid\` varchar(255) not null, \`timestamp\` datetime not null, \`coord\` int not null, \`event_type\` int not null default -1, \`character_items\` mediumtext not null, \`character_value\` int not null, \`recipient_session\` varchar(255) null, \`recipient_items\` mediumtext null, \`recipient_value\` int null) default character set utf8mb4 engine = InnoDB;`);

    this.addSql(`create table \`ticketing_thread\` (\`id\` int unsigned not null auto_increment primary key, \`title\` varchar(255) not null, \`account_id\` int unsigned not null, \`message_count\` int not null default 1, \`read_at\` datetime null, \`created_at\` datetime not null, \`created_by\` int unsigned not null, \`updated_at\` datetime not null, \`updated_by\` int unsigned not null, \`locked_at\` datetime null, \`locked_by\` int unsigned null, \`hidden_at\` datetime null, \`hidden_by\` int unsigned null) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`ticketing_thread\` add index \`ticketing_thread_account_id_index\` (\`account_id\`);`);
    this.addSql(`alter table \`ticketing_thread\` add index \`ticketing_thread_created_by_index\` (\`created_by\`);`);
    this.addSql(`alter table \`ticketing_thread\` add index \`ticketing_thread_updated_by_index\` (\`updated_by\`);`);
    this.addSql(`alter table \`ticketing_thread\` add index \`ticketing_thread_locked_by_index\` (\`locked_by\`);`);
    this.addSql(`alter table \`ticketing_thread\` add index \`ticketing_thread_hidden_by_index\` (\`hidden_by\`);`);

    this.addSql(`create table \`ticketing_message\` (\`id\` int unsigned not null auto_increment primary key, \`post_decoration_class\` varchar(255) null, \`content\` text not null, \`created_at\` datetime not null, \`created_by\` int unsigned not null, \`updated_at\` datetime not null, \`updated_by\` int unsigned not null, \`hidden_at\` datetime null, \`hidden_by\` int unsigned null, \`thread_id\` int unsigned not null) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`ticketing_message\` add index \`ticketing_message_created_by_index\` (\`created_by\`);`);
    this.addSql(`alter table \`ticketing_message\` add index \`ticketing_message_updated_by_index\` (\`updated_by\`);`);
    this.addSql(`alter table \`ticketing_message\` add index \`ticketing_message_hidden_by_index\` (\`hidden_by\`);`);
    this.addSql(`alter table \`ticketing_message\` add index \`ticketing_message_thread_id_index\` (\`thread_id\`);`);

    this.addSql(`alter table \`character\` add constraint \`character_account_id_foreign\` foreign key (\`account_id\`) references \`account\` (\`id\`) on delete set null;`);

    this.addSql(`alter table \`character_login\` add constraint \`character_login_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`);`);

    this.addSql(`alter table \`forum\` add constraint \`forum_category_id_foreign\` foreign key (\`category_id\`) references \`forum_category\` (\`id\`);`);

    this.addSql(`alter table \`forum_group_characters\` add constraint \`forum_group_characters_forum_group_id_foreign\` foreign key (\`forum_group_id\`) references \`forum_group\` (\`id\`) on update cascade on delete cascade;`);
    this.addSql(`alter table \`forum_group_characters\` add constraint \`forum_group_characters_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`) on update cascade on delete cascade;`);

    this.addSql(`alter table \`forum_permission\` add constraint \`forum_permission_forum_id_foreign\` foreign key (\`forum_id\`) references \`forum\` (\`id\`);`);
    this.addSql(`alter table \`forum_permission\` add constraint \`forum_permission_user_group_id_foreign\` foreign key (\`user_group_id\`) references \`forum_group\` (\`id\`) on delete set null;`);

    this.addSql(`alter table \`forum_thread\` add constraint \`forum_thread_last_post_by_id_foreign\` foreign key (\`last_post_by_id\`) references \`character\` (\`id\`);`);
    this.addSql(`alter table \`forum_thread\` add constraint \`forum_thread_escalated_by_id_foreign\` foreign key (\`escalated_by_id\`) references \`character\` (\`id\`) on delete set null;`);
    this.addSql(`alter table \`forum_thread\` add constraint \`forum_thread_moved_by_id_foreign\` foreign key (\`moved_by_id\`) references \`character\` (\`id\`) on delete set null;`);
    this.addSql(`alter table \`forum_thread\` add constraint \`forum_thread_author_id_foreign\` foreign key (\`author_id\`) references \`character\` (\`id\`);`);
    this.addSql(`alter table \`forum_thread\` add constraint \`forum_thread_forum_id_foreign\` foreign key (\`forum_id\`) references \`forum\` (\`id\`);`);
    this.addSql(`alter table \`forum_thread\` add constraint \`forum_thread_hidden_by_id_foreign\` foreign key (\`hidden_by_id\`) references \`character\` (\`id\`) on delete set null;`);

    this.addSql(`alter table \`forum_post\` add constraint \`forum_post_author_id_foreign\` foreign key (\`author_id\`) references \`character\` (\`id\`);`);
    this.addSql(`alter table \`forum_post\` add constraint \`forum_post_last_edit_by_id_foreign\` foreign key (\`last_edit_by_id\`) references \`character\` (\`id\`) on delete set null;`);
    this.addSql(`alter table \`forum_post\` add constraint \`forum_post_hidden_by_id_foreign\` foreign key (\`hidden_by_id\`) references \`character\` (\`id\`) on delete set null;`);
    this.addSql(`alter table \`forum_post\` add constraint \`forum_post_thread_id_foreign\` foreign key (\`thread_id\`) references \`forum_thread\` (\`id\`);`);

    this.addSql(`alter table \`forum_post_highlighted_by\` add constraint \`forum_post_highlighted_by_forum_post_id_foreign\` foreign key (\`forum_post_id\`) references \`forum_post\` (\`id\`) on update cascade on delete cascade;`);
    this.addSql(`alter table \`forum_post_highlighted_by\` add constraint \`forum_post_highlighted_by_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`) on update cascade on delete cascade;`);

    this.addSql(`alter table \`friend_list\` add constraint \`friend_list_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`);`);
    this.addSql(`alter table \`friend_list\` add constraint \`friend_list_friend_id_foreign\` foreign key (\`friend_id\`) references \`character\` (\`id\`);`);

    this.addSql(`alter table \`hiscore\` add constraint \`hiscore_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`);`);

    this.addSql(`alter table \`hiscore_large\` add constraint \`hiscore_large_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`);`);

    this.addSql(`alter table \`ignore_list\` add constraint \`ignore_list_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`);`);

    this.addSql(`alter table \`kbase_category\` add constraint \`kbase_category_cat_id_foreign\` foreign key (\`cat_id\`) references \`kbase_item\` (\`id\`) on update cascade on delete cascade;`);

    this.addSql(`alter table \`kbase_article\` add constraint \`kbase_article_article_id_foreign\` foreign key (\`article_id\`) references \`kbase_item\` (\`id\`) on update cascade on delete cascade;`);

    this.addSql(`alter table \`offence\` add constraint \`offence_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`);`);
    this.addSql(`alter table \`offence\` add constraint \`offence_appeal_id_foreign\` foreign key (\`appeal_id\`) references \`offence_appeal\` (\`id\`) on delete set null;`);
    this.addSql(`alter table \`offence\` add constraint \`offence_created_by_id_foreign\` foreign key (\`created_by_id\`) references \`character\` (\`id\`);`);

    this.addSql(`alter table \`offence_appeal\` add constraint \`offence_appeal_offence_id_foreign\` foreign key (\`offence_id\`) references \`offence\` (\`id\`);`);

    this.addSql(`alter table \`offence_report\` add constraint \`offence_report_offence_id_foreign\` foreign key (\`offence_id\`) references \`offence\` (\`id\`) on delete set null;`);
    this.addSql(`alter table \`offence_report\` add constraint \`offence_report_reporter_id_foreign\` foreign key (\`reporter_id\`) references \`character\` (\`id\`);`);
    this.addSql(`alter table \`offence_report\` add constraint \`offence_report_offender_id_foreign\` foreign key (\`offender_id\`) references \`character\` (\`id\`) on delete set null;`);
    this.addSql(`alter table \`offence_report\` add constraint \`offence_report_reviewed_by_id_foreign\` foreign key (\`reviewed_by_id\`) references \`character\` (\`id\`) on delete set null;`);

    this.addSql(`alter table \`private_chat\` add constraint \`private_chat_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`);`);
    this.addSql(`alter table \`private_chat\` add constraint \`private_chat_recipient_id_foreign\` foreign key (\`recipient_id\`) references \`character\` (\`id\`);`);

    this.addSql(`alter table \`session\` add constraint \`session_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`);`);

    this.addSql(`alter table \`ticketing_thread\` add constraint \`ticketing_thread_account_id_foreign\` foreign key (\`account_id\`) references \`character\` (\`id\`);`);
    this.addSql(`alter table \`ticketing_thread\` add constraint \`ticketing_thread_created_by_foreign\` foreign key (\`created_by\`) references \`character\` (\`id\`);`);
    this.addSql(`alter table \`ticketing_thread\` add constraint \`ticketing_thread_updated_by_foreign\` foreign key (\`updated_by\`) references \`character\` (\`id\`);`);
    this.addSql(`alter table \`ticketing_thread\` add constraint \`ticketing_thread_locked_by_foreign\` foreign key (\`locked_by\`) references \`character\` (\`id\`) on delete set null;`);
    this.addSql(`alter table \`ticketing_thread\` add constraint \`ticketing_thread_hidden_by_foreign\` foreign key (\`hidden_by\`) references \`character\` (\`id\`) on delete set null;`);

    this.addSql(`alter table \`ticketing_message\` add constraint \`ticketing_message_created_by_foreign\` foreign key (\`created_by\`) references \`character\` (\`id\`);`);
    this.addSql(`alter table \`ticketing_message\` add constraint \`ticketing_message_updated_by_foreign\` foreign key (\`updated_by\`) references \`character\` (\`id\`);`);
    this.addSql(`alter table \`ticketing_message\` add constraint \`ticketing_message_hidden_by_foreign\` foreign key (\`hidden_by\`) references \`character\` (\`id\`) on delete set null;`);
    this.addSql(`alter table \`ticketing_message\` add constraint \`ticketing_message_thread_id_foreign\` foreign key (\`thread_id\`) references \`ticketing_thread\` (\`id\`);`);
  }

}
