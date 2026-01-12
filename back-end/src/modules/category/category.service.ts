import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../infra/database/prisma.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

// Mengubah nama Sepatu Pria menjadi sepatu-pria
function slugify(text: string): string {
  return text
    .toLowerCase() //ubah semua kata ke huruf kecil
    .trim() //hapus spasi di awal dan akhir
    .replace(/[^a-z0-9]+/g, '-') //ganti karakter non-alfanumerik dengan tanda hubung
    .replace(/(^-|-$)+/g, ''); //hapus tanda hubung di awal dan akhir
}

@Injectable()
export class CategoryService {
  constructor(private readonly prisma: PrismaService) {}

  //Create category
  async create(dto: CreateCategoryDto) {
    const slug = slugify(dto.name);

    return this.prisma.category.create({
      data: {
        name: dto.name,
        slug,
        image: dto.image,
      },
    });
  }
  //Get all category
  async findAll() {
    return this.prisma.category.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  //Get slug category
  async findBySlug(slug: string) {
    const category = await this.prisma.category.findUnique({
      where: { slug },
    });
    if (!category) {
      throw new NotFoundException('Category not found');
    }
    return category;
  }

  //Update category
  async update(id: number, dto: UpdateCategoryDto) {
    const category = await this.prisma.category.findUnique({
      where: { id },
    });
    if (!category) {
      throw new NotFoundException('Category not found');
    }
    const data: any = {};
    if (dto.name) {
      data.name = dto.name;
      data.slug = slugify(dto.name);
    }
    if (dto.image) {
      data.image = dto.image;
    }
    return this.prisma.category.update({
      where: { id },
      data,
    });
  }

  //Delete category
  async delete(id: number) {
    const category = await this.prisma.category.findUnique({
      where: { id },
    });
    if (!category) {
      throw new NotFoundException('Category not found');
    }
    return this.prisma.category.delete({
      where: { id },
    });
  }
}
