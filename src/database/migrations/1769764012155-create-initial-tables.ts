import { MigrationInterface, QueryRunner, Table } from "typeorm";
import { MIGRATION_DEFAULT_COLUMNS } from "../../utils/constants/database";

export class CreateInitialTables1769764012155 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name: 'files',
                columns: [
                    {
                        name: 'id',
                        type: 'bigserial',
                        isPrimary: true,
                    },
                    {
                        name: 'url',
                        type: 'varchar',
                        isNullable: false,
                    },
                    {
                        name: 'business_type',
                        type: 'varchar',
                        isNullable: false,
                    },
                    {
                        name: 'type',
                        type: 'varchar',
                        isNullable: true,
                    },
                    {
                        name: 'resolution',
                        type: 'varchar',
                        isNullable: true,
                    },
                    {
                        name: 'field_name',
                        type: 'varchar',
                        isNullable: true,
                    },
                    {
                        name: 'mimetype',
                        type: 'varchar',
                        isNullable: true,
                    },
                    {
                        name: 'size',
                        type: 'bigint',
                        isNullable: true,
                    },
                    ...MIGRATION_DEFAULT_COLUMNS
                ],
            })
        );
        await queryRunner.createTable(
            new Table({
                name: 'accounts',
                columns: [
                    {
                        name: 'id',
                        type: 'bigserial',
                        isPrimary: true,
                    },
                    {
                        name: 'email',
                        type: 'varchar',
                        isNullable: false,
                        isUnique: true,
                    },
                    {
                        name: 'password',
                        type: 'varchar',
                        isNullable: false,
                    },
                    {
                        name: 'role',
                        type: 'varchar',
                        isNullable: false,
                    },
                    {
                        name: 'status',
                        type: 'varchar',
                        isNullable: false,
                    },
                    ...MIGRATION_DEFAULT_COLUMNS
                ],
            })
        );
        await queryRunner.createTable(
            new Table({
                name: 'profiles',
                columns: [
                    {
                        name: 'id',
                        type: 'bigserial',
                        isPrimary: true,
                    },
                    {
                        name: 'account_id',
                        type: 'bigint',
                        isNullable: false,
                    },
                    {
                        name: 'first_name',
                        type: 'varchar',
                        isNullable: true,
                    },
                    {
                        name: 'last_name',
                        type: 'varchar',
                        isNullable: true,
                    },
                    {
                        name: 'avatar_id',
                        type: 'bigint',
                        isNullable: true,
                    },
                    ...MIGRATION_DEFAULT_COLUMNS
                ],
                foreignKeys: [
                    {
                        columnNames: ['account_id'],
                        referencedTableName: 'accounts',
                        referencedColumnNames: ['id'],
                        onDelete: 'CASCADE',
                        name: 'FK_profiles_accounts_account_id',
                    },
                    {
                        columnNames: ['avatar_id'],
                        referencedTableName: 'files',
                        referencedColumnNames: ['id'],
                        onDelete: 'SET NULL',
                        name: 'FK_profiles_files_avatar_id',
                    },
                ],
            })
        );
        await queryRunner.createTable(
            new Table({
                name: 'verifications',
                columns: [
                    {
                        name: 'id',
                        type: 'bigserial',
                        isPrimary: true,
                    },
                    {
                        name: 'account_id',
                        type: 'bigint',
                        isNullable: false,
                    },
                    {
                        name: 'code',
                        type: 'varchar',
                        isNullable: false,
                    },
                    {
                        name: 'expires_at',
                        type: 'timestamp with time zone',
                        isNullable: false,
                    },
                    ...MIGRATION_DEFAULT_COLUMNS
                ],
                foreignKeys: [
                    {
                        columnNames: ['account_id'],
                        referencedTableName: 'accounts',
                        referencedColumnNames: ['id'],
                        onDelete: 'CASCADE',
                        name: 'FK_verifications_accounts_account_id',
                    },
                ],
            })
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable('verifications');
        await queryRunner.dropTable('profiles');
        await queryRunner.dropTable('accounts');
        await queryRunner.dropTable('files');
    }

}
