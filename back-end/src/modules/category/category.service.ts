import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../infra/database/prisma.service';
import { CreateCategoryDto } from './dto/create-category.dto';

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
  async findAll() {
    return this.prisma.category.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }
}
