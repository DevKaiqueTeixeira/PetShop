
import { Sun, Cloudy, Moon } from 'lucide-react'
import { AppointmentPeriod } from '@/types/appointments'

type PeriodSectionProps = {
    period: AppointmentPeriod;
}

const periodIcons = {
    morning: <Sun className='text-accent-blue' />,
    afternoon: <Cloudy className='text-accent-orange' />,
    evening: <Moon className='text-accent-yellow' />,
};

export const PeriodSection = ({ period }: PeriodSectionProps) => {



    return (
        <section className="mb-8 bg-background-tertiary rounded-xl">

            <div className="flex items-center px-5 py-3 justify-between border-b border-[#2E2C30]">
                <div className='flex items-center px-5 py-3 justify-between border-b border-[#2E2C30]'>
                    {periodIcons[period?.type]}
                    <h2 className='text-label-large-size text-shadow-content-primary'>
                        {period?.title}
                    </h2>
                </div>
                <span className='text-label-large-size text-content-secondary'>
                    {period.timeRange}
                </span>
            </div>

        </section>
    )

}