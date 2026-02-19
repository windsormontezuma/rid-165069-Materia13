import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>
  ) {}

  async create(createUserDto: CreateUserDto) {
    const user = new User();
    Object.assign(user, createUserDto);
    user.password = await bcrypt.hash(createUserDto.password, 10);
    try {
      return await this.usersRepository.save(user);
    } catch (e: any) {
      // MySQL duplicate entry error code
      if (e.code === 'ER_DUP_ENTRY') {
        throw new ConflictException('Username or email already exists');
      }
      throw e;
    }
  }

  findAll() {
    return this.usersRepository.find({ select: ['id', 'name', 'username', 'email'] });
  }

  async findOne(id: number) {
    const user = await this.usersRepository.findOneBy({ id });
    if (!user) throw new NotFoundException('User not found');
    delete user.password;
    return user;
  }

  async findByUsername(username: string) {
    return this.usersRepository.findOne({ where: { username } });
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const user = await this.usersRepository.findOneBy({ id });
    if (!user) throw new NotFoundException('User not found');
    const toUpdate: any = { ...updateUserDto };
    if (toUpdate.password) {
      toUpdate.password = await bcrypt.hash(toUpdate.password, 10);
    }
    Object.assign(user, toUpdate);
    try {
      return await this.usersRepository.save(user);
    } catch (e: any) {
      if (e.code === 'ER_DUP_ENTRY') {
        throw new ConflictException('Username or email already exists');
      }
      throw e;
    }
  }

  async remove(id: number) {
    const user = await this.usersRepository.findOneBy({ id });
    if (!user) throw new NotFoundException('User not found');
    return this.usersRepository.remove(user);
  }
}
