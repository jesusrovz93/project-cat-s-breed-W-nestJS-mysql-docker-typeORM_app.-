import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateBreedDto } from './dto/create-breed.dto';
import { UpdateBreedDto } from './dto/update-breed.dto';
import { Breed } from './entities/breed.entity';

@Injectable()
export class BreedsService {
  constructor(
    @InjectRepository(Breed)
    private readonly breedsRepository: Repository<Breed>,
  ) {}

  async create(createBreedDto: CreateBreedDto) {
    const breed = this.breedsRepository.create(createBreedDto);
    return await this.breedsRepository.save(breed);
  }

  async findAll() {
    return await this.breedsRepository.find();
  }

  async findOne(id: number) {
    const breed = await this.breedsRepository.findOneBy({ id });

    if (!breed) {
      throw new NotFoundException('Breed not found');
    }

    return breed;
  }

  async update(id: number, updateBreedDto: UpdateBreedDto) {
    const breed = await this.findOne(id);

    return await this.breedsRepository.save({
      ...breed,
      ...updateBreedDto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.breedsRepository.softDelete(id);

    return { message: 'Breed deleted successfully' };
  }
}
