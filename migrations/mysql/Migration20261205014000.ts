import { Migration } from '@mikro-orm/migrations';

export class Migration20261205014000 extends Migration {

  override name = 'Migration20261205014000';

  override up(): void | Promise<void> {
    this.addSql(`create table \`offence\` (\`id\` bigint unsigned not null auto_increment primary key, \`module\` int not null default 2, \`character_id\` int unsigned not null, \`appeal_id\` int unsigned null, \`created_at\` datetime not null, \`created_by_id\` int unsigned not null, \`date\` int not null, \`type\` smallint not null, \`status\` smallint not null, \`ip\` varchar(255) not null, \`blackmarks\` float not null, \`evidence\` text null, \`hide_evidence\` tinyint(1) not null default false, \`penalty_type\` tinyint null, \`penalty_expires\` datetime null, \`expires\` datetime null) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`offence\` add index \`offence_character_id_index\` (\`character_id\`);`);
    this.addSql(`alter table \`offence\` add index \`offence_appeal_id_index\` (\`appeal_id\`);`);
    this.addSql(`alter table \`offence\` add index \`offence_created_by_id_index\` (\`created_by_id\`);`);

    this.addSql(`create table \`offence_appeal\` (\`id\` int unsigned not null auto_increment primary key, \`offence_id\` bigint unsigned not null, \`status\` int not null, \`appeal_text\` text not null, \`appeal_response\` text null, \`appeal_date\` datetime not null) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`offence_appeal\` add index \`offence_appeal_offence_id_index\` (\`offence_id\`);`);

    this.addSql(`create table \`offence_report\` (\`id\` int unsigned not null auto_increment primary key, \`offence_id\` bigint unsigned null, \`datetime\` datetime not null default current_timestamp, \`p_mod_mute\` tinyint(1) not null default false, \`reporter_id\` int unsigned not null, \`offender_id\` int unsigned null, \`reported\` varchar(255) not null, \`profile\` varchar(255) not null, \`uuid\` varchar(255) not null, \`world\` int null, \`coord\` int null, \`reason\` int null, \`reviewed\` tinyint(1) not null default false, \`reviewed_at\` datetime not null default current_timestamp, \`reviewed_by_id\` int unsigned null, \`review_feedback\` varchar(255) null) default character set utf8mb4 engine = InnoDB;`);
    this.addSql(`alter table \`offence_report\` add unique \`offence_report_offence_id_unique\` (\`offence_id\`);`);
    this.addSql(`alter table \`offence_report\` add index \`offence_report_reporter_id_index\` (\`reporter_id\`);`);
    this.addSql(`alter table \`offence_report\` add index \`offence_report_offender_id_index\` (\`offender_id\`);`);
    this.addSql(`alter table \`offence_report\` add index \`offence_report_reviewed_by_id_index\` (\`reviewed_by_id\`);`);

    this.addSql(`alter table \`offence\` add constraint \`offence_character_id_foreign\` foreign key (\`character_id\`) references \`character\` (\`id\`);`);
    this.addSql(`alter table \`offence\` add constraint \`offence_appeal_id_foreign\` foreign key (\`appeal_id\`) references \`offence_appeal\` (\`id\`) on delete set null;`);
    this.addSql(`alter table \`offence\` add constraint \`offence_created_by_id_foreign\` foreign key (\`created_by_id\`) references \`character\` (\`id\`);`);

    this.addSql(`alter table \`offence_appeal\` add constraint \`offence_appeal_offence_id_foreign\` foreign key (\`offence_id\`) references \`offence\` (\`id\`);`);

    this.addSql(`alter table \`offence_report\` add constraint \`offence_report_offence_id_foreign\` foreign key (\`offence_id\`) references \`offence\` (\`id\`) on delete set null;`);
    this.addSql(`alter table \`offence_report\` add constraint \`offence_report_reporter_id_foreign\` foreign key (\`reporter_id\`) references \`character\` (\`id\`);`);
    this.addSql(`alter table \`offence_report\` add constraint \`offence_report_offender_id_foreign\` foreign key (\`offender_id\`) references \`character\` (\`id\`) on delete set null;`);
    this.addSql(`alter table \`offence_report\` add constraint \`offence_report_reviewed_by_id_foreign\` foreign key (\`reviewed_by_id\`) references \`character\` (\`id\`) on delete set null;`);
  }

  override down(): void | Promise<void> {
    this.addSql(`alter table \`offence_appeal\` drop foreign key \`offence_appeal_offence_id_foreign\`;`);
    this.addSql(`alter table \`offence_report\` drop foreign key \`offence_report_offence_id_foreign\`;`);
    this.addSql(`alter table \`offence\` drop foreign key \`offence_appeal_id_foreign\`;`);

    this.addSql(`drop table if exists \`offence\`;`);
    this.addSql(`drop table if exists \`offence_appeal\`;`);
    this.addSql(`drop table if exists \`offence_report\`;`);
  }

}
