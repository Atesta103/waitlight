import type { Meta } from "@storybook/react"
import { AnalyticsDashboard } from "@/components/sections/AnalyticsDashboard"
import type { AnalyticsRow } from "@/lib/actions/analytics"

// Realistic mock data spanning the week
const mockData: AnalyticsRow[] = [
    // Monday peak at noon
    { day_of_week: 1, hour: 9, ticket_count: 4, avg_wait_minutes: 6, total_wait_seconds: 1440, wait_sample_count: 4 },
    { day_of_week: 1, hour: 10, ticket_count: 8, avg_wait_minutes: 8, total_wait_seconds: 3840, wait_sample_count: 8 },
    { day_of_week: 1, hour: 11, ticket_count: 15, avg_wait_minutes: 10, total_wait_seconds: 9000, wait_sample_count: 15 },
    { day_of_week: 1, hour: 12, ticket_count: 22, avg_wait_minutes: 12, total_wait_seconds: 15840, wait_sample_count: 22 },
    { day_of_week: 1, hour: 13, ticket_count: 18, avg_wait_minutes: 11, total_wait_seconds: 11880, wait_sample_count: 18 },
    { day_of_week: 1, hour: 14, ticket_count: 10, avg_wait_minutes: 7, total_wait_seconds: 4200, wait_sample_count: 10 },
    { day_of_week: 1, hour: 15, ticket_count: 7, avg_wait_minutes: 5, total_wait_seconds: 2100, wait_sample_count: 7 },
    { day_of_week: 1, hour: 16, ticket_count: 12, avg_wait_minutes: 8, total_wait_seconds: 5760, wait_sample_count: 12 },
    { day_of_week: 1, hour: 17, ticket_count: 20, avg_wait_minutes: 14, total_wait_seconds: 16800, wait_sample_count: 20 },
    // Wednesday
    { day_of_week: 3, hour: 10, ticket_count: 6, avg_wait_minutes: 5, total_wait_seconds: 1800, wait_sample_count: 6 },
    { day_of_week: 3, hour: 11, ticket_count: 9, avg_wait_minutes: 7, total_wait_seconds: 3780, wait_sample_count: 9 },
    { day_of_week: 3, hour: 12, ticket_count: 14, avg_wait_minutes: 9, total_wait_seconds: 7560, wait_sample_count: 14 },
    { day_of_week: 3, hour: 13, ticket_count: 11, avg_wait_minutes: 8, total_wait_seconds: 5280, wait_sample_count: 11 },
    // Friday
    { day_of_week: 5, hour: 12, ticket_count: 28, avg_wait_minutes: 18, total_wait_seconds: 30240, wait_sample_count: 28 },
    { day_of_week: 5, hour: 13, ticket_count: 24, avg_wait_minutes: 16, total_wait_seconds: 23040, wait_sample_count: 24 },
    { day_of_week: 5, hour: 17, ticket_count: 19, avg_wait_minutes: 13, total_wait_seconds: 14820, wait_sample_count: 19 },
    { day_of_week: 5, hour: 18, ticket_count: 23, avg_wait_minutes: 15, total_wait_seconds: 20700, wait_sample_count: 23 },
    // Saturday
    { day_of_week: 6, hour: 9, ticket_count: 12, avg_wait_minutes: 9, total_wait_seconds: 6480, wait_sample_count: 12 },
    { day_of_week: 6, hour: 10, ticket_count: 20, avg_wait_minutes: 11, total_wait_seconds: 13200, wait_sample_count: 20 },
    { day_of_week: 6, hour: 11, ticket_count: 30, avg_wait_minutes: 20, total_wait_seconds: 36000, wait_sample_count: 30 },
    { day_of_week: 6, hour: 12, ticket_count: 35, avg_wait_minutes: 25, total_wait_seconds: 52500, wait_sample_count: 35 },
]

const meta = {
    title: "Sections/AnalyticsDashboard",
    component: AnalyticsDashboard,
    tags: ["autodocs"],
    parameters: {
        layout: "padded",
        docs: {
            description: {
                component:
                    "Analytics dashboard with heatmap and rush curve. Uses initialData for SSR — queries fall back gracefully in Storybook.",
            },
        },
    },
} satisfies Meta<typeof AnalyticsDashboard>

export default meta

export const WithData = {
    args: { merchantId: "00000000-0000-0000-0000-000000000001" },
    render: () => (
        <AnalyticsDashboard
            merchantId="00000000-0000-0000-0000-000000000001"
            initialData={mockData}
        />
    ),
}

export const Empty = {
    args: { merchantId: "00000000-0000-0000-0000-000000000001" },
    render: () => (
        <AnalyticsDashboard
            merchantId="00000000-0000-0000-0000-000000000001"
            initialData={[]}
        />
    ),
}
