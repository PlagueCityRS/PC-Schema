import { Migration } from '@mikro-orm/migrations';

export class Migration20261205013824 extends Migration {

  override name = 'Migration20261205013824';

  override up(): void | Promise<void> {
    this.addSql(`alter table \`offence_appeal\` drop foreign key \`offence_appeal_offence_id_offence_ip_foreign\`;`);
    this.addSql(`alter table \`offence_report\` drop foreign key \`offence_report_offence_id_offence_ip_foreign\`;`);
    this.addSql(`alter table \`offence\` drop foreign key \`offence_appeal_id_appeal_offence_id_appeal_offence_ip_foreign\`;`);

    this.addSql(`drop table if exists \`offence\`;`);
    this.addSql(`drop table if exists \`offence_appeal\`;`);
    this.addSql(`drop table if exists \`offence_report\`;`);

    this.addSql(`alter table \`character\` drop foreign key \`character_account_id_foreign\`;`);

    this.addSql(`alter table \`character\` modify \`account_id\` int unsigned null;`);
    this.addSql(`alter table \`character\` modify \`registration_ip\` varchar(255) null;`);
    this.addSql(`alter table \`character\` add constraint \`character_account_id_foreign\` foreign key (\`account_id\`) references \`account\` (\`id\`) on delete set null;`);

    this.addSql(`alter table \`character_login\` modify \`login_time\` datetime null;`);
    this.addSql(`alter table \`character_login\` modify \`logout_time\` datetime null;`);
  }

  override down(): void | Promise<void> {
    this.addSql(`create table \`offence\` (\`appeal_id\` int unsigned null, \`appeal_offence_id\` bigint unsigned null, \`appeal_offence_ip\` varchar(255) null, \`blackmarks\` float not null, \`character_id\` int unsigned not null, \`created_at\` datetime not null, \`created_by_id\` int unsigned not null, \`date\` int not null, \`evidence\` text null, \`expires\` datetime null, \`hide_evidence\` tinyint(1) not null default false, \`id\` bigint unsigned not null, \`ip\` varchar(255) not null, \`module\` int not null default 2, \`penalty_expires\` datetime null, \`penalty_type\` tinyint null, \`status\` smallint not null, \`type\` smallint not null, primary key (\`id\`, \`ip\`)) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`offence\` add index \`offence_appeal_id_appeal_offence_id_appeal_offence_ip_index\` (\`appeal_id\`, \`appeal_offence_id\`, \`appeal_offence_ip\`);`);
    this.addSql(`alter table \`offence\` add index \`offence_character_id_index\` (\`character_id\`);`);
    this.addSql(`alter table \`offence\` add index \`offence_created_by_id_index\` (\`created_by_id\`);`);
    this.addSql(`alter table \`offence\` add unique \`offence_id_unique\` (\`id\`);`);

    this.addSql(`create table \`offence_appeal\` (\`appeal_date\` datetime not null, \`appeal_response\` text null, \`appeal_text\` text not null, \`id\` int unsigned not null, \`offence_id\` bigint unsigned not null, \`offence_ip\` varchar(255) not null, \`status\` int not null, primary key (\`id\`, \`offence_id\`, \`offence_ip\`)) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`offence_appeal\` add unique \`offence_appeal_id_unique\` (\`id\`);`);
    this.addSql(`alter table \`offence_appeal\` add index \`offence_appeal_offence_id_offence_ip_index\` (\`offence_id\`, \`offence_ip\`);`);

    this.addSql(`create table \`offence_report\` (\`coord\` int not null, \`datetime\` datetime not null default CURRENT_TIMESTAMP, \`id\` int unsigned not null auto_increment primary key, \`offence_id\` bigint unsigned null, \`offence_ip\` varchar(255) null, \`offender_id\` int unsigned not null, \`p_mod_mute\` tinyint(1) not null default false, \`profile\` varchar(255) not null, \`reason\` int not null, \`reported\` varchar(255) not null, \`reporter_id\` int unsigned not null, \`review_feedback\` varchar(255) not null, \`reviewed\` tinyint(1) not null default false, \`reviewed_at\` datetime not null default CURRENT_TIMESTAMP, \`reviewed_by_id\` int unsigned null, \`uuid\` varchar(255) not null, \`world\` int not null) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`offence_report\` add unique \`offence_report_offence_id_offence_ip_unique\` (\`offence_id\`, \`offence_ip\`);`);
    this.addSql(`alter table \`offence_report\` add index \`offence_report_offender_id_index\` (\`offender_id\`);`);
    this.addSql(`alter table \`offence_report\` add index \`offence_report_reporter_id_index\` (\`reporter_id\`);`);
    this.addSql(`alter table \`offence_report\` add index \`offence_report_reviewed_by_id_index\` (\`reviewed_by_id\`);`);

    this.addSql(`alter table \`character\` drop foreign key \`character_account_id_foreign\`;`);

    this.addSql(`alter table \`character\` modify \`registration_ip\` varchar(255) not null;`);
    this.addSql(`alter table \`character\` modify \`account_id\` int unsigned not null;`);
    this.addSql(`alter table \`character\` add constraint \`character_account_id_foreign\` foreign key (\`account_id\`) references \`account\` (\`id\`);`);

    this.addSql(`alter table \`character_login\` modify \`login_time\` datetime not null;`);
    this.addSql(`alter table \`character_login\` modify \`logout_time\` datetime not null;`);

    this.addSql(`alter table \`offence\` add constraint \`offence_appeal_id_appeal_offence_id_appeal_offence_ip_foreign\` foreign key (\`appeal_id\`, \`appeal_offence_id\`, \`appeal_offence_ip\`) references \`offence_appeal\` (\`id\`, \`offence_id\`, \`offence_ip\`) on update cascade on delete set null;`);
    this.addSql(`alter table \`offence\` add constraint \`offence_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`);`);
    this.addSql(`alter table \`offence\` add constraint \`offence_created_by_id_foreign\` foreign key (\`created_by_id\`) references \`character\` (\`id\`);`);

    this.addSql(`alter table \`offence_appeal\` add constraint \`offence_appeal_offence_id_offence_ip_foreign\` foreign key (\`offence_id\`, \`offence_ip\`) references \`offence\` (\`id\`, \`ip\`) on update cascade;`);

    this.addSql(`alter table \`offence_report\` add constraint \`offence_report_offence_id_offence_ip_foreign\` foreign key (\`offence_id\`, \`offence_ip\`) references \`offence\` (\`id\`, \`ip\`) on update cascade on delete set null;`);
    this.addSql(`alter table \`offence_report\` add constraint \`offence_report_offender_id_foreign\` foreign key (\`offender_id\`) references \`character\` (\`id\`);`);
    this.addSql(`alter table \`offence_report\` add constraint \`offence_report_reporter_id_foreign\` foreign key (\`reporter_id\`) references \`character\` (\`id\`);`);
    this.addSql(`alter table \`offence_report\` add constraint \`offence_report_reviewed_by_id_foreign\` foreign key (\`reviewed_by_id\`) references \`character\` (\`id\`) on delete set null;`);
  }

}
