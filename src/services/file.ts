import { Inject, Service } from 'typedi';
import AccountRepository from '../repositories/account';
import logger from '../utils/config/logger';
import { DeepPartial } from 'typeorm';
import FileEntity from '../entities/file';
import s3Singleton from '../thirdParties/s3';
import FileRepository from '../repositories/file';
import { BusinessFileEnum, ResolutionEnum } from '../utils/enum/common';
import { FileTypeEnum } from '../utils/enum/base';
import { beforeCreate } from '../utils/helpers/database';
import { Request } from 'express';

@Service()
export default class FileService {
  @Inject() fileRepository: FileRepository;

  uploadFilesAndCreate = async (payload: { files: Express.Multer.File[] }) => {
    const labelLog = '[services/file.ts] [uploadFiles]';
    const { files } = payload;

    const links = await s3Singleton.uploadFiles(files);
    logger.info(`${labelLog} links.length -> ${links.length}`);

    const newFiles: DeepPartial<FileEntity>[] = files.map((f, index) => {
      const newFileEntity: DeepPartial<FileEntity> = {
        url: links[index],
        fieldName: f.fieldname,
        size: f.size,
        mimetype: f.mimetype,
      };
      return newFileEntity;
    });

    const result = await this.fileRepository.createMany(newFiles);
    return result;
  };

  uploadFiles = async (payload: {
    files: Express.Multer.File[];
    businessId: number;
    businessType: BusinessFileEnum;
    type?: FileTypeEnum;
    resolution?: ResolutionEnum;
  }) => {
    const labelLog = '[services/file.ts] [uploadFiles]';
    const { files, businessId, businessType, type, resolution } = payload;

    const links = await s3Singleton.uploadFiles(files);
    logger.info(`${labelLog} links.length -> ${links.length}`);

    const newFiles: DeepPartial<FileEntity>[] = files.map((f, index) => {
      const newFileEntity: DeepPartial<FileEntity> = {
        url: links[index],
        fieldName: f.fieldname,
        size: f.size,
        mimetype: f.mimetype,
        businessType,
        type,
        resolution,
      };
      return newFileEntity;
    });

    return newFiles;
  };

  uploadFile = async (payload: {
    file: Express.Multer.File;
    req: Request;
    businessId: number;
    businessType: BusinessFileEnum;
    type?: FileTypeEnum;
    resolution?: ResolutionEnum;
  }): Promise<object> => {
    const labelLog = '[services/file.ts] [uploadFile]';
    const { file, businessId, businessType, type, resolution, req } = payload;

    const url = await s3Singleton.uploadFile(file);
    logger.info(`${labelLog} links.length -> ${url}`);

    const fileData = beforeCreate(
      {
        url,
        fieldName: file.fieldname,
        mimetype: file.mimetype,
        size: file.size,
        originalUrl: file.filename,
        name: file.originalname,
        businessType,
        type,
        resolution,
      },
      req
    );

    return fileData;
  };
}
