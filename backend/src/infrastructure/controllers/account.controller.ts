import {
  Body,
  Controller,
  Delete,
  Get,
  Inject,
  Param,
  Patch,
  Post,
  Put,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { LoginDTO } from 'src/domain/models/account/dtos/login.dto';
import { UsecasesProxyModule } from 'src/infrastructure/usecases-proxy/usecases-proxy.module';
import { AccountUseCases } from 'src/use-cases/account.usecases';
import { CreateAccountDTO } from '../../domain/models/account/dtos/create-account.dto';
import { AuthPresenter } from 'src/domain/models/account/presenters/auth.presenter';
import { UseCaseProxy } from '../usecases-proxy/usecases-proxy';
import { AccountPresenter } from 'src/domain/models/account/presenters/account.presenter';
import { UpdateAccountDTO } from 'src/domain/models/account/dtos/update-account.dto';
import { ApiOkResponseList } from '../common/swagger/api-ok-response-list.swagger';
import { AuthGuard } from '../common/guards/auth.guard';
import { AccountRole } from 'src/domain/entities/enums/account-role.enum';
import { Roles } from '../common/decorators/auth-roles.decorator';
import { RoleGuard } from '../common/guards/role.guard';
import { Request } from 'express';

@ApiTags('Account')
@ApiBearerAuth()
@Controller('account')
export class AccountController {
  constructor(
    @Inject(UsecasesProxyModule.ACCOUNT_USECASES_PROXY)
    private readonly accountUseCases: UseCaseProxy<AccountUseCases>,
  ) {}

  private get accountService(): AccountUseCases {
    return this.accountUseCases.getInstance();
  }

  @Post('login')
  @ApiResponse({ type: AuthPresenter })
  logIn(@Body() loginDto: LoginDTO) {
    return this.accountService.login(loginDto);
  }

  @Post('signup')
  @ApiResponse({ type: AuthPresenter })
  signUp(@Body() signupDto: CreateAccountDTO) {
    return this.accountService.signup(signupDto);
  }

  @Get('fetchAll')
  @ApiQuery({
    name: 'page',
    required: true,
    type: Number,
  })
  @ApiQuery({
    name: 'limit',
    required: true,
    type: Number,
  })
  @ApiQuery({
    name: 'filter',
    required: false,
    schema: {
      type: 'object',
      properties: {
        filter: {
          type: 'object',
        },
      },
    },
  })
  @ApiQuery({
    name: 'search',
    required: false,
    type: String,
  })
  @ApiOkResponseList(AccountPresenter)
  fetchAll(
    @Query('page') page: number,
    @Query('limit') limit: number,
    @Query('filter') filter?: Record<string, any>,
    @Query('search') search?: string,
  ) {
    return this.accountService.findAll(page, limit, filter, search);
  }

  @Get('count')
  fetchCount() {
    return this.accountService.count();
  }

  @Get('fetchOne')
  @ApiResponse({ type: AccountPresenter })
  fetchOne(@Query('id') id: number) {
    return this.accountService.findOneById(id);
  }

  @Post('create')
  @ApiResponse({ type: AccountPresenter })
  @UseGuards(AuthGuard, RoleGuard)
  @Roles(AccountRole.SUPER_ADMIN)
  create(@Body() accountDto: CreateAccountDTO) {
    return this.accountService.create(accountDto);
  }

  @Put('update/:id')
  @ApiResponse({ type: AccountPresenter })
  @UseGuards(AuthGuard, RoleGuard)
  @Roles(AccountRole.SUPER_ADMIN)
  update(@Param('id') id: number, @Body() accountDto: UpdateAccountDTO) {
    return this.accountService.update(id, accountDto);
  }

  @Put('updateMyAccount')
  @ApiResponse({ type: AccountPresenter })
  @UseGuards(AuthGuard)
  updateMyAccount(
    @Req() request: Request,
    @Body() accountDto: UpdateAccountDTO,
  ) {
    const id = request['user'].accountID;
    return this.accountService.update(id, accountDto);
  }

  @Patch('activate/:id')
  @ApiResponse({ type: AccountPresenter })
  @UseGuards(AuthGuard, RoleGuard)
  @Roles(AccountRole.SUPER_ADMIN)
  activate(@Param('id') id: number) {
    return this.accountService.activate(id);
  }

  @Patch('deactivate/:id')
  @ApiResponse({ type: AccountPresenter })
  @UseGuards(AuthGuard, RoleGuard)
  @Roles(AccountRole.SUPER_ADMIN)
  deactivate(@Param('id') id: number) {
    return this.accountService.deactivate(id);
  }

  @Delete('delete/:id')
  @UseGuards(AuthGuard)
  delete(@Param('id') id: number) {
    return this.accountService.delete(id);
  }

  @Get('statistics')
  statistics(@Query('start') start: Date, @Query('end') end: Date) {
    return this.accountService.statistics(start, end);
  }
}
