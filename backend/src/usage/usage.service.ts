import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, Repository } from 'typeorm';
import { LogUsageDto } from './dto/usage.dto';
import { UsageLog } from './entities/usage-log.entity';

@Injectable()
export class UsageService {
  constructor(
    @InjectRepository(UsageLog)
    private readonly usageRepo: Repository<UsageLog>,
  ) {}

  async logUsage(userId: string, dto: LogUsageDto): Promise<UsageLog> {
    const kwhConsumed = (dto.wattage * dto.hoursUsed) / 1000;

    const log = this.usageRepo.create({
      userId,
      applianceId: dto.applianceId,
      applianceName: dto.applianceName,
      date: dto.date,
      hoursUsed: dto.hoursUsed,
      wattage: dto.wattage,
      kwhConsumed: parseFloat(kwhConsumed.toFixed(4)),
      notes: dto.notes,
    });

    return this.usageRepo.save(log);
  }

  /**
   * Get usage by date. Defaults to today if no date provided.
   */
  async getUsageByDate(userId: string, date?: string) {
    const targetDate = date || new Date().toISOString().split('T')[0];

    const logs = await this.usageRepo.find({
      where: { userId, date: targetDate },
      order: { createdAt: 'DESC' },
    });

    const totalKwh = logs.reduce((sum, l) => sum + Number(l.kwhConsumed), 0);
    const totalHours = logs.reduce((sum, l) => sum + Number(l.hoursUsed), 0);

    return {
      date: targetDate,
      logs,
      summary: {
        totalKwh: parseFloat(totalKwh.toFixed(4)),
        totalHours: parseFloat(totalHours.toFixed(2)),
        applianceCount: logs.length,
      },
    };
  }

  /**
   * Get usage for a date range
   */
  async getUsageRange(userId: string, startDate: string, endDate: string) {
    const logs = await this.usageRepo.find({
      where: {
        userId,
        date: Between(startDate, endDate) as any,
      },
      order: { date: 'ASC', createdAt: 'ASC' },
    });

    // Group by date
    const byDate: Record<string, { logs: UsageLog[]; totalKwh: number }> = {};
    for (const log of logs) {
      if (!byDate[log.date]) byDate[log.date] = { logs: [], totalKwh: 0 };
      byDate[log.date].logs.push(log);
      byDate[log.date].totalKwh += Number(log.kwhConsumed);
    }

    const totalKwh = logs.reduce((sum, l) => sum + Number(l.kwhConsumed), 0);

    return {
      startDate,
      endDate,
      byDate,
      totalKwh: parseFloat(totalKwh.toFixed(4)),
    };
  }

  /**
   * Get weekly usage (last 7 days)
   */
  async getWeeklyUsage(userId: string) {
    const end = new Date();
    const start = new Date();
    start.setDate(start.getDate() - 6);

    return this.getUsageRange(
      userId,
      start.toISOString().split('T')[0],
      end.toISOString().split('T')[0],
    );
  }

  /**
   * Get monthly usage (current month)
   */
  async getMonthlyUsage(userId: string) {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), 1)
      .toISOString()
      .split('T')[0];
    const end = now.toISOString().split('T')[0];

    return this.getUsageRange(userId, start, end);
  }

  /**
   * Get usage summary (today + this week)
   */
  async getSummary(userId: string) {
    const today = new Date().toISOString().split('T')[0];
    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - 6);

    const [todayData, weekData] = await Promise.all([
      this.getUsageByDate(userId, today),
      this.getWeeklyUsage(userId),
    ]);

    return {
      today: todayData.summary,
      week: { totalKwh: weekData.totalKwh },
    };
  }
}
