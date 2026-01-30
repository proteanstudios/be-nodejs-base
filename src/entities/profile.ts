import { Column, Entity, JoinColumn, OneToOne } from 'typeorm';
import BaseModel from './base-model';
import FileEntity from './file';
import AccountEntity from './account';

@Entity({ name: 'profiles', schema: 'public' })
export default class ProfileEntity extends BaseModel {
  @Column({ name: 'account_id', type: 'bigint', nullable: false })
  accountId: number;

  @Column({ name: 'first_name', type: 'varchar', length: 100 })
  firstName?: string;

  @Column({ name: 'last_name', type: 'varchar', length: 100 })
  lastName?: string;

  @Column({ name: 'avatar_id', type: 'bigint', nullable: true })
  avatarId: number;

  @OneToOne(() => FileEntity)
  @JoinColumn({ name: 'avatar_id' })
  avatar: FileEntity;

  @OneToOne(() => AccountEntity)
  @JoinColumn({ name: 'account_id' })
  account: AccountEntity;
}