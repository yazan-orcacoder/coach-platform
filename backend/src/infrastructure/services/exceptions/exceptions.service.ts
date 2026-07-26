import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  InternalServerErrorException,
  NotAcceptableException,
  NotFoundException,
  UnauthorizedException,
  UnsupportedMediaTypeException,
} from '@nestjs/common';
import {
  IException,
  IFormatExceptionMessage,
} from 'src/domain/adapters/exceptions.interface';

@Injectable()
export class ExceptionsService implements IException {
  badRequestException(data: IFormatExceptionMessage): void {
    throw new BadRequestException(data);
  }

  internalServerErrorException(data?: IFormatExceptionMessage): void {
    throw new InternalServerErrorException(data);
  }

  forbiddenException(data?: IFormatExceptionMessage): void {
    throw new ForbiddenException(data);
  }

  unauthorizedException(data?: IFormatExceptionMessage): void {
    throw new UnauthorizedException(data);
  }

  unsupportedMediaTypeException(data?: IFormatExceptionMessage): void {
    throw new UnsupportedMediaTypeException(data);
  }

  notAcceptableException(data?: IFormatExceptionMessage): void {
    throw new NotAcceptableException(data);
  }

  notFoundException(data?: IFormatExceptionMessage): void {
    throw new NotFoundException(data);
  }
}
