import {
    ForbiddenException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateApplianceDto, UpdateApplianceDto } from './dto/appliance.dto';
import { Appliance } from './entities/appliance.entity';

@Injectable()
export class ApplianceService {
  constructor(
    @InjectRepository(Appliance)
    private readonly applianceRepo: Repository<Appliance>,
  ) {}

  async create(userId: string, dto: CreateApplianceDto): Promise<Appliance> {
    const appliance = this.applianceRepo.create({ ...dto, userId });
    return this.applianceRepo.save(appliance);
  }

  async findAll(userId: string): Promise<Appliance[]> {
    return this.applianceRepo.find({
      where: { userId, isActive: true },
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(userId: string, id: string): Promise<Appliance> {
    const appliance = await this.applianceRepo.findOne({ where: { id } });
    if (!appliance) throw new NotFoundException('Appliance not found');
    if (appliance.userId !== userId) throw new ForbiddenException();
    return appliance;
  }

  async update(
    userId: string,
    id: string,
    dto: UpdateApplianceDto,
  ): Promise<Appliance> {
    const appliance = await this.findOne(userId, id);
    Object.assign(appliance, dto);
    return this.applianceRepo.save(appliance);
  }

  async remove(userId: string, id: string): Promise<void> {
    const appliance = await this.findOne(userId, id);
    // Soft delete
    appliance.isActive = false;
    await this.applianceRepo.save(appliance);
  }

  /**
   * Calculate estimated daily kWh for all appliances
   * (used for usage estimation on dashboard)
   */
  async getEstimatedDailyUsage(userId: string) {
    const appliances = await this.findAll(userId);
    const items = appliances.map((a) => {
      const dailyKwh = (Number(a.wattage) * a.quantity * 8) / 1000; // assume 8h/day default
      return {
        id: a.id,
        name: a.name,
        wattage: a.wattage,
        quantity: a.quantity,
        estimatedDailyKwh: parseFloat(dailyKwh.toFixed(3)),
        estimatedMonthlyCost: parseFloat((dailyKwh * 30 * 225).toFixed(2)), // ₦225/kWh avg
      };
    });

    const totalDailyKwh = items.reduce(
      (sum, i) => sum + i.estimatedDailyKwh,
      0,
    );

    return {
      appliances: items,
      totalEstimatedDailyKwh: parseFloat(totalDailyKwh.toFixed(3)),
      totalEstimatedMonthlyCost: parseFloat(
        (totalDailyKwh * 30 * 225).toFixed(2),
      ),
    };
  }
}
