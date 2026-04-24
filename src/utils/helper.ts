import { Device } from "./types";

export const aggregateEnergyAndCost = (devices: Device[]) => {
    const totalDailyEnergy = devices.reduce(
        (acc, device) => acc + (device.currentEnergy || 0),
        0
    );
    const totalDailyCost = devices.reduce(
        (acc, device) => acc + (device.currentCost || 0),
        0
    );

    // For weekly and monthly, multiply by appropriate factors (adjust as needed)
    const totalWeeklyEnergy = totalDailyEnergy * 7;
    const totalWeeklyCost = totalDailyCost * 7;
    const totalMonthlyEnergy = totalDailyEnergy * 30;
    const totalMonthlyCost = totalDailyCost * 30;

    return {
        daily: { usage: totalDailyEnergy, cost: totalDailyCost },
        weekly: { usage: totalWeeklyEnergy, cost: totalWeeklyCost },
        monthly: { usage: totalMonthlyEnergy, cost: totalMonthlyCost },
    };
};

export function getWeekKey(date: Date): string {
    const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const dayNum = d.getUTCDay() || 7; // Sunday is 0, so set to 7.
    d.setUTCDate(d.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    const weekNo = Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
    return `${d.getUTCFullYear()}-W${weekNo.toString().padStart(2, '0')}`;
}

export const getDayOfWeek = (dateString: string): string => {
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const date = new Date(dateString);
    return days[date.getDay()];
};

export const getMonthName = (monthKey: string): string => {
    const months = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
    ];
    const [year, month] = monthKey.split("-");
    return months[parseInt(month, 10) - 1];
};

export const calculateAggregates = (deviceList: any[]) => {
    let totalTodayEnergy = 0;
    let totalTodayCost = 0;
    let totalMonthEnergy = 0;
    let totalMonthCost = 0;
    let totalPrevEnergy = 0;
    let totalPrevCost = 0;

    const now = new Date();
    const currentMonthPrefix = now.toISOString().slice(0, 7); // e.g. "2026-04"
    
    const prevMonthDate = new Date();
    prevMonthDate.setMonth(now.getMonth() - 1);
    const prevMonthPrefix = prevMonthDate.toISOString().slice(0, 7); // e.g. "2026-03"

    const todayKey = now.toISOString().slice(0, 10); // e.g. "2026-04-25"

    deviceList.forEach((device) => {
        // Today's data: Use latest if it's the most recent, 
        // but it's better to show what's in the daily bucket if it's updated.
        // For now, keep using latest for "Today" as it's real-time.
        totalTodayEnergy += device.latest?.EnergyConsumed || 0;
        totalTodayCost += device.latest?.BillingAmount || 0;

        if (device.aggregates && device.aggregates.daily) {
            Object.keys(device.aggregates.daily).forEach((dateKey) => {
                const dayData = device.aggregates.daily[dateKey];
                
                // If the dateKey is in the current month
                if (dateKey.startsWith(currentMonthPrefix)) {
                    // We sum up everything except 'today' because 'today' is handled by device.latest
                    // However, if updateAggregates has already run for today, 
                    // we might be double counting if latest is also the daily total.
                    // To be safe and consistent with "Today" being real-time:
                    if (dateKey !== todayKey) {
                        totalMonthEnergy += dayData.EnergyConsumed || 0;
                        totalMonthCost += dayData.BillingAmount || 0;
                    }
                } 
                // If the dateKey is in the previous month
                else if (dateKey.startsWith(prevMonthPrefix)) {
                    totalPrevEnergy += dayData.EnergyConsumed || 0;
                    totalPrevCost += dayData.BillingAmount || 0;
                }
            });
        }
    });

    // Add current real-time today's data to the month total
    totalMonthEnergy += totalTodayEnergy;
    totalMonthCost += totalTodayCost;

    return [
        { type: "today", usage: totalTodayEnergy, cost: totalTodayCost },
        { type: "month", usage: totalMonthEnergy, cost: totalMonthCost },
        { type: "previous", usage: totalPrevEnergy, cost: totalPrevCost },
    ];
};