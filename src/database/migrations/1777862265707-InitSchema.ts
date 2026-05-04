import { MigrationInterface, QueryRunner } from "typeorm";

export class InitSchema1777862265707 implements MigrationInterface {
    name = 'InitSchema1777862265707'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`breeds\` (\`id\` int NOT NULL AUTO_INCREMENT, \`name\` varchar(255) NOT NULL, \`deletedAt\` datetime(6) NULL, UNIQUE INDEX \`IDX_d48d1b0f8440b750b1d6dd7f5d\` (\`name\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`cats\` (\`id\` int NOT NULL AUTO_INCREMENT, \`name\` varchar(255) NOT NULL, \`age\` int NOT NULL, \`deletedAt\` datetime(6) NULL, \`breedId\` int NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`cats\` ADD CONSTRAINT \`FK_5d772ee17327cffdbc228ef4dbd\` FOREIGN KEY (\`breedId\`) REFERENCES \`breeds\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`cats\` DROP FOREIGN KEY \`FK_5d772ee17327cffdbc228ef4dbd\``);
        await queryRunner.query(`DROP TABLE \`cats\``);
        await queryRunner.query(`DROP INDEX \`IDX_d48d1b0f8440b750b1d6dd7f5d\` ON \`breeds\``);
        await queryRunner.query(`DROP TABLE \`breeds\``);
    }

}
