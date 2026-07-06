import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Projects } from './projects.entity';
import { CreateProjectDto } from './dto/create-project.dto';
@Injectable()
export class ProjectsService {
    constructor(
        @InjectRepository(Projects)
        private readonly projectRepository: Repository<Projects>,

    ){}

    async findAll(): Promise<Projects[]> {
        return this.projectRepository.find();
    }

    async findOne(id: number): Promise<Projects> {
        const project = await this.projectRepository.findOne({where: {id}});
        if (!project) {
            throw new NotFoundException(`Project with ID ${id} not found`);
        }
        return project;
    }

    async create(createProjectDto: CreateProjectDto): Promise<Projects> {
        const project = this.projectRepository.create(createProjectDto);
        return this.projectRepository.save(project);
    }

}

