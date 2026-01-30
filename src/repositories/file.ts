import { Service } from 'typedi';
import { BaseRepository } from './base';
import FileEntity from '../entities/file';
import { DeepPartial } from 'typeorm';

@Service()
export default class FileRepository extends BaseRepository<FileEntity> {
  constructor() {
    super(FileEntity);
  }

  async findById(id: number) {
    return this.repository.findOne({
      where: { id }
    });
  }

  async createFile(data: DeepPartial<FileEntity>) {
    const file = this.repository.create(data);
    return this.repository.save(file);
  }

  async createManyFiles(files: DeepPartial<FileEntity>[]) {
    const fileEntities = this.repository.create(files);
    return this.repository.save(fileEntities);
  }

  async softDelete(id: number) {
    return this.repository.softDelete(id);
  }

  async updateFile(id: number, data: Partial<FileEntity>) {
    return this.repository.update(id, data);
  }
}