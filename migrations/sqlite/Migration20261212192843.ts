import { Migration } from '@mikro-orm/migrations';

export class Migration20261212192843 extends Migration {

  override name = 'Migration20261212192843';

  override up(): void | Promise<void> {
    this.addSql(`create table \`account\` (\`id\` integer not null primary key autoincrement, \`email\` text null, \`oauth\` text not null, \`created_at\` datetime not null default current_timestamp, \`last_login\` datetime null, \`character_limit\` integer not null default 3);`);

    this.addSql(`create table \`character\` (\`id\` integer not null primary key autoincrement, \`username\` text not null, \`password\` text not null, \`staffmodlevel\` integer not null default 0, \`password_updated\` datetime null, \`registration_ip\` text null, \`registration_date\` datetime not null default current_timestamp, \`muted_until\` datetime null, \`banned_until\` datetime null, \`members\` datetime null, \`account_id\` integer null, \`post_count\` integer not null default 0, \`forum_muted_until\` datetime null, \`signature\` text null, constraint \`character_account_id_foreign\` foreign key (\`account_id\`) references \`account\` (\`id\`) on delete set null);`);
    this.addSql(`create unique index \`character_username_unique\` on \`character\` (\`username\`);`);
    this.addSql(`create index \`character_account_id_index\` on \`character\` (\`account_id\`);`);

    this.addSql(`create table \`character_login\` (\`character_id\` integer not null, \`profile\` text not null default 'main', \`logged_in\` integer not null default 0, \`login_time\` datetime null, \`logged_out\` integer not null default 0, \`logout_time\` datetime null, primary key (\`character_id\`, \`profile\`), constraint \`character_login_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`));`);
    this.addSql(`create unique index \`character_login_character_id_unique\` on \`character_login\` (\`character_id\`);`);

    this.addSql(`create table \`forum_category\` (\`id\` integer not null primary key autoincrement, \`name\` text not null, \`sort_order\` integer not null);`);

    this.addSql(`create table \`forum\` (\`id\` integer not null primary key autoincrement, \`code\` integer not null, \`name\` text not null, \`last_post_at\` datetime null, \`description\` text not null, \`icon\` text not null, \`sort_order\` integer not null default 0, \`category_id\` integer not null, \`forum_rules\` text null, constraint \`forum_category_id_foreign\` foreign key (\`category_id\`) references \`forum_category\` (\`id\`));`);
    this.addSql(`create index \`forum_category_id_index\` on \`forum\` (\`category_id\`);`);

    this.addSql(`create table \`forum_group\` (\`id\` integer not null primary key autoincrement, \`sort_order\` integer not null default 0, \`name\` text not null, \`deletable\` integer not null default true, \`post_decoration_class\` text null, \`display_string\` text null, \`permissions\` bigint not null default '0', \`max_title_chars\` integer not null default 30, \`max_post_chars\` integer not null default 2000);`);

    this.addSql(`create table \`forum_group_characters\` (\`forum_group_id\` integer not null, \`character_id\` integer not null, primary key (\`forum_group_id\`, \`character_id\`), constraint \`forum_group_characters_forum_group_id_foreign\` foreign key (\`forum_group_id\`) references \`forum_group\` (\`id\`) on update cascade on delete cascade, constraint \`forum_group_characters_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`) on update cascade on delete cascade);`);
    this.addSql(`create index \`forum_group_characters_forum_group_id_index\` on \`forum_group_characters\` (\`forum_group_id\`);`);
    this.addSql(`create index \`forum_group_characters_character_id_index\` on \`forum_group_characters\` (\`character_id\`);`);

    this.addSql(`create table \`forum_permission\` (\`id\` integer not null primary key autoincrement, \`forum_id\` integer not null, \`user_group_id\` integer null, \`is_public\` integer not null default false, \`can_view\` integer not null default true, \`can_create_thread\` integer not null default true, constraint \`forum_permission_forum_id_foreign\` foreign key (\`forum_id\`) references \`forum\` (\`id\`), constraint \`forum_permission_user_group_id_foreign\` foreign key (\`user_group_id\`) references \`forum_group\` (\`id\`) on delete set null);`);
    this.addSql(`create index \`forum_permission_forum_id_index\` on \`forum_permission\` (\`forum_id\`);`);
    this.addSql(`create index \`forum_permission_user_group_id_index\` on \`forum_permission\` (\`user_group_id\`);`);

    this.addSql(`create table \`forum_thread\` (\`id\` integer not null primary key autoincrement, \`code\` integer not null, \`title\` text not null, \`last_post_at\` datetime not null, \`last_post_by_id\` integer not null, \`is_sticky\` integer not null default false, \`auto_hide\` integer not null default false, \`is_locked\` integer not null default false, \`is_escalated\` integer not null default false, \`escalated_at\` datetime null, \`escalated_by_id\` integer null, \`escalation_reason\` text null, \`is_moved\` integer not null default false, \`created_at\` datetime not null, \`last_bump_at\` datetime not null, \`bump_count\` integer not null default 0, \`moved_by_id\` integer null, \`moved_at\` datetime null, \`author_id\` integer not null, \`forum_id\` integer not null, \`is_hidden\` integer not null default 0, \`hidden_at\` datetime null, \`hidden_by_id\` integer null, \`dormant\` integer not null default false, constraint \`forum_thread_last_post_by_id_foreign\` foreign key (\`last_post_by_id\`) references \`character\` (\`id\`), constraint \`forum_thread_escalated_by_id_foreign\` foreign key (\`escalated_by_id\`) references \`character\` (\`id\`) on delete set null, constraint \`forum_thread_moved_by_id_foreign\` foreign key (\`moved_by_id\`) references \`character\` (\`id\`) on delete set null, constraint \`forum_thread_author_id_foreign\` foreign key (\`author_id\`) references \`character\` (\`id\`), constraint \`forum_thread_forum_id_foreign\` foreign key (\`forum_id\`) references \`forum\` (\`id\`), constraint \`forum_thread_hidden_by_id_foreign\` foreign key (\`hidden_by_id\`) references \`character\` (\`id\`) on delete set null);`);
    this.addSql(`create index \`forum_thread_last_post_by_id_index\` on \`forum_thread\` (\`last_post_by_id\`);`);
    this.addSql(`create index \`forum_thread_escalated_by_id_index\` on \`forum_thread\` (\`escalated_by_id\`);`);
    this.addSql(`create index \`forum_thread_moved_by_id_index\` on \`forum_thread\` (\`moved_by_id\`);`);
    this.addSql(`create index \`forum_thread_author_id_index\` on \`forum_thread\` (\`author_id\`);`);
    this.addSql(`create index \`forum_thread_forum_id_index\` on \`forum_thread\` (\`forum_id\`);`);
    this.addSql(`create index \`forum_thread_hidden_by_id_index\` on \`forum_thread\` (\`hidden_by_id\`);`);

    this.addSql(`create table \`forum_post\` (\`id\` integer not null primary key autoincrement, \`code\` integer not null, \`author_id\` integer not null, \`content\` text not null, \`created_at\` datetime not null, \`last_edit_date\` datetime null, \`last_edit_by_id\` integer null, \`is_hidden\` integer not null default 0, \`hidden_at\` datetime null, \`hidden_by_id\` integer null, \`thread_id\` integer not null, \`post_decoration_class\` text null, \`display_string\` text null, constraint \`forum_post_author_id_foreign\` foreign key (\`author_id\`) references \`character\` (\`id\`), constraint \`forum_post_last_edit_by_id_foreign\` foreign key (\`last_edit_by_id\`) references \`character\` (\`id\`) on delete set null, constraint \`forum_post_hidden_by_id_foreign\` foreign key (\`hidden_by_id\`) references \`character\` (\`id\`) on delete set null, constraint \`forum_post_thread_id_foreign\` foreign key (\`thread_id\`) references \`forum_thread\` (\`id\`));`);
    this.addSql(`create index \`forum_post_author_id_index\` on \`forum_post\` (\`author_id\`);`);
    this.addSql(`create index \`forum_post_last_edit_by_id_index\` on \`forum_post\` (\`last_edit_by_id\`);`);
    this.addSql(`create index \`forum_post_hidden_by_id_index\` on \`forum_post\` (\`hidden_by_id\`);`);
    this.addSql(`create index \`forum_post_thread_id_index\` on \`forum_post\` (\`thread_id\`);`);

    this.addSql(`create table \`forum_post_highlighted_by\` (\`forum_post_id\` integer not null, \`character_id\` integer not null, primary key (\`forum_post_id\`, \`character_id\`), constraint \`forum_post_highlighted_by_forum_post_id_foreign\` foreign key (\`forum_post_id\`) references \`forum_post\` (\`id\`) on update cascade on delete cascade, constraint \`forum_post_highlighted_by_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`) on update cascade on delete cascade);`);
    this.addSql(`create index \`forum_post_highlighted_by_forum_post_id_index\` on \`forum_post_highlighted_by\` (\`forum_post_id\`);`);
    this.addSql(`create index \`forum_post_highlighted_by_character_id_index\` on \`forum_post_highlighted_by\` (\`character_id\`);`);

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

    this.addSql(`create table \`kbase_item\` (\`id\` integer not null primary key autoincrement, \`type\` tinyint not null, \`title\` text not null, \`display_size\` tinyint null, \`display_image\` text null, \`further_help\` longtext null);`);

    this.addSql(`create table \`kbase_category\` (\`cat_id\` integer not null primary key, \`auto_sort\` integer not null default false, constraint \`kbase_category_cat_id_foreign\` foreign key (\`cat_id\`) references \`kbase_item\` (\`id\`) on update cascade on delete cascade);`);
    this.addSql(`create index \`kbase_category_cat_id_index\` on \`kbase_category\` (\`cat_id\`);`);

    this.addSql(`create table \`kbase_article\` (\`article_id\` integer not null primary key, \`content\` longtext not null, constraint \`kbase_article_article_id_foreign\` foreign key (\`article_id\`) references \`kbase_item\` (\`id\`) on update cascade on delete cascade);`);
    this.addSql(`create index \`kbase_article_article_id_index\` on \`kbase_article\` (\`article_id\`);`);

    this.addSql(`create table \`kbase_relationship\` (\`child_id\` integer not null, \`parent_id\` integer not null, \`sort_pos\` integer null, primary key (\`child_id\`, \`parent_id\`));`);

    this.addSql(`create table \`kbase_view\` (\`item_id\` integer not null, \`referrer\` text not null, \`views\` int not null default 1, primary key (\`item_id\`, \`referrer\`));`);

    this.addSql(`create table \`news_post\` (\`id\` integer not null primary key autoincrement, \`category\` integer not null, \`title\` text not null, \`description\` text null, \`content\` text not null, \`slug\` text null, \`icon\` text null, \`created\` datetime not null, \`updated\` datetime not null);`);

    this.addSql(`create table \`offence\` (\`id\` integer not null primary key autoincrement, \`module\` integer not null default 2, \`character_id\` integer not null, \`appeal_id\` integer null, \`created_at\` datetime not null, \`created_by_id\` integer not null, \`date\` integer not null, \`type\` integer not null, \`status\` integer not null, \`ip\` text not null, \`blackmarks\` real not null, \`evidence\` text null, \`hide_evidence\` integer not null default false, \`penalty_type\` integer null, \`penalty_expires\` datetime null, \`expires\` datetime null, constraint \`offence_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`), constraint \`offence_appeal_id_foreign\` foreign key (\`appeal_id\`) references \`offence_appeal\` (\`id\`) on delete set null, constraint \`offence_created_by_id_foreign\` foreign key (\`created_by_id\`) references \`character\` (\`id\`));`);
    this.addSql(`create index \`offence_character_id_index\` on \`offence\` (\`character_id\`);`);
    this.addSql(`create index \`offence_appeal_id_index\` on \`offence\` (\`appeal_id\`);`);
    this.addSql(`create index \`offence_created_by_id_index\` on \`offence\` (\`created_by_id\`);`);

    this.addSql(`create table \`offence_appeal\` (\`id\` integer not null primary key autoincrement, \`offence_id\` integer not null, \`status\` integer not null, \`appeal_text\` text not null, \`appeal_response\` text null, \`appeal_date\` datetime not null, constraint \`offence_appeal_offence_id_foreign\` foreign key (\`offence_id\`) references \`offence\` (\`id\`));`);
    this.addSql(`create index \`offence_appeal_offence_id_index\` on \`offence_appeal\` (\`offence_id\`);`);

    this.addSql(`create table \`offence_report\` (\`id\` integer not null primary key autoincrement, \`offence_id\` integer null, \`datetime\` datetime not null default current_timestamp, \`p_mod_mute\` integer not null default false, \`reporter_id\` integer not null, \`offender_id\` integer null, \`reported\` text not null, \`profile\` text not null default 'main', \`uuid\` text not null, \`world\` integer null, \`coord\` integer null, \`reason\` integer null, \`reviewed\` integer not null default false, \`reviewed_at\` datetime not null default current_timestamp, \`reviewed_by_id\` integer null, \`review_feedback\` text null, constraint \`offence_report_offence_id_foreign\` foreign key (\`offence_id\`) references \`offence\` (\`id\`) on delete set null, constraint \`offence_report_reporter_id_foreign\` foreign key (\`reporter_id\`) references \`character\` (\`id\`), constraint \`offence_report_offender_id_foreign\` foreign key (\`offender_id\`) references \`character\` (\`id\`) on delete set null, constraint \`offence_report_reviewed_by_id_foreign\` foreign key (\`reviewed_by_id\`) references \`character\` (\`id\`) on delete set null);`);
    this.addSql(`create unique index \`offence_report_offence_id_unique\` on \`offence_report\` (\`offence_id\`);`);
    this.addSql(`create index \`offence_report_reporter_id_index\` on \`offence_report\` (\`reporter_id\`);`);
    this.addSql(`create index \`offence_report_offender_id_index\` on \`offence_report\` (\`offender_id\`);`);
    this.addSql(`create index \`offence_report_reviewed_by_id_index\` on \`offence_report\` (\`reviewed_by_id\`);`);

    this.addSql(`create table \`private_chat\` (\`id\` integer not null primary key autoincrement, \`character_id\` integer not null, \`profile\` text not null default 'main', \`timestamp\` datetime not null, \`coord\` integer not null, \`recipient_id\` integer not null, \`message\` text not null, constraint \`private_chat_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`), constraint \`private_chat_recipient_id_foreign\` foreign key (\`recipient_id\`) references \`character\` (\`id\`));`);
    this.addSql(`create index \`private_chat_character_id_index\` on \`private_chat\` (\`character_id\`);`);
    this.addSql(`create index \`private_chat_recipient_id_index\` on \`private_chat\` (\`recipient_id\`);`);

    this.addSql(`create table \`public_chat\` (\`id\` integer not null primary key autoincrement, \`session_uuid\` text not null, \`timestamp\` datetime not null, \`coord\` integer not null, \`message\` text not null);`);

    this.addSql(`create table \`session\` (\`uuid\` text not null, \`character_id\` integer not null, \`profile\` text not null default 'main', \`world\` integer not null, \`timestamp\` datetime not null, \`uid\` integer not null, \`ip\` text null, primary key (\`uuid\`, \`character_id\`), constraint \`session_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`));`);
    this.addSql(`create index \`session_character_id_index\` on \`session\` (\`character_id\`);`);

    this.addSql(`create table \`session_log\` (\`id\` integer not null primary key autoincrement, \`session_uuid\` text not null, \`timestamp\` datetime not null, \`coord\` integer not null, \`event\` text not null, \`event_type\` integer not null default -1);`);

    this.addSql(`create table \`session_wealth\` (\`id\` integer not null primary key autoincrement, \`session_uuid\` text not null, \`timestamp\` datetime not null, \`coord\` integer not null, \`event_type\` integer not null default -1, \`character_items\` mediumtext not null, \`character_value\` integer not null, \`recipient_session\` text null, \`recipient_items\` mediumtext null, \`recipient_value\` integer null);`);

    this.addSql(`create table \`ticketing_thread\` (\`id\` integer not null primary key autoincrement, \`title\` text not null, \`account_id\` integer not null, \`message_count\` integer not null default 1, \`read_at\` datetime null, \`created_at\` datetime not null, \`created_by\` integer not null, \`updated_at\` datetime not null, \`updated_by\` integer not null, \`locked_at\` datetime null, \`locked_by\` integer null, \`hidden_at\` datetime null, \`hidden_by\` integer null, constraint \`ticketing_thread_account_id_foreign\` foreign key (\`account_id\`) references \`character\` (\`id\`), constraint \`ticketing_thread_created_by_foreign\` foreign key (\`created_by\`) references \`character\` (\`id\`), constraint \`ticketing_thread_updated_by_foreign\` foreign key (\`updated_by\`) references \`character\` (\`id\`), constraint \`ticketing_thread_locked_by_foreign\` foreign key (\`locked_by\`) references \`character\` (\`id\`) on delete set null, constraint \`ticketing_thread_hidden_by_foreign\` foreign key (\`hidden_by\`) references \`character\` (\`id\`) on delete set null);`);
    this.addSql(`create index \`ticketing_thread_account_id_index\` on \`ticketing_thread\` (\`account_id\`);`);
    this.addSql(`create index \`ticketing_thread_created_by_index\` on \`ticketing_thread\` (\`created_by\`);`);
    this.addSql(`create index \`ticketing_thread_updated_by_index\` on \`ticketing_thread\` (\`updated_by\`);`);
    this.addSql(`create index \`ticketing_thread_locked_by_index\` on \`ticketing_thread\` (\`locked_by\`);`);
    this.addSql(`create index \`ticketing_thread_hidden_by_index\` on \`ticketing_thread\` (\`hidden_by\`);`);

    this.addSql(`create table \`ticketing_message\` (\`id\` integer not null primary key autoincrement, \`post_decoration_class\` text null, \`content\` text not null, \`created_at\` datetime not null, \`created_by\` integer not null, \`updated_at\` datetime not null, \`updated_by\` integer not null, \`hidden_at\` datetime null, \`hidden_by\` integer null, \`thread_id\` integer not null, constraint \`ticketing_message_created_by_foreign\` foreign key (\`created_by\`) references \`character\` (\`id\`), constraint \`ticketing_message_updated_by_foreign\` foreign key (\`updated_by\`) references \`character\` (\`id\`), constraint \`ticketing_message_hidden_by_foreign\` foreign key (\`hidden_by\`) references \`character\` (\`id\`) on delete set null, constraint \`ticketing_message_thread_id_foreign\` foreign key (\`thread_id\`) references \`ticketing_thread\` (\`id\`));`);
    this.addSql(`create index \`ticketing_message_created_by_index\` on \`ticketing_message\` (\`created_by\`);`);
    this.addSql(`create index \`ticketing_message_updated_by_index\` on \`ticketing_message\` (\`updated_by\`);`);
    this.addSql(`create index \`ticketing_message_hidden_by_index\` on \`ticketing_message\` (\`hidden_by\`);`);
    this.addSql(`create index \`ticketing_message_thread_id_index\` on \`ticketing_message\` (\`thread_id\`);`);
  }

}
